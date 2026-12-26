import type {AccessoryKind, MascotAccessory} from "../mascot/mascot-accessories.ts";
import {intersects, type Area, type Viewport, type layoutKamala} from "./presentation.ts";

const sizes = {
  question: 132, exclamation: 138, heart: 124, thought: 240,
  sparkles: 150, confetti: 960, bulb: 142, book: 168,
  magnifier: 154,
} satisfies Record<AccessoryKind, number>;

type Point = {x: number; y: number};
export type Artifact = {at?: number; duration?: number} & (
  | {kind: keyof typeof sizes; position?: Point; size?: number}
  | {kind: "arrow"; from: Point; to: Point}
);

type Window = {at: number; duration: number};
type Arrow = Window & {kind: "arrow"; from: Point; to: Point};
type Floating = Window & {kind: "floating"; accessory: MascotAccessory; position: Point; behind: boolean};
export type DirectedArtifact = Arrow | Floating;

export function directArtifact(mark: Artifact, layout: ReturnType<typeof layoutKamala>, format: Viewport,
  hold: Window, protectedAreas: readonly Area[], id: string): DirectedArtifact {
  const {width, height} = format;
  const at = mark.at ?? hold.at;
  const duration = mark.duration ?? hold.duration - (at - hold.at);
  if (!Number.isFinite(at) || !Number.isFinite(duration) || duration <= 0 || at < hold.at
    || at + duration > hold.at + hold.duration + 1e-9) {
    throw new Error(`${id}: artifact must fit the character hold`);
  }
  const unit = Math.min(width / 1920, height / 1080);
  function point(p: Point) {
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !(p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1)) throw new Error(`${id}: invalid scene anchor`);
    return {x: p.x * width, y: p.y * height};
  }
  const {bounds} = layout;
  function check(rect: Area, behind = false) {
    if (rect.x < 0 || rect.y < 0 || rect.x + rect.width > width || rect.y + rect.height > height)
      throw new Error(`${id}: artifact extends off screen`);
    if (!behind && intersects(rect, bounds)) throw new Error(`${id}: artifact covers Kamala`);
    if (protectedAreas.some(area => intersects(area, rect))) throw new Error(`${id}: artifact crosses protected content`);
  }

  if (mark.kind === "arrow") {
    const from = point(mark.from);
    const to = point(mark.to);
    const dx = Math.abs(to.x - from.x);
    const dy = Math.abs(to.y - from.y);
    const pad = 16 * unit;
    if (Math.hypot(dx, dy) < 2 * pad) throw new Error(`${id}: arrow needs a legible direction`);
    check({x: Math.min(from.x, to.x) - pad, y: Math.min(from.y, to.y) - pad,
      width: dx + pad * 2, height: dy + pad * 2});
    return {kind: "arrow", from, to, at, duration};
  }

  const {kind} = mark;
  if (!Object.hasOwn(sizes, kind)) throw new Error(`${id}: unsupported artifact "${kind}"`);
  const behind = kind === "confetti";
  const size = (mark.size ?? sizes[kind]) * unit;
  if (!Number.isFinite(size) || size <= 0 || size > sizes[kind] * unit)
    throw new Error(`${id}: invalid artifact size`);

  // Reserve room for the shared float, pulse and particle travel. Confetti
  // renders under the complete drawing. Other effects stay beside the head.
  const right = layout.place !== "bottom-right";
  const margin = size * .6 + 20 * unit;
  const position = mark.position ? point(mark.position) : behind
    ? {x: width / 2, y: height / 2}
    : {x: right ? bounds.x + bounds.width + margin : bounds.x - margin,
      y: Math.max(margin, bounds.y + bounds.height * .24)};
  const radius = behind ? size * .8 : margin;
  const vertical = behind ? size * .54 : margin;
  check({x: position.x - radius, y: position.y - vertical, width: radius * 2, height: vertical * 2}, behind);

  const accessory: MascotAccessory = {
    id, kind, size, anchor: {space: "scene", position}, backdrop: "cream",
    at, duration, enter: Math.min(.32, duration / 3), exit: Math.min(.35, duration / 3),
  };
  return {kind: "floating", position, behind, accessory, at, duration};
}
