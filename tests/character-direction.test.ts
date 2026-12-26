import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {compileCharacterDirection, type Direction, type EpisodeDirection, type Narration} from "../src/character/direction.ts";
import {getDrawing, kamalaAssets} from "../src/character/kamala.ts";
import {layoutKamala} from "../src/character/presentation.ts";

const format = {width: 1920, height: 1080, fps: 30};
const narration: Narration = {
  scenes: [
    {id: "A", startSeconds: 12.016, endSeconds: 17},
    {id: "B", startSeconds: 17, endSeconds: 20},
  ],
  subScenes: [
    {sceneId: "A", cueId: "ask", phrase: "Who is calling?", startMs: 12520, endMs: 14500},
    {sceneId: "A", cueId: "read", phrase: "Read the warning.", startMs: 14500, endMs: 17000},
  ],
};
const presenter = {role: "presenter", type: "expression", asset: "E02"} as const;
const companion = {role: "companion", type: "gesture", asset: "G04", placement: "bottom-left"} as const;
const absent = {role: "absent"} as const;
const purpose = "Review the main claim";
const decision = (direction: Direction) => ({purpose, direction});
const compile = (plan: EpisodeDirection) => compileCharacterDirection(plan, narration, format);
const stage = (direction: Direction) => compile({A: decision(direction)}).scenes.get("A")![0];

test("all and only the 15 expression and 12 gesture entries have original PNGs and display paths", () => {
  assert.equal(kamalaAssets.length, 27);
  assert.equal(new Set(kamalaAssets.map(a => a.path)).size, 27);
  assert.equal(kamalaAssets.filter(a => a.type === "gesture").length, 12);
  for (const a of kamalaAssets) {
    const file = readFileSync(new URL(`../public/${a.path}`, import.meta.url));
    assert.match(a.path, /^shared\/kamala\/(expressions\/expr|gestures\/gesture)_\d\d_[a-z_]+\.png$/);
    assert.deepEqual([file.readUInt32BE(16), file.readUInt32BE(20)], [a.width, a.height]);
    assert.match(a.outline, /^M.*Z$/s);
    assert.ok(a.bindi > 0 && a.bindi < a.width);
  }
});

test("V5.1 framing preserves the source ratio, presenter and companion anchors and readable hands", () => {
  const portrait = stage({...presenter, edge: 924 / 1080});
  assert.deepEqual(portrait.layout.image, {left: 626, top: 324, width: 640, height: 640});
  assert.equal(portrait.role, "presenter");
  const gesture = stage({...companion, edge: 924 / 1080});
  assert.deepEqual(gesture.layout.image, {left: 23, top: 410, width: 528, height: 540});
  assert.equal(gesture.role, "companion");
  assert.equal(gesture.layout.drawing.id, "G04");
  assert.equal(stage({...presenter, placement: "bottom-right", scale: 1.75}).layout.image.width, 560);
  for (const asset of kamalaAssets) {
    for (const viewport of [format, {width: 1080, height: 1920}, {width: 960, height: 540}]) {
      for (const placement of ["bottom-left", "bottom-center", "bottom-right"] as const) {
        const drawing = asset.type === "expression"
          ? {type: asset.type, asset: asset.id as `E${string}` & typeof asset.id}
          : {type: asset.type, asset: asset.id as `G${string}` & typeof asset.id};
        const {image, bounds} = layoutKamala({...drawing, placement}, viewport);
        assert.ok(Math.abs(image.width * asset.height - image.height * asset.width) < 1e-6);
        assert.ok(bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= viewport.width);
      }
    }
  }
});

test("reaction and scene override keep the editorial choice and flag information or tone conflicts", () => {
  const plan: EpisodeDirection = {
    A: {...decision({...presenter, role: "reaction", asset: "E03", artifact: {kind: "confetti"}}),
      tone: "safety", attention: "information"},
    B: decision(companion),
  };
  const before = JSON.stringify(plan);
  const review = compile(plan);
  assert.equal(review.findings.length, 2);
  assert.equal(review.scenes.get("A")![0].role, "reaction");
  assert.equal(review.scenes.get("B")![0].layout.drawing.id, "G04");
  assert.equal(JSON.stringify(plan), before);
  assert.deepEqual(compile({...plan, A: decision(absent)}).scenes.get("A"), []);
});

test("omitted scenes, explicit absence and a plan with no character are silent", () => {
  assert.deepEqual(compile({}).scenes.get("A"), []);
  assert.deepEqual(compile({A: decision(absent)}).scenes.get("B"), []);
  assert.equal(stage(absent), undefined);
  assert.throws(() => stage({...absent, asset: "E02"} as unknown as Direction), /absent/);
});

