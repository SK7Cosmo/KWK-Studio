import assert from "node:assert/strict";
import test from "node:test";
import { MASCOT_EMOTIONS, sampleMascotActing } from "../src/mascot/mascot-acting.ts";
import {
  CANONICAL_SHOWCASE_SECONDS, CANONICAL_TITLE_SECONDS, canonicalCueExample,
  CINEMATIC_MASTER_SHOWCASE_SECONDS, MASTER_SHOWCASE_SECONDS, performanceCues, scenarioId, scenarioLabel, showcaseCueEvents,
  showcaseChapters, stageAccessories,
} from "../src/mascot/mascot-master-showcase.ts";
import { mascotCapabilities, mascotPresets } from "../src/mascot/mascot-presets.ts";
import { validateMascotPlan } from "../src/mascot/mascot-production.ts";
import { DEFAULT_MASCOT_DESIGN, DEFAULT_MASCOT_FACE_FINISH, redesign } from "../src/mascot/mascot-redesign.ts";
import manifest from "../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json" with { type: "json" };
import { officialClips } from "../src/utils/production-branding.ts";
import { DEFAULT_FPS, secondsToFrames, videoFormats } from "../src/utils/video.ts";

test("the cinematic master preserves every baseline scenario and its frozen capabilities", () => {
  const baseline = showcaseChapters(false);
  const cinematic = showcaseChapters(true);
  assert.equal(secondsToFrames(MASTER_SHOWCASE_SECONDS), 2100);
  assert.equal(secondsToFrames(CINEMATIC_MASTER_SHOWCASE_SECONDS), 2820);
  assert.deepEqual(cinematic.filter(({ chapter }) => !chapter.d2Only).map(({ chapter }) => chapter),
    baseline.map(({ chapter }) => chapter));
  const baselineBeats = baseline.flatMap(({ chapter }) => chapter.beats);
  assert.equal(baselineBeats.length, 15);
  assert.deepEqual(baselineBeats.flatMap((beat) => beat.preset ? [beat.preset] : []).sort(), Object.keys(mascotPresets).sort());
  assert.equal(baselineBeats.filter((beat) => beat.cue?.gesture === "peekaboo").length, 1);
  const gestures = new Set(cinematic.flatMap(({ chapter }) => performanceCues(chapter, true)
    .flatMap((cue) => cue.gesture ? [cue.gesture] : [])));
  assert.deepEqual(gestures, new Set(["none", "wave", "point", "nod", "think", "peekaboo", "bounce"]));
  const accessories = cinematic.flatMap(({ chapter }) => stageAccessories(chapter, true));
  assert.deepEqual(new Set(accessories.map(({ kind }) => kind)), new Set(Object.keys(mascotCapabilities.accessories)));
  assert.equal(accessories.find(({ kind }) => kind === "magnifier")?.anchor.space, "hand");
  assert.equal(accessories.find(({ kind }) => kind === "book")?.anchor.space, "scene");
  assert.equal(accessories.find(({ kind }) => kind === "confetti")?.layer, "behind");
});

test("all named emotions hold their pose within visible, contiguous cinematic beats", () => {
  const chapters = showcaseChapters(true);
  const covered = new Set(chapters.flatMap(({ chapter }) => chapter.beats.map((beat) => beat.acting.emotion)));
  assert.deepEqual(covered, new Set(MASCOT_EMOTIONS));
  let previousEnd: number = officialClips.intro.seconds;
  for (const { chapter, at, end } of chapters) {
    assert.equal(at, previousEnd);
    previousEnd = end;
    assert.equal(chapter.beats[0].at, 0);
    for (const [index, beat] of chapter.beats.entries()) {
      const name = scenarioLabel(beat);
      const window = (chapter.beats[index + 1]?.at ?? chapter.seconds) - beat.at;
      const { onset, hold, release } = beat.acting;
      assert.ok(name && hold >= 1.2, name);
      assert.ok((beat.reactionAt ?? 0) + onset + hold + release <= window - 1 / 30, name);
      if (beat.acting.emotion === "neutral") continue;
      const rest = sampleMascotActing({}, 0);
      const times = [0, onset + hold / 2, onset + hold + release];
      const samples = times.map((time) => sampleMascotActing(beat.acting, time, window));
      assert.notDeepEqual(samples[1], rest, name);
      assert.deepEqual(samples[0], sampleMascotActing({ intensity: beat.acting.intensity }, 0), name);
      assert.deepEqual(samples[2], rest, name);
      assert.deepEqual(times.reverse().map((time) => sampleMascotActing(beat.acting, time, window)).reverse(), samples);
    }
    for (const asset of stageAccessories(chapter, true)) {
      assert.ok(asset.duration > 0 && asset.at + asset.duration <= chapter.seconds + 1e-8, asset.id);
    }
  }
  assert.equal(previousEnd + officialClips.outro.seconds, CINEMATIC_MASTER_SHOWCASE_SECONDS);
});

