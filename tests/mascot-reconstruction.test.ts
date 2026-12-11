import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  blinkOpenness,
  cueAt,
  resolvePerformance,
  solveArmIK,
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

test("reconstruction stays review-only and records the scoped G5 approval", () => {
  assert.equal(registry.schema, "kwk-mascot-registry/1");
  assert.equal(registry.characterId, "KWK-CH-001");
  assert.equal(registry.displayName, null);
  assert.equal(registry.identityVersion, "1.0.0");
  assert.equal(registry.status, "review-only");
  assert.equal(registry.approval.decision, "not-opened");
  assert.equal(registry.gates.g2, "not-opened");
  assert.equal(registry.gates.g5, "approved-with-handheld-book-deferred");
  assert.equal(registry.cinematicReview.handheldBook, "deferred-not-approved");
  assert.equal(registry.g1 ?? registry.gates.g1, "open-administrative");
  assert.deepEqual(registry.canvas, { width: 1024, height: 1024 });
});

test("edge-corrected plates preserve the source canvas and have registered hashes", () => {
  const { files, root } = registry.edgeCorrection;
  assert.equal(Object.keys(files).length, 8);
  for (const [assetId, hash] of Object.entries(files)) {
    const source = (registry.layers as Json[]).find((layer) => layer.assetId === assetId);
    assert.ok(source, assetId);
    const variant = join(repo, root, `${assetId}.png`);
    assert.deepEqual(pngHeader(variant), pngHeader(join(repo, source.file.path)));
    assert.equal(sha256(variant), hash);
    assert.notEqual(hash, source.file.sha256);
  }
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
  // The canonical freeze retired these review files. Their bytes survive in Git.
  const archive = "a021988a39b5337d26bf1cb7aaad57a0701ac6d7";
  for (const [legacy, hash] of Object.entries({
    "v2/manifest.json": "ed1c33f5faffc326c8006cca53de903087119a92a406f38345c7d9c8b163a8e2",
    "v3/manifest.json": "42b13c423ebdb5fac58332db7c66d65cbfe982a33fabc33e786749a6dcf30d57",
    "master-reference.png": "d24b9890fdd90467e337f4dfc38df35bd233c466e9e5ae77e3fee8079751e5fe",
    "storyboard-reference.png": "04e8d9f38693192d03bbae7ccbd00ac47697cc809f696cde970a2c82575c9df5",
  })) {
    const bytes = execFileSync("git", ["show", `${archive}:public/shared/mascot/${legacy}`], {
      cwd: repo, maxBuffer: 16 * 1024 * 1024,
    });
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, legacy);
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


test("mascot arm IK reaches the target with either elbow bend", () => {
  const arm = registry.rig.arms.R;
  const target = { x: 806, y: 526 };
  for (const bend of [-1, 1] as const) {
    const pose = solveArmIK(arm, target, bend);
    const rotate = (x: number, y: number, degrees: number) => {
      const angle = degrees * Math.PI / 180;
      return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
    };
    const upper = rotate(arm.elbow.x - arm.shoulder.x, arm.elbow.y - arm.shoulder.y, pose.shoulder);
    const lower = rotate(arm.wrist.x - arm.elbow.x, arm.wrist.y - arm.elbow.y, pose.shoulder + pose.elbow);
    assert.ok(!pose.clamped);
    assert.ok(Math.hypot(
      arm.shoulder.x + upper.x + lower.x - target.x,
      arm.shoulder.y + upper.y + lower.y - target.y,
    ) < 0.0001);
  }
});

test("showcase cues blend gaze and expressions, and gestures start from a planted pose", () => {
  const cues = [
    { at: 0, expression: "warm", gaze: { x: -1, y: 0 } },
    { at: 2, expression: "curious", gaze: { x: 1, y: 0.5 }, transition: 0.5 },
  ] as const;
  const sample = (seconds: number) => cueAt([...cues], seconds, 30);
  assert.deepEqual(sample(2).expression, sample(1.99).expression);
  assert.deepEqual(sample(2).gaze, { x: -1, y: 0 });
  assert.deepEqual(sample(2.25).gaze, { x: 0, y: 0.25 });
  assert.deepEqual(sample(2.5).gaze, { x: 1, y: 0.5 });

  const pose = (fps: number, seconds: number, strength: number) => resolvePerformance(seconds * fps, fps, {
    gesture: "peekaboo", gestureTime: 1, gestureStrength: strength, blink: false,
  });
  assert.deepEqual(pose(30, 11, 0), pose(60, 11, 0));
  assert.equal(pose(30, 11, 0).peek, 0);
  assert.ok(pose(30, 11, 1).peek > 70);
  assert.equal(pose(30, 11, 1).peek, pose(30, 29, 1).peek);
});
