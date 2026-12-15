import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import type { MascotAccessory } from "../src/mascot/mascot-accessories.ts";
import { accessoryKinds } from "../src/mascot/mascot-accessories.ts";
import { MASCOT_EMOTIONS } from "../src/mascot/mascot-acting.ts";
import { GESTURE_NAMES, resolvePerformance, rotateAround, sampleVanakkam } from "../src/mascot/mascot-animation.ts";
import {
  gestureRegistry, getGestureDefinition, interpolateArmJoint, mirrorArmPose, sampleModularGesture,
  validArmPose, validModularGesture, type ModularGesture,
} from "../src/mascot/mascot-gestures.ts";
import {
  gestureBeatSeconds, gestureCloseupBeats, gestureCloseupTimes, gestureCoverageBeats, gestureHeartBeats,
  gestureMasterBeats, gesturePortraitBeats, gestureShowcaseBeats,
} from "../src/mascot/mascot-gesture-review.ts";
import { videoConfig } from "../src/utils/video.ts";
import { handPlateAngle, registerContactArms, resolveHandPlates, validHandPlate, type HandPlate, type ModularHandPack } from "../src/mascot/mascot-hand-plates.ts";
import { g03HandPack } from "../src/mascot/mascot-heart-pack.ts";
import { handPosePack } from "../src/mascot/mascot-hand-pose-pack.ts";
import { modularArmSection, sampleModularArm } from "../src/mascot/mascot-modular-arm.ts";
import { redesign } from "../src/mascot/mascot-redesign.ts";

test("required gestures and variations use the same registry and valid authored poses", () => {
  const required = Array.from({ length: 14 }, (_, i) => `G${String(i + 1).padStart(2, "0")}`);
  assert.deepEqual(Object.keys(gestureRegistry), [...required, "V01", "V02"]);
  assert.deepEqual(new Set(gestureCoverageBeats.map(({ cue }) => cue.id)), new Set(Object.keys(gestureRegistry)));
  for (const [id, def] of Object.entries(gestureRegistry)) {
    if ("arm" in def) {
      assert.ok(validArmPose(def.arm, "L"), id);
      assert.ok(validArmPose(mirrorArmPose(def.arm), "R"), id);
      const reviewedSides = gestureCoverageBeats.filter(({ cue }) => cue.id === id).map(({ cue }) => cue.side);
      assert.deepEqual(new Set(reviewedSides), new Set(["L", "R"]));
    }
    if ("pair" in def) {
      assert.ok(validArmPose(def.pair.L, "L"), id);
      assert.ok(validArmPose(def.pair.R, "R"), id);
    }
  }
  assert.ok(!validArmPose({ ...gestureRegistry.G01.arm, angle: NaN }, "L"));
  assert.ok(!validArmPose({ ...gestureRegistry.G01.arm, wrist: { x: 512, y: 800 } }, "L"));
});

test("mirroring reflects the reference joints and reverses hand rotation", () => {
  const left = sampleModularGesture({ id: "G07", side: "L" }, 1.21).arms!.L!.pose;
  const right = sampleModularGesture({ id: "G07", side: "R" }, 1.21).arms!.R!.pose;
  assert.deepEqual(right, mirrorArmPose(left));
  assert.ok(Math.abs(mirrorArmPose(right).wrist.x - left.wrist.x) < 1e-10);
  assert.deepEqual(mirrorArmPose(mirrorArmPose(gestureRegistry.G05.arm)), gestureRegistry.G05.arm);
  assert.notDeepEqual(gestureRegistry.G05.arm, gestureRegistry.V01.arm);
  assert.equal(gestureRegistry.G05.arm.hand, gestureRegistry.V01.arm.hand);
  assert.equal(gestureRegistry.V02.pair.L.hand, gestureRegistry.G06.arm.hand);
});

