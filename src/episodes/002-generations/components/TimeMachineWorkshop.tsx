import { useId } from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, mixTransform, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { AmbientEffects } from "../../../engines/AmbientEffects";

export const WORKSHOP_ART = staticFile(
  "episodes/002-generations/artwork/time-machine/gen-tm-02-workshop.png"
);
export const WORKSHOP_SIZE = { width: 1672, height: 941 } as const;

/** Centre of the empty portal in the workshop plate, normalised to the artwork. */
export const WORKSHOP_PORTAL = { x: 0.5, y: 0.43 } as const;

export type TimeMachineWorkshopProps = {
  seconds: number;
  revealDelay?: number;
  revealDuration?: number;
  cameraMovement?: boolean;
  cyanIntensity?: number;
  fadeOut?: number;
};

export function TimeMachineWorkshop({
  seconds,
  revealDelay = 0,
  revealDuration = 1.2,
  cameraMovement = true,
  cyanIntensity = 0.7,
  fadeOut = 0,
}: TimeMachineWorkshopProps) {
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

  const cameraProgress = cameraMovement ? Math.min(1, revealProgress * 0.6) : 0;
  const camera = mixTransform(
    { x: 0, y: 0, scale: 1 },
    { x: -18, y: -10, scale: 1.05 },
    cameraProgress
  );

  const opacity = mix(0, 1, Math.min(1, revealProgress * 1.2)) * (1 - exitProgress);
  const brightness = mix(0.55, 1, revealProgress);

  const coverScale = Math.max(width / WORKSHOP_SIZE.width, height / WORKSHOP_SIZE.height);
  const portalX = width / 2 + (WORKSHOP_PORTAL.x - 0.5) * WORKSHOP_SIZE.width * coverScale;
  const portalY = height / 2 + (WORKSHOP_PORTAL.y - 0.5) * WORKSHOP_SIZE.height * coverScale;

  return (
    <g opacity={opacity}>
      <defs>
        <radialGradient id={`${instance}-portal-glow`}>
          <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.55 * cyanIntensity} />
          <stop offset="45%" stopColor="#00A5CC" stopOpacity={0.28 * cyanIntensity} />
          <stop offset="100%" stopColor="#006699" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(${width / 2} ${height / 2}) scale(${camera.scale}) translate(${-width / 2} ${-height / 2}) translate(${camera.x} ${camera.y})`}>
        <image
          href={WORKSHOP_ART}
          x={(width - WORKSHOP_SIZE.width * coverScale) / 2}
          y={(height - WORKSHOP_SIZE.height * coverScale) / 2}
          width={WORKSHOP_SIZE.width * coverScale}
          height={WORKSHOP_SIZE.height * coverScale}
          preserveAspectRatio="none"
          style={{ filter: `brightness(${brightness})` }}
        />

        <ellipse
          cx={portalX}
          cy={portalY}
          rx={330 * revealProgress}
          ry={230 * revealProgress}
          fill={`url(#${instance}-portal-glow)`}
          opacity={0.85 * revealProgress}
        />

        <AmbientEffects
          viewBox={`0 0 ${width} ${height}`}
          effects={[
            {
              kind: "particles",
              x: width * 0.3,
              y: height * 0.62,
              color: "#FFD794",
              duration: seconds,
              size: 60,
              intensity: 0.35,
              seed: 1,
            },
            {
              kind: "particles",
              x: width * 0.5,
              y: height * 0.48,
              color: "#00D4FF",
              duration: seconds,
              size: 50,
              intensity: 0.45 * cyanIntensity,
              seed: 2,
            },
            {
              kind: "glow",
              x: portalX,
              y: portalY,
              color: "#00D4FF",
              duration: seconds,
              size: 210,
              intensity: 0.32 * cyanIntensity,
              seed: 3,
            },
          ]}
        />
      </g>
    </g>
  );
}
