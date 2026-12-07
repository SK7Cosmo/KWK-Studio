import type { ReactNode } from "react";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../../theme/tamilFonts";
import { progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { GenerationTitle } from "../components/GenerationTitle";
import { PeriodFigure } from "../components/PeriodFigure";
import { SceneBeat, SceneCanvas } from "../components/SceneCanvas";
import { TimeMachineTransition } from "../components/TimeMachineTransition";
import { localSubsceneCue, sceneTiming } from "../timing";
import { analogCueStarts } from "../audio-sync/analog-cues";
import { ArtworkBox, ArtworkShot, PlateScreen } from "../components/AnalogArtwork";

const TIMING = sceneTiming("S04");
const AT = (seconds: number, fps: number) => secondsToFrames(seconds, fps);

const PALETTE = {
  copper: "#B5622F",
  copperDeep: "#7E3A1C",
  copperLight: "#D6873F",
  orange: "#E08A3C",
  amber: "#D9A03F",
  cream: "#F7E7C8",
  creamDeep: "#E7CFA2",
  teal: "#2E5A57",
  tealDeep: "#1D3B3A",
  tealLight: "#4A7C74",
  wall: "#D98F45",
  wallShade: "#B9722F",
  wood: "#7A4322",
  woodLight: "#A26A34",
  floor: "#8B4E28",
  floorDark: "#6B3A1C",
  ink: "#2A170C",
  inkSoft: "#5A3620",
  screen: "#BFE6D2",
} as const;

/* ────────────────────────────── caption ────────────────────────────── */

function Caption({
  tamil,
  english,
  progress,
  x = 96,
  y = 978,
  width = 820,
  size = 30,
}: {
  tamil: string;
  english: string;
  progress: number;
  x?: number;
  y?: number;
  width?: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={progress}>
      <rect x={-20} y={-58} width={width} height={108} rx={14} fill="#1B0E07" opacity={0.7} />
      <rect x={-20} y={-58} width={width} height={108} rx={14} fill="none" stroke={PALETTE.copperLight} strokeWidth={1.2} opacity={0.55} />
      <circle cx={2} cy={-20} r={5} fill={PALETTE.copperLight} />
      <text x={22} y={-8} fontSize={size} fill="#FBEED4" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
        {tamil}
      </text>
      <text x={0} y={30} fontSize={12.5} fill="#E4B783" fontFamily="Arial, sans-serif" letterSpacing={3}>
        {english}
      </text>
    </g>
  );
}

/* ────────────────────────────── props ────────────────────────────── */

function ColourBars({ x, y, w, h, opacity = 1 }: { x: number; y: number; w: number; h: number; opacity?: number }) {
  const bars = ["#D4452F", "#E08A3C", "#E8C64A", "#4E8A5C", "#3D8A86", "#3E5C8A", "#8E4E86"];
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} fill="#1A120C" />
      {bars.map((bar, index) => (
        <rect key={bar} x={x + (index * w) / bars.length} y={y} width={w / bars.length + 1} height={h} fill={bar} />
      ))}
    </g>
  );
}

function CrtTv({ x, y, t, screen = "bars", scale = 1 }: { x: number; y: number; t: number; screen?: "bars" | "serial"; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-238} y={-166} width={476} height={352} rx={26} fill="#5E3320" />
      <rect x={-222} y={-150} width={444} height={320} rx={18} fill="#3A2114" />
      <rect x={-206} y={-134} width={330} height={286} rx={34} fill="#15100C" stroke="#C98A3C" strokeWidth={3} />
      <g clipPath="url(#s04-tv-clip)">
        {screen === "bars" ? (
          <ColourBars x={-206} y={-134} w={330} h={286} />
        ) : (
          <g>
            <rect x={-206} y={-134} width={330} height={286} fill="#D9B27A" />
            <rect x={-206} y={-40} width={330} height={192} fill="#A56A3C" />
            <circle cx={-96} cy={-30} r={34} fill="#E8C79A" />
            <path d="M-150 60 q54 -74 108 0 L-42 152 L-150 152 Z" fill="#B5622F" />
            <circle cx={-18} cy={-14} r={26} fill="#E8C79A" />
            <path d="M-56 62 q38 -46 76 0 L20 152 L-56 152 Z" fill="#2E5A57" />
            {Array.from({ length: 16 }, (_, line) => (
              <line key={line} x1={-206} y1={-134 + line * 18 + ((t * 30) % 18)} x2={124} y2={-134 + line * 18 + ((t * 30) % 18)} stroke="#2A170C" strokeWidth={1.6} opacity={0.16} />
            ))}
          </g>
        )}
        <rect x={-206} y={-134} width={330} height={286} fill="#FFF6DC" opacity={0.08 + Math.sin(t * 5) * 0.03} />
      </g>
      <circle cx={162} cy={-74} r={15} fill="#C98A3C" stroke="#2A170C" strokeWidth={2.4} />
      <circle cx={162} cy={-26} r={15} fill="#C98A3C" stroke="#2A170C" strokeWidth={2.4} />
      {[0, 1, 2, 3].map((slot) => (
        <rect key={slot} x={146} y={18 + slot * 18} width={32} height={7} rx={3} fill="#2A170C" opacity={0.7} />
      ))}
      <path d="M-150 -166 L-232 -272 M150 -166 L236 -270" stroke="#3A2114" strokeWidth={6} strokeLinecap="round" />
      <circle cx={-232} cy={-272} r={6} fill="#C98A3C" />
      <circle cx={236} cy={-270} r={6} fill="#C98A3C" />
      <text x={0} y={214} textAnchor="middle" fontSize={13} fill="#E4B783" fontFamily="Arial, sans-serif" letterSpacing={4}>
        COLOUR TV
      </text>
    </g>
  );
}

/* ────────────────────────────── living room ────────────────────────────── */

