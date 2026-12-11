import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import artwork from "../public/shared/artwork/topics/v1/manifest.json" with { type: "json" };
import roomPack from "../public/shared/artwork/environments/koffee-corner/v1/manifest.json" with { type: "json" };
import subsceneSheet from "../src/episodes/003-mascot-intro/audio-sync/cue-subscenes.json" with { type: "json" };
import { openingPeek, openingShots } from "../src/episodes/003-mascot-intro/opening-shots.ts";
import { openingCues, stagingMascotPlans, topicCues } from "../src/episodes/003-mascot-intro/staging-timing.ts";
import { episode003Assembly, episode003SourceFrames, proposedIntroCut } from "../src/episodes/003-mascot-intro/review-timing.ts";
import { validateMascotTrack } from "../src/mascot/mascot-production.ts";
import { bodyFrameToDeliveryFrame, deliveryFrameToBodyFrame } from "../src/utils/episode-assembly.ts";

test("the six registered topic PNGs retain their source hashes, canvas and valid presentation windows", () => {
  assert.equal(artwork.assets.length, topicCues.length);
  assert.equal(new Set(artwork.assets.map(({ id }) => id)).size, 6);
  assert.equal(new Set(artwork.assets.map(({ path }) => path)).size, 6);
  for (const { id, path, sha256, width, height, presentationBounds: bounds, alphaBounds } of artwork.assets) {
    const png = readFileSync(new URL(`../public/${path}`, import.meta.url));
    assert.equal(createHash("sha256").update(png).digest("hex"), sha256, id);
    assert.equal(png.subarray(12, 16).toString(), "IHDR", id);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[25]], [width, height, 6], id);
    const [left, top, right, bottom] = alphaBounds;
    assert.ok(0 <= bounds.x && bounds.x <= left && 0 <= bounds.y && bounds.y <= top, id);
    assert.ok(right <= bounds.x + bounds.width && bounds.x + bounds.width <= width, id);
    assert.ok(bottom <= bounds.y + bounds.height && bounds.y + bounds.height <= height, id);
  }
});

test("the six environment plates match the registered PNGs and display windows", () => {
  assert.deepEqual(Object.keys(roomPack.assets), ["E01", "E02", "E03", "E05", "E06", "E07"]);
  for (const asset of Object.values(roomPack.assets)) {
    const png = readFileSync(new URL(`../public/${asset.path}`, import.meta.url));
    assert.equal(createHash("sha256").update(png).digest("hex"), asset.sha256, asset.path);
    assert.equal(png.subarray(12, 16).toString(), "IHDR", asset.path);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[25]], [asset.width, asset.height, 6]);
    const { x, y, width, height } = asset.presentationBounds;
    assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0);
    assert.ok(x + width <= asset.width && y + height <= asset.height);
  }
});

test("EP03 uses a grounded arrival at the brand seam and a contiguous performance track", () => {
  const assembly = episode003Assembly();
  const { issues, runs } = validateMascotTrack(stagingMascotPlans, { width: 1920, height: 1080, fps: assembly.fps });
  assert.deepEqual(issues, []);
  assert.equal(runs.length, 1);
  assert.equal(runs[0].from, proposedIntroCut);
  assert.equal(runs.at(-1)!.from + runs.at(-1)!.durationInFrames, episode003SourceFrames);
  assert.equal(runs.at(-1)!.appearance.exit?.duration, 0);
  assert.equal(openingCues.at(-1)!.endFrameExclusive, proposedIntroCut);
  for (const cues of [openingCues, topicCues]) {
    for (let i = 1; i < cues.length; i++) assert.equal(cues[i].startFrame, cues[i - 1].endFrameExclusive);
  }
  const run = runs[0];
  assert.equal(run.performances[0].id, "physical-arrival");
  assert.equal(run.performances[0].move?.steps, 2);
  assert.equal(run.appearance.enter?.duration, 0);
  assert.equal(run.performances[1].id, "vanakkam");
  assert.equal(run.performances[1].from, proposedIntroCut + 54);
  assert.equal(run.accessories.filter(({ kind }) => kind === "bulb").length, 1);
  assert.equal(run.performances.filter(({ move }) => move?.steps).length, 3);
  for (const cue of topicCues) {
    assert.equal(run.performances.find(({ from }) => from === cue.startFrame)?.mode, "supporting", cue.cueId);
  }
});

test("all 29 EP03 subscenes cover the original narration through the branded edit", () => {
  const assembly = episode003Assembly();
  const { subScenes } = subsceneSheet;
  assert.equal(subScenes.length, 29);
  assert.equal(assembly.durationInFrames, 3861);
  assert.deepEqual(assembly.segments.map(({ startFrame }) => startFrame), [0, 864, 1014, 3705, 3711]);
  assert.equal(assembly.holdFrames, 6);
  let expectedStart = 0;
  for (const cue of subScenes) {
    assert.equal(cue.startFrame, expectedStart, cue.cueId);
    for (let frame = cue.startFrame; frame < cue.endFrameExclusive; frame++) {
      const deliveryFrame = bodyFrameToDeliveryFrame(frame, assembly);
      assert.equal(deliveryFrame, cue.compositionStartFrame + frame - cue.startFrame, cue.cueId);
      assert.equal(deliveryFrameToBodyFrame(deliveryFrame, assembly), frame, cue.cueId);
    }
    expectedStart = cue.endFrameExclusive;
  }
  assert.equal(expectedStart, episode003SourceFrames);
});

test("the peek and face reveal precede the locked intro and the coffee offer is brief", () => {
  assert.equal(openingShots[0].start, 0);
  assert.equal(openingPeek.eyeContact, 36);
  assert.equal(openingShots.at(-1)!.id, "face");
  assert.equal(openingShots.at(-1)!.start, 801);
  const coffee = openingShots.findIndex(({ id }) => id === "coffee");
  assert.ok(openingShots[coffee + 1].start - openingShots[coffee].start < 60);
  for (let i = 1; i < openingShots.length; i++) {
    assert.ok(openingShots[i].start > openingShots[i - 1].start);
  }
  assert.ok(openingShots.at(-1)!.start < proposedIntroCut);
});
