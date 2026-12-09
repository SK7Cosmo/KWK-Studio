import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import manifest from "../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json" with { type: "json" };
import registry from "../src/mascot/mascot-registry.json" with { type: "json" };
import { actingGaze, MASCOT_EMOTIONS, sampleMascotActing } from "../src/mascot/mascot-acting.ts";
import { resolveHandGrip } from "../src/mascot/mascot-accessories.ts";
import { deformArmPoint, resolvePerformance } from "../src/mascot/mascot-animation.ts";
import { showcaseChapters, stageAccessories } from "../src/mascot/mascot-master-showcase.ts";
import { validateMascotPlan } from "../src/mascot/mascot-production.ts";
import { DEFAULT_MASCOT_DESIGN, legacyFacePose, redesign, redesignEye, redesignMouth, redesignRig } from "../src/mascot/mascot-redesign.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url));
const sha256 = (data: Buffer) => createHash("sha256").update(data).digest("hex");

test("the default design registers all isolated plates with the supplied reference provenance", () => {
  assert.equal(DEFAULT_MASCOT_DESIGN, "v02");
  assert.equal(registry.designs.v01.role, "historical");
  assert.ok(registry.sourceReference.path.startsWith(registry.designs.v01.root));
  assert.equal(sha256(read(registry.sourceReference.path)), registry.sourceReference.sha256);
  assert.equal(sha256(read(manifest.sourceReference.path)), manifest.sourceReference.sha256);
  assert.equal(manifest.sourceReference.role, "visual-reference-only");
  assert.deepEqual(manifest.canvas, registry.canvas);
  assert.deepEqual(Object.keys(manifest.plates).sort(), [
    "arm-left", "arm-right", "brow-left", "brow-right", "coffee", "davara-back", "davara-front",
    "foot-left", "foot-right", "hand-left", "hand-right", "leg-left", "leg-right", "nose", "pottu", "tumbler",
  ]);
  for (const [name, plate] of Object.entries(manifest.plates)) {
    const png = read(`${redesign.root}/${name}.png`);
    assert.equal(sha256(png), plate.sha256, name);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[24], png[25]], [1024, 1024, 8, 6], name);
    assert.deepEqual(plate.alphaExtrema, [0, 255], name);
    assert.ok(plate.anchor in redesign.anchors && plate.transparentFraction > 0.78, name);
    const [x0, y0, x1, y1] = plate.bounds;
    assert.ok(x0 >= 230 && y0 >= 300 && x1 < 795 && y1 <= 887, name);
  }
  assert.equal(manifest.plates["davara-front"].anchor, manifest.plates["davara-back"].anchor);
  assert.ok(manifest.plates["davara-front"].zOrder > manifest.plates.tumbler.zOrder);
  assert.ok(manifest.plates["davara-back"].reconstructed && manifest.plates.tumbler.reconstructed);
  for (const name of ["pottu", "nose"] as const) {
    const { x, y } = redesign.anchors[name];
    const [x0, y0, x1, y1] = manifest.plates[name].bounds;
    assert.ok(x >= x0 && x < x1 && y >= y0 && y < y1, name);
  }
  assert.ok(Math.abs(redesign.anchors.pottu.x - (redesign.anchors.browL.x + redesign.anchors.browR.x) / 2) < 1);
});

test("all 15 redesigned expressions stay registered at maximum intensity and survive a blink", () => {
  const signatures = new Set<string>();
  for (const emotion of MASCOT_EMOTIONS) {
    const pose = sampleMascotActing({ emotion, onset: 0, intensity: 1.25, release: 0 }, 0);
    const gaze = actingGaze(pose);
    const eyes = (["L", "R"] as const).map((side) => redesignEye(side, pose, 1, gaze));
    const mouth = redesignMouth(pose.mouth);
    const signature = JSON.stringify({ eyes, mouth, left: pose.browL, right: pose.browR });
    assert.ok(!signatures.has(signature), emotion);
    signatures.add(signature);
    assert.ok(mouth.spread >= 15 && mouth.spread <= 66 && mouth.top >= 490 && mouth.bottom < 575, emotion);
    for (const [index, side] of (["L", "R"] as const).entries()) {
      const eye = eyes[index];
      assert.ok(Math.abs(eye.iris.x - eye.center.x) < 20 && Math.abs(eye.iris.y - eye.center.y) < 24, emotion);
      assert.ok(eye.open >= 0 && eye.open <= 1 && eye.pupilRadius > 6 && eye.pupilRadius < 15, emotion);
      assert.equal(redesignEye(side, pose, 0, gaze).open, 0, emotion);
      assert.deepEqual(redesignEye(side, pose, 1, gaze), eye, emotion);
    }
  }
  assert.equal(signatures.size, 15);
});

test("the redesigned grips track their actual hand plate through shared deformation", () => {
  for (const side of ["L", "R"] as const) {
    const grip = redesign.grips[side].contact;
    const hand = manifest.plates[side === "L" ? "hand-left" : "hand-right"];
    assert.ok(grip.x > hand.bounds[0] && grip.x < hand.bounds[2]);
    assert.ok(grip.y > hand.bounds[1] && grip.y < hand.bounds[3]);
    for (const frame of [19, 4, 40, 5, 19]) {
      const state = resolvePerformance(frame, 30, { gesture: "wave", gestureTime: frame / 30 },
        { rig: redesignRig, durationInFrames: 60 });
      const angles = side === "L"
        ? { shoulder: state.shoulderL, elbow: state.elbowL, wrist: state.wristL }
        : { shoulder: state.shoulderR, elbow: state.elbowR, wrist: state.wristR };
      const sample = resolveHandGrip(side, redesign.arms[side], angles, undefined, redesign.grips);
      assert.deepEqual(sample.position, deformArmPoint(grip, redesign.arms[side], angles));
      assert.ok(Number.isFinite(sample.angle));
    }
  }
});

test("the new design can perform original cues and the complete cinematic timeline", () => {
  const legacy = validateMascotPlan({ scene: { id: "compatibility", startSeconds: 2, endSeconds: 7 },
    cues: [{ id: "look", at: 0, duration: 3, preset: "observation" }] }, { width: 1920, height: 1080, fps: 30 });
  assert.deepEqual(legacy.issues, []);
  const { props } = legacy.performances[0];
  assert.equal(props.acting, undefined);
  const sample = (frame: number) => legacyFacePose(resolvePerformance(frame, 30, props,
    { rig: redesignRig, durationInFrames: 90 }).expression);
  const rest = sample(38);
  sample(3);
  assert.deepEqual(sample(38), rest);
  const prior = showcaseChapters(false).flatMap(({ chapter }) => chapter.beats);
  assert.equal(prior.filter((beat) => beat.preset || beat.cue?.gesture === "peekaboo").length, 12);
  const cinematic = showcaseChapters(true);
  assert.deepEqual(new Set(cinematic.flatMap(({ chapter }) => chapter.beats.map((beat) => beat.acting.emotion))),
    new Set(MASCOT_EMOTIONS));
  assert.deepEqual(new Set(cinematic.flatMap(({ chapter }) => stageAccessories(chapter, true).map((entry) => entry.kind))),
    new Set(Object.keys(registry.production.accessories)));
});
