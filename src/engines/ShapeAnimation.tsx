import type { CSSProperties } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

type ShapeAppearance = {
  id: string; at?: number; duration?: number; stroke?: string; width?: number; fill?: string;
  motion?: "draw" | "expand"; origin?: readonly [number, number]; highlightAt?: number;
};
export type AnimatedShape = ShapeAppearance & (
  | { kind: "circle"; cx: number; cy: number; r: number }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number }
  | { kind: "path"; d: string }
);
export type ShapeAnimationProps = {
  viewBox: string; shapes: readonly AnimatedShape[];
  stagger?: number; duration?: number; stroke?: string; highlight?: string; style?: CSSProperties;
};

export function ShapeAnimation({
  viewBox, shapes, stagger = 0.45, duration = 0.75, stroke = "#38251D", highlight = "#A34F35", style,
}: ShapeAnimationProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <svg viewBox={viewBox} aria-hidden="true" style={{ width: "100%", height: "100%", ...style }}>
      {shapes.map((shape, index) => {
        const { id, at = index * stagger, motion = "draw", width = 5, fill = "none", highlightAt } = shape;
        const progress = progressAtFrame(frame, {
          delay: secondsToFrames(at, fps), duration: secondsToFrames(shape.duration ?? duration, fps), easing: "inOutCubic",
        });
        if (progress <= 0) return null;
        const [x, y] = shape.origin ?? (shape.kind === "circle" ? [shape.cx, shape.cy] : [0, 0]);
        const active = highlightAt !== undefined && frame >= secondsToFrames(highlightAt, fps);
        const draw = motion === "draw" && progress < 1;
        const expanded = motion === "expand";
        const paint = {
          fill: draw ? "none" : fill, stroke: active ? highlight : shape.stroke ?? stroke,
          strokeWidth: active ? width * 1.35 : width, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
          pathLength: 1, strokeDasharray: draw ? "1 1" : undefined, strokeDashoffset: draw ? 1 - progress : undefined,
        };
        return (
          <g key={id} opacity={expanded ? progress : 1} transform={expanded
            ? `translate(${x} ${y}) scale(${mix(0.1, 1, progress)}) translate(${-x} ${-y})` : undefined}>
            {shape.kind === "circle" && <circle cx={shape.cx} cy={shape.cy} r={shape.r} {...paint} />}
            {shape.kind === "line" && <line x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} {...paint} />}
            {shape.kind === "path" && <path d={shape.d} {...paint} />}
          </g>
        );
      })}
    </svg>
  );
}
