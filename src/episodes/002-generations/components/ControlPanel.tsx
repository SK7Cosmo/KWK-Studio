import { useId } from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export const CONTROL_PANEL_ART = staticFile(
  "episodes/002-generations/artwork/time-machine/gen-tm-04-control-panel.png"
);
export const CONTROL_PANEL_SIZE = { width: 1672, height: 941 } as const;

/**
 * Screen regions measured from the baked control-panel artwork, normalised to
 * the source image. Used to drive light overlays without redrawing the panel.
 */
const SCREENS = {
  main: { x: 0.43, y: 0.06, width: 0.27, height: 0.35 },
  reticle: { x: 0.74, y: 0.12, width: 0.1, height: 0.21 },
  tubes: { x: 0.08, y: 0.28, width: 0.045, height: 0.27 },
} as const;

export type ControlPanelProps = {
  seconds: number;
  startDelay?: number;
  intensity?: number;
};

/**
 * Animated light layer that sits on top of the real control-panel close-up.
 * The previous implementation painted a flat synthetic panel over the artwork;
 * this version only adds screen energy, scanlines and glass-tube glow.
 */
export function ControlPanel({
  seconds,
  startDelay = 0,
  intensity = 1,
}: ControlPanelProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);

  const boot = progressAtFrame(frame - startFrame, {
    duration: secondsToFrames(0.9, fps),
    easing: "outCubic",
  });

  const coverScale = Math.max(width / CONTROL_PANEL_SIZE.width, height / CONTROL_PANEL_SIZE.height);
  const offsetX = (width - CONTROL_PANEL_SIZE.width * coverScale) / 2;
  const offsetY = (height - CONTROL_PANEL_SIZE.height * coverScale) / 2;

  const toFrame = (region: { x: number; y: number; width: number; height: number }) => ({
    x: offsetX + region.x * CONTROL_PANEL_SIZE.width * coverScale,
    y: offsetY + region.y * CONTROL_PANEL_SIZE.height * coverScale,
    width: region.width * CONTROL_PANEL_SIZE.width * coverScale,
    height: region.height * CONTROL_PANEL_SIZE.height * coverScale,
  });

  const main = toFrame(SCREENS.main);
  const reticle = toFrame(SCREENS.reticle);
  const tubes = toFrame(SCREENS.tubes);

  // Deterministic pulses from the composition frame.
  const pulse = 0.78 + Math.sin((frame - startFrame) * 0.12) * 0.22;
  const scanProgress = ((frame - startFrame) * 0.018) % 1;
  const scanY = main.y + scanProgress * main.height;

  const mainCenter = { x: main.x + main.width / 2, y: main.y + main.height / 2 };
  const reticleCenter = { x: reticle.x + reticle.width / 2, y: reticle.y + reticle.height / 2 };
  const tubeCenter = { x: tubes.x + tubes.width / 2, y: tubes.y + tubes.height / 2 };

  return (
    <g opacity={boot}>
      <defs>
        <radialGradient id={`${instance}-screen-glow`}>
          <stop offset="0%" stopColor="#5FF2FF" stopOpacity={0.34 * pulse * intensity} />
          <stop offset="55%" stopColor="#00C2E0" stopOpacity={0.16 * intensity} />
          <stop offset="100%" stopColor="#00C2E0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${instance}-tube-glow`}>
          <stop offset="0%" stopColor="#8DFBFF" stopOpacity={0.5 * pulse * intensity} />
          <stop offset="100%" stopColor="#00A5CC" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${instance}-main-screen-clip`}>
          <rect x={main.x} y={main.y} width={main.width} height={main.height} rx={18} />
        </clipPath>
      </defs>

      {/* Screen bloom */}
      <ellipse
        cx={mainCenter.x}
        cy={mainCenter.y}
        rx={main.width * 0.82}
        ry={main.height * 0.82}
        fill={`url(#${instance}-screen-glow)`}
      />
      <ellipse
        cx={reticleCenter.x}
        cy={reticleCenter.y}
        rx={reticle.width * 1.4}
        ry={reticle.height * 1.1}
        fill={`url(#${instance}-screen-glow)`}
        opacity={0.8}
      />

      {/* Sweeping scanline, clipped to the main display */}
      <g clipPath={`url(#${instance}-main-screen-clip)`}>
        <rect
          x={main.x}
          y={scanY}
          width={main.width}
          height={main.height * 0.16}
          fill="#7DF9FF"
          opacity={0.1 * boot}
        />
        <rect
          x={main.x}
          y={scanY + main.height * 0.16}
          width={main.width}
          height={2}
          fill="#BFFBFF"
          opacity={0.35 * boot}
        />
      </g>

      {/* Expanding reticle rings on the secondary display */}
      {[0, 1, 2].map((ring) => {
        const ringProgress = ((frame - startFrame) * 0.012 + ring / 3) % 1;
        return (
          <ellipse
            key={ring}
            cx={reticleCenter.x}
            cy={reticleCenter.y}
            rx={reticle.width * mix(0.12, 0.55, ringProgress)}
            ry={reticle.height * mix(0.12, 0.55, ringProgress)}
            fill="none"
            stroke="#8DFBFF"
            strokeWidth={1.4}
            opacity={(1 - ringProgress) * 0.5 * boot}
          />
        );
      })}

      {/* Glass induction tubes */}
      <ellipse
        cx={tubeCenter.x}
        cy={tubeCenter.y}
        rx={tubes.width * 2.4}
        ry={tubes.height * 0.9}
        fill={`url(#${instance}-tube-glow)`}
      />
    </g>
  );
}
