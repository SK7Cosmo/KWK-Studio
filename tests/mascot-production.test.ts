import assert from "node:assert/strict";
import test from "node:test";
import { accessoryKinds } from "../src/mascot/mascot-accessories.ts";
import { EXPRESSION_NAMES, GESTURE_NAMES } from "../src/mascot/mascot-animation.ts";
import { mascotRehearsal } from "../src/mascot/mascot-rehearsal.ts";
import { mascotCapabilities, mascotPresets } from "../src/mascot/mascot-presets.ts";
import { chooseMascotFallback, validateMascotPlan, type MascotScenePlan } from "../src/mascot/mascot-production.ts";
import { videoFormats } from "../src/utils/video.ts";

const landscape = { ...videoFormats.landscape, fps: 30 };
const scene = { id: "S04", startSeconds: 8.015, endSeconds: 12.025 };
const observation = { id: "quiet", preset: "observation", at: 0.04, duration: 0.9 } as const;

test("the approved feature registry resolves to the existing rig and every preset compiles", () => {
  assert.deepEqual(mascotCapabilities.expressions, EXPRESSION_NAMES);
  assert.deepEqual(mascotCapabilities.gestures, GESTURE_NAMES);
  assert.deepEqual(Object.keys(mascotCapabilities.accessories).sort(), [...accessoryKinds].sort());
  for (const preset of Object.keys(mascotPresets)) {
    const review = validateMascotPlan({
      scene, cues: [{ id: preset, at: 0, preset, ...(preset === "explanation" ? { pointAt: { x: 0.8, y: 0.4 } } : {}) }],
    }, landscape);
    assert.deepEqual(review.issues, [], preset);
    assert.equal(review.performances.length, 1);
  }
});

test("scene-local cues round at recording-relative boundaries and reject invalid windows", () => {
  const plan = { scene, cues: [observation] } satisfies MascotScenePlan;
  for (const fps of [24, 30, 60]) {
    const format = { ...landscape, fps };
    const frames = Math.round(scene.endSeconds * fps) - Math.round(scene.startSeconds * fps);
    const { performances, issues } = validateMascotPlan(plan, format, frames);
    assert.deepEqual(issues, []);
    assert.equal(performances[0].from, Math.round((scene.startSeconds + observation.at) * fps) - Math.round(scene.startSeconds * fps));
    assert.equal(performances[0].durationInFrames, Math.round((scene.startSeconds + observation.at + observation.duration) * fps)
      - Math.round((scene.startSeconds + observation.at) * fps));
    assert.match(validateMascotPlan(plan, format, frames + 1).issues[0], /same positive number of frames/);
  }
  const issues = validateMascotPlan({
    scene, cues: [observation, { ...observation, id: "late", at: 4 }, { ...observation, id: "overlap", at: 0.2 }, observation],
  }, landscape);
  assert.match(issues.issues.join("\n"), /fit its narration scene/);
  assert.match(issues.issues.join("\n"), /overlaps another cue/);
  assert.match(issues.issues.join("\n"), /Duplicate cue id/);
  assert.deepEqual(issues.performances, []);
});

test("technical QA rejects malformed options, incompatible pairs, clipping and protected region overlap", () => {
  const badCues: [object, RegExp][] = [
    [{ preset: "constructor" }, /Unsupported preset/],
    [{ accessory: "sunglasses" }, /Unsupported accessory/],
    [{ preset: "greeting", accessory: "magnifier" }, /incompatible with the wave gesture/],
    [{ preset: "explanation" }, /requires pointAt/],
    [{ preset: "curiosity", pointAt: { x: 0.7, y: 0.3 } }, /requires a pointing performance/],
    [{ scale: 0 }, /scale must be/],
    [{ orientation: "sideways" }, /Unsupported orientation/],
    [{ intensity: NaN }, /intensity must be/],
    [{ intensity: null }, /intensity must be/],
    [{ position: { x: 0.02, y: 0.5 } }, /clip or violate/],
    [{ speed: 9 }, /Unsupported cue field/],
    [{ preset: "greeting", gestureAt: 0.85 }, /must leave at least/],
    [{ gaze: { x: 2, y: 0 } }, /gaze.x must be/],
    [{ preset: "celebration", accessory: "book" }, /Held book is deferred/],
  ];
  for (const [override, diagnostic] of badCues) {
    const plan = { scene, cues: [{ ...observation, ...override }] };
    assert.match(validateMascotPlan(plan, landscape).issues[0], diagnostic);
  }
  const plans = { scene, protectedAreas: [{ id: "caption", x: 0.38, y: 0.77, width: 0.3, height: 0.1 }], cues: [observation] };
  assert.match(validateMascotPlan(plans, landscape).issues[0], /overlaps protected area "caption"/);
  assert.match(validateMascotPlan({ scene, cues: [observation], safeMargins: { horizontal: 0.08, vertical: 0.2 } },
    landscape).issues[0], /safe area/);
  const atEdge = { ...observation, position: { x: 0.2, y: 0.8 }, scale: 0.58 };
  assert.deepEqual(validateMascotPlan({ scene, cues: [atEdge] }, landscape).issues, []);
  assert.match(validateMascotPlan({ scene, cues: [{ ...atEdge, accessory: "magnifier" }] }, landscape).issues[0],
    /held magnifier would clip/);
});

test("magnifier attachment is passive unless explicitly paired with opposite-hand pointing", () => {
  const cue = { ...observation, preset: "investigation", duration: 2 } as const;
  const compile = (overrides: Partial<MascotScenePlan["cues"][number]>) =>
    validateMascotPlan({ scene, cues: [{ ...cue, ...overrides }] }, landscape).performances[0];
  assert.equal(compile({}).interaction, "hold");
  assert.deepEqual(compile({}).props.cues, []);
  for (const orientation of ["normal", "mirrored"] as const) {
    const active = compile({ orientation, pointAt: { x: 0.8, y: 0.49 }, gestureAt: 0.5 });
    assert.equal(active.interaction, "hold-and-point");
    assert.equal(active.props.cues[0].at, 0.5);
    assert.deepEqual(active.props.accessories[0].anchor, { space: "hand", side: orientation === "normal" ? "L" : "R" });
  }
  assert.equal(chooseMascotFallback(cue).preset, "observation");
  const explicit = validateMascotPlan({
    scene, cues: [{ ...cue, pointAt: { x: 0.68, y: 0.46 }, gesture: "point" }],
  }, landscape);
  assert.deepEqual(explicit.issues, []);
  assert.equal(explicit.performances[0].props.cues[0].gestureDuration, cue.duration);
  const fallback = chooseMascotFallback({ ...cue, gesture: "peekaboo", gestureAt: 0.5, gestureDuration: 1.4 });
  assert.equal(fallback.gesture, undefined);
  assert.equal(fallback.gestureDuration, undefined);
  assert.deepEqual(validateMascotPlan({ scene, cues: [fallback] }, landscape).issues, []);
});

test("the rehearsal validates in both formats after explicit cue fallback", () => {
  for (const format of ["landscape", "portrait"] as const) {
    const rehearsal = mascotRehearsal(format);
    assert.match(rehearsal.rejected[0], /Held book is deferred/);
    assert.equal(rehearsal.fallback.preset, "explanation");
    assert.equal(rehearsal.fallback.accessory, null);
    for (const { plan, durationInFrames } of rehearsal.scenes) {
      assert.deepEqual(validateMascotPlan(plan, { ...videoFormats[format], fps: 30 }, durationInFrames).issues, []);
    }
  }
});
