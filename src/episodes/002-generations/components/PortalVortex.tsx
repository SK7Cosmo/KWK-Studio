import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type PortalVortexProps = {
  seconds: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  startDelay?: number;
  duration?: number;
  intensity?: number;
};

/**
 * Portal energy that fills the empty mouth of the workshop portal ring.
 * All motion is derived from the local frame.
 */
export function PortalVortex({
  seconds,
  cx = 960,
  cy = 462,
  rx = 236,
  ry = 176,
  startDelay = 0,
  duration = 2.5,
  intensity = 1,
}: PortalVortexProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const durationFrames = Math.max(1, secondsToFrames(duration, fps));
  const local = frame - startFrame;

  const progress = progressAtFrame(local, {
    duration: durationFrames,
    easing: "outCubic",
  });

  const energy = mix(0.35, intensity, progress);
  const currentRx = mix(rx * 0.2, rx, Math.min(1, progress * 1.25));
  const currentRy = mix(ry * 0.2, ry, Math.min(1, progress * 1.25));
  const spin = local * 1.6 * intensity;
  const pulse = 0.92 + Math.sin(local * 0.12) * 0.08;

  return (
    <g>
      <defs>
        <radialGradient id={`${instance}-vortex-core`}>
          <stop offset="0%" stopColor="#EAFEFF" stopOpacity={0.95 * energy} />
          <stop offset="22%" stopColor="#7DF9FF" stopOpacity={0.8 * energy} />
          <stop offset="52%" stopColor="#00B4D8" stopOpacity={0.45 * energy} />
          <stop offset="100%" stopColor="#003C5A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${instance}-vortex-halo`}>
          <stop offset="55%" stopColor="#00D4FF" stopOpacity={0.35 * energy} />
          <stop offset="100%" stopColor="#00A5CC" stopOpacity="0" />
        </radialGradient>
        <filter id={`${instance}-vortex-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <clipPath id={`${instance}-vortex-clip`}>
          <ellipse cx={cx} cy={cy} rx={currentRx} ry={currentRy} />
        </clipPath>
      </defs>

      <ellipse
        cx={cx}
        cy={cy}
        rx={currentRx * 1.55}
        ry={currentRy * 1.6}
        fill={`url(#${instance}-vortex-halo)`}
        filter={`url(#${instance}-vortex-blur)`}
        opacity={progress}
      />

      <ellipse
        cx={cx}
        cy={cy}
        rx={currentRx}
        ry={currentRy}
        fill="#04121B"
        opacity={0.75 * progress}
      />

      <g clipPath={`url(#${instance}-vortex-clip)`}>
        {/* Spiral arms */}
        {Array.from({ length: 5 }, (_, arm) => {
          const armRotation = spin * 0.5 + (arm * 360) / 5;
          return (
            <ellipse
              key={arm}
              cx={cx}
              cy={cy}
              rx={currentRx * (0.35 + arm * 0.12)}
              ry={currentRy * (0.22 + arm * 0.09)}
              fill="none"
              stroke={arm % 2 === 0 ? "#8DFBFF" : "#00B4D8"}
              strokeWidth={5 - arm * 0.6}
              strokeDasharray={`${currentRx * (0.5 + arm * 0.08)} ${currentRx * 0.42}`}
              strokeLinecap="round"
              opacity={(0.42 - arm * 0.05) * energy}
              transform={`rotate(${armRotation} ${cx} ${cy})`}
            />
          );
        })}

        {/* Stars being pulled inward */}
        {Array.from({ length: 26 }, (_, star) => {
          const life = ((local * 0.011 + seededUnit(41, star)) % 1);
          const angle = seededUnit(42, star) * Math.PI * 2 + life * 3.2;
          const radius = mix(1, 0.08, life);
          const x = cx + Math.cos(angle) * currentRx * radius;
          const y = cy + Math.sin(angle) * currentRy * radius;
          return (
            <circle
              key={star}
              cx={x}
              cy={y}
              r={(1.4 + seededUnit(43, star) * 2.6) * mix(0.4, 1, life)}
              fill="#CFFBFF"
              opacity={Math.sin(life * Math.PI) * 0.8 * energy}
            />
          );
        })}

        <ellipse
          cx={cx}
          cy={cy}
          rx={currentRx * 0.42 * pulse}
          ry={currentRy * 0.42 * pulse}
          fill={`url(#${instance}-vortex-core)`}
          opacity={0.9 * progress}
        />
      </g>

      <ellipse
        cx={cx}
        cy={cy}
        rx={currentRx}
        ry={currentRy}
        fill="none"
        stroke="#7DF9FF"
        strokeWidth={3 * progress}
        opacity={0.75 * energy}
      />

      {/* Outward shock rings */}
      {[0, 1, 2].map((ring) => {
        const ringProgress = ((local * 0.008 + ring / 3) % 1);
        return (
          <ellipse
            key={ring}
            cx={cx}
            cy={cy}
            rx={currentRx * mix(0.9, 1.6, ringProgress)}
            ry={currentRy * mix(0.9, 1.6, ringProgress)}
            fill="none"
            stroke="#8DFBFF"
            strokeWidth={1.6}
            opacity={(1 - ringProgress) * 0.35 * energy * progress}
          />
        );
      })}

      {/* Speed streaks leaving the portal */}
      {Array.from({ length: 14 }, (_, streak) => {
        const life = ((local * 0.02 + seededUnit(51, streak)) % 1);
        const angle = seededUnit(52, streak) * Math.PI * 2;
        const inner = mix(currentRx * 1.05, currentRx * 1.05 + 70, life);
        const length = mix(26, 74, life);
        return (
          <line
            key={streak}
            x1={cx + Math.cos(angle) * inner}
            y1={cy + Math.sin(angle) * inner * 0.82}
            x2={cx + Math.cos(angle) * (inner + length)}
            y2={cy + Math.sin(angle) * (inner + length) * 0.82}
            stroke="#9DF7FF"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={Math.sin(life * Math.PI) * 0.22 * energy}
          />
        );
      })}
    </g>
  );
}
