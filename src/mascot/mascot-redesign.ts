import registry from "./mascot-registry.json" with { type: "json" };
import { actingEyeOpenness, type MascotFacePose } from "./mascot-acting.ts";
import { clamp, type MascotExpressionParams, type MascotRig, type Vec2 } from "./mascot-animation.ts";

export type MascotDesign = keyof typeof registry.designs;
export const DEFAULT_MASCOT_DESIGN = registry.defaultDesign as MascotDesign;
export const redesign = registry.designs.v02;
export const DEFAULT_MASCOT_FACE_FINISH = redesign.faceFinish as "r2";

export const redesignRig: MascotRig = { armL: redesign.arms.L, armR: redesign.arms.R };
export const redesignArmRows = {
  L: [[555, 299, 343], [587, 277, 341], [613, 253, 307], [650, 235, 285],
    [688, 232, 284], [709, 232, 316], [740, 233, 326], [767, 238, 318], [799, 236, 313]],
  R: [[554, 680, 731], [584, 684, 750], [617, 711, 774], [650, 728, 789],
    [683, 731, 791], [710, 705, 797], [748, 709, 799], [790, 724, 791]],
};

export function legacyFacePose(e: MascotExpressionParams): MascotFacePose {
  const eye = { open: e.eyeOpen, lower: e.lowerLid, slant: 0 };
  return {
    browL: { lift: e.browLiftL * 13, angle: e.browTiltL, arch: 1 + e.browLiftL * 0.18 },
    browR: { lift: e.browLiftR * 13, angle: e.browTiltR, arch: 1 + e.browLiftR * 0.18 },
    eyeL: eye, eyeR: eye, gaze: { x: e.pupilX, y: e.pupilY }, pupilScale: e.pupilScale,
    mouth: { width: e.mouthWidth, open: e.mouthOpen, curve: e.mouthCurve, skew: 0, round: e.mouthOpen * 0.35 },
  };
}

export function redesignEye(side: "L" | "R", pose: MascotFacePose, blink: number, gaze: Vec2) {
  const center = redesign.anchors[side === "L" ? "eyeL" : "eyeR"];
  const lid = side === "L" ? pose.eyeL : pose.eyeR;
  const open = actingEyeOpenness(lid, blink);
  const { x, y } = center;
  const half = 33 - (1 - open) * 3;
  const left = y + (side === "L" ? -3 : 3) + lid.slant * 10;
  const right = y + (side === "L" ? 3 : -3) - lid.slant * 10;
  const upper = y - (36 * open) + lid.lower * 3;
  const lower = y + (16 - lid.lower * 26) * blink;
  const edge = `M ${x - half} ${left} C ${x - half * 0.92} ${upper} ${x + half * 0.64} ${upper} ${x + half} ${right}`;
  const aperture = `${edge} C ${x + half * 0.56} ${lower} ${x - half * 0.68} ${lower} ${x - half} ${left} Z`;
  return {
    edge, aperture, open, center,
    iris: { x: x + (side === "L" ? 4 : -4) + gaze.x * 14, y: y - 12 + gaze.y * 10 },
    pupilRadius: clamp(pose.pupilScale, 0.55, 1.25) * 11.6,
  };
}

export function redesignMouth(pose: MascotFacePose["mouth"]) {
  const { x, y: anchorY } = redesign.anchors.mouthAnchor;
  const spread = clamp(pose.width, 0.38, 1.55) * 42;
  const round = clamp(pose.round, 0, 1);
  const y = anchorY + round * 5;
  const smile = clamp(pose.curve, -1, 1.15) * 17;
  const skew = clamp(pose.skew, -0.8, 0.85) * 13;
  const open = clamp(pose.open, 0, 1);
  const top = y + 5 + smile - open * (10 + 25 * round);
  const bottom = y + 6 + smile + open * (23 + 5 * round);
  const left = y + skew;
  const right = y - skew;
  const wing = spread * (0.56 + round * 0.76);
  const start = `M ${x - spread} ${left}`;
  const topCurve = `C ${x - wing} ${top - 7.8} ${x + wing} ${top - 7.8} ${x + spread} ${right}`;
  const seam = `C ${x + wing} ${top + 3} ${x - wing} ${top + 3} ${x - spread} ${left}`;
  const cavity = `C ${x + wing} ${bottom} ${x - wing} ${bottom} ${x - spread} ${left}`;
  const outside = `C ${x + wing} ${bottom + 12} ${x - wing} ${bottom + 12} ${x - spread} ${left}`;
  return { opening: `${start} ${topCurve} ${cavity} Z`, lip: `${start} ${topCurve} ${outside} Z`,
    upperLip: `${start} ${topCurve} ${seam} Z`,
    slit: `${start} C ${x - wing} ${top + 3} ${x + wing} ${top + 3} ${x + spread} ${right}`,
    open, spread, left, right, top, bottom, center: { x, y } };
}
