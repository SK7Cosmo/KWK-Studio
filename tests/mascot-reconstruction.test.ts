import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  blinkOpenness,
  mascotPerformance,
  seededUnit,
  steamStrands,
} from "../src/mascot/mascot-animation.ts";

const repo = fileURLToPath(new URL("../", import.meta.url));
const registryPath = join(repo, "src", "mascot", "mascot-registry.json");
const referencePath = join(repo, "public", "shared", "mascot", "characters", "KWK-CH-001", "v01", "reference", "KWK-CH-001-master-reference-v01.png");
const referenceSha = "eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4";

type Json = Record<string, any>;

const registry = JSON.parse(readFileSync(registryPath, "utf8")) as Json;

const requiredAnchors = [
  "ground", "bodyCenter", "rimCenter", "faceCenter", "eyeL", "eyeR", "browL", "browR",
  "mouthAnchor", "shoulderL", "shoulderR", "handL", "handR", "hipL", "hipR", "footL", "footR",
  "davaraCenter", "accessoryNeck",
];

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function pngHeader(path: string) {
  const data = readFileSync(path);
  assert.deepEqual([...data.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${path} is not a PNG`);
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20), bitDepth: data[24], colorType: data[25] };
}

test("mascot registry is review-only and claims no gate approval", () => {
  assert.equal(registry.schema, "kwk-mascot-registry/1");
  assert.equal(registry.characterId, "KWK-CH-001");
  assert.equal(registry.displayName, null);
  assert.equal(registry.identityVersion, "1.0.0");
  assert.equal(registry.status, "review-only");
  assert.equal(registry.approval.decision, "not-opened");
  assert.equal(registry.gates.g2, "not-opened");
  assert.equal(registry.g1 ?? registry.gates.g1, "open-administrative");
  assert.deepEqual(registry.canvas, { width: 1024, height: 1024 });
});

test("anchors are complete, normalized consistently and inside the canvas", () => {
  assert.deepEqual(Object.keys(registry.anchors).sort(), [...requiredAnchors].sort());
  for (const [id, anchor] of Object.entries(registry.anchors) as Array<[string, Json]>) {
    assert.ok(anchor.x >= 0 && anchor.x <= registry.canvas.width, id);
    assert.ok(anchor.y >= 0 && anchor.y <= registry.canvas.height, id);
    assert.ok(Math.abs(anchor.nx - anchor.x / registry.canvas.width) <= 1e-6, id);
    assert.ok(Math.abs(anchor.ny - anchor.y / registry.canvas.height) <= 1e-6, id);
  }
  assert.equal(registry.anchors.ground.y, 886);
});

test("every registered layer has a stable anchor, z-order, parent and valid file", () => {
  const ids = new Set<string>((registry.layers as Json[]).map((layer) => layer.assetId));
  const paths = new Set<string>();
  const characterDir = join(repo, "public", "shared", "mascot", "characters", "KWK-CH-001");
  const parentOf = new Map<string, string | null>();
  for (const layer of registry.layers as Json[]) {
    assert.match(layer.assetId, /^CC01-RECON-[A-Z]+(-[A-Z]+)*-\d{2}$/, layer.assetId);
    assert.ok(ids.has(layer.assetId), layer.assetId);
    assert.ok(!paths.has(layer.file.path), `duplicate path ${layer.file.path}`);
    paths.add(layer.file.path);
    assert.ok(requiredAnchors.includes(layer.anchorId), `${layer.assetId} anchor ${layer.anchorId}`);
    assert.equal(typeof layer.zOrder, "number", layer.assetId);
    assert.ok(layer.pivot && typeof layer.pivot.x === "number" && typeof layer.pivot.y === "number", layer.assetId);
    assert.equal(layer.pivot.x, registry.anchors[layer.anchorId].x, layer.assetId);
    assert.equal(layer.pivot.y, registry.anchors[layer.anchorId].y, layer.assetId);
    if (layer.parent !== null) assert.ok(ids.has(layer.parent), `${layer.assetId} parent ${layer.parent} must be registered`);
    parentOf.set(layer.assetId, layer.parent);
    assert.equal(layer.reconstructionFlag, true, layer.assetId);
    assert.equal(layer.sourceReferenceSha256, referenceSha, layer.assetId);

    const file = resolve(repo, layer.file.path);
    const rel = relative(characterDir, file);
    assert.ok(!rel.startsWith("..") && !rel.startsWith(sep), `${layer.assetId} escapes the character directory`);
    assert.ok(existsSync(file), layer.file.path);
    const header = pngHeader(file);
    assert.equal(header.width, layer.file.width, layer.assetId);
    assert.equal(header.height, layer.file.height, layer.assetId);
    assert.equal(header.bitDepth, 8, layer.assetId);
    assert.equal(header.colorType, 6, layer.assetId);
    assert.equal(sha256(file), layer.file.sha256, layer.assetId);
    assert.equal(readFileSync(file).length, layer.file.bytes, layer.assetId);
    assert.equal(layer.alphaExtrema[0], 0, layer.assetId);
    assert.ok(layer.alphaExtrema[1] >= 200 && layer.alphaExtrema[1] <= 255, layer.assetId);
    assert.ok(layer.zeroAlphaPercent > 0 && layer.zeroAlphaPercent < 100, layer.assetId);
    assert.notEqual(file, referencePath, "the canonical reference is never a runtime layer");
  }
  for (const id of ids) {
    const seen = new Set<string>([id]);
    let cursor = parentOf.get(id) ?? null;
    while (cursor) {
      assert.ok(!seen.has(cursor), `parent cycle at ${cursor}`);
      seen.add(cursor);
      cursor = parentOf.get(cursor) ?? null;
    }
  }
});

test("davara, arm and hand relationships follow the asset contract", () => {
  const byRole = (role: string) => (registry.layers as Json[]).filter((layer) => layer.role === role);
  const back = byRole("davara-back");
  const front = byRole("davara-front");
  assert.equal(back.length, 1);
  assert.equal(front.length, 1);
  assert.equal(back[0].anchorId, "davaraCenter");
  assert.equal(front[0].anchorId, "davaraCenter");
  assert.equal(back[0].file.width, front[0].file.width);
  assert.equal(back[0].file.height, front[0].file.height);
  assert.ok(back[0].zOrder < front[0].zOrder);

  const body = byRole("tumbler-body")[0];
  assert.ok(back[0].zOrder < body.zOrder && body.zOrder < front[0].zOrder);
  for (const leg of byRole("leg")) assert.ok(leg.zOrder < front[0].zOrder, "legs sit behind the davara front");

  for (const arm of byRole("arm")) {
    const hands = byRole("hand").filter((hand) => hand.parent === arm.assetId);
    assert.equal(hands.length, 1, `${arm.assetId} needs one separate hand`);
    assert.ok(hands[0].zOrder > arm.zOrder);
  }
});

test("source reference, source sheets and legacy prototypes are intact", () => {
  assert.equal(sha256(referencePath), referenceSha);
  const manifestPath = join(repo, "public", "shared", "mascot", "characters", "KWK-CH-001", "v01", "prep", "manifest.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Json;
  for (const source of manifest.sources) {
    assert.equal(sha256(join(repo, source.path)), source.sha256, source.path);
    assert.equal(sha256(join(repo, source.copyPath)), source.sha256, source.copyPath);
  }
  // Legacy prototype material is tracked and untouched: the v2/v3 packs still exist.
  for (const legacy of ["v2/manifest.json", "v3/manifest.json", "master-reference.png", "storyboard-reference.png"]) {
    assert.ok(existsSync(join(repo, "public", "shared", "mascot", legacy)), legacy);
  }
});

test("rest-pose recomposition stays within the recorded fidelity budget", () => {
  const metrics = registry.reconstruction.restPoseRecomposition;
  assert.ok(metrics.meanAlphaDiff <= 0.1, `alpha ${metrics.meanAlphaDiff}`);
  assert.ok(metrics.meanRgbDiffOpaque <= 1, `rgb ${metrics.meanRgbDiffOpaque}`);
  assert.ok(metrics.p99RgbDiffOpaque <= 8, `p99 ${metrics.p99RgbDiffOpaque}`);
  assert.equal(registry.reconstruction.toneMatch.note.includes("hidden at rest"), true);
});

test("performance is deterministic, frame-driven and sampleable out of order", () => {
  const sample = (frame: number) => mascotPerformance(frame, 30, { idle: 1, wave: 0.5, davara: 0.4, seed: 7 });
  const frames = [0, 17, 43, 90, 133];
  const expected = frames.map(sample);
  assert.deepEqual([133, 0, 90, 17, 43].map(sample), [expected[4], expected[0], expected[3], expected[1], expected[2]]);
  assert.notDeepEqual(sample(0), sample(30));
  assert.ok(expected.every((p) => p.blinkOpen >= 0 && p.blinkOpen <= 1));
  assert.ok(expected.every((p) => Number.isFinite(p.bob) && Number.isFinite(p.sway)));
  assert.equal(seededUnit(7, 3), seededUnit(7, 3));
  assert.notEqual(seededUnit(7, 3), seededUnit(8, 3));
});

test("blink closes and reopens on a deterministic schedule", () => {
  const values = Array.from({ length: 300 }, (_, frame) => blinkOpenness(frame, 30, 11));
  assert.ok(values.every((value) => value >= 0 && value <= 1));
  assert.ok(values.some((value) => value < 0.05), "a blink should fully close");
  assert.ok(values.filter((value) => value < 0.5).length < 30, "blinks stay short");
  assert.equal(blinkOpenness(42, 30, 11), blinkOpenness(42, 30, 11));
  assert.equal(blinkOpenness(0, 30, 11), 1);
});

test("wave raises the right arm and steam stays procedural and tapered", () => {
  const rest = mascotPerformance(60, 30, { wave: 0 });
  const raised = mascotPerformance(60, 30, { wave: 1 });
  assert.ok(raised.armR < rest.armR - 50, "the right arm rotates up");

  const a = steamStrands(30, 30, { intensity: 1, seed: 5 });
  const b = steamStrands(30, 30, { intensity: 1, seed: 5 });
  const c = steamStrands(60, 30, { intensity: 1, seed: 5 });
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
  assert.equal(a.length, 3);
  for (const strand of a) {
    assert.match(strand.d, /^M [\d.]+ [\d.]+ L /);
    assert.ok(strand.d.endsWith(" Z"));
    assert.ok(strand.opacity > 0 && strand.opacity <= 1);
  }
});
