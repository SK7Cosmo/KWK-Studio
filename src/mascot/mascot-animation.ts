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
    eyeOpen: 0.76, lowerLid: 0.58, pupilX: 0, pupilY: -0.05, pupilScale: 1.02,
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
    eyeOpen: 0.88, lowerLid: 0.28, pupilX: -0.55, pupilY: -0.45, pupilScale: 1,
    browLiftL: 0.08, browLiftR: -0.26, browTiltL: 2, browTiltR: 12,
    mouthOpen: 0.05, mouthWidth: 0.9, mouthCurve: -0.55, mouthX: -0.22, mouthY: 1,
    cheek: 0.08, headTilt: -5.5, headNod: 1, headLift: 1,
  },
  excited: {
    eyeOpen: 0.84, lowerLid: 0.38, pupilX: 0, pupilY: -0.1, pupilScale: 0.94,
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

export const GESTURE_NAMES = [
  "none", "wave", "point", "nod", "think", "peekaboo", "bounce", "vanakkam",
  "lean-in", "ponder", "celebrate", "recoil", "chuckle",
] as const;
export type MascotGestureName = typeof GESTURE_NAMES[number];

export type Vec2 = { x: number; y: number };

export type MascotArmRig = {
  shoulder: Vec2;
  elbow: Vec2;
  wrist: Vec2;
  hand: Vec2;
};

export type MascotRig = { armL: MascotArmRig; armR: MascotArmRig };

export function rotateAround(point: Vec2, pivot: Vec2, degrees: number): Vec2 {
  const angle = degrees * DEG;
  const x = point.x - pivot.x;
  const y = point.y - pivot.y;
  return {
    x: pivot.x + x * Math.cos(angle) - y * Math.sin(angle),
    y: pivot.y + x * Math.sin(angle) + y * Math.cos(angle),
  };
}

/** Shared by the textured mesh and prop grips. The shoulder rotates as one
 * section around its socket, avoiding a crease at the top of a high reach. */
export function deformArmPoint(point: Vec2, rig: MascotArmRig, angles: Pick<MascotArmSolution, "shoulder" | "elbow" | "wrist">): Vec2 {
  const wrist = angles.wrist * smoothstep(rig.hand.y - 24, rig.hand.y + 35, point.y);
  const elbow = angles.elbow * smoothstep(rig.elbow.y - 44, rig.elbow.y + 37, point.y);
  const bent = rotateAround(rotateAround(point, rig.hand, wrist), rig.elbow, elbow);
  const rotated = rotateAround(bent, rig.shoulder, angles.shoulder);
  const rootWeight = 1 - smoothstep(rig.shoulder.y + 28, rig.shoulder.y + 96, point.y);
  const recess = Math.sign(rig.shoulder.x - rig.elbow.x) * 19 * smoothstep(46, 76, Math.abs(angles.shoulder));
  return { x: rotated.x + recess * rootWeight, y: rotated.y };
}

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
  const foreWorld = upperWorld - bend * (Math.PI - b);
  const a0 = Math.atan2(u0.y, u0.x);
  const b0 = Math.atan2(v0.y, v0.x);
  const shortest = (radians: number) => Math.atan2(Math.sin(radians), Math.cos(radians)) / DEG;
  const shoulder = shortest(upperWorld - a0);
  const elbow = shortest(foreWorld - upperWorld - (b0 - a0));
  const wrist = wristAim - elbow * 0.35;
  return { shoulder, elbow, wrist, reach: d, clamped: raw > d + 1e-6 };
}

export function sampleVanakkam(progress: number, strength = 1) {
  const close = smoothstep(0.10, 0.34, progress) * (1 - smoothstep(0.78, 0.98, progress));
  const bow = smoothstep(0.36, 0.52, progress) * (1 - smoothstep(0.64, 0.78, progress));
  return { close, bow: bow * strength };
}

// Both greeting plates end at the same body-local seam, beneath the face.
export const vanakkamPalm = { center: 512.5, wristY: 700, halfGap: 36 };

