import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveTheme, themes } from "../src/theme/theme.ts";
import { entranceAtFrame } from "../src/utils/timing.ts";
import { secondsToFrames, videoConfig } from "../src/utils/video.ts";

test("the video formats use 30 FPS and configurable durations", () => {
  assert.deepEqual(videoConfig("landscape", 3), {
    width: 1920,
    height: 1080,
    fps: 30,
    durationInFrames: 90,
  });
  assert.deepEqual(videoConfig("portrait", 2.5), {
    width: 1080,
    height: 1920,
    fps: 30,
    durationInFrames: 75,
  });
  assert.equal(videoConfig("landscape", 3, 24).durationInFrames, 72);
  assert.equal(secondsToFrames(0.65), 20);
});

test("scene values override the preset without changing its other properties", () => {
  const episode = resolveTheme("parchment", { foreground: "#221A14", safeArea: { vertical: 0.12 } });
  const scene = resolveTheme(episode, { background: "#FAF4E9", safeArea: { horizontal: 0.09 } });
  assert.equal(scene.background, "#FAF4E9");
  assert.equal(scene.foreground, "#221A14");
  assert.equal(scene.safeArea.vertical, 0.12);
  assert.equal(scene.safeArea.horizontal, 0.09);
  assert.equal(episode.safeArea.horizontal, themes.parchment.safeArea.horizontal);
  assert.equal(themes.parchment.safeArea.vertical, 0.08);
  assert.equal(themes.parchment.background, "#F1E5CF");
});

test("frame-based movement, opacity and scale are clamped and seekable", () => {
  const start = entranceAtFrame(0, 48);
  const middle = entranceAtFrame(12, 48);
  const end = entranceAtFrame(48, 48);

  assert.deepEqual(entranceAtFrame(-10, 48), start);
  assert.deepEqual(start, { progress: 0, opacity: 0.2, scale: 0.55 });
  assert.deepEqual(end, { progress: 1, opacity: 1, scale: 1 });
  assert.deepEqual(entranceAtFrame(100, 48), end);
  assert.deepEqual(entranceAtFrame(12, 48), middle);
  for (const property of ["progress", "opacity", "scale"] as const) {
    assert.ok(start[property] < middle[property] && middle[property] < end[property]);
  }
});
