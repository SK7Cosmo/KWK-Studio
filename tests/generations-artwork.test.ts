import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import registry from "../src/episodes/002-generations/artwork/artwork-registry.json" with { type: "json" };
import { resolveAnalogArtwork, resolveDigitalArtwork, resolveGenerationsArtwork } from "../src/episodes/002-generations/artwork/artwork.ts";
import { analogCueStarts } from "../src/episodes/002-generations/audio-sync/analog-cues.ts";
import { digitalCueWindows } from "../src/episodes/002-generations/audio-sync/digital-cues.ts";
import mapping from "../src/episodes/002-generations/audio-sync/cue-artwork-map.json" with { type: "json" };
import boundaries from "../src/episodes/002-generations/audio-sync/cue-scenes.json" with { type: "json" };
import subscenes from "../src/episodes/002-generations/audio-sync/cue-subscenes.json" with { type: "json" };
import visual from "../src/episodes/002-generations/audio-sync/visual-cues.json" with { type: "json" };
import { closingHold, digitalSceneIds, generationsDurationFrames, narrationDurationMs, sceneTiming } from "../src/episodes/002-generations/timing.ts";

const episode = new URL("../src/episodes/002-generations/", import.meta.url);
const publicDir = new URL("../public/", import.meta.url);
const sha256 = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");
const source = (name: string) => readFileSync(new URL(name, episode), "utf8").replaceAll("\r\n", "\n");

