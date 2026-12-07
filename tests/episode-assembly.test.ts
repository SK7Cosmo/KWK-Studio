import assert from "node:assert/strict";
import test from "node:test";
import { reviewTimeline } from "../src/episodes/001-pillayar-suzhi/visual-timing.ts";
import { closingHoldSeconds, outroDissolveSeconds, productionBrandingTimeline } from "../src/utils/production-branding.ts";
import { assembleBrandedEpisode, bodyFrameToDeliveryFrame } from "../src/utils/episode-assembly.ts";
import { secondsToFrames } from "../src/utils/video.ts";

test("assembles the approved branding order with contiguous, non-duplicated segments", () => {
  const assembly = assembleBrandedEpisode({
    fps: 30, contentFrames: 12230, introFrames: 150, holdFrames: 6, outroFrames: 150, dissolveFrames: 15,
  });
  assert.equal(assembly.contentStartFrame, 150);
  assert.equal(assembly.contentEndFrame, 12380);
  assert.equal(assembly.outroStartFrame, 12386);
  assert.equal(assembly.pictureHandoffEndFrame, 12401);
  assert.equal(assembly.durationInFrames, 12536);
  assert.equal(assembly.durationMs, 417867);
  assert.deepEqual(assembly.segments.map(({ id, startFrame, durationInFrames, endFrameExclusive }) =>
    [id, startFrame, durationInFrames, endFrameExclusive]), [
    ["intro", 0, 150, 150],
    ["content", 150, 12230, 12380],
    ["hold", 12380, 6, 12386],
    ["outro", 12386, 150, 12536],
  ]);
  for (let index = 1; index < assembly.segments.length; index += 1) {
    assert.equal(assembly.segments[index].startFrame, assembly.segments[index - 1].endFrameExclusive);
  }
});

test("supports different episode durations and unbranded assemblies", () => {
  const short = assembleBrandedEpisode({
    fps: 30, contentFrames: 900, introFrames: 150, holdFrames: 6, outroFrames: 150, dissolveFrames: 15,
  });
  assert.equal(short.durationInFrames, 150 + 900 + 6 + 150);
  const long = assembleBrandedEpisode({
    fps: 60, contentFrames: 40000, introFrames: 300, holdFrames: 12, outroFrames: 300, dissolveFrames: 30,
  });
  assert.equal(long.durationInFrames, 300 + 40000 + 12 + 300);
  assert.equal(long.durationMs, Math.round((40612 * 1000) / 60));

  const bare = assembleBrandedEpisode({ fps: 30, contentFrames: 500 });
  assert.equal(bare.durationInFrames, 500);
  assert.equal(bare.contentStartFrame, 0);
  assert.deepEqual(bare.segments.map(({ id }) => id), ["content"]);

  const holdOnly = assembleBrandedEpisode({ fps: 30, contentFrames: 500, holdFrames: 6, dissolveFrames: 15 });
  assert.equal(holdOnly.durationInFrames, 521);
  assert.equal(holdOnly.outroStartFrame, 506);
});

test("rejects clipping, invalid overlaps and malformed frame counts", () => {
  assert.throws(() => assembleBrandedEpisode({ fps: 30, contentFrames: 500, narrationFrames: 501 }), /clip 501 frames/);
  assert.doesNotThrow(() => assembleBrandedEpisode({ fps: 30, contentFrames: 500, narrationFrames: 500 }));
  assert.throws(() => assembleBrandedEpisode({ fps: 30, contentFrames: 500, outroFrames: 10, dissolveFrames: 11 }), /does not fit/);
  assert.throws(() => assembleBrandedEpisode({ fps: 30, contentFrames: 0 }), /contentFrames must be an integer/);
  assert.throws(() => assembleBrandedEpisode({ fps: 30, contentFrames: 500, introFrames: 1.5 }), /introFrames must be an integer/);
  assert.throws(() => assembleBrandedEpisode({ fps: 0, contentFrames: 500 }), /fps must be a positive number/);
});

test("maps body frames into the final video and rejects out-of-range frames", () => {
  const assembly = assembleBrandedEpisode({
    fps: 30, contentFrames: 12230, introFrames: 150, holdFrames: 6, outroFrames: 150, dissolveFrames: 15,
  });
  assert.equal(bodyFrameToDeliveryFrame(0, assembly), 150);
  assert.equal(bodyFrameToDeliveryFrame(1996, assembly), 2146);
  assert.equal(bodyFrameToDeliveryFrame(12230, assembly), 12380);
  assert.throws(() => bodyFrameToDeliveryFrame(-1, assembly), /Body frame must be an integer/);
  assert.throws(() => bodyFrameToDeliveryFrame(12231, assembly), /Body frame must be an integer/);
});

test("the shared assembly reproduces the released Pillayar Suzhi delivery timeline", () => {
  for (const fps of [24, 30, 60]) {
    for (const includeOutro of [false, true]) {
      const approved = reviewTimeline(fps, true, includeOutro);
      const assembly = assembleBrandedEpisode({
        fps,
        contentFrames: approved.audioFrames,
        narrationFrames: approved.audioFrames,
        introFrames: approved.audioStart,
        holdFrames: secondsToFrames(closingHoldSeconds, fps),
        outroFrames: approved.outroFrames,
        dissolveFrames: secondsToFrames(outroDissolveSeconds, fps),
      });
      assert.equal(assembly.outroStartFrame, approved.outroFrom);
      assert.equal(assembly.durationInFrames, approved.durationInFrames);
    }
  }
});

test("production branding keeps its published frame values", () => {
  assert.deepEqual(productionBrandingTimeline(12230, 30), {
    introFrames: 150, contentEnd: 12380, outroFrom: 12386, outroFrames: 150,
    holdFrames: 6, dissolveFrames: 15, durationInFrames: 12536,
  });
});
