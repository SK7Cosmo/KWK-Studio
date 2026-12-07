import type { ReactNode } from "react";
import { Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../../components/Stage";
import { resolveTheme } from "../../../theme/theme";
import { progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export const GENERATIONS_NARRATION = staticFile("episodes/002-generations/narration.mp3");

export type SceneCanvasProps = {
  /** Isolated previews mount their own trimmed narration; the full cut mutes scenes. */
  withAudio?: boolean;
  audioStartFrame?: number;
  audioEndFrame?: number;
  children: ReactNode;
};

/**
 * Full-bleed SVG stage shared by the S02-S04 generation scenes.
 *
 * The theme's safe area is removed so illustrated environments can sit edge to
 * edge. Isolated scene previews mount their slice of the master narration here;
 * the assembled episode mounts the narration once and passes withAudio={false}.
 */
export function SceneCanvas({
  withAudio = true,
  audioStartFrame = 0,
  audioEndFrame,
  children,
}: SceneCanvasProps) {
  const theme = resolveTheme("cinematic", { safeArea: { horizontal: 0, vertical: 0 } });

  return (
    <Stage theme={theme}>
      {withAudio && (
        <Audio
          src={GENERATIONS_NARRATION}
          trimBefore={audioStartFrame}
          trimAfter={audioEndFrame}
        />
      )}
      <svg
        viewBox="0 0 1920 1080"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: "block" }}
      >
        {children}
      </svg>
    </Stage>
  );
}

export type SceneBeatProps = {
  seconds: number;
  fadeIn?: number;
  fadeOut?: number;
  children: ReactNode;
};

/**
 * Beat-level cross-fade. Sequences overlap by a few frames, so each beat fades
 * its overlays in and out inside its own window.
 */
export function SceneBeat({ seconds, fadeIn = 0.5, fadeOut = 0.5, children }: SceneBeatProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = Math.max(1, secondsToFrames(seconds, fps));

  const enter = fadeIn > 0
    ? progressAtFrame(frame, { duration: secondsToFrames(fadeIn, fps), easing: "outCubic" })
    : 1;
  const exit = fadeOut > 0
    ? progressAtFrame(frame, {
        delay: Math.max(0, total - secondsToFrames(fadeOut, fps)),
        duration: secondsToFrames(fadeOut, fps),
      })
    : 0;

  return <g opacity={enter * (1 - exit)}>{children}</g>;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export type CameraOptions = {
  seconds: number;
  focusX?: number;
  focusY?: number;
  zoomFrom?: number;
  zoomTo?: number;
  easing?: "linear" | "outCubic" | "inOutCubic";
};

/**
 * Cover-fit camera for a 1920 x 1080 illustrated world. The focus point is
 * moved toward the centre of frame and the result is clamped so no edge shows.
 */
export function cameraTransform(
  frame: number,
  fps: number,
  { seconds, focusX = 0.5, focusY = 0.5, zoomFrom = 1, zoomTo = 1.06, easing = "inOutCubic" }: CameraOptions,
) {
  const total = Math.max(1, secondsToFrames(seconds, fps));
  const progress = progressAtFrame(frame, { duration: total, easing });
  const zoom = zoomFrom + (zoomTo - zoomFrom) * progress;
  const tx = clamp(960 - focusX * 1920 * zoom, 1920 - 1920 * zoom, 0);
  const ty = clamp(540 - focusY * 1080 * zoom, 1080 - 1080 * zoom, 0);
  return {
    transform: `translate(${tx} ${ty}) scale(${zoom})`,
    zoom,
    tx,
    ty,
  };
}
