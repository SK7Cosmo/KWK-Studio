import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { cueSheet, initialProgress, nudgeBounds, nudgeSize, prepareReview, restoreProgress } from "../src/narration-review/cues.ts";

const episodeDir = new URL("../src/episodes/001-pillayar-suzhi/", import.meta.url);
const episode = JSON.parse(readFileSync(new URL("narration-review.json", episodeDir), "utf8"));
const transcript = JSON.parse(readFileSync(new URL("KWK-05B-transcript.json", episodeDir), "utf8"));
const review = prepareReview(episode, transcript, transcript.sourceSha256);
const proposed = initialProgress(review);
const timestamp = "2026-12-03T00:00:00.000Z";
const allApproved = { ...proposed, approvals: review.scenes.map(() => timestamp) };

test("the Pillayar Suzhi input loads its 12 exact proposals with no human approvals", () => {
  assert.equal(review.scenes.length, 12);
  assert.deepEqual(review.proposed.map((tick) => tick / review.fps), transcript.scenes.flatMap(
    ({ narrationStartMs, narrationEndMs }: { narrationStartMs: number; narrationEndMs: number }) =>
      [narrationStartMs, narrationEndMs],
  ));
  assert.ok(proposed.approvals.every((value) => value === null));
  assert.equal(review.scenes[6].segments[0], review.scenes[7].segments[0]);
  assert.throws(() => prepareReview(episode, transcript, "different-audio"), /SHA-256/);
});

test("linked tenth-second and frame edits preserve the pause and reopen both changed scenes", () => {
  const moved = nudgeBounds(review, allApproved, 1, nudgeSize(review, "tenth"), true);
  assert.deepEqual(moved.bounds.slice(0, 4).map((tick) => tick / review.fps), [350, 31520, 31780, 41120]);
  assert.deepEqual(moved.approvals.slice(0, 3), [null, null, timestamp]);
  const stepped = nudgeBounds(review, moved, 2, -nudgeSize(review, "frame"), true);
  assert.equal(moved.bounds[1] - stepped.bounds[1], 1000);
  assert.equal(stepped.bounds[2] - stepped.bounds[1], review.proposed[2] - review.proposed[1]);
  const back = nudgeBounds(review, stepped, 1, nudgeSize(review, "frame"), true);
  assert.deepEqual(back.bounds, moved.bounds);
});

test("unlinked edits preserve neighboring times and clamp at the next cue, minimum duration and recording edges", () => {
  const closed = nudgeBounds(review, allApproved, 1, 999_999, false);
  assert.equal(closed.bounds[1], closed.bounds[2]);
  assert.equal(closed.bounds[2], proposed.bounds[2]);
  assert.deepEqual(closed.approvals.slice(0, 2), [null, timestamp]);
  const linked = nudgeBounds(review, closed, 2, 1000, true);
  assert.equal(linked.bounds[1], linked.bounds[2]);
  const first = nudgeBounds(review, proposed, 0, -999_999, true);
  assert.equal(first.bounds[0], 0);
  const last = nudgeBounds(review, first, 23, 999_999, true);
  assert.equal(last.bounds[23], review.maxTick);
  const shortest = nudgeBounds(review, proposed, 1, -999_999, false);
  assert.equal(shortest.bounds[1] - shortest.bounds[0], 1000);
});

test("saved edits and explicit approvals round-trip and only a complete approval set can export", () => {
  const moved = nudgeBounds(review, allApproved, 0, 1000, true);
  assert.deepEqual(restoreProgress(review, JSON.stringify(moved)), moved);
  assert.throws(() => restoreProgress(review, '{"bounds":[0]}'), /Invalid saved/);
  assert.throws(() => cueSheet(review, moved), /Approve all cues/);
  const sheet = cueSheet(review, { ...moved, approvals: allApproved.approvals });
  assert.equal(sheet.sourceSha256, transcript.sourceSha256);
  assert.equal(sheet.scenes.length, 12);
  assert.equal(sheet.scenes[0].startTick, review.proposed[0] + 1000);
  assert.equal(sheet.scenes[0].startSeconds, sheet.scenes[0].startTick / sheet.ticksPerSecond);
  assert.ok(sheet.scenes.every((scene) => scene.listeningVerified && scene.approvedAt === timestamp));
});