test("arm traversal is deterministic across seeking and returns continuously to rest", () => {
  const cue: ModularGesture = { id: "G07", at: 1, duration: 4, hold: 2 };
  assert.deepEqual(sampleModularGesture(cue, 1), {});
  assert.deepEqual(sampleModularGesture(cue, 5), {});
  const weight = (seconds: number) => sampleModularGesture(cue, seconds).arms!.L!.weight;
  assert.ok(weight(1.001) < .00001);
  assert.ok(weight(4.999) < .00001);
  assert.equal(weight(1.5), .5);
  assert.equal(weight(2), 1);
  assert.equal(weight(4.5), .5);
  const frame = 76;
  const sample = sampleModularGesture(cue, frame / 30);
  sampleModularGesture(cue, 1.1);
  assert.deepEqual(sampleModularGesture(cue, frame / 30), sample);
  assert.equal(sampleModularGesture({ ...cue, intensity: .1 }, 2).arms!.L!.weight, 1);
  assert.deepEqual(sampleModularGesture({ ...cue, intensity: 0 }, 3), {});
  const rest = { x: 0, y: 10 }, target = { x: 10, y: 0 }, root = { x: 0, y: 0 };
  const joint = (amount: number) => interpolateArmJoint(root, root, rest, root, target, amount);
  assert.ok(Math.hypot(joint(0).x - rest.x, joint(0).y - rest.y) < 1e-9);
  assert.deepEqual(joint(1), target);
  assert.ok(Math.abs(Math.hypot(joint(.5).x, joint(.5).y) - 10) < 1e-9);
});

test("both count tracks select distinct pose keys and invalid inputs return rest", () => {
  const beats = gestureCoverageBeats.filter(({ cue }) => cue.id === "G10");
  for (const side of ["L", "R"] as const) {
    assert.deepEqual(beats.filter(({ cue }) => cue.side === side).map(({ cue }) =>
      sampleModularGesture(cue, 1.75).arms![side]!.pose.hand),
    ["count-one", "count-two", "count-three", "count-four", "count-five"]);
  }
  assert.equal(getGestureDefinition("toString"), undefined);
  for (const value of [
    { id: "toString" }, { id: "G99" }, { id: "G10", count: 6 }, { id: "G12", side: "L" },
    { id: "G02", side: "X" }, { id: "G02", count: 2 }, { id: "G02", hold: 5 },
    { id: "G02", duration: 0 }, { id: "G02", intensity: NaN }, { id: "G02", at: -.1 },
  ]) {
    const cue = value as ModularGesture;
    assert.equal(validModularGesture(cue), false);
    assert.deepEqual(sampleModularGesture(cue, 1.75), {});
  }
});

test("the master covers the registry with valid plates at every active frame", () => {
  assert.deepEqual(new Set(gestureMasterBeats.map(({ cue }) => cue.id)), new Set(Object.keys(gestureRegistry)));
  assert.equal(new Set(gestureMasterBeats.map(({ key }) => key)).size, gestureMasterBeats.length);
  for (const { cue, accessories } of gestureMasterBeats) {
    for (let frame = 0; frame < gestureBeatSeconds * 30; frame++) {
      const sample = sampleModularGesture(cue, frame / 30, accessories);
      const plates = resolveHandPlates(sample, handPosePack);
      const registered = registerContactArms(sample, plates);
      for (const side of ["L", "R"] as const) {
        if (!sample.arms?.[side]) continue;
        const arm = registered?.[side];
        assert.ok(plates[side] && arm && validArmPose(arm.pose, side), `${cue.id} ${side} at frame ${frame}`);
      }
    }
  }
  assert.equal(handPosePack.poses["heart-half"], g03HandPack.poses["heart-half"]);
  for (const pair of Object.values(handPosePack.poses)) {
    for (const plate of Object.values(pair)) {
      const png = readFileSync(new URL(`../public/${plate.src}`, import.meta.url));
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[25]], [plate.width, plate.height, 6]);
    }
  }
});

test("batch hand registrations preserve the resting silhouette mass across pose shapes", () => {
  // Opaque area at alpha >= 128 on each supplied crop. Area tolerates
  // extended fingers and folded profiles that have different bounds.
  const opaqueArea = {
    "thumbs-up": [19966, 19962],
    "thumbs-down": [21874, 20270],
    palm: [23005, 22610],
    point: [26042, 26301],
    clap: [135309, 130735],
    chin: [70666, 70643],
    hip: [75091, 73681],
    "count-one": [16465, 16478],
    "count-two": [17463, 17377],
    "count-three": [19165, 19141],
    "count-four": [156538, 156538],
    "count-five": [22782, 22269],
  } as const;
  for (const [i, side] of (["L", "R"] as const).entries()) {
    const neutralArea = [5066, 4457][i];
    for (const key of Object.keys(opaqueArea) as Array<keyof typeof opaqueArea>) {
      const { scale, cuffWidth } = handPosePack.poses[key][side];
      const ratio = opaqueArea[key][i] * scale ** 2 / neutralArea;
      assert.ok(ratio >= .82 && ratio <= 1.12, `${key} ${side}: area ratio ${ratio}`);
      const narrowestCuff = key === "clap" ? 22 : key === "count-four" ? 26 : 28;
      assert.ok(cuffWidth! * scale >= narrowestCuff && cuffWidth! * scale <= 36, `${key} ${side}: cuff`);
    }
  }
});

