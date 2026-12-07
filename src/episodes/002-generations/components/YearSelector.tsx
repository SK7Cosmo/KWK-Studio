import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type YearSelectorProps = {
  seconds: number;
  startYear?: number;
  endYear?: number;
  startDelay?: number;
  duration?: number;
  direction?: "forward" | "backward";
  centerX?: number;
  centerY?: number;
  scale?: number;
  label?: string;
};

/**
 * Brass year drum. Slides the displayed year from `startYear` to `endYear`
 * with a scrolling neighbour above and below; rotation comes from the frame.
 */
export function YearSelector({
  seconds,
  startYear = 2026,
  endYear = 1928,
  startDelay = 0,
  duration = 3,
  direction = "backward",
  centerX = 960,
  centerY = 860,
  scale = 1,
  label = "YEAR",
}: YearSelectorProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const durationFrames = secondsToFrames(duration, fps);
  const local = frame - startFrame;

  const progress = progressAtFrame(local, {
    duration: durationFrames,
    easing: "inOutCubic",
  });

  const value = mix(startYear, endYear, progress);
  const currentYear = Math.round(value);
  const directionSign = endYear >= startYear ? 1 : -1;
  const fraction = value - Math.floor(value);

  const highlight = progressAtFrame(local, {
    delay: Math.max(0, durationFrames - secondsToFrames(0.8, fps)),
    duration: secondsToFrames(0.6, fps),
  });

  // Neighbour rows drift opposite to travel, like a physical drum.
  const drumOffset = (fraction - 0.5) * 44 * directionSign;

  const plateWidth = 380;
  const plateHeight = 156;

  return (
    <g transform={`translate(${centerX} ${centerY}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${instance}-year-plate`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D19B" />
          <stop offset="45%" stopColor="#C79A5B" />
          <stop offset="100%" stopColor="#7A5228" />
        </linearGradient>
        <linearGradient id={`${instance}-year-window`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C1108" />
          <stop offset="50%" stopColor="#2E1D0F" />
          <stop offset="100%" stopColor="#180E06" />
        </linearGradient>
        <linearGradient id={`${instance}-year-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
          <stop offset="50%" stopColor="#8DFBFF" stopOpacity={0.65 * highlight} />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${instance}-year-clip`}>
          <rect x={-170} y={-54} width={340} height={108} rx={8} />
        </clipPath>
      </defs>

      <rect
        x={-plateWidth / 2 - 12}
        y={-plateHeight / 2 - 12}
        width={plateWidth + 24}
        height={plateHeight + 24}
        rx={18}
        fill={`url(#${instance}-year-plate)`}
        stroke="#4A2E19"
        strokeWidth={3}
      />

      <rect
        x={-plateWidth / 2}
        y={-plateHeight / 2}
        width={plateWidth}
        height={plateHeight}
        rx={12}
        fill="#3A2415"
        stroke="#8B6F47"
        strokeWidth={2}
      />

      <rect x={-170} y={-54} width={340} height={108} rx={8} fill={`url(#${instance}-year-window)`} />

      <g clipPath={`url(#${instance}-year-clip)`}>
        <text
          x={0}
          y={-54 + drumOffset - 26}
          textAnchor="middle"
          fontSize={30}
          fill="#8B6F47"
          fontFamily="Georgia, serif"
          opacity={0.55}
        >
          {currentYear + directionSign}
        </text>

        <text
          x={0}
          y={18}
          textAnchor="middle"
          fontSize={62}
          fill="#FFDCA8"
          fontFamily="Georgia, serif"
          fontWeight="bold"
        >
          {currentYear}
        </text>

        <text
          x={0}
          y={54 + drumOffset + 46}
          textAnchor="middle"
          fontSize={30}
          fill="#8B6F47"
          fontFamily="Georgia, serif"
          opacity={0.55}
        >
          {currentYear - directionSign}
        </text>
      </g>

      <rect
        x={-170}
        y={-54}
        width={340}
        height={108}
        rx={8}
        fill="none"
        stroke={`url(#${instance}-year-sheen)`}
        strokeWidth={4}
        opacity={highlight}
      />

      <g transform={`translate(-${plateWidth / 2 - 6} 0)`}>
        <polygon points="0,-14 0,14 -11,0" fill="#D4A574" stroke="#4A2E19" strokeWidth={1.5} />
      </g>
      <g transform={`translate(${plateWidth / 2 - 6} 0)`}>
        <polygon points="0,-14 0,14 11,0" fill="#D4A574" stroke="#4A2E19" strokeWidth={1.5} />
      </g>

      <text
        x={0}
        y={-plateHeight / 2 - 26}
        textAnchor="middle"
        fontSize={15}
        fill="#D9AA6D"
        fontFamily="Arial, sans-serif"
        letterSpacing={5}
      >
        {label}
      </text>
    </g>
  );
}