function RoomBackdrop({ t }: { t: number }) {
  return (
    <g>
      <defs>
        <linearGradient id="s04-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3C6E68" />
          <stop offset="64%" stopColor="#2E5A57" />
          <stop offset="100%" stopColor="#244947" />
        </linearGradient>
        <linearGradient id="s04-floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#96582C" />
          <stop offset="100%" stopColor="#6B3A1C" />
        </linearGradient>
        <linearGradient id="s04-dusk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F2B469" />
          <stop offset="58%" stopColor="#E08A3C" />
          <stop offset="100%" stopColor="#B5622F" />
        </linearGradient>
        <pattern id="s04-planks" width="180" height="120" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="120" stroke="#5A3117" strokeWidth={3} opacity={0.5} />
          <line x1="0" y1="60" x2="180" y2="60" stroke="#5A3117" strokeWidth={2} opacity={0.3} />
        </pattern>
      </defs>

      <rect x={-80} y={-80} width={2080} height={760} fill="url(#s04-wall)" />
      <rect x={-80} y={-80} width={2080} height={48} fill="#1A3B39" />
      <rect x={-80} y={640} width={2080} height={26} fill="#8A4A26" />
      <rect x={-80} y={666} width={2080} height={420} fill="url(#s04-floor)" />
      <rect x={-80} y={666} width={2080} height={420} fill="url(#s04-planks)" />

      {/* dusk window */}
      <g transform="translate(1520 150)">
        <rect x={0} y={0} width={300} height={330} fill="#8A4A26" />
        <rect x={14} y={14} width={272} height={302} fill="url(#s04-dusk)" />
        <circle cx={210} cy={112} r={44} fill="#FFE3AC" opacity={0.85} />
        <path d="M14 250 Q70 210 128 246 Q186 208 244 244 Q270 232 286 244 L286 316 L14 316 Z" fill="#7E3A1C" opacity={0.72} />
        <path d="M60 250 q-8 -44 4 -68 q4 40 16 62 Z" fill="#5A2A14" opacity={0.8} />
        <line x1={150} y1={14} x2={150} y2={316} stroke="#8A4A26" strokeWidth={10} />
        <line x1={14} y1={166} x2={286} y2={166} stroke="#8A4A26" strokeWidth={10} />
        <rect x={-14} y={330} width={328} height={16} fill="#C99A5E" />
        <path d="M-26 330 q-26 54 -14 108 q20 -54 26 -108 Z" fill="#B5622F" opacity={0.9} />
      </g>

      {/* framed photographs */}
      {[
        { x: 250, y: 190, w: 118, h: 144, tilt: -2.5 },
        { x: 388, y: 168, w: 150, h: 112, tilt: 1.5 },
        { x: 560, y: 196, w: 104, h: 132, tilt: -1.5 },
      ].map((photo) => (
        <g key={photo.x} transform={`translate(${photo.x} ${photo.y}) rotate(${photo.tilt})`}>
          <rect x={0} y={0} width={photo.w} height={photo.h} fill="#C98A3C" />
          <rect x={8} y={8} width={photo.w - 16} height={photo.h - 16} fill="#F7E7C8" />
          <rect x={14} y={14} width={photo.w - 28} height={photo.h - 48} fill="#D9A05F" />
          <circle cx={photo.w / 2} cy={photo.h * 0.34} r={15} fill="#E8C79A" />
          <path d={`M${photo.w / 2 - 24} ${photo.h - 44} q24 -30 48 0`} fill="#8A5730" />
          <circle cx={photo.w / 2} cy={photo.h - 18} r={3} fill="#7A4322" />
        </g>
      ))}

      {/* wall clock */}
      <g transform="translate(760 240)">
        <circle r={50} fill="#7A4322" />
        <circle r={42} fill="#F7E7C8" />
        <circle r={42} fill="none" stroke="#C98A3C" strokeWidth={3} />
        {Array.from({ length: 12 }, (_, tick) => {
          const angle = (tick / 12) * Math.PI * 2;
          return <line key={tick} x1={Math.cos(angle) * 32} y1={Math.sin(angle) * 32} x2={Math.cos(angle) * 39} y2={Math.sin(angle) * 39} stroke="#7A4322" strokeWidth={2} />;
        })}
        <line x1={0} y1={0} x2={Math.cos(t * 0.42) * 24} y2={Math.sin(t * 0.42) * 24} stroke="#3A2114" strokeWidth={4} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.cos(t * 0.08 + 1.6) * 32} y2={Math.sin(t * 0.08 + 1.6) * 32} stroke="#3A2114" strokeWidth={3} strokeLinecap="round" />
        <circle r={5} fill="#C98A3C" />
      </g>

      {/* calendar */}
      <g transform="translate(900 180)">
        <rect x={0} y={0} width={132} height={168} fill="#F7E7C8" stroke="#8A4A26" strokeWidth={2} />
        <rect x={0} y={0} width={132} height={38} fill="#B5622F" />
        <text x={66} y={26} textAnchor="middle" fontSize={16} fill="#FBEED4" fontFamily="Arial, sans-serif" letterSpacing={2}>
          1980
        </text>
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 6 }, (_, col) => (
            <circle key={`${row}-${col}`} cx={14 + col * 20} cy={54 + row * 20} r={2.2} fill="#8A5730" opacity={0.55} />
          )),
        )}
        <circle cx={100} cy={142} r={16} fill="none" stroke="#A9502F" strokeWidth={2} opacity={0.75} />
      </g>

      {/* ceiling fan */}
      <g transform="translate(660 18)">
        <rect x={-4} y={0} width={8} height={54} fill="#4A2C16" />
        <g transform={`rotate(${t * 40})`}>
          {[0, 120, 240].map((angle) => (
            <ellipse key={angle} cx={48} cy={0} rx={48} ry={9} fill="#2A170C" opacity={0.55} transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r={9} fill="#C98A3C" />
      </g>

      <rect x={-80} y={-80} width={2080} height={1160} fill="#2A170C" opacity={0.06} />
    </g>
  );
}

function LivingRoom({
  t,
  screen = "bars",
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  point = 0,
  childPoints = true,
}: {
  t: number;
  screen?: "bars" | "serial";
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  point?: number;
  childPoints?: boolean;
}) {
  const glow = 0.5 + Math.sin(t * 4.2) * 0.1;

  return (
    <g transform={`translate(${cameraX} ${cameraY}) scale(${cameraScale})`}>
      <defs>
        <clipPath id="s04-tv-clip">
          <rect x={-206} y={-134} width={330} height={286} rx={34} />
        </clipPath>
        <radialGradient id="s04-tv-glow">
          <stop offset="0%" stopColor="#A8E6CE" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#A8E6CE" stopOpacity="0" />
        </radialGradient>
      </defs>

      <RoomBackdrop t={t} />
      <ellipse cx={1470} cy={520} rx={420} ry={300} fill="url(#s04-tv-glow)" opacity={glow} />

      {/* entertainment unit */}
      <g>
        <rect x={1210} y={700} width={580} height={30} rx={6} fill="#8A4A26" />
        <rect x={1230} y={730} width={520} height={196} rx={8} fill="url(#s04-floor)" />
        <rect x={1244} y={744} width={492} height={74} rx={4} fill="#5A3117" />
        <rect x={1244} y={824} width={492} height={88} rx={4} fill="#7A4322" />
        {[0, 1, 2].map((door) => (
          <rect key={door} x={1256 + door * 164} y={836} width={148} height={64} rx={3} fill="#8B4E28" stroke="#5A3117" strokeWidth={2} />
        ))}
        <rect x={1268} y={754} width={210} height={56} rx={5} fill="#2A170C" />
        <text x={1278} y={794} fontSize={22} fill="#8CE3B0" fontFamily="Arial, sans-serif" letterSpacing={3}>
          12:00
        </text>
        <rect x={1502} y={756} width={16} height={50} rx={3} fill="#C98A3C" />
        <rect x={1528} y={756} width={16} height={50} rx={3} fill="#C98A3C" />
        <text x={1600} y={790} textAnchor="middle" fontSize={12} fill="#E4B783" fontFamily="Arial, sans-serif" letterSpacing={3}>
          VCR
        </text>
        {[0, 1, 2, 3].map((tape) => (
          <rect key={tape} x={1284 + tape * 42} y={866} width={32} height={24} rx={2} fill="#2A170C" opacity={0.75} />
        ))}
        <CrtTv x={1470} y={520} t={t} screen={screen} />
      </g>

      {/* sofa */}
      <g>
        <ellipse cx={470} cy={950} rx={400} ry={40} fill="#1A0E08" opacity={0.3} />
        <rect x={110} y={736} width={700} height={186} rx={28} fill={PALETTE.copper} />
        <rect x={132} y={710} width={656} height={80} rx={22} fill={PALETTE.copperLight} />
        <rect x={144} y={838} width={632} height={62} rx={14} fill="#C36F35" />
        {[0, 1, 2].map((cushion) => (
          <rect key={cushion} x={158 + cushion * 208} y={846} width={188} height={44} rx={10} fill="#CE7B3D" opacity={0.8} />
        ))}
        <rect x={110} y={894} width={700} height={34} rx={10} fill={PALETTE.copperDeep} />
        {[0, 1, 2].map((leg) => (
          <rect key={leg} x={140 + leg * 300} y={928} width={16} height={34} rx={4} fill="#5A3117" />
        ))}
        <path d="M170 740 q60 -30 120 0" fill="none" stroke="#8A4520" strokeWidth={2} opacity={0.45} />
      </g>

      {/* family */}
      <PeriodFigure x={300} y={884} scale={2.1} pose="sit" saree top="#D97B42" bottom="#2E5A57" headTilt={Math.sin(t * 1.8) * 3} />
      <PeriodFigure
        x={492}
        y={880}
        scale={2.24}
        pose="sit"
        top="#F2E3C6"
        bottom="#3A2A20"
        moustache
        armRaise={point * 34}
        headTilt={Math.sin(t * 2.2) * 2}
      />
      <PeriodFigure x={676} y={886} scale={1.98} pose="sit" saree top="#E0A94F" bottom="#7E3A1C" headTilt={Math.sin(t * 2.6) * 4} />
      <PeriodFigure
        x={800}
        y={1012}
        scale={1.45}
        pose="stand"
        top="#4A7C74"
        bottom="#5A3620"
        armRaise={childPoints ? 28 + Math.sin(t * 3.4) * 12 : 0}
        headTilt={8}
      />

      {/* coffee table */}
      <g transform="translate(360 930)">
        <ellipse cx={0} cy={64} rx={170} ry={18} fill="#1A0E08" opacity={0.22} />
        <rect x={-170} y={0} width={340} height={16} rx={7} fill="#8A4A26" />
        <rect x={-146} y={16} width={12} height={58} fill="#6B3A1C" />
        <rect x={134} y={16} width={12} height={58} fill="#6B3A1C" />
        <g transform="translate(-70 -14)">
          <ellipse cx={0} cy={10} rx={30} ry={8} fill="#C98A3C" />
          <path d="M-22 10 q22 18 44 0" fill="none" stroke="#C98A3C" strokeWidth={3} />
        </g>
        <rect x={36} y={-30} width={74} height={30} rx={3} fill="#C98A3C" opacity={0.85} />
        <text x={73} y={-9} textAnchor="middle" fontSize={11} fill="#4A2C16" fontFamily="Arial, sans-serif" letterSpacing={1}>
          1980
        </text>
      </g>

      <rect x={-80} y={-80} width={2080} height={1160} fill="#1A0E08" opacity={0.05} />
    </g>
  );
}

/* ────────────────────────────── technology wall ────────────────────────────── */

function TechPlate({ x, label, p }: { x: number; label: string; p: number }) {
  return (
    <g transform={`translate(${x} 812)`} opacity={p}>
      <rect x={-96} y={-16} width={192} height={54} rx={8} fill="#1A0E08" opacity={0.55} />
      <text x={0} y={16} textAnchor="middle" fontSize={18} fill="#F2C878" fontFamily="Georgia, serif" letterSpacing={1}>
        {label}
      </text>
    </g>
  );
}

function Landline({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <rect x={-92} y={-24} width={184} height={96} rx={12} fill="#A9502F" />
      <rect x={-82} y={-14} width={164} height={76} rx={9} fill="#C4623A" />
      <path d="M-64 -46 q64 -46 128 0 l-12 32 q-52 -26 -104 0 Z" fill="#8E3E22" />
      <rect x={-58} y={-40} width={116} height={26} rx={13} fill="#5A2A14" />
      {Array.from({ length: 10 }, (_, hole) => (
        <circle key={hole} cx={-44 + (hole % 5) * 18} cy={6 + Math.floor(hole / 5) * 26} r={5} fill="#6B3A1C" opacity={0.75} />
      ))}
      <path d="M-96 78 q-22 12 -14 34" fill="none" stroke="#3A2114" strokeWidth={3} opacity={0.5} />
    </g>
  );
}

function Vcr({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <rect x={-116} y={-56} width={232} height={120} rx={9} fill="#3A2114" />
      <rect x={-106} y={-46} width={212} height={40} rx={4} fill="#5A3117" />
      <rect x={-96} y={-38} width={78} height={24} rx={2} fill="#1A120C" />
      <text x={-57} y={-20} textAnchor="middle" fontSize={13} fill="#8CE3B0" fontFamily="Arial, sans-serif" letterSpacing={2}>
        PLAY
      </text>
      <circle cx={24} cy={-26} r={7} fill="#C98A3C" />
      <circle cx={48} cy={-26} r={7} fill="#C98A3C" />
      <rect x={-106} y={6} width={212} height={22} rx={4} fill="#2A170C" />
      <rect x={-78} y={40} width={156} height={10} rx={4} fill="#5A3117" />
      {[0, 1, 2].map((tape) => (
        <rect key={tape} x={-96 + tape * 70} y={54} width={56} height={22} rx={2} fill="#1A120C" opacity={0.7} transform={`rotate(${Math.sin(t * 0.6 + tape) * 2})`} />
      ))}
    </g>
  );
}

function Vcd({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <ellipse cx={0} cy={104} rx={110} ry={14} fill="#1A0E08" opacity={0.4} />
      <rect x={-104} y={-52} width={208} height={116} rx={8} fill="#2A170C" />
      <rect x={-94} y={-42} width={188} height={30} rx={3} fill="#4A2C16" />
      <circle cx={54} cy={-14} r={22} fill="#7E8C8A" />
      <circle cx={54} cy={-14} r={7} fill="#2A170C" />
      <line x1={54} y1={-14} x2={54} y2={-30} stroke="#2A170C" strokeWidth={2} opacity={0.6} transform={`rotate(${t * 40} 54 -14)`} />
      <text x={-64} y={-18} fontSize={13} fill="#8CE3B0" fontFamily="Arial, sans-serif" letterSpacing={2}>
        VCD
      </text>
      <rect x={-94} y={2} width={70} height={38} rx={4} fill="#C98A3C" />
      <text x={-59} y={27} textAnchor="middle" fontSize={10} fill="#2A170C" fontFamily="Arial, sans-serif">
        DISC
      </text>
      <path d="M-104 64 L104 64 L96 84 L-96 84 Z" fill="#3A2114" />
    </g>
  );
}

function Pc({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <ellipse cx={0} cy={106} rx={124} ry={14} fill="#1A0E08" opacity={0.4} />
      <rect x={-116} y={-58} width={150} height={126} rx={7} fill="#C9B79A" />
      <rect x={-106} y={-48} width={130} height={78} rx={4} fill="#232B2A" />
      <text x={-41} y={-8} textAnchor="middle" fontSize={16} fill="#8CE3B0" fontFamily="Arial, sans-serif">
        C:\
      </text>
      <rect x={-106} y={36} width={130} height={10} rx={3} fill="#B0A088" />
      <rect x={-92} y={-84} width={232} height={16} rx={5} fill="#D9CBB2" transform="rotate(-16)" />
      <rect x={-116} y={68} width={150} height={26} rx={4} fill="#A9977E" />
      <rect x={62} y={-30} width={62} height={110} rx={5} fill="#D9CBB2" />
      {Array.from({ length: 4 }, (_, key) => (
        <rect key={key} x={72 + (key % 2) * 26} y={-18 + Math.floor(key / 2) * 22} width={20} height={16} rx={3} fill="#A9977E" />
      ))}
      {Array.from({ length: 3 }, (_, led) => (
        <circle key={led} cx={78 + led * 12} cy={68} r={3} fill={led === 0 ? "#8CE3B0" : "#6B7A78"} opacity={0.7 + Math.sin(t * 3 + led) * 0.2} />
      ))}
      <rect x={-60} y={94} width={140} height={10} rx={3} fill="#A9977E" />
    </g>
  );
}

function Pager({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <rect x={-62} y={-74} width={124} height={86} rx={12} fill="#2A2E2C" />
      <rect x={-48} y={-64} width={96} height={34} rx={4} fill="#8CE3B0" opacity={0.8} />
      <text x={0} y={-41} textAnchor="middle" fontSize={12} fill="#1D3B3A" fontFamily="Arial, sans-serif" letterSpacing={1}>
        CALL ME
      </text>
      {[0, 1, 2].map((button) => (
        <circle key={button} cx={-24 + button * 24} cy={-8} r={5} fill="#5A6360" opacity={0.9} />
      ))}
      <rect x={-52} y={14} width={104} height={8} rx={3} fill="#3C4442" />
      <circle cx={52} cy={-60} r={4} fill="#E05A3C" opacity={0.5 + Math.sin(t * 6) * 0.4} />
    </g>
  );
}

function Mobile({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40})`} opacity={p}>
      <rect x={-52} y={-90} width={104} height={186} rx={16} fill="#242B2A" />
      <rect x={-42} y={-76} width={84} height={116} rx={7} fill="#4E8A5C" />
      <text x={0} y={-8} textAnchor="middle" fontSize={15} fill="#DFF3D8" fontFamily="Arial, sans-serif">
        SMS
      </text>
      <circle cx={0} cy={62} r={12} fill="#5A6360" />
      <circle cx={0} cy={62} r={5} fill="#2A2E2C" />
      <rect x={-18} y={-96} width={36} height={7} rx={3} fill="#3C4442" />
      {[0, 1, 2, 3].map((signal) => (
        <rect key={signal} x={68} y={10 - signal * 10} width={6} height={8 + signal * 10} rx={2} fill="#8CE3B0" opacity={0.3 + Math.sin(t * 2 + signal) * 0.4} />
      ))}
    </g>
  );
}

function TechWall() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pan = progressAtFrame(frame - secondsToFrames(5.65, fps), {
    duration: secondsToFrames(6, fps),
    easing: "inOutCubic",
  });
  const enter = (at: number) => progressAtFrame(frame - secondsToFrames(at, fps), { duration: secondsToFrames(0.75, fps), easing: "outCubic" });
  const cap1 = progressAtFrame(frame - secondsToFrames(0.5, fps), { duration: secondsToFrames(0.7, fps), easing: "outCubic" });
  const cap1Exit = progressAtFrame(frame - secondsToFrames(6.0, fps), { duration: secondsToFrames(0.4, fps) });
  const cap2 = progressAtFrame(frame - secondsToFrames(6.4, fps), { duration: secondsToFrames(0.7, fps), easing: "outCubic" });

  return (
    <g>
      <defs>
        <linearGradient id="s04-tech-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1D3B3A" />
          <stop offset="52%" stopColor="#173130" />
          <stop offset="100%" stopColor="#102423" />
        </linearGradient>
        <pattern id="s04-tech-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.8" fill="#8CE3B0" opacity="0.12" />
        </pattern>
      </defs>

      <rect x={-80} y={-80} width={2080} height={1240} fill="url(#s04-tech-bg)" />
      <rect x={-80} y={-80} width={2080} height={1240} fill="url(#s04-tech-grid)" />

      <text x={110} y={108} fontSize={15} fill="#C99A6A" fontFamily="Arial, sans-serif" letterSpacing={4}>
        ANALOGUE TO DIGITAL
      </text>
      <text x={110} y={164} fontSize={46} fill="#F7E7C8" fontFamily="Georgia, serif" fontWeight="bold">
        One box at a time
      </text>
      <text x={112} y={200} fontSize={20} fill="#E4B783" fontFamily={tamilFonts.sans} lang="ta">
        ஒவ்வொரு கருவியும் ஒரு புது உலகம்
      </text>

      <g transform={`translate(${-pan * 1120} 0)`}>
        <line x1={0} y1={760} x2={3100} y2={760} stroke="#C98A3C" strokeWidth={2} opacity={0.4} />
        <rect x={0} y={770} width={3100} height={10} fill="#8A4A26" opacity={0.5} />

        <g opacity={enter(0.2)} transform={`translate(${(1 - enter(0.2)) * 40} 0)`}>
          <CrtTv x={260} y={536} t={t} screen="bars" scale={0.86} />
        </g>
        <TechPlate x={260} label="COLOUR TV" p={enter(0.35)} />
        <g transform="translate(0 0)">
          <Landline x={620} y={560} p={enter(2.0)} />
        </g>
        <TechPlate x={620} label="LANDLINE" p={enter(2.15)} />
        <Vcr x={980} y={554} p={enter(3.6)} t={t} />
        <TechPlate x={980} label="VCR" p={enter(3.75)} />
        <Vcd x={1340} y={566} p={enter(5.2)} t={t} />
        <TechPlate x={1340} label="VCD" p={enter(5.35)} />
        <Pc x={1700} y={560} p={enter(6.8)} t={t} />
        <TechPlate x={1700} label="COMPUTER" p={enter(6.95)} />
        <Pager x={2060} y={548} p={enter(8.4)} t={t} />
        <TechPlate x={2060} label="PAGER" p={enter(8.55)} />
        <Mobile x={2420} y={552} p={enter(10.0)} t={t} />
        <TechPlate x={2420} label="MOBILE" p={enter(10.15)} />

        {Array.from({ length: 34 }, (_, mote) => (
          <circle
            key={mote}
            cx={seededUnit(41, mote) * 2600}
            cy={300 + seededUnit(42, mote) * 380}
            r={1.2 + seededUnit(43, mote) * 1.8}
            fill="#A8E6CE"
            opacity={0.22}
          />
        ))}
      </g>

      <g opacity={1 - cap1Exit}>
        <Caption tamil="கலர் டிவி · லேண்ட்லைன் · விசிஆர் · விசிடி" english="IT STARTED WITH FOUR BOXES" progress={cap1} width={860} size={28} />
      </g>
      <Caption tamil="இன்றைய லேட்டஸ்ட் டெக்னாலஜி வரை" english="THE ONLY GENERATION THAT SAW IT ALL" progress={cap2} width={900} size={28} />
    </g>
  );
}

/* ────────────────────────────── education → career ────────────────────────────── */

function MilestoneCard({
  x,
  y,
  index,
  title,
  english,
  accent,
  assetId,
  workAt,
  children,
}: {
  x: number;
  y: number;
  index: number;
  title: string;
  english: string;
  accent: string;
  assetId: string;
  workAt: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = index === 0 ? 0 : workAt;
  const rise = progressAtFrame(frame - start, {
    duration: secondsToFrames(0.9, fps),
    easing: "outCubic",
  });
  const settle = progressAtFrame(frame - start - secondsToFrames(0.45, fps), {
    duration: secondsToFrames(1.1, fps),
    easing: "outCubic",
  });

  return (
    <g transform={`translate(${x} ${y + (1 - rise) * 130})`} opacity={rise}>
      <rect x={0} y={0} width={820} height={620} rx={12} fill="#F7E7C8" />
      <rect x={0} y={0} width={820} height={620} rx={12} fill="none" stroke="#8A4A26" strokeWidth={3} />
      <rect x={0} y={0} width={820} height={96} rx={12} fill={accent} />
      <rect x={0} y={68} width={820} height={28} fill={accent} />
      <text x={28} y={36} fontSize={13} fill="#F7E7C8" fontFamily="Arial, sans-serif" letterSpacing={3}>
        0{index + 1}
      </text>
      <text x={28} y={76} fontSize={30} fill="#FFF4D8" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
        {title}
      </text>
      <text x={28} y={128} fontSize={12} fill="#8A4A26" fontFamily="Arial, sans-serif" letterSpacing={2.6}>
        {english}
      </text>
      <g transform={`translate(0 ${(1 - settle) * 26})`} opacity={settle}>
        <ArtworkBox assetId={assetId} x={40} y={148} width={740} height={306} grade="home" />
        <g transform="translate(250 438) scale(.30)">{children}</g>
      </g>
    </g>
  );
}

function CareerWorld({ workAt }: { workAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cap1 = progressAtFrame(frame - secondsToFrames(0.6, fps), { duration: secondsToFrames(0.7, fps), easing: "outCubic" });
  const cap1Exit = progressAtFrame(frame - workAt + secondsToFrames(0.3, fps), { duration: secondsToFrames(0.4, fps) });
  const cap2 = progressAtFrame(frame - workAt, { duration: secondsToFrames(0.7, fps), easing: "outCubic" });
  const moveToWork = progressAtFrame(frame - workAt, { duration: AT(0.82, fps), easing: "inOutCubic" });

  return (
    <g>
      <defs>
        <linearGradient id="s04-career-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3A85C" />
          <stop offset="56%" stopColor="#D18C42" />
          <stop offset="100%" stopColor="#A9602C" />
        </linearGradient>
        <pattern id="s04-career-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.2" fill="#6B3A1C" opacity="0.2" />
        </pattern>
      </defs>
      <rect x={-80} y={-80} width={2080} height={1240} fill="url(#s04-career-bg)" />
      <rect x={-80} y={-80} width={2080} height={1240} fill="url(#s04-career-dots)" />

      <text x={110} y={120} fontSize={16} fill="#5A3620" fontFamily="Arial, sans-serif" letterSpacing={4}>
        THE DOOR THAT OPENED
      </text>
      <text x={110} y={176} fontSize={44} fill="#2A170C" fontFamily="Georgia, serif" fontWeight="bold">
        School, then college, then work
      </text>
      <text x={112} y={210} fontSize={20} fill="#5A3620" fontFamily={tamilFonts.sans} lang="ta">
        கல்வி திறந்த வழி
      </text>
      <line x1={110} y1={228} x2={720} y2={228} stroke="#7E3A1C" strokeWidth={3} opacity={0.5} />

      <MilestoneCard x={110 + 440 * (1 - moveToWork)} y={262} index={0} assetId="GEN-04-CAREER-CAMPUS" workAt={workAt} title="கல்லூரி" english="SCHOOL · COLLEGE · HIGHER EDUCATION" accent="#7E3A1C">
        <rect x={40} y={36} width={740} height={300} rx={8} fill="#2E5A57" />
        <rect x={40} y={36} width={740} height={300} rx={8} fill="none" stroke="#8A4A26" strokeWidth={10} />
        <text x={84} y={132} fontSize={54} fill="#F2E3C6" fontFamily="Georgia, serif">
          B.Sc
        </text>
        <text x={84} y={196} fontSize={26} fill="#E4B783" fontFamily={tamilFonts.serif} lang="ta">
          பட்டப்படிப்பு
        </text>
        <line x1={84} y1={226} x2={430} y2={226} stroke="#F2E3C6" strokeWidth={2} opacity={0.35} />
        <text x={84} y={270} fontSize={15} fill="#BFE6D2" fontFamily="Arial, sans-serif" letterSpacing={2}>
          HIGHER EDUCATION
        </text>
        <g transform="translate(560 262)">
          <rect x={-92} y={0} width={200} height={18} rx={4} fill="#5A3620" />
          <rect x={-72} y={14} width={160} height={14} rx={3} fill="#B5622F" />
          <rect x={-54} y={28} width={124} height={12} rx={3} fill="#E0A94F" />
        </g>
        <g transform="translate(470 176)">
          <path d="M-88 0 L0 -48 L88 0 L0 48 Z" fill="#2A170C" />
          <path d="M0 -48 L0 48" stroke="#E4B783" strokeWidth={2} opacity={0.4} />
          <circle cx={0} cy={2} r={7} fill="#E4B783" />
          <path d="M84 4 L84 62" stroke="#E4B783" strokeWidth={3} />
          <circle cx={84} cy={66} r={7} fill="#E4B783" />
        </g>
        <PeriodFigure x={216} y={520} scale={2.15} pose="stand" top="#F2E3C6" bottom="#3A2A20" glasses armRaise={12} />
        <path d="M170 524 q46 -10 92 0" fill="none" stroke="#8A4A26" strokeWidth={3} opacity={0.4} />
      </MilestoneCard>

      <MilestoneCard x={990} y={262} index={1} assetId="GEN-04-CAREER-OFFICE" workAt={workAt} title="வேலை" english="A GOOD JOB · A GOOD SALARY" accent="#2E5A57">
        <rect x={40} y={102} width={740} height={238} rx={8} fill="#E7CFA2" opacity={0.55} />
        <rect x={96} y={286} width={470} height={18} rx={6} fill="#8A4A26" />
        <rect x={122} y={304} width={16} height={122} fill="#6B3A1C" />
        <rect x={524} y={304} width={16} height={122} fill="#6B3A1C" />
        <rect x={140} y={166} width={190} height={116} rx={5} fill="#F7E7C8" stroke="#B98A54" strokeWidth={2} />
        <text x={156} y={196} fontSize={14} fill="#8A4A26" fontFamily="Arial, sans-serif" letterSpacing={2}>
          SALARY
        </text>
        <line x1={156} y1={212} x2={300} y2={212} stroke="#8A5730" strokeWidth={3} opacity={0.4} />
        <line x1={156} y1={228} x2={268} y2={228} stroke="#8A5730" strokeWidth={3} opacity={0.4} />
        <line x1={156} y1={244} x2={284} y2={244} stroke="#8A5730" strokeWidth={3} opacity={0.4} />
        <text x={156} y={272} fontSize={24} fill="#7E3A1C" fontFamily="Georgia, serif">
          Pay slip
        </text>
        <g transform="translate(404 214)">
          <rect x={-26} y={0} width={52} height={88} rx={4} fill="#C4623A" />
          <rect x={-12} y={-14} width={24} height={16} rx={4} fill="#8E3E22" />
          <rect x={-18} y={16} width={36} height={8} rx={3} fill="#F2C878" opacity={0.7} />
        </g>
        <g transform="translate(636 148)">
          <rect x={-112} y={0} width={224} height={150} rx={6} fill="#2E5A57" />
          <rect x={-112} y={0} width={224} height={42} fill="#7E3A1C" />
          <text x={0} y={30} textAnchor="middle" fontSize={18} fill="#F7E7C8" fontFamily={tamilFonts.serif} lang="ta">
            தொழில்
          </text>
          {[0, 1, 2].map((stripe) => (
            <path key={stripe} d={`M${-112 + stripe * 75} 42 l38 0 l-8 40 l-38 0 Z`} fill={stripe % 2 === 0 ? "#E0A94F" : "#F7E7C8"} opacity={0.85} />
          ))}
          <rect x={-92} y={92} width={184} height={58} fill="#1D3B3A" />
          <text x={0} y={130} textAnchor="middle" fontSize={13} fill="#BFE6D2" fontFamily="Arial, sans-serif" letterSpacing={2}>
            OWN SHOP
          </text>
        </g>
        <PeriodFigure x={386} y={294} scale={2.05} pose="sit" top="#F2E3C6" bottom="#3A2A20" moustache armRaise={14} headTilt={-2} />
        <rect x={84} y={430} width={660} height={4} rx={2} fill="#8A4A26" opacity={0.4} />
      </MilestoneCard>

      <g opacity={1 - cap1Exit}>
        <Caption tamil="பள்ளி → கல்லூரி → உயர் கல்வி" english="SCHOOL, COLLEGE, HIGHER EDUCATION" progress={cap1} width={800} size={29} />
      </g>
      <Caption tamil="நல்ல வேலை · நல்ல சம்பளம் · தொழில்" english="A GOOD JOB, A GOOD SALARY, BUSINESS" progress={cap2} width={860} size={28} />
      <text x={1750} y={1010} textAnchor="end" fontSize={13} fill="#5A3620" fontFamily="Arial, sans-serif" letterSpacing={3} opacity={0.7}>
        {t > 0 ? "1965 — 1980" : ""}
      </text>
    </g>
  );
}

/* ────────────────────────────── tradition + technology ────────────────────────────── */

function PujaNiche({ t }: { t: number }) {
  const flame = 0.8 + Math.sin(t * 7.4) * 0.14 + Math.sin(t * 3.1) * 0.06;
  return (
    <g transform="translate(120 300)">
      <rect x={0} y={0} width={330} height={430} rx={8} fill="#7A4322" />
      <rect x={14} y={14} width={302} height={402} rx={5} fill="#8E3E22" />
      <rect x={30} y={30} width={270} height={370} fill="#5A2A14" />
      <rect x={52} y={60} width={226} height={130} rx={4} fill="#C98A3C" />
      <rect x={62} y={70} width={206} height={110} fill="#E8C79A" />
      <circle cx={165} cy={106} r={22} fill="#D9A05F" />
      <path d="M120 180 q45 -56 90 0 Z" fill="#B5622F" />
      <path d="M165 60 q-18 26 0 46 q18 -20 0 -46" fill="#A9502F" opacity={0.6} />
      <rect x={52} y={210} width={226} height={10} fill="#C98A3C" />
      {[0, 1, 2].map((lamp) => (
        <g key={lamp} transform={`translate(${80 + lamp * 76} 250)`}>
          <ellipse cx={0} cy={44} rx={22} ry={6} fill="#A56A34" />
          <path d="M-18 44 q18 -14 36 0 Z" fill="#C98A3C" />
          <rect x={-3} y={10} width={6} height={34} fill="#B98A54" />
          <ellipse cx={0} cy={6} rx={14} ry={7} fill="#C98A3C" />
          <ellipse cx={0} cy={0} rx={7} ry={12} fill="#FFD58B" opacity={flame} />
          <ellipse cx={0} cy={-2} rx={3} ry={6} fill="#FFF6DB" opacity={flame} />
        </g>
      ))}
      <g transform="translate(90 330)">
        <ellipse cx={0} cy={12} rx={20} ry={6} fill="#C98A3C" />
        <path d="M-16 12 q16 -12 32 0 Z" fill="#E05A3C" />
        <ellipse cx={0} cy={10} rx={14} ry={4} fill="#E8C79A" />
      </g>
      <g transform="translate(210 332)">
        <ellipse cx={0} cy={12} rx={18} ry={6} fill="#C98A3C" />
        <path d="M-14 12 q14 -10 28 0 Z" fill="#D9A03F" />
        <ellipse cx={0} cy={10} rx={12} ry={4} fill="#F7E7C8" />
      </g>
      <path d="M-24 0 q-30 46 -18 96 q22 -46 30 -96 Z" fill="#B5622F" opacity={0.9} />
      <path d="M354 0 q30 46 18 96 q-22 -46 -30 -96 Z" fill="#B5622F" opacity={0.9} />
      <ellipse cx={165} cy={250} rx={200} ry={210} fill="#FFD58B" opacity={0.14 * flame} />
    </g>
  );
}

function Kolam({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={0.75}>
      <ellipse cx={0} cy={0} rx={160} ry={52} fill="#F7E7C8" opacity={0.35} />
      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        return (
          <g key={index}>
            <circle cx={Math.cos(angle) * 96} cy={Math.sin(angle) * 30} r={4} fill="#F7E7C8" />
            <circle cx={Math.cos(angle) * 60} cy={Math.sin(angle) * 19} r={3.4} fill="#F7E7C8" />
          </g>
        );
      })}
      <ellipse cx={0} cy={0} rx={110} ry={34} fill="none" stroke="#F7E7C8" strokeWidth={2.4} strokeDasharray="8 7" opacity={0.7} />
    </g>
  );
}

function TraditionRoom({ t }: { t: number }) {
  return (
    <g>
      <defs>
        <linearGradient id="s04-trad-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F0B264" />
          <stop offset="62%" stopColor="#DE9A4C" />
          <stop offset="100%" stopColor="#C27F38" />
        </linearGradient>
        <linearGradient id="s04-trad-floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9A5A2E" />
          <stop offset="100%" stopColor="#6B3A1C" />
        </linearGradient>
        <radialGradient id="s04-lamp-glow">
          <stop offset="0%" stopColor="#FFD58B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFD58B" stopOpacity="0" />
        </radialGradient>
        <clipPath id="s04-trad-tv-clip">
          <rect x={-176} y={-112} width={276} height={234} rx={26} />
        </clipPath>
      </defs>

      <rect x={-80} y={-80} width={2080} height={760} fill="url(#s04-trad-wall)" />
      <rect x={-80} y={-80} width={2080} height={40} fill="#8A4A26" />
      <rect x={-80} y={654} width={2080} height={24} fill="#8A4A26" />
      <rect x={-80} y={678} width={2080} height={420} fill="url(#s04-trad-floor)" />
      {Array.from({ length: 8 }, (_, board) => (
        <line key={board} x1={-80 + board * 260} y1={678} x2={-220 + board * 300} y2={1080} stroke="#5A3117" strokeWidth={3} opacity={0.3} />
      ))}

      <PujaNiche t={t} />
      <Kolam x={470} y={940} />

      {/* wall photos */}
      {[
        { x: 560, y: 150, w: 150, h: 118, tilt: 1.2 },
        { x: 736, y: 160, w: 118, h: 142, tilt: -1.6 },
      ].map((photo) => (
        <g key={photo.x} transform={`translate(${photo.x} ${photo.y}) rotate(${photo.tilt})`}>
          <rect x={0} y={0} width={photo.w} height={photo.h} fill="#C98A3C" />
          <rect x={8} y={8} width={photo.w - 16} height={photo.h - 16} fill="#F7E7C8" />
          <rect x={14} y={14} width={photo.w - 28} height={photo.h - 46} fill="#D9A05F" />
          <circle cx={photo.w / 2} cy={photo.h * 0.34} r={16} fill="#E8C79A" />
          <path d={`M${photo.w / 2 - 26} ${photo.h - 40} q26 -32 52 0`} fill="#8A5730" />
        </g>
      ))}

      {/* sofa with father and child */}
      <g>
        <ellipse cx={1080} cy={962} rx={320} ry={32} fill="#3A2114" opacity={0.24} />
        <rect x={830} y={748} width={520} height={168} rx={24} fill="#2E5A57" />
        <rect x={846} y={722} width={488} height={70} rx={20} fill="#3E6F69" />
        <rect x={852} y={836} width={476} height={56} rx={12} fill="#356461" />
        <rect x={830} y={886} width={520} height={30} rx={9} fill="#1D3B3A" />
        {[0, 1].map((leg) => (
          <rect key={leg} x={860 + leg * 460} y={914} width={16} height={32} fill="#5A3117" />
        ))}
      </g>
      <PeriodFigure x={980} y={880} scale={2.15} pose="sit" top="#F2E3C6" bottom="#3A2A20" moustache headTilt={-2} />
      <PeriodFigure x={1160} y={886} scale={1.9} pose="sit" top="#4A7C74" bottom="#5A3620" headTilt={3} />

      {/* mother with aarthi lamp at the niche */}
      <PeriodFigure x={430} y={952} scale={2.15} pose="stand" saree top="#A9502F" bottom="#7E3A1C" armRaise={58} headTilt={-4} />
      <g transform="translate(566 640)">
        <ellipse cx={0} cy={0} rx={34} ry={8} fill="#C98A3C" />
        <path d="M-26 0 q26 -14 52 0 Z" fill="#C98A3C" />
        <rect x={-4} y={-26} width={8} height={26} fill="#B98A54" />
        <ellipse cx={0} cy={-30} rx={12} ry={6} fill="#C98A3C" />
        <ellipse cx={0} cy={-38} rx={8} ry={13} fill="#FFD58B" opacity={0.9} />
        <ellipse cx={0} cy={-40} rx={3.4} ry={7} fill="#FFF6DB" />
        <ellipse cx={0} cy={-30} rx={120} ry={110} fill="url(#s04-lamp-glow)" />
      </g>

      {/* technology corner */}
      <g>
        <rect x={1430} y={694} width={400} height={26} rx={6} fill="#8A4A26" />
        <rect x={1452} y={720} width={356} height={206} rx={8} fill="#7A4322" />
        <rect x={1466} y={734} width={328} height={86} rx={4} fill="#5A3117" />
        <rect x={1466} y={826} width={328} height={88} rx={4} fill="#8E3E22" />
        {[0, 1].map((door) => (
          <rect key={door} x={1478 + door * 168} y={838} width={152} height={64} rx={3} fill="#A04E27" stroke="#5A3117" strokeWidth={2} />
        ))}
        <rect x={1488} y={752} width={120} height={52} rx={5} fill="#2A170C" />
        <text x={1548} y={786} textAnchor="middle" fontSize={18} fill="#8CE3B0" fontFamily="Arial, sans-serif">
          7:30
        </text>
        <circle cx={1632} cy={776} r={9} fill="#C98A3C" />
        <circle cx={1658} cy={776} r={9} fill="#C98A3C" />
        <g transform="translate(1720 560)">
          <rect x={-186} y={-136} width={372} height={330} rx={22} fill="#5E3320" />
          <rect x={-174} y={-124} width={348} height={306} rx={16} fill="#3A2114" />
          <rect x={-160} y={-110} width={276} height={234} rx={30} fill="#15100C" stroke="#C98A3C" strokeWidth={3} />
          <g clipPath="url(#s04-trad-tv-clip)">
            <rect x={-176} y={-112} width={276} height={234} fill="#D9B27A" />
            <rect x={-176} y={-6} width={276} height={130} fill="#A56A3C" />
            <circle cx={-86} cy={-10} r={28} fill="#E8C79A" />
            <path d="M-132 62 q46 -58 92 0 L-40 118 L-132 118 Z" fill="#B5622F" />
            <circle cx={-16} cy={8} r={20} fill="#E8C79A" />
            <path d="M-44 70 q28 -38 56 0 L12 118 L-44 118 Z" fill="#2E5A57" />
            <rect x={-176} y={-112} width={276} height={234} fill="#FFF6DC" opacity={0.06 + Math.sin(t * 5) * 0.03} />
          </g>
          <circle cx={136} cy={-60} r={12} fill="#C98A3C" />
          <circle cx={136} cy={-22} r={12} fill="#C98A3C" />
          <path d="M-120 -136 L-186 -218 M120 -136 L184 -216" stroke="#3A2114" strokeWidth={5} strokeLinecap="round" />
          <text x={0} y={164} textAnchor="middle" fontSize={11} fill="#E4B783" fontFamily="Arial, sans-serif" letterSpacing={3}>
            COLOUR TV
          </text>
        </g>
        <g transform="translate(1600 660)">
          <rect x={-30} y={-16} width={60} height={30} rx={5} fill="#A9502F" />
          <rect x={-24} y={-10} width={48} height={12} rx={3} fill="#C4623A" />
          <path d="M-14 -22 q14 -12 28 0" fill="none" stroke="#8E3E22" strokeWidth={5} />
        </g>
      </g>

      {/* child with a handheld game */}
      <PeriodFigure x={1276} y={1002} scale={1.55} pose="stand" top="#D9A03F" bottom="#7E3A1C" facing={-1} headTilt={10} />
      <g transform="translate(1232 902) rotate(8)">
        <rect x={-26} y={-34} width={52} height={68} rx={7} fill="#3C4442" />
        <rect x={-18} y={-26} width={36} height={28} rx={3} fill="#8CE3B0" opacity={0.85} />
        <circle cx={-8} cy={16} r={4} fill="#5A6360" />
        <circle cx={8} cy={16} r={4} fill="#5A6360" />
      </g>

      <rect x={-80} y={-80} width={2080} height={1160} fill="#4A2410" opacity={0.05} />
    </g>
  );
}

/* ────────────────────────────── scene ────────────────────────────── */

export type S04GenerationXProps = {
  seconds: number;
  withAudio?: boolean;
};

/**
 * S04 — Generation X (1965-1980).
 *
 * Narration windows from cue-scenes.json (scene-local seconds):
 *   0.0 – 18.3  who they are, and "I am one of them too"
 *   18.3 – 24.8 colour TV, landline, VCR, VCD
 *   24.8 – 30.9 the latest technology through to today
 *   31.1 – 37.5 school, college, higher education
 *   37.9 – 41.6 good job, salary, business
 *   42.2 – 47.3 smaller family, tradition plus technology
 *   47.3 – 50.3 hand-off to the millennials
 */
export function S04GenerationX({ withAudio = true }: S04GenerationXProps) {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const cueStart = analogCueStarts("S04", fps);
  const narrator = cueStart(3);
  const technology = cueStart(4);
  const education = cueStart(9);
  const employment = cueStart(10);
  const enterprise = cueStart(11);
  const family = cueStart(12);
  const departure = localSubsceneCue("S04-c").end;
  const departureSeconds = (TIMING.durationFrames - departure) / fps;
  const sticker = progressAtFrame(frame - narrator, {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });

  return (
    <SceneCanvas
      withAudio={withAudio}
      audioStartFrame={TIMING.startFrame}
      audioEndFrame={TIMING.endFrame}
    >
      {/* A — 1980 living room, title. */}
      <Sequence layout="none" name="S04 A — the colour TV years" from={0} durationInFrames={AT(9.6, fps)}>
        <LivingRoomScene seconds={9.6} />
        <SceneBeat seconds={9.6} fadeIn={0.35} fadeOut={0.45}>
          <GenerationTitle
            name="Generation X"
            years="1965 – 1980"
            tamil="எக்ஸ் தலைமுறை"
            startDelay={0.85}
            exitAt={7.1}
            align="center"
            x={1045}
            y={214}
            scale={0.96}
            titleSize={70}
            tone="light"
            accent="#F2A456"
            accentDeep="#8E3E22"
            scrim="#1A0E08"
            scrimOpacity={0.55}
            celebratory
            subtitle="THE COLOUR TELEVISION YEARS"
          />
          <Caption
            tamil="காலப் பயணம்"
            english="THE TIME MACHINE LANDS IN A LIVING ROOM"
            x={96}
            y={984}
            width={880}
            progress={progressAtFrame(secondsToFrames(2.7, fps), { duration: secondsToFrames(0.7, fps) })}
          />
        </SceneBeat>
      </Sequence>

      {/* B — "I am one of them too". */}
      <Sequence layout="none" name="S04 B — one of them too" from={AT(9.4, fps)} durationInFrames={technology - AT(9.4, fps)}>
        <LivingRoomScene seconds={9.1} cameraScale={1.13} cameraX={-150} cameraY={-52} point={1} />
        <SceneBeat seconds={9.1} fadeIn={0.45} fadeOut={0.45}>
          <g opacity={sticker}>
            <g transform="translate(1200 250) rotate(-3)">
              <rect x={-16} y={-52} width={392} height={104} rx={10} fill="#F7E7C8" />
              <rect x={-16} y={-52} width={392} height={104} rx={10} fill="none" stroke="#8E3E22" strokeWidth={3} />
              <text x={16} y={-14} fontSize={26} fill="#7E3A1C" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
                நான்கூட இந்த
              </text>
              <text x={16} y={24} fontSize={26} fill="#7E3A1C" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
                தலைமுறைதாங்க!
              </text>
            </g>
            <path d="M1250 356 q-40 60 -96 86" fill="none" stroke="#F7E7C8" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          </g>
          <Caption
            tamil="எல்லா மாற்றங்களையும் பார்த்த தலைமுறை"
            english="THE GENERATION THAT SAW EVERY CHANGE"
            x={96}
            y={984}
            width={960}
            size={27}
            progress={progressAtFrame(secondsToFrames(1.1, fps), { duration: secondsToFrames(0.7, fps) })}
          />
        </SceneBeat>
      </Sequence>

      {/* C — technology timeline. */}
      <Sequence layout="none" name="S04 C — technology timeline" from={technology} durationInFrames={education - technology}>
        <TechWall />
      </Sequence>

      {/* D — education to career. */}
      <Sequence layout="none" name="S04 D — education and work" from={education} durationInFrames={enterprise - education}>
        <CareerWorld workAt={employment - education} />
      </Sequence>

      <Sequence layout="none" name="S04 — growing a local business" from={enterprise} durationInFrames={family - enterprise}>
        <ArtworkShot assetId="GEN-04-CAREER-WORKSHOP" grade="home"
          camera={{ seconds: (family - enterprise) / fps, focusX: 0.58, zoomTo: 1.06 }}
          fallback={<CareerWorld workAt={0} />} />
        <Caption tamil="சொந்தத் தொழில்" english="BUILDING A BUSINESS" x={96} y={984} width={710} progress={1} />
      </Sequence>

      {/* E — smaller family, tradition plus technology. */}
      <Sequence layout="none" name="S04 E — home, tradition, technology" from={family} durationInFrames={departure - family}>
        <TraditionScene seconds={(departure - family) / fps} />
        <SceneBeat seconds={(departure - family) / fps} fadeIn={0.45} fadeOut={0.4}>
          <Caption
            tamil="அளவான குடும்பம் · பாரம்பரியமும் தொழில்நுட்பமும்"
            english="A SMALLER FAMILY, TRADITION MEETS TECHNOLOGY"
            x={96}
            y={984}
            width={1080}
            size={26}
            progress={progressAtFrame(secondsToFrames(0.4, fps), { duration: secondsToFrames(0.7, fps) })}
          />
        </SceneBeat>
      </Sequence>

      {/* F — hand-off to 1981 and the millennials. */}
      <Sequence layout="none" name="S04 F — 1981" from={departure} durationInFrames={TIMING.durationFrames - departure}>
        <TraditionScene seconds={departureSeconds} />
        <TimeMachineTransition
          seconds={departureSeconds}
          startYear={1980}
          endYear={1981}
          cx={960}
          cy={452}
          rx={198}
          ry={148}
          portalDelay={0.3}
          portalDuration={2.2}
          intensity={1}
          yearX={960}
          yearY={828}
          yearScale={0.72}
          yearDelay={0.85}
          yearDuration={1.5}
          label="NEXT"
          seamColor="#F5C98B"
        />
      </Sequence>
    </SceneCanvas>
  );
}

/* Tiny wrappers keep each beat's animated room read from its own local frame. */
function LivingRoomScene({
  seconds,
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  point = 0,
}: {
  seconds: number;
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  point?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const screen = t < seconds * 0.62 ? "bars" : "serial";
  return (
    <ArtworkShot assetId="GEN-04-HOME-BG" grade="home"
      camera={{ seconds, focusX: point ? 0.78 : 0.57, focusY: 0.52, zoomFrom: point ? 1.045 : 1, zoomTo: point ? 1.14 : 1.045 }}
      fallback={<LivingRoom t={t} cameraScale={cameraScale} cameraX={cameraX} cameraY={cameraY} point={point} screen={screen} />}>
      <PlateScreen color="#d1e8fa" points="1429,375 1598,347 1600,549 1432,551">
        {screen === "bars" && <ColourBars x={1419} y={346} w={184} h={216} opacity={0.48} />}
      </PlateScreen>
    </ArtworkShot>
  );
}

function TraditionScene({ seconds }: { seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const push = 1 + progressAtFrame(frame, { duration: secondsToFrames(seconds, fps) }) * 0.04;
  return (
    <g transform={`translate(${960 - 960 * push} ${540 - 540 * push}) scale(${push})`}>
      <TraditionRoom t={t} />
    </g>
  );
}

