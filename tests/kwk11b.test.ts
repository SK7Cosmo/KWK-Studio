import assert from "node:assert/strict";
import test from "node:test";
import sceneSheet from "../src/episodes/003-mascot-intro/audio-sync/cue-scenes.json" with { type: "json" };
import subsceneSheet from "../src/episodes/003-mascot-intro/audio-sync/cue-subscenes.json" with { type: "json" };
import visualSheet from "../src/episodes/003-mascot-intro/audio-sync/visual-cues.json" with { type: "json" };
import mascotSheet from "../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json" with { type: "json" };
import { episode003Assembly, kwk11bReviewTiming, kwk11b1ReviewTiming } from "../src/episodes/003-mascot-intro/review-timing.ts";
import { sampleAccessory } from "../src/mascot/mascot-accessories.ts";
import { GESTURE_NAMES, resolvePerformance, sampleVanakkam, vanakkamArm, vanakkamPalm } from "../src/mascot/mascot-animation.ts";
import { mascotCapabilities } from "../src/mascot/mascot-presets.ts";
import { sampleMascotRun, validateMascotPlan, validateMascotTrack, type MascotScenePlan } from "../src/mascot/mascot-production.ts";
import { redesign, redesignRig } from "../src/mascot/mascot-redesign.ts";
import { sampleAppearance, sampleMascotCues, sampleMascotMove } from "../src/mascot/mascot-scene.ts";
import { assembleBrandedEpisode, bodyFrameToDeliveryFrame, deliveryFrameToBodyFrame } from "../src/utils/episode-assembly.ts";
import { buildDeliveryTimingReport } from "../src/utils/delivery-timing.ts";

const format = { fps: 30, width: 1920, height: 1080 };

test("Episode 003 uses each decoded narration frame once, with a configurable interior break", () => {
  const assembly = episode003Assembly();
  assert.deepEqual(assembly.segments.map(({ kind, startFrame, endFrameExclusive, sourceStartFrame }) =>
    [kind, startFrame, endFrameExclusive, sourceStartFrame]), [
    ["content", 0, 864, 0], ["intro", 864, 1014, undefined], ["content", 1014, 3705, 864],
    ["hold", 3705, 3711, undefined], ["outro", 3711, 3861, undefined],
  ]);
  assert.equal(assembly.pictureHandoffEndFrame, 3726);
  for (const cut of [1, 864, assembly.contentFrames - 1]) {
    const candidate = episode003Assembly(cut);
    const sourceFrames = [];
    for (let delivery = 0; delivery < candidate.durationInFrames; delivery += 1) {
      const source = deliveryFrameToBodyFrame(delivery, candidate);
      if (source !== null) {
        sourceFrames.push(source);
        assert.equal(bodyFrameToDeliveryFrame(source, candidate), delivery);
      }
    }
    assert.deepEqual(sourceFrames, Array.from({ length: 3555 }, (_, frame) => frame));
    assert.equal(bodyFrameToDeliveryFrame(3555, candidate), 3705);
  }
  for (const frame of [0, -1, 864.1, 3555, Infinity]) assert.throws(() => episode003Assembly(frame), /introAtSourceFrame/);
  assert.throws(() => assembleBrandedEpisode({ fps: 30, contentFrames: 90, introAtSourceFrame: 12 }), /requires an intro/);
  assert.throws(() => deliveryFrameToBodyFrame(3861, assembly), /outside the delivery/);
});

test("reverse mapping preserves bare and prefix playback and reports interrupted source spans", () => {
  const input = { fps: 30, contentFrames: 60 };
  const bare = assembleBrandedEpisode(input);
  const prefix = assembleBrandedEpisode({ ...input, introFrames: 15 });
  assert.equal(deliveryFrameToBodyFrame(0, bare), 0);
  assert.equal(deliveryFrameToBodyFrame(14, prefix), null);
  assert.equal(deliveryFrameToBodyFrame(15, prefix), 0);
  assert.equal(deliveryFrameToBodyFrame(74, prefix), 59);
  const report = buildDeliveryTimingReport({ ...input, episodeId: "fixture", introFrames: 15, introAtSourceFrame: 30,
    narration: { startFrame: 0, endFrameExclusive: 60 },
    scenes: [{ id: "before", startFrame: 0, endFrameExclusive: 30 }, { id: "after", startFrame: 30, endFrameExclusive: 60 }],
  });
  assert.equal(report.scenes[0].delivery.endFrameExclusive, 30);
  assert.equal(report.scenes[1].delivery.startFrame, 45);
  assert.deepEqual(report.narration?.delivery.sourceSlices?.map(({ startFrame, endFrameExclusive }) =>
    [startFrame, endFrameExclusive]), [[0, 30], [45, 75]]);
});

