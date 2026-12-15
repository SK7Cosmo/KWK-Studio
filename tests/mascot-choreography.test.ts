import assert from "node:assert/strict";
import { test } from "node:test";
import { mascotChoreographyCapabilities } from "../src/mascot/mascot-capabilities.ts";
import { accessoryKinds } from "../src/mascot/mascot-accessories.ts";
import { MASCOT_EMOTIONS } from "../src/mascot/mascot-acting.ts";
import { gestureRegistry } from "../src/mascot/mascot-gestures.ts";
import { reviewChoreography, type ChoreographyPlan } from "../src/mascot/mascot-choreography.ts";
import { sampleMascotRun, validateMascotTrack } from "../src/mascot/mascot-production.ts";
import plan from "../src/mascot/choreography-demo.plan.json" with { type: "json" };
import narration from "../src/mascot/choreography-demo.narration.json" with { type: "json" };

const format = { width: 1920, height: 1080, fps: 30 };
const example = () => structuredClone(plan) as ChoreographyPlan;
const choreography = (beats: ChoreographyPlan["beats"]) => reviewChoreography({ schemaVersion: 1, beats }, narration, format);
const valid = () => choreography(example().beats);

test("capability reference enumerates the actual expression, modular gesture and accessory registries", () => {
  const reference = mascotChoreographyCapabilities;
  assert.deepEqual(reference.expressions.map(({ id }) => id), MASCOT_EMOTIONS);
  assert.deepEqual(reference.gestures.map(({ id }) => id), Object.keys(gestureRegistry));
  assert.deepEqual(reference.accessories.map(({ id }) => id), [...accessoryKinds]);
});

test("the complete demo compiles into nine opt-in performances and preserves two unoccupied narration windows", () => {
  const report = valid();
  assert.deepEqual(report.issues, []);
  assert.equal(report.beats.length, narration.subScenes.length);
  const track = validateMascotTrack(report.plans, format);
  assert.deepEqual(track.issues, []);
  assert.equal(track.runs.length, 9);
  for (const cue of narration.subScenes.filter(({ cueId }) => cueId === "detail" || cueId === "pour")) {
    assert.ok(track.runs.every(({ from, durationInFrames }) =>
      (from + durationInFrames) / format.fps <= cue.startMs / 1000 || from / format.fps >= cue.endMs / 1000));
  }
  const pointing = track.runs.find((run) => run.performances[0].id === "explanation")!;
  const pose = sampleMascotRun(pointing, 36, format);
  assert.equal(pose.modularGesture?.id, "G05");
  assert.equal(pose.modularGesture?.side, "R");
  assert.equal(pointing.performances[0].interaction, "hold-and-point");
  assert.deepEqual(pose.accessories[0].anchor, { space: "hand", side: "L" });
  const celebration = track.runs.find((run) => run.performances[0].id === "celebration")!;
  assert.equal(celebration.accessories[0].kind, "confetti");
  assert.equal(celebration.accessories[0].layer, "behind");
  assert.equal(celebration.accessories[0].backdrop, "cream");
  assert.ok(celebration.accessories[0].at > 0);
});

test("choreography requires one decision per semantic cue and rejects invalid performance evidence", () => {
  const [welcome, ...rest] = example().beats;
  assert.match(choreography(rest).issues.join(), /welcome: Review this narration cue/);
  assert.match(choreography([welcome, welcome, ...rest]).issues.join(), /duplicate choreography cue/);
  assert.match(choreography([{ ...welcome, shotId: "" }, ...rest]).issues.join(), /shot ID/);
  assert.ok(welcome.decision === "perform");
  assert.match(choreography([{ ...welcome, status: "visually-verified", evidence: undefined }, ...rest]).issues.join(), /record a valid implementation status/i);
  assert.match(choreography([{ ...welcome, decision: "rest" }, ...rest]).issues.join(), /rest cue must settle/);
});

test("source narration bounds and modular gesture windows are validated separately", () => {
  const [welcome, ...rest] = example().beats;
  assert.ok(welcome.decision === "perform");
  assert.match(choreography([{ ...welcome, performance: { ...welcome.performance, at: 1 } }, ...rest]).issues.join(),
    /inside its source narration cue/);
  const { performance } = welcome;
  assert.match(choreography([{ ...welcome, performance: { ...performance, modularGesture: { id: "G13", duration: 9 } } }, ...rest]).issues.join(),
    /modular gesture must fit/);
  assert.match(choreography([{ ...welcome, performance: { ...performance, modularGesture: { id: "G10", count: 6 } } }, ...rest] as ChoreographyPlan["beats"]).issues.join(),
    /valid V2 modularGesture/);
});

test("V2 track rejects occupied hands, overlapping steps and continuations", () => {
  const results = valid();
  const pointing = results.plans.find(({ cues }) => cues[0].id === "explanation")!;
  const [cue] = pointing.cues;
  assert.match(validateMascotTrack([{ ...pointing, cues: [{ ...cue, accessorySide: "R" }] }], format).issues.join(), /occupies a hand/);
  assert.match(validateMascotTrack([{ ...pointing, cues: [{ ...cue, modularGesture: { id: "G03", duration: 2 } }] }], format).issues.join(),
    /occupies a hand/);
  assert.match(validateMascotTrack([{ ...pointing, cues: [{ ...cue, continuation: true }] }], format).issues.join(), /standalone appearance/);
  assert.match(validateMascotTrack([{ ...pointing, cues: [{ ...cue, accessory: null, accessorySide: undefined,
    mode: "supporting" }] }], format).issues.join(), /Supporting mode accepts restrained presence/);
  const farewell = results.plans.find(({ cues }) => cues[0].id === "farewell")!;
  assert.match(validateMascotTrack([{ ...farewell, cues: [{ ...farewell.cues[0], modularGesture: { id: "G07", duration: 2 } }] }],
    format).issues.join(), /Finish the steps/);
});

test("timed artwork checks its own safe area and protected areas", () => {
  const bulb = valid().plans.find(({ cues }) => cues[0].id === "discovery")!;
  const blocked = { ...bulb, protectedAreas: [{ id: "caption", x: .423, y: .51, width: .004, height: .02 }] };
  assert.match(validateMascotTrack([blocked], format).issues.join(), /bulb overlaps protected area "caption"/);
});
