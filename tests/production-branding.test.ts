import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { reviewTimeline } from "../src/episodes/001-pillayar-suzhi/visual-timing.ts";
import { closingHold, generationsDeliveryFrames, generationsDurationFrames, generationsFps } from "../src/episodes/002-generations/timing.ts";
import { officialClips, productionBrandingTimeline } from "../src/utils/production-branding.ts";

test("the production wrapper uses the approved branding assets and handoff timings", () => {
  for (const clip of [officialClips.intro, officialClips.outro]) {
    assert.ok(existsSync(new URL(`../public/branding/${clip.file}`, import.meta.url)));
  }
  for (const fps of [24, 30, 60]) {
    const approved = reviewTimeline(fps, true, true);
    const production = productionBrandingTimeline(approved.audioFrames, fps);
    assert.equal(production.introFrames, approved.audioStart);
    assert.equal(production.outroFrom, approved.outroFrom);
    assert.equal(production.outroFrames, approved.outroFrames);
    assert.equal(production.dissolveFrames, approved.outroOverlap);
    assert.equal(production.durationInFrames, approved.durationInFrames);
  }
});

test("Generations production keeps the spoken scenes and shortens the post-farewell hold", () => {
  assert.equal(generationsDeliveryFrames - closingHold.startFrame, 14);
  assert.equal(generationsDurationFrames - generationsDeliveryFrames, 225);
  assert.deepEqual(productionBrandingTimeline(generationsDeliveryFrames, generationsFps), {
    introFrames: 150,
    contentEnd: 12380,
    outroFrom: 12386,
    outroFrames: 150,
    holdFrames: 6,
    dissolveFrames: 15,
    durationInFrames: 12536,
  });
});
