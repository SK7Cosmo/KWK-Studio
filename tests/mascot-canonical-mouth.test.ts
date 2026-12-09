import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import manifest from "../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json" with { type: "json" };
import { MASCOT_EMOTIONS, MAX_ACTING_INTENSITY, sampleMascotActing } from "../src/mascot/mascot-acting.ts";
import { canonicalMouth, canonicalMouthClearance, canonicalMouthMeasurements } from "../src/mascot/mascot-canonical-mouth.ts";
import { redesign } from "../src/mascot/mascot-redesign.ts";

const measure = canonicalMouthMeasurements;
const fullPose = (emotion: (typeof MASCOT_EMOTIONS)[number]) =>
  canonicalMouth(sampleMascotActing({ emotion, onset: 0, release: 0 }, 0).mouth);
const centerThickness = (band: ReturnType<typeof canonicalMouth>["upper"]) => band[64].bottom - band[64].top;

test("R2 extracts its lip-only texture from the registered canonical measurements", () => {
  const asset = manifest.canonicalMouthReview;
  const data = readFileSync(new URL(`../${redesign.root}/${asset.path}`, import.meta.url));
  assert.equal(createHash("sha256").update(data).digest("hex"), asset.sha256);
  assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20), data[25]], [128, 64, 6]);
  assert.deepEqual(asset.bandOrder, ["upper lip", "lower lip"]);
  assert.deepEqual(measure.corners, [{ x: 457, y: 524 }, { x: 562, y: 523 }]);
  assert.deepEqual([measure.width, measure.noseWidth, measure.upperThickness, measure.lowerThickness], [105, 53, 11, 13]);
  assert.deepEqual([measure.noseClearance, measure.rimClearance], [7, 18]);
  assert.equal(measure.widthToNose.toFixed(2), "1.98");
  assert.equal(measure.seamRise, 18.5);
});

test("canonical greeting proportions anchor the deformation and full lips remain expressive", () => {
  const greeting = fullPose("warm");
  const neutral = fullPose("neutral");
  const happy = fullPose("happy");
  const surprise = fullPose("surprised");
  const discovery = fullPose("discovery");
  const sadness = fullPose("sadness");
  const celebration = fullPose("excited");
  assert.equal(greeting.halfWidth * 2, measure.width);
  assert.deepEqual(greeting.corners, measure.corners);
  assert.ok(Math.abs(centerThickness(greeting.upper) - measure.upperThickness) < 0.3);
  assert.ok(Math.abs(centerThickness(greeting.lower) - measure.lowerThickness) < 0.3);
  assert.ok(Math.abs(greeting.center.y - measure.center.y) < 1);
  assert.ok(neutral.halfWidth / greeting.halfWidth > 0.85);
  assert.ok(sadness.corners.every((corner) => corner.y > sadness.upper[64].bottom + 5));
  assert.ok(happy.halfWidth > greeting.halfWidth && discovery.halfWidth > greeting.halfWidth);
  assert.ok(celebration.halfWidth > happy.halfWidth);
  assert.ok(surprise.halfWidth < neutral.halfWidth && surprise.halfWidth * 2 > measure.noseWidth * 1.25);
  assert.ok(centerThickness(surprise.cavity) > 13);
  assert.ok(centerThickness(fullPose("thinking").cavity) < 2);
});

test("all presets and transitions preserve lip volume and fit the measured facial window", () => {
  const intensitySamples = [0, 0.25, 0.5, 0.75, 1, MAX_ACTING_INTENSITY];
  for (const from of MASCOT_EMOTIONS) {
    for (const emotion of MASCOT_EMOTIONS) {
      for (const intensity of intensitySamples) {
        for (const time of [0, 0.1, 0.25, 0.5, 0.75, 1, 1.2, 1.5, 1.9, 2.25]) {
          const pose = sampleMascotActing({ from, emotion, intensity, onset: 1, hold: 0.3, release: 0.75 }, time, 2.25);
          for (const y of [-1, 0, 1]) {
            const mouth = canonicalMouth(pose.mouth, { x: y, y });
            const fits = mouth.upper.every((column, i) => {
              const clearance = canonicalMouthClearance(column.x);
              return column.top >= clearance.nose - 1e-7 && mouth.lower[i].bottom <= clearance.davara + 1e-7
                && mouth.cavity[i].top >= column.top - 1e-7
                && mouth.cavity[i].bottom <= mouth.lower[i].bottom + 1e-7;
            });
            assert.ok(fits, `${from} → ${emotion}, intensity ${intensity}, time ${time}`);
            assert.ok(mouth.halfWidth * 2 >= measure.noseWidth * 1.25);
            assert.ok(centerThickness(mouth.upper) >= 9.25);
            assert.ok(centerThickness(mouth.lower) >= 10.65);
          }
        }
      }
    }
  }
});

test("extreme custom mouth controls soften the contour without thinning the lips", () => {
  for (const width of [0.38, 1.55]) for (const open of [0, 0.6, 1])
    for (const curve of [-1, 1.15]) for (const skew of [-0.8, 0.85]) for (const round of [0, 1]) {
      const mouth = canonicalMouth({ width, open, curve, skew, round }, { x: -1, y: 1 });
      assert.ok(mouth.upper.every((column, i) => {
        const bounds = canonicalMouthClearance(column.x);
        return column.top >= bounds.nose - 1e-7 && mouth.lower[i].bottom <= bounds.davara + 1e-7;
      }));
      assert.ok(centerThickness(mouth.upper) >= 9.25 && centerThickness(mouth.lower) >= 10.65);
    }
});
