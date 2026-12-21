import { clamp, lerp, rotateAround, smoothstep, type Vec2 } from "./mascot-animation.ts";
import { angleDelta, type ActiveArm, type ArmSide } from "./mascot-gestures.ts";
import { handPlateAngle, type HandPlate } from "./mascot-hand-plates.ts";

const between = (a: Vec2, b: Vec2, t: number): Vec2 => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
const distance = (a: Vec2, b: Vec2) => Math.hypot(a.x - b.x, a.y - b.y);
const offset = (a: Vec2, axis: Vec2, amount: number): Vec2 => ({
  x: a.x + axis.x * amount, y: a.y + axis.y * amount,
});
const direction = (a: Vec2, b: Vec2): Vec2 => {
  const length = distance(a, b) || 1;
  return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
};
const normal = (axis: Vec2): Vec2 => ({ x: axis.y, y: -axis.x });

const handDirection = (angle: number): Vec2 => ({
  x: Math.sin(angle * Math.PI / 180), y: -Math.cos(angle * Math.PI / 180),
});

const heading = (axis: Vec2) => Math.atan2(axis.x, -axis.y) * 180 / Math.PI;
const turnBetween = (from: number, to: number, weight: number) => from + angleDelta(from, to) * weight;

// Cross-section centers read from the opaque canonical arm texture. The
// shoulder entry is inside the davara edge and the terminal row meets the hand.
const armProfile = {
  L: { root: { x: 326, y: 573 }, elbow: 631, rows: [[566, 324], [575, 316], [590, 304], [615, 282],
    [640, 268], [660, 260], [680, 257.5], [691, 257.5], [702, 263]], cuff: 40 },
  R: { root: { x: 699, y: 573 }, elbow: 626, rows: [[564, 701], [575, 710], [590, 722], [615, 741.5],
    [640, 754], [660, 760.5], [680, 763], [692, 760]], cuff: 44 },
};

export function modularArmSource(side: ArmSide, row: number): Vec2 {
  const { rows } = armProfile[side];
  const y = clamp(row, rows[0][0], rows.at(-1)![0]);
  const i = Math.max(1, rows.findIndex(([stop]) => stop >= y));
  const [[a, x0], [b, x1]] = [rows[i - 1], rows[i]];
  return { x: lerp(x0, x1, (y - a) / (b - a)), y: row };
}

