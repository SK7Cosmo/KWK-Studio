import { useId } from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { tamilFonts } from "../../../theme/tamilFonts";

export const PILLAYAR_REFERENCE_ART = staticFile(
  "episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg"
);

export type Episode01CallbackProps = {
  seconds: number;
  startDelay?: number;
  duration?: number;
  centerX?: number;
  centerY?: number;
  scale?: number;
};

/**
 * Episode 01 callback card. Uses the approved Pillayar Suzhi reference artwork
 * (a real raster asset) instead of pointing an <image> at a .tsx module.
 */
export function Episode01Callback({
  seconds,
  startDelay = 0,
  duration = 4,
  centerX = 1418,
  centerY = 392,
  scale = 1,
}: Episode01CallbackProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const durationFrames = secondsToFrames(duration, fps);
  const exitFrames = secondsToFrames(0.7, fps);

  const appear = progressAtFrame(frame - startFrame, {
    duration: secondsToFrames(0.7, fps),
    easing: "outCubic",
  });
  const fadeOut = progressAtFrame(frame - startFrame, {
    delay: Math.max(0, durationFrames - exitFrames),
    duration: exitFrames,
  });

  // Hold the card visible for the cue, then clear it before the next beat.
  const opacity = appear * (1 - fadeOut);
  const lift = mix(26, 0, appear);
  const cardScale = mix(0.9, 1, appear);

  const cardWidth = 420;
  const cardHeight = cardWidth * (444 / 820);

  return (
    <g
      transform={`translate(${centerX} ${centerY + lift}) rotate(-1.5) scale(${cardScale * scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`${instance}-frame-plate`} cx="30%" cy="20%" r="90%">
          <stop offset="0%" stopColor="#E3C08A" />
          <stop offset="55%" stopColor="#B98B4E" />
          <stop offset="100%" stopColor="#6B4526" />
        </radialGradient>
        <filter id={`${instance}-card-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#000000" floodOpacity="0.55" />
        </filter>
        <linearGradient id={`${instance}-caption-scrim`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B0605" stopOpacity="0" />
          <stop offset="100%" stopColor="#0B0605" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <g filter={`url(#${instance}-card-shadow)`}>
        <rect
          x={-cardWidth / 2 - 14}
          y={-cardHeight / 2 - 14}
          width={cardWidth + 28}
          height={cardHeight + 28}
          rx={12}
          fill={`url(#${instance}-frame-plate)`}
          stroke="#5A3A20"
          strokeWidth={3}
        />

        <image
          href={PILLAYAR_REFERENCE_ART}
          x={-cardWidth / 2}
          y={-cardHeight / 2}
          width={cardWidth}
          height={cardHeight}
          preserveAspectRatio="xMidYMid slice"
        />
      </g>

      <rect
        x={-cardWidth / 2 - 14}
        y={cardHeight / 2 - 34}
        width={cardWidth + 28}
        height={48}
        fill={`url(#${instance}-caption-scrim)`}
      />

      <g transform={`translate(0 ${cardHeight / 2 + 22})`}>
        <rect x={-96} y={0} width={192} height={34} rx={17} fill="#0B0605" opacity={0.62} />
        <text
          x={0}
          y={23}
          textAnchor="middle"
          fontSize={22}
          fill="#FFD9A0"
          fontFamily="Georgia, serif"
          fontStyle="italic"
        >
          Pillayar Suzhi
        </text>
      </g>

      <g transform={`translate(0 ${cardHeight / 2 + 74})`}>
        <rect
          x={-168}
          y={-24}
          width={336}
          height={48}
          rx={24}
          fill="#0B0605"
          opacity={0.78}
          stroke="#8B6F47"
          strokeWidth={1.5}
        />
        <text
          x={0}
          y={9}
          textAnchor="middle"
          fontSize={19}
          fill="#E8C08A"
          fontFamily={tamilFonts.sans}
          lang="ta"
        >
          பிள்ளையார் சுழி · Episode 01
        </text>
      </g>
    </g>
  );
}
