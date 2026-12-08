import assert from "node:assert/strict";
import test from "node:test";
import {
  accessoryKinds, handGrips, resolveHandGrip, sampleAccessory, type MascotAccessory,
} from "../src/mascot/mascot-accessories.ts";
import registry from "../src/mascot/mascot-registry.json" with { type: "json" };
import { deformArmPoint, gesturePose, resolvePerformance, type MascotArmRig } from "../src/mascot/mascot-animation.ts";
import { groundPlacement, sampleAppearance, sampleMascotCues } from "../src/mascot/mascot-scene.ts";

const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} vs ${expected}`);

test("ground placement fits both canvases and round-trips mirrored scene coordinates", () => {
  const anchor = { x: 512, y: 886 };
  for (const size of [{ width: 1920, height: 1080 }, { width: 1080, height: 1920 }]) {
    const placed = groundPlacement(size, {
      position: { x: 0.99, y: 0.99 }, scale: 2, orientation: "mirrored",
      safeMargins: { horizontal: 0.1, vertical: 0.1 },
    }, anchor);
    assert.deepEqual(placed.project(anchor), { x: placed.x, y: placed.y });
    assert.ok(placed.scale < 2);
    assert.ok(placed.x + placed.scale * 410 <= size.width * 0.9 + 1e-8);
    assert.ok(placed.y + placed.scale * 44 <= size.height * 0.9 + 1e-8);
    assert.ok(placed.y - placed.scale * 790 >= size.height * 0.1 - 1e-8);
    const designPoint = { x: 700, y: 472 };
    const projected = placed.project(designPoint);
    assert.ok(projected.x < placed.x);
    const restored = placed.unproject({ x: projected.x / size.width, y: projected.y / size.height });
    near(restored.x, designPoint.x);
    near(restored.y, designPoint.y);
  }
  const unlocked = groundPlacement({ width: 1080, height: 1920 }, {
    position: { x: 1.1, y: 1.2 }, scale: 2, safeMargins: false,
  }, anchor);
  near(unlocked.x, 1188);
  near(unlocked.y, 2304);
  assert.equal(unlocked.scale, 2);
});

test("appearance windows sample local time and fade at the exact first and last frames", () => {
  for (const fps of [24, 30, 60]) {
    const at = { at: 1, duration: 3, enter: { duration: 0.5, offset: { x: 20, y: 0 } }, exit: { duration: 0.5 } };
    const sample = (frame: number) => sampleAppearance(frame, fps, 5 * fps, at);
    assert.equal(sample(fps - 1).visible, false);
    assert.equal(sample(fps).localFrame, 0);
    assert.equal(sample(fps).opacity, 0);
    assert.equal(sample(fps).offset.x, 20);
    assert.equal(sample(2 * fps).opacity, 1);
    assert.equal(sample(4 * fps - 1).opacity, 0);
    assert.equal(sample(4 * fps).visible, false);
  }
});

test("cue lanes hold values, ease interrupted moves, release gaze and cap gestures at a following cue", () => {
  const defaults = { position: { x: 0.25, y: 0.85 }, scale: 1, intensity: 1, speed: 1, expression: "warm" as const };
  const cues = [
    { at: 0, gesture: "point", gestureDuration: 4, scale: 2, transition: 2,
      gazeTarget: { x: 0.73, y: 0.4 }, pointTarget: { x: 0.8, y: 0.3 } },
    { at: 1, scale: 1, transition: 1, expression: "thinking" },
    { at: 3, gazeTarget: null, pointTarget: null, transition: 0.5, gesture: "nod", gestureDuration: 1 },
  ] as const;
  const sample = (time: number) => sampleMascotCues(cues, time, defaults);
  near(sample(1).scale, 1.5);
  near(sample(1.5).scale, 1.25);
  near(sample(2).scale, 1);
  near(sample(2).gestureStrength, 20 / 27);
  assert.equal(sample(3).gesture, "nod");
  near(sample(3).gestureStrength, 0);
  assert.equal(sample(3).point, null);
  near(sample(3.25).gaze.influence, 0.5);
  near(sample(4).gaze.influence, 0);
  assert.deepEqual(sample(3.25), sampleMascotCues([...cues].reverse(), 3.25, defaults));
  assert.equal(sample(8).gestureStrength, 0);
});

test("scene pointing chooses the outward arm and an extreme raise preserves the shoulder cross-section", () => {
  const left = gesturePose("point", 1, 1, undefined, 11, { x: 88, y: 200 });
  const right = gesturePose("point", 1, 1, undefined, 11, { x: 944, y: 200 });
  assert.ok(left.targetL && left.targetL.x < 320 && left.targetL.y < 573);
  assert.equal(left.targetR, null);
  assert.ok(right.targetR && right.targetR.x > 700 && right.targetR.y < 572);
  assert.equal(right.targetL, null);
  const rig: MascotArmRig = {
    shoulder: { x: 700, y: 572 }, elbow: { x: 765, y: 675 }, wrist: { x: 742, y: 703 }, hand: { x: 742, y: 706 },
  };
  const pose = { shoulder: -137, elbow: 29, wrist: 14 };
  const socket = deformArmPoint(rig.shoulder, rig, pose);
  assert.deepEqual(socket, { x: rig.shoulder.x - 19, y: rig.shoulder.y });
  const root = deformArmPoint({ x: 687, y: 561 }, rig, pose);
  const upper = deformArmPoint({ x: 736, y: 596 }, rig, pose);
  near(Math.hypot(upper.x - root.x, upper.y - root.y), Math.hypot(49, 35));
  const grip = deformArmPoint(rig.hand, rig, pose);
  const neutralGrip = deformArmPoint(rig.hand, rig, { shoulder: 0, elbow: 0, wrist: 0 });
  assert.deepEqual(neutralGrip, rig.hand);
  assert.ok(grip.y < rig.shoulder.y);
  const offsetGrip = deformArmPoint({ x: rig.hand.x + 8, y: rig.hand.y }, rig, pose);
  near(Math.hypot(offsetGrip.x - grip.x, offsetGrip.y - grip.y), 8);
});

test("restraint can suppress idle without disabling authored gestures", () => {
  const still = resolvePerformance(9, 30, { idleIntensity: 0, intensity: 1 });
  near(still.bob, 0);
  near(still.shoulderR, 0);
  const bounce = resolvePerformance(9, 30, { idleIntensity: 0, gesture: "bounce", intensity: 1 });
  assert.ok(bounce.bob < 0);
  assert.notEqual(bounce.shoulderR, 0);
});

test("both palm contacts follow hand rotation and scene scale while the opposite arm points", () => {
  const rig = { armL: registry.rig.arms.L, armR: registry.rig.arms.R };
  for (const side of ["L", "R"] as const) {
    const arm = registry.rig.arms[side];
    const neutral = { shoulder: 0, elbow: 0, wrist: 0 };
    assert.notDeepEqual(handGrips[side].contact, arm.hand);
    assert.deepEqual(resolveHandGrip(side, arm, neutral), { position: handGrips[side].contact, angle: 0 });
    const bent = { shoulder: side === "L" ? 72 : -72, elbow: 28, wrist: -24 };
    const shifted = resolveHandGrip(side, arm, bent, { x: 4, y: -3 });
    const contact = handGrips[side].contact;
    assert.deepEqual(shifted.position, deformArmPoint({ x: contact.x + 4, y: contact.y - 3 }, arm, bent));
    const grip = resolveHandGrip(side, arm, bent);
    assert.ok(Math.abs(grip.angle) > 15);
    for (const scale of [0.55, 0.96]) {
      const placement = groundPlacement({ width: 1920, height: 1080 }, {
        position: { x: 0.4, y: 0.86 }, scale, orientation: side === "R" ? "mirrored" : "normal",
      }, registry.anchors.ground);
      const palm = placement.project(grip.position);
      const wrist = placement.project(deformArmPoint(arm.hand, arm, bent));
      near(Math.hypot(palm.x - wrist.x, palm.y - wrist.y),
        scale * Math.hypot(grip.position.x - deformArmPoint(arm.hand, arm, bent).x,
          grip.position.y - deformArmPoint(arm.hand, arm, bent).y));
    }
    const rest = resolvePerformance(23, 30, { idleIntensity: 0 }, { rig });
    const aimed = resolvePerformance(23, 30, {
      gesture: "point", idleIntensity: 0, pointTarget: { x: side === "L" ? 920 : 100, y: 440 },
    }, { rig });
    assert.equal(aimed[`shoulder${side}`], rest[`shoulder${side}`]);
    assert.equal(aimed[`elbow${side}`], rest[`elbow${side}`]);
    assert.equal(aimed[`wrist${side}`], rest[`wrist${side}`]);
    assert.notEqual(aimed[side === "L" ? "shoulderR" : "shoulderL"], 0);
  }
});

test("hand-capable accessories have deterministic windows and held grips do not drift on entry", () => {
  for (const kind of accessoryKinds) {
    if (kind === "book") continue;
    const accessory: MascotAccessory = { id: kind, kind, at: 1, duration: 2, anchor: { space: "hand", side: "R" } };
    assert.equal(sampleAccessory(accessory, 0.9), null);
    assert.equal(sampleAccessory(accessory, 3), null);
    assert.equal(sampleAccessory(accessory, 1)?.opacity, 0);
    assert.equal(sampleAccessory(accessory, 1.15)?.rise, 0);
    assert.equal(sampleAccessory(accessory, 2)?.opacity, 1);
    assert.ok((sampleAccessory(accessory, 2.9)?.opacity ?? 1) < 1);
    assert.deepEqual(sampleAccessory(accessory, 2.3), sampleAccessory(accessory, 2.3));
    const floating: MascotAccessory = { ...accessory, anchor: { space: "mascot", position: { x: 760, y: 300 } },
      opacity: 0.6, enter: 0, exit: 0 };
    assert.equal(sampleAccessory(floating, 1)?.opacity, 0.6);
  }
});

test("book artwork accepts a scene anchor and skips deferred hand anchors at runtime", () => {
  const book: MascotAccessory = {
    id: "book", kind: "book", at: 1, duration: 2, anchor: { space: "scene", position: { x: 0.6, y: 0.4 } },
  };
  assert.equal(sampleAccessory(book, 0.9), null);
  assert.equal(sampleAccessory(book, 2)?.opacity, 1);
  assert.equal(sampleAccessory(book, 3), null);

  // Older cue files can reach the runtime as JSON without TypeScript validation.
  const legacyBook: MascotAccessory = JSON.parse(JSON.stringify({
    ...book, anchor: { space: "hand", side: "R" },
  }));
  assert.equal(sampleAccessory(legacyBook, 2), null);
});
