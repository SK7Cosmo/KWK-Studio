import assert from "node:assert/strict";
import test from "node:test";
import {
  actingEyeOpenness, actingGaze, DEFAULT_ACTING_RELEASE, isMascotEmotion, MASCOT_EMOTIONS, MAX_ACTING_INTENSITY,
  sampleMascotActing, type MascotActing, type MascotEmotion, type MascotFacePose,
} from "../src/mascot/mascot-acting.ts";
import { blinkOpenness } from "../src/mascot/mascot-animation.ts";
import { blindBeats, comparisonGroups, contactEmotions } from "../src/mascot/mascot-expression-review.ts";
import { mascotCapabilities, mascotPresets } from "../src/mascot/mascot-presets.ts";
import { validateMascotPlan } from "../src/mascot/mascot-production.ts";
import { videoFormats } from "../src/utils/video.ts";

const neutral = sampleMascotActing({}, 2);
const held = (emotion: MascotEmotion, intensity = 1) =>
  sampleMascotActing({ emotion, intensity, onset: 0, release: 0 }, 1);

test("the registered emotions cover both review formats and each existing scenario", () => {
  assert.deepEqual(mascotCapabilities.acting.emotions, MASCOT_EMOTIONS);
  assert.deepEqual(mascotCapabilities.acting.intensityRange, [0, MAX_ACTING_INTENSITY]);
  assert.equal(mascotCapabilities.acting.defaultReleaseSeconds, DEFAULT_ACTING_RELEASE);
  assert.deepEqual(contactEmotions, MASCOT_EMOTIONS);
  assert.deepEqual(blindBeats.map(({ emotion }) => emotion).sort(), [...MASCOT_EMOTIONS].sort());
  assert.deepEqual(comparisonGroups.flat(), [
    "surprised", "discovery", "realization", "curious", "thinking", "investigation", "confusion",
  ]);
  for (const preset of Object.values(mascotPresets)) assert.ok(isMascotEmotion(preset.emotion));
  assert.equal(new Set(MASCOT_EMOTIONS.map((emotion) => JSON.stringify(held(emotion)))).size, 15);
});

test("intensity weights action channels and keeps all frame samples within face geometry bounds", () => {
  for (const emotion of MASCOT_EMOTIONS) {
    assert.deepEqual(held(emotion, 0), neutral);
    for (const intensity of [0.5, 1, MAX_ACTING_INTENSITY]) {
      for (const time of [0, 0.08, 0.33, 0.75, 1.7, 1.9, 2]) {
        const pose = sampleMascotActing({ emotion, intensity }, time, 2);
        const bound = (value: number, min: number, max: number) => assert.ok(value >= min && value <= max, `${emotion}: ${value}`);
        for (const brow of [pose.browL, pose.browR]) {
          bound(brow.lift, -10, 22); bound(brow.angle, -28, 28); bound(brow.arch, 0.55, 1.6);
        }
        for (const eye of [pose.eyeL, pose.eyeR]) {
          bound(eye.open, 0, 1); bound(eye.lower, 0, 1); bound(eye.slant, -1, 1);
        }
        bound(pose.pupilScale, 0.6, 1.1);
        bound(pose.gaze.x, -1, 1); bound(pose.gaze.y, -1, 1);
        bound(pose.mouth.width, 0.38, 1.57); bound(pose.mouth.open, 0, 1);
        bound(pose.mouth.curve, -1.1, 1.25); bound(pose.mouth.skew, -1, 1); bound(pose.mouth.round, 0, 1.25);
      }
    }
  }
  const subtle = held("discovery", 0.5);
  const exaggerated = held("discovery", MAX_ACTING_INTENSITY);
  assert.ok(subtle.mouth.open < held("discovery").mouth.open);
  assert.ok(exaggerated.mouth.open > held("discovery").mouth.open);
  assert.ok(exaggerated.browR.lift > held("discovery").browR.lift);
  assert.deepEqual(held("surprised", 9), held("surprised", MAX_ACTING_INTENSITY));
});

test("the critical reactions differ in their geometry and onset", () => {
  const surprise = held("surprised");
  const discovery = held("discovery");
  const realization = held("realization");
  assert.ok(surprise.mouth.round > discovery.mouth.round && surprise.mouth.width < discovery.mouth.width);
  assert.ok(discovery.mouth.open > realization.mouth.open && discovery.mouth.curve > realization.mouth.curve);
  assert.ok(surprise.browL.lift > discovery.browL.lift && discovery.browL.lift > realization.browL.lift);
  const liftAt = (emotion: MascotEmotion, seconds: number) => sampleMascotActing({ emotion }, seconds).browL.lift / held(emotion).browL.lift;
  assert.ok(liftAt("surprised", 0.1) > liftAt("discovery", 0.1));
  assert.ok(liftAt("discovery", 0.24) > liftAt("realization", 0.24));
  assert.ok(sampleMascotActing({ emotion: "realization" }, 0.16).eyeL.open < neutral.eyeL.open);
});

