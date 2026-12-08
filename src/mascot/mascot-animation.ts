/**
 * Frame-driven mascot performance helpers.
 *
 * Everything here is a pure function of (frame, fps, options): no wall clock,
 * CSS animation or unseeded randomness. The Remotion component samples these
 * and the node tests check determinism and out-of-order sampling.
 *
 * KWK-10D adds a declarative performance API (expression, gesture, gaze,
 * intensity, placement and timing) on top of the original KWK-10C.3 helpers.
 * The original exports are kept for backwards compatibility with the existing
 * previews and tests.
 */

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

/** Deterministic 0..1 hash from a seed and an integer index. */
export function seededUnit(seed: number, index: number): number {
  const value = Math.sin(seed * 127.1 + index * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutBack(t: number, overshoot = 1.4): number {
  const x = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + overshoot * Math.pow(x - 1, 2);
}

/** Smooth 0..1 pulse with ease in, hold and ease out. */
export function pulse(t: number, attack = 0.18, release = 0.22): number {
  if (t <= 0 || t >= 1) return 0;
  const rise = smoothstep(0, attack, t);
  const fall = 1 - smoothstep(1 - release, 1, t);
  return rise * fall;
}

export type MascotPerformanceOptions = {
  /** Idle intensity, 0..1. */
  idle?: number;
  /** Wave envelope for the right arm, 0..1. */
  wave?: number;
  /** Davara offset intensity, 0..1. */
  davara?: number;
  /** Blink schedule seed. */
  seed?: number;
  /** Blink switch; the neutral review pose turns it off. */
  blink?: boolean;
};

export type MascotPerformance = {
  bob: number;
  sway: number;
  squashX: number;
  squashY: number;
  blinkOpen: number;
  armL: number;
  armR: number;
  handL: number;
  handR: number;
  legL: number;
  legR: number;
  davaraOffset: number;
  steamIntensity: number;
};

/**
 * 1 = eye fully open, 0 = closed. Two nearest blink windows are checked so the
 * value is continuous across blink boundaries and sampleable out of order.
 */
export function blinkOpenness(frame: number, fps: number, seed = 11): number {
  const t = frame / fps;
  const period = 3.4 + 1.2 * seededUnit(seed, 0);
  const basis = Math.floor(t / period);
  let open = 1;
  for (const n of [basis - 1, basis, basis + 1]) {
    const start = n * period + 0.35 + 0.6 * seededUnit(seed, n);
    const phase = (t - start) / 0.18;
    if (phase > 0 && phase < 1) {
      open = Math.min(open, 1 - Math.sin(Math.PI * phase));
    }
  }
  return Math.max(0, Math.min(1, open));
}

/* -------------------------------------------------------------------------- */
/* Expressions                                                                */
/* -------------------------------------------------------------------------- */

export type MascotExpressionName = "warm" | "happy" | "curious" | "surprised" | "thinking" | "excited";

export type MascotExpressionParams = {
  /** 1 = fully open, 0 = closed. */
  eyeOpen: number;
  /** Lower lid rise, 0..1 (happy squint). */
  lowerLid: number;
  /** Pupil offset in eye radii, -1..1. */
  pupilX: number;
  pupilY: number;
  pupilScale: number;
  browLiftL: number;
  browLiftR: number;
  browTiltL: number;
  browTiltR: number;
  /** 0 = smile line only, 1 = wide open mouth. */
  mouthOpen: number;
  mouthWidth: number;
  /** Negative curves down, positive curves up (smirk). */
  mouthCurve: number;
  mouthX: number;
  mouthY: number;
  cheek: number;
  headTilt: number;
  headNod: number;
  headLift: number;
};

export const EXPRESSION_NAMES: MascotExpressionName[] = ["warm", "happy", "curious", "surprised", "thinking", "excited"];

const EXPRESSIONS: Record<MascotExpressionName, MascotExpressionParams> = {
  warm: {
    eyeOpen: 0.94, lowerLid: 0.06, pupilX: 0, pupilY: 0, pupilScale: 1,
    browLiftL: 0.04, browLiftR: 0.04, browTiltL: 0, browTiltR: 0,
    mouthOpen: 0, mouthWidth: 1, mouthCurve: 0, mouthX: 0, mouthY: 0,
    cheek: 0.12, headTilt: 0, headNod: 0, headLift: 0,
  },
  happy: {
    eyeOpen: 0.55, lowerLid: 0.72, pupilX: 0, pupilY: -0.05, pupilScale: 1.02,
    browLiftL: 0.24, browLiftR: 0.24, browTiltL: 3, browTiltR: -3,
    mouthOpen: 0.26, mouthWidth: 1.12, mouthCurve: 0.2, mouthX: 0, mouthY: 1,
    cheek: 0.46, headTilt: -1.6, headNod: 0, headLift: 2,
  },
  curious: {
    eyeOpen: 1, lowerLid: 0, pupilX: 0.45, pupilY: -0.18, pupilScale: 1.06,
    browLiftL: 0.5, browLiftR: 0.14, browTiltL: -9, browTiltR: 2,
    mouthOpen: 0.12, mouthWidth: 0.9, mouthCurve: -0.25, mouthX: 0.12, mouthY: 0,
    cheek: 0.16, headTilt: 6.5, headNod: -1, headLift: 3,
  },
  surprised: {
    eyeOpen: 1, lowerLid: 0, pupilX: 0, pupilY: 0, pupilScale: 0.82,
    browLiftL: 0.85, browLiftR: 0.85, browTiltL: -4, browTiltR: 4,
    mouthOpen: 0.88, mouthWidth: 0.74, mouthCurve: 0, mouthX: 0, mouthY: 2,
    cheek: 0.06, headTilt: 0, headNod: -2, headLift: 6,
  },
  thinking: {
    eyeOpen: 0.8, lowerLid: 0.22, pupilX: -0.55, pupilY: -0.45, pupilScale: 1,
    browLiftL: 0.08, browLiftR: -0.26, browTiltL: 2, browTiltR: 12,
    mouthOpen: 0.05, mouthWidth: 0.9, mouthCurve: -0.55, mouthX: -0.22, mouthY: 1,
    cheek: 0.08, headTilt: -5.5, headNod: 1, headLift: 1,
  },
  excited: {
    eyeOpen: 0.72, lowerLid: 0.52, pupilX: 0, pupilY: -0.1, pupilScale: 0.94,
    browLiftL: 0.58, browLiftR: 0.58, browTiltL: 4, browTiltR: -4,
    mouthOpen: 0.62, mouthWidth: 1.18, mouthCurve: 0.3, mouthX: 0, mouthY: 2,
    cheek: 0.62, headTilt: 2, headNod: -1, headLift: 4,
  },
};

export function expressionPreset(name: MascotExpressionName): MascotExpressionParams {
  return { ...EXPRESSIONS[name] };
}

export function blendExpressionParams(
  from: MascotExpressionParams,
  to: MascotExpressionParams,
  t: number,
): MascotExpressionParams {
  const k = clamp(t, 0, 1);
  const out = {} as MascotExpressionParams;
  for (const key of Object.keys(from) as Array<keyof MascotExpressionParams>) {
    out[key] = lerp(from[key], to[key], k);
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/* Gestures                                                                   */
/* -------------------------------------------------------------------------- */

export type MascotGestureName = "none" | "wave" | "point" | "nod" | "think" | "peekaboo" | "bounce";

export const GESTURE_NAMES: MascotGestureName[] = ["none", "wave", "point", "nod", "think", "peekaboo", "bounce"];

export type Vec2 = { x: number; y: number };

export type MascotArmRig = {
  shoulder: Vec2;
  elbow: Vec2;
  wrist: Vec2;
  hand: Vec2;
};

export type MascotRig = { armL: MascotArmRig; armR: MascotArmRig };

export type MascotArmSolution = {
  shoulder: number;
  elbow: number;
  wrist: number;
  reach: number;
  clamped: boolean;
};

/**
 * Two-bone analytic IK in reference space. Angles are CSS degrees relative to
 * the rest pose (0 = the approved neutral arm). The bend sign chooses which of
 * the two elbow solutions is used.
 */
export function solveArmIK(rig: MascotArmRig, target: Vec2, bend: 1 | -1 = 1, wristAim = 0): MascotArmSolution {
  const u0 = { x: rig.elbow.x - rig.shoulder.x, y: rig.elbow.y - rig.shoulder.y };
  const v0 = { x: rig.wrist.x - rig.elbow.x, y: rig.wrist.y - rig.elbow.y };
  const l1 = Math.max(1, Math.hypot(u0.x, u0.y));
  const l2 = Math.max(1, Math.hypot(v0.x, v0.y));
  const dx = target.x - rig.shoulder.x;
  const dy = target.y - rig.shoulder.y;
  const raw = Math.hypot(dx, dy);
  const d = clamp(raw, Math.abs(l1 - l2) + 0.5, l1 + l2 - 0.5);
  const base = Math.atan2(dy, dx);
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const a = Math.acos(cosA);
  const upperWorld = base + bend * a;
  const cosB = clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1);
  const b = Math.acos(cosB);
  const foreWorld = upperWorld + bend * (Math.PI - b);
  const a0 = Math.atan2(u0.y, u0.x);
  const b0 = Math.atan2(v0.y, v0.x);
  const shoulder = (upperWorld - a0) / DEG;
  const elbow = (foreWorld - b0) / DEG - shoulder;
  const wrist = wristAim - elbow * 0.35;
  return { shoulder, elbow, wrist, reach: d, clamped: raw > d + 1e-6 };
}

export type GesturePose = {
  targetL: Vec2 | null;
  targetR: Vec2 | null;
  wristAimL: number;
  wristAimR: number;
  bendL: 1 | -1;
  bendR: 1 | -1;
  bodyBob: number;
  bodySway: number;
  bodyTilt: number;
  squash: number;
  davaraLift: number;
  davaraShift: number;
  /** Tumbler sink into the davara in reference pixels (positive = down). */
  peek: number;
};

function emptyPose(): GesturePose {
  return {
    targetL: null, targetR: null, wristAimL: 0, wristAimR: 0, bendL: 1, bendR: -1,
    bodyBob: 0, bodySway: 0, bodyTilt: 0, squash: 0, davaraLift: 0, davaraShift: 0, peek: 0,
  };
}

/**
 * Deterministic gesture pose at local time ``t`` seconds. Strength scales the
 * pose so a caller can cross-fade a gesture in and out.
 */
export function gesturePose(
  gesture: MascotGestureName,
  t: number,
  strength: number,
  rig?: MascotRig,
  seed = 11,
): GesturePose {
  const pose = emptyPose();
  const k = clamp(strength, 0, 1);
  if (gesture === "none" || k <= 0) return pose;
  const s = Math.max(0, t);
  const cycle = 2.6;
  const phase = (s % cycle) / cycle;
  const envelope = pulse(phase, 0.16, 0.2);
  const jitter = seededUnit(seed, 3) - 0.5;

  if (gesture === "wave") {
    const up = rig?.armR.shoulder ?? { x: 700, y: 572 };
    const wiggle = Math.sin(TAU * s * 1.35);
    pose.targetR = {
      x: up.x + 108 + 12 * wiggle,
      y: up.y - 142 - 8 * Math.cos(TAU * s * 1.35),
    };
    pose.wristAimR = 16 * wiggle;
    pose.bendR = 1;
    pose.bodySway = -1.4 * envelope;
    pose.bodyTilt = -1.8 * envelope;
    pose.bodyBob = 1.6 * Math.sin(TAU * s * 1.35) * envelope;
  } else if (gesture === "point") {
    const up = rig?.armR.shoulder ?? { x: 700, y: 572 };
    pose.targetR = { x: up.x + 158, y: up.y - 58 };
    pose.wristAimR = -8;
    pose.bendR = 1;
    pose.bodyTilt = -3.2 * envelope;
    pose.bodySway = 2.2 * envelope;
  } else if (gesture === "nod") {
    pose.bodyBob = -5 * Math.sin(TAU * s * 1.15) * envelope;
    pose.bodyTilt = 1.4 * Math.sin(TAU * s * 1.15 + 0.6) * envelope;
    pose.squash = 0.018 * Math.sin(TAU * s * 1.15) * envelope;
  } else if (gesture === "think") {
    const cheekR = rig?.armR.shoulder ?? { x: 700, y: 572 };
    pose.targetR = { x: 604 + 4 * Math.sin(TAU * s * 0.35), y: 566 + 3 * Math.sin(TAU * s * 0.5) };
    pose.wristAimR = -28;
    pose.bendR = 1;
    pose.bodyTilt = -3.5 * envelope;
    pose.bodySway = -0.8 * envelope;
    // Keep the left arm relaxed but alive.
    if (cheekR.x < 0) pose.targetL = null;
  } else if (gesture === "peekaboo") {
    const p = (s % 3.6) / 3.6;
    // Duck into the davara, hold with a tiny peek, then pop back up.
    const hide = smoothstep(0, 0.16, p) * (1 - smoothstep(0.5, 0.64, p));
    const pop = smoothstep(0.54, 0.66, p) * (1 - smoothstep(0.8, 0.95, p));
    const peekWiggle = Math.sin(TAU * (p - 0.25) * 6) * smoothstep(0.2, 0.3, p) * (1 - smoothstep(0.45, 0.55, p));
    pose.peek = 196 * hide - 20 * pop + 5 * peekWiggle * hide;
    pose.bodyBob = -10 * pop + 4 * hide;
    pose.squash = 0.045 * pop - 0.035 * hide;
    pose.bodySway = 1.8 * Math.sin(TAU * p * 2) * hide;
    // Hands hold the rim while hiding, then fly out on the pop.
    pose.targetR = { x: 636, y: 742 - 8 * hide + 24 * pop };
    pose.targetL = { x: 388, y: 742 - 8 * hide + 24 * pop };
    pose.bendR = 1;
    pose.bendL = -1;
    pose.davaraLift = -12 * pop + 4 * hide;
  } else if (gesture === "bounce") {
    const hop = Math.abs(Math.sin(TAU * s * 1.25));
    pose.bodyBob = -14 * hop * envelope;
    pose.squash = 0.03 * Math.sin(TAU * s * 2.5) * envelope;
    pose.bodySway = 1.2 * jitter * envelope;
    const shL = rig?.armL.shoulder ?? { x: 320, y: 573 };
    const shR = rig?.armR.shoulder ?? { x: 700, y: 572 };
    pose.targetL = { x: shL.x - 54, y: shL.y - 34 - 12 * hop };
    pose.targetR = { x: shR.x + 54, y: shR.y - 34 - 12 * hop };
    pose.bendL = 1;
    pose.bendR = -1;
  }
  return pose;
}

/* -------------------------------------------------------------------------- */
/* Declarative performance API                                                */
/* -------------------------------------------------------------------------- */

export type MascotGaze = { x: number; y: number };

export type MascotTiming = {
  /** Gesture and idle speed multiplier, 1 = authored speed. */
  speed?: number;
  /** Extra frames of anticipation before a gesture peak. */
  anticipation?: number;
  /** Joint overlap factor, 0 = rigid, 1 = natural lag. */
  overlap?: number;
  /** Entrance length in seconds (0 disables). */
  entrance?: number;
  /** Exit length in seconds (0 disables). */
  exit?: number;
};

export type MascotPlacement = {
  /** Display scale of the 1024 reference-space stage. */
  scale?: number;
  /** Normalized point of the design space kept at the centre of the frame. */
  focus?: Vec2;
};

export type MascotPerformanceApi = {
  expression?: MascotExpressionName | Partial<MascotExpressionParams>;
  gesture?: MascotGestureName;
  /** Gesture envelope 0..1, useful for cross-fades. */
  gestureStrength?: number;
  gaze?: MascotGaze;
  /** Overall performance intensity, 0..1. */
  intensity?: number;
  placement?: MascotPlacement;
  timing?: MascotTiming;
  /** Steam intensity, 0 disables the steam layer. */
  steam?: number;
  /** Davara offset intensity (legacy 10C.3 control). */
  davara?: number;
  blink?: boolean;
  seed?: number;
};

export type MascotFrameState = {
  bob: number;
  sway: number;
  squashX: number;
  squashY: number;
  tilt: number;
  lift: number;
  shoulderL: number;
  elbowL: number;
  wristL: number;
  shoulderR: number;
  elbowR: number;
  wristR: number;
  legL: number;
  legR: number;
  davaraX: number;
  davaraY: number;
  peek: number;
  blinkOpen: number;
  expression: MascotExpressionParams;
  steamIntensity: number;
  entrance: number;
  exit: number;
  gesture: MascotGestureName;
};

function defaultRigFromPose(): MascotRig {
  // Used only when the caller does not supply the registry rig. Values mirror
  // the canonical anchors so the pure helpers stay usable in isolation.
  return {
    armL: { shoulder: { x: 320, y: 573 }, elbow: { x: 260, y: 681 }, wrist: { x: 284, y: 713 }, hand: { x: 284, y: 715 } },
    armR: { shoulder: { x: 700, y: 572 }, elbow: { x: 765, y: 675 }, wrist: { x: 742, y: 703 }, hand: { x: 742, y: 706 } },
  };
}

export function resolvePerformance(
  frame: number,
  fps: number,
  api: MascotPerformanceApi = {},
  options: { rig?: MascotRig; durationInFrames?: number } = {},
): MascotFrameState {
  const {
    intensity = 1,
    steam = 1,
    blink = true,
    seed = 11,
    davara = 0,
    gesture = "none",
    gestureStrength = 1,
  } = api;
  const timing = api.timing ?? {};
  const speed = timing.speed ?? 1;
  const overlap = timing.overlap ?? 0.6;
  const t = (frame / fps) * speed;
  const rig = options.rig ?? defaultRigFromPose();

  const preset = typeof api.expression === "object"
    ? { ...expressionPreset("warm"), ...api.expression }
    : expressionPreset(api.expression ?? "warm");

  const gaze = api.gaze ?? { x: 0, y: 0 };
  const expression: MascotExpressionParams = {
    ...preset,
    pupilX: clamp(preset.pupilX + gaze.x * 0.6, -1, 1),
    pupilY: clamp(preset.pupilY + gaze.y * 0.6, -1, 1),
  };

  const breath = Math.sin((TAU * t) / 3.4);
  const bob = intensity * 5 * Math.sin((TAU * t) / 2.7);
  const sway = intensity * 0.8 * Math.sin((TAU * t) / 5.1 + 0.6);
  const squashY = 1 + intensity * 0.012 * breath;
  const squashX = 1 - intensity * 0.009 * breath;

  const pose = gesturePose(gesture, t + (timing.anticipation ?? 0) / fps, gestureStrength * intensity, rig, seed);
  // Overlapping motion: the forearm follows the shoulder with a small lag.
  const lagPose = gesturePose(gesture, t - 0.06 * overlap + (timing.anticipation ?? 0) / fps, gestureStrength * intensity, rig, seed);

  const solve = (arm: MascotArmRig, target: Vec2 | null, bend: 1 | -1, aim: number, lagTarget: Vec2 | null) => {
    if (!target) return { shoulder: 0, elbow: 0, wrist: 0 };
    const main = solveArmIK(arm, target, bend, aim);
    const lag = lagTarget ? solveArmIK(arm, lagTarget, bend, aim * 0.6) : main;
    return {
      shoulder: main.shoulder,
      elbow: lerp(main.elbow, lag.elbow, 0.35 * overlap),
      wrist: lerp(main.wrist, lag.wrist, 0.5 * overlap),
    };
  };

  const armL = solve(rig.armL, pose.targetL, pose.bendL, pose.wristAimL, lagPose.targetL);
  const armR = solve(rig.armR, pose.targetR, pose.bendR, pose.wristAimR, lagPose.targetR);

  const restArmL = intensity * 3 * Math.sin((TAU * t) / 3.1 + 1.4);
  const restArmR = intensity * 2 * Math.sin((TAU * t) / 3.1);
  const restHandL = intensity * 2 * Math.sin((TAU * t) / 3.6);
  const restHandR = intensity * 2 * Math.sin((TAU * t) / 3.6 + 0.8);

  const legL = intensity * 1.6 * Math.sin((TAU * t) / 2.7 + Math.PI);
  const legR = intensity * 1.6 * Math.sin((TAU * t) / 2.7);

  const davaraIdle = davara * (0.6 + 0.6 * Math.sin((TAU * t) / 2.7 + 0.9));
  const bounceSquash = pose.squash;
  const davaraOffset = davaraIdle + pose.davaraLift;

  let entrance = 1;
  let exit = 1;
  const duration = options.durationInFrames;
  const entranceSeconds = timing.entrance ?? 0;
  const exitSeconds = timing.exit ?? 0;
  if (entranceSeconds > 0) entrance = smoothstep(0, entranceSeconds * fps, frame);
  if (exitSeconds > 0 && duration !== undefined) exit = 1 - smoothstep(duration - exitSeconds * fps, duration - 1, frame);

  return {
    bob: bob + pose.bodyBob,
    sway: sway + pose.bodySway,
    squashX: squashX - bounceSquash * 0.6,
    squashY: squashY + bounceSquash,
    tilt: expression.headTilt * 0.55 + pose.bodyTilt,
    lift: expression.headLift + pose.bodyBob * 0.2,
    shoulderL: armL.shoulder + restArmL,
    elbowL: armL.elbow,
    wristL: armL.wrist + restHandL,
    shoulderR: armR.shoulder + restArmR,
    elbowR: armR.elbow,
    wristR: armR.wrist + restHandR,
    legL,
    legR,
    davaraX: davara * 10 + pose.davaraShift,
    davaraY: davaraOffset,
    peek: pose.peek,
    blinkOpen: blink ? blinkOpenness(frame, fps, seed) : 1,
    expression,
    steamIntensity: 0.75 + 0.25 * Math.sin((TAU * t) / 4.3),
    entrance,
    exit,
    gesture,
  };
}

/* -------------------------------------------------------------------------- */
/* Cue timeline                                                               */
/* -------------------------------------------------------------------------- */

export type MascotCue = {
  /** Start time in seconds. */
  at: number;
  expression?: MascotExpressionName;
  gesture?: MascotGestureName;
  gaze?: MascotGaze;
  intensity?: number;
  steam?: number;
  /** Background hint for review compositions. */
  background?: "light" | "dark";
  label?: string;
  /** Expression blend-in length in seconds. */
  transition?: number;
};

export type MascotTimelineFrame = {
  cueIndex: number;
  cue: MascotCue;
  previous: MascotCue | null;
  expression: MascotExpressionParams;
  localFrame: number;
};

export function cueAt(cues: MascotCue[], timeSeconds: number, fps = 30): MascotTimelineFrame {
  if (cues.length === 0) throw new Error("cueAt needs at least one cue");
  const sorted = [...cues].sort((a, b) => a.at - b.at);
  let index = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    if (timeSeconds >= sorted[i].at) index = i;
  }
  const cue = sorted[index];
  const previous = index > 0 ? sorted[index - 1] : null;
  const localFrame = Math.max(0, (timeSeconds - cue.at) * fps);
  const transition = cue.transition ?? 0.5;
  let expression = expressionPreset(cue.expression ?? "warm");
  if (previous && transition > 0) {
    const k = smoothstep(0, transition * fps, localFrame);
    expression = blendExpressionParams(expressionPreset(previous.expression ?? "warm"), expression, k);
  }
  return { cueIndex: index, cue, previous, expression, localFrame };
}

/* -------------------------------------------------------------------------- */
/* Legacy KWK-10C.3 performance wrapper                                        */
/* -------------------------------------------------------------------------- */

export function mascotPerformance(
  frame: number,
  fps: number,
  options: MascotPerformanceOptions = {},
): MascotPerformance {
  const { idle = 1, wave = 0, davara = 0, seed = 11, blink = true } = options;
  const t = frame / fps;

  const breath = Math.sin((TAU * t) / 3.4);
  const bob = idle * 5 * Math.sin((TAU * t) / 2.7);
  const sway = idle * 0.8 * Math.sin((TAU * t) / 5.1 + 0.6);
  const squashY = 1 + idle * 0.012 * breath;
  const squashX = 1 - idle * 0.009 * breath;

  const waveWiggle = Math.sin((TAU * t) / 0.42);
  const armR = -95 * wave + wave * 9 * waveWiggle + idle * 2 * Math.sin((TAU * t) / 3.1);
  const armL = idle * 3 * Math.sin((TAU * t) / 3.1 + 1.4) - wave * 4;
  const handR = wave * 12 * Math.sin((TAU * t) / 0.42 + 0.8);
  const handL = idle * 2 * Math.sin((TAU * t) / 3.6);

  const legL = idle * 1.6 * Math.sin((TAU * t) / 2.7 + Math.PI);
  const legR = idle * 1.6 * Math.sin((TAU * t) / 2.7);

  const davaraOffset = davara * (0.6 + 0.6 * Math.sin((TAU * t) / 2.7 + 0.9));

  return {
    bob,
    sway,
    squashX,
    squashY,
    blinkOpen: blink ? blinkOpenness(frame, fps, seed) : 1,
    armL,
    armR,
    handL,
    handR,
    legL,
    legR,
    davaraOffset,
    steamIntensity: 0.75 + 0.25 * Math.sin((TAU * t) / 4.3),
  };
}

/* -------------------------------------------------------------------------- */
/* Steam                                                                      */
/* -------------------------------------------------------------------------- */

export type SteamStrand = {
  id: string;
  d: string;
  opacity: number;
  width: number;
  /** Suggested blur radius in reference pixels. */
  blur?: number;
};

export type SteamRibbonOptions = {
  intensity?: number;
  seed?: number;
  count?: number;
  /** Reference-space origin of the plume. */
  origin?: Vec2;
};

/**
 * Soft curling steam ribbons. Each strand has its own lifecycle, turbulence
 * frequencies and taper, and fades in and out instead of resetting abruptly.
 * The centreline is a sum of sines, so it is cheap and deterministic.
 */
export function steamRibbons(frame: number, fps: number, options: SteamRibbonOptions = {}): SteamStrand[] {
  const { intensity = 1, seed = 5, count = 4 } = options;
  const origin = options.origin ?? { x: 512, y: 336 };
  const t = frame / fps;
  const strands: SteamStrand[] = [];
  for (let i = 0; i < count; i += 1) {
    const p0 = seededUnit(seed, i);
    const p1 = seededUnit(seed, i + 10);
    const p2 = seededUnit(seed, i + 20);
    const p3 = seededUnit(seed, i + 30);
    const lifeSpeed = 0.22 + 0.1 * p1;
    const life = ((t * lifeSpeed + p0 + i / count) % 1 + 1) % 1;
    const fadeIn = smoothstep(0, 0.2, life);
    const fadeOut = 1 - smoothstep(0.62, 1, life);
    const env = fadeIn * fadeOut;
    const height = 190 + 70 * p2;
    const baseX = origin.x + (i - (count - 1) / 2) * 22 + 7 * Math.sin(t * 0.45 + p0 * TAU);
    const baseY = origin.y + 4 * Math.sin(t * 0.6 + p1 * TAU);
    const amp = 14 + 10 * p3;
    const speed = 0.45 + 0.25 * p2;
    const phase = p0 * TAU;
    const baseWidth = (17 + 8 * p1) * (0.65 + 0.35 * intensity);
    const steps = 26;
    const left: string[] = [];
    const right: string[] = [];
    for (let s = 0; s <= steps; s += 1) {
      const u = s / steps;
      const y = baseY - u * height;
      const turbulence =
        0.65 * Math.sin(u * 4.6 + phase + t * speed) +
        0.35 * Math.sin(u * 8.3 - phase * 1.7 + t * speed * 0.73);
      const x = baseX + amp * (0.22 + 0.78 * u) * turbulence * (0.3 + 0.7 * u);
      const swell = Math.pow(Math.sin(Math.PI * clamp(u * 0.94 + 0.03, 0, 1)), 0.55);
      const taper = (1 - u) * 0.55 + swell * 0.45;
      const w = Math.max(0.35, baseWidth * (0.28 + 0.72 * taper) * env);
      left.push(`${(x - w / 2).toFixed(1)} ${y.toFixed(1)}`);
      right.push(`${(x + w / 2).toFixed(1)} ${y.toFixed(1)}`);
    }
    const d = `M ${left.join(" L ")} L ${right.reverse().join(" L ")} Z`;
    strands.push({
      id: `steam-${i + 1}`,
      d,
      opacity: (0.3 + 0.18 * p3) * Math.min(1, intensity + 0.1) * env,
      width: baseWidth,
      blur: 3 + 2.5 * p2,
    });
  }
  return strands;
}

/** Legacy tapered steam ribbons kept for the 10C.3 preview/test contract. */
export function steamStrands(
  frame: number,
  fps: number,
  options: { intensity?: number; seed?: number; count?: number } = {},
): SteamStrand[] {
  const { intensity = 1, seed = 5, count = 3 } = options;
  const ribbons = steamRibbons(frame, fps, { intensity, seed, count });
  return ribbons.map((strand) => ({ ...strand, blur: undefined }));
}