test("phrases use absolute approved boundaries once, preserve rest and produce scene-local frames", () => {
  const cue = {...presenter, entry: "settle", enterSeconds: .2, exit: "fade", exitSeconds: .3,
    at: .1, duration: 1.5, artifact: {kind: "question", at: .3, duration: .8}} as const;
  const {scenes} = compile({A: {beats: [
    {cueId: "ask", ...decision(cue)}, {cueId: "read", ...decision(absent)},
  ]}});
  const [row] = scenes.get("A")!;
  assert.equal(row.id, "A/ask");
  assert.equal(row.from, Math.round(12.62 * 30) - Math.round(12.016 * 30));
  assert.equal(row.durationInFrames, 45);
  assert.deepEqual([row.enterFrames, row.exitFrames, row.settle], [6, 9, true]);
  assert.equal(row.artifact?.kind, "floating");
  assert.equal(row.artifact.accessory.kind, "question");
  assert.equal(row.artifact.accessory.at, .3);
  assert.equal(scenes.get("A")!.length, 1);
});

test("one shared artifact renderer supports portraits and companions, arrows use scene targets", () => {
  for (const kind of ["question", "exclamation", "thought", "heart", "confetti", "sparkles", "bulb", "book", "magnifier"] as const) {
    for (const direction of [presenter, companion]) {
      const effect = stage({...direction, artifact: {kind}}).artifact;
      assert.equal(effect?.kind, "floating");
      assert.equal(effect.accessory.kind, kind);
      assert.equal(effect.behind, kind === "confetti");
      assert.equal(effect.accessory.anchor.space, "scene");
    }
  }
  const arrow = stage({...companion, artifact: {kind: "arrow", from: {x: .31, y: .6}, to: {x: .55, y: .4}}}).artifact;
  assert.equal(arrow?.kind, "arrow");
  assert.equal(arrow.to.x, 1056);
});

test("reject missing artwork IDs, wrong crop types, poses, unsupported effects and unsafe scale", () => {
  for (const id of ["E16", "G00", "P01", "../pose", "toString", ""]) {
    assert.throws(() => getDrawing(id as never), /drawing/i);
  }
  assert.throws(() => stage({...presenter, asset: "G01"} as unknown as Direction), /expression/);
  for (const scale of [NaN, 0, -1, 1.51, Infinity]) assert.throws(() => stage({...companion, scale}), /scale/);
  assert.throws(() => stage({...presenter, scale: 2.1}), /scale/);
  assert.throws(() => stage({...presenter, placement: "outside"} as unknown as Direction), /placement/);
  assert.throws(() => stage({...companion, artifact: {kind: "invented"}} as unknown as Direction), /artifact/);
});

test("protect text, face and hand space for the full cue and reject out-of-window effects", () => {
  const protectedAreas = [{id: "caption", x: .72, y: .6, width: .25, height: .3}];
  assert.throws(() => compile({A: {...decision({...companion, placement: "bottom-right"}), protectedAreas}}), /caption/);
  assert.throws(() => compile({A: {...decision({...companion, artifact: {
    kind: "arrow", from: {x: .4, y: .74}, to: {x: .79, y: .73},
  }}), protectedAreas}}), /protected/);
  assert.throws(() => stage({...presenter, artifact: {kind: "heart", position: {x: .5, y: .65}}}), /covers/);
  assert.throws(() => stage({...companion, artifact: {kind: "heart", position: {x: .21, y: .72}}}), /covers/);
  assert.throws(() => stage({...presenter, entry: "fade", artifact: {kind: "thought", at: 0}}), /hold/);
  assert.throws(() => stage({...presenter, artifact: {kind: "sparkles", at: 4, duration: 2}}), /hold/);
});

test("reject unknown references, duplicate beats, overlaps, invalid transitions and invalid timing", () => {
  assert.throws(() => compile({deleted: decision(presenter)}), /scene/);
  assert.throws(() => compile({A: {beats: [{cueId: "gone", ...decision(presenter)}]}}), /cue/);
  const ask = {cueId: "ask", ...decision(presenter)};
  assert.throws(() => compile({A: {beats: [ask, ask]}}), /duplicate/);
  const overlap = narration.subScenes!.map(cue => ({...cue, endMs: 15500}));
  assert.throws(() => compileCharacterDirection({A: {beats: [ask, {...ask, cueId: "read"}]}},
    {...narration, subScenes: overlap}, format), /overlap/);
  assert.throws(() => stage({...presenter, at: 4, duration: 2}), /window/);
  assert.throws(() => stage({...presenter, entry: "fade", duration: .1}), /window/);
  assert.throws(() => stage({...presenter, entry: "zoom"} as unknown as Direction), /transition/);
  assert.throws(() => stage({...companion, duration: .001}), /hold/);
  assert.throws(() => compile({A: {direction: absent, purpose: ""}}), /purpose/);
});

test("the layer clips only by geometry and uses original Remotion image files and existing effects", () => {
  const code = readFileSync(new URL("../src/character/KamalaLayer.tsx", import.meta.url), "utf8");
  assert.match(code, /<Img src=\{staticFile\(drawing.path\)\}/);
  assert.match(code, /clipPathUnits="objectBoundingBox"/);
  assert.match(code, /<MascotAccessoryView /);
  assert.match(code, /<ConceptDiagram /);
  assert.doesNotMatch(code, /canvas|getImageData|toDataURL|filter:|chroma|mixBlendMode|MascotRig|MascotCueLayer/i);
});
