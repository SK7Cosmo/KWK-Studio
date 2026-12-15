import { clamp, lerp, rotateAround, smoothstep, type Vec2 } from "./mascot-animation.ts";
import { redesign } from "./mascot-redesign.ts";
import type { MascotAccessory } from "./mascot-accessories.ts";

export const armSides = ["L", "R"] as const;
export type ArmSide = typeof armSides[number];
export const handPoseNames = [
  "thumbs-up", "thumbs-down", "heart-half", "palm", "point", "clap", "chin", "hip",
  "count-one", "count-two", "count-three", "count-four", "count-five",
] as const;
export type HandPoseName = typeof handPoseNames[number];

export type ArmPose = {
  hand: HandPoseName;
  elbow: Vec2;
  wrist: Vec2;
  /** Clockwise degrees from fingers up, in reference space. */
  angle: number;
};

type Motion = { period: number; wristX?: number; wristY?: number; angle?: number };
export type GestureDefinition = { name: string } & (
  | { arm: ArmPose; motion?: Motion }
  | { pair: { L: ArmPose; R: ArmPose }; motion?: Motion }
  | { legacy: "vanakkam" | "rest" }
);

const axis = 512.5;
const origin = { x: 0, y: 0 };
const distance = (a: Vec2, b: Vec2) => Math.hypot(a.x - b.x, a.y - b.y);

export function mirrorArmPose(pose: ArmPose): ArmPose {
  return { ...pose, elbow: { x: 2 * axis - pose.elbow.x, y: pose.elbow.y },
    wrist: { x: 2 * axis - pose.wrist.x, y: pose.wrist.y }, angle: -pose.angle };
}

const pose = (hand: HandPoseName, ex: number, ey: number, wx: number, wy: number, angle = 0): ArmPose =>
  ({ hand, elbow: { x: ex, y: ey }, wrist: { x: wx, y: wy }, angle });
const pair = (left: ArmPose) => ({ L: left, R: mirrorArmPose(left) });

export const gestureRegistry = {
  G01: { name: "Thumbs-up", arm: pose("thumbs-up", 254, 622, 182, 589, -73) },
  G02: { name: "Thumbs-down", arm: pose("thumbs-down", 249, 630, 181, 616, -86) },
  G03: { name: "Two-hand heart", pair: pair(pose("heart-half", 376, 693, 435.3, 666, 65.22)) },
  G04: { name: "Hand raise", arm: pose("palm", 240, 560, 228, 478, -8) },
  G05: { name: "Index finger pointing", arm: pose("point", 238, 617, 162, 578, -90) },
  G06: { name: "Open palm", arm: pose("palm", 240, 635, 177, 590, -58) },
  G07: { name: "Waving", arm: pose("palm", 240, 565, 221, 488, -10), motion: { period: .55, angle: 22, wristX: -7 } },
  G08: { name: "Shrug", pair: pair(pose("palm", 246, 645, 186, 596, -64)),
    motion: { period: 1.3, wristY: -12 } },
  G09: { name: "Clapping", pair: pair(pose("clap", 370, 659, 463, 643, 69)), motion: { period: .66, wristX: -33 } },
  G10: { name: "Finger counting", arm: pose("count-one", 250, 610, 218, 535) },
  G11: { name: "Hand on chin", arm: pose("chin", 328, 671, 410, 645, 38) },
  G12: { name: "Hands on hips", pair: pair(pose("hip", 234, 628, 275, 670, 125)) },
  G13: { name: "Vanakkam", legacy: "vanakkam" },
  G14: { name: "Neutral rest", legacy: "rest" },
  V01: { name: "Point upward", arm: pose("point", 238, 577, 226, 496, 2) },
  V02: { name: "Two open palms", pair: pair(pose("palm", 250, 610, 207, 536, -21)) },
} as const satisfies Record<string, GestureDefinition>;

export type ModularGestureId = keyof typeof gestureRegistry;
export type ModularGesture = {
  id: ModularGestureId;
  /** Appearance-local seconds before the gesture starts. */
  at?: number;
  duration?: number;
  /** Seconds at full extension. The remaining duration is split evenly between entry and release. */
  hold?: number;
  /** 0–1. Scales secondary motion and the approved Vanakkam bow. */
  intensity?: number;
  /** Reference-space side before the mascot's placement mirror. */
  side?: ArmSide;
  count?: 1 | 2 | 3 | 4 | 5;
};

const counts = ["count-one", "count-two", "count-three", "count-four", "count-five"] as const;
const sides = new Set<string>(armSides);
const hands = new Set<string>(handPoseNames);
export const getGestureDefinition = (id: unknown): GestureDefinition | undefined =>
  typeof id === "string" && Object.hasOwn(gestureRegistry, id) ? gestureRegistry[id as ModularGestureId] : undefined;

