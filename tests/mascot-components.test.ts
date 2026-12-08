import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("../", import.meta.url));
const manifestPath = join(repo, "public", "shared", "mascot", "characters", "KWK-CH-001", "v01", "prep", "manifest.json");

interface FileRecord {
  path: string;
  sha256: string;
  bytes: number;
  mode: string;
  width: number;
  height: number;
  bitDepth: number;
  colorType: number;
}

interface AssetRecord {
  assetId: string;
  sequence: number;
  status: string;
  kind: string;
  sourceSheetId: string;
  sourceComponentIndex: number;
  canvas: number[];
  coreBbox: number[];
  fullBbox: number[];
  anchorId: string | null;
  anchorStatus: string;
  zOrder: number | null;
  semanticRole: { value: string | null; status: string };
  alpha: { extrema: number[]; zeroAlphaPercent: number; nonzeroPercent: number; pixelsGtHalf: number };
  file: FileRecord;
  sourceReferenceSha256: string;
  sourceSheetSha256: string;
  reconstructionFlag: boolean;
  reviewStatus: string;
}

interface SourceRecord {
  sheetId: string;
  path: string;
  copyPath: string;
  copyMatches: boolean;
  sha256: string;
  bytes: number;
  width: number;
  height: number;
  mode: string;
  alphaExtrema: number[];
  zeroAlphaPercent: number;
}

interface RecompositionRecord {
  sheetId: string;
  assetIds: string[];
  corePixels: number;
  coveredCorePixels: number;
  uncoveredCorePixels: number;
  overlapPixels: number;
  coreMaxChannelDiff: number;
}

