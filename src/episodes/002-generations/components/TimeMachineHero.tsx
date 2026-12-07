import { useId } from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, mixTransform, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { AmbientEffects } from "../../../engines/AmbientEffects";

export const HERO_ART = staticFile(
  "episodes/002-generations/artwork/time-machine/gen-tm-03-hero.png"
);
export const HERO_SIZE = { width: 1536, height: 1024 } as const;

/** Centre of the baked vortex porthole inside the hero artwork, normalised. */
export const HERO_PORTHOLE = { x: 0.52, y: 0.4 } as const;

export type TimeMachineHeroProps = {
  seconds: number;
  revealDelay?: number;
  revealDuration?: number;
  cyanGlow?: boolean;
  /** Frame-space centre of the hero artwork box. */
  centerX?: number;
  centerY?: number;
  /** Hero artwork width as a fraction of the composition width. */
  widthFraction?: number;
  fadeOut?: number;
};

export function TimeMachineHero({
  seconds,
  revealDelay = 0,
  revealDuration = 1.5,
  cyanGlow = true,
  centerX,
  centerY,
  widthFraction = 0.7,
  fadeOut = 0,
}: TimeMachineHeroProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const revealProgress = progressAtFrame(frame, {
    delay: secondsToFrames(revealDelay, fps),
    duration: secondsToFrames(revealDuration, fps),
    easing: "outCubic",
  });

  const totalFrames = Math.max(1, secondsToFrames(seconds, fps));
  const exitProgress = fadeOut > 0
    ? progressAtFrame(frame, {
        delay: Math.max(0, totalFrames - secondsToFrames(fadeOut, fps)),
        duration: secondsToFrames(fadeOut, fps),
      })
    : 0;

  const camera = mixTransform(
    { x: 0, y: 0, scale: 0.97 },
    { x: 0, y: -8, scale: 1 },
    Math.min(1, revealProgress * 0.7)
  );

  // Frame-critical pulse driven by the composition frame, never wall-clock.
  const energy = 0.86 + Math.sin(frame * 0.08) * 0.14;

  const opacity = mix(0, 1, Math.min(1, revealProgress * 1.3)) * (1 - exitProgress);
  const drawWidth = width * widthFraction;
  const drawHeight = drawWidth * (HERO_SIZE.height / HERO_SIZE.width);
  const boxX = (centerX ?? width / 2) - drawWidth / 2;
  const boxY = (centerY ?? height * 0.5) - drawHeight / 2;

  const portholeX = boxX + HERO_PORTHOLE.x * drawWidth;
  const portholeY = boxY + HERO_PORTHOLE.y * drawHeight;
  const portholeRadius = drawWidth * 0.16;

  return (
    <g opacity={opacity}>
      <defs>
        <radialGradient id={`${instance}-hero-vortex`}>
          <stop offset="0%" stopColor="#7DF9FF" stopOpacity={0.5 * energy} />
          <stop offset="40%" stopColor="#00D4FF" stopOpacity={0.26 * energy} />
          <stop offset="100%" stopColor="#006699" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(${width / 2} ${height / 2}) scale(${camera.scale}) translate(${-width / 2} ${-height / 2}) translate(${camera.x} ${camera.y})`}>
        <image
          href={HERO_ART}
          x={boxX}
          y={boxY}
          width={drawWidth}
          height={drawHeight}
          preserveAspectRatio="none"
        />

        {cyanGlow && (
          <>
            <ellipse
              cx={portholeX}
              cy={portholeY}
              rx={portholeRadius * 1.5 * energy}
              ry={portholeRadius * 1.5 * energy}
              fill={`url(#${instance}-hero-vortex)`}
            />

            <AmbientEffects
              viewBox={`0 0 ${width} ${height}`}
              effects={[
                {
                  kind: "particles",
                  x: portholeX,
                  y: portholeY + portholeRadius * 0.6,
                  color: "#FFD794",
                  duration: seconds,
                  size: 46,
                  intensity: 0.26,
                  seed: 4,
                },
                {
                  kind: "particles",
                  x: portholeX,
                  y: portholeY + portholeRadius * 0.4,
                  color: "#7DF9FF",
                  duration: seconds,
                  size: 42,
                  intensity: 0.4,
                  seed: 5,
                },
              ]}
            />
          </>
        )}
      </g>
    </g>
  );
}
