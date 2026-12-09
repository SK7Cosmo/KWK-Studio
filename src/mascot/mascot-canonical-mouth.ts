import type { MascotFacePose } from "./mascot-acting.ts";
import { clamp, lerp, smoothstep, type Vec2 } from "./mascot-animation.ts";
import reference from "./mascot-mouth-reference.json" with { type: "json" };

const landmarks = reference.mouth.landmarks;
const left = landmarks[0];
const right = landmarks[landmarks.length - 1];
const referenceWidth = right.x - left.x;
const noseWidth = reference.nose.right - reference.nose.left;
const centeredLandmark = landmarks[4];

export const canonicalMouthMeasurements = {
  width: referenceWidth,
  noseWidth,
  widthToNose: referenceWidth / noseWidth,
  upperThickness: centeredLandmark.seam - centeredLandmark.upper,
  lowerThickness: centeredLandmark.lower - centeredLandmark.seam,
  corners: [{ x: left.x, y: left.seam }, { x: right.x, y: right.seam }],
  center: { x: reference.mouth.centerX, y: reference.mouth.centerY },
  seamRise: centeredLandmark.seam - (left.seam + right.seam) / 2,
  noseClearance: centeredLandmark.upper - reference.nose.tipBottom,
  rimClearance: reference.davara.rimAtMouthCenter - centeredLandmark.lower,
};

export function canonicalMouthClearance(x: number) {
  const noseOffset = Math.abs(x - canonicalMouthMeasurements.center.x);
  return {
    nose: lerp(reference.nose.tipBottom + 5, 518, smoothstep(10, 39, noseOffset)),
    davara: reference.davara.rimAtMouthCenter - 7.5 - noseOffset * 0.044,
  };
}

// Preserve the traced landmarks with shape-preserving cubic interpolation.
function sampleContour(x: number, end: number, values: number[]) {
  const a = landmarks[end - 1].x;
  const b = landmarks[end].x;
  const t = (x - a) / (b - a);
  const slope = (i: number) => (values[i + 1] - values[i]) / (landmarks[i + 1].x - landmarks[i].x);
  const tangent = (i: number) => {
    if (i === 0) return slope(0);
    if (i === values.length - 1) return slope(i - 1);
    const before = slope(i - 1);
    const after = slope(i);
    return before * after > 0 ? 2 / (1 / before + 1 / after) : 0;
  };
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * values[end - 1] + (t3 - 2 * t2 + t) * (b - a) * tangent(end - 1)
    + (-2 * t3 + 3 * t2) * values[end] + (t3 - t2) * (b - a) * tangent(end);
}

const seamContour = landmarks.map((point) => point.seam);
const upperThicknessContour = landmarks.map((point) => point.seam - point.upper);
const lowerThicknessContour = landmarks.map((point) => point.lower - point.seam);
const columns = Array.from({ length: 129 }, (_, index) => {
  const u = index / 128;
  const x = lerp(left.x, right.x, u);
  const end = Math.max(1, landmarks.findIndex((landmark) => landmark.x >= x));
  return {
    u, seam: sampleContour(x, end, seamContour),
    upperThickness: sampleContour(x, end, upperThicknessContour),
    lowerThickness: sampleContour(x, end, lowerThicknessContour),
  };
});

function fitScale(fits: (scale: number) => boolean) {
  let fit = 0;
  let excess = 1;
  for (let i = 0; i < 20; i += 1) {
    const trial = (fit + excess) / 2;
    if (fits(trial)) fit = trial;
    else excess = trial;
  }
  return fit;
}