test("the shared pointing plates carry the index tip outward in G05 and upward in V01", () => {
  for (const side of ["L", "R"] as const) {
    for (const id of ["G05", "V01"] as const) {
      const sample = sampleModularGesture({ id, side }, 1.75);
      const plate = resolveHandPlates(sample, handPosePack)[side]!;
      const tip = plate.contacts!.indexTip!;
      const { angle } = sample.arms![side]!.pose;
      const offset = rotateAround({
        x: (tip.x - plate.wrist.x) * plate.scale,
        y: (tip.y - plate.wrist.y) * plate.scale,
      }, { x: 0, y: 0 }, angle - handPlateAngle(plate));
      if (id === "G05") {
        assert.ok(offset.x * (side === "L" ? -1 : 1) > 75 && Math.abs(offset.y) < 34);
      } else {
        assert.ok(offset.y < -75 && Math.abs(offset.x) < 34);
      }
    }
  }
});

test("two-hand timing carries contact intent and Vanakkam uses the legacy envelope", () => {
  assert.equal(sampleModularGesture({ id: "G03" }, 1.75).contact?.gap, 0);
  const cue = { id: "G09", duration: 3, hold: 2 } as const;
  assert.equal(sampleModularGesture(cue, .5).contact?.gap, 0);
  assert.ok(sampleModularGesture(cue, .83).contact!.gap > 65);
  assert.ok(sampleModularGesture(cue, 1.16).contact!.gap < 1e-9);
  const vanakkam = sampleModularGesture({ id: "G13", duration: 3, hold: 2 }, 1.5);
  const legacy = resolvePerformance(45, 30, { gesture: "vanakkam", gestureTime: vanakkam.vanakkamTime, gestureDuration: 1 });
  assert.equal(legacy.greeting, sampleVanakkam(vanakkam.vanakkamTime!).close);
  assert.equal(legacy.greeting, 1);
  assert.equal(resolvePerformance(45, 30).gesture, "none");
  assert.ok(GESTURE_NAMES.includes("wave") && GESTURE_NAMES.includes("vanakkam"));
  assert.deepEqual(sampleModularGesture({ id: "G14" }, 1.5), {});
});

test("active held accessories reserve their side across an entire gesture", () => {
  const magnifier: MascotAccessory = { id: "lens", kind: "magnifier", at: 1.3, duration: 1,
    anchor: { space: "hand", side: "R" } };
  assert.ok(sampleModularGesture({ id: "G05", side: "L" }, .9, [magnifier]).arms?.L);
  assert.deepEqual(sampleModularGesture({ id: "G05", side: "R" }, .9, [magnifier]), {});
  assert.deepEqual(sampleModularGesture({ id: "G03" }, 1.6, [magnifier]), {});
  assert.deepEqual(sampleModularGesture({ id: "G13" }, 1.6, [magnifier]), {});
  assert.ok(sampleModularGesture({ id: "G03", at: 4 }, 5.5, [magnifier]).arms?.R);
  assert.equal(MASCOT_EMOTIONS.length, 15);
  assert.equal(accessoryKinds.length, 9);
  for (const { cue, emotion, accessories } of gestureShowcaseBeats.filter((entry) => entry.accessories)) {
    assert.ok(MASCOT_EMOTIONS.includes(emotion));
    assert.ok(accessories!.every(({ kind }) => accessoryKinds.includes(kind)));
    assert.ok(sampleModularGesture(cue, 1.75, accessories).arms);
  }
});