export function vanakkamArm(rest: MascotArmRig, side: "L" | "R", close: number) {
  const mirror = side === "L" ? 1 : -1;
  const { center, wristY, halfGap } = vanakkamPalm;
  const shoulder = rest.shoulder;
  // The greeting turns the foreshortened resting arms across the davara.
  const elbow = { x: center - 213 * mirror, y: 671 };
  const target = { x: center - halfGap * mirror, y: wristY };
  return {
    shoulder,
    elbow: { x: lerp(rest.elbow.x, elbow.x, close), y: lerp(rest.elbow.y, elbow.y, close) },
    wrist: { x: lerp(rest.wrist.x, target.x, close), y: lerp(rest.wrist.y, target.y, close) },
    // Turn the fingers inward during the lift, then finish upright before the
    // palms close the remaining gap.
    angle: mirror * 148 * (1 - smoothstep(0, .74, close)),
  };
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
  pointTarget?: Vec2,
): GesturePose {
  const pose = emptyPose();
  const k = clamp(strength, 0, 1);
  if (gesture === "none" || k <= 0) return pose;
  const s = Math.max(0, t);
  const envelope = k;
  const jitter = seededUnit(seed, 3) - 0.5;

  if (gesture === "wave") {
    const up = rig?.armR.shoulder ?? { x: 700, y: 572 };
    const wiggle = Math.sin(TAU * s * 1.1);
    pose.targetR = {
      x: up.x + 107 + 10 * wiggle,
      y: up.y - 68 - 5 * Math.cos(TAU * s * 1.1),
    };
    pose.wristAimR = 24 * wiggle;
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
    if (pointTarget) {
      // Use the outward-facing arm nearest the target. Reserve the inner
      // cone so targets behind the vessel never fold the arm into the face.
      const side = pointTarget.x < (rig?.armL.shoulder.x ?? 320) / 2 + up.x / 2 ? -1 : 1;
      const shoulder = side === -1 ? rig?.armL.shoulder ?? { x: 320, y: 573 } : up;
      const rise = Math.atan2(pointTarget.y - shoulder.y, Math.max(36, side * (pointTarget.x - shoulder.x)));
      const angle = clamp(rise, -1.16, 1.16);
      const target = { x: shoulder.x + side * 170 * Math.cos(angle), y: shoulder.y + 170 * Math.sin(angle) };
      pose.targetR = side === 1 ? target : null;
      pose.targetL = side === -1 ? target : null;
      pose.bendL = -1;
      pose.wristAimL = 8;
      pose.bodyTilt *= side;
      pose.bodySway *= side;
    }
  } else if (gesture === "nod") {
    pose.bodyBob = -5 * Math.sin(TAU * s * 1.15) * envelope;
    pose.bodyTilt = 1.4 * Math.sin(TAU * s * 1.15 + 0.6) * envelope;
    pose.squash = 0.018 * Math.sin(TAU * s * 1.15) * envelope;
  } else if (gesture === "think" || gesture === "ponder") {
    const towardChin = gesture === "ponder";
    pose.targetR = { x: (towardChin ? 602 : 616) + 4 * Math.sin(TAU * s * 0.35),
      y: (towardChin ? 575 : 588) + 5 * Math.sin(TAU * s * 0.65) };
    pose.wristAimR = towardChin ? -19 : -12;
    pose.bendR = 1;
    pose.bodyTilt = -3.5 * envelope;
    pose.bodySway = -0.8 * envelope;
  } else if (gesture === "lean-in") {
    pose.bodyTilt = 3.5 * k;
    pose.bodyBob = 4 * k;
    pose.squash = -0.022 * k;
  } else if (gesture === "celebrate" || gesture === "recoil") {
    const happy = gesture === "celebrate";
    const lift = happy ? 31 : 55;
    const reach = happy ? 86 : 101;
    const shL = rig?.armL.shoulder ?? { x: 320, y: 575 };
    const shR = rig?.armR.shoulder ?? { x: 705, y: 575 };
    pose.targetL = { x: shL.x - reach, y: shL.y + lift };
    pose.targetR = { x: shR.x + reach, y: shR.y + lift };
    pose.bendL = -1;
    pose.bendR = 1;
    pose.wristAimL = happy ? 10 : -5;
    pose.wristAimR = -pose.wristAimL;
    pose.bodyBob = (happy ? -7 : 5) * k;
    pose.bodyTilt = (happy ? 0.8 : -3) * k;
    pose.squash = (happy ? 0.021 : 0.026) * k;
  } else if (gesture === "chuckle") {
    const pulse = (start: number, end: number) => Math.sin(Math.PI * clamp((s - start) / (end - start), 0, 1)) ** 2;
    const first = pulse(.09, .59);
    const second = pulse(.62, 1.14) * .63;
    pose.bodyBob = -6.5 * (first + second) * k;
    pose.bodyTilt = 1.7 * (first - second) * k;
    pose.squash = 0.018 * (first + second) * k;
  } else if (gesture === "peekaboo") {
    const p = clamp(s / 3.6, 0, 1);
    // Duck into the davara, hold with a tiny peek, then pop back up.
    const hide = smoothstep(0, 0.16, p) * (1 - smoothstep(0.5, 0.64, p));
    const pop = smoothstep(0.54, 0.66, p) * (1 - smoothstep(0.8, 0.95, p));
    const peekWiggle = Math.sin(TAU * (p - 0.25) * 6) * smoothstep(0.2, 0.3, p) * (1 - smoothstep(0.45, 0.55, p));
    pose.peek = (79 + 3 * peekWiggle) * hide * k;
    pose.bodyBob = (-8 * pop + 3 * hide) * k;
    pose.squash = (0.035 * pop - 0.022 * hide) * k;
    pose.bodySway = 1.8 * Math.sin(TAU * p * 2) * hide * k;
    // Hands hold the rim while hiding, then fly out on the pop.
    pose.targetR = { x: 760 - 12 * hide + 18 * pop, y: 697 - 52 * hide + 8 * pop };
    pose.targetL = { x: 261 + 12 * hide - 18 * pop, y: 697 - 52 * hide + 8 * pop };
    pose.bendR = 1;
    pose.bendL = -1;
    pose.davaraLift = (-4 * pop + 2 * hide) * k;
  } else if (gesture === "bounce") {
    const hop = (1 - Math.cos(TAU * s * 1.35)) / 2;
    pose.bodyBob = -14 * hop * envelope;
    pose.squash = 0.03 * Math.sin(TAU * s * 1.35 - 0.6) * envelope;
    pose.bodySway = 1.2 * jitter * envelope;
    const shL = rig?.armL.shoulder ?? { x: 320, y: 573 };
    const shR = rig?.armR.shoulder ?? { x: 700, y: 572 };
    pose.targetL = { x: shL.x - 103, y: shL.y + 46 - 16 * hop };
    pose.targetR = { x: shR.x + 103, y: shR.y + 46 - 16 * hop };
    pose.bendL = -1;
    pose.bendR = 1;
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
  /** Ground anchor in normalized composition coordinates. */
  position?: Vec2;
  orientation?: "normal" | "mirrored";
  opacity?: number;
  /** Insets as fractions of composition dimensions. Applies to ground placement. */
  safeMargins?: { horizontal: number; vertical: number } | false;
};

export type MascotPerformanceApi = {
  expression?: MascotExpressionName | Partial<MascotExpressionParams>;
  gesture?: MascotGestureName;
  /** Gesture envelope 0..1, useful for cross-fades. */
  gestureStrength?: number;
  /** Seconds since the active cue for gesture choreography. */
  gestureTime?: number;
  /** Authored action window in seconds, used by phase-based gestures. */
  gestureDuration?: number;
  /** Motion sampled from the production cue's shared travel path. */
  walk?: { left: Vec2; right: Vec2; swing: number; bounce: number; sway: number; weight: number };
  /** Continuous direction. Richness blends from supporting (0) to rich (1). */
  continuous?: { richness: number; contact?: number };
  gaze?: MascotGaze;
  /** Direction target in character reference coordinates. */
  pointTarget?: Vec2;
  /** Overall performance intensity, 0..1. */
  intensity?: number;
  /** Independent idle motion strength. Defaults to overall intensity. */
  idleIntensity?: number;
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
  secondaryGaze?: Vec2;
  steamIntensity: number;
  entrance: number;
  exit: number;
  gesture: MascotGestureName;
  greeting: number;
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
  const idle = api.idleIntensity ?? intensity;
  const timing = api.timing ?? {};
  const speed = timing.speed ?? 1;
  const overlap = timing.overlap ?? 0.6;
  const t = (frame / fps) * speed;
  const rig = options.rig ?? defaultRigFromPose();

  const preset = typeof api.expression === "object"
    ? { ...expressionPreset("warm"), ...api.expression }
    : expressionPreset(api.expression ?? "warm");

  const gaze = api.gaze ?? { x: 0, y: 0 };
  const continuous = api.continuous;
  const variation = (period: number, phase: number, channel: number) => {
    const time = t / period + phase;
    const interval = Math.floor(time);
    return lerp(seededUnit(seed + channel, interval), seededUnit(seed + channel, interval + 1),
      smoothstep(0, 1, time - interval)) * 2 - 1;
  };
  const presence = continuous ? lerp(.52, 1, continuous.richness) : 0;
  const contact = continuous?.contact ?? 0;
  const free = 1 - Math.max(contact, api.walk?.weight ?? 0, continuous ? gestureStrength * .84 : 0);
  const glance = continuous ? {
    x: variation(1.48, .35, 119) * .095 * presence * (1 - contact),
    y: variation(2.07, .65, 164) * .055 * presence * (1 - contact),
  } : { x: 0, y: 0 };
  const expression: MascotExpressionParams = {
    ...preset,
    pupilX: clamp(preset.pupilX + gaze.x * 0.6 + glance.x, -1, 1),
    pupilY: clamp(preset.pupilY + gaze.y * 0.6 + glance.y, -1, 1),
  };

  const breath = Math.sin((TAU * t) / 3.4 + (continuous ? .38 * variation(4.2, .52, 31) : 0));
  const bob = continuous ? presence * (2.8 * breath + 2 * variation(2.3, .15, 47)) * (1 - .75 * contact)
    : idle * 5 * Math.sin((TAU * t) / 2.7);
  const sway = continuous ? presence * 3.8 * variation(1.9, .7, 56) * (1 - .78 * contact)
    : idle * 0.8 * Math.sin((TAU * t) / 5.1 + 0.6);
  const squashY = 1 + idle * 0.012 * breath;
  const squashX = 1 - idle * 0.009 * breath;

  const gestureTime = (api.gestureTime ?? frame / fps) * speed + (timing.anticipation ?? 0) / fps;
  const weight = clamp(gestureStrength * intensity, 0, 1);
  const pose = gesturePose(gesture, gestureTime, weight, rig, seed, api.pointTarget);
  // Overlapping motion: the forearm follows the shoulder with a small lag.
  const lagPose = gesturePose(gesture, gestureTime - 0.085 * overlap, weight, rig, seed, api.pointTarget);

  const solve = (arm: MascotArmRig, target: Vec2 | null, bend: 1 | -1, aim: number, lagTarget: Vec2 | null) => {
    if (!target) return { shoulder: 0, elbow: 0, wrist: 0 };
    const main = solveArmIK(arm, target, bend, aim);
    const lag = lagTarget ? solveArmIK(arm, lagTarget, bend, aim * 0.6) : main;
    return {
      shoulder: main.shoulder * weight,
      elbow: clamp(lerp(main.elbow, lag.elbow, 0.35 * overlap), -64, 64) * weight,
      wrist: clamp(lerp(main.wrist, lag.wrist, 0.5 * overlap), -25, 25) * weight,
    };
  };

  const armL = solve(rig.armL, pose.targetL, pose.bendL, pose.wristAimL, lagPose.targetL);
  const armR = solve(rig.armR, pose.targetR, pose.bendR, pose.wristAimR, lagPose.targetR);

  const restArmL = idle * 3 * Math.sin((TAU * t) / 3.1 + 1.4);
  const restArmR = idle * 2 * Math.sin((TAU * t) / 3.1);
  const restHandL = idle * 2 * Math.sin((TAU * t) / 3.6);
  const restHandR = idle * 2 * Math.sin((TAU * t) / 3.6 + 0.8);
  const greeting = gesture === "vanakkam"
    ? sampleVanakkam(gestureTime / (api.gestureDuration ?? 3.72), clamp(gestureStrength, 0, 1)) : undefined;
  const close = greeting?.close ?? 0;
  const bow = greeting?.bow ?? 0;
  const walk = api.walk;
  const swing = (walk?.swing ?? 0) * (continuous ? 1 - Math.max(contact, weight) : 1);
  const armDriftL = continuous ? 2.6 * variation(1.62, .35, 78) * presence * free : restArmL;
  const armDriftR = continuous ? 2.2 * variation(2.43, .06, 92) * presence * free : restArmR;

  const legL = idle * 1.6 * Math.sin((TAU * t) / 2.7 + Math.PI);
  const legR = idle * 1.6 * Math.sin((TAU * t) / 2.7);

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
    bob: bob + pose.bodyBob - (walk?.bounce ?? 0),
    sway: sway + pose.bodySway + (walk?.sway ?? 0),
    squashX: squashX - bounceSquash * 0.6,
    squashY: squashY + bounceSquash - bow * 0.075,
    tilt: expression.headTilt * 0.55 + pose.bodyTilt + bow * 0.65 + (walk?.sway ?? 0) * 0.16
      + (continuous ? presence * (1.26 * variation(1.88, .3, 66) + .29 * breath) * (1 - .85 * contact) : 0),
    lift: expression.headLift + pose.bodyBob * 0.2,
    shoulderL: armL.shoulder + armDriftL + swing,
    elbowL: armL.elbow + swing * 0.35,
    wristL: armL.wrist + restHandL * (continuous ? free : 1),
    shoulderR: armR.shoulder + armDriftR + swing,
    elbowR: armR.elbow + swing * 0.35,
    wristR: armR.wrist + restHandR * (continuous ? free : 1),
    legL,
    legR,
    davaraX: davara * 10 + pose.davaraShift,
    davaraY: davaraOffset,
    peek: pose.peek,
    blinkOpen: blink ? blinkOpenness(frame, fps, seed) : 1,
    expression,
    ...(continuous && { secondaryGaze: glance }),
    steamIntensity: steam * (0.88 + 0.12 * Math.sin((TAU * t) / 4.3)) * (1 - 0.55 * smoothstep(0, 79, pose.peek)),
    entrance,
    exit,
    gesture,
    greeting: close,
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
  gaze: MascotGaze;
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
  const targetGaze = cue.gaze ?? { x: 0, y: 0 };
  const priorGaze = previous?.gaze ?? { x: 0, y: 0 };
  const k = previous && transition > 0 ? smoothstep(0, transition * fps, localFrame) : 1;
  if (previous) {
    expression = blendExpressionParams(expressionPreset(previous.expression ?? "warm"), expression, k);
  }
  return {
    cueIndex: index, cue, previous, expression, localFrame,
    gaze: { x: lerp(priorGaze.x, targetGaze.x, k), y: lerp(priorGaze.y, targetGaze.y, k) },
  };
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
    const life = ((t * (0.29 + 0.12 * p1) + (i + p0 * 0.4) / count) % 1 + 1) % 1;
    const env = smoothstep(0, 0.19, life) * (1 - smoothstep(0.57, 1, life));
    const height = 105 + 57 * p2;
    const baseX = origin.x + (p3 - 0.5) * 29;
    const baseWidth = 12 + 8 * p1 + life * 22;
    const steps = 30;
    const left: string[] = [];
    const right: string[] = [];
    for (let step = 0; step <= steps; step += 1) {
      const u = step / steps;
      const age = life * 0.76 + u * 0.82;
      const y = origin.y - height * age;
      const curl = Math.sin(age * (6.4 + 4.4 * p2) + p0 * TAU) + 0.28 * Math.sin(age * 17 - p1 * 5 + life * 2);
      const x = baseX + (p0 - 0.42) * age * 73 + (10 + 28 * age) * age * curl;
      const w = 0.35 + baseWidth * Math.pow(Math.sin(Math.PI * u), 0.65) * (0.58 + 0.7 * u);
      left.push(`${(x - w / 2).toFixed(1)} ${y.toFixed(1)}`);
      right.push(`${(x + w / 2).toFixed(1)} ${y.toFixed(1)}`);
    }
    const d = `M ${left.join(" L ")} L ${right.reverse().join(" L ")} Z`;
    strands.push({
      id: `steam-${i + 1}`,
      d,
      opacity: (0.2 + 0.17 * p3) * clamp(intensity, 0, 1.5) * env,
      width: baseWidth,
      blur: 4 + 4 * life,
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