test("visual, scene, and subscene cues agree with the branding frame grid and review edit", () => {
  const { assembly, ranges, sequences, durationInFrames } = kwk11bReviewTiming();
  assert.equal(assembly.durationInFrames, sceneSheet.composition.durationInFrames);
  for (const cue of [...sceneSheet.scenes, ...subsceneSheet.subScenes]) {
    assert.equal(bodyFrameToDeliveryFrame(cue.startFrame, assembly), cue.compositionStartFrame);
    assert.equal(bodyFrameToDeliveryFrame(cue.endFrameExclusive - 1, assembly) + 1, cue.compositionEndFrameExclusive);
  }
  assert.deepEqual(visualSheet.visualCues.map(({ cueId }) => cueId), subsceneSheet.subScenes.map(({ cueId }) => cueId));
  assert.ok(ranges[0].start < 864 && ranges[0].end > 1014);
  assert.deepEqual(sequences.map(({ from, durationInFrames: span }) => [from, from + span]),
    [[0, 1319], [1319, 1685], [1685, durationInFrames]]);
  assert.equal(durationInFrames, 2060);
  assert.deepEqual(kwk11b1ReviewTiming(), { sourceStart: 864, trimBefore: 1014, durationInFrames: 1049 });
});

test("Vanakkam brings both dedicated palms to one upright seam through the bow", () => {
  assert.ok(mascotCapabilities.gestures.includes("vanakkam"));
  assert.deepEqual([0, .15, .35, .55, .62, .77, .9, 1].map((progress) => {
    const { close, bow } = sampleVanakkam(progress);
    return [Math.sign(close), Math.sign(bow)];
  }), [[0, 0], [1, 0], [1, 0], [1, 1], [1, 1], [1, 1], [1, 0], [0, 0]]);
  const { center, halfGap, wristY } = vanakkamPalm;
  for (const progress of [.34, .42, .55, .62, .78]) {
    const { close } = sampleVanakkam(progress);
    const left = vanakkamArm(redesignRig.armL, "L", close);
    const right = vanakkamArm(redesignRig.armR, "R", close);
    assert.deepEqual(left.wrist, { x: center - halfGap, y: wristY });
    assert.deepEqual(right.wrist, { x: center + halfGap, y: wristY });
    assert.equal(Math.abs(left.angle) + Math.abs(right.angle), 0);
    assert.ok(left.elbow.x < left.wrist.x && right.elbow.x > right.wrist.x);
  }
  const state = (progress: number) => resolvePerformance(90, 30, {
    gesture: "vanakkam", gestureTime: progress * 3.72, gestureDuration: 3.72, intensity: .7, idleIntensity: .12,
  }, { rig: redesignRig });
  assert.ok(state(.55).squashY < state(.35).squashY);
  assert.equal(state(0).shoulderL, state(1).shoulderL);
  assert.equal(state(0).greeting, 0);
  assert.equal(state(1).greeting, 0);
});

test("two- and three-step movement alternate planted feet, share the travel path and settle exactly", () => {
  const start = { position: { x: .59, y: .805 }, scale: .87 };
  const feet = { left: redesign.anchors.footL.x - 512, right: redesign.anchors.footR.x - 512 };
  for (const steps of [2, 3] as const) {
    const move = { position: { x: .638, y: .805 }, scale: .87, duration: 2.2, steps };
    const at = (fraction: number) => sampleMascotMove(start, move, fraction * move.duration, 1920, feet);
    const atTravel = (phase: number) => at(.10 + .79 * phase / steps);
    const plant = (phase: number, side: keyof typeof feet) => {
      const value = atTravel(phase);
      assert.equal(value.walk?.[side].y, 0);
      assert.ok(Math.abs(value.walk!.bounce) <= 4);
      return value.position.x * 1920 + (value.walk![side].x + feet[side]) * value.scale;
    };
    assert.ok(Math.abs(plant(.35, "left") - plant(.75, "left")) < 1e-9);
    assert.ok(Math.abs(plant(1.2, "right") - plant(1.7, "right")) < 1e-9);
    assert.deepEqual(at(.08).position, start.position);
    assert.ok(at(.08).walk!.sway < 0);
    assert.ok(atTravel(.5).walk!.right.y < 0);
    assert.ok(atTravel(1.5).walk!.left.y < 0);
    assert.ok(atTravel(.5).walk!.swing * atTravel(1.5).walk!.swing < 0);
    assert.ok(at(.2).position.x < at(.8).position.x);
    assert.deepEqual(at(1).position, move.position);
    assert.equal(at(1).scale, move.scale);
    assert.equal(at(1).walk!.weight, 0);
    assert.deepEqual(at(.73), at(.73));
  }
});

