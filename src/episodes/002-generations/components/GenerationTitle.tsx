import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../../theme/tamilFonts";
import { mix, progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type GenerationTitleProps = {
  name: string;
  years: string;
  tamil: string;
  startDelay?: number;
  /** Beat-local seconds after which the card fades away. Omit to hold. */
  exitAt?: number;
  exitDuration?: number;
  x?: number;
  y?: number;
  scale?: number;
  align?: "left" | "center";
  titleSize?: number;
  tone?: "dark" | "light";
  accent?: string;
  accentDeep?: string;
  yearPlate?: string;
  ink?: string;
  paper?: string;
  scrim?: string;
  scrimOpacity?: number;
  celebratory?: boolean;
  subtitle?: string;
};

/**
 * Episode-local generation title card. Unlike the S01 list of all generations,
 * this accentuates one cohort with its birth-year range and Tamil name.
 * Reveal timing is driven only by the local frame.
 */
export function GenerationTitle({
  name,
  years,
  tamil,
  startDelay = 0,
  exitAt,
  exitDuration = 0.75,
  x = 110,
  y = 250,
  scale = 1,
  align = "left",
  titleSize = 78,
  tone = "light",
  accent = "#F2D19B",
  accentDeep = "#9A6224",
  yearPlate = accentDeep,
  ink = "#332014",
  paper = "#F9EED8",
  scrim = "#140C07",
  scrimOpacity = 0.58,
  celebratory = false,
  subtitle,
}: GenerationTitleProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const elapsed = frame - secondsToFrames(startDelay, fps);

  const plateIn = progressAtFrame(elapsed, {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });
  const nameIn = progressAtFrame(elapsed - secondsToFrames(0.18, fps), {
    duration: secondsToFrames(1.05, fps),
    easing: "outCubic",
  });
  const ruleIn = progressAtFrame(elapsed - secondsToFrames(0.72, fps), {
    duration: secondsToFrames(0.75, fps),
    easing: "inOutCubic",
  });
  const yearsIn = progressAtFrame(elapsed - secondsToFrames(0.96, fps), {
    duration: secondsToFrames(0.7, fps),
    easing: "outCubic",
  });
  const tamilIn = progressAtFrame(elapsed - secondsToFrames(1.18, fps), {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });
  const subtitleIn = progressAtFrame(elapsed - secondsToFrames(1.5, fps), {
    duration: secondsToFrames(0.7, fps),
    easing: "outCubic",
  });

  const exit = exitAt === undefined
    ? 0
    : progressAtFrame(elapsed - secondsToFrames(exitAt, fps), {
        duration: secondsToFrames(exitDuration, fps),
        easing: "inOutCubic",
      });

  const centre = align === "center";
  const anchor = centre ? "middle" : "start";
  const width = Math.max(590, name.length * titleSize * 0.56 + 150);
  const blockProgress = plateIn * (1 - exit);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={blockProgress}>
      <defs>
        <linearGradient id={`${instance}-title-metal`} x1="0%" y1="0%" x2="100%" y2="96%">
          {tone === "dark" ? (
            <>
              <stop offset="0%" stopColor="#2E1A0E" />
              <stop offset="42%" stopColor="#6E3F18" />
              <stop offset="100%" stopColor="#B27834" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={paper} />
              <stop offset="38%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDeep} />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${instance}-title-scrim`} x1="0%" y1="0%" x2="100%" y2="0%">
          {centre ? (
            <>
              <stop offset="0%" stopColor={scrim} stopOpacity="0" />
              <stop offset="20%" stopColor={scrim} stopOpacity={scrimOpacity} />
              <stop offset="80%" stopColor={scrim} stopOpacity={scrimOpacity} />
              <stop offset="100%" stopColor={scrim} stopOpacity="0" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={scrim} stopOpacity={scrimOpacity} />
              <stop offset="72%" stopColor={scrim} stopOpacity={scrimOpacity * 0.76} />
              <stop offset="100%" stopColor={scrim} stopOpacity="0" />
            </>
          )}
        </linearGradient>
        <radialGradient id={`${instance}-title-glow`}>
          <stop offset="0%" stopColor={accent} stopOpacity={0.34} />
          <stop offset="60%" stopColor={accentDeep} stopOpacity={0.1} />
          <stop offset="100%" stopColor={accentDeep} stopOpacity="0" />
        </radialGradient>
        <filter id={`${instance}-title-blur`} x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id={`${instance}-title-shadow`} x="-20%" y="-30%" width="140%" height="170%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor={tone === "dark" ? "#F7E9CB" : "#1A0D06"} floodOpacity={tone === "dark" ? 0.55 : 0.6} />
        </filter>
        <clipPath id={`${instance}-title-clip`}>
          <rect
            x={centre ? -width / 2 : -26}
            y={-titleSize - 16}
            width={width * nameIn}
            height={titleSize + 44}
          />
        </clipPath>
      </defs>

      <rect
        x={centre ? -width / 2 : -60}
        y={-titleSize - 46}
        width={width}
        height={subtitle ? titleSize + 268 : titleSize + 218}
        rx={26}
        fill={`url(#${instance}-title-scrim)`}
        filter={`url(#${instance}-title-blur)`}
        opacity={0.9}
      />

      {celebratory && (
        <g opacity={plateIn * (1 - exit * 0.5)}>
          <ellipse
            cx={centre ? 0 : width * 0.34}
            cy={14}
            rx={width * 0.72}
            ry={190}
            fill={`url(#${instance}-title-glow)`}
          />
          {Array.from({ length: 22 }, (_, ray) => {
            const spread = -0.7 + (ray / 21) * 1.4;
            const length = mix(390, 610, seededUnit(71, ray));
            const angle = spread * 52;
            return (
              <line
                key={ray}
                x1={0}
                y1={14}
                x2={Math.sin((angle * Math.PI) / 180) * length}
                y2={-Math.cos((angle * Math.PI) / 180) * length * 0.42}
                stroke={ray % 2 === 0 ? accent : paper}
                strokeWidth={ray % 2 === 0 ? 4 : 2}
                strokeLinecap="round"
                opacity={0.1 * plateIn * (1 - exit)}
                transform={`translate(${centre ? 0 : width * 0.3} 0)`}
              />
            );
          })}
          {Array.from({ length: 14 }, (_, spark) => {
            const life = (elapsed * 0.006 + seededUnit(81, spark)) % 1;
            return (
              <circle
                key={spark}
                cx={(centre ? -width * 0.58 : -30) + seededUnit(82, spark) * width * 0.9}
                cy={-120 + seededUnit(83, spark) * 260 - life * 50}
                r={1.6 + seededUnit(84, spark) * 2.6}
                fill={spark % 3 === 0 ? "#FFF6DD" : accent}
                opacity={Math.sin(life * Math.PI) * 0.55 * plateIn}
              />
            );
          })}
        </g>
      )}

      <g clipPath={`url(#${instance}-title-clip)`} filter={`url(#${instance}-title-shadow)`}>
        <text
          x={centre ? 0 : 0}
          y={0}
          textAnchor={anchor}
          fontSize={titleSize}
          fill={`url(#${instance}-title-metal)`}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="bold"
          letterSpacing={1.5}
        >
          {name}
        </text>
      </g>

      <line
        x1={centre ? -width * 0.3 * ruleIn : 0}
        y1={34}
        x2={centre ? width * 0.3 * ruleIn : width * 0.48 * ruleIn}
        y2={34}
        stroke={accent}
        strokeWidth={2}
        opacity={0.88}
      />
      <g opacity={ruleIn}>
        <polygon
          points={`${centre ? -width * 0.3 : 0},34 ${centre ? -width * 0.3 + 12 : 12},27 ${centre ? -width * 0.3 + 12 : 12},41 ${centre ? -width * 0.3 : 0},34`}
          fill={accent}
        />
        <polygon
          points={`${centre ? width * 0.3 : width * 0.48},34 ${centre ? width * 0.3 - 12 : width * 0.48 - 12},27 ${centre ? width * 0.3 - 12 : width * 0.48 - 12},41 ${centre ? width * 0.3 : width * 0.48},34`}
          fill={accent}
        />
      </g>

      <g opacity={yearsIn} transform={`translate(${centre ? -170 : 0} 58)`}>
        <rect
          x={0}
          y={0}
          width={340}
          height={62}
          rx={8}
          fill={yearPlate}
          stroke={accent}
          strokeWidth={1.6}
        />
        <rect
          x={6}
          y={6}
          width={328}
          height={50}
          rx={5}
          fill="none"
          stroke={paper}
          strokeWidth={1}
          opacity={0.46}
        />
        <text
          x={170}
          y={41}
          textAnchor="middle"
          fontSize={30}
          fill={paper}
          fontFamily="Georgia, serif"
          fontWeight="bold"
          letterSpacing={3}
        >
          {years}
        </text>
      </g>

      <text
        x={centre ? 0 : 0}
        y={162}
        textAnchor={anchor}
        fontSize={34}
        fill={tone === "dark" ? ink : paper}
        fontFamily={tamilFonts.serif}
        fontWeight="bold"
        lang="ta"
        opacity={tamilIn}
      >
        {tamil}
      </text>

      {subtitle && (
        <g opacity={subtitleIn} transform={`translate(${centre ? -width / 2 + 34 : 0} 196)`}>
          <rect
            x={0}
            y={0}
            width={Math.min(width - 68, 470)}
            height={48}
            rx={24}
            fill={accentDeep}
            opacity={0.94}
          />
          <text
            x={24}
            y={32}
            fontSize={24}
            fill={paper}
            fontFamily={tamilFonts.sans}
            fontWeight="bold"
            lang="ta"
          >
            {subtitle}
          </text>
        </g>
      )}
    </g>
  );
}

export type GenerationBadgeProps = {
  name: string;
  years: string;
  accent?: string;
  accentDeep?: string;
  x?: number;
  y?: number;
  opacity?: number;
  scale?: number;
};

/** Persistent corner stamp used after the hero title leaves. */
export function GenerationBadge({
  name,
  years,
  accent = "#E7C083",
  accentDeep = "#6E4521",
  x = 72,
  y = 64,
  opacity = 1,
  scale = 1,
}: GenerationBadgeProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={0} y={0} width={424} height={78} rx={12} fill="#1A100A" opacity={0.62} />
      <rect x={0} y={0} width={424} height={78} rx={12} fill="none" stroke={accent} strokeWidth={1.2} opacity={0.6} />
      <rect x={5} y={5} width={414} height={68} rx={9} fill="none" stroke={accentDeep} strokeWidth={1} opacity={0.9} />
      <circle cx={26} cy={39} r={6} fill={accent} />
      <text x={46} y={35} fontSize={23} fill="#F8EAD2" fontFamily="Georgia, serif" fontWeight="bold" letterSpacing={1.4}>
        {name.toUpperCase()}
      </text>
      <text x={46} y={60} fontSize={17} fill={accent} fontFamily="Arial, sans-serif" letterSpacing={2.6}>
        {years}
      </text>
    </g>
  );
}
