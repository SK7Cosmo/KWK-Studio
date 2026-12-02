import { useId, type CSSProperties, type ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, mixTransform, progressAtFrame, type Easing, type Transform } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type LayerMotion = { from?: Transform; to?: Transform; at?: number; duration: number; easing?: Easing };
export type IllustrationLayer = {
  id: string;
  content: ReactNode;
  plane?: "background" | "middle" | "foreground";
  origin?: readonly [number, number];
  parallax?: number;
  motion?: LayerMotion;
  reveal?: { at?: number; duration: number; fromOpacity?: number; toOpacity?: number;
    clip?: "up" | "down" | "left" | "right" };
};
export type LayeredIllustrationProps = {
  width: number; height: number;
  layers: readonly IllustrationLayer[];
  camera?: LayerMotion;
  style?: CSSProperties;
};

const planes = { background: 0, middle: 1, foreground: 2 };
const parallax = { background: 0.55, middle: 1, foreground: 1.25 };

export function LayeredIllustration({ width, height, layers, camera, style }: LayeredIllustrationProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();
  const progress = (at: number, duration: number, easing: Easing = "inOutCubic") =>
    progressAtFrame(frame, { delay: secondsToFrames(at, fps), duration: secondsToFrames(duration, fps), easing });
  const motionAt = (motion?: LayerMotion) => mixTransform(motion?.from ?? {}, motion?.to ?? {},
    motion ? progress(motion.at ?? 0, motion.duration, motion.easing) : 0);
  const cameraNow = motionAt(camera);
  const sorted = [...layers].sort((a, b) => planes[a.plane ?? "middle"] - planes[b.plane ?? "middle"]);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" style={{ width: "100%", height: "100%", ...style }}>
      {sorted.map(({ id, content, plane = "middle", origin = [width / 2, height / 2], parallax: depth, motion, reveal }, i) => {
        const { x, y, rotation, scale } = motionAt(motion);
        const amount = depth ?? parallax[plane];
        const p = reveal ? progress(reveal.at ?? 0, reveal.duration, "outCubic") : 1;
        const horizontal = reveal?.clip === "left" || reveal?.clip === "right";
        const clipId = `${instance}-layer-${i}`;
        const [ox, oy] = origin;
        return (
          <g key={id} opacity={reveal ? mix(reveal.fromOpacity ?? 0, reveal.toOpacity ?? 1, p) : 1}
            transform={`translate(${width / 2 - cameraNow.x * amount} ${height / 2 - cameraNow.y * amount})
              rotate(${-cameraNow.rotation}) scale(${cameraNow.scale}) translate(${-width / 2} ${-height / 2})`}>
            {reveal?.clip && <clipPath id={clipId}>
              <rect x={reveal.clip === "left" ? width * (1 - p) : 0} y={reveal.clip === "up" ? height * (1 - p) : 0}
                width={horizontal ? width * p : width} height={horizontal ? height : height * p} />
            </clipPath>}
            <g clipPath={reveal?.clip ? `url(#${clipId})` : undefined}>
              <g transform={`translate(${x + ox} ${y + oy}) rotate(${rotation}) scale(${scale}) translate(${-ox} ${-oy})`}>
                {content}
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
