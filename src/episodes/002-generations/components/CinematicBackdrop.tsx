import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type CinematicBackdropProps = {
  /** Artwork plate to fill the frame with. */
  src: string;
  sourceWidth: number;
  sourceHeight: number;
  /** Beat length in seconds; used for the camera drift and fade-out. */
  seconds: number;
  /** Normalised artwork point (0-1) that should sit at the centre of frame. */
  focusX?: number;
  focusY?: number;
  zoomFrom?: number;
  zoomTo?: number;
  /** Flat darkening applied over the plate so foreground text stays readable. */
  dim?: number;
  vignette?: number;
  fadeIn?: number;
  fadeOut?: number;
};

/**
 * Full-bleed artwork plate with a deterministic camera drift.
 * The artwork is always cover-fitted and clamped so no edge can show.
 */
export function CinematicBackdrop({
  src,
  sourceWidth,
  sourceHeight,
  seconds,
  focusX = 0.5,
  focusY = 0.5,
  zoomFrom = 1,
  zoomTo = 1.06,
  dim = 0,
  vignette = 0.45,
  fadeIn = 0.6,
  fadeOut = 0.5,
}: CinematicBackdropProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const totalFrames = Math.max(1, secondsToFrames(seconds, fps));
  const enter = fadeIn > 0
    ? progressAtFrame(frame, { duration: secondsToFrames(fadeIn, fps), easing: "outCubic" })
    : 1;
  const exit = fadeOut > 0
    ? progressAtFrame(frame, {
        delay: Math.max(0, totalFrames - secondsToFrames(fadeOut, fps)),
        duration: secondsToFrames(fadeOut, fps),
      })
    : 0;

  const zoom = mix(zoomFrom, zoomTo, progressAtFrame(frame, { duration: totalFrames }));
  const coverScale = Math.max(width / sourceWidth, height / sourceHeight);
  const drawWidth = sourceWidth * coverScale * zoom;
  const drawHeight = sourceHeight * coverScale * zoom;

  const x = Math.min(0, Math.max(width - drawWidth, width / 2 - focusX * drawWidth));
  const y = Math.min(0, Math.max(height - drawHeight, height / 2 - focusY * drawHeight));

  return (
    <g opacity={enter * (1 - exit)}>
      <defs>
        <radialGradient id={`${instance}-backdrop-vignette`} cx="50%" cy="46%" r="72%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity={vignette} />
        </radialGradient>
      </defs>

      <image
        href={src}
        x={x}
        y={y}
        width={drawWidth}
        height={drawHeight}
        preserveAspectRatio="none"
      />

      {dim > 0 && (
        <rect x={0} y={0} width={width} height={height} fill="#0D0705" opacity={dim} />
      )}

      <rect x={0} y={0} width={width} height={height} fill={`url(#${instance}-backdrop-vignette)`} />
    </g>
  );
}