test("thinking stays alert, investigation scans once and realization widens before smiling", () => {
  const thinking = held("thinking");
  assert.ok(thinking.eyeL.open >= 0.9 && thinking.eyeR.open >= 0.9);
  assert.ok(thinking.gaze.y < 0 && thinking.mouth.open === 0);

  const investigate = (seconds: number) => sampleMascotActing({ emotion: "investigation" }, seconds);
  const focus = investigate(0.38);
  const scan = investigate(0.73);
  assert.ok(focus.eyeL.open > 0.8 && Math.abs(focus.browL.angle) <= 5);
  assert.ok(scan.gaze.x > focus.gaze.x && scan.gaze.y < focus.gaze.y);
  assert.deepEqual(scan.mouth, focus.mouth);
  assert.deepEqual(investigate(1.2), focus);

  const realize = (seconds: number) => sampleMascotActing({ emotion: "realization" }, seconds);
  const contemplating = realize(0.26);
  const waking = realize(0.52);
  const recognition = realize(0.95);
  assert.ok(waking.eyeL.open > contemplating.eyeL.open);
  assert.deepEqual(waking.mouth, neutral.mouth);
  assert.ok(recognition.eyeL.open > waking.eyeL.open);
  assert.ok(recognition.browL.lift > held("warm").browL.lift);
  assert.ok(recognition.mouth.width < held("warm").mouth.width && recognition.mouth.curve > waking.mouth.curve);
});

function faceDifference(a: MascotFacePose, b: MascotFacePose) {
  const values = (pose: MascotFacePose): number[] =>
    Object.values(pose).flatMap((part) => typeof part === "number" ? [part] : Object.values(part));
  const right = values(b);
  return Math.max(...values(a).map((n, index) => Math.abs(n - right[index])));
}

test("frame evaluation is seekable and blends onset, hold and release at their endpoints", () => {
  const acting = { emotion: "thinking", from: "curious", onset: 0.5, hold: 1, release: 0.5 } as const;
  const at = (time: number) => sampleMascotActing(acting, time, 2);
  assert.deepEqual(at(0), held("curious"));
  assert.deepEqual(at(0.5), held("thinking"));
  assert.deepEqual(at(1.5), held("thinking"));
  assert.deepEqual(at(2), neutral);
  for (const time of [0, 0.5, 1.5, 2]) assert.ok(faceDifference(at(time - 0.001), at(time + 0.001)) < 0.001);
  const frames = [0, 11, 35, 58, 60];
  const samples = frames.map((frame) => at(frame / 30));
  assert.deepEqual([...frames].reverse().map((frame) => at(frame / 30)).reverse(), samples);
  assert.deepEqual(sampleMascotActing({ ...acting, hold: 9 }, 1, 1), neutral);
});

test("blinking closes either eye over the acting pose and gaze stays inside its track", () => {
  const pose = held("confusion");
  const blink = Array.from({ length: 90 }, (_, frame) => blinkOpenness(frame, 30));
  const closed = Math.min(...blink);
  assert.ok(closed < 0.04);
  assert.ok(actingEyeOpenness(pose.eyeL, closed) < actingEyeOpenness(pose.eyeR, closed));
  assert.ok(actingEyeOpenness(pose.eyeR, closed) < 0.04);
  assert.equal(actingEyeOpenness(pose.eyeR, 1), pose.eyeR.open);
  assert.equal(actingEyeOpenness(pose.eyeR, 0), 0);
  assert.deepEqual(actingGaze(held("curious"), { x: 1, y: 0 }), { x: 1, y: -0.18 });
  assert.deepEqual(actingGaze(pose), pose.gaze);
});

test("the cue compiler is backward compatible and acting keeps approved gestures, props and gaze", () => {
  const format = { ...videoFormats.landscape, fps: 30 };
  for (const [id, preset] of Object.entries(mascotPresets)) {
    const cue = { id, at: 0, preset: id, gaze: { x: 0.65, y: 0.38 },
      ...(["explanation", "investigation"].includes(id) && { pointAt: { x: 0.8, y: 0.49 } }) };
    const compile = (override = {}) => validateMascotPlan({
      scene: { id: "review", startSeconds: 8, endSeconds: 12 }, cues: [{ ...cue, ...override }],
    }, format);
    const legacy = compile();
    const active = compile({ acting: {} });
    assert.deepEqual(legacy.issues, [], id);
    assert.deepEqual(active.issues, [], id);
    const { acting, ...unchanged } = active.performances[0].props;
    assert.equal(acting?.emotion, preset.emotion);
    assert.deepEqual(unchanged, legacy.performances[0].props);
  }
});

test("missing acting names use safe defaults and malformed external acting cues are reported", () => {
  assert.deepEqual(sampleMascotActing({ emotion: "constructor" } as unknown as MascotActing, 2), neutral);
  assert.deepEqual(sampleMascotActing({}, 2), neutral);
  const compile = (acting: unknown) => validateMascotPlan({
    scene: { id: "review", startSeconds: 8, endSeconds: 12 },
    cues: [{ id: "reaction", at: 0, duration: 2, preset: "observation", acting }],
  }, { ...videoFormats.landscape, fps: 30 });
  const acting = { emotion: "realization", from: "thinking", onset: 0.65, hold: 0.6, release: 0.3, intensity: 0.75 };
  assert.deepEqual(compile(acting).performances[0].props.acting, acting);
  for (const malformed of [null, { emotion: "missing" }, { from: null }, { hold: -1 }, { intensity: 2 },
    { onset: NaN }, { onset: 1, hold: 1, release: 1 }, { x: true }]) {
    assert.match(compile(malformed).issues.join("\n"), /acting/i);
  }
});
