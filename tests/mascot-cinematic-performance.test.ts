import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveHandGrip } from "../src/mascot/mascot-accessories.ts";
import { rotateAround, sampleVanakkam } from "../src/mascot/mascot-animation.ts";
import { bulbEmission, cinematicPack, confettiSample, DISCOVERY_LIGHT_PEAK, greetingArmTurn, greetingHandAngle, greetingSides, greetingWeights, greetingWrist,
  inspectionAngles, inspectionReach, lensGeometry, magnifierAngle, reachingSection, xy } from "../src/mascot/mascot-cinematic.ts";
import { redesign, redesignRig } from "../src/mascot/mascot-redesign.ts";

test("cinematic contact lands on the measured bilateral plate before the bow and holds until upright", () => {
  assert.deepEqual(greetingWeights(sampleVanakkam(.1).close), { hands: 0, contact: 0 });
  assert.equal(greetingWeights(sampleVanakkam(.31).close).contact, 0);
  for (const time of [.34, .36, .52, .64, .78]) {
    const { close } = sampleVanakkam(time);
    assert.deepEqual(greetingWeights(close), { hands: 1, contact: 1 });
    for (const side of greetingSides) {
      const rig = side === "L" ? redesignRig.armL : redesignRig.armR;
      const wrist = greetingWrist(side, close, rig.wrist);
      const registration = cinematicPack.vanakkam.sides[side];
      assert.deepEqual(wrist, xy(registration.wristInBody));
      assert.equal(Math.abs(greetingHandAngle(side, close)), 0);
      const { normal, center } = reachingSection(side, close, 1, rig.shoulder, rig.wrist);
      const axis = xy(registration.contactWrist.inwardAxis);
      assert.ok(Math.abs(normal.x * axis.x + normal.y * axis.y) < 1e-10);
      assert.ok(Math.abs(Math.hypot(center.x - wrist.x, center.y - wrist.y) - 9) < .02);
    }
  }
  assert.equal(sampleVanakkam(.52).bow, 1);
  assert.equal(sampleVanakkam(.78).bow, 0);
  assert.ok(greetingWeights(sampleVanakkam(.83).close).contact < 1);
  assert.deepEqual(greetingWeights(sampleVanakkam(.98).close), { hands: 0, contact: 0 });
});

test("cinematic shoulder-to-wrist path is finite, continuous and independent of render order", () => {
  for (const side of greetingSides) {
    const rig = side === "L" ? redesignRig.armL : redesignRig.armR;
    const sample = (f: number, t: number) => reachingSection(side, sampleVanakkam(f / 140).close, t, rig.shoulder, rig.wrist);
    assert.deepEqual(sample(34, .43), sample(34, .43));
    for (let frame = 1; frame <= 140; frame++) {
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const previous = sample(frame - 1, t);
        const current = sample(frame, t);
        assert.ok(Math.abs(Math.hypot(current.normal.x, current.normal.y) - 1) < 1e-10);
        assert.ok(Math.hypot(current.center.x - previous.center.x, current.center.y - previous.center.y) < 21);
      }
    }
  }
});

test("both inspection grips keep the lens tied to the transformed wrist and pass over a live eye", () => {
  const still = { shoulder: 0, elbow: 0, wrist: 0 };
  assert.equal(inspectionReach(.32, 4.45), 0);
  assert.equal(inspectionReach(1.53, 4.45), 1);
  assert.equal(inspectionReach(4.15, 4.45), 0);
  for (const side of greetingSides) {
    const arm = side === "L" ? redesignRig.armL : redesignRig.armR;
    const eye = side === "L" ? redesign.anchors.eyeL : redesign.anchors.eyeR;
    const lift = inspectionAngles(side, 1, still);
    const grip = resolveHandGrip(side, arm, lift, undefined, redesign.grips);
    const angle = magnifierAngle(side, grip.angle, 1);
    const { center, radii } = lensGeometry(grip.position, angle, 296 / 769);
    assert.ok(Math.hypot(center.x - eye.x, center.y - eye.y) < 8);
    assert.ok(radii.every((r) => r > 50));
    const pivot = { x: 512, y: 885 };
    const asStagePoint = (p: typeof center) => {
      const rotated = rotateAround(p, pivot, 8);
      return { x: 1813 - rotated.x * 1.48, y: -404 + rotated.y * 1.48 };
    };
    const stageCenter = asStagePoint(center);
    const stageGrip = asStagePoint(grip.position);
    assert.ok(Math.abs(Math.hypot(stageCenter.x - stageGrip.x, stageCenter.y - stageGrip.y) - 445 * 296 / 769 * 1.48) < 1e-9);
  }
});

test("the bulb lights gradually and confetti pairs remain deterministic and clear of the face", () => {
  assert.equal(bulbEmission(.92), 0);
  assert.ok(bulbEmission(1.2) < bulbEmission(1.6));
  assert.equal(bulbEmission(2), 1);
  assert.ok(bulbEmission(3.1) > bulbEmission(3.7));
  assert.equal(bulbEmission(4.1), 0);
  for (const backdrop of ["cream", "teal"] as const) {
    for (let index = 0; index < 16; index++) {
      for (const progress of [.1, .3, .65, .9]) {
        const sprite = confettiSample(index, progress, backdrop);
        assert.deepEqual(sprite, confettiSample(index, progress, backdrop));
        assert.ok(Math.abs(sprite.x) > 100);
        assert.ok(!sprite.plate.includes(`-${backdrop}-`));
      }
    }
  }
});

test("the polished greeting interpolates through both handoffs and lands on the original contact pose", () => {
  const motion = (progress: number) => {
    const { close } = sampleVanakkam(progress);
    return { turn: greetingArmTurn(close, true), ...greetingWeights(close, true) };
  };
  assert.deepEqual(motion(0), { turn: 0, hands: 0, contact: 0 });
  assert.deepEqual(motion(1), motion(0));
  for (const p of [.34, .52, .64, .78]) assert.deepEqual(motion(p), { turn: 1, hands: 1, contact: 1 });
  for (const side of greetingSides) {
    const rig = side === "L" ? redesignRig.armL : redesignRig.armR;
    const sample = (time: number, along: number) => reachingSection(
      side, sampleVanakkam(time).close, along, rig.shoulder, rig.wrist, true,
    );
    for (const along of [0, .25, .5, .75, 1]) {
      assert.deepEqual(sample(.52, along), reachingSection(side, 1, along, rig.shoulder, rig.wrist));
      for (let tick = 1; tick <= 140; tick++) {
        const previous = sample((tick - 1) / 140, along).center;
        const current = sample(tick / 140, along).center;
        assert.ok(Math.hypot(current.x - previous.x, current.y - previous.y) < 19);
      }
    }
  }
});

test("the polished illumination rises smoothly to the surprise peak and fades out", () => {
  const light = (seconds: number) => bulbEmission(seconds, true);
  assert.equal(light(1.09), 0);
  assert.equal(light(DISCOVERY_LIGHT_PEAK), 1);
  assert.equal(light(4.06), 0);
  for (let frame = 1; frame <= 146; frame++) {
    assert.ok(Math.abs(light(frame / 30) - light((frame - 1) / 30)) < .08);
  }
});
