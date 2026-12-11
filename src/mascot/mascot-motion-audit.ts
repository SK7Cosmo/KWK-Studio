import { sampleAccessory } from "./mascot-accessories.ts";
import { deformArmPoint, lerp, resolvePerformance } from "./mascot-animation.ts";
import { greetingArmTurn, greetingRestHandTurn, greetingWrist, inspectionAngles, inspectionReach } from "./mascot-cinematic.ts";
import { sampleMascotRun, type MascotRun } from "./mascot-production.ts";
import { redesign, redesignRig } from "./mascot-redesign.ts";
import { groundPlacement, sampleAppearance, sampleMascotCues } from "./mascot-scene.ts";

type AuditSample = { cue: string; channels: readonly number[] } | null;
type Hold = { startFrame: number; endFrame: number; reason: string };
type Finding = {
  kind: "frozen" | "intentional-hold" | "discontinuity" | "repetition";
  startFrame: number;
  endFrame: number;
  atSeconds: number;
  durationSeconds: number;
  cues: string[];
  reason?: string;
};

const delta = (a: AuditSample, b: AuditSample) => a && b
  ? Math.max(...a.channels.map((value, index) => Math.abs(value - b.channels[index]))) : Infinity;

/** Samples visible rig channels in composition-pixel equivalents. Exclude camera,
 * accessory-only animation, steam, and blink from motion evidence. */
export function auditMascotMotion(samples: readonly AuditSample[], fps: number, holds: readonly Hold[] = []) {
  const findings: Finding[] = [];
  const minimumHold = Math.ceil(fps * 2.65);
  const visibleChange = 1.45;
  const report = (kind: Finding["kind"], startFrame: number, endFrame: number, reason?: string) => {
    findings.push({ kind, startFrame, endFrame, atSeconds: startFrame / fps,
      durationSeconds: (endFrame - startFrame) / fps,
      cues: [...new Set(samples.slice(startFrame, endFrame).flatMap((sample) => sample ? [sample.cue] : []))],
      ...(reason && { reason }) });
  };
  let rest = 0;
  for (let frame = 1; frame <= samples.length; frame++) {
    const current = samples[frame];
    const previous = samples[frame - 1];
    if (current && previous && delta(current, previous) > 28 * 30 / fps) {
      report("discontinuity", frame - 1, frame + 1);
    }
    if (current && delta(current, samples[rest]) <= visibleChange) continue;
    if (samples[rest] && frame - rest >= minimumHold) {
      const hold = holds.find(({ startFrame, endFrame, reason }) => rest >= startFrame && frame <= endFrame && reason.trim());
      report(hold ? "intentional-hold" : "frozen", rest, frame, hold?.reason);
    }
    rest = frame;
  }

  // Look for three matching cycles with an appreciable excursion. Sample on a
  // short stride to avoid crediting near-constant poses as repetitive motion.
  const stride = Math.max(1, Math.round(fps / 10));
  for (let start = 0; start < samples.length; start += stride) {
    for (let period = Math.round(fps * .65); period <= 3 * fps && start + 3 * period <= samples.length; period++) {
      let excursion = 0;
      let repeats = true;
      for (let offset = 0; offset < period; offset += stride) {
        const a = samples[start + offset];
        const b = samples[start + period + offset];
        const c = samples[start + 2 * period + offset];
        if (delta(a, b) > .65 || delta(a, c) > .65) {
          repeats = false;
          break;
        }
        excursion = Math.max(excursion, delta(samples[start], a));
      }
      if (repeats && excursion > visibleChange * 2) {
        report("repetition", start, start + 3 * period);
        start += 3 * period - stride;
        break;
      }
    }
  }
  return findings.sort((a, b) => a.startFrame - b.startFrame);
}

export function sampleMascotAudit(run: MascotRun, format: { fps: number; width: number; height: number }, polish = false) {
  return Array.from({ length: run.durationInFrames }, (_, frame): AuditSample => {
    const { fps, width, height } = format;
    const seconds = frame / fps;
    const props = sampleMascotRun(run, frame, format);
    const { opacity } = sampleAppearance(frame, fps, run.durationInFrames, props.appearance);
    if (opacity < .2) return null;
    const { position, scale } = props.placement;
    const choreography = sampleMascotCues(props.cues, seconds, {
      position, scale, intensity: props.intensity, speed: 1,
      expression: props.expression, gazeTarget: props.gazeTarget,
    });
    const state = resolvePerformance(frame, fps, {
      ...props, ...choreography, gaze: undefined,
      pointTarget: choreography.point
        ? groundPlacement(format, props.placement, redesign.anchors.ground).unproject(choreography.point) : undefined,
    }, { rig: redesignRig, durationInFrames: run.durationInFrames });
    const lens = props.accessories.find((accessory) => accessory.kind === "magnifier" && accessory.inspect
      && accessory.anchor.space === "hand" && sampleAccessory(accessory, seconds));
    const hand = (side: "L" | "R") => {
      const rig = side === "L" ? redesignRig.armL : redesignRig.armR;
      const rest = side === "L" ? { shoulder: state.shoulderL, elbow: state.elbowL, wrist: state.wristL }
        : { shoulder: state.shoulderR, elbow: state.elbowR, wrist: state.wristR };
      const angles = lens?.anchor.space === "hand" && lens.anchor.side === side
        ? inspectionAngles(side, inspectionReach(seconds - lens.at, lens.duration), rest) : rest;
      const handPoint = deformArmPoint(rig.hand, rig, angles);
      if (!polish || state.greeting <= 0) return [handPoint.x - rig.hand.x, handPoint.y - rig.hand.y, angles.wrist];
      const point = deformArmPoint(rig.wrist, rig, angles);
      const turn = greetingArmTurn(state.greeting, true);
      const wrist = greetingWrist(side, state.greeting, point, true);
      return [lerp(point.x, wrist.x, turn) - rig.wrist.x, lerp(point.y, wrist.y, turn) - rig.wrist.y,
        angles.wrist + greetingRestHandTurn(side, state.greeting)];
    };
    const { eyeL, eyeR, browL, browR, mouth } = props.facePose;
    const cue = run.performances.find(({ from, durationInFrames }) => frame + run.from >= from
      && frame + run.from < from + durationInFrames)!;
    const local = [state.sway, state.bob + state.lift, state.tilt * 6,
      (state.squashY - 1) * 360, state.greeting * 62, ...hand("L"), ...hand("R"),
      props.walk?.left.x ?? 0, props.walk?.left.y ?? 0, props.walk?.right.x ?? 0, props.walk?.right.y ?? 0,
      eyeL.open * 16, eyeR.open * 16, browL.lift * 12, browR.lift * 12, mouth.open * 16, mouth.width * 44];
    return { cue: cue.id, channels: [position.x * width, position.y * height, scale * 600,
      ...local.map((value) => value * scale)] };
  });
}