test("Generations artwork resolves to unique byte-preserved files and registered sets", () => {
  assert.equal(registry.sets.length, 25);
  const sets = new Map(registry.sets.map((set) => [set.id, set]));
  assert.equal(sets.size, registry.sets.length);
  const unique = new Set<string>();
  const uniquePaths = new Set<string>();
  assert.equal(registry.assets.length, 46);
  assert.equal(registry.assets.filter(({ pack }) => pack === "analog").length, 34);
  assert.equal(registry.assets.filter(({ use }) => use === "digital-edit").length, 12);
  for (const asset of registry.assets) {
    assert.equal(resolveGenerationsArtwork(asset.assetId), asset);
    assert.equal(sets.get(asset.parentAssetSetId)?.sceneId, asset.sceneId);
    assert.equal(asset.path, `episodes/002-generations/artwork/master-packs/${asset.sceneId}/${asset.parentAssetSetId}/${asset.assetId}.png`);
    assert.match(asset.path, /^episodes\/002-generations\/artwork\/master-packs\/S0[2-9]\/GEN-[\dA-Z-]+\/GEN-[\dA-Z-]+\.png$/);
    const file = readFileSync(new URL(asset.path, publicDir));
    assert.equal(file.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(file.readUInt32BE(16), asset.width);
    assert.equal(file.readUInt32BE(20), asset.height);
    assert.equal(sha256(file), asset.sha256);
    assert.ok(!unique.has(asset.sha256));
    assert.ok(!uniquePaths.has(asset.path.toLowerCase()));
    unique.add(asset.sha256);
    uniquePaths.add(asset.path.toLowerCase());
  }
  for (const set of registry.sets) {
    for (const path of set.originalPaths) assert.ok(readFileSync(new URL(path, publicDir)).length > 0);
  }
});

test("all 97 cue mappings cover the schedule with dependencies available for each production stage", () => {
  assert.equal(mapping.cues.length, 97);
  assert.deepEqual(mapping.cues.map(({ cueId }) => cueId), visual.cues.map(({ cueId }) => cueId));
  assert.equal(new Set(mapping.cues.map(({ cueId }) => cueId)).size, 97);
  const activeRasterIds = new Set<string>();
  const digitalRasterIds = new Set<string>();
  for (const [index, row] of mapping.cues.entries()) {
    const cue = visual.cues[index];
    const set = registry.sets.find(({ id }) => id === row.setId);
    assert.equal(set?.id, cue.artworkId);
    assert.ok(row.picture.length > 0);
    if (cue.sceneId === "S01") assert.equal(row.status, "locked-existing");
    if (cue.sceneId >= "S02" && cue.sceneId <= "S04") assert.equal(row.status, "implemented-preview");
    if (cue.sceneId >= "S05") {
      assert.equal(row.status, "implemented");
      assert.ok(row.artworkIds.length > 0 || row.repositoryPaths?.length, row.cueId);
      for (const path of row.repositoryPaths ?? []) {
        assert.ok(readFileSync(new URL(path, publicDir)).length > 0);
      }
    }
    for (const assetId of row.artworkIds) {
      const asset = resolveGenerationsArtwork(assetId);
      assert.ok(asset);
      if (row.status === "implemented-preview") {
        assert.equal(resolveAnalogArtwork(assetId), asset);
        assert.ok(source(`scenes/${analogSources[cue.sceneId as keyof typeof analogSources]}`).includes(assetId));
        activeRasterIds.add(assetId);
      } else {
        assert.equal(resolveDigitalArtwork(assetId), asset);
        assert.equal(asset.sceneId, cue.sceneId);
        assert.equal(asset.use, "digital-edit");
        assert.equal(asset.visibleProviderMark, "Gemini");
        digitalRasterIds.add(assetId);
      }
    }
  }
  assert.deepEqual(activeRasterIds, new Set(registry.assets.filter(({ use }) => use === "analog-preview").map(({ assetId }) => assetId)));
  assert.deepEqual(digitalRasterIds, new Set(registry.assets.filter(({ use }) => use === "digital-edit").map(({ assetId }) => assetId)));
});

const analogSources = {
  S02: "S02SilentGeneration.tsx",
  S03: "S03BabyBoomers.tsx",
  S04: "S04GenerationX.tsx",
};

test("approved scene durations and provisional analog cue bounds are contiguous", () => {
  assert.equal(boundaries.leadingSilenceOffsetMs, 0);
  assert.equal(boundaries.fps, 30);
  assert.deepEqual(boundaries.scenes.slice(0, 4).map(({ durFrames }) => durFrames), [1996, 966, 1233, 1510]);
  let previousEnd = 0;
  for (const scene of boundaries.scenes) {
    assert.equal(scene.startFrame, previousEnd);
    assert.equal(scene.endFrameExclusive - scene.startFrame, scene.durFrames);
    previousEnd = scene.endFrameExclusive;
    let cueStart = scene.startFrame;
    const { sceneId } = scene;
    const starts: ((cueNumber: number) => number) | null = sceneId === "S02" || sceneId === "S03" || sceneId === "S04"
      ? analogCueStarts(sceneId, boundaries.fps)
      : null;
    const cues = visual.cues.filter(({ sceneId, layer }) => sceneId === scene.sceneId && layer === "primary");
    for (const [i, cue] of cues.entries()) {
      assert.equal(cue.startFrame, cueStart);
      assert.ok(cue.endFrameExclusive > cueStart);
      if (starts) {
        assert.equal(starts(i + 1), cue.startFrame - scene.startFrame);
        assert.ok(cue.timingConfidence === "ESTIMATED" || cue.timingConfidence === "NEEDS_REVIEW");
      }
      cueStart = cue.endFrameExclusive;
    }
    assert.equal(cueStart, scene.endFrameExclusive);
  }
});

test("S01–S04, source narration and frozen timing inputs preserve the reviewed baselines", () => {
  const baselines = {
    "scenes/S01Opening.tsx": "761916c2f50a3025993c5277bbe2a79c519f07f55b54e15fbcc7d7c3743d6804",
    "scenes/S02SilentGeneration.tsx": "04bdca55e22c9c34a6bb6ce69eb14777b505c385de2f258d60ce273dadbda2d4",
    "scenes/S03BabyBoomers.tsx": "06e994b136772cc5df242fb98c44a13d50938bb34f14734adddd611d2c4ac683",
    "scenes/S04GenerationX.tsx": "8ca7881795d4f5126333d4b7119fde21095cc2988445b3082d53064e7c1ec95f",
    "audio-sync/cue-scenes.json": "443029dc92d782f9d795540e01face8d783362958dd44e0f7e1ba00c489b5ddb",
    "audio-sync/cue-subscenes.json": "85d74f0a11a9d0f3f92cd1db7425e33d3cf88d84655d28b7a72e2ec38d4a17b5",
    "audio-sync/visual-cues.json": "bd0c6434be94b7aff4c3b3b5b82c1ad3e7bfba9bf1286696747f837980b0589a",
    "audio-sync/transcript-raw.json": "db63a99fdfcebebe32d9906ed339f5a8e93af199403383b54a52cdc4fbcf54bc",
    "transcript.json": "0d647341c20f4be37a417b8de5b6200ab6b0a09a83cde2d5c95850f1718ece9d",
  };
  for (const [path, expected] of Object.entries(baselines)) assert.equal(sha256(source(path)), expected, path);
  assert.equal(sha256(readFileSync(new URL("episodes/002-generations/narration.mp3", publicDir))),
    "4cf1e2371279e9dd2ccdbaccb09da451973362470db795fd165c5f3e8e046197");
  const cut = source("Episode.tsx");
  assert.equal(cut.match(/<Audio\b/g)?.length, 1);
  assert.match(cut, /<AbsoluteFill>\s*<Audio src=\{GENERATIONS_NARRATION\} \/>/);
  assert.match(cut, /<S01Opening seconds=\{s01.seconds\} withAudio=\{false\} \/>/);
  assert.match(source("components/SceneCanvas.tsx"), /<Audio\s+src=\{GENERATIONS_NARRATION\}\s+trimBefore=\{audioStartFrame\}\s+trimAfter=\{audioEndFrame\}\s+\/>/);
});

test("S04 keeps the VCR-to-mobile animation and its full local window", () => {
  const scene = source("scenes/S04GenerationX.tsx");
  const techWall = scene.slice(scene.indexOf("function TechWall()"), scene.indexOf("/* ────────────────────────────── education")).trim();
  assert.equal(sha256(techWall), "f2d1da0ff85a1998dbb71974adfd2ddb4dc1b49aa88cae78c5bf2406b92d79cc");
  const cueStart = analogCueStarts("S04", boundaries.fps);
  const s04Start = boundaries.scenes.find(({ sceneId }) => sceneId === "S04")!.startFrame;
  assert.equal(cueStart(4) + s04Start, subscenes.subScenes.find(({ cueId }) => cueId === "S04-b")?.startFrame);
  assert.equal(cueStart(9) + s04Start, subscenes.subScenes.find(({ cueId }) => cueId === "S04-c")?.startFrame);
  assert.match(scene, /from=\{technology\} durationInFrames=\{education - technology\}>\s*<TechWall \/>/);
});

test("missing artwork is safe to resolve and references stay out of the analog edit", () => {
  assert.equal(resolveGenerationsArtwork("GEN-NOT-SUPPLIED"), undefined);
  for (const id of ["GEN-NOT-SUPPLIED", "GEN-02-COMMS-NEWSPAPER-01", "GEN-07-ALPHA-HOME"]) {
    assert.equal(resolveAnalogArtwork(id), undefined);
  }
  assert.match(source("components/AnalogArtwork.tsx"), /if \(!asset \|\| failed\) return fallback/);
  assert.equal(resolveDigitalArtwork("GEN-NOT-SUPPLIED"), undefined);
  assert.equal(resolveDigitalArtwork("GEN-02-COMMS-NEWSPAPER-01"), undefined);
  assert.match(source("components/DigitalScene.tsx"), /if \(!asset \|\| failed\) return <RoomFallback \/>/);
});

const digitalSources = {
  S05: "S05Millennials",
  S06: "S06GenerationZ",
  S07: "S07GenerationAlpha",
  S08: "S08ReturnToPresent",
  S09: "S09Reflection",
  S10: "S10Closing",
};

test("every digital picture beat is wired once inside its approved scene and both registrations use the scene table", () => {
  const cut = source("Episode.tsx");
  assert.match(cut, /digitalSceneIds\.map[\s\S]+?<Scene seconds=\{seconds\} withAudio=\{false\}/);
  assert.match(cut, /id=\{`Generations-\$\{id\}`\} component=\{digitalScenes\[id\]\.component\}/);
  let previousEnd = sceneTiming("S04").endFrame;
  let totalCues = 0;
  for (const id of digitalSceneIds) {
    const timing = sceneTiming(id);
    assert.equal(timing.startFrame, previousEnd);
    previousEnd = timing.endFrame;
    const windows = digitalCueWindows(id, boundaries.fps);
    const sceneFile = source(`scenes/${digitalSources[id]}.tsx`);
    assert.ok(cut.includes(`${id}: { component: ${digitalSources[id]},`));
    assert.match(sceneFile, new RegExp(`<DigitalScene id="${id}"`));
    assert.deepEqual([...sceneFile.matchAll(/^\s{4,6}(\d+): /gm)].map((match) => Number(match[1])),
      windows.map(({ number }) => number), id);
    let cueEnd = 0;
    for (const cue of windows) {
      assert.equal(cue.from, cueEnd, cue.id);
      assert.ok(cue.end > cue.from, cue.id);
      assert.equal(cue.plate, mapping.cues.find(({ cueId }) => cueId === cue.id)?.artworkIds[0], cue.id);
      cueEnd = cue.end;
    }
    assert.equal(cueEnd, timing.durationFrames, id);
    totalCues += windows.length;
  }
  assert.equal(totalCues, 58);
  assert.equal(previousEnd, closingHold.startFrame);
});

test("S10 closes at the approved seam and the picture hold covers the entire recording", () => {
  assert.equal(narrationDurationMs, visual.narration.decodedDurationMs);
  assert.equal(closingHold.startFrame, 12216);
  assert.equal(closingHold.endFrame - closingHold.startFrame, 239);
  assert.equal(closingHold.endFrame, generationsDurationFrames);
  assert.equal(generationsDurationFrames, 12455);
  assert.ok(generationsDurationFrames * 1000 / boundaries.fps >= narrationDurationMs);
  assert.ok((generationsDurationFrames - 1) * 1000 / boundaries.fps < narrationDurationMs);
  const cut = source("Episode.tsx");
  assert.match(cut, /const closingLocalFrame = s10.durationFrames - 1/);
  assert.match(cut, /from=\{closingHold.startFrame\}[\s\S]+?trimBefore=\{closingLocalFrame\}>\s*<Freeze frame=\{closingLocalFrame\}>\s*<ClosingPictureHold seconds=\{s10.seconds\}/);
  assert.match(source("scenes/S10Closing.tsx"), /function ClosingPictureHold[\s\S]+?<SceneCanvas withAudio=\{false\}>\s*<ClosingWorkshop[\s\S]+?<Farewell/);
  assert.match(cut, /id="Generations-Content"[\s\S]+?videoConfig\("landscape", episodeSeconds, generationsFps\)/);
  assert.match(cut, /id="Generations-Episode" component=\{GenerationsProduction\}[\s\S]+?durationInFrames=\{productionDuration\}/);
});
