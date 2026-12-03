import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { cueSheet, prepareReview, restoreProgress } from "../src/narration-review/cues.ts";
import {
  approvedNarration, beatsForScene, expandedSceneIds, reviewTimeline, sceneAudio,
} from "../src/episodes/001-pillayar-suzhi/visual-timing.ts";

const repo = new URL("../", import.meta.url);
const load = (path: string) => readFileSync(new URL(path, repo));

test("the approved cue sheet round-trips through the reviewer schema and addresses the original MP3", () => {
  const { source, transcript, scenes, sourceSha256 } = approvedNarration;
  const hash = createHash("sha256").update(load(source)).digest("hex");
  assert.equal(hash, sourceSha256);
  const decoded = JSON.parse(load(transcript).toString());
  const episode = JSON.parse(load("src/episodes/001-pillayar-suzhi/narration-review.json").toString());
  const review = prepareReview(episode, decoded, hash);
  assert.equal(decoded.decodedDurationMs / 1000, approvedNarration.decodedDurationSeconds);
  assert.equal(scenes.length, 12);
  assert.ok(scenes.every(({ approvedAt, listeningVerified }) => listeningVerified &&
    new Date(approvedAt).toISOString() === approvedAt));
  const progress = restoreProgress(review, JSON.stringify({
    bounds: scenes.flatMap(({ startTick, endTick }) => [startTick, endTick]),
    approvals: scenes.map(({ approvedAt }) => approvedAt),
  }));
  assert.deepEqual(cueSheet(review, progress), approvedNarration);
});

test("all branding modes leave room for the complete uninterrupted narration", () => {
  for (const [intro, outro, total] of [[false, false, 6392], [true, false, 6542],
    [false, true, 6527], [true, true, 6677]] as const) {
    const cut = reviewTimeline(30, intro, outro);
    assert.equal(cut.durationInFrames, total);
    assert.equal(cut.audioStart, intro ? 150 : 0);
    assert.equal(cut.audioFrames, 6371);
    assert.equal(cut.outroFrom - cut.audioStart - cut.audioFrames, 6);
    assert.equal(cut.outroOverlap, 15);
    const last = cut.scenes.at(-1)!;
    assert.equal(last.from + last.durationInFrames - cut.outroFrom, cut.outroOverlap);
    assert.equal(last.audioFrom + sceneAudio(last, cut.audioFrames).durationInFrames, cut.audioFrames);
  }
});

test("picture overlaps stay within approved pauses and the 29 beats remain contiguous and seekable", () => {
  for (const fps of [24, 30, 60]) {
    const cut = reviewTimeline(fps);
    let count = 0;
    for (const [index, clip] of cut.scenes.entries()) {
      const approved = approvedNarration.scenes[index];
      assert.equal(clip.id, `S${String(index + 1).padStart(2, "0")}`);
      assert.equal(clip.speechStart, Math.floor(approved.startTick * fps / approvedNarration.ticksPerSecond));
      assert.equal(clip.speechEnd, Math.ceil(approved.endTick * fps / approvedNarration.ticksPerSecond));
      const previous = cut.scenes[index - 1];
      if (previous) {
        assert.equal(clip.from, previous.speechEnd);
        assert.equal(clip.from + clip.overlap, clip.speechStart);
        assert.equal(previous.from + previous.durationInFrames, clip.speechStart);
      }
      const id = expandedSceneIds.find((candidate) => candidate === clip.id);
      if (!id) continue;
      const beats = beatsForScene(id, clip, fps);
      const audio = sceneAudio(clip, cut.audioFrames);
      assert.equal(audio.trimBefore, clip.audioFrom);
      assert.ok(audio.trimBefore + audio.durationInFrames >= clip.speechEnd);
      assert.equal(beats[0].from + clip.audioFrom, clip.speechStart);
      assert.equal(new Set(beats.map(({ id: beatId }) => beatId)).size, beats.length);
      for (const [i, beat] of beats.entries()) {
        assert.ok(beat.durationInFrames > 0);
        assert.equal(beat.from + beat.durationInFrames, beats[i + 1]?.from ?? clip.durationInFrames);
        assert.ok(beat.from + clip.audioFrom < clip.speechEnd);
      }
      count += beats.length;
    }
    assert.equal(count, 29);
  }
});

test("production branding modes cover every picture frame and have disjoint audio intervals", () => {
  const modes = [
    { intro: true, outro: true, frames: 6677 },
    { intro: true, outro: false, frames: 6542 },
    { intro: false, outro: true, frames: 6527 },
    { intro: false, outro: false, frames: 6392 },
  ];
  for (const { intro, outro, frames } of modes) {
    const cut = reviewTimeline(30, intro, outro);
    const audioEnd = cut.audioStart + cut.audioFrames;
    const first = cut.scenes[0];
    const last = cut.scenes.at(-1)!;
    assert.equal(cut.durationInFrames, frames);
    assert.equal(first.from, cut.audioStart);
    assert.equal(cut.audioStart, intro ? 150 : 0);
    assert.equal(cut.outroFrames, outro ? 150 : 0);
    assert.equal(cut.outroFrom - audioEnd, 6);
    assert.equal(last.from + last.durationInFrames, outro ? cut.outroFrom + 15 : frames);

    for (let frame = 0; frame < frames; frame++) {
      const visibleScenes = cut.scenes.filter((clip) => frame >= clip.from && frame < clip.from + clip.durationInFrames);
      const introActive = frame < cut.audioStart;
      const outroActive = outro && frame >= cut.outroFrom && frame < cut.outroFrom + cut.outroFrames;
      const narrationActive = frame >= cut.audioStart && frame < audioEnd;
      const pictureLayers = visibleScenes.length + Number(introActive) + Number(outroActive);
      assert.ok(pictureLayers === 1 || pictureLayers === 2, `Picture coverage at frame ${frame}`);
      assert.ok(Number(introActive) + Number(narrationActive) + Number(outroActive) <= 1,
        `Audio overlap at frame ${frame}`);
    }

    assert.equal(first.speechStart, 10);
    assert.equal(last.speechEnd, 6357);
    assert.equal(audioEnd - cut.audioStart, 6371);
  }
});

test("branding shifts entire scenes without shifting any approved narration cue or nested beat locally", () => {
  const baseline = reviewTimeline(30);
  for (const [intro, outro] of [[true, true], [true, false], [false, true]] as const) {
    const cut = reviewTimeline(30, intro, outro);
    assert.equal(cut.scenes.length, 12);
    const sourceRelativeScenes = cut.scenes.map((clip) => ({ ...clip, from: clip.from - cut.audioStart }));
    assert.deepEqual(sourceRelativeScenes, baseline.scenes);
    for (const id of expandedSceneIds) {
      const branded = cut.scenes.find((clip) => clip.id === id)!;
      const unbranded = baseline.scenes.find((clip) => clip.id === id)!;
      assert.deepEqual(beatsForScene(id, branded, 30), beatsForScene(id, unbranded, 30));
    }
  }
});