test("Episode 003 settles before the scene boundary and stays mounted through the authored expressions", () => {
  const { issues, runs } = validateMascotTrack(mascotSheet.plans, format);
  assert.deepEqual(issues, []);
  assert.equal(runs.length, 2);
  const [first, second] = runs;
  assert.equal(first.from, 864);
  const local = (source: number) => source - first.from;
  const firstStep = sampleMascotRun(first, local(1040), format);
  assert.ok(firstStep.walk && firstStep.placement.position.x > .59);
  const before = sampleMascotRun(first, local(1098), format);
  const after = sampleMascotRun(first, local(1099), format);
  assert.equal(before.walk?.weight, 0);
  assert.deepEqual(after.placement, before.placement);
  assert.equal(sampleMascotRun(first, local(1143), format).placement.position.x, .638);
  const personality = first.performances.slice(3, -1).map(({ acting }) => acting.emotion);
  assert.deepEqual(personality.filter((emotion, index) => emotion !== personality[index - 1]),
    ["warm", "curious", "thinking", "happy", "surprised", "amusement"]);
  assert.deepEqual(second.performances.slice(1, 5).map(({ acting }) => acting.emotion), ["warm", "curious", "curious", "warm"]);
  assert.deepEqual(second.performances.slice(-3).map(({ acting }) => acting.emotion), ["amusement", "thinking", "warm"]);
  for (const run of runs) {
    for (const cue of run.performances.slice(1)) {
      const boundary = cue.from - run.from;
      const prev = sampleMascotRun(run, boundary - 1, format);
      const next = sampleMascotRun(run, boundary, format);
      assert.ok(Math.abs(prev.facePose.mouth.open - next.facePose.mouth.open) < .03, cue.id);
      assert.ok(Math.abs(prev.facePose.eyeL.open - next.facePose.eyeL.open) < .03, cue.id);
      assert.equal(sampleAppearance(boundary, 30, run.durationInFrames, run.appearance).opacity, 1);
      assert.ok(Math.abs(prev.placement.position.x - next.placement.position.x) < .002, cue.id);
    }
  }
  const naming = second.performances.find(({ id }) => id === "naming-curiosity")!;
  assert.deepEqual(sampleMascotRun(second, naming.from - second.from + 30, format).facePose.gaze, { x: 0, y: 0 });
  assert.deepEqual(first.accessories.map(({ kind }) => kind), ["question", "thought", "sparkles", "exclamation"]);
  assert.deepEqual(second.accessories.map(({ kind }) => kind), ["question", "thought"]);
  const wave = sampleMascotRun(second, 1155, format);
  assert.ok(wave.cues.some(({ gesture }) => gesture === "wave"));
  const start = sampleAppearance(0, 30, first.durationInFrames, first.appearance);
  assert.deepEqual(start.offset, { x: -32, y: 16 });
  assert.equal(start.opacity, 0);
  assert.ok(second.from > first.from + first.durationInFrames);
  assert.equal(sampleAppearance(first.durationInFrames - 1, 30, first.durationInFrames, first.appearance).opacity, 0);
  const placement = before.placement;
  const defaults = { ...placement, expression: "warm" as const, intensity: 1, speed: 1 };
  assert.deepEqual(sampleMascotCues(before.cues, local(1098) / 30, defaults),
    sampleMascotCues(after.cues, local(1098) / 30, defaults));
});

test("expression effects are opt-in, cue-local and checked along the moving mascot", () => {
  const cue = { id: "react", at: 0, duration: 3, preset: "observation", position: { x: .24, y: .8 }, scale: .34,
    move: { position: { x: .65, y: .8 }, scale: .42, duration: 2 } };
  const scene = { id: "effect", startSeconds: 0, endSeconds: 3 };
  const run = (props = {}) => validateMascotTrack([{ scene, cues: [{ ...cue, ...props }] }], format);
  assert.deepEqual(run().runs[0].accessories, []);
  const effect = { kind: "thought", at: 1.6, duration: 1, enter: .2, exit: .3 };
  const result = run({ effect });
  assert.deepEqual(result.issues, []);
  const [thought] = result.runs[0].accessories;
  assert.equal(thought.anchor.space, "mascot");
  assert.equal(sampleAccessory(thought, 1.59), null);
  assert.equal(sampleAccessory(thought, 1.6)?.opacity, 0);
  assert.equal(sampleAccessory(thought, 2)?.opacity, 1);
  assert.ok(sampleAccessory(thought, 2.5)!.opacity < 1);
  assert.equal(sampleAccessory(thought, 2.61), null);
  assert.match(run({ effect, accessory: "question" }).issues[0], /Choose one/);
  assert.match(run({ effect: { ...effect, duration: 2 } }).issues[0], /inside its cue/);
  const protectedAreas = [{ id: "effect copy", x: .71, y: .61, width: .05, height: .04 }];
  const [performance] = validateMascotPlan({ scene, protectedAreas, cues: [{ ...cue, effect }] }, format).performances;
  const { placement } = sampleMascotRun(result.runs[0], 60, format);
  assert.throws(() => performance.checkEffect(placement.position, placement.scale, 2),
    /thought overlaps protected area "effect copy"/);
});

