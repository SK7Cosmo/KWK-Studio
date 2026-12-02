import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { PaperStyle } from "../theme/animationStyles";
import { mix, progressAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

const papers = {
  clean: { surface: "#FFF9EC", ink: "#38251D", edge: "#E6D7C0", ruling: "transparent" },
  parchment: { surface: "#F3DDAF", ink: "#503623", edge: "#B48656", ruling: "transparent" },
  sketchbook: { surface: "#FFFAE9", ink: "#49372D", edge: "#BD9A77", ruling: "#84716731" },
};
export type PaperAnimationProps = {
  children: ReactNode; duration: number; delay?: number; preset?: PaperStyle;
  effect?: "notebook" | "pageTurn" | "scroll"; texture?: boolean;
  colors?: Partial<(typeof papers)[PaperStyle]>; style?: CSSProperties;
};

export function PaperAnimation({
  children, duration, delay = 0, preset = "clean", effect = "notebook", texture = true, colors, style,
}: PaperAnimationProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = progressAtFrame(frame, {
    delay: secondsToFrames(delay, fps), duration: secondsToFrames(duration, fps), easing: "inOutCubic",
  });
  const { surface, ink, edge, ruling } = { ...papers[preset], ...colors };
  const turning = effect === "pageTurn";
  const scroll = effect === "scroll";
  const grain = texture
    ? `radial-gradient(ellipse at 20% 30%, transparent 45%, ${edge}55),
       radial-gradient(circle at 1px 2px, #59381d19 0.65px, transparent 1px),
       repeating-linear-gradient(0deg, ${ruling} 0 1px, transparent 1px 34px)`
    : undefined;
  return (
    <div style={{ width: "100%", height: "100%", perspective: 1800, position: "relative", ...style }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden", borderRadius: 8, color: ink,
        backgroundColor: surface, backgroundImage: grain, backgroundSize: "100% 100%, 7px 9px, 100% 100%",
        boxShadow: `inset 0 0 0 2px ${edge}, 0 12px 22px #2f211b30`,
        opacity: Math.min(1, p * 5),
        transformOrigin: "left center",
        transform: turning ? `rotateY(${mix(-86, 0, p)}deg)` : undefined,
        clipPath: turning ? undefined : scroll ? `inset(0 0 ${100 * (1 - p)}% 0)` : `inset(0 ${100 * (1 - p)}% 0 0)`,
      }}>
        {effect === "notebook" && <div style={{ position: "absolute", inset: "0 auto 0 0", width: "7%",
          background: `linear-gradient(90deg, ${edge}, transparent)`, borderRight: `1px solid ${edge}` }} />}
        {children}
        {turning && p < 1 && <div style={{ position: "absolute", inset: "0 0 0 auto", width: `${(1 - p) * 18}%`,
          background: `linear-gradient(90deg, transparent, ${edge})`, opacity: 1 - p }} />}
      </div>
      {scroll && <div style={{ position: "absolute", inset: `${p * 100}% 0 auto`, height: 17,
        transform: "translateY(-50%)", borderRadius: 12, opacity: Math.min(1, p * 5),
        background: `linear-gradient(${edge}, ${surface} 46%, ${edge})` }} />}
    </div>
  );
}