/** Solve the gesture around the socket, then travel between poses in joint space. */
export function sampleModularArm(side: ArmSide, { pose, weight }: ActiveArm, plate: HandPlate,
  deform: (point: Vec2) => Vec2, restHandAngle: number, preserveContact = false, refined = false) {
  const profile = armProfile[side];
  const { root } = profile;
  const first = root.y;
  const last = profile.rows.at(-1)![0];
  const sourceWrist = modularArmSource(side, last);
  const restElbow = deform(modularArmSource(side, profile.elbow));
  const restWrist = deform(sourceWrist);
  const upperLength = distance(root, restElbow);
  const lowerLength = distance(restElbow, restWrist);
  const reach = distance(root, pose.wrist);
  const targetReach = preserveContact ? reach : Math.min(reach, (upperLength + lowerLength) * 1.085);
  const extension = Math.max(1, targetReach / ((upperLength + lowerLength) * .985));
  const upperTarget = upperLength * extension;
  const lowerTarget = lowerLength * extension;
  const targetAxis = direction(root, pose.wrist);
  const targetDistance = Math.max(targetReach, Math.abs(upperTarget - lowerTarget) + .1);
  const targetWrist = offset(root, targetAxis, targetDistance);
  const along = (upperTarget ** 2 - lowerTarget ** 2 + targetDistance ** 2) / (2 * targetDistance);
  const height = Math.sqrt(Math.max(0, upperTarget ** 2 - along ** 2));
  const across = normal(targetAxis);
  const pole = (pose.elbow.x - root.x) * across.x + (pose.elbow.y - root.y) * across.y;
  const targetElbow = offset(offset(root, targetAxis, along), across, Math.sign(pole || 1) * height);
  const restUpperAngle = heading(direction(root, restElbow));
  const restLowerAngle = heading(direction(restElbow, restWrist));
  const targetUpperAngle = heading(direction(root, targetElbow));
  const targetLowerAngle = heading(direction(targetElbow, targetWrist));
  const upperAngle = turnBetween(restUpperAngle, targetUpperAngle, weight);
  const restBend = angleDelta(restUpperAngle, restLowerAngle);
  const targetBend = angleDelta(targetUpperAngle, targetLowerAngle);
  const lowerAngle = upperAngle + lerp(restBend, targetBend, weight);
  const elbow = offset(root, handDirection(upperAngle), lerp(upperLength, upperTarget, weight));
  const wrist = offset(elbow, handDirection(lowerAngle), lerp(lowerLength, lowerTarget, weight));
  const targetHandAngle = preserveContact ? pose.angle
    : targetLowerAngle + clamp(angleDelta(targetLowerAngle, pose.angle), -45, 45);
  const restFlex = angleDelta(restLowerAngle, restHandAngle);
  const handAngle = lowerAngle + lerp(restFlex, angleDelta(targetLowerAngle, targetHandAngle), weight);
  const palmMix = smoothstep(.43, .57, weight);
  const cuffWidth = plate.cuffWidth ? plate.cuffWidth * plate.scale : profile.cuff;
  const curve = modularArmSection(root, elbow, wrist, handAngle, smoothstep(.15, .55, weight), refined);
  const warp = smoothstep(0, .24, weight);
  const section = (y: number) => {
    const source = modularArmSource(side, y);
    const rest = deform(source);
    const t = clamp((y - first) / (last - first), 0, 1);
    const target = curve(t);
    // Extend the leading texture behind the lip. The first opaque cross-section
    // can rotate with the upper arm while its pivot stays inside the davara.
    const center = between(rest, offset(target.center, handDirection(upperAngle), Math.min(0, y - first)), warp);
    const restAxis = direction(rest, deform({ x: source.x + 1, y }));
    const turn = angleDelta(heading(restAxis), heading(target.normal)) * warp;
    const fullness = refined ? armFullness(t) : 1;
    const width = lerp(fullness, cuffWidth / profile.cuff,
      palmMix * smoothstep(last - (refined ? 53 : 34), last, y));
    // The rest plate is cut on horizontal rows; measure across the arm so
    // diagonals don't become thicker when those rows turn toward the tangent.
    const sampleRadius = refined ? 11 : 3;
    const sourceAxis = direction(modularArmSource(side, Math.min(last - 1, y - sampleRadius)),
      modularArmSource(side, Math.min(last, y + sampleRadius)));
    return { center, across: rotateAround(restAxis, { x: 0, y: 0 }, turn),
      width: width * lerp(1, Math.max(refined ? .84 : .72, sourceAxis.y), warp * (1 - smoothstep(last - 18, last, y))) };
  };
  const cuff = section(last);
  const restAcross = direction(restWrist, deform({ x: sourceWrist.x + 1, y: last }));
  const restTurn = angleDelta(heading(restAcross), heading(cuff.across));
  // The two canonical PNGs abut on a cut raster row. Give their rotated
  // edges a small underlap while the cut is moving between pixel centers.
  const restAnchor = offset(cuff.center, { x: cuff.across.y, y: -cuff.across.x },
    2.5 * smoothstep(0, .12, weight));
  return { root, elbow, wrist, restWrist, restTurn, restAnchor, handAngle, palmMix, cuffWidth, first, last, section,
    restLengths: { upper: upperLength, lower: lowerLength } };
}

/** Round the elbow and distribute the source texture by travel along the curve. */
export function modularArmSection(start: Vec2, elbow: Vec2, wrist: Vec2, handAngle: number, cuffMix: number,
  refined = false) {
  const upper = distance(start, elbow);
  const lower = distance(elbow, wrist);
  const bend = Math.abs(angleDelta(heading(direction(start, elbow)), heading(direction(elbow, wrist))));
  const trim = Math.min(upper, lower) * (refined
    ? lerp(.32, .48, smoothstep(35, 112, bend))
    : lerp(.23, .45, smoothstep(35, 112, bend)));
  const entry = between(elbow, start, trim / (upper || 1));
  const exit = between(elbow, wrist, trim / (lower || 1));
  const forearm = direction(elbow, wrist);
  const forearmAngle = Math.atan2(forearm.x, -forearm.y) * 180 / Math.PI;
  const turn = ((handAngle - forearmAngle + 540) % 360) - 180;
  const endAxis = handDirection(forearmAngle + turn * cuffMix);
  const handle = refined ? Math.min(26, (lower - trim) * .46) : Math.min(16, (lower - trim) / 3);
  const forearmControl = offset(exit, forearm, handle);
  const cuffControl = offset(wrist, endAxis, -handle);
  const steps = 24;
  const samples = [{ center: start, length: 0 }, { center: entry, length: distance(start, entry) }];
  const append = (center: Vec2) => {
    const previous = samples[samples.length - 1];
    samples.push({ center, length: previous.length + distance(previous.center, center) });
  };
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    append(between(between(entry, elbow, t), between(elbow, exit, t), t));
  }
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const middle = between(forearmControl, cuffControl, t);
    append(between(between(between(exit, forearmControl, t), middle, t),
      between(middle, between(cuffControl, wrist, t), t), t));
  }
  const total = samples[samples.length - 1].length;
  const axes = samples.map(({ center }, i) => i === 0 ? direction(start, entry)
    : i === samples.length - 1 ? endAxis : direction(samples[i - 1].center, samples[i + 1]?.center ?? center));
  // The long straight socket segment must not borrow the bend's tangent.
  axes[1] = axes[0];
  return (t: number) => {
    if (t <= 0) return { center: start, normal: normal(axes[0]) };
    if (t >= 1) return { center: wrist, normal: normal(endAxis) };
    const length = total * t;
    const next = samples.findIndex((point) => point.length >= length);
    const a = samples[next - 1];
    const b = samples[next];
    const weight = (length - a.length) / (b.length - a.length);
    return { center: between(a.center, b.center, weight),
      normal: normal(direction({ x: 0, y: 0 }, between(axes[next - 1], axes[next], weight))) };
  };
}