test("Episode 003 stages and releases distinct body gestures with optional effects", () => {
  assert.deepEqual(mascotCapabilities.gestures, GESTURE_NAMES);
  const { issues, runs } = validateMascotTrack(mascotSheet.plans, format);
  assert.deepEqual(issues, []);
  const [run] = runs;
  const placeholders = { position: { x: .5, y: .8 }, scale: 1, intensity: 1, speed: 1, expression: "warm" as const };
  const sample = (seconds: number) => {
    const { expression, intensity, gesture, gestureTime, gestureDuration, gestureStrength } =
      sampleMascotCues(run.cues, seconds, placeholders);
    return resolvePerformance(Math.round(seconds * format.fps), format.fps, {
      expression, intensity, gesture, gestureTime, gestureDuration, gestureStrength, idleIntensity: 0,
    }, { rig: redesignRig });
  };
  for (const [gesture, peak, check] of [
    ["lean-in", .44, (state: ReturnType<typeof sample>) => state.tilt > 2 && state.squashY < 1],
    ["ponder", .76, (state: ReturnType<typeof sample>) => Math.abs(state.shoulderR) > 45 && state.shoulderL === 0],
    ["celebrate", .58, (state: ReturnType<typeof sample>) => state.bob < -4 && state.elbowL > 30 && state.elbowR < -30],
    ["recoil", .39, (state: ReturnType<typeof sample>) => state.tilt < -2 && state.elbowL > 25 && state.elbowR < -25],
    ["chuckle", .34, (state: ReturnType<typeof sample>) => state.bob < -3],
  ] as const) {
    const cue = run.cues.find((item) => item.gesture === gesture)!;
    assert.ok(check(sample(cue.at + peak)), gesture);
    for (const seconds of [cue.at, cue.at + cue.gestureDuration!]) {
      const state = sample(seconds);
      assert.deepEqual([state.bob, state.shoulderL, state.shoulderR], [0, 0, 0], gesture);
    }
  }
  const scaleAt = (frame: number) => sampleMascotRun(run, frame, format).placement.scale;
  assert.ok(scaleAt(84) > scaleAt(400) && scaleAt(400) > scaleAt(1047));
  const withoutEffects = (mascotSheet.plans as MascotScenePlan[]).map((plan) => ({
    ...plan, cues: plan.cues.map(({ effect: _effect, ...cue }) => cue),
  }));
  const optOut = validateMascotTrack(withoutEffects, format);
  assert.deepEqual(optOut.issues, []);
  assert.deepEqual(optOut.runs[0].cues, run.cues);
  assert.deepEqual(optOut.runs[0].accessories, []);
});

test("track validation catches obstructed swept paths, visible entrances and broken continuity", () => {
  const plan = {
    scene: { id: "path", startSeconds: 0, endSeconds: 4 },
    cues: [{ id: "walk", at: 0, duration: 4, preset: "observation", scale: .42, position: { x: .25, y: .8 },
      move: { duration: 3, position: { x: .75, y: .8 }, scale: .42 } }],
  };
  assert.deepEqual(validateMascotTrack([plan], format).issues, []);
  const protectedAreas = [{ id: "center art", x: .49, y: .6, width: .02, height: .21 }];
  assert.match(validateMascotTrack([{ ...plan, protectedAreas }], format).issues[0], /overlaps protected area "center art"/);
  const [cue] = plan.cues;
  assert.match(validateMascotTrack([{ ...plan, cues: [{ ...cue, move: { ...cue.move, steps: 3 } }] }],
    format).issues[0], /exceeds the short walk range/);
  assert.match(validateMascotTrack([{ ...plan, cues: [{ ...cue, enter: { duration: .4, offset: { x: -240, y: 0 } } }] }],
    format).issues[0], /safe area/);
  assert.match(validateMascotTrack([{ ...plan, cues: [{ ...cue, continuation: true }] }], format).issues[0], /adjacent cue/);
});
