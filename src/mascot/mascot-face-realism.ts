import { actingEyeOpenness, type MascotFacePose } from "./mascot-acting.ts";
import { clamp, lerp, type Vec2 } from "./mascot-animation.ts";

export const FACE_REALISM_EMOTIONS = ["neutral", "warm", "surprised", "discovery", "sadness"] as const;
export const FACE_REALISM_BEAT_SECONDS = 2.8;
export const MOUTH_CLEARANCE = { nose: 527.5, davara: 563.5 } as const;
export const FACE_TEXTURE_BOUNDS = { x: 387, y: 424, width: 250, height: 144 };
const samples = Array.from({ length: 97 }, (_, i) => i / 96);

export type Surface = { x: number; top: number; bottom: number }[];

export function surfacePath(surface: Surface) {
  const upper = surface.map(({ x, top }) => `${x.toFixed(2)},${top.toFixed(2)}`).join(" ");
  const lower = [...surface].reverse().map(({ x, bottom }) => `${x.toFixed(2)},${bottom.toFixed(2)}`).join(" ");
  return `M${upper} L${lower} Z`;
}

export function realisticMouth(pose: MascotFacePose["mouth"], offset: Vec2 = { x: 0, y: 0 }) {
  const x = 510 + clamp(offset.x, -1, 1) * 5;
  const halfWidth = clamp(pose.width, 0.38, 1.55) * 42;
  const roundness = clamp(pose.round, 0, 1);
  const curve = clamp(pose.curve, -1, 1.15);
  const skew = clamp(pose.skew, -0.8, 0.85) * 8;
  const openness = clamp(pose.open, 0, 1);
  const centerY = 543 + clamp(offset.y, -1, 1) * 3;
  const columns = samples.map((t, i) => {
    const arch = i === 0 || i === samples.length - 1 ? 0 : Math.sin(Math.PI * t);
    const profile = arch ** (1.03 - roundness * 0.42);
    const seam = centerY - (3.5 + curve * 16) * (1 - arch) + skew * (1 - 2 * t);
    const opening = (0.7 + openness * (23.5 + roundness * 9)) * profile;
    const upperInner = seam - opening * (0.44 + roundness * 0.11);
    const lowerInner = upperInner + opening;
    return {
      x: x + halfWidth * (2 * t - 1),
      upper: upperInner - (7.4 + roundness * 0.5) * profile,
      upperInner, lowerInner,
      lower: lowerInner + (8.6 + openness * 0.8) * profile,
    };
  });
  const top = Math.min(...columns.map((column) => column.upper));
  const bottom = Math.max(...columns.map((column) => column.lower));
  const height = bottom - top;
  const available = MOUTH_CLEARANCE.davara - MOUTH_CLEARANCE.nose;
  // Slide the entire pose into the anatomical window first. Only the tallest
  // open poses need a vertical fit, with their horizontal spread intact.
  const fittedHeight = Math.min(available, height);
  const fittedTop = clamp(top + (height - fittedHeight) / 2, MOUTH_CLEARANCE.nose, MOUTH_CLEARANCE.davara - fittedHeight);
  const fit = (y: number) => fittedTop + (y - top) * fittedHeight / height;
  return {
    upper: columns.map((c) => ({ x: c.x, top: fit(c.upper), bottom: fit(c.upperInner) })),
    lower: columns.map((c) => ({ x: c.x, top: fit(c.lowerInner), bottom: fit(c.lower) })),
    cavity: columns.map((c, i) => {
      const overlap = Math.sin(Math.PI * samples[i]) * 0.42;
      return { x: c.x, top: fit(c.upperInner) - overlap, bottom: fit(c.lowerInner) + overlap };
    }),
    corners: [columns[0], columns[columns.length - 1]].map((c) => ({ x: c.x, y: fit(c.upperInner) })),
    openness, center: { x, y: fittedTop + fittedHeight * 0.5 }, halfWidth,
  };
}

export function realisticEye(side: "L" | "R", pose: MascotFacePose, blink: number, gaze: Vec2) {
  const left = side === "L";
  const lid = left ? pose.eyeL : pose.eyeR;
  const x = left ? 444 : 578;
  const y = 477;
  const open = actingEyeOpenness(lid, blink);
  const halfWidth = lerp(29, 34, open);
  const aperture: Surface = samples.map((t, i) => {
    const arch = i === 0 || i === samples.length - 1 ? 0 : Math.sin(Math.PI * t);
    const tilt = (1 - 2 * t) * ((left ? -3.25 : 3.25) + lid.slant * 9);
    const baseline = y + tilt + (1 - blink) * 4;
    return {
      x: x + (2 * t - 1) * halfWidth,
      top: baseline - 32 * open * arch ** 0.63 + lid.lower * 7 * arch * blink,
      bottom: baseline + (12.8 - lid.lower * 13) * arch ** 0.7 * blink,
    };
  });
  const lids = aperture.map((c, i) => {
    const arch = Math.sin(Math.PI * samples[i]) ** 0.5;
    return { x: c.x, top: c.top - 10 * arch, bottom: c.top + 2.2 * arch };
  });
  const lower = aperture.map((c, i) => {
    const arch = Math.sin(Math.PI * samples[i]) ** 0.5;
    return { x: c.x, top: c.bottom - 1.75 * arch, bottom: c.bottom + 7.5 * arch };
  });
  return {
    aperture, lids, lower, open,
    iris: { x: x + (left ? 6.5 : -8.4) + gaze.x * 13, y: y - 10.4 + gaze.y * 9 },
    pupilRadius: clamp(pose.pupilScale, 0.55, 1.25) * 11.7,
  };
}