interface Manifest {
  schema: string;
  phase: string;
  status: string;
  character: { id: string; version: string; name: string | null };
  gates: { g1: string; g2: string };
  canonicalReference: { path: string; sha256: string; width: number; height: number };
  canvas: { width: number; height: number };
  sources: SourceRecord[];
  assets: AssetRecord[];
  residualMarks: Array<{ sourceSheetId: string; bbox: number[]; classification: string }>;
  recomposition: RecompositionRecord[];
  referenceComparison: Array<{ sheetId: string; silhouetteIou: number; method: string }>;
  summary: { preparedAssets: number; assignedAnchors: number; assignedRoles: number };
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Manifest;
const manifestDir = resolve(manifestPath, "..", "..");
const abs = (p: string) => join(repo, p);

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function pngHeader(path: string) {
  const data = readFileSync(path);
  assert.deepEqual([...data.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${path} is not a PNG`);
  return {
    width: data.readUInt32BE(16),
    height: data.readUInt32BE(20),
    bitDepth: data[24],
    colorType: data[25],
  };
}

const anchors = new Set([
  "ground", "bodyCenter", "rimCenter", "faceCenter", "eyeL", "eyeR", "browL", "browR",
  "mouthAnchor", "shoulderL", "shoulderR", "handL", "handR", "hipL", "hipR", "footL", "footR",
  "davaraCenter", "accessoryNeck",
]);

test("mascot prep manifest identifies KWK-CH-001 and claims no gate approval", () => {
  assert.equal(manifest.schema, "kwk-mascot-component-prep/1");
  assert.equal(manifest.phase, "KWK-10C.2");
  assert.equal(manifest.status, "preparation-complete-pending-human-review");
  assert.deepEqual(manifest.character, { id: "KWK-CH-001", version: "v01", name: null });
  assert.equal(manifest.gates.g1, "open-administrative");
  assert.equal(manifest.gates.g2, "not-opened");
  assert.deepEqual(manifest.canvas, { width: 1024, height: 1024 });
  assert.equal(manifest.summary.preparedAssets, manifest.assets.length);
  assert.equal(manifest.summary.assignedAnchors, 0);
  assert.equal(manifest.summary.assignedRoles, 0);
});

test("canonical reference and source sheets match the recorded hashes", () => {
  const ref = abs(manifest.canonicalReference.path);
  assert.ok(existsSync(ref), ref);
  assert.equal(sha256(ref), manifest.canonicalReference.sha256);
  assert.equal(manifest.canonicalReference.sha256, "eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4");
  assert.deepEqual([manifest.canonicalReference.width, manifest.canonicalReference.height], [1024, 1024]);

  assert.equal(manifest.sources.length, 3);
  for (const source of manifest.sources) {
    for (const path of [source.path, source.copyPath]) {
      const file = abs(path);
      assert.ok(existsSync(file), file);
      assert.equal(sha256(file), source.sha256, path);
      assert.equal(readFileSync(file).length, source.bytes, path);
    }
    assert.equal(source.copyMatches, true, source.sheetId);
    assert.deepEqual([source.width, source.height], [1024, 1024], source.sheetId);
    assert.deepEqual(source.alphaExtrema, [255, 255], source.sheetId);
    assert.equal(source.zeroAlphaPercent, 0, source.sheetId);
  }
});

test("prepared parts have unique IDs and paths, valid RGBA PNGs and matching metadata", () => {
  const ids = new Set<string>();
  const paths = new Set<string>();
  const sheetIds = new Set(manifest.sources.map((s) => s.sheetId));
  const sequences = new Map<string, number[]>();

  for (const asset of manifest.assets) {
    assert.match(asset.assetId, /^CC01-PREP-[A-Z]+-\d{2}$/, asset.assetId);
    assert.ok(!ids.has(asset.assetId), `duplicate ID ${asset.assetId}`);
    ids.add(asset.assetId);
    assert.ok(!paths.has(asset.file.path), `duplicate path ${asset.file.path}`);
    paths.add(asset.file.path);
    assert.ok(sheetIds.has(asset.sourceSheetId), asset.sourceSheetId);
    assert.deepEqual(asset.canvas, [1024, 1024], asset.assetId);
    assert.equal(asset.alpha.extrema[0], 0, asset.assetId);
    assert.equal(asset.alpha.extrema[1], 255, asset.assetId);
    assert.ok(asset.alpha.zeroAlphaPercent > 0 && asset.alpha.zeroAlphaPercent < 100, asset.assetId);
    assert.equal(asset.sourceReferenceSha256, manifest.canonicalReference.sha256, asset.assetId);
    assert.equal(asset.sourceSheetSha256, manifest.sources.find((s) => s.sheetId === asset.sourceSheetId)?.sha256, asset.assetId);
    assert.equal(asset.status, "prepared-unreviewed");
    assert.equal(asset.reviewStatus, "pending-human-review");
    assert.equal(asset.reconstructionFlag, false);
    assert.equal(asset.semanticRole.value, null);
    assert.equal(asset.semanticRole.status, "pending-human-review");
    assert.equal(asset.anchorId, null);
    assert.equal(asset.anchorStatus, "unassigned");
    assert.equal(asset.zOrder, null);
    assert.ok("anchorId" in asset && "zOrder" in asset, asset.assetId);

    const file = resolve(abs(asset.file.path));
    const rel = relative(manifestDir, file);
    assert.ok(!rel.startsWith("..") && !rel.startsWith(sep), `path escapes mascot directory: ${asset.file.path}`);
    const header = pngHeader(file);
    assert.equal(header.width, asset.file.width, asset.assetId);
    assert.equal(header.height, asset.file.height, asset.assetId);
    assert.deepEqual([header.width, header.height], [1024, 1024], asset.assetId);
    assert.equal(header.bitDepth, 8, asset.assetId);
    assert.equal(header.colorType, 6, asset.assetId);
    assert.equal(asset.file.mode, "RGBA", asset.assetId);
    assert.equal(sha256(file), asset.file.sha256, asset.assetId);
    assert.equal(readFileSync(file).length, asset.file.bytes, asset.assetId);

    const list = sequences.get(asset.sourceSheetId) ?? [];
    list.push(asset.sequence);
    sequences.set(asset.sourceSheetId, list);
  }

  for (const [sheetId, list] of sequences) {
    assert.deepEqual(list, [...list].sort((a, b) => a - b), sheetId);
    assert.deepEqual(list, list.map((_, i) => i + 1), sheetId);
  }
});

test("every source component is accounted for exactly once in the recomposition record", () => {
  assert.equal(manifest.recomposition.length, manifest.sources.length);
  for (const source of manifest.sources) {
    const record = manifest.recomposition.find((r) => r.sheetId === source.sheetId);
    assert.ok(record, source.sheetId);
    const expected = manifest.assets.filter((a) => a.sourceSheetId === source.sheetId).map((a) => a.assetId);
    assert.deepEqual([...record!.assetIds].sort(), [...expected].sort(), source.sheetId);
    assert.equal(record!.uncoveredCorePixels, 0, source.sheetId);
    assert.equal(record!.overlapPixels, 0, source.sheetId);
    assert.equal(record!.coveredCorePixels, record!.corePixels, source.sheetId);
    assert.ok(record!.coreMaxChannelDiff <= 1, `${source.sheetId} core diff ${record!.coreMaxChannelDiff}`);
    const comparison = manifest.referenceComparison.find((c) => c.sheetId === source.sheetId);
    assert.ok(comparison, source.sheetId);
    assert.ok(comparison!.silhouetteIou > 0 && comparison!.silhouetteIou <= 1, source.sheetId);
    assert.match(comparison!.method, /Indicative only/);
  }
});

test("residual marks are documented per sheet and never become part files", () => {
  for (const mark of manifest.residualMarks) {
    assert.ok(manifest.sources.some((s) => s.sheetId === mark.sourceSheetId), mark.sourceSheetId);
    assert.match(mark.classification, /not assigned|not used/);
    assert.equal(mark.bbox.length, 4);
    assert.ok(!manifest.assets.some((a) => JSON.stringify(a.fullBbox) === JSON.stringify(mark.bbox)), "residual mark was promoted to a part");
  }
});

test("anchor and role invariants hold once semantic roles are assigned", () => {
  const byRole = (role: string) => manifest.assets.filter((a) => a.semanticRole.value === role);
  for (const asset of manifest.assets) {
    if (asset.anchorId !== null) {
      assert.ok(anchors.has(asset.anchorId), `${asset.assetId} has unknown anchor ${asset.anchorId}`);
      assert.ok(asset.zOrder !== null, `${asset.assetId} needs a z-order`);
    }
  }
  const davaraBack = byRole("davara-back");
  const davaraFront = byRole("davara-front");
  if (davaraBack.length || davaraFront.length) {
    assert.equal(davaraBack.length, 1);
    assert.equal(davaraFront.length, 1);
    assert.deepEqual(davaraBack[0].canvas, davaraFront[0].canvas);
    assert.equal(davaraBack[0].anchorId, "davaraCenter");
    assert.equal(davaraFront[0].anchorId, "davaraCenter");
  }
  const arms = manifest.assets.filter((a) => a.kind.toLowerCase().includes("arm") || a.semanticRole.value?.includes("arm"));
  const hands = byRole("hand");
  for (const hand of hands) {
    for (const arm of arms) assert.notEqual(hand.assetId, arm.assetId);
  }
});
