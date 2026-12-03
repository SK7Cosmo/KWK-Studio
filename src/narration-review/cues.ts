export type EpisodeInput = {
  id: string;
  title: string;
  audio: string;
  transcript: string;
  scriptPdf?: string;
  scenes: { id: string; scriptCue: string }[];
};

type TranscriptSegment = {
  startMs: number;
  endMs: number;
  sceneIds: string[];
  text: string;
  reviewNote?: string;
};

type TranscriptInput = {
  sourceSha256?: string;
  language: string;
  decodedDurationMs: number;
  timelineProposal: { fps: number };
  segments: TranscriptSegment[];
  scenes: { id: string; narrationStartMs: number; narrationEndMs: number }[];
};

const ticksPerFrame = 1000;

export function prepareReview(episode: EpisodeInput, transcript: TranscriptInput, audioSha256: string) {
  const fps = transcript.timelineProposal?.fps;
  const maxTick = transcript.decodedDurationMs * fps;
  if (!Number.isSafeInteger(fps) || fps < 1 || !Number.isSafeInteger(transcript.decodedDurationMs) ||
      !Number.isSafeInteger(maxTick) || maxTick < ticksPerFrame || !transcript.language) {
    throw new Error("The transcript needs a language, positive integer FPS and decoded duration in milliseconds.");
  }
  if (transcript.sourceSha256 && transcript.sourceSha256 !== audioSha256) {
    throw new Error("The configured audio does not match the transcript's source SHA-256.");
  }
  if (episode.scenes.length === 0 || episode.scenes.length !== transcript.scenes.length ||
      new Set(episode.scenes.map((scene) => scene.id)).size !== episode.scenes.length) {
    throw new Error("Configure one script cue for each transcript scene.");
  }

  const scenes = transcript.scenes.map((scene, index) => {
    const script = episode.scenes.find((item) => item.id === scene.id);
    const segments = transcript.segments.filter((segment) => segment.sceneIds.includes(scene.id));
    if (!script?.scriptCue.trim() || !segments.length) {
      throw new Error(`Missing script cue or transcript segments for ${scene.id}.`);
    }
    if (index > 0 && scene.narrationStartMs < transcript.scenes[index - 1].narrationEndMs) {
      throw new Error(`Proposed narration intervals overlap at ${scene.id}.`);
    }
    return { ...script, segments };
  });
  const proposed = transcript.scenes.flatMap(({ narrationStartMs, narrationEndMs }) =>
    [narrationStartMs * fps, narrationEndMs * fps]);
  if (!validBounds(proposed, proposed.length, maxTick)) {
    throw new Error("Proposed narration intervals must be in source order, at least one frame long and within the audio.");
  }

  return {
    id: episode.id,
    title: episode.title,
    source: episode.audio,
    audioSha256,
    transcript: episode.transcript,
    hasScriptPdf: Boolean(episode.scriptPdf),
    language: transcript.language,
    fps,
    maxTick,
    ticksPerSecond: fps * ticksPerFrame,
    proposed,
    scenes,
  };
}

export type Review = ReturnType<typeof prepareReview>;
export type Progress = { bounds: number[]; approvals: (string | null)[] };

function validBounds(bounds: number[], count: number, maxTick: number) {
  return bounds.length === count && bounds.every((tick, index) =>
    Number.isSafeInteger(tick) && tick >= 0 && tick <= maxTick &&
    (index === 0 || tick - bounds[index - 1] >= (index % 2 ? ticksPerFrame : 0)));
}

export function initialProgress(review: Review): Progress {
  return { bounds: review.proposed, approvals: review.scenes.map(() => null) };
}

export function restoreProgress(review: Review, raw: string | null): Progress {
  if (raw !== null) {
    const saved: Partial<Progress> | null = JSON.parse(raw);
    if (Array.isArray(saved?.bounds) && validBounds(saved.bounds, review.proposed.length, review.maxTick) &&
        Array.isArray(saved.approvals) && saved.approvals.length === review.scenes.length &&
        saved.approvals.every((value) => value === null || (typeof value === "string" && Number.isFinite(Date.parse(value))))) {
      return { bounds: saved.bounds, approvals: saved.approvals };
    }
    throw new Error("Invalid saved review progress.");
  }
  return initialProgress(review);
}

export function nudgeBounds(review: Review, progress: Progress, edge: number, delta: number, linked: boolean): Progress {
  const { bounds, approvals } = progress;
  // Move the outgoing/incoming pair by the same amount to preserve its pause.
  const first = linked && edge > 0 && edge % 2 === 0 ? edge - 1 : edge;
  const last = linked && edge % 2 === 1 && edge < bounds.length - 1 ? edge + 1 : edge;
  const min = first === 0 ? 0 : bounds[first - 1] + (first % 2 ? ticksPerFrame : 0);
  const max = last === bounds.length - 1 ? review.maxTick : bounds[last + 1] - (last % 2 ? 0 : ticksPerFrame);
  const shift = Math.max(min - bounds[first], Math.min(max - bounds[last], delta));
  if (shift === 0) return progress;

  return {
    bounds: bounds.map((tick, index) => index >= first && index <= last ? tick + shift : tick),
    approvals: approvals.map((approval, index) =>
      index >= Math.floor(first / 2) && index <= Math.floor(last / 2) ? null : approval),
  };
}

export function nudgeSize(review: Review, unit: "frame" | "tenth") {
  return unit === "frame" ? ticksPerFrame : review.ticksPerSecond / 10;
}

export function cueSheet(review: Review, progress: Progress) {
  if (progress.approvals.some((approval) => !approval)) {
    throw new Error("Approve all cues before exporting the cue sheet.");
  }
  return {
    schemaVersion: 1,
    episodeId: review.id,
    source: review.source,
    sourceSha256: review.audioSha256,
    transcript: review.transcript,
    timestampBasis: "Seconds relative to the decoded recording's start.",
    fps: review.fps,
    ticksPerSecond: review.ticksPerSecond,
    decodedDurationSeconds: review.maxTick / review.ticksPerSecond,
    scenes: review.scenes.map(({ id }, index) => {
      const startTick = progress.bounds[index * 2];
      const endTick = progress.bounds[index * 2 + 1];
      return {
        id, startTick, endTick,
        startSeconds: startTick / review.ticksPerSecond,
        endSeconds: endTick / review.ticksPerSecond,
        listeningVerified: true,
        approvedAt: progress.approvals[index],
      };
    }),
  };
}

export function formatTime(seconds: number) {
  const ms = Math.round(seconds * 1000);
  const minutes = String(Math.floor(ms / 60000)).padStart(2, "0");
  const remainder = String(ms % 60000).padStart(5, "0");
  return `${minutes}:${remainder.slice(0, 2)}.${remainder.slice(2)}`;
}
