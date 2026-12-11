import {
  assembleBrandedEpisode,
  bodyFrameToDeliveryFrame,
  type BrandedAssembly,
  type BrandedAssemblyInput,
} from "./episode-assembly.ts";
import { formatTimecode, framesToMilliseconds } from "./timing.ts";

export type DeliveryTimingSubsceneInput = {
  id: string;
  title?: string;
  startFrame: number;
  endFrameExclusive: number;
};

export type DeliveryTimingSceneInput = {
  id: string;
  title?: string;
  startFrame: number;
  endFrameExclusive: number;
  subscenes?: DeliveryTimingSubsceneInput[];
};

export type DeliveryTimingInput = BrandedAssemblyInput & {
  episodeId: string;
  episodeTitle?: string;
  /** Narration bounds in episode-body frames, not final-video frames. */
  narration?: { startFrame: number; endFrameExclusive: number };
  scenes: DeliveryTimingSceneInput[];
  chapterOptions?: { minChapterSeconds?: number };
};

export type BodySpan = {
  startFrame: number;
  endFrameExclusive: number;
  startMs: number;
  endMs: number;
};

export type DeliverySpan = BodySpan & {
  startTimecode: string;
  endTimecode: string;
  /** Source-bearing delivery spans when an official intro interrupts this range. */
  sourceSlices?: DeliverySpan[];
};

export type DeliveryTimingScene = {
  id: string;
  title?: string;
  body: BodySpan;
  delivery: DeliverySpan;
  subscenes: Array<{
    id: string;
    title?: string;
    body: BodySpan;
    delivery: DeliverySpan;
  }>;
};

export type ChapterCandidate = {
  index: number;
  sceneId: string;
  title: string;
  startFrame: number;
  startMs: number;
  timecode: string;
  youtubeTimecode: string;
};

export type ChapterSkip = {
  sceneId: string;
  startFrame: number;
  startMs: number;
  reason: "minimum-chapter-duration" | "too-close-to-video-end" | "after-outro-start";
};

export type DeliveryTimingReport = {
  schemaVersion: 1;
  episodeId: string;
  episodeTitle?: string;
  fps: number;
  frameRounding: {
    bodyToDelivery: string;
    milliseconds: string;
    frames: string;
    youtube: string;
  };
  assembly: BrandedAssembly & {
    outroStartTimecode: string;
    durationTimecode: string;
  };
  narration?: {
    body: BodySpan;
    delivery: DeliverySpan;
  };
  sceneCoverage: {
    coveredFrames: number;
    uncoveredFrames: number;
    gaps: Array<{ afterSceneId: string; startFrame: number; endFrameExclusive: number; durationFrames: number }>;
  };
  scenes: DeliveryTimingScene[];
  chapters: {
    minChapterSeconds: number;
    candidates: ChapterCandidate[];
    skipped: ChapterSkip[];
    youtube: {
      valid: boolean;
      startsAtZero: boolean;
      chronological: boolean;
      atLeastThreeChapters: boolean;
      allChaptersAtLeastTenSeconds: boolean;
      problems: string[];
    };
  };
};

function assertSpan(
  label: string, span: { startFrame: number; endFrameExclusive: number }, boundsEnd: number,
): void {
  if (!Number.isSafeInteger(span.startFrame) || span.startFrame < 0) {
    throw new Error(`${label} startFrame must be a non-negative integer; received ${span.startFrame}.`);
  }
  if (!Number.isSafeInteger(span.endFrameExclusive) || span.endFrameExclusive <= span.startFrame) {
    throw new Error(`${label} endFrameExclusive must be an integer greater than its start; received ${span.endFrameExclusive}.`);
  }
  if (span.endFrameExclusive > boundsEnd) {
    throw new Error(`${label} ends at frame ${span.endFrameExclusive}, beyond frame ${boundsEnd}.`);
  }
}

function bodySpan(startFrame: number, endFrameExclusive: number, fps: number): BodySpan {
  return {
    startFrame,
    endFrameExclusive,
    startMs: framesToMilliseconds(startFrame, fps),
    endMs: framesToMilliseconds(endFrameExclusive, fps),
  };
}

function deliverySpan(startFrame: number, endFrameExclusive: number, fps: number): DeliverySpan {
  const span = bodySpan(startFrame, endFrameExclusive, fps);
  return { ...span, startTimecode: formatTimecode(span.startMs), endTimecode: formatTimecode(span.endMs) };
}

