import assert from "node:assert/strict";
import { test } from "node:test";
import { resolvePerformance } from "../src/mascot/mascot-animation.ts";
import { inspectionReach, bulbEmission, DISCOVERY_LIGHT_PEAK } from "../src/mascot/mascot-cinematic.ts";
import { projectMascotCamera, sampleMascotCamera } from "../src/mascot/mascot-camera.ts";
import { auditMascotMotion, sampleMascotAudit } from "../src/mascot/mascot-motion-audit.ts";
import {
  PERFORMANCE_REVIEW_SECONDS, performanceReviewCamera, performanceReviewPlans,
} from "../src/mascot/mascot-performance-review.ts";
import { sampleMascotRun, validateMascotTrack } from "../src/mascot/mascot-production.ts";
import { sampleMascotCues, sampleMascotMove } from "../src/mascot/mascot-scene.ts";

const format = { width: 1920, height: 1080, fps: 30 };
const { issues, runs } = validateMascotTrack(performanceReviewPlans, format, performanceReviewCamera);
const [run] = runs;
const sample = (seconds: number) => sampleMascotRun(run, Math.round(seconds * format.fps), format);
const camera = (seconds: number) => sampleMascotCamera(performanceReviewCamera, seconds);
const near = (a: number, b: number, tolerance = .000001) => assert.ok(Math.abs(a - b) <= tolerance, `${a} vs ${b}`);

test("the review keeps one rig across all cues and seeks deterministically into actions, faces and mode transitions", () => {
  assert.deepEqual(issues, []);
  assert.equal(runs.length, 1);
  assert.equal(run.durationInFrames, PERFORMANCE_REVIEW_SECONDS * format.fps);
  const seconds = [32.1, 5.9, 17.9, 51.25, 64.9, 37.8, 25.6];
  const expected = seconds.map(sample);
  for (const [index, time] of seconds.entries()) {
    sample(64 - time);
    assert.deepEqual(sample(time), expected[index]);
  }
  assert.equal(sample(50.99).continuous?.richness, 1);
  assert.equal(sample(51).continuous?.richness, 1);
  assert.ok(sample(51.4).continuous!.richness > 0 && sample(51.4).continuous!.richness < 1);
  assert.equal(sample(52).continuous?.richness, 0);
  assert.equal(sample(60).continuous?.richness, 0);
  assert.equal(sample(61).continuous?.richness, 1);
  assert.deepEqual(sample(47).placement.position, sample(46.9).placement.position);
  assert.deepEqual(sample(51).placement.position, sample(50.75).placement.position);
  assert.notDeepEqual(sample(9).facePose, sample(16).facePose);
  assert.notDeepEqual(sample(16).facePose, sample(27).facePose);
  assert.notDeepEqual(sample(27).facePose, sample(38).facePose);
  assert.notDeepEqual(sample(38).facePose, sample(44).facePose);
  for (const { from } of run.performances.slice(1)) {
    const previous = sampleMascotRun(run, from - 1, format).facePose;
    const next = sampleMascotRun(run, from, format).facePose;
    near(previous.mouth.width, next.mouth.width, .035);
    near(previous.eyeL.open, next.eyeL.open, .035);
  }
});

test("short walks shift weight, plant alternating feet and settle at both directional endpoints", () => {
  const feet = { left: -94, right: 94 };
  for (const direction of [1, -1]) {
    for (const travel of [1, -1]) {
      for (const steps of [2, 3] as const) {
        const start = { position: { x: .45, y: .82 }, scale: .91 };
        const move = { position: { x: .45 + travel * .08, y: .82 }, scale: .91, steps, duration: 3 };
        const gait = (t: number) => sampleMascotMove(start, move, t, format.width, feet, direction);
        assert.deepEqual(gait(0).position, start.position);
        assert.deepEqual(gait(3).position, move.position);
        assert.equal(gait(3).walk!.weight, 0);
        near(gait(3).walk!.left.x, 0);
        near(gait(3).walk!.right.x, 0);
        assert.deepEqual(gait(.19).position, start.position);
        assert.notEqual(gait(.19).walk!.sway, 0);
        const contact = (t: number, side: "left" | "right") => {
          const { position, walk, scale } = gait(t);
          return { x: position.x * format.width + (feet[side] + walk![side].x) * scale * direction, y: walk![side].y };
        };
        for (let frame = 10; frame < 79; frame++) {
          const support = (["left", "right"] as const).filter((side) => contact(frame / 30, side).y === 0);
          assert.ok(support.length >= 1);
          for (const side of support) {
            const now = contact(frame / 30, side);
            const next = contact((frame + 1) / 30, side);
            if (next.y === 0) near(now.x, next.x);
          }
        }
        const velocity = (t: number) => Math.abs(gait(t + .02).position.x - gait(t).position.x);
        assert.ok(velocity(1.45) > 8 * velocity(.31));
        assert.ok(velocity(1.45) > 8 * velocity(2.64));
      }
    }
  }
});