test("review timing and portrait coverage use the shared video formats", () => {
  const landscape = videoConfig("landscape", gestureShowcaseBeats.length * gestureBeatSeconds);
  const portrait = videoConfig("portrait", gesturePortraitBeats.length * gestureBeatSeconds);
  assert.deepEqual([landscape.width, landscape.height, landscape.fps], [1920, 1080, 30]);
  assert.deepEqual([portrait.width, portrait.height, portrait.fps], [1080, 1920, 30]);
  assert.ok(gesturePortraitBeats.some(({ mirrored }) => mirrored));
  assert.equal(gestureCloseupTimes.length, gestureCloseupBeats.length);
  assert.ok(gestureCloseupTimes.every((seconds) => seconds > 0 && seconds < gestureBeatSeconds));
});

test("hand plates require local sources, registered wrists and complete bilateral artwork", () => {
  const left: HandPlate = {
    src: "shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/heart-L.png",
    width: 128, height: 160, wrist: { x: 64, y: 135 }, wristAxis: { x: 0, y: -1 }, scale: .65,
    contacts: { indexTip: { x: 92, y: 20 }, thumbPad: { x: 105, y: 85 } },
  };
  const right: HandPlate = { ...left, src: left.src.replace("-L", "-R"), wristAxis: { x: 1, y: 0 } };
  assert.ok(validHandPlate(left));
  assert.equal(handPlateAngle(left), 0);
  assert.equal(handPlateAngle(right), 90);
  assert.ok(!validHandPlate({ ...left, src: "https://example.com/heart.png" }));
  assert.ok(!validHandPlate({ ...left, src: "shared/mascot/../heart.png" }));
  assert.ok(!validHandPlate({ ...left, wrist: { x: 500, y: 110 } }));
  assert.ok(!validHandPlate({ ...left, wristAxis: { x: 0, y: 0 } }));
  assert.ok(!validHandPlate({ ...left, cuffWidth: 0 }));

  const heart = sampleModularGesture({ id: "G03" }, 1.75);
  // These synthetic plates are already upright in reference space.
  heart.arms!.L!.pose.angle = 0;
  heart.arms!.R!.pose.angle = 0;
  const oneSide: ModularHandPack = { version: 1, design: "v02", poses: { "heart-half": { L: left } } };
  assert.deepEqual(resolveHandPlates(heart), {});
  assert.deepEqual(resolveHandPlates(heart, oneSide), {});
  assert.deepEqual(resolveHandPlates(heart, { ...oneSide, poses: { "heart-half": { L: left, R: right } } }), { L: left, R: right });
  assert.deepEqual(resolveHandPlates(sampleModularGesture({ id: "G13" }, 1.75), oneSide), {});
  const heartLeft = { ...left, contacts: { indexTip: { x: 124, y: 20 }, thumbPad: { x: 124, y: 85 } } };
  const heartRight = { ...right, wristAxis: left.wristAxis,
    contacts: { indexTip: { x: 4, y: 20 }, thumbPad: { x: 4, y: 85 } } };
  const fitted = registerContactArms(heart, { L: heartLeft, R: heartRight })!;
  assert.equal(fitted.L!.pose.wrist.x + 39, fitted.R!.pose.wrist.x - 39);
  assert.equal(fitted.L!.pose.wrist.y, fitted.R!.pose.wrist.y);
  assert.equal(registerContactArms(heart, { L: heartLeft, R: { ...heartRight, contacts: undefined } }), undefined);
  assert.equal(registerContactArms(heart, { L: heartLeft, R: { ...heartRight, contacts: {
    ...heartRight.contacts, thumbPad: { x: 4, y: 112 },
  } } }), undefined);
});

test("G09's rendered palm landmarks close repeatedly and separate on the shared rig", () => {
  const cue = { id: "G09", duration: 3, hold: 2 } as const;
  for (const seconds of [.5, .83, 1.16, 1.49, 1.82, 2.15, 2.48]) {
    const clap = sampleModularGesture(cue, seconds);
    const plates = resolveHandPlates(clap, handPosePack);
    const arms = registerContactArms(clap, plates)!;
    const [left, right] = (["L", "R"] as const).map((side) => {
      const plate = plates[side]!;
      const rig = sampleModularArm(side, arms[side]!, plate, (point) => point, side === "L" ? 145 : -145, true);
      const palm = plate.contacts!.palm!;
      const offset = rotateAround({ x: (palm.x - plate.wrist.x) * plate.scale, y: (palm.y - plate.wrist.y) * plate.scale },
        { x: 0, y: 0 }, rig.handAngle - handPlateAngle(plate));
      return { x: rig.wrist.x + offset.x, y: rig.wrist.y + offset.y };
    });
    assert.ok(Math.abs(right.x - left.x - clap.contact!.gap) < 1e-8);
    assert.ok(Math.abs(right.y - left.y) < 1e-8);
  }
});

