import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame, seededUnit, type Easing } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type TransitionDirection = "left" | "right" | "up" | "down";
export type TransitionProps = {
  from: ReactNode; to: ReactNode; duration: number; delay?: number; direction?: TransitionDirection;
  effect: "crossfade" | "wipe" | "paper" | "ink" | "scale" | "slide";
  easing?: Easing; paperColor?: string; seed?: number; inkRoughness?: number;
};

function polygon(amount: number, direction: TransitionDirection, roughness = 0, seed = 1) {
  const point = (along: number, across: number) => {
    const oriented = direction === "left" || direction === "up" ? 100 - along : along;
    return direction === "left" || direction === "right"
      ? `${oriented}% ${across}%` : `${across}% ${oriented}%`;
  };
  const edge = Array.from({ length: 13 }, (_, i) => point(
    Math.max(0, Math.min(100, amount + (seededUnit(seed, i + 1) - 0.5) * roughness)), i * 100 / 12));
  return `polygon(${[point(0, 0), ...edge, point(0, 100)].join(",")})`;
}

export function Transition({
  from, to, duration, delay = 0, direction = "right", effect, easing = "inOutCubic", paperColor = "#D5AB78", seed = 1,
  inkRoughness = 34,
}: TransitionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = progressAtFrame(frame, { delay: secondsToFrames(delay, fps), duration: secondsToFrames(duration, fps), easing });
  const horizontal = direction === "left" || direction === "right";
  const sign = direction === "left" || direction === "up" ? -1 : 1;
  const translate = (value: number) => horizontal ? `translateX(${value * sign}%)` : `translateY(${value * sign}%)`;
  const sliding = effect === "slide";
  const clipped = effect === "wipe" || effect === "paper" || effect === "ink";
  const roughness = effect === "ink" ? Math.sin(Math.PI * p) * inkRoughness : 0;
  const origin = { left: "right center", right: "left center", up: "center bottom", down: "center top" }[direction];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {p < 1 && <AbsoluteFill style={{ transform: sliding ? translate(p * 100) : undefined }}>{from}</AbsoluteFill>}
      {effect === "paper" && p > 0 && p < 1 && <AbsoluteFill style={{
        background: paperColor, clipPath: polygon(Math.min(100, p * 100 + 8 * Math.sin(Math.PI * p)), direction),
      }} />}
      {p > 0 && <AbsoluteFill style={{
        opacity: effect === "crossfade" || effect === "scale" ? p : 1,
        clipPath: clipped && p < 1 ? polygon(p * 100, direction, roughness, seed) : undefined,
        transform: sliding ? translate((p - 1) * 100) : effect === "scale" ? `scale(${mix(0.82, 1, p)})` : undefined,
        transformOrigin: origin,
      }}>{to}</AbsoluteFill>}
    </AbsoluteFill>
  );
}