test("contact suppresses secondary hand motion and holds camera framing through the greeting and optical pass", () => {
  const greeting = sample(8);
  assert.equal(greeting.continuous!.contact, 1);
  assert.ok(sample(5.86).continuous!.contact < .1);
  assert.equal(sample(11.2).continuous!.contact, 0);
  const choreography = sampleMascotCues(greeting.cues, 8, {
    ...greeting.placement, intensity: greeting.intensity, speed: 1, expression: greeting.expression,
  });
  const state = resolvePerformance(240, 30, { ...greeting, ...choreography, pointTarget: undefined, gaze: undefined });
  assert.ok(state.greeting > .99);
  const held = resolvePerformance(962, 30, { continuous: { richness: 1, contact: 1 }, gestureStrength: 0 });
  const free = resolvePerformance(962, 30, { continuous: { richness: 1 }, gestureStrength: 0 });
  assert.equal(held.shoulderR, 0);
  assert.notEqual(free.shoulderR, 0);
  assert.deepEqual(camera(5.82), camera(10.44));
  assert.deepEqual(camera(30), camera(34.95));
  const lens = sample(32).accessories.find(({ kind }) => kind === "magnifier")!;
  assert.deepEqual(lens.anchor, { space: "hand", side: "R" });
  assert.ok(lens.inspect);
  assert.equal(lens.size, undefined);
  assert.equal(inspectionReach(32 - lens.at, lens.duration), 1);
  assert.equal(inspectionReach(lens.duration, lens.duration), 0);
  assert.equal(bulbEmission(.7), 0);
  assert.equal(bulbEmission(2.1), 1);
  const discovery = run.performances.find(({ id }) => id === "the-filament-lights")!;
  assert.equal(discovery.acting.onset, DISCOVERY_LIGHT_PEAK);
});

test("framing projects the stage and rejects a camera move into protected diagram or caption areas", () => {
  const focus = { x: .425, y: .48 };
  assert.deepEqual(projectMascotCamera({ zoom: 1.1, focus }, focus), { x: .5, y: .5 });
  const framing = [...performanceReviewCamera.slice(0, -1), { at: 51, duration: .3, zoom: 1.05, focus }];
  const unsafe = validateMascotTrack(performanceReviewPlans, format, framing);
  assert.match(unsafe.issues.join(), /overlaps protected area/);
});

test("motion audit excludes subpixel changes, distinguishes intentional holds and detects jumps and repeated cycles", () => {
  const frames = (count: number, value: (i: number) => number) =>
    Array.from({ length: count }, (_, i) => ({ cue: "listening", channels: [value(i)] }));
  const quiet = frames(110, (i) => .0001 * i);
  assert.deepEqual(auditMascotMotion(quiet, 30).map(({ kind, cues, durationSeconds }) => ({ kind, cues, durationSeconds })),
    [{ kind: "frozen", cues: ["listening"], durationSeconds: 110 / 30 }]);
  assert.equal(auditMascotMotion(quiet, 30, [{ startFrame: 0, endFrame: 110, reason: "Waits for the answer" }])[0].kind,
    "intentional-hold");
  assert.equal(auditMascotMotion(frames(50, (i) => i < 25 ? 0 : 45), 30)[0].kind, "discontinuity");
  assert.ok(auditMascotMotion(frames(100, (i) => 8 * Math.sin(i * Math.PI / 15)), 30)
    .some(({ kind }) => kind === "repetition"));
  assert.deepEqual(auditMascotMotion(sampleMascotAudit(run, format), 30), []);
  assert.deepEqual(auditMascotMotion(sampleMascotAudit(run, format, true), 30), []);
});
