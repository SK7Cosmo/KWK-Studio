import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve, basename } from "node:path";
import { test } from "node:test";
import { accessoryKinds } from "../src/mascot/mascot-accessories.ts";
import registry from "../src/mascot/mascot-registry.json" with { type: "json" };
import specification from "../src/episodes/003-mascot-intro/artwork/kwk-11b3a-artwork-manifest.json" with { type: "json" };

const registered = registry.designs.v02.artworkPacks["cinematic-v1"];
const dir = resolve(registered.manifest, "..");
const pack = JSON.parse(readFileSync(registered.manifest, "utf8"));
const fingerprint = /^[a-f0-9]{64}$/;

function checkPoint(point: number[], size: number[]) {
  assert.equal(point.length, 2);
  assert.ok(point.every((value, axis) => Number.isFinite(value) && value >= 0 && value < size[axis]));
}

test("approved source intake and shared registry resolve the same review-only cinematic pack", () => {
  assert.equal(pack.schema, "kwk-mascot-cinematic-artwork/1");
  assert.equal(pack.checkpoint, specification.intake.checkpoint);
  assert.equal(pack.id, specification.intake.packId);
  assert.equal(registered.manifest, specification.intake.manifest);
  assert.equal(registered.selection, "registered-review-only");
  assert.equal(pack.selection, registered.selection);
  assert.equal(pack.sourceVisualApproval.decision, specification.intake.sourceVisualApproval);
  assert.equal(pack.derivativeHumanApproval, "pending");
  assert.equal(pack.usage.publicUseClearance, "unresolved");
  assert.equal(registry.defaultDesign, "v02");
  for (const [phase, ids] of Object.entries(specification.intake.approvedSources)) {
    const actual = Object.values(pack.sources).filter((source: any) => source.phase === phase);
    assert.deepEqual(actual.map((source: any) => source.specId).sort(), [...ids].sort());
  }
  assert.equal(Object.keys(pack.sources).length, 11);
  for (const kind of accessoryKinds.filter((kind) => kind !== "sparkles")) {
    assert.ok(pack.sources[pack.accessorySources[kind]], kind);
  }
  assert.equal(pack.book.heldApproval, "deferred");
});

test("cinematic plates carry verified PNG fingerprints, lineage, and bounded crop transforms", () => {
  const files = readdirSync(dir).filter((file) => file.endsWith(".png")).sort();
  assert.equal(files.length, 27);
  const expected: string[] = [];
  for (const [name, source] of Object.entries<any>(pack.sources)) {
    assert.equal(source.filename, name + ".png");
    assert.equal(source.archivePath, "artwork-inbox/kwk11b3c/" + source.filename);
    assert.match(source.sha256, fingerprint);
    assert.equal(source.c2paChunkPresent, true);
    assert.equal(source.mode, "RGBA");
    assert.equal(source.format, "PNG");
    assert.deepEqual(source.alphaRange, [255, 255]);
    assert.ok(source.derivatives.length > 0);
    for (const derivative of source.derivatives) {
      const plate = pack.plates[derivative];
      assert.equal(plate.source, name);
      assert.equal(plate.file, basename(plate.file));
      expected.push(plate.file);
      const data = readFileSync(resolve(dir, plate.file));
      assert.equal(createHash("sha256").update(data).digest("hex"), plate.sha256);
      assert.ok(data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])));
      assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], plate.size);
      assert.equal(data[24], 8);
      assert.equal(data[25], plate.role === "mask" ? 0 : 6);
      const [left, top, right, bottom] = plate.cropInSource;
      assert.ok(left >= 0 && top >= 0 && right <= source.size[0] && bottom <= source.size[1]);
      assert.deepEqual([right-left, bottom-top], plate.size);
      const [x0, y0, x1, y1] = plate.bounds;
      assert.ok(x0 >= 8 && y0 >= 8 && x1 > x0 && y1 > y0);
      assert.ok(x1 <= plate.size[0] - 8 && y1 <= plate.size[1] - 8);
      checkPoint(plate.pivot, plate.size);
    }
  }
  assert.deepEqual(expected.sort(), files);
  assert.deepEqual(Object.keys(pack.plates).filter((key) => pack.plates[key].technicalStatus === "diagnostic-only"),
    ["bulb-glass", "bulb-filament-mask"]);
});

test("atlas crops are complete, independent, and retain native sphere proportions", () => {
  const confetti: string[] = pack.sources["celebration-confetti-atlas"].derivatives;
  for (const material of ["gold", "teal", "cream"]) {
    assert.deepEqual(confetti.filter((id) => pack.plates[id].material === material),
      [1, 2, 3, 4].map((index) => `confetti-${material}-${index}`));
  }
  const spheres: string[] = pack.sources["thinking-spheres-atlas"].derivatives;
  assert.equal(spheres.length, 3);
  for (const id of spheres) {
    const { bounds: [left, top, right, bottom], displayScaleFor100PxDiameter } = pack.plates[id];
    assert.ok(Math.abs((right-left)/(bottom-top)-1) < 0.07);
    assert.ok(Math.abs(Math.max(right-left, bottom-top)*displayScaleFor100PxDiameter-100) < 0.001);
  }
  for (const atlas of [confetti, spheres]) {
    atlas.forEach((id, index) => {
      const [x0, y0, x1, y1] = pack.plates[id].cropInSource;
      for (const other of atlas.slice(index + 1)) {
        const [a0, b0, a1, b1] = pack.plates[other].cropInSource;
        assert.ok(x1 <= a0 || a1 <= x0 || y1 <= b0 || b1 <= y0, `${id}, ${other}`);
      }
    });
  }
});

test("vanakkam wrist registrations and accessory grip and mask anchors are consistent", () => {
  const hand = pack.vanakkam;
  const contact = pack.plates["vanakkam-contact"];
  assert.deepEqual(hand.bodyCanvas, [1024, 1024]);
  for (const side of ["L", "R"]) {
    const wrist = hand.sides[side];
    const approach = pack.plates[wrist.approachPlate];
    checkPoint(wrist.contactWrist.pivot, contact.size);
    checkPoint(wrist.approachWrist.pivot, approach.size);
    checkPoint(wrist.wristInBody, hand.bodyCanvas);
    const fit = wrist.approachToContact;
    assert.equal(fit.mirrored, false);
    assert.equal(fit.rotationDegrees, 0);
    assert.deepEqual(wrist.approachWrist.pivot.map((value: number, axis: number) =>
      value*fit.scale + fit.translate[axis]), wrist.contactWrist.pivot);
    assert.ok(wrist.halfSilhouetteIoU > 0.99);
    assert.ok(wrist.meanAbsoluteRgbDelta > 1);
    assert.ok(wrist.targetDistanceInBody > wrist.canonicalReachInBody);
  }
  const { frame, apertureMask, grip, apertureCenter } = pack.magnifier;
  assert.deepEqual(pack.plates[frame].cropInSource, pack.plates[apertureMask].cropInSource);
  checkPoint(grip, pack.plates[frame].size);
  checkPoint(apertureCenter, pack.plates[apertureMask].size);
  const { base, glass, emissionMask, filamentCenter, defaultEmission } = pack.bulb;
  assert.deepEqual(pack.plates[base].cropInSource, pack.plates[glass].cropInSource);
  assert.deepEqual(pack.plates[base].cropInSource, pack.plates[emissionMask].cropInSource);
  checkPoint(filamentCenter, pack.plates[emissionMask].size);
  assert.equal(defaultEmission, 0);
  for (const support of Object.values<number[]>(pack.book.proposedSupports)) {
    checkPoint(support, pack.plates[pack.book.plate].size);
  }
});
