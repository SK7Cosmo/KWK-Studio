import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bodyFrameToDeliveryFrame, deliveryFrameToBodyFrame } from "../src/utils/episode-assembly.ts";
import { cueStarts, episodeFps, episodeTiming, introSourceMs, narrationPath } from "../src/episodes/004-banking-kyc/episode-timing.ts";

const base = new URL("../src/episodes/004-banking-kyc/", import.meta.url);
const clockMs = (time: string) => {
  const [minute, second] = time.split(":");
  return Number(minute) * 60_000 + Math.round(Number(second) * 1000);
};

test("EP04 covers all 44 approved storyboard cues on the exact source frame grid", () => {
  const storyboard = readFileSync(new URL("STORYBOARD.md", base), "utf8");
  const sourceRows = [...storyboard.matchAll(/^\| (S\d\d[a-z]) \| ([\d:.]+)–([\d:.]+) \|/gm)];
  assert.equal(sourceRows.length, 44);
  assert.deepEqual(cueStarts, sourceRows.map(([, id, start]) => [id, clockMs(start)]));
  const { cues, sourceFrames, introAtSourceFrame } = episodeTiming(episodeFps);
  assert.equal(cues[0].from, 0);
  assert.equal(cues.at(-1)?.end, sourceFrames);
  assert.equal(cues.find(({ id }) => id === "S02a")?.from, introAtSourceFrame);
  for (const [index, cue] of cues.entries()) {
    assert.ok(cue.end > cue.from);
    assert.equal(cue.end, Math.round(clockMs(sourceRows[index][3]) * episodeFps / 1000) +
      Number(index === sourceRows.length - 1));
    if (index > 0) assert.equal(cue.from, cues[index - 1].end);
  }
});

test("EP04 keeps the entire original narration on both sides of the 47.500 s official intro", () => {
  const source = readFileSync(new URL(`../public/${narrationPath}`, import.meta.url));
  assert.equal(createHash("sha256").update(source).digest("hex"),
    "1a7bf7227bca43fba7b30504d3c4fbb93390934f4da1f57c5464401007bc9732");
  const { assembly, sourceFrames, introAtSourceFrame } = episodeTiming(episodeFps);
  assert.equal(introSourceMs, 47_500);
  assert.equal(sourceFrames, 9478);
  assert.equal(introAtSourceFrame, 1425);
  assert.deepEqual(assembly.segments.map(({ startFrame, endFrameExclusive }) => [startFrame, endFrameExclusive]),
    [[0, 1425], [1425, 1575], [1575, 9628], [9628, 9634], [9634, 9784]]);
  assert.equal(assembly.pictureHandoffEndFrame, 9649);
  for (const sourceFrame of [0, 1424, 1425, 9477]) {
    const delivery = bodyFrameToDeliveryFrame(sourceFrame, assembly);
    assert.equal(deliveryFrameToBodyFrame(delivery, assembly), sourceFrame);
  }
});