test("future narration cues can select the complete approved emotional vocabulary in either format", () => {
  for (const format of Object.values(videoFormats)) {
    for (const emotion of MASCOT_EMOTIONS) {
      const result = validateMascotPlan({
        scene: { id: "review", startSeconds: 10, endSeconds: 14 },
        cues: [{ id: "reaction", at: 0.5, preset: "observation", acting: { emotion } }],
      }, { ...format, fps: DEFAULT_FPS });
      assert.deepEqual(result.issues, [], emotion);
      assert.equal(result.performances[0].props.acting?.emotion, emotion);
    }
  }
});

test("the final production default selects the approved frozen R2 geometry", () => {
  assert.equal(DEFAULT_MASCOT_DESIGN, "v02");
  assert.equal(DEFAULT_MASCOT_FACE_FINISH, "r2");
  assert.equal(redesign.productionStartEpisode, "003");
  assert.equal(redesign.productionVersion, "1.0.0");
  assert.deepEqual(redesign.visualApproval, manifest.visualApproval);
  assert.equal(manifest.faceFinish, DEFAULT_MASCOT_FACE_FINISH);
  assert.equal(mascotCapabilities.cinematicShowcase.canonicalStatus, "pending-final-cinematic-approval");
});

test("the canonical master shifts the full D2 timeline by just the title and has stable cue identifiers", () => {
  const d2 = showcaseChapters(true);
  const canonical = showcaseChapters(true, true);
  assert.equal(secondsToFrames(CANONICAL_SHOWCASE_SECONDS), 2925);
  assert.equal(CANONICAL_SHOWCASE_SECONDS, CINEMATIC_MASTER_SHOWCASE_SECONDS + CANONICAL_TITLE_SECONDS);
  const sceneIds = new Set<string>();
  canonical.forEach(({ chapter, at, end }, index) => {
    assert.equal(chapter, d2[index].chapter);
    assert.ok(Math.abs(at - d2[index].at - CANONICAL_TITLE_SECONDS) < 1e-10);
    assert.ok(Math.abs(end - d2[index].end - CANONICAL_TITLE_SECONDS) < 1e-10);
    const tracks = showcaseCueEvents(chapter, true);
    assert.deepEqual(tracks.map(({ cue }) => cue), performanceCues(chapter, true));
    assert.equal(new Set(tracks.map(({ id }) => id)).size, tracks.length);
    for (const beat of chapter.beats) {
      const id = scenarioId(beat);
      assert.ok(!sceneIds.has(id), id);
      assert.ok(tracks.some((track) => track.id === id), id);
      sceneIds.add(id);
    }
  });
  assert.equal(sceneIds.size, 20);
});

test("the V1.0 example and explicit peekaboo compile through the normal cue layer contract", () => {
  for (const format of Object.values(videoFormats)) {
    const config = { ...format, fps: DEFAULT_FPS };
    const compiled = validateMascotPlan(canonicalCueExample, config);
    assert.deepEqual(compiled.issues, []);
    const [inspection, reveal] = compiled.performances;
    assert.equal(inspection.interaction, "hold-and-point");
    assert.equal(inspection.props.cues[0].gestureDuration, 2.2);
    assert.equal(inspection.props.accessories[0].kind, "magnifier");
    assert.equal(reveal.props.acting?.emotion, "realization");
    assert.equal(reveal.props.accessories[0].kind, "bulb");

    const peekPlan = { scene: canonicalCueExample.scene, cues: [{
      id: "peek", at: 1, duration: 2.8, preset: "observation", gesture: "peekaboo",
      gestureAt: 0.4, gestureDuration: 1.6, acting: { emotion: "curious" },
    }] };
    const peek = validateMascotPlan(peekPlan, config);
    assert.deepEqual(peek.issues, []);
    assert.equal(peek.performances[0].props.cues[0].gesture, "peekaboo");
    for (const override of [{ gesture: "jump" }, { gestureDuration: 4 }, { accessory: "magnifier" }]) {
      assert.ok(validateMascotPlan({ ...peekPlan, cues: [{ ...peekPlan.cues[0], ...override }] }, config).issues.length > 0);
    }
  }
});