/** YouTube accepts whole-second markers; use the nearest second to limit drift. */
export function youtubeTimestamp(milliseconds: number): string {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) {
    throw new Error(`milliseconds must be a non-negative number; received ${milliseconds}.`);
  }
  const totalSeconds = Math.round(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

function validateScenes(scenes: readonly DeliveryTimingSceneInput[], contentFrames: number): void {
  if (scenes.length === 0) throw new Error("At least one scene is required.");
  const ids = new Set<string>();
  let previousEnd = 0;
  scenes.forEach((scene, index) => {
    if (ids.has(scene.id)) throw new Error(`Duplicate scene id ${scene.id}.`);
    ids.add(scene.id);
    assertSpan(`Scene ${scene.id}`, scene, contentFrames);
    if (index > 0 && scene.startFrame < previousEnd) {
      throw new Error(`Scene ${scene.id} starts at frame ${scene.startFrame}, before the previous scene ends at ${previousEnd}.`);
    }
    previousEnd = scene.endFrameExclusive;

    const subsceneIds = new Set<string>();
    let previousSubsceneEnd = scene.startFrame;
    (scene.subscenes ?? []).forEach((subscene) => {
      if (subsceneIds.has(subscene.id)) throw new Error(`Duplicate subscene id ${subscene.id} in ${scene.id}.`);
      subsceneIds.add(subscene.id);
      assertSpan(`Subscene ${subscene.id}`, subscene, scene.endFrameExclusive);
      if (subscene.startFrame < previousSubsceneEnd) {
        throw new Error(`Subscene ${subscene.id} overlaps the previous subscene in ${scene.id}.`);
      }
      previousSubsceneEnd = subscene.endFrameExclusive;
    });
  });
}

/**
 * Convert episode-body timestamps into final branded-video timestamps and
 * derive YouTube chapter candidates. Body and delivery values are always
 * reported in separate, explicitly named fields.
 */
export function buildDeliveryTimingReport(input: DeliveryTimingInput): DeliveryTimingReport {
  if (!input.episodeId?.trim()) throw new Error("episodeId is required.");
  validateScenes(input.scenes, input.contentFrames);

  const narrationFrames = input.narration
    ? input.narration.endFrameExclusive - input.narration.startFrame
    : undefined;
  if (input.narration) {
    assertSpan("Narration", input.narration, input.contentFrames);
    if (narrationFrames !== undefined && narrationFrames < 1) {
      throw new Error("Narration must span at least one frame.");
    }
  }

  const assembly = assembleBrandedEpisode({ ...input, narrationFrames });
  const { fps } = assembly;
  const toDelivery = (bodyFrame: number) => bodyFrameToDeliveryFrame(bodyFrame, assembly);
  const mapSpan = (startFrame: number, endFrameExclusive: number): DeliverySpan => {
    const start = toDelivery(startFrame);
    const end = endFrameExclusive > startFrame ? toDelivery(endFrameExclusive - 1) + 1 : start;
    const span = deliverySpan(start, end, fps);
    const cut = input.introAtSourceFrame;
    if (cut !== undefined && startFrame < cut && cut < endFrameExclusive) {
      span.sourceSlices = [deliverySpan(start, cut, fps), deliverySpan(toDelivery(cut), end, fps)];
    }
    return span;
  };

  const scenes: DeliveryTimingScene[] = input.scenes.map((scene) => ({
    id: scene.id,
    title: scene.title,
    body: bodySpan(scene.startFrame, scene.endFrameExclusive, fps),
    delivery: mapSpan(scene.startFrame, scene.endFrameExclusive),
    subscenes: (scene.subscenes ?? []).map((subscene) => ({
      id: subscene.id,
      title: subscene.title,
      body: bodySpan(subscene.startFrame, subscene.endFrameExclusive, fps),
      delivery: mapSpan(subscene.startFrame, subscene.endFrameExclusive),
    })),
  }));

  const gaps: DeliveryTimingReport["sceneCoverage"]["gaps"] = [];
  let coveredFrames = 0;
  let cursor = 0;
  input.scenes.forEach((scene, index) => {
    if (scene.startFrame > cursor) {
      gaps.push({
        afterSceneId: index === 0 ? "video-start" : input.scenes[index - 1].id,
        startFrame: cursor,
        endFrameExclusive: scene.startFrame,
        durationFrames: scene.startFrame - cursor,
      });
    }
    coveredFrames += scene.endFrameExclusive - scene.startFrame;
    cursor = Math.max(cursor, scene.endFrameExclusive);
  });
  if (cursor < input.contentFrames) {
    gaps.push({
      afterSceneId: input.scenes[input.scenes.length - 1].id,
      startFrame: cursor,
      endFrameExclusive: input.contentFrames,
      durationFrames: input.contentFrames - cursor,
    });
  }

  const minChapterSeconds = input.chapterOptions?.minChapterSeconds ?? 10;
  if (!Number.isFinite(minChapterSeconds) || minChapterSeconds <= 0) {
    throw new Error(`minChapterSeconds must be positive; received ${minChapterSeconds}.`);
  }
  const minChapterMs = minChapterSeconds * 1000;
  const candidates: ChapterCandidate[] = [];
  const skipped: ChapterSkip[] = [];
  const firstScene = input.scenes[0];
  const pushChapter = (sceneId: string, title: string, startFrame: number) => {
    const startMs = framesToMilliseconds(startFrame, fps);
    candidates.push({
      index: candidates.length + 1,
      sceneId,
      title,
      startFrame,
      startMs,
      timecode: formatTimecode(startMs),
      youtubeTimecode: youtubeTimestamp(startMs),
    });
  };

  pushChapter(firstScene.id, input.episodeTitle ?? firstScene.title ?? firstScene.id, 0);
  let previousChapterMs = 0;
  for (const scene of input.scenes.slice(1)) {
    const startFrame = toDelivery(scene.startFrame);
    const startMs = framesToMilliseconds(startFrame, fps);
    const outroStartMs = framesToMilliseconds(assembly.outroStartFrame, fps);
    const reason: ChapterSkip["reason"] | undefined =
      startMs - previousChapterMs < minChapterMs ? "minimum-chapter-duration"
        : startMs >= outroStartMs ? "after-outro-start"
          : assembly.durationMs - startMs < minChapterMs ? "too-close-to-video-end"
            : undefined;
    if (reason) {
      skipped.push({ sceneId: scene.id, startFrame, startMs, reason });
      continue;
    }
    pushChapter(scene.id, scene.title ?? scene.id, startFrame);
    previousChapterMs = startMs;
  }

  const problems: string[] = [];
  const startsAtZero = candidates[0]?.startMs === 0;
  if (!startsAtZero) problems.push("The first chapter must start at 00:00.");
  const chronological = candidates.every((chapter, index) =>
    index === 0 || chapter.startMs > candidates[index - 1].startMs);
  if (!chronological) problems.push("Chapters must be strictly chronological.");
  const atLeastThreeChapters = candidates.length >= 3;
  if (!atLeastThreeChapters) problems.push("YouTube requires at least three chapters.");
  const chapterDurations = candidates.map((chapter, index) =>
    (index + 1 < candidates.length ? candidates[index + 1].startMs : assembly.durationMs) - chapter.startMs);
  const shortChapters = chapterDurations
    .map((durationMs, index) => ({ durationMs, chapter: candidates[index] }))
    .filter(({ durationMs }) => durationMs < minChapterMs);
  if (shortChapters.length > 0) {
    problems.push(`Every chapter must last at least ${minChapterSeconds} seconds.`);
  }

  return {
    schemaVersion: 1,
    episodeId: input.episodeId,
    episodeTitle: input.episodeTitle,
    fps,
    frameRounding: {
      bodyToDelivery: input.introAtSourceFrame === undefined ? "deliveryFrame = contentStartFrame + bodyFrame"
        : "deliveryFrame = bodyFrame + (bodyFrame >= introAtSourceFrame ? introFrames : 0)",
      milliseconds: "round(frame * 1000 / fps)",
      frames: "start = floor(ms * fps / 1000); end = ceil(ms * fps / 1000)",
      youtube: "round(milliseconds / 1000) as a whole-second timestamp",
    },
    assembly: {
      ...assembly,
      outroStartTimecode: formatTimecode(framesToMilliseconds(assembly.outroStartFrame, fps)),
      durationTimecode: formatTimecode(assembly.durationMs),
    },
    narration: input.narration ? {
      body: bodySpan(input.narration.startFrame, input.narration.endFrameExclusive, fps),
      delivery: mapSpan(input.narration.startFrame, input.narration.endFrameExclusive),
    } : undefined,
    sceneCoverage: {
      coveredFrames,
      uncoveredFrames: input.contentFrames - coveredFrames,
      gaps,
    },
    scenes,
    chapters: {
      minChapterSeconds,
      candidates,
      skipped,
      youtube: {
        valid: problems.length === 0,
        startsAtZero,
        chronological,
        atLeastThreeChapters,
        allChaptersAtLeastTenSeconds: shortChapters.length === 0,
        problems,
      },
    },
  };
}

/** Human-readable chapter candidates. Titles are supplied candidates, not editorial approvals. */
export function chaptersToMarkdown(report: DeliveryTimingReport): string {
  const escape = (value: string) => value.replace(/\|/g, "\\|");
  const lines = [
    `# Chapter candidates for ${report.episodeId}`,
    "",
    `Final video: ${report.assembly.durationTimecode} (${report.assembly.durationInFrames} frames at ${report.fps} FPS).`,
    "Generated candidates only. Review and approve titles before publishing.",
    "",
    "| # | YouTube | Exact | Scene | Title |",
    "| --- | --- | --- | --- | --- |",
    ...report.chapters.candidates.map((chapter) =>
      `| ${chapter.index} | ${chapter.youtubeTimecode} | ${chapter.timecode} | ${chapter.sceneId} | ${escape(chapter.title)} |`),
  ];
  if (report.chapters.skipped.length > 0) {
    lines.push("", "Skipped scene boundaries:", "");
    for (const skip of report.chapters.skipped) {
      lines.push(`- ${skip.sceneId} at ${formatTimecode(skip.startMs)} (${skip.reason})`);
    }
  }
  lines.push("", report.chapters.youtube.valid
    ? "YouTube readiness: the candidate set meets the start, count and duration rules."
    : `YouTube readiness: not yet valid. ${report.chapters.youtube.problems.join(" ")}`);
  return `${lines.join("\n")}\n`;
}
