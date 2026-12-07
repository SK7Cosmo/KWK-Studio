import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { CONTROL_PANEL_SIZE } from "./ControlPanel";

export type MechanicalGearsProps = {
  seconds: number;
  startDelay?: number;
  activationDelay?: number;
  /** Revolutions multiplier. */
  speed?: number;
  intensity?: number;
};

type GearSpec = {
  /** Normalised centre on the control-panel artwork (measured from the plate). */
  x: number;
  y: number;
  /** Radius in source-image pixels. */
  radius: number;
  teeth: number;
  direction: 1 | -1;
  rate: number;
};

/**
 * Rotation layer aligned to the gear train baked into the control-panel plate.
 * Centres and radii were measured from the artwork itself, so the rings sit on
 * the real gears instead of floating over the panel.
 */
const GEARS: readonly GearSpec[] = [
  { x: 0.607, y: 0.792, radius: 62, teeth: 20, direction: 1, rate: 1 },
  { x: 0.395, y: 0.776, radius: 50, teeth: 16, direction: -1, rate: 1.45 },
  { x: 0.745, y: 0.776, radius: 40, teeth: 14, direction: -1, rate: 1.9 },
];

export function MechanicalGears({
  seconds,
  startDelay = 0,
  activationDelay = 0.4,
  speed = 1,
  intensity = 1,
}: MechanicalGearsProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const local = frame - startFrame;

  const activation = progressAtFrame(local - secondsToFrames(activationDelay, fps), {
    duration: secondsToFrames(0.9, fps),
    easing: "outCubic",
  });

  const coverScale = Math.max(width / CONTROL_PANEL_SIZE.width, height / CONTROL_PANEL_SIZE.height);
  const offsetX = (width - CONTROL_PANEL_SIZE.width * coverScale) / 2;
  const offsetY = (height - CONTROL_PANEL_SIZE.height * coverScale) / 2;

  return (
    <g opacity={mix(0.25, 0.72, activation) * intensity}>
      <defs>
        <linearGradient id={`${instance}-gear-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE6B8" />
          <stop offset="55%" stopColor="#E0B478" />
          <stop offset="100%" stopColor="#B07B3C" />
        </linearGradient>
      </defs>

      {GEARS.map((gear, index) => {
        const cx = offsetX + gear.x * CONTROL_PANEL_SIZE.width * coverScale;
        const cy = offsetY + gear.y * CONTROL_PANEL_SIZE.height * coverScale;
        const radius = gear.radius * coverScale;
        const rotation = ((local / fps) * 26 * speed * gear.rate * gear.direction) % 360;

        return (
          <g key={index} transform={`translate(${cx} ${cy}) rotate(${rotation})`}>
            {Array.from({ length: gear.teeth }, (_, tooth) => {
              const angle = (tooth * 360) / gear.teeth;
              return (
                <line
                  key={tooth}
                  x1={radius * 0.86}
                  y1={0}
                  x2={radius * 1.1}
                  y2={0}
                  stroke={`url(#${instance}-gear-brass)`}
                  strokeWidth={Math.max(2, radius * 0.09)}
                  strokeLinecap="round"
                  transform={`rotate(${angle})`}
                />
              );
            })}
            <circle r={radius * 0.9} fill="none" stroke="#F0CE96" strokeWidth={Math.max(1.6, radius * 0.035)} opacity={0.8} />
            <circle r={radius * 0.55} fill="none" stroke="#B07B3C" strokeWidth={Math.max(1.2, radius * 0.03)} opacity={0.55} />

            {Array.from({ length: 5 }, (_, spoke) => {
              const angle = (spoke * 72 * Math.PI) / 180;
              return (
                <line
                  key={spoke}
                  x1={0}
                  y1={0}
                  x2={Math.cos(angle) * radius * 0.5}
                  y2={Math.sin(angle) * radius * 0.5}
                  stroke="#F5D7A4"
                  strokeWidth={Math.max(2, radius * 0.06)}
                  opacity={0.45}
                />
              );
            })}
            <circle r={radius * 0.15} fill="#2C1810" stroke="#E8C38A" strokeWidth={Math.max(1.5, radius * 0.04)} />
          </g>
        );
      })}

      {/* Activation sparks above the gear housing */}
      {Array.from({ length: 7 }, (_, spark) => {
        const life = (local * 0.014 + seededUnit(21, spark)) % 1;
        const x = offsetX + 0.56 * width + (seededUnit(22, spark) - 0.5) * width * 0.14;
        const y = offsetY + 0.79 * height + (seededUnit(23, spark) - 0.5) * height * 0.08 - life * 60;
        return (
          <circle
            key={spark}
            cx={x}
            cy={y}
            r={1.4 + seededUnit(24, spark) * 2.2}
            fill="#9DF7FF"
            opacity={Math.sin(life * Math.PI) * 0.5 * activation}
          />
        );
      })}
    </g>
  );
}
