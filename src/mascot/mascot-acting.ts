import { clamp, smoothstep, type Vec2 } from "./mascot-animation.ts";

type Brow = { lift: number; angle: number; arch: number };
type Eye = { open: number; lower: number; slant: number };
type Mouth = { width: number; open: number; curve: number; skew: number; round: number };

export type MascotFacePose = {
  browL: Brow;
  browR: Brow;
  eyeL: Eye;
  eyeR: Eye;
  gaze: Vec2;
  pupilScale: number;
  mouth: Mouth;
};

const brow = (lift: number, angle: number, arch = 1): Brow => ({ lift, angle, arch });
const eye = (open: number, lower = 0, slant = 0): Eye => ({ open, lower, slant });
const mouth = (width: number, open: number, curve: number, skew = 0, round = 0): Mouth =>
  ({ width, open, curve, skew, round });

const neutral: MascotFacePose = {
  browL: brow(0, 0), browR: brow(0, 0),
  eyeL: eye(0.92), eyeR: eye(0.92), gaze: { x: 0, y: 0 }, pupilScale: 1,
  mouth: mouth(0.88, 0, 0.04),
};

const expressions = {
  neutral: { label: "Neutral", onset: 0.35, pose: {} },
  warm: { label: "Greeting", onset: 0.36, pose: {
    browL: brow(2, -3), browR: brow(2, 3), eyeL: eye(0.9, 0.17), eyeR: eye(0.9, 0.17),
    mouth: mouth(1.1, 0.04, 0.64),
  } },
  happy: { label: "Happiness", onset: 0.32, pose: {
    browL: brow(6, -5, 1.14), browR: brow(6, 5, 1.14), eyeL: eye(0.98, 0.3), eyeR: eye(0.98, 0.3),
    mouth: mouth(1.22, 0.42, 0.88),
  } },
  curious: { label: "Curiosity", onset: 0.42, pose: {
    browL: brow(13, -11, 1.37), browR: brow(0, -3, 0.79), eyeL: eye(1), eyeR: eye(0.78, 0.06),
    gaze: { x: 0.78, y: -0.18 }, mouth: mouth(0.78, 0.03, 0.25, 0.37),
  } },
  thinking: { label: "Thinking", onset: 0.62, pose: {
    browL: brow(4, 1, 1.1), browR: brow(0, 5, 0.94), eyeL: eye(0.94, 0.025), eyeR: eye(0.9, 0.04, 0.06),
    gaze: { x: -0.47, y: -0.82 }, mouth: mouth(0.64, 0, -0.1, -0.21),
  } },
  confusion: { label: "Confusion", onset: 0.38, pose: {
    browL: brow(-4, 16, 0.72), browR: brow(12, 14, 1.23), eyeL: eye(0.6, 0.18, 0.3), eyeR: eye(0.94, 0.03, -0.25),
    gaze: { x: -0.37, y: 0.14 }, mouth: mouth(0.91, 0.14, -0.31, 0.7),
  } },
  investigation: { label: "Investigation", onset: 0.38, pose: {
    browL: brow(-1.5, 4, 0.95), browR: brow(-1, -4, 0.98), eyeL: eye(0.86, 0.06, 0.08), eyeR: eye(0.88, 0.05, -0.08),
    gaze: { x: 0.25, y: 0.31 }, mouth: mouth(0.8, 0, -0.03),
  } },
  realization: { label: "Realization", onset: 0.95, pose: {
    browL: brow(10, -6, 1.31), browR: brow(9, 5, 1.24), eyeL: eye(1), eyeR: eye(1), pupilScale: 0.92,
    gaze: { x: 0.08, y: -0.13 }, mouth: mouth(0.67, 0.07, 0.72, 0.58),
  } },
  surprised: { label: "Surprise", onset: 0.13, pose: {
    browL: brow(17, -5, 1.46), browR: brow(17, 5, 1.46), eyeL: eye(1), eyeR: eye(1), pupilScale: 0.73,
    mouth: mouth(0.49, 0.88, 0, 0, 1),
  } },
  discovery: { label: "Discovery", onset: 0.31, pose: {
    browL: brow(11, -7, 1.35), browR: brow(11, 7, 1.35), eyeL: eye(1, 0.09), eyeR: eye(1, 0.09),
    gaze: { x: 0.28, y: -0.34 }, mouth: mouth(1.17, 0.67, 0.94),
  } },
  concern: { label: "Concern", onset: 0.48, pose: {
    browL: brow(8, -19, 1.12), browR: brow(8, 19, 1.12), eyeL: eye(0.95, 0, -0.36), eyeR: eye(0.95, 0, 0.36),
    gaze: { x: -0.12, y: 0.12 }, mouth: mouth(0.77, 0.1, -0.5, -0.16),
  } },
  sadness: { label: "Sadness", onset: 0.58, pose: {
    browL: brow(5, -22, 1.19), browR: brow(5, 22, 1.19), eyeL: eye(0.61, 0.05, -0.46), eyeR: eye(0.61, 0.05, 0.46),
    gaze: { x: 0, y: 0.77 }, mouth: mouth(0.95, 0.04, -0.85),
  } },
  amusement: { label: "Amusement", onset: 0.35, pose: {
    browL: brow(6, -10, 1.2), browR: brow(-1, 4, 0.86), eyeL: eye(0.82, 0.33), eyeR: eye(0.69, 0.45),
    gaze: { x: 0.43, y: 0 }, mouth: mouth(1.12, 0.34, 0.78, 0.62),
  } },
  excited: { label: "Celebration", onset: 0.24, pose: {
    browL: brow(8, -5, 1.24), browR: brow(8, 5, 1.24), eyeL: eye(0.91, 0.64), eyeR: eye(0.91, 0.64),
    mouth: mouth(1.43, 0.83, 1),
  } },
  satisfaction: { label: "Satisfaction", onset: 0.55, pose: {
    browL: brow(-1, 0, 0.86), browR: brow(-1, 0, 0.86), eyeL: eye(0.69, 0.25), eyeR: eye(0.69, 0.25),
    mouth: mouth(0.93, 0, 0.68),
  } },
} as const satisfies Record<string, { label: string; onset: number; pose: Partial<MascotFacePose> }>;

