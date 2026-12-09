import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import manifest from "../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json" with { type: "json" };
import { MASCOT_EMOTIONS, MAX_ACTING_INTENSITY, sampleMascotActing } from "../src/mascot/mascot-acting.ts";
import {
  FACE_REALISM_EMOTIONS, MOUTH_CLEARANCE, realisticEye, realisticMouth,
} from "../src/mascot/mascot-face-realism.ts";
import { redesign } from "../src/mascot/mascot-redesign.ts";

test("the five-pose review uses the registered reference-derived textures", () => {
  assert.deepEqual(FACE_REALISM_EMOTIONS, ["neutral", "warm", "surprised", "discovery", "sadness"]);
  const textures = manifest.faceRealismReview;
  assert.equal(textures.bandOrder.length, 6);
  assert.deepEqual(Object.keys(textures.files), ["cheek-relief.png", "iris-left.png", "iris-right.png", "lip-lid-bands.png"]);
  for (const [file, digest] of Object.entries(textures.files)) {
    const path = new URL(`../${redesign.root}/${textures.path}/${file}`, import.meta.url);
    const png = readFileSync(path);
    assert.equal(createHash("sha256").update(png).digest("hex"), digest, file);
    assert.equal(png[25], 6, file);
    const size = file.startsWith("iris") ? [80, 80] : file.startsWith("cheek") ? [296, 103] : [128, 192];
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], size, file);
  }
});

test("mouth surfaces stay between the nose and davara through intensities and transitions", () => {
  const intensities = [0, 0.25, 0.5, 0.75, 1, MAX_ACTING_INTENSITY];
  for (const from of MASCOT_EMOTIONS) {
    for (const emotion of MASCOT_EMOTIONS) {
      for (const intensity of intensities) {
        for (const time of [0, 0.1, 0.25, 0.5, 0.75, 1, 1.2, 1.5, 1.9, 2.25]) {
          const pose = sampleMascotActing({ from, emotion, intensity, onset: 1, hold: 0.3, release: 0.75 }, time, 2.25);
          for (const y of [-1, 0, 1]) {
            const mouth = realisticMouth(pose.mouth, { x: y, y });
            const fits = mouth.upper.every((sample) => sample.top >= MOUTH_CLEARANCE.nose - 1e-8)
              && mouth.lower.every((sample) => sample.bottom <= MOUTH_CLEARANCE.davara + 1e-8);
            assert.ok(fits, `${from} to ${emotion}, intensity ${intensity}, time ${time}`);
            assert.equal(mouth.upper.length, mouth.lower.length);
            assert.ok(mouth.halfWidth >= 15 && mouth.halfWidth <= 66);
          }
        }
      }
    }
  }
  const sample = sampleMascotActing({ emotion: "surprised", onset: 0, release: 0 }, 0);
  const first = realisticMouth(sample.mouth);
  assert.ok(first.cavity[48].bottom - first.cavity[48].top > 20);
  assert.deepEqual(realisticMouth(sample.mouth), first);
});

test("the textured eye apertures keep gaze and pupil size independent of blinking", () => {
  for (const emotion of MASCOT_EMOTIONS) {
    const pose = sampleMascotActing({ emotion, onset: 0, release: 0 }, 0);
    for (const side of ["L", "R"] as const) {
      const a = realisticEye(side, pose, 1, { x: -1, y: 0 });
      const b = realisticEye(side, pose, 0, { x: 1, y: 0 });
      assert.equal(b.open, 0);
      assert.ok(b.aperture.every(({ top, bottom }) => top === bottom));
      assert.ok(a.aperture.some(({ top, bottom }) => bottom - top > 15));
      assert.equal(a.pupilRadius, b.pupilRadius);
      assert.equal(b.iris.x - a.iris.x, 26);
    }
  }
});
