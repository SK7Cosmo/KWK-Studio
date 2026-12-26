import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {bankingScamsOptions} from "../docs/production/examples/KWK-06.character-direction.ts";
import {compileCharacterDirection, type EpisodeDirection, type Narration} from "../src/character/direction.ts";

const format = {width: 1920, height: 1080, fps: 30};

test("KWK-06 proposals are untimed editorial options and cannot attach themselves to an episode", () => {
  const options = Object.values(bankingScamsOptions);
  assert.ok(options.length);
  for (const {direction} of options) {
    for (const key of ["at", "duration", "startMs", "endMs", "frames"]) assert.ok(!(key in direction));
    assert.doesNotMatch(JSON.stringify(direction), /mascot|davara|confetti/i);
  }
  assert.throws(() => compileCharacterDirection(bankingScamsOptions, {scenes: []}, format), /scene/);
  // These are synthetic test inputs. No episode media or clock is loaded.
  const proposal = {test: bankingScamsOptions.IF_A_SINGLE_CLUE_NEEDS_POINTING_OUT};
  const result = compileCharacterDirection(proposal,
    {scenes: [{id: "test", startSeconds: 0, endSeconds: 1}]}, format);
  assert.equal(result.scenes.get("test")![0].artifact?.kind, "arrow");
});

test("an explicit reading hold wins over an overlapping phrase proposal", () => {
  const narration: Narration = {
    scenes: [{id: "test", startSeconds: 0, endSeconds: 3}],
    subScenes: [
      {sceneId: "test", cueId: "voice", startMs: 200, endMs: 2400, phrase: "Read this."},
      {sceneId: "test", cueId: "pause", startMs: 1200, endMs: 2000, phrase: "Look carefully."},
    ],
  };
  const episode: EpisodeDirection = {test: {beats: [
    {cueId: "voice", purpose: "Establish doubt", direction: {role: "reaction", type: "expression", asset: "E05"}},
    {cueId: "pause", purpose: "Let the viewer read", direction: {role: "absent"}},
  ]}};
  assert.throws(() => compileCharacterDirection(episode, narration, format), /absence/);
});

test("a new storyboard directs an empty character layer until the episode opts in", () => {
  const read = (name: string) => readFileSync(new URL("../templates/episode-scaffold/" + name, import.meta.url), "utf8");
  assert.match(read("timing.ts"), /characterDirection: EpisodeDirection = \{\}/);
  assert.match(read("scenes.tsx"), /<KamalaLayer track=/);
  assert.match(read("STORYBOARD.md"), /KWK_CHARACTER_DIRECTION_GUIDE/);
});

test("a listening revision moves a reaction without editing its storyboard decision", () => {
  const plan: EpisodeDirection = {lane: {beats: [
    {cueId: "turn", purpose: "Share the hesitation", direction: {
      role: "reaction", asset: "E05", type: "expression", artifact: {kind: "question"},
    }},
  ]}};
  const directed = (startMs: number, fps: number) => compileCharacterDirection(plan, {
    scenes: [{id: "lane", startSeconds: 7.6, endSeconds: 11}],
    subScenes: [{cueId: "turn", sceneId: "lane", phrase: "Could it be?", startMs, endMs: 10500}],
  }, {...format, fps}).scenes.get("lane")![0];
  for (const fps of [24, 30, 60]) {
    const initial = directed(8000, fps);
    const revised = directed(8500, fps);
    assert.equal(revised.from - initial.from, fps / 2);
    assert.equal(initial.from + initial.durationInFrames, revised.from + revised.durationInFrames);
    assert.equal(revised.layout.drawing.id, "E05");
  }
});

test("the scaffold stays linked to the production guide, registry and untimed options", () => {
  const root = new URL("../", import.meta.url);
  const guide = "KWK_CHARACTER_DIRECTION_GUIDE.md";
  for (const file of ["AGENTS.md", "docs/KWK_HANDOFF.md", "docs/PRODUCTION_PLAYBOOK.md"]) {
    assert.ok(readFileSync(new URL(file, root), "utf8").includes(guide), file);
  }
  const body = readFileSync(new URL("docs/production/" + guide, root), "utf8");
  for (const link of ["src/character/kamala.ts", "KWK-06.character-direction.ts", "public/shared/kamala/manifest.json"]) {
    assert.ok(body.includes(link), link);
  }
});
