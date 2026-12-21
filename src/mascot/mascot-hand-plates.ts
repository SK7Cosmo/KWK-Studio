import { rotateAround, type Vec2 } from "./mascot-animation.ts";
import { validArmPose, type ActiveArm, type ArmSide, type HandPoseName, type ModularSample } from "./mascot-gestures.ts";

export type HandPlate = {
  /** PNG path relative to Remotion's public directory. */
  src: string;
  width: number;
  height: number;
  /** Pixel coordinates where the cuff meets the forearm. */
  wrist: Vec2;
  /** Direction from the wrist toward the hand in plate coordinates. */
  wristAxis: Vec2;
  /** Reference-space pixels per source pixel. */
  scale: number;
  /** Width of the opaque cuff across the wrist, in source pixels. */
  cuffWidth?: number;
  contacts?: Partial<Record<"indexTip" | "thumbPad" | "palm" | "grip", Vec2>>;
};

export type ModularHandPack = {
  version: 1;
  design: "v02";
  /** Select the shared fuller arm finish with calibrated larger palms. */
  finish?: "refined";
  poses: Partial<Record<HandPoseName, Partial<Record<ArmSide, HandPlate>>>>;
};

export const HAND_PLATE_RADIUS = 160;

export function validHandPlate(plate: HandPlate) {
  const { src, width, height, wrist, wristAxis, scale, cuffWidth, contacts } = plate;
  const inPlate = (point?: Vec2) => !!point && point.x >= 0 && point.x < width && point.y >= 0 && point.y < height;
  return /^shared\/mascot\/[a-z0-9_/-]+\.png$/i.test(src) &&
    Number.isInteger(width) && Number.isInteger(height) && inPlate(wrist) &&
    Number.isFinite(scale) && scale > 0 &&
    (cuffWidth === undefined || (Number.isFinite(cuffWidth) && cuffWidth > 0 && cuffWidth <= Math.hypot(width, height))) &&
    !!wristAxis && Number.isFinite(wristAxis.x) && Number.isFinite(wristAxis.y) &&
    Math.hypot(wristAxis.x, wristAxis.y) > 0 &&
    Math.hypot(Math.max(wrist.x, width - wrist.x), Math.max(wrist.y, height - wrist.y)) * scale <= HAND_PLATE_RADIUS &&
    Object.values(contacts ?? {}).every(inPlate);
}

export function resolveHandPlates(sample: ModularSample | undefined, pack?: ModularHandPack) {
  const arms = sample?.arms;
  if (!arms || pack?.design !== "v02" || pack.version !== 1) return {};
  const left = arms.L && pack.poses?.[arms.L.pose.hand]?.L;
  const right = arms.R && pack.poses?.[arms.R.pose.hand]?.R;
  if ((arms.L && (!left || !validHandPlate(left))) || (arms.R && (!right || !validHandPlate(right)))) return {};
  return { L: left, R: right };
}

/** The configured pose angle is relative to the image's own cuff-to-hand axis. */
export function handPlateAngle(plate: HandPlate) {
  return Math.atan2(plate.wristAxis.x, -plate.wristAxis.y) * 180 / Math.PI;
}

/** Translate the paired wrists together from the authored finger or palm contacts. */
export function registerContactArms(sample: ModularSample | undefined,
  plates: ReturnType<typeof resolveHandPlates>): ModularSample["arms"] {
  const arms = sample?.arms;
  const contact = sample?.contact;
  if (!contact) return arms;
  if (!arms?.L || !arms.R || !plates.L || !plates.R) return;
  const names = contact.kind === "heart" ? ["indexTip", "thumbPad"] as const : ["palm"] as const;
  const points = (arm: ActiveArm, plate: HandPlate): Vec2[] => names.flatMap((name) => {
    const landmark = plate.contacts?.[name];
    if (!landmark) return [];
    const point = rotateAround({
      x: (landmark.x - plate.wrist.x) * plate.scale, y: (landmark.y - plate.wrist.y) * plate.scale,
    }, { x: 0, y: 0 }, arm.pose.angle - handPlateAngle(plate));
    return [{ x: point.x + arm.pose.wrist.x, y: point.y + arm.pose.wrist.y }];
  });
  const left = points(arms.L, plates.L);
  const right = points(arms.R, plates.R);
  if (left.length !== names.length || right.length !== names.length) return;
  const center = (values: Vec2[]) => ({
    x: values.reduce((sum, { x }) => sum + x, 0) / values.length,
    y: values.reduce((sum, { y }) => sum + y, 0) / values.length,
  });
  const l = center(left);
  const r = center(right);
  // A rigid translation can align both landmarks only when their spacing agrees.
  if (left.some((point, i) =>
    Math.hypot(point.x - l.x - (right[i].x - r.x), point.y - l.y - (right[i].y - r.y)) > 4)) return;
  const seam = (l.x + r.x) / 2;
  const height = (l.y + r.y) / 2;
  const move = (arm: ActiveArm, from: Vec2, x: number): ActiveArm => ({
    ...arm, pose: { ...arm.pose, wrist: { x: arm.pose.wrist.x + x - from.x, y: arm.pose.wrist.y + height - from.y } },
  });
  const L = move(arms.L, l, seam - contact.gap / 2);
  const R = move(arms.R, r, seam + contact.gap / 2);
  const coversTravel = (arm: ActiveArm, side: ArmSide) => {
    const sign = side === "L" ? 1 : -1;
    return [0, contact.maxGap].every((gap) => validArmPose({
      ...arm.pose, wrist: { ...arm.pose.wrist, x: arm.pose.wrist.x + sign * (contact.gap - gap) / 2 },
    }, side));
  };
  if (coversTravel(L, "L") && coversTravel(R, "R")) return { L, R };
}