export function canonicalMouth(pose: MascotFacePose["mouth"], offset: Vec2 = { x: 0, y: 0 }) {
  const xCenter = canonicalMouthMeasurements.center.x + clamp(offset.x, -1, 1) * 5;
  const shiftY = clamp(offset.y, -1, 1) * 3;
  const roundness = clamp(pose.round, 0, 1);
  const curvature = clamp(pose.curve, -1, 1.15) - 0.64;
  const openness = clamp(pose.open, 0, 1);
  const asymmetry = clamp(pose.skew, -0.8, 0.85) * 7;
  const halfWidth = referenceWidth * 0.5 * clamp(1 + (pose.width - 1.1) * 0.57, 0.64, 1.23);
  const desired = columns.map(({ u, seam, upperThickness, lowerThickness }) => {
    const x = xCenter + halfWidth * (2 * u - 1);
    const arch = Math.sin(Math.PI * u);
    const cornerElevation = (-15 * curvature * (1 - 0.8 * roundness) + 1.5 * roundness) * (1 - arch);
    const middleCurve = curvature * 3.4 * arch;
    const centerline = lerp(seam, centeredLandmark.seam, 0.86 * roundness)
      + cornerElevation + middleCurve + asymmetry * (1 - 2 * u);
    const upperVolume = upperThickness * (1 - 0.15 * openness + 0.07 * roundness);
    const lowerVolume = lowerThickness * (1 - 0.17 * openness + 0.06 * roundness);
    const opening = (0.55 + Math.max(0, openness - 0.04) * (28 + 9 * roundness))
      * arch ** (1.25 + roundness * 1.4);
    const upperOpening = opening * (0.43 + roundness * 0.06);
    const lowerOpening = opening - upperOpening;
    return { x, centerline, upperVolume, lowerVolume, upperOpening, lowerOpening, bounds: canonicalMouthClearance(x) };
  });

  // All columns share one translation and one cavity factor. Local clipping
  // would flatten the curves where the open mouth reaches the anatomy limits.
  let shapeScale = 1;
  const centerlineFor = (c: (typeof desired)[number], scale: number) => {
    const midpoint = (c.bounds.nose + c.upperVolume + c.bounds.davara - c.lowerVolume) / 2;
    return lerp(midpoint, c.centerline, scale);
  };
  const shiftLimits = (openingScale: number, curveScale = shapeScale) => {
    let lower = -Infinity;
    let upper = Infinity;
    for (const c of desired) {
      const centerline = centerlineFor(c, curveScale);
      lower = Math.max(lower, c.bounds.nose - centerline + c.upperVolume + c.upperOpening * openingScale);
      upper = Math.min(upper, c.bounds.davara - centerline - c.lowerVolume - c.lowerOpening * openingScale);
    }
    return { lower, upper };
  };
  const fits = ({ lower, upper }: ReturnType<typeof shiftLimits>) => lower <= upper;
  if (!fits(shiftLimits(0))) {
    // Extremes supplied directly by a caller can ask the closed mouth to span
    // more than the anatomy allows. Soften the corner excursion independently.
    shapeScale = fitScale((scale) => fits(shiftLimits(0, scale)));
  }
  const openingScale = fits(shiftLimits(1)) ? 1 : fitScale((scale) => fits(shiftLimits(scale)));
  const limits = shiftLimits(openingScale);
  const y = clamp(shiftY, limits.lower, limits.upper);
  const sections = desired.map((c) => {
    const centerline = centerlineFor(c, shapeScale) + y;
    const upperInner = centerline - c.upperOpening * openingScale;
    const lowerInner = centerline + c.lowerOpening * openingScale;
    return { x: c.x, upperInner, lowerInner, upper: upperInner - c.upperVolume, lower: lowerInner + c.lowerVolume };
  });
  const midpoint = sections[64];
  return {
    upper: sections.map((c) => ({ x: c.x, top: c.upper, bottom: c.upperInner })),
    lower: sections.map((c) => ({ x: c.x, top: c.lowerInner, bottom: c.lower })),
    cavity: sections.map((c, i) => {
      const overlap = Math.sin(Math.PI * columns[i].u) * 0.35;
      return { x: c.x, top: c.upperInner - overlap, bottom: c.lowerInner + overlap };
    }),
    corners: [sections[0], sections[sections.length - 1]].map((c) => ({ x: c.x, y: c.upperInner })),
    openness,
    center: { x: xCenter, y: (midpoint.upper + midpoint.lower) / 2 },
    halfWidth,
  };
}