/** Additional brass volume at the socket and mid-arm, tapering to the cuff. */
export function armFullness(t: number) {
  return 1 + lerp(.42, .24, smoothstep(0, .55, t)) * (1 - smoothstep(.57, 1, t));
}

const profileStops = 9;

/** Read the brass across the existing cuff just behind the wrist pivot. */
export function sampleCuffProfile(image: HTMLImageElement, plate: HandPlate) {
  if (!plate.cuffWidth) return;
  const canvas = document.createElement("canvas");
  canvas.width = plate.width;
  canvas.height = plate.height;
  const context = canvas.getContext("2d")!;
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const axis = handDirection(handPlateAngle(plate));
  const across = normal(axis);
  const width = plate.cuffWidth;
  const colors = Array.from({ length: profileStops }, (_, i) => {
    const position = offset(plate.wrist, across, width * lerp(-.36, .36, i / (profileStops - 1)));
    const rgb = [0, 0, 0];
    let count = 0;
    for (const depth of [.12, .18, .24]) {
      const { x, y } = offset(position, axis, -width * depth);
      const px = Math.floor(x);
      const py = Math.floor(y);
      if (px < 0 || py < 0 || px >= canvas.width || py >= canvas.height) continue;
      const pixel = (py * canvas.width + px) * 4;
      if (data[pixel + 3] < 220) continue;
      count += 1;
      rgb.forEach((_, channel) => { rgb[channel] += data[pixel + channel]; });
    }
    return count ? `rgb(${rgb.map((value) => Math.round(value / count)).join(",")})` : undefined;
  });
  if (colors.every((color) => color === undefined)) return;

  // A small reusable texture feathers the sampled colors along the forearm.
  canvas.width = 48;
  canvas.height = 64;
  const gradient = context.createLinearGradient(canvas.width * .18, 0, canvas.width * .82, 0);
  colors.forEach((color, i) => {
    if (color) gradient.addColorStop(i / (profileStops - 1), color);
  });
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const feather = context.createLinearGradient(0, 0, 0, canvas.height);
  feather.addColorStop(0, "transparent");
  feather.addColorStop(.28, "rgba(0,0,0,.10)");
  feather.addColorStop(.55, "rgba(0,0,0,.44)");
  feather.addColorStop(.83, "rgba(0,0,0,.90)");
  feather.addColorStop(1, "black");
  context.globalCompositeOperation = "destination-in";
  context.fillStyle = feather;
  context.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Carry the cuff's highlight into the arm without changing the hand pixels. */
export function blendCuffProfile(context: CanvasRenderingContext2D, wrist: Vec2, angle: number,
  width: number, profile: ReturnType<typeof sampleCuffProfile>, mix: number) {
  if (!profile || mix <= 0) return;
  const axis = handDirection(angle);
  const across = normal(axis);
  const span = width * 1.55;
  const depth = width * 2.2;
  context.save();
  context.globalCompositeOperation = "source-atop";
  context.globalAlpha = mix * .94;
  context.transform(across.x, across.y, axis.x, axis.y, wrist.x, wrist.y);
  context.drawImage(profile, -span / 2, -depth, span, depth);
  context.restore();
}
