import {getDrawing, type ExpressionId, type GestureId} from "./kamala.ts";

export type Drawing =
  | {type: "expression"; asset: ExpressionId}
  | {type: "gesture"; asset: GestureId};

export type Placement = "bottom-left" | "bottom-center" | "bottom-right";
export type Viewport = {width: number; height: number};
export type Area = {x: number; y: number; width: number; height: number};
export type Staging = Drawing & {
  placement?: Placement;
  /** Source multiplier at Full HD. Reduce for a busier frame. */
  scale?: number;
  /** Normalized baseline at the top of the episode's foreground. */
  edge?: number;
};

// V5.1 approved limits. Fit down uniformly, never stretch a crop to fill a slot.
const framing = {
  expression: {scale: 2, inset: .275, baseline: 300, placement: "bottom-center"},
  gesture: {scale: 1.5, inset: .14, baseline: 343, placement: "bottom-right"},
} as const;

export function layoutKamala(stage: Staging, {width, height}: Viewport) {
  const drawing = getDrawing(stage.asset);
  if (drawing.type !== stage.type) throw new Error(`${stage.asset}: expected a ${stage.type}`);
  const preset = framing[stage.type];
  const requested = stage.scale ?? preset.scale;
  const place = stage.placement ?? preset.placement;
  const edge = Math.round((stage.edge ?? 1) * height);
  if (!(requested > 0 && requested <= preset.scale) || !Number.isFinite(requested))
    throw new Error(`${drawing.id}: scale must be positive and at most ${preset.scale}`);
  if (!(edge > 0 && edge <= height) || !Number.isFinite(width) || !Number.isFinite(height)
    || width <= 0 || height <= 0) throw new Error("Invalid character viewport or foreground edge");

  const anchors = {"bottom-left": preset.inset, "bottom-right": 1 - preset.inset, "bottom-center": .5};
  if (!Object.hasOwn(anchors, place)) throw new Error(`Invalid placement: ${place}`);
  const scale = requested * Math.min(width / 1920, height / 1080);
  const w = drawing.width * scale;
  const h = drawing.height * scale;
  // An extended arm can shift the bindi off the middle of its source sheet.
  // Keep the sheet inside the frame before measuring protected content.
  const desired = Math.round(width * anchors[place] - drawing.bindi * scale);
  const x = Math.max(0, Math.min(Math.floor(width - w), desired));
  const y = Math.round(edge - preset.baseline * scale);
  // Reserve the complete sheet width for both hands, and the hair above the eyes.
  if (w > width || y < 0) throw new Error(`${drawing.id}: drawing exceeds the frame`);
  const bounds: Area = {x, y, width: w, height: edge - y};
  return {drawing, place, scale, edge, bounds, image: {left: x, top: y, width: w, height: h}};
}

export function intersects(a: Area, b: Area) {
  return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
}
