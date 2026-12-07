import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { tamilFonts } from "../../../theme/tamilFonts";

export type GenerationTitlesProps = {
  seconds: number;
  startDelay?: number;
  cyanEnergy?: boolean;
};

const generations = [
  { name: "Silent Generation", years: "1928 – 1945", tamil: "அமைதி தலைமுறை" },
  { name: "Baby Boomers", years: "1946 – 1964", tamil: "பேபி பூமர்கள்" },
  { name: "Generation X", years: "1965 – 1980", tamil: "தலைமுறை X" },
  { name: "Millennials", years: "1981 – 1996", tamil: "மில்லெனியல்ஸ்" },
  { name: "Generation Z", years: "1997 – 2012", tamil: "தலைமுறை Z" },
  { name: "Generation Alpha", years: "2013 – 2024", tamil: "தலைமுறை ஆல்பா" },
  { name: "Generation Beta", years: "2025 – 2039", tamil: "தலைமுறை பீட்டா" },
] as const;

const ROW_HEIGHT = 82;
const COLUMN_WIDTH = 620;

export function GenerationTitles({
  seconds,
  startDelay = 0,
  cyanEnergy = true,
}: GenerationTitlesProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const elapsed = frame - startFrame;

  const titleProgress = progressAtFrame(elapsed, {
    duration: secondsToFrames(1.4, fps),
    easing: "outCubic",
  });
  const ruleProgress = progressAtFrame(elapsed - secondsToFrames(0.8, fps), {
    duration: secondsToFrames(0.9, fps),
    easing: "inOutCubic",
  });
  const listProgress = progressAtFrame(elapsed - secondsToFrames(1.4, fps), {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });

  const listHeight = generations.length * ROW_HEIGHT;
  const listCenterY = height * 0.615;

  return (
    <g>
      <defs>
        <linearGradient id={`${instance}-title-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFEFC9" />
          <stop offset="45%" stopColor="#E2B778" />
          <stop offset="100%" stopColor="#A9702F" />
        </linearGradient>
        <radialGradient id={`${instance}-title-glow`}>
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#006699" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${instance}-list-plate`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B0605" stopOpacity="0" />
          <stop offset="12%" stopColor="#0B0605" stopOpacity="0.78" />
          <stop offset="88%" stopColor="#0B0605" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#0B0605" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${instance}-list-fade`} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#0B0605" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0B0605" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(${width / 2} ${height * 0.155})`}>
        {cyanEnergy && (
          <ellipse
            cx={0}
            cy={46}
            rx={420 * titleProgress}
            ry={92 * titleProgress}
            fill={`url(#${instance}-title-glow)`}
            opacity={0.45 * titleProgress}
          />
        )}

        <text
          x={0}
          y={0}
          textAnchor="middle"
          fontSize={76}
          fill={`url(#${instance}-title-brass)`}
          fontFamily="Georgia, serif"
          fontWeight="bold"
          letterSpacing={5}
          opacity={titleProgress}
        >
          GENERATIONS
        </text>

        <text
          x={0}
          y={74}
          textAnchor="middle"
          fontSize={42}
          fill="#EBC489"
          fontFamily={tamilFonts.serif}
          fontWeight="bold"
          lang="ta"
          opacity={titleProgress * 0.95}
        >
          தலைமுறைகள்
        </text>

        <line
          x1={-170 * ruleProgress}
          y1={110}
          x2={170 * ruleProgress}
          y2={110}
          stroke="#C79A5B"
          strokeWidth={2}
          opacity={0.85 * ruleProgress}
        />
      </g>

      <g transform={`translate(${width / 2} ${listCenterY})`} opacity={listProgress}>
        <rect
          x={-COLUMN_WIDTH / 2}
          y={-listHeight / 2 - 22}
          width={COLUMN_WIDTH}
          height={listHeight + 44}
          fill={`url(#${instance}-list-plate)`}
        />
        <ellipse
          cx={0}
          cy={0}
          rx={COLUMN_WIDTH * 0.62}
          ry={listHeight * 0.62}
          fill={`url(#${instance}-list-fade)`}
        />
        <rect
          x={-COLUMN_WIDTH / 2 + 26}
          y={-listHeight / 2 - 14}
          width={COLUMN_WIDTH - 52}
          height={listHeight + 28}
          rx={16}
          fill="none"
          stroke="#8B6F47"
          strokeWidth={1.2}
          opacity={0.5}
        />

        {generations.map((gen, i) => {
          const itemProgress = progressAtFrame(elapsed - secondsToFrames(1.4 + i * 0.34, fps), {
            duration: secondsToFrames(0.55, fps),
            easing: "outCubic",
          });

          const y = i * ROW_HEIGHT - (generations.length - 1) * (ROW_HEIGHT / 2);

          return (
            <g key={gen.name} transform={`translate(0 ${y})`} opacity={itemProgress}>
              <text
                x={0}
                y={0}
                textAnchor="middle"
                fontSize={26}
                fill="#F7EBD4"
                fontFamily="Georgia, serif"
                fontWeight="bold"
              >
                {gen.name}
              </text>
              <text
                x={0}
                y={25}
                textAnchor="middle"
                fontSize={15}
                fill="#C79A5B"
                fontFamily="Arial, sans-serif"
                letterSpacing={1.6}
              >
                {gen.years}
              </text>
              <text
                x={0}
                y={49}
                textAnchor="middle"
                fontSize={17}
                fill="#E9C893"
                fontFamily={tamilFonts.sans}
                lang="ta"
              >
                {gen.tamil}
              </text>
            </g>
          );
        })}
      </g>

      {cyanEnergy &&
        Array.from({ length: 6 }, (_, i) => {
          const life = (elapsed * 0.006 + seededUnit(31, i)) % 1;
          const px = width * (0.1 + seededUnit(32, i) * 0.8);
          const py = height * 0.82 - life * 240;
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={1.2 + seededUnit(33, i) * 1.8}
              fill="#7DF9FF"
              opacity={Math.sin(life * Math.PI) * 0.35}
            />
          );
        })}
    </g>
  );
}
