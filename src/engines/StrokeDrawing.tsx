import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { strokeStyles, type StrokeStyle } from "../theme/animationStyles";
import { progressAtFrame, seededUnit, sequenceTiming, type Easing } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type StrokePath = {
  d: string;
  stroke?: string;
  width?: number;
  fill?: string;
};

export type StrokeArtwork = { viewBox: string; paths: readonly StrokePath[] };

export function parseStrokeSvg(source: string): StrokeArtwork {
  const { documentElement: svg } = new DOMParser().parseFromString(source, "image/svg+xml");
  const viewBox = svg.getAttribute("viewBox") ?? "";
  const dimensions = viewBox.trim().split(/[\s,]+/).map(Number);
  if (svg.localName !== "svg" || dimensions.length !== 4 || !dimensions.every(Number.isFinite) ||
    dimensions[2] <= 0 || dimensions[3] <= 0 || svg.hasAttribute("transform")) {
    throw new Error("Stroke SVG needs an untransformed svg root and a valid viewBox.");
  }
  const paths = Array.from(svg.children).map((path) => {
    const d = path.getAttribute("d") ?? "";
    if (path.localName !== "path" || path.hasAttribute("transform") ||
      d.match(/[Mm]/g)?.length !== 1) {
      throw new Error("Flatten artwork to direct, untransformed paths with one subpath each.");
    }
    const width = path.getAttribute("stroke-width");
    if (width !== null && (!Number.isFinite(Number(width)) || Number(width) <= 0)) {
      throw new Error("Use a positive, unitless stroke-width in stroke SVG artwork.");
    }
    return {
      d,
      stroke: path.getAttribute("stroke") ?? undefined,
      width: width === null ? undefined : Number(width),
      fill: path.getAttribute("fill") ?? undefined,
    };
  });
  return { viewBox, paths };
}

export type StrokeDrawingProps = {
  artwork: StrokeArtwork | string;
  duration: number;
  delay?: number;
  mode?: "sequential" | "simultaneous";
  preset?: StrokeStyle;
  stroke?: string;
  strokeWidth?: number;
  easing?: Easing;
  fillDuration?: number;
  tipColor?: string;
  variation?: boolean;
  seed?: number;
  background?: string;
  style?: CSSProperties;
};

export function StrokeDrawing({
  artwork, duration, delay = 0, mode = "sequential", preset = "ink", stroke, strokeWidth,
  easing = "linear", fillDuration, tipColor, variation = false, seed = 1, background, style,
}: StrokeDrawingProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { viewBox, paths } = typeof artwork === "string" ? parseStrokeSvg(artwork) : artwork;
  const palette = strokeStyles[preset];
  const start = secondsToFrames(delay, fps);
  const total = secondsToFrames(duration, fps);
  const pathDuration = total / Math.max(1, paths.length);
  const sequence = mode === "sequential"
    ? sequenceTiming(paths.map(() => ({ duration: pathDuration, easing })))
    : undefined;
  const fillOpacity = fillDuration === undefined ? 0 : progressAtFrame(frame, {
    delay: start + total,
    duration: secondsToFrames(fillDuration, fps),
    easing: "outCubic",
  });
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%", background, ...style }}>
      {paths.map((path, index) => {
        const progress = progressAtFrame(frame - start, sequence?.[index] ?? { duration: total, easing });
        const color = stroke ?? path.stroke ?? palette.color;
        const weight = (strokeWidth ?? path.width ?? palette.width) *
          (variation ? 1 + (seededUnit(seed, index + 1) * 2 - 1) * palette.variation : 1);
        return (
          <path key={index} d={path.d} fill={fillOpacity > 0 ? path.fill ?? "none" : "none"}
            fillOpacity={fillOpacity} stroke={progress > 0 ? color : "none"} strokeWidth={weight}
            strokeOpacity={palette.opacity} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={progress < 1 ? "1 1" : undefined} strokeDashoffset={1 - progress} />
        );
      })}
      {tipColor && paths.map((path, index) => {
        const progress = progressAtFrame(frame - start, sequence?.[index] ?? { duration: total, easing });
        return progress > 0 && progress < 1
          ? <DrawingTip key={index} d={path.d} progress={progress} color={tipColor} />
          : null;
      })}
    </svg>
  );
}

function DrawingTip({ d, color, progress }: { d: string; color: string; progress: number }) {
  const path = useRef<SVGPathElement>(null);
  const marker = useRef<SVGCircleElement>(null);
  useLayoutEffect(() => {
    if (!path.current || !marker.current) return;
    const point = path.current.getPointAtLength(path.current.getTotalLength() * progress);
    marker.current.setAttribute("cx", String(point.x));
    marker.current.setAttribute("cy", String(point.y));
  }, [d, progress]);
  return (
    <g>
      <path ref={path} d={d} fill="none" stroke="none" />
      <circle ref={marker} r={5} fill={color} />
    </g>
  );
}