test("the approved G03 plates register both contacts at full extension in every review beat", () => {
  assert.deepEqual(gestureHeartBeats.map(({ mirrored, detail }) => [!!mirrored, !!detail]),
    [[false, false], [true, false], [false, true], [true, true]]);
  for (const { cue } of gestureHeartBeats) {
    const sample = sampleModularGesture(cue, 1.75);
    const plates = resolveHandPlates(sample, g03HandPack);
    const arms = registerContactArms(sample, plates);
    assert.ok(arms?.L && arms.R && plates.L && plates.R);
    for (const name of ["indexTip", "thumbPad"] as const) {
      const points = (["L", "R"] as const).map((side) => {
        const { pose, weight } = arms[side]!;
        assert.equal(weight, 1);
        const plate = plates[side]!;
        const landmark = plate.contacts![name]!;
        const point = rotateAround({
          x: (landmark.x - plate.wrist.x) * plate.scale,
          y: (landmark.y - plate.wrist.y) * plate.scale,
        }, { x: 0, y: 0 }, pose.angle - handPlateAngle(plate));
        return { x: pose.wrist.x + point.x, y: pose.wrist.y + point.y };
      });
      assert.ok(Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) < .25, name);
    }
  }
});

test("the modular arm distributes texture around the bend and follows the cuff tangent", () => {
  const shoulder = { x: 320, y: 555 };
  const elbow = { x: 376, y: 693 };
  const wrist = { x: 435, y: 666 };
  const angle = 65;
  const section = modularArmSection(shoulder, elbow, wrist, angle, 1);
  const mirror = ({ x, y }: typeof wrist) => ({ x: 1025 - x, y });
  const mirrored = modularArmSection(mirror(shoulder), mirror(elbow), mirror(wrist), -angle, 1);
  assert.deepEqual(section(0).center, shoulder);
  assert.deepEqual(section(1).center, wrist);
  const tangent = { x: -section(1).normal.y, y: section(1).normal.x };
  assert.ok(Math.abs(tangent.x - Math.sin(angle * Math.PI / 180)) < 1e-9);
  assert.ok(Math.abs(tangent.y + Math.cos(angle * Math.PI / 180)) < 1e-9);
  const steps = Array.from({ length: 80 }, (_, i) => {
    const { center } = section((i + 1) / 80);
    const previous = section(i / 80).center;
    const reflected = mirrored((i + 1) / 80).center;
    assert.ok(Math.abs(reflected.x - mirror(center).x) < 1e-9 && Math.abs(reflected.y - center.y) < 1e-9);
    return Math.hypot(center.x - previous.x, center.y - previous.y);
  });
  assert.ok(Math.max(...steps) / Math.min(...steps) < 1.1);
});