export function validArmPose(value: ArmPose, side: ArmSide): boolean {
  const { shoulder } = redesign.arms[side];
  const { elbow, wrist, angle, hand } = value;
  const upper = distance(shoulder, elbow);
  const lower = distance(elbow, wrist);
  return hands.has(hand) && Number.isFinite(angle) && Math.abs(angle) <= 180 &&
    [elbow, wrist].every(({ x, y }) => x >= 110 && x <= 915 && y >= 420 && y <= 760) &&
    upper >= 60 && upper <= 135 && lower >= 32 && lower <= 122 && upper + lower <= 233;
}

export function validModularGesture(cue: ModularGesture): boolean {
  const def = getGestureDefinition(cue.id);
  const { at = 0, duration = 3.4, hold = duration * .55, intensity = 1, side, count } = cue;
  return !!def && Number.isFinite(at) && at >= 0 && Number.isFinite(duration) && duration > 0 &&
    Number.isFinite(hold) && hold >= 0 && hold < duration &&
    Number.isFinite(intensity) && intensity >= 0 && intensity <= 1 &&
    (side === undefined || ("arm" in def && sides.has(side))) &&
    (count === undefined || (cue.id === "G10" && Number.isInteger(count) && count >= 1 && count <= 5));
}

export type ActiveArm = { pose: ArmPose; weight: number };
export type ModularSample = {
  arms?: Partial<Record<ArmSide, ActiveArm>>;
  contact?: { kind: "heart" | "clap"; gap: number; maxGap: number };
  vanakkamTime?: number;
  intensity?: number;
};

export function sampleModularGesture(cue: ModularGesture, seconds: number,
  accessories: readonly MascotAccessory[] = []): ModularSample {
  if (!Number.isFinite(seconds) || !validModularGesture(cue)) return {};
  const def = getGestureDefinition(cue.id)!;
  const { at = 0, duration = 3.4, hold = duration * .55, intensity = 1, side = "L", count = 1 } = cue;
  const local = seconds - at;
  if (intensity === 0 || local <= 0 || local >= duration) return {};
  const edge = (duration - hold) / 2;
  const weight = smoothstep(0, edge, Math.min(local, duration - local));
  const occupied = new Set(accessories.flatMap((accessory) =>
    accessory.anchor.space === "hand" && (accessory.opacity ?? 1) > 0 &&
      accessory.duration > 0 && accessory.at < at + duration && accessory.at + accessory.duration > at
      ? [accessory.anchor.side] : []));
  if ("legacy" in def) {
    if (def.legacy === "rest" || occupied.size) return {};
    // Remap the approved greeting clock without altering its pose or bow.
    const phase = local < edge ? lerp(.10, .34, local / edge)
      : local > edge + hold ? lerp(.78, .98, (local - edge - hold) / edge)
      : lerp(.34, .78, hold ? (local - edge) / hold : .5);
    return { vanakkamTime: phase, intensity };
  }
  if ("pair" in def ? occupied.size : occupied.has(side)) return {};
  const animate = (base: ArmPose, armSide: ArmSide): ActiveArm => {
    const motion = def.motion;
    const beat = (local - edge) / (motion?.period ?? 1);
    const travel = (1 - Math.cos(beat * 2 * Math.PI)) / 2 * intensity * weight;
    const sign = armSide === "L" ? 1 : -1;
    return { weight, pose: {
      ...base, hand: cue.id === "G10" ? counts[count - 1] : base.hand,
      wrist: { x: base.wrist.x + sign * (motion?.wristX ?? 0) * travel,
        y: base.wrist.y + (motion?.wristY ?? 0) * travel },
      angle: base.angle + sign * (motion?.angle ?? 0) * Math.sin(beat * 2 * Math.PI) * intensity * weight,
    } };
  };
  if ("pair" in def) {
    const L = animate(def.pair.L, "L");
    const R = animate(def.pair.R, "R");
    const contact = cue.id === "G03" ? { kind: "heart" as const, gap: 0, maxGap: 0 }
      : cue.id === "G09" ? { kind: "clap" as const, gap: (R.pose.wrist.x - def.pair.R.wrist.x) * 2,
        maxGap: Math.abs(def.motion?.wristX ?? 0) * 2 * intensity }
      : undefined;
    return { arms: { L, R }, contact };
  }
  return { arms: { [side]: animate(side === "L" ? def.arm : mirrorArmPose(def.arm), side) } };
}

const direction = (a: Vec2, b: Vec2) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
export function angleDelta(from: number, to: number) {
  return ((to - from + 540) % 360) - 180;
}

/** Interpolate joint angles and measured segment lengths so the arm follows an arc. */
export function interpolateArmJoint(start: Vec2, restStart: Vec2, rest: Vec2,
  posedStart: Vec2, posed: Vec2, weight: number): Vec2 {
  const from = direction(restStart, rest);
  const angle = from + angleDelta(from, direction(posedStart, posed)) * weight;
  const length = lerp(distance(restStart, rest), distance(posedStart, posed), weight);
  const offset = rotateAround({ x: length, y: 0 }, origin, angle);
  return { x: start.x + offset.x, y: start.y + offset.y };
}
