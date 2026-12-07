import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import cueScenes from "../src/episodes/002-generations/audio-sync/cue-scenes.json" with { type: "json" };
import { closingHold, generationsDeliveryFrames, generationsFps } from "../src/episodes/002-generations/timing.ts";
import {
  buildDeliveryTimingReport,
  chaptersToMarkdown,
  youtubeTimestamp,
} from "../src/utils/delivery-timing.ts";
import { productionBrandingTimeline } from "../src/utils/production-branding.ts";
import { formatTimecode, framesToMilliseconds } from "../src/utils/timing.ts";

const repo = fileURLToPath(new URL("../", import.meta.url));
const generationsBranding = productionBrandingTimeline(generationsDeliveryFrames, generationsFps);

function generationsInput() {
  return {
    episodeId: "002-generations",
    episodeTitle: "Generations",
    fps: generationsFps,
    introFrames: generationsBranding.introFrames,
    contentFrames: generationsDeliveryFrames,
    holdFrames: generationsBranding.holdFrames,
    outroFrames: generationsBranding.outroFrames,
    dissolveFrames: generationsBranding.dissolveFrames,
    narration: { startFrame: 0, endFrameExclusive: closingHold.startFrame },
    scenes: cueScenes.scenes.map((scene) => ({
      id: scene.sceneId, title: scene.title, startFrame: scene.startFrame, endFrameExclusive: scene.endFrameExclusive,
    })),
  };
}

test("converts the real Generations body into final-video timestamps at scene boundaries", () => {
  const report = buildDeliveryTimingReport(generationsInput());
  assert.equal(report.fps, 30);
  assert.equal(report.assembly.introFrames, 150);
  assert.equal(report.assembly.contentStartFrame, 150);
  assert.equal(report.assembly.contentEndFrame, 12380);
  assert.equal(report.assembly.outroStartFrame, 12386);
  assert.equal(report.assembly.durationInFrames, 12536);
  // The same function that registers Generations-Episode supplies the manifest.
  assert.equal(report.assembly.outroStartFrame, generationsBranding.outroFrom);
  assert.equal(report.assembly.durationInFrames, generationsBranding.durationInFrames);
  assert.equal(report.assembly.durationMs, 417867);
  assert.equal(report.assembly.outroStartTimecode, "00:06:52.867");
  assert.equal(report.assembly.durationTimecode, "00:06:57.867");

  const s02 = report.scenes[1];
  assert.equal(s02.id, "S02");
  assert.equal(s02.body.startFrame, 1996);
  assert.equal(s02.delivery.startFrame, 2146);
  assert.equal(s02.delivery.startMs, 71533);
  assert.equal(s02.delivery.startTimecode, "00:01:11.533");

  const s01 = report.scenes[0];
  assert.equal(s01.body.startMs, 0);
  assert.equal(s01.delivery.startMs, 5000);
  assert.equal(s01.delivery.startTimecode, "00:00:05.000");

  const s10 = report.scenes[9];
  assert.equal(s10.delivery.endFrameExclusive, 150 + 12216);
  assert.equal(report.narration?.body.startMs, 0);
  assert.equal(report.narration?.delivery.startFrame, 150);
  assert.equal(report.narration?.delivery.endFrameExclusive, 12366);
});

test("derives chronological YouTube chapter candidates that start at 00:00", () => {
  const report = buildDeliveryTimingReport(generationsInput());
  assert.equal(report.chapters.candidates.length, 10);
  assert.equal(report.chapters.candidates[0].startMs, 0);
  assert.equal(report.chapters.candidates[0].title, "Generations");
  assert.equal(report.chapters.candidates[1].sceneId, "S02");
  assert.equal(report.chapters.candidates[1].youtubeTimecode, "1:12");
  assert.equal(report.chapters.candidates[1].timecode, "00:01:11.533");
  const starts = report.chapters.candidates.map(({ startMs }) => startMs);
  assert.deepEqual(starts, [...starts].sort((a, b) => a - b));
  assert.equal(report.chapters.youtube.startsAtZero, true);
  assert.equal(report.chapters.youtube.chronological, true);
  assert.equal(report.chapters.youtube.atLeastThreeChapters, true);
  assert.equal(report.chapters.youtube.allChaptersAtLeastTenSeconds, true);
  assert.equal(report.chapters.youtube.valid, true);
  assert.deepEqual(report.chapters.skipped, []);
});

test("skips boundaries that would break the ten-second chapter rule", () => {
  const report = buildDeliveryTimingReport({
    episodeId: "fixture-short",
    fps: 30,
    contentFrames: 300,
    scenes: [
      { id: "A", title: "First", startFrame: 0, endFrameExclusive: 100 },
      { id: "B", title: "Second", startFrame: 100, endFrameExclusive: 200 },
      { id: "C", title: "Third", startFrame: 200, endFrameExclusive: 300 },
    ],
  });
  assert.deepEqual(report.chapters.candidates.map(({ sceneId }) => sceneId), ["A"]);
  assert.deepEqual(report.chapters.skipped.map(({ sceneId, reason }) => [sceneId, reason]),
    [["B", "minimum-chapter-duration"], ["C", "minimum-chapter-duration"]]);
  assert.equal(report.chapters.youtube.valid, false);
  assert.ok(report.chapters.youtube.problems.some((problem) => /at least three chapters/.test(problem)));
});