test("the shared rig retains sockets, segment lengths, arm caliber and hand registration across the cue clock", (t) => {
  const measure = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
  const meshTravel = (rig: ReturnType<typeof sampleModularArm>) => {
    let travel = 0;
    let previous = rig.section(rig.first).center;
    for (let i = 1; i <= 20; i++) {
      const next = rig.section(rig.first + (rig.last - rig.first) * i / 20).center;
      travel += measure(next, previous);
      previous = next;
    }
    return travel;
  };
  let segmentDrift = 0;
  let minMeshTravel = 1;
  let minWidth = 1;
  let maxSocketShift = 0;
  let minimumCuff = Infinity;
  let maximumCuff = 0;
  let samples = 0;
  for (const { cue, accessories } of [...gestureCoverageBeats, ...gestureShowcaseBeats.filter((beat) => beat.accessories)]) {
    for (let frame = 0; frame < gestureBeatSeconds * 30; frame++) {
      const sample = sampleModularGesture(cue, frame / 30, accessories);
      const plates = resolveHandPlates(sample, handPosePack);
      const arms = registerContactArms(sample, plates);
      for (const side of ["L", "R"] as const) {
        const plate = plates[side];
        const arm = arms?.[side];
        if (!plate || !arm) continue;
        const label = `${cue.id} ${side} frame ${frame}`;
        const rig = sampleModularArm(side, arm, plate, (point) => point, side === "L" ? 145 : -145, !!sample.contact);
        const neutral = sampleModularArm(side, { ...arm, weight: 0 }, plate, (point) => point,
          side === "L" ? 145 : -145, !!sample.contact);
        const travelRatio = meshTravel(rig) / meshTravel(neutral);
        assert.ok(travelRatio >= .94 && travelRatio <= 1.14, `${label}: mesh travel ratio ${travelRatio}`);
        minMeshTravel = Math.min(travelRatio, minMeshTravel);
        assert.deepEqual(rig.root, neutral.root, label);
        maxSocketShift = Math.max(maxSocketShift, measure(rig.root, redesign.arms[side].shoulder));
        for (const [length, reference] of [
          [measure(rig.root, rig.elbow), rig.restLengths.upper],
          [measure(rig.elbow, rig.wrist), rig.restLengths.lower],
        ]) {
          assert.ok(length >= reference * .999 && length <= reference * 1.105, label);
          segmentDrift = Math.max(segmentDrift, Math.abs(length / reference - 1));
        }
        for (const t of [.15, .35, .55, .7]) {
          const row = rig.section(rig.first + t * (rig.last - rig.first));
          // A unit transverse axis keeps opposite sides of the texture from
          // collapsing into each other when the two poses face different ways.
          assert.ok(Math.abs(Math.hypot(row.across.x, row.across.y) - 1) < 1e-9, label);
          assert.ok(row.width >= .72 && row.width <= 1, label);
          minWidth = Math.min(minWidth, row.width);
        }
        if (rig.palmMix === 1) {
          assert.ok(measure(rig.section(rig.last).center, rig.wrist) < 1e-8, label);
          const cuffAngle = rig.handAngle * Math.PI / 180;
          const { across } = rig.section(rig.last);
          assert.ok(across.x * -Math.cos(cuffAngle) + across.y * -Math.sin(cuffAngle) > .999, label);
          const sourceCuff = side === "L" ? 40 : 44;
          assert.ok(Math.abs(rig.section(rig.last).width * sourceCuff - plate.cuffWidth! * plate.scale) < 1e-8, label);
          minimumCuff = Math.min(minimumCuff, rig.cuffWidth);
          maximumCuff = Math.max(maximumCuff, rig.cuffWidth);
        }
        if (rig.palmMix < 1) {
          const { center, across } = rig.section(rig.last);
          const restEdge = rotateAround({ x: 1, y: 0 }, { x: 0, y: 0 }, rig.restTurn);
          const underlap = { x: rig.restAnchor.x - center.x, y: rig.restAnchor.y - center.y };
          assert.ok(measure(restEdge, across) < 1e-8, label);
          assert.ok(Math.abs(underlap.x * across.x + underlap.y * across.y) < 1e-8, label);
          assert.ok(underlap.x * across.y - underlap.y * across.x > 0, label);
        }
        if (sample.contact && arm.weight === 1) {
          assert.ok(measure(rig.wrist, arm.pose.wrist) < 1e-8, label);
          assert.ok(Math.abs(Math.sin((rig.handAngle - arm.pose.angle) * Math.PI / 180)) < 1e-8, label);
        }
        assert.equal(neutral.palmMix, 0, label);
        assert.ok(measure(neutral.wrist, neutral.restWrist) < 1e-8, label);
        samples++;
      }
    }
  }
  assert.ok(maxSocketShift <= 7);
  assert.ok(minimumCuff >= 21 && maximumCuff <= 36);
  assert.ok(samples > 2000);
  t.diagnostic(`${samples} arm-frames, maximum segment drift ${(segmentDrift * 100).toFixed(1)}%, minimum mesh travel ${(minMeshTravel * 100).toFixed(1)}% of rest, maximum socket offset ${maxSocketShift.toFixed(1)} px (fixed), minimum projected row multiplier ${minWidth.toFixed(2)}, active cuffs ${minimumCuff.toFixed(1)}–${maximumCuff.toFixed(1)} px`);
});