export type MascotEmotion = keyof typeof expressions;
export const MASCOT_EMOTIONS = Object.keys(expressions) as MascotEmotion[];

export function isMascotEmotion(value: unknown): value is MascotEmotion {
  return typeof value === "string" && Object.hasOwn(expressions, value);
}

export function emotionLabel(emotion: MascotEmotion) {
  return expressions[emotion].label;
}

export type MascotActing = {
  emotion?: MascotEmotion;
  from?: MascotEmotion;
  /** Keep the target expression's eyes facing the audience. */
  audience?: boolean;
  /** 0 = neutral, 0.5 = subtle, 1 = normal, 1.25 = exaggerated. */
  intensity?: number;
  /** Seconds. By default the hold fills the available window after onset and before release. */
  onset?: number;
  hold?: number;
  release?: number;
};

export const MAX_ACTING_INTENSITY = 1.25;
export const DEFAULT_ACTING_RELEASE = 0.28;

function mix<T extends Record<keyof T, number>>(a: T, b: T, amount: number): T {
  const result = { ...a };
  for (const key of Object.keys(a) as Array<keyof T>) {
    result[key] = (a[key] * (1 - amount) + b[key] * amount) as T[keyof T];
  }
  return result;
}

function blend(a: MascotFacePose, b: MascotFacePose, amount: number): MascotFacePose {
  return {
    browL: mix(a.browL, b.browL, amount), browR: mix(a.browR, b.browR, amount),
    eyeL: mix(a.eyeL, b.eyeL, amount), eyeR: mix(a.eyeR, b.eyeR, amount),
    gaze: mix(a.gaze, b.gaze, amount), pupilScale: a.pupilScale * (1 - amount) + b.pupilScale * amount,
    mouth: mix(a.mouth, b.mouth, amount),
  };
}

