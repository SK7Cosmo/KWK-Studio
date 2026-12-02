import assert from "node:assert/strict";
import { test } from "node:test";
import { fadeAtFrame, mixTransform, progressAtFrame, seededUnit, sequenceTiming, staggerTiming } from "../src/utils/timing.ts";
import { keywordFor, splitQuestion, textRuns } from "../src/utils/typography.ts";
import { secondsToFrames } from "../src/utils/video.ts";

test("timing clamps, delays, eases and handles instant reveals", () => {
  const timing = { delay: 5, duration: 10, easing: "inOutCubic" } as const;
  assert.deepEqual([4, 5, 7.5, 10, 15, 20].map((frame) => progressAtFrame(frame, timing)),
    [0, 0, 0.0625, 0.5, 1, 1]);
  assert.equal(progressAtFrame(7.5, { ...timing, easing: (p) => p ** 2 }), 0.0625);
  assert.equal(progressAtFrame(5, { delay: 5, duration: 0 }), 1);
  assert.equal(progressAtFrame(4, { delay: 5, duration: 0 }), 0);
});

test("drawing slots are sequential and holds advance the next slot", () => {
  const slots = sequenceTiming([{ duration: 12, hold: 3 }, { delay: 2, duration: 18 }, { duration: 6 }]);
  assert.deepEqual(slots.map(({ delay }) => delay), [0, 17, 35]);
  assert.deepEqual(slots.map((timing) => progressAtFrame(12, timing)), [1, 0, 0]);
  assert.deepEqual(slots.map((timing) => progressAtFrame(26, timing)), [1, 0.5, 0]);
  assert.deepEqual(slots.map((timing) => progressAtFrame(38, timing)), [1, 1, 0.5]);
  assert.equal(staggerTiming(3, { delay: 2, duration: 10 }, 4).delay, 14);
});

test("changing FPS or duration preserves proportional progress and a fade hold", () => {
  for (const fps of [24, 30, 60]) {
    for (const seconds of [1, 2, 3]) {
      const duration = secondsToFrames(seconds, fps);
      assert.equal(progressAtFrame(duration / 2, { duration }), 0.5);
    }
  }
  const enter = { delay: 4, duration: 8 };
  const leave = { delay: 19, duration: 6 };
  assert.deepEqual([0, 8, 15, 22, 26].map((frame) => fadeAtFrame(frame, enter, leave)), [0, 0.5, 1, 0.5, 0]);
});

test("transforms and seeded variation can be sampled out of order", () => {
  const sample = (frame: number) => ({
    motion: mixTransform({}, { x: 48, y: -24, rotation: 42, scale: 2 }, progressAtFrame(frame, { duration: 24 })),
    variation: seededUnit(17, frame),
  });
  const expected = [0, 6, 12, 24].map(sample);
  assert.deepEqual([24, 12, 0, 6, 12].map(sample), [expected[3], expected[2], expected[0], expected[1], expected[2]]);
  assert.deepEqual(expected[2].motion, { x: 24, y: -12, rotation: 21, scale: 1.5 });
  assert.equal(new Set(expected.map(({ variation }) => variation)).size, 4);
  assert.notEqual(seededUnit(17, 12), seededUnit(18, 12));
});

test("Tamil word tokens preserve grapheme clusters, spacing and punctuation", () => {
  const line = "பிள்ளையார்  சுழி,\tகௌரி";
  const clusters = (text: string) => Array.from(new Intl.Segmenter("ta", { granularity: "grapheme" }).segment(text),
    ({ segment }) => segment);
  const runs = textRuns(line);
  assert.deepEqual(runs, ["பிள்ளையார்", "  ", "சுழி,", "\t", "கௌரி"]);
  assert.deepEqual(runs.flatMap(clusters), clusters(line));
  assert.equal(keywordFor("«சுழி,»"), "சுழி");
  assert.equal(keywordFor("கொ"), keywordFor("கொ"));
  assert.deepEqual(splitQuestion("எப்படி அமையும்?  ", true), { body: "எப்படி அமையும்", mark: "?" });
  assert.deepEqual(splitQuestion("How?", false), { body: "How?", mark: "" });
});
