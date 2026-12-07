import { useId, type ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../../theme/tamilFonts";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { useDigitalTheme } from "./DigitalScene";

export const displayFont = "Inter, Arial, sans-serif";
const hardware = {
  phone: { w: 252, h: 400, edge: 20, radius: 35, base: 21, top: 29 },
  feature: { w: 252, h: 150, edge: 26, radius: 34, base: 230, top: 54 },
  crt: { w: 420, h: 240, edge: 43, radius: 25, base: 70, top: 45 },
  television: { w: 420, h: 240, edge: 22, radius: 11, base: 27, top: 22 },
  laptop: { w: 420, h: 240, edge: 15, radius: 14, base: 15, top: 20 },
  tablet: { w: 420, h: 240, edge: 19, radius: 23, base: 19, top: 19 },
};

export function Device({ kind, x = 150, y = 252, scale = 1.3, rise = 18, children }: {
  kind: keyof typeof hardware;
  x?: number;
  y?: number;
  scale?: number;
  rise?: number;
  children: ReactNode;
}) {
  const id = useId();
  const theme = useDigitalTheme();
  const reveal = useReveal(0.48);
  const { w, h, edge, radius, base, top } = hardware[kind];
  const bodyW = w + edge * 2;
  const bodyH = top + h + base;
  const period = kind === "crt" || kind === "feature";
  return (
    <g transform={`translate(${x} ${y + rise * (1 - reveal)}) scale(${scale})`}
      fontFamily={displayFont} fill={theme.foreground}>
      <defs>
        <linearGradient id={`${id}-case`} x1="0%" y1="0%" x2="94%" y2="100%">
          <stop stopColor={period ? "#d6c8af" : "#4e535a"} />
          <stop offset="45%" stopColor={period ? "#969083" : "#252a33"} />
          <stop offset="100%" stopColor={period ? "#4b4943" : "#12151d"} />
        </linearGradient>
        <clipPath id={`${id}-screen`}><rect width={w} height={h} rx={period ? 12 : 9} /></clipPath>
        <filter id={`${id}-shadow`} x="-30%" y="-32%" width="160%" height="180%">
          <feDropShadow dx={0} dy={16} stdDeviation={14} floodColor="#101115" floodOpacity={0.64} />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        {kind === "crt" && <path d="M191 352h122l12 36h-146Zm-102 33h325l39 25H57Z" fill="#858276" stroke="#b9b09e" strokeWidth={3} />}
        {kind === "television" && <path d="m96 283-34 24h55l14-24m203 0 14 24h55l-34-24" fill="#23262d" />}
        <rect width={bodyW} height={bodyH} rx={radius} fill={`url(#${id}-case)`}
          stroke={period ? "#cbc0a9" : "#737f89"} strokeWidth={2.5} />
        <rect x={edge - 5} y={top - 5} width={w + 10} height={h + 10} rx={15} fill="#080e14" />
        <g transform={`translate(${edge} ${top})`} clipPath={`url(#${id}-screen)`}>
          <rect width={w} height={h} fill={theme.surface} />
          {children}
        </g>
        {kind === "crt" && <>
          <circle cx={bodyW - 56} cy={top + h + 32} r={5} fill={theme.accent} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${111 + i * 13} 390v8`} stroke="#454840" strokeWidth={6} />
          ))}
        </>}
        {kind === "phone" && <rect x={bodyW / 2 - 21} y={12} width={42} height={5} rx={2.5} fill="#10151c" />}
        {kind === "laptop" && <path d={`M0 ${bodyH - 5}h${bodyW}l45 31H-45Z`} fill="#777c86" stroke="#a1a7b0" strokeWidth={2} />}
        {kind === "feature" && <>
          <rect x={115} y={23} width={74} height={9} rx={4} fill="#403e43" />
          <circle cx={152} cy={242} r={24} fill="#363a39" stroke="#bbb9a2" strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`translate(${43 + (i % 3) * 75} ${278 + Math.floor(i / 3) * 34})`}>
              <rect width={68} height={29} rx={9} fill="#4b4b48" />
              <text x={34} y={20} textAnchor="middle" fontSize={16}>{["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"][i]}</text>
            </g>
          ))}
        </>}
      </g>
    </g>
  );
}

export function useReveal(seconds = 0.45, delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return progressAtFrame(frame, {
    delay: secondsToFrames(delay, fps), duration: secondsToFrames(seconds, fps), easing: "outCubic",
  });
}

export function TapRing({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  const progress = useReveal(0.72, delay);
  const { accent } = useDigitalTheme();
  return <g fill="none" stroke={accent} opacity={Math.sin(Math.PI * progress)}>
    <circle cx={x} cy={y} r={mix(12, 39, progress)} strokeWidth={3} />
    <circle cx={x} cy={y} r={mix(6, 22, progress)} strokeWidth={2} />
  </g>;
}

export function ScreenTitle({ children, x = 24, y = 47, size = 27 }: {
  children: ReactNode; x?: number; y?: number; size?: number;
}) {
  const theme = useDigitalTheme();
  return <text x={x} y={y} fontSize={size} fontWeight={700} fill={theme.foreground}>{children}</text>;
}

export function VideoTiles({ x = 24, y = 70, width = 372, height = 135, labels, active = 0 }: {
  x?: number; y?: number; width?: number; height?: number; labels: string[]; active?: number;
}) {
  const theme = useDigitalTheme();
  const widthPerTile = (width - (labels.length - 1) * 9) / labels.length;
  return (
    <g transform={`translate(${x} ${y})`}>
      {labels.map((label, i) => (
        <g key={label} transform={`translate(${i * (widthPerTile + 9)} 0)`}>
          <rect width={widthPerTile} height={height} rx={8} fill={theme.background}
            stroke={theme.accent} strokeOpacity={active === i ? 0.9 : 0.3} strokeWidth={2} />
          <path d={`M4 ${height * 0.68} ${widthPerTile * 0.33} ${height * 0.22} ${widthPerTile * 0.53} ${height * 0.45} ${widthPerTile * 0.78} ${height * 0.14} ${widthPerTile - 4} ${height * 0.68}Z`}
            fill={theme.accent} opacity={active === i ? 0.6 : 0.32} />
          <text x={widthPerTile / 2} y={height - 11} textAnchor="middle" fontSize={14} fill={theme.foreground}>{label}</text>
        </g>
      ))}
    </g>
  );
}

export function TamilLine({ children, x = 154, y, size = 47 }: {
  children: string; x?: number; y: number; size?: number;
}) {
  const theme = useDigitalTheme();
  return (
    <text lang="ta" x={x} y={y + size} fill={theme.foreground} fontFamily={tamilFonts.sans} fontWeight={700}
      fontSize={size} style={{ textShadow: "0 3px 12px #0009" }}>
      {children.split("\n").map((line, i) => <tspan key={line} x={x} dy={i === 0 ? 0 : size * 1.42}>{line}</tspan>)}
    </text>
  );
}

export function Caption({ children, x = 154, y = 785 }: {
  children: ReactNode; x?: number; y?: number;
}) {
  const theme = useDigitalTheme();
  const reveal = useReveal();
  return <g opacity={mix(0.68, 1, reveal)} transform={`translate(${x} ${y + 15 * (1 - reveal)})`}>
    <rect y={-35} width={4} height={47} rx={2} fill={theme.accent} />
    <text x={23} fill={theme.foreground} fontFamily={displayFont} fontSize={43} fontWeight={600}
      style={{ paintOrder: "stroke", stroke: "#111b", strokeWidth: 5, strokeLinejoin: "round" }}>{children}</text>
  </g>;
}
