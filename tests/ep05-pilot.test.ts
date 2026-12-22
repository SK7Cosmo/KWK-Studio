import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import manifest from "../src/episodes/005-everyday-ai/scene-manifest.json" with {type:"json"};
import pack from "../src/episodes/005-everyday-ai/demo-pack.json" with {type:"json"};
import plan from "../src/episodes/005-everyday-ai/mascot-plan.json" with {type:"json"};
import { reviewChoreography, type ChoreographyPlan } from "../src/mascot/mascot-choreography.ts";
import { compositionToSource, sourceToComposition, narrationSpans, demoFrames, demoIds, demoProgress, pilotSegments, pilotContentFrames, cookingDemoTiming, interactionState } from "../src/episodes/005-everyday-ai/timeline.ts";

test("EP05 source picture and sample ranges map bijectively across all seven inserts", () => {
  let previousFrame = 0;
  let previousSample = 0;
  for (const s of manifest.segments) {
    assert.equal(s.compositionStartFrame, previousFrame);
    previousFrame = s.compositionEndFrameExclusive;
    if (s.kind === "narration") {
      assert.equal(s.sourceStartSample, previousSample);
      previousSample = s.sourceEndSampleExclusive!;
      for(let frame=s.compositionStartFrame; frame<s.compositionEndFrameExclusive; frame++){
        const source = compositionToSource(frame);
        assert.notEqual(source,null);
        assert.equal(sourceToComposition(source!),frame);
      }
    } else {
      for(let frame=s.compositionStartFrame; frame<s.compositionEndFrameExclusive; frame++) assert.equal(compositionToSource(frame),null);
    }
    for(const art of s.artworkIds) assert.ok(existsSync(`public/episodes/005-everyday-ai/artwork/${art}.png`),art);
  }
  assert.equal(previousFrame,manifest.compositionFrames);
  assert.equal(previousSample,manifest.sourceSamples);
  const spans = narrationSpans();
  assert.equal(spans.length,8);
  for(let i=1;i<spans.length;i++) assert.equal(spans[i-1].lastSample,spans[i].firstSample);
  assert.equal(spans.at(-1)!.lastSample,manifest.sourceSamples);
  assert.equal(narrationSpans(pilotSegments).length,3);
  assert.equal(pilotContentFrames,pilotSegments.at(-1)!.compositionEndFrameExclusive);
});

test("EP05 demonstration state is frame deterministic and all six reach response", () => {
  for (const id of demoIds) {
    assert.equal(demoProgress(id,0).submitted,false);
    assert.equal(demoProgress(id,14).generating,true);
    const f=demoFrames(id)-1;
    assert.equal(demoProgress(id,f).visible,true);
    assert.deepEqual(demoProgress(id,f),demoProgress(id,f));
    for(let frame=1;frame<demoFrames(id);frame++) assert.ok(demoProgress(id,frame).response>=demoProgress(id,frame-1).response);
  }
  assert.equal(demoFrames("D03"),150);
  assert.equal(demoFrames("D06"),120);
});

test("budget arithmetic and owner-approved illustrative savings reconcile", () => {
  const v=pack.demos[3].visual;
  const before=v.expenses!.reduce((sum,e)=>sum+e.before,0);
  const after=v.expenses!.reduce((sum,e)=>sum+e.after,0);
  assert.equal(before,37000);
  assert.equal(after,35000);
  assert.equal(v.income!-before,3000);
  assert.equal(v.income!-after,5000);
  assert.deepEqual(v.expenses!.map(e=>e.before-e.after),[0,500,0,300,0,1200]);
});

test("EP05 choreography compiles against the source clock", () => {
  const review=reviewChoreography(plan as ChoreographyPlan,manifest,{width:1920,height:1080,fps:30});
  assert.deepEqual(review.issues,[]);
  assert.ok(review.plans.length>0);
});

test("V2 cooking interaction and audio remain in the existing narration-free insert", () => {
  const demo = pilotSegments.find(s => s.id === "D01")!;
  const timing = cookingDemoTiming;
  assert.equal(demo.compositionEndFrameExclusive - demo.compositionStartFrame, timing.duration * manifest.fps);
  assert.equal(demo.compositionStartFrame, 5329);
  assert.equal(demo.compositionEndFrameExclusive, 6049);
  for (const span of narrationSpans(pilotSegments)) {
    assert.ok(span.from + span.duration <= demo.compositionStartFrame || span.from >= demo.compositionEndFrameExclusive);
  }
  assert.equal(interactionState(0, timing).submitted, false);
  assert.equal(interactionState(timing.typingEnd, timing).processing, true);
  assert.equal(interactionState(timing.answerStart, timing).answered, true);
  assert.ok(Math.abs(timing.answerStart - timing.typingEnd - 1.6) < 1e-9);
  assert.ok(timing.typingCues.every(at => at >= 0 && at + .8 <= timing.typingEnd));
  assert.ok(timing.answerStart + .32 < timing.selectionStart);
  assert.ok(timing.selectionStart < timing.recipeStart);
  assert.ok(timing.recipeStart + 7.5 < timing.duration);
});

test("EP05 story choreography reserves every reading and insert boundary", () => {
  const review = reviewChoreography(plan as ChoreographyPlan, manifest, {width:1920,height:1080,fps:30});
  assert.deepEqual(review.issues, []);
  const forbidden = new Set(["S01e", "S02d", "S02e", "S03c", "S04c", "S05c", "S06b", "S07b", "S08b", "S08c", "S09b", "S09c"]);
  let previousPair = "";
  for (const beat of review.beats) {
    const utilization = "utilization" in beat ? beat.utilization : undefined;
    if (!utilization) {
      if (forbidden.has(beat.cueId)) assert.equal(beat.direction?.decision, "absent");
      continue;
    }
    assert.ok(!forbidden.has(beat.cueId), beat.cueId);
    const shot = manifest.segments.find(s => s.id === beat.cueId)!;
    assert.equal(shot.kind, "narration");
    assert.ok(utilization.startSeconds * manifest.fps >= shot.sourceStartFrame! - .001);
    assert.ok(utilization.endSeconds * manifest.fps <= shot.sourceEndFrameExclusive! + .001);
    const pair = `${utilization.gesture}|${utilization.expression}`;
    assert.notEqual(pair, previousPair, beat.cueId);
    previousPair = pair;
    const performance = beat.direction?.decision === "perform" || beat.direction?.decision === "rest" ? beat.direction.performance : undefined;
    if (performance?.modularGesture) assert.equal(performance.gesture, undefined);
  }
  assert.equal(manifest.segments.filter(s => s.kind === "demo").length, 6);
});
