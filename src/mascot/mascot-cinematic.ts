import pack from "../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json" with { type: "json" };
import { lerp, rotateAround, seededUnit, smoothstep, type Vec2 } from "./mascot-animation.ts";

export const cinematicPack = pack;
export type CinematicPlate = keyof typeof pack.plates;
export type CinematicBackdrop = "cream" | "coffee" | "teal" | "episode";
export const cinematicRoot = "shared/mascot/characters/KWK-CH-001/v02/cinematic-v1";
export const xy = ([x, y]: number[]): Vec2 => ({ x, y });

export const greetingSides = ["L", "R"] as const;
type Side = typeof greetingSides[number];

// Cross sections along the opaque core of the canonical arm plates, ending
// at the wrist cut. Include transparent margins for texture antialiasing.
export const reachRows = {
  L: [[555, 322, 30], [575, 316, 27], [590, 305, 29], [610, 286, 27],
    [630, 272, 27], [650, 264, 27], [670, 259, 28], [686, 258, 30], [702, 263, 41]],
  R: [[554, 703, 30], [575, 710, 27], [590, 722, 29], [610, 739, 25],
    [630, 750, 24], [650, 758, 24], [670, 762, 29], [683, 763, 36], [692, 760, 46]],
};

export function greetingWeights(close: number, polish = false) {
  if (polish) return { hands: smoothstep(.36, .69, close), contact: smoothstep(.98, 1, close) };
  return { hands: smoothstep(.10, .24, close), contact: smoothstep(.975, 1, close) };
}

export function greetingArmTurn(close: number, polish = false) {
  return polish ? smoothstep(.035, .42, close) : smoothstep(.07, .24, close);
}

export function greetingWrist(side: Side, close: number, rest: Vec2, polish = false) {
  const { wristInBody } = pack.vanakkam.sides[side];
  const reach = smoothstep(polish ? .12 : .16, 1, close);
  return {
    x: lerp(rest.x, wristInBody[0], reach),
    y: lerp(rest.y, wristInBody[1], reach) - 18 * Math.sin(Math.PI * reach),
  };
}

export function greetingHandAngle(side: Side, close: number, polish = false) {
  const turn = polish ? smoothstep(.065, .82, close) : smoothstep(.12, .84, close);
  return (side === "L" ? 1 : -1) * 151 * (1 - turn);
}

export function greetingRestHandTurn(side: Side, close: number) {
  // The resting hand axis differs from the open palm by about 21 degrees.
  const alignment = (side === "L" ? 21 : -21) * smoothstep(.24, .48, close);
  return greetingArmTurn(close, true) * (greetingHandAngle(side, close, true) - greetingHandAngle(side, 0, true) + alignment);
}

// Body-local distance from the registered wrist, measured along the open palm.
export function greetingPalmTransfer(side: Side, amount: number) {
  return { axis: { x: side === "L" ? .60 : -.60, y: -.8 }, cut: lerp(161, -28, amount), feather: 5 };
}

export function reachingSection(side: Side, close: number, t: number, shoulder: Vec2, restWrist: Vec2, polish = false) {
  const sign = side === "L" ? 1 : -1;
  const wrist = greetingWrist(side, close, restWrist, polish);
  const angle = greetingHandAngle(side, close, polish);
  const tangent = rotateAround(xy(pack.vanakkam.sides[side].contactWrist.inwardAxis), { x: 0, y: 0 }, angle);
  const end = { x: wrist.x + tangent.x * 9, y: wrist.y + tangent.y * 9 };
  const p1 = { x: shoulder.x - sign * 82, y: shoulder.y + 125 };
  const p2 = { x: end.x - tangent.x * 75, y: end.y - tangent.y * 75 };
  const u = 1 - t;
  const axis = (k: keyof Vec2) => u ** 3 * shoulder[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t ** 3 * end[k];
  const slope = (k: keyof Vec2) => u * u * (p1[k] - shoulder[k]) + 2 * u * t * (p2[k] - p1[k]) + t * t * (end[k] - p2[k]);
  const dx = slope("x");
  const dy = slope("y");
  const length = Math.hypot(dx, dy) || 1;
  return { center: { x: axis("x"), y: axis("y") }, normal: { x: dy / length, y: -dx / length } };
}

export function lensGeometry(grip: Vec2, angle: number, scale: number) {
  const lens = cinematicPack.magnifier;
  const center = rotateAround({
    x: grip.x + (lens.apertureCenter[0] - lens.grip[0]) * scale,
    y: grip.y + (lens.apertureCenter[1] - lens.grip[1]) * scale,
  }, grip, angle);
  return { center, radii: lens.apertureRadii.map((r) => r * scale) };
}

export const DISCOVERY_LIGHT_PEAK = 1.78;

export function bulbEmission(seconds: number, polish = false) {
  if (polish) return smoothstep(1.09, DISCOVERY_LIGHT_PEAK, seconds) * (1 - smoothstep(2.7, 4.05, seconds));
  return smoothstep(.92, 1.95, seconds) * (1 - smoothstep(2.9, 4.05, seconds));
}

export function inspectionReach(elapsed: number, duration: number) {
  return smoothstep(.32, 1.52, elapsed) * (1 - smoothstep(duration - 1.35, duration - .3, elapsed));
}

export function inspectionAngles(side: Side, inspection: number, rest: { shoulder: number; elbow: number; wrist: number }) {
  const sign = side === "L" ? 1 : -1;
  return { shoulder: lerp(rest.shoulder, -69 * sign, inspection),
    elbow: lerp(rest.elbow, -12 * sign, inspection), wrist: rest.wrist * (1 - inspection) };
}

export function magnifierAngle(side: Side, gripAngle: number, inspection?: number) {
  const sign = side === "L" ? 1 : -1;
  return gripAngle + sign * lerp(-19, 81, inspection ?? 0);
}

export function confettiSample(index: number, progress: number, backdrop: CinematicBackdrop) {
  const side = index % 2 ? -1 : 1;
  const spread = seededUnit(41, index);
  const drift = seededUnit(61, index);
  const material = index % 4 < 2 ? "gold" : backdrop === "cream" ? "teal" : "cream";
  return {
    plate: `confetti-${material}-${1 + Math.floor(index / 4 + index % 2) % 4}` as CinematicPlate,
    x: side * (102 + spread * 92 + (1 - Math.exp(-4 * progress)) * (34 + drift * 49)
      + 12 * Math.sin(index * 2 + progress * 10)),
    y: -44 - drift * 100 - progress * (74 + spread * 58) + 345 * progress ** 2,
    angle: index * 113 + progress * (176 + drift * 190) * side,
    width: 9 + 7 * spread,
    flutter: .38 + .62 * Math.abs(Math.cos(index * 2 + progress * (12 + drift * 6))),
    opacity: smoothstep(0, .13, progress) * (1 - smoothstep(.72, 1, progress)),
  };
}
