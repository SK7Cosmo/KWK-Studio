import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { tamilFonts } from "../../../theme/tamilFonts";

export type TechTradCultureProps = {
  seconds: number;
  startDelay?: number;
};

type Pillar = {
  key: "technology" | "tradition" | "culture";
  tamil: string;
  english: string;
  accent: string;
  accentDeep: string;
};

const PILLARS: readonly Pillar[] = [
  {
    key: "technology",
    tamil: "தொழில்நுட்பம்",
    english: "TECHNOLOGY",
    accent: "#5FE6FF",
    accentDeep: "#0E7C93",
  },
  {
    key: "tradition",
    tamil: "பாரம்பரியம்",
    english: "TRADITION",
    accent: "#F0C88C",
    accentDeep: "#8B5E2A",
  },
  {
    key: "culture",
    tamil: "கலாச்சாரம்",
    english: "CULTURE",
    accent: "#F2A57C",
    accentDeep: "#9C4B2C",
  },
];

const PILLAR_X = [0.21, 0.5, 0.79] as const;
const RADIUS = 78;

function PillarIcon({
  kind,
  accent,
  accentDeep,
}: {
  kind: Pillar["key"];
  accent: string;
  accentDeep: string;
}) {
  if (kind === "technology") {
    return (
      <g>
        <rect x={-30} y={-44} width={60} height={88} rx={10} fill={accentDeep} opacity={0.55} />
        <rect x={-23} y={-36} width={46} height={64} rx={6} fill={accent} opacity={0.32} />
        <circle cx={0} cy={-12} r={16} fill="none" stroke={accent} strokeWidth={4} />
        <circle cx={0} cy={-12} r={5} fill={accent} />
        <rect x={-16} y={22} width={32} height={8} rx={4} fill={accent} opacity={0.8} />
      </g>
    );
  }

  if (kind === "tradition") {
    return (
      <g>
        <circle cx={0} cy={0} r={44} fill="none" stroke={accent} strokeWidth={2.5} opacity={0.6} />
        <path
          d="M0 -46 L13 -14 L46 -12 L20 8 L29 42 L0 23 L-29 42 L-20 8 L-46 -12 L-13 -14 Z"
          fill={accent}
          opacity={0.82}
        />
        <circle cx={0} cy={-2} r={11} fill={accentDeep} opacity={0.85} />
      </g>
    );
  }

  return (
    <g>
      <circle cx={-19} cy={2} r={26} fill={accentDeep} opacity={0.5} />
      <circle cx={19} cy={2} r={26} fill={accent} opacity={0.35} />
      <circle cx={0} cy={-16} r={14} fill={accent} opacity={0.9} />
      <path d="M-34 40 Q0 6 34 40 Z" fill={accent} opacity={0.55} />
      <path d="M-25 44 Q0 20 25 44 Z" fill={accentDeep} opacity={0.75} />
    </g>
  );
}

export function TechTradCulture({ seconds, startDelay = 0 }: TechTradCultureProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const elapsed = frame - startFrame;

  const pillarsProgress = PILLARS.map((_, index) =>
    progressAtFrame(elapsed - secondsToFrames(index * 0.75, fps), {
      duration: secondsToFrames(0.9, fps),
      easing: "outCubic",
    })
  );

  const rowY = height * 0.46;

  return (
    <g>
      <defs>
        <linearGradient id={`${instance}-band`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B0605" stopOpacity="0" />
          <stop offset="28%" stopColor="#0B0605" stopOpacity="0.58" />
          <stop offset="72%" stopColor="#0B0605" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#0B0605" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={0} y={rowY - 200} width={width} height={430} fill={`url(#${instance}-band)`} />

      {PILLARS.map((pillar, index) => {
        const progress = pillarsProgress[index];
        const cx = width * PILLAR_X[index];
        const pulse = 0.9 + Math.sin((elapsed + index * 14) * 0.09) * 0.1;

        return (
          <g key={pillar.key} transform={`translate(${cx} ${rowY})`} opacity={progress}>
            <circle r={RADIUS + 16} fill={pillar.accentDeep} opacity={0.16 * pulse} />
            <circle r={RADIUS} fill="none" stroke={pillar.accent} strokeWidth={2.5} opacity={0.95} />
            <circle r={RADIUS - 9} fill="none" stroke={pillar.accentDeep} strokeWidth={1.2} opacity={0.5} />

            <g transform={`scale(${mix(0.72, 1, progress)})`}>
              <PillarIcon kind={pillar.key} accent={pillar.accent} accentDeep={pillar.accentDeep} />
            </g>

            <text
              x={0}
              y={RADIUS + 62}
              textAnchor="middle"
              fontSize={30}
              fill={pillar.accent}
              fontFamily={tamilFonts.serif}
              fontWeight="bold"
              lang="ta"
            >
              {pillar.tamil}
            </text>
            <text
              x={0}
              y={RADIUS + 92}
              textAnchor="middle"
              fontSize={15}
              fill="#D8C3A3"
              fontFamily="Arial, sans-serif"
              letterSpacing={3}
            >
              {pillar.english}
            </text>
          </g>
        );
      })}

      {[0, 1].map((segment) => {
        const connectProgress = progressAtFrame(
          elapsed - secondsToFrames(1.9 + segment * 0.45, fps),
          { duration: secondsToFrames(0.9, fps), easing: "inOutCubic" }
        );
        const startX = width * PILLAR_X[segment] + RADIUS + 18;
        const endX = width * PILLAR_X[segment + 1] - RADIUS - 18;

        return (
          <line
            key={segment}
            x1={startX}
            y1={rowY}
            x2={mix(startX, endX, connectProgress)}
            y2={rowY}
            stroke="#C79A5B"
            strokeWidth={2}
            strokeDasharray="10 8"
            opacity={0.55 * connectProgress}
          />
        );
      })}
    </g>
  );
}
