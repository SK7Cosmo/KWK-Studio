import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type AnimatedClockProps = {
  seconds: number;
  startDelay?: number;
  reverseSpeed?: number;
  centerX?: number;
  centerY?: number;
  scale?: number;
  opacity?: number;
};

/**
 * Brass pocket clock whose hands run backwards to sell the time-travel idea.
 * Rotation is derived from the local frame only.
 */
export function AnimatedClock({
  seconds,
  startDelay = 0,
  reverseSpeed = 1,
  centerX = 300,
  centerY = 300,
  scale = 1,
  opacity = 1,
}: AnimatedClockProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const elapsedFrames = frame - startFrame;

  const secondsElapsed = elapsedFrames / fps;
  const hourRotation = -((secondsElapsed * 30 * reverseSpeed) % 360);
  const minuteRotation = -((secondsElapsed * 360 * reverseSpeed) % 360);

  const glowProgress = progressAtFrame(elapsedFrames, {
    delay: secondsToFrames(0.5, fps),
    duration: secondsToFrames(1, fps),
    easing: "outCubic",
  });

  return (
    <g
      transform={`translate(${centerX} ${centerY}) scale(${scale})`}
      opacity={opacity}
      filter={`url(#${instance}-clock-shadow)`}
    >
      <defs>
        <filter id={`${instance}-clock-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000000" floodOpacity="0.65" />
        </filter>
        <radialGradient id={`${instance}-clock-face`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF8E7" />
          <stop offset="100%" stopColor="#E2CBA8" />
        </radialGradient>
        <radialGradient id={`${instance}-clock-rim`} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F0C88C" />
          <stop offset="60%" stopColor="#C08F4E" />
          <stop offset="100%" stopColor="#6B4526" />
        </radialGradient>
      </defs>

      <circle r={84} fill={`url(#${instance}-clock-rim)`} stroke="#3A2415" strokeWidth={4} />
      <circle r={74} fill={`url(#${instance}-clock-face)`} stroke="#B08A57" strokeWidth={2} />

      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * 60;
        const y = Math.sin(angle) * 60;
        const isHour = i % 3 === 0;
        return (
          <g key={i}>
            {isHour ? (
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={15}
                fill="#4A2E19"
                fontFamily="Georgia, serif"
                fontWeight="bold"
              >
                {i === 0 ? "XII" : i === 3 ? "III" : i === 6 ? "VI" : "IX"}
              </text>
            ) : (
              <line
                x1={Math.cos(angle) * 62}
                y1={Math.sin(angle) * 62}
                x2={Math.cos(angle) * 68}
                y2={Math.sin(angle) * 68}
                stroke="#8B6F47"
                strokeWidth={2}
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}

      <g transform={`rotate(${hourRotation})`}>
        <path d="M0 12 L-6 -46 L0 -58 L6 -46 Z" fill="#2C1810" />
      </g>
      <g transform={`rotate(${minuteRotation})`}>
        <path d="M0 14 L-4 -58 L0 -70 L4 -58 Z" fill="#4A2E19" />
      </g>

      <circle r={9} fill="#D4A574" stroke="#3A2415" strokeWidth={2} />

      <circle
        r={78 + glowProgress * 10}
        fill="none"
        stroke="#00D4FF"
        strokeWidth={2.5}
        opacity={0.4 * glowProgress}
      />
    </g>
  );
}