test("keeps narration-relative and delivery-relative values distinguishable", () => {
  const report = buildDeliveryTimingReport({
    episodeId: "fixture-offset",
    fps: 24,
    introFrames: 120,
    contentFrames: 2400,
    holdFrames: 5,
    outroFrames: 120,
    dissolveFrames: 12,
    narration: { startFrame: 100, endFrameExclusive: 2200 },
    scenes: [
      { id: "S01", title: "One", startFrame: 0, endFrameExclusive: 1200,
        subscenes: [{ id: "S01A", title: "Beat", startFrame: 100, endFrameExclusive: 600 }] },
      { id: "S02", title: "Two", startFrame: 1200, endFrameExclusive: 2400 },
    ],
  });
  assert.equal(report.scenes[0].body.startFrame, 0);
  assert.equal(report.scenes[0].delivery.startFrame, 120);
  assert.equal(report.scenes[1].delivery.startFrame, 1320);
  assert.equal(report.scenes[0].subscenes[0].body.startFrame, 100);
  assert.equal(report.scenes[0].subscenes[0].delivery.startFrame, 220);
  assert.equal(report.narration?.body.startFrame, 100);
  assert.equal(report.narration?.delivery.startFrame, 220);
  assert.equal(report.narration?.delivery.endFrameExclusive, 2320);
});

test("reports scene gaps and validates malformed timing manifests", () => {
  const report = buildDeliveryTimingReport({
    episodeId: "fixture-gaps", fps: 30, contentFrames: 400,
    scenes: [
      { id: "A", startFrame: 0, endFrameExclusive: 100 },
      { id: "B", startFrame: 200, endFrameExclusive: 300 },
    ],
  });
  assert.deepEqual(report.sceneCoverage.gaps.map(({ startFrame, endFrameExclusive }) => [startFrame, endFrameExclusive]),
    [[100, 200], [300, 400]]);
  assert.equal(report.sceneCoverage.uncoveredFrames, 200);

  const scene = { id: "A", startFrame: 0, endFrameExclusive: 100 };
  assert.throws(() => buildDeliveryTimingReport({ episodeId: "x", fps: 30, contentFrames: 100, scenes: [] }),
    /At least one scene/);
  assert.throws(() => buildDeliveryTimingReport({
    episodeId: "x", fps: 30, contentFrames: 100, scenes: [scene, scene],
  }), /Duplicate scene id/);
  assert.throws(() => buildDeliveryTimingReport({
    episodeId: "x", fps: 30, contentFrames: 100,
    scenes: [scene, { id: "B", startFrame: 50, endFrameExclusive: 100 }],
  }), /overlaps|before the previous scene ends/);
  assert.throws(() => buildDeliveryTimingReport({
    episodeId: "x", fps: 30, contentFrames: 100,
    scenes: [{ ...scene, endFrameExclusive: 101 }],
  }), /beyond frame 100/);
  assert.throws(() => buildDeliveryTimingReport({
    episodeId: "x", fps: 30, contentFrames: 100,
    scenes: [{ ...scene, subscenes: [{ id: "A1", startFrame: 50, endFrameExclusive: 120 }] }],
  }), /Subscene A1 ends at frame 120, beyond frame 100/);
});

test("rounds frames to milliseconds and formats timestamps deterministically", () => {
  assert.equal(framesToMilliseconds(1, 30), 33);
  assert.equal(framesToMilliseconds(1, 24), 42);
  assert.equal(framesToMilliseconds(1, 25), 40);
  assert.equal(framesToMilliseconds(1, 60), 17);
  assert.equal(framesToMilliseconds(2146, 30), 71533);
  assert.equal(formatTimecode(71533), "00:01:11.533");
  assert.equal(formatTimecode(3_723_456), "01:02:03.456");
  assert.equal(youtubeTimestamp(5_000), "0:05");
  assert.equal(youtubeTimestamp(71_533), "1:12");
  assert.equal(youtubeTimestamp(3_723_456), "1:02:03");
});

test("the delivery-timing CLI writes machine-readable and human-readable output", () => {
  const temp = mkdtempSync(join(tmpdir(), "kwk-delivery-"));
  try {
    const inputPath = join(temp, "timing.json");
    writeFileSync(inputPath, JSON.stringify({
      episodeId: "fixture-cli", episodeTitle: "Fixture", fps: 30, introFrames: 30, contentFrames: 600,
      scenes: [
        { id: "A", title: "First", startFrame: 0, endFrameExclusive: 300 },
        { id: "B", title: "Second", startFrame: 300, endFrameExclusive: 600 },
      ],
    }));
    const outPath = join(temp, "report.json");
    const chaptersPath = join(temp, "chapters.md");
    const run = spawnSync(process.execPath, [
      join(repo, "scripts", "delivery-timing.mjs"), "--input", inputPath, "--out", outPath, "--chapters", chaptersPath,
    ], { encoding: "utf8", cwd: repo });
    assert.equal(run.status, 0, run.stderr);
    assert.ok(existsSync(outPath));
    const report = JSON.parse(readFileSync(outPath, "utf8"));
    assert.equal(report.episodeId, "fixture-cli");
    assert.equal(report.scenes[0].delivery.startFrame, 30);
    const markdown = readFileSync(chaptersPath, "utf8");
    assert.match(markdown, /Generated candidates only/);
    assert.match(markdown, /\| 1 \| 0:00 \| 00:00:00.000 \| A \| Fixture \|/);
    assert.match(markdown, /\| 2 \| 0:11 \| 00:00:11.000 \| B \| Second \|/);
    assert.equal(chaptersToMarkdown(report), markdown);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