function expression(emotion: MascotEmotion, intensity: number) {
  const pose = blend(neutral, { ...neutral, ...expressions[emotion].pose }, intensity);
  for (const lid of [pose.eyeL, pose.eyeR]) {
    lid.open = clamp(lid.open, 0, 1);
    lid.lower = clamp(lid.lower, 0, 1);
  }
  pose.mouth.open = clamp(pose.mouth.open, 0, 1);
  pose.gaze.x = clamp(pose.gaze.x, -1, 1);
  pose.gaze.y = clamp(pose.gaze.y, -1, 1);
  return pose;
}

function duration(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isFinite(value) ? Math.max(0, value) : fallback;
}

export function actingEyeOpenness(pose: Eye, blinkOpen: number) {
  return clamp(pose.open * blinkOpen, 0, 1);
}

export function actingGaze(pose: MascotFacePose, target: Vec2 = { x: 0, y: 0 }): Vec2 {
  return { x: clamp(pose.gaze.x + target.x * 0.6, -1, 1), y: clamp(pose.gaze.y + target.y * 0.6, -1, 1) };
}

export function sampleMascotActing(acting: MascotActing, seconds: number, window = Infinity, fromPose?: MascotFacePose): MascotFacePose {
  const emotion = isMascotEmotion(acting.emotion) ? acting.emotion : "neutral";
  const from = isMascotEmotion(acting.from) ? acting.from : "neutral";
  const intensity = clamp(duration(acting.intensity, 1), 0, MAX_ACTING_INTENSITY);
  const lead = duration(acting.onset, expressions[emotion].onset);
  const tail = duration(acting.release, DEFAULT_ACTING_RELEASE);
  const hold = duration(acting.hold, Math.max(0, window - lead - tail));
  const fit = Number.isFinite(window) ? clamp(window / (lead + hold + tail || 1), 0, 1) : 1;
  const onset = lead * fit;
  const release = tail * fit;
  const releaseAt = onset + hold * fit;
  const anticipation = emotion === "realization" && from === "neutral" && !fromPose ? onset * 0.28 : 0;
  const enter = onset > 0 ? smoothstep(anticipation, onset, seconds) : 1;
  const leave = release > 0 && seconds > releaseAt ? smoothstep(releaseAt, releaseAt + release, seconds) : 0;
  const target = expression(emotion, intensity);
  if (acting.audience) target.gaze = { x: 0, y: 0 };
  // A small follow-through keeps a quick reaction from stopping on the peak pose.
  const sincePeak = seconds - onset;
  const settle = (emotion === "surprised" || emotion === "discovery") && onset > 0
    ? smoothstep(0, 0.08, sincePeak) * (1 - smoothstep(0.08, 0.34, sincePeak)) : 0;
  const peak = blend(target, neutral, settle * 0.1);
  if (emotion === "investigation" && onset > 0 && !acting.audience) {
    // One short scan during the hold, with the focus returning to the authored target.
    const scan = smoothstep(0.08, 0.35, sincePeak) * (1 - smoothstep(0.35, 0.72, sincePeak)) * intensity;
    peak.gaze.x += 0.34 * scan;
    peak.gaze.y -= 0.11 * scan;
  }
  const prior = fromPose ?? expression(from, intensity);
  if (anticipation > 0) {
    const gathering = smoothstep(0, anticipation, seconds) * intensity;
    prior.eyeL.open -= 0.18 * gathering;
    prior.eyeR.open -= 0.18 * gathering;
    prior.gaze.x -= 0.24 * gathering;
    prior.gaze.y -= 0.33 * gathering;
  }
  const pose = blend(prior, peak, enter);
  if (emotion === "realization" && onset > 0) {
    pose.mouth = mix(prior.mouth, peak.mouth, smoothstep(onset * 0.57, onset, seconds));
  }
  return blend(pose, neutral, leave);
}
