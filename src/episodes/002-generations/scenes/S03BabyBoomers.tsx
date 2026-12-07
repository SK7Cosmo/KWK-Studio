import type { ReactNode } from "react";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../../theme/tamilFonts";
import { progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { GenerationBadge, GenerationTitle } from "../components/GenerationTitle";
import { PeriodFigure } from "../components/PeriodFigure";
import { SceneBeat, SceneCanvas } from "../components/SceneCanvas";
import { TimeMachineTransition } from "../components/TimeMachineTransition";
import { localSubsceneCue, sceneTiming } from "../timing";
import { analogCueStarts } from "../audio-sync/analog-cues";
import { ArtworkBox, ArtworkShot, PlateScreen } from "../components/AnalogArtwork";

const TIMING = sceneTiming("S03");
const AT = (seconds: number, fps: number) => secondsToFrames(seconds, fps);

const PALETTE = {
  skyTop: "#D98E3A",
  skyMid: "#EFB965",
  skyLow: "#F8DDA6",
  sun: "#FFE1A0",
  cream: "#F9EBCD",
  parchment: "#F2DCAE",
  brass: "#C98A3C",
  brassDeep: "#8C5620",
  mustard: "#D9A23E",
  mustardDeep: "#A96E22",
  amber: "#B9702A",
  ink: "#2E1A0D",
  inkSoft: "#5A3A22",
  teal: "#3F6E68",
  tealDeep: "#24443F",
  copper: "#A9572F",
  brick: "#8C4A2A",
  wood: "#6B4021",
  woodLight: "#9C6A3A",
  night: "#24130B",
  lamp: "#FFC873",
} as const;

/* ────────────────────────────── caption ────────────────────────────── */

function Caption({
  tamil,
  english,
  progress,
  x = 96,
  y = 978,
  width = 800,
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
      <rect x={-20} y={-58} width={width} height={108} rx={14} fill="#1C0F08" opacity={0.66} />
      <rect x={-20} y={-58} width={width} height={108} rx={14} fill="none" stroke={PALETTE.brass} strokeWidth={1.2} opacity={0.55} />
      <circle cx={2} cy={-20} r={5} fill={PALETTE.brass} />
      <text x={22} y={-8} fontSize={size} fill="#FBEED4" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
        {tamil}
      </text>
      <text x={0} y={30} fontSize={12.5} fill="#DDB878" fontFamily="Arial, sans-serif" letterSpacing={3}>
        {english}
      </text>
    </g>
  );
}

/* ────────────────────────────── period town ────────────────────────────── */

function Sunburst({ cx, cy, radius, color, count = 18, rotation = 0, opacity = 0.2 }: {
  cx: number;
  cy: number;
  radius: number;
  color: string;
  count?: number;
  rotation?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, ray) => {
        const angle = (ray / count) * 360 + rotation;
        return (
          <line
            key={ray}
            x1={cx + Math.cos((angle * Math.PI) / 180) * radius * 0.34}
            y1={cy + Math.sin((angle * Math.PI) / 180) * radius * 0.34}
            x2={cx + Math.cos((angle * Math.PI) / 180) * radius}
            y2={cy + Math.sin((angle * Math.PI) / 180) * radius}
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function Bus({ x, y, wheel }: { x: number; y: number; wheel: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={140} cy={122} rx={190} ry={18} fill="#5A3018" opacity={0.28} />
      <rect x={0} y={0} width={300} height={104} rx={14} fill="#C86E2A" />
      <rect x={6} y={6} width={288} height={18} rx={8} fill="#F5E3BE" opacity={0.9} />
      <rect x={0} y={52} width={300} height={10} fill={PALETTE.mustardDeep} opacity={0.7} />
      {[0, 1, 2, 3].map((win) => (
        <rect key={win} x={16 + win * 70} y={28} width={54} height={20} rx={4} fill="#2F4A45" opacity={0.86} />
      ))}
      <rect x={14} y={72} width={58} height={20} rx={3} fill="#F8E7C2" />
      <text x={43} y={87} textAnchor="middle" fontSize={12} fill={PALETTE.ink} fontFamily="Arial, sans-serif" fontWeight="bold">
        1964
      </text>
      <circle cx={64} cy={106} r={22} fill="#3A2418" />
      <circle cx={64} cy={106} r={9} fill="#C9A05C" />
      <circle cx={236} cy={106} r={22} fill="#3A2418" />
      <circle cx={236} cy={106} r={9} fill="#C9A05C" />
      {Array.from({ length: 6 }, (_, spoke) => (
        <line
          key={spoke}
          x1={64}
          y1={106}
          x2={64 + Math.cos((spoke / 6 + wheel) * Math.PI * 2) * 17}
          y2={106 + Math.sin((spoke / 6 + wheel) * Math.PI * 2) * 17}
          stroke="#7A5A34"
          strokeWidth={2}
        />
      ))}
      <path d="M0 24 q-16 12 -14 30" fill="none" stroke="#5A3018" strokeWidth={3} opacity={0.5} />
      <path d="M300 68 q18 -4 22 -18" fill="none" stroke="#5A3018" strokeWidth={3} opacity={0.5} />
    </g>
  );
}

function Rickshaw({ x, y, wheel }: { x: number; y: number; wheel: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={30} cy={62} rx={64} ry={10} fill="#5A3018" opacity={0.26} />
      <path d="M-14 30 Q-18 -6 6 -16 L40 -14 L44 30 Z" fill="#3F6E68" />
      <path d="M-14 30 L44 30 L40 44 L-10 44 Z" fill="#2E4F4A" />
      <circle cx={-22} cy={52} r={20} fill="none" stroke="#3A2418" strokeWidth={5} />
      <circle cx={40} cy={52} r={20} fill="none" stroke="#3A2418" strokeWidth={5} />
      {Array.from({ length: 7 }, (_, spoke) => (
        <line
          key={spoke}
          x1={-22}
          y1={52}
          x2={-22 + Math.cos((spoke / 7 + wheel) * Math.PI * 2) * 15}
          y2={52 + Math.sin((spoke / 7 + wheel) * Math.PI * 2) * 15}
          stroke="#6B4A2E"
          strokeWidth={1.6}
        />
      ))}
      <path d="M44 30 L66 -18 L96 20 L66 34" fill="none" stroke="#3A2418" strokeWidth={4} strokeLinecap="round" />
      <circle cx={104} cy={26} r={14} fill="none" stroke="#3A2418" strokeWidth={4} />
      <path d="M96 20 L104 26 L112 20" fill="none" stroke="#3A2418" strokeWidth={2} />
    </g>
  );
}

function TownWorld({ seconds }: { seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const push = 1 + progressAtFrame(frame, { duration: secondsToFrames(seconds, fps) }) * 0.05;

  return (
    <g transform={`translate(${960 - 960 * push} ${540 - 540 * push}) scale(${push})`}>
      <defs>
        <linearGradient id="s03-town-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.skyTop} />
          <stop offset="52%" stopColor={PALETTE.skyMid} />
          <stop offset="100%" stopColor={PALETTE.skyLow} />
        </linearGradient>
        <linearGradient id="s03-road" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C68243" />
          <stop offset="100%" stopColor="#A9662F" />
        </linearGradient>
        <radialGradient id="s03-town-sun">
          <stop offset="0%" stopColor="#FFF6DB" />
          <stop offset="46%" stopColor={PALETTE.sun} />
          <stop offset="100%" stopColor="#F0B45E" stopOpacity="0" />
        </radialGradient>
        <pattern id="s03-halftone" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#7A4A22" opacity="0.28" />
        </pattern>
      </defs>

      <rect x={-140} y={-120} width={2200} height={1320} fill="url(#s03-town-sky)" />
      <circle cx={1490} cy={210} r={260} fill="url(#s03-town-sun)" opacity={0.8} />
      <circle cx={1490} cy={210} r={92} fill="#FFEEC4" opacity={0.95} />
      <Sunburst cx={1490} cy={210} radius={330} color="#FFDF9C" count={20} rotation={t * 2} opacity={0.16} />

      {/* skyline */}
      <g opacity={0.9}>
        <rect x={-40} y={438} width={210} height={200} fill="#B47137" />
        <rect x={170} y={406} width={150} height={232} fill="#A96632" />
        <rect x={320} y={452} width={190} height={186} fill="#BE7B3E" />
        <rect x={510} y={420} width={130} height={218} fill="#A96632" />
        <rect x={640} y={466} width={210} height={172} fill="#B47137" />
        <rect x={850} y={430} width={160} height={208} fill="#A96632" />
        <rect x={1010} y={456} width={220} height={182} fill="#BE7B3E" />
        <rect x={1230} y={414} width={150} height={224} fill="#A96632" />
        <rect x={1380} y={448} width={220} height={190} fill="#B47137" />
        <rect x={1600} y={420} width={180} height={218} fill="#A96632" />
        <rect x={1780} y={452} width={180} height={186} fill="#BE7B3E" />

        {/* temple tower */}
        <g transform="translate(1190 468)">
          <rect x={-42} y={28} width={84} height={76} fill="#9C6434" />
          <path d="M-52 28 L0 -96 L52 28 Z" fill="#B4783E" />
          <path d="M-38 28 L0 -70 L38 28 Z" fill="#A96A34" />
          <path d="M-24 28 L0 -42 L24 28 Z" fill="#95602F" />
          <rect x={-4} y={-114} width={8} height={24} fill="#7E4E26" />
        </g>

        {/* water tank */}
        <g transform="translate(1660 430)" opacity={0.95}>
          <rect x={-5} y={12} width={6} height={76} fill="#8A5730" />
          <rect x={64} y={12} width={6} height={76} fill="#8A5730" />
          <rect x={-16} y={-14} width={82} height={28} rx={6} fill="#C78A44" />
          <ellipse cx={25} cy={-14} rx={41} ry={9} fill="#D99E55" />
        </g>
      </g>

      {/* road and pavement */}
      <rect x={-140} y={660} width={2200} height={80} fill="#E3C089" />
      <rect x={-140} y={740} width={2200} height={420} fill="url(#s03-road)" />
      <rect x={-140} y={752} width={2200} height={7} fill="#F6E0B2" opacity={0.7} />
      {[0, 1, 2, 3, 4, 5].map((dash) => (
        <rect key={dash} x={-80 + dash * 390 + ((t * 18) % 390)} y={890} width={150} height={12} rx={6} fill="#F4DAA8" opacity={0.45} />
      ))}
      <rect x={-140} y={740} width={2200} height={420} fill="url(#s03-halftone)" opacity={0.5} />

      {/* left radio shop */}
      <g transform="translate(46 356)">
        <rect x={0} y={0} width={412} height={392} fill="#E0B06A" />
        <rect x={0} y={0} width={412} height={26} fill="#8C5620" />
        <rect x={0} y={26} width={412} height={54} fill="#C98A3C" />
        <text x={24} y={58} fontSize={25} fill="#2E1A0D" fontFamily="Georgia, serif" fontWeight="bold" letterSpacing={2}>
          RADIO HOUSE
        </text>
        <text x={252} y={58} fontSize={22} fill="#4A2A14" fontFamily={tamilFonts.sans} lang="ta">
          வானொலி
        </text>
        <rect x={26} y={104} width={198} height={180} fill="#33201A" />
        <rect x={36} y={114} width={178} height={160} fill="#4A2E22" />
        {[0, 1, 2].map((radio) => (
          <g key={radio} transform={`translate(${52 + radio * 56} ${142 + (radio % 2) * 46})`}>
            <rect x={0} y={0} width={46} height={64} rx={5} fill="#8A5A30" />
            <rect x={5} y={6} width={26} height={40} rx={2} fill="#3A2418" />
            <circle cx={37} cy={16} r={4} fill="#D9B06A" />
            <circle cx={37} cy={28} r={4} fill="#D9B06A" />
          </g>
        ))}
        <rect x={250} y={104} width={136} height={180} fill="#3F6E68" />
        <rect x={262} y={118} width={112} height={120} fill="#2E4F4A" />
        <text x={316} y={186} textAnchor="middle" fontSize={30} fill="#F5DCA8" fontFamily="Georgia, serif">
          64
        </text>
        <text x={316} y={216} textAnchor="middle" fontSize={11} fill="#E7C489" fontFamily="Arial, sans-serif" letterSpacing={2}>
          IN TOWN
        </text>
        <rect x={250} y={250} width={136} height={34} fill="#D9A23E" />
        <text x={318} y={273} textAnchor="middle" fontSize={12} fill="#3A2418" fontFamily="Arial, sans-serif" letterSpacing={2}>
          REPAIRS
        </text>
        <rect x={26} y={316} width={364} height={76} fill="#8A5730" />
        <rect x={40} y={330} width={336} height={48} fill="#A9703C" />
        {[0, 1, 2, 3].map((panel) => (
          <line key={panel} x1={40 + panel * 84} y1={330} x2={40 + panel * 84} y2={378} stroke="#7A4A22" strokeWidth={2} opacity={0.4} />
        ))}
      </g>

      {/* right coffee hotel */}
      <g transform="translate(1420 380)">
        <rect x={0} y={0} width={440} height={368} fill="#D9A04F" />
        <rect x={0} y={0} width={440} height={24} fill="#7E461C" />
        <rect x={0} y={24} width={440} height={52} fill="#B9702A" />
        <text x={24} y={60} fontSize={24} fill="#FBE9C6" fontFamily="Georgia, serif" fontWeight="bold" letterSpacing={2}>
          COFFEE HOUSE
        </text>
        {Array.from({ length: 8 }, (_, stripe) => (
          <path key={stripe} d={`M${stripe * 58} 84 l29 0 l-8 46 l-29 0 Z`} fill={stripe % 2 === 0 ? "#F5E3BE" : "#3F6E68"} />
        ))}
        <rect x={22} y={142} width={396} height={168} fill="#4A2E1E" />
        <rect x={40} y={160} width={160} height={132} fill="#2E4F4A" />
        <text x={120} y={236} textAnchor="middle" fontSize={38} fill="#F5DCA8" fontFamily={tamilFonts.serif} lang="ta">
          காபி
        </text>
        <rect x={222} y={160} width={176} height={132} fill="#E8C98C" />
        {[0, 1, 2].map((table) => (
          <g key={table} transform={`translate(${238 + (table % 2) * 84} ${186 + Math.floor(table / 2) * 52})`}>
            <ellipse cx={24} cy={28} rx={26} ry={7} fill="#8A5730" />
            <rect x={22} y={28} width={4} height={18} fill="#7A4A22" />
            <circle cx={24} cy={24} r={4} fill="#3A2418" />
          </g>
        ))}
        <rect x={22} y={322} width={396} height={46} fill="#8A5730" />
        <text x={220} y={352} textAnchor="middle" fontSize={13} fill="#F2D8A6" fontFamily="Arial, sans-serif" letterSpacing={3}>
          EST. 1952
        </text>
      </g>

      {/* cinema poster */}
      <g transform="translate(690 470)">
        <rect x={0} y={0} width={140} height={232} fill="#F0D6A2" stroke="#8A5730" strokeWidth={3} />
        <rect x={8} y={8} width={124} height={152} fill={PALETTE.tealDeep} />
        <circle cx={70} cy={58} r={22} fill="#F0C98C" />
        <path d="M40 102 Q70 76 100 102 L100 160 L40 160 Z" fill="#C98A3C" />
        <text x={70} y={182} textAnchor="middle" fontSize={15} fill="#4A2A14" fontFamily={tamilFonts.sans} fontWeight="bold" lang="ta">
          திரைப்படம்
        </text>
        <text x={70} y={210} textAnchor="middle" fontSize={11} fill="#7A4A22" fontFamily="Arial, sans-serif" letterSpacing={2}>
          NOW SHOWING
        </text>
      </g>

      {/* street life */}
      <Bus x={1030} y={640} wheel={t * 1.2} />
      <Rickshaw x={730} y={796} wheel={t * 1.8} />
      <PeriodFigure x={470} y={840} scale={1.05} pose="walk" legPhase={t * 4} top="#F4E8D0" bottom="#4A3A2A" veshti moustache />
      <PeriodFigure x={560} y={856} scale={0.98} facing={-1} pose="walk" legPhase={t * 4 + 1} saree top="#C96B3C" bottom="#3F6E68" />
      <PeriodFigure x={1450} y={842} scale={1.02} pose="stand" top="#E9DCC0" bottom="#3A2A20" moustache />
      <PeriodFigure x={1560} y={860} scale={1.05} facing={-1} pose="walk" legPhase={t * 3.4} saree top="#D9A23E" bottom="#8C4A2A" />
      <PeriodFigure x={900} y={880} scale={0.62} pose="child" top="#F0D6A2" bottom="#A9572F" />

      {/* foreground texture */}
      {Array.from({ length: 22 }, (_, mote) => (
        <circle
          key={mote}
          cx={seededUnit(71, mote) * 1960 - 20 + Math.sin(t * 0.4 + mote) * 20}
          cy={120 + seededUnit(72, mote) * 520}
          r={1.4 + seededUnit(73, mote) * 2}
          fill="#FFF1C8"
          opacity={0.3}
        />
      ))}
      <rect x={-140} y={-120} width={2200} height={1320} fill="#4A2410" opacity={0.05} />
    </g>
  );
}

/* ────────────────────────────── uncle interior ────────────────────────────── */

function WallClock({ x, y, t }: { x: number; y: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={54} fill="#7A4A22" />
      <circle r={46} fill="#F2DCB0" />
      <circle r={46} fill="none" stroke="#C98A3C" strokeWidth={3} />
      {Array.from({ length: 12 }, (_, tick) => {
        const angle = (tick / 12) * Math.PI * 2;
        return <line key={tick} x1={Math.cos(angle) * 36} y1={Math.sin(angle) * 36} x2={Math.cos(angle) * 43} y2={Math.sin(angle) * 43} stroke="#6B4021" strokeWidth={2} />;
      })}
      <line x1={0} y1={0} x2={Math.cos(t * 0.5) * 26} y2={Math.sin(t * 0.5) * 26} stroke="#3A2418" strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.cos(t * 0.08 + 1) * 34} y2={Math.sin(t * 0.08 + 1) * 34} stroke="#3A2418" strokeWidth={3} strokeLinecap="round" />
      <circle r={5} fill="#C98A3C" />
      <line x1={0} y1={-54} x2={0} y2={-78} stroke="#6B4021" strokeWidth={3} />
      <circle cx={0} cy={-82} r={4} fill="#6B4021" />
    </g>
  );
}

function UncleRoom() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const talk = Math.sin(t * 3.2) * 0.5 + 0.5;
  const laugh = Math.sin(t * 4.1) * 3;
  const lamp = 0.72 + Math.sin(frame * 0.17) * 0.1;

  return (
    <g>
      <defs>
        <linearGradient id="s03-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E0A94F" />
          <stop offset="72%" stopColor="#CE9440" />
          <stop offset="100%" stopColor="#B87B32" />
        </linearGradient>
        <linearGradient id="s03-floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A5730" />
          <stop offset="100%" stopColor="#5E3A1E" />
        </linearGradient>
        <radialGradient id="s03-lamp-glow">
          <stop offset="0%" stopColor={PALETTE.lamp} stopOpacity="0.42" />
          <stop offset="100%" stopColor={PALETTE.lamp} stopOpacity="0" />
        </radialGradient>
        <pattern id="s03-wainscot" width="60" height="60" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="60" stroke="#5A3418" strokeWidth="2" opacity="0.4" />
        </pattern>
      </defs>

      <rect x={-40} y={-40} width={2000} height={840} fill="url(#s03-wall)" />
      <rect x={-40} y={624} width={2000} height={92} fill="#7A4A22" />
      <rect x={-40} y={624} width={2000} height={92} fill="url(#s03-wainscot)" />
      <rect x={-40} y={716} width={2000} height={400} fill="url(#s03-floor)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((board) => (
        <line key={board} x1={-40 + board * 280} y1={716} x2={-180 + board * 320} y2={1080} stroke="#4A2C16" strokeWidth={3} opacity={0.36} />
      ))}

      {/* evening window */}
      <g transform="translate(96 148)">
        <rect x={0} y={0} width={300} height={330} fill="#4A2F1A" />
        <rect x={14} y={14} width={272} height={302} fill="#3A615C" />
        <rect x={14} y={14} width={272} height={150} fill="#C97C45" opacity={0.5} />
        <circle cx={210} cy={96} r={40} fill="#F5C978" opacity={0.7} />
        <path d="M14 210 Q80 168 150 204 Q220 168 286 206 L286 316 L14 316 Z" fill="#2E4F4A" opacity={0.7} />
        <line x1={150} y1={14} x2={150} y2={316} stroke="#4A2F1A" strokeWidth={10} />
        <line x1={14} y1={166} x2={286} y2={166} stroke="#4A2F1A" strokeWidth={10} />
        <rect x={-10} y={324} width={320} height={16} fill="#E3C089" />
        <path d="M-18 0 q-34 60 -18 130 q22 -64 30 -130 Z" fill="#C96B3C" opacity={0.92} />
        <path d="M318 0 q34 60 18 130 q-22 -64 -30 -130 Z" fill="#C96B3C" opacity={0.92} />
      </g>

      {/* framed family photographs */}
      {[
        { x: 470, y: 156, w: 120, h: 148, tilt: -2 },
        { x: 610, y: 138, w: 152, h: 116, tilt: 1.5 },
        { x: 786, y: 162, w: 106, h: 132, tilt: -1 },
      ].map((photo, index) => (
        <g key={index} transform={`translate(${photo.x} ${photo.y}) rotate(${photo.tilt})`}>
          <rect x={0} y={0} width={photo.w} height={photo.h} fill="#6B4021" />
          <rect x={8} y={8} width={photo.w - 16} height={photo.h - 16} fill="#F2DCB0" />
          <rect x={14} y={14} width={photo.w - 28} height={photo.h - 46} fill="#B98A54" />
          <circle cx={photo.w / 2} cy={photo.h * 0.34} r={16} fill="#E8C79A" />
          <path d={`M${photo.w / 2 - 26} ${photo.h - 40} q26 -34 52 0`} fill="#8A5730" />
          <circle cx={photo.w / 2} cy={photo.h - 18} r={3} fill="#6B4021" />
        </g>
      ))}

      <WallClock x={1010} y={222} t={t} />

      {/* radio shelf */}
      <g transform="translate(1136 180)">
        <rect x={0} y={116} width={250} height={13} fill="#6B4021" />
        <rect x={16} y={129} width={10} height={34} fill="#5A3418" />
        <rect x={224} y={129} width={10} height={34} fill="#5A3418" />
        <rect x={24} y={44} width={202} height={72} rx={8} fill="#8A5A30" />
        <rect x={34} y={54} width={108} height={52} rx={4} fill="#3A2418" />
        {Array.from({ length: 7 }, (_, slat) => (
          <line key={slat} x1={40} y1={62 + slat * 6} x2={136} y2={62 + slat * 6} stroke="#B98A54" strokeWidth={2.4} opacity={0.55} />
        ))}
        <circle cx={168} cy={72} r={10} fill="#D9B06A" stroke="#4A2E1E" strokeWidth={2} />
        <circle cx={198} cy={72} r={10} fill="#D9B06A" stroke="#4A2E1E" strokeWidth={2} />
        <text x={168} y={104} textAnchor="middle" fontSize={9} fill="#F2D8A6" fontFamily="Arial, sans-serif" letterSpacing={3}>
          RADIO
        </text>
      </g>

      {/* tube light */}
      <g transform="translate(1200 24)">
        <rect x={0} y={0} width={420} height={10} rx={5} fill="#FFF3D4" opacity={0.9} />
        <rect x={0} y={-6} width={420} height={6} rx={3} fill="#8A5730" />
        <ellipse cx={210} cy={40} rx={260} ry={60} fill={PALETTE.lamp} opacity={0.1} />
      </g>

      {/* ceiling fan */}
      <g transform="translate(760 26)">
        <rect x={-4} y={0} width={8} height={54} fill="#5A3418" />
        <g transform={`rotate(${t * 42})`}>
          {[0, 120, 240].map((angle) => (
            <ellipse key={angle} cx={46} cy={0} rx={46} ry={9} fill="#8A5730" opacity={0.72} transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r={9} fill="#C98A3C" />
        <circle r={3.5} fill="#5A3418" />
      </g>

      {/* cane sofa and family */}
      <g transform="translate(1090 660)">
        <rect x={0} y={0} width={520} height={168} rx={22} fill="#3F6E68" />
        <rect x={16} y={16} width={488} height={54} rx={16} fill="#4C7E76" />
        <rect x={0} y={150} width={520} height={26} rx={10} fill="#8C5620" />
        {[0, 1, 2].map((leg) => (
          <rect key={leg} x={22 + leg * 230} y={176} width={14} height={30} fill="#5A3418" />
        ))}
        <path d="M24 16 q60 -34 120 0" fill="none" stroke="#2E4F4A" strokeWidth={2} opacity={0.5} />
        <path d="M376 16 q60 -34 120 0" fill="none" stroke="#2E4F4A" strokeWidth={2} opacity={0.5} />
      </g>
      <PeriodFigure x={1156} y={836} scale={2.0} pose="sit" saree top="#C96B3C" bottom="#8C4A2A" headTilt={laugh * 0.6} />
      <PeriodFigure x={1322} y={834} scale={2.05} pose="sit" top="#E9DCC0" bottom="#3A2A20" moustache headTilt={-laugh * 0.5} />
      <PeriodFigure x={1486} y={838} scale={1.95} pose="sit" saree top="#D9A23E" bottom="#3F6E68" headTilt={laugh * 0.7} />
      <PeriodFigure x={1016} y={962} scale={1.05} pose="child" top="#F0D6A2" bottom="#A9572F" headTilt={laugh} />

      {/* low wooden chair and uncle */}
      <g transform="translate(496 780)">
        <rect x={0} y={62} width={188} height={54} rx={8} fill="#8A5730" />
        <rect x={12} y={68} width={164} height={42} rx={5} fill="#B98A54" />
        {[0, 1, 2, 3, 4].map((slat) => (
          <line key={slat} x1={24 + slat * 32} y1={70} x2={24 + slat * 32} y2={108} stroke="#8A5730" strokeWidth={2} opacity={0.6} />
        ))}
        <rect x={-16} y={112} width={220} height={20} rx={8} fill="#7A4A22" />
        <rect x={4} y={132} width={14} height={54} fill="#5A3418" />
        <rect x={182} y={132} width={14} height={54} fill="#5A3418" />
        <rect x={-16} y={84} width={18} height={32} rx={5} fill="#7A4A22" />
        <rect x={186} y={84} width={18} height={32} rx={5} fill="#7A4A22" />
      </g>
      <ellipse cx={590} cy={912} rx={112} ry={16} fill="#3A2418" opacity={0.28} />
      <PeriodFigure
        x={590}
        y={902}
        scale={2.8}
        pose="sit"
        top="#F6EBD4"
        bottom="#F0E2C4"
        veshti
        grey
        moustache
        armRaise={16 + talk * 26}
        headTilt={Math.sin(t * 2.4) * 4}
      />

      {/* coffee table */}
      <g transform="translate(850 856)">
        <ellipse cx={0} cy={70} rx={150} ry={16} fill="#3A2418" opacity={0.22} />
        <rect x={-140} y={0} width={280} height={16} rx={7} fill="#8C5620" />
        <rect x={-118} y={16} width={10} height={54} fill="#6B4021" />
        <rect x={108} y={16} width={10} height={54} fill="#6B4021" />
        {[0, 1, 2].map((cup) => (
          <g key={cup} transform={`translate(${-78 + cup * 72} -10)`}>
            <path d="M-12 0 L12 0 L10 26 L-10 26 Z" fill="#E8C98C" />
            <path d="M-12 0 L12 0 L11 5 L-11 5 Z" fill="#B98A54" />
            <path d="M-8 -2 q8 -8 16 0" fill="none" stroke="#F5E3BE" strokeWidth={2} opacity={0.6} />
          </g>
        ))}
      </g>

      {/* speech bubble */}
      <g transform={`translate(600 ${540 - talk * 6})`} opacity={0.95}>
        <path d="M0 0 L330 0 Q352 0 352 22 L352 104 Q352 126 330 126 L104 126 L96 236 L74 126 L22 126 Q0 126 0 104 Z" fill="#F8E9C8" />
        <path d="M0 0 L330 0 Q352 0 352 22 L352 104 Q352 126 330 126 L104 126 L96 236 L74 126 L22 126 Q0 126 0 104 Z" fill="none" stroke="#8C5620" strokeWidth={3} />
        <text x={24} y={50} fontSize={24} fill="#4A2A14" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
          அந்தக் காலத்துல...
        </text>
        <text x={24} y={88} fontSize={18} fill="#7A4A22" fontFamily={tamilFonts.sans} lang="ta">
          நாங்கள் நடந்து போன கதை!
        </text>
        <circle cx={304} cy={44} r={7} fill="#C96B3C" />
        <circle cx={322} cy={44} r={4} fill="#D9A23E" />
      </g>

      {/* laughter */}
      {[0, 1, 2].map((laughMark) => (
        <text
          key={laughMark}
          x={1012 + laughMark * 40}
          y={620 - laughMark * 26 + Math.sin(t * 4 + laughMark) * 5}
          fontSize={23 + laughMark * 4}
          fill="#8C4A2A"
          fontFamily={tamilFonts.sans}
          fontWeight="bold"
          opacity={0.5}
          lang="ta"
        >
          ஹா
        </text>
      ))}

      {/* rug */}
      <ellipse cx={780} cy={952} rx={300} ry={54} fill="#3F6E68" opacity={0.22} />
      <ellipse cx={780} cy={952} rx={270} ry={42} fill="none" stroke="#F2DCAE" strokeWidth={3} opacity={0.28} strokeDasharray="10 8" />

      <ellipse cx={610} cy={700} rx={420} ry={300} fill="url(#s03-lamp-glow)" opacity={0.5 * lamp} />
    </g>
  );
}

/* ────────────────────────────── careers triptych ────────────────────────────── */

function CareerPanel({
  x,
  y,
  index,
  title,
  english,
  accent,
  assetId,
  emphasis,
  children,
}: {
  x: number;
  y: number;
  index: number;
  title: string;
  english: string;
  accent: string;
  assetId: string;
  emphasis: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = progressAtFrame(frame - secondsToFrames(0.45 + index * 0.42, fps), {
    duration: secondsToFrames(0.9, fps),
    easing: "outCubic",
  });
  const settle = progressAtFrame(frame - secondsToFrames(1.1 + index * 0.42, fps), {
    duration: secondsToFrames(1.2, fps),
    easing: "outCubic",
  });

  return (
    <g transform={`translate(${x} ${y + (1 - rise) * 120})`} opacity={rise}>
      <rect x={0} y={0} width={520} height={610} rx={10} fill="#F8E9C8" />
      <rect x={0} y={0} width={520} height={610} rx={10} fill="none" stroke="#8C5620" strokeWidth={2.5} />
      <rect x={-6} y={-6} width={532} height={622} rx={15} fill="none" stroke="#fff1c9" strokeWidth={4} opacity={emphasis * 0.95} />
      <rect x={0} y={0} width={520} height={86} rx={10} fill={accent} />
      <rect x={0} y={60} width={520} height={26} fill={accent} />
      <text x={24} y={34} fontSize={13} fill="#F8E9C8" fontFamily="Arial, sans-serif" letterSpacing={3}>
        0{index + 1}
      </text>
      <text x={24} y={68} fontSize={28} fill="#FFF4D8" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
        {title}
      </text>
      <text x={24} y={116} fontSize={12} fill="#8C5620" fontFamily="Arial, sans-serif" letterSpacing={2.6}>
        {english}
      </text>
      <g transform={`translate(0 ${(1 - settle) * 26})`} opacity={settle}>
        <ArtworkBox assetId={assetId} x={23} y={143} width={474} height={265} grade="town" />
        <g transform="translate(132 365) scale(.51)">{children}</g>
      </g>
      <circle cx={492} cy={42} r={7} fill="#F8E9C8" opacity={0.8} />
    </g>
  );
}

function CareersWorld({ bankAt, schoolAt }: { bankAt: number; schoolAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const caption = progressAtFrame(frame - secondsToFrames(2.4, fps), {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });

  const focusBank = progressAtFrame(frame - bankAt, { duration: AT(0.28, fps) });
  const focusSchool = progressAtFrame(frame - schoolAt, { duration: AT(0.28, fps) });
  const emphasis = [1 - focusBank, focusBank * (1 - focusSchool), focusSchool];

  return (
    <g>
      <defs>
        <linearGradient id="s03-careers-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8BE72" />
          <stop offset="52%" stopColor="#D9A24E" />
          <stop offset="100%" stopColor="#B97A34" />
        </linearGradient>
        <pattern id="s03-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="2.4" fill="#7A4A22" opacity="0.24" />
        </pattern>
        <radialGradient id="s03-panel-glow">
          <stop offset="0%" stopColor="#FFE7B2" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFE7B2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-careers-bg)" />
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-dots)" />
      <Sunburst cx={960} cy={430} radius={760} color="#F6D9A0" count={26} rotation={t * 3} opacity={0.18} />

      <text x={110} y={122} fontSize={19} fill="#6B3A14" fontFamily="Arial, sans-serif" letterSpacing={5}>
        1946 – 1964
      </text>
      <text x={110} y={188} fontSize={58} fill="#3A2110" fontFamily="Georgia, serif" fontWeight="bold">
        A secure life
      </text>
      <text x={112} y={220} fontSize={22} fill="#6B3A14" fontFamily={tamilFonts.sans} lang="ta">
        நல்ல வேலை · நல்ல வாழ்க்கை
      </text>
      <rect x={110} y={238} width={520} height={4} rx={2} fill="#8C5620" opacity={0.6} />

      <text x={1100} y={122} fontSize={15} fill="#6B3A14" fontFamily="Arial, sans-serif" letterSpacing={3}>
        GOVERNMENT · BANK · SCHOOL
      </text>
      <text x={1100} y={164} fontSize={21} fill="#4A2A14" fontFamily={tamilFonts.sans} lang="ta">
        மூன்று பாதைகள், ஒரே நம்பிக்கை
      </text>

      <CareerPanel x={110} y={280} index={0} assetId="GEN-03-WORK-GOVT-OFFICE" emphasis={emphasis[0]} title="அரசு வேலை" english="GOVERNMENT SERVICE" accent="#8C4A2A">
        <rect x={24} y={136} width={472} height={250} fill="#EAD3A4" opacity={0.5} />
        <rect x={60} y={330} width={400} height={16} rx={6} fill="#8A5730" />
        <rect x={84} y={346} width={14} height={110} fill="#6B4021" />
        <rect x={422} y={346} width={14} height={110} fill="#6B4021" />
        <rect x={108} y={196} width={168} height={118} rx={6} fill="#F8E9C8" stroke="#B98A54" strokeWidth={2} />
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <line x1={126} y1={226 + row * 26} x2={252} y2={226 + row * 26} stroke="#8A5730" strokeWidth={4} opacity={0.55} />
            <line x1={126} y1={238 + row * 26} x2={220} y2={238 + row * 26} stroke="#B98A54" strokeWidth={2} opacity={0.55} />
          </g>
        ))}
        <circle cx={390} cy={228} r={46} fill="none" stroke="#8C5620" strokeWidth={5} />
        <circle cx={390} cy={228} r={34} fill="none" stroke="#B98A54" strokeWidth={2} />
        <text x={390} y={238} textAnchor="middle" fontSize={22} fill="#8C5620" fontFamily={tamilFonts.serif} lang="ta">
          அரசு
        </text>
        <PeriodFigure x={318} y={322} scale={1.8} pose="sit" top="#F6EBD4" bottom="#4A3A2A" moustache />
        <g transform="translate(232 292) rotate(-18)">
          <rect x={0} y={0} width={54} height={20} rx={4} fill="#6B4021" />
          <rect x={-10} y={4} width={16} height={12} rx={2} fill="#3A2418" />
          <text x={28} y={15} textAnchor="middle" fontSize={9} fill="#F2D8A6" fontFamily="Arial, sans-serif">
            APPROVED
          </text>
        </g>
        <path d="M148 314 q18 -10 36 0" fill="none" stroke="#3A2418" strokeWidth={3} strokeLinecap="round" />
      </CareerPanel>

      <CareerPanel x={700} y={280} index={1} assetId="GEN-03-WORK-BANK" emphasis={emphasis[1]} title="வங்கி" english="BANK CLERK" accent="#3F6E68">
        <rect x={24} y={136} width={472} height={250} fill="#DCE4D2" opacity={0.5} />
        <circle cx={150} cy={248} r={88} fill="#8A5730" />
        <circle cx={150} cy={248} r={70} fill="#5E3A1E" />
        <circle cx={150} cy={248} r={44} fill="none" stroke="#D9B06A" strokeWidth={5} />
        {[0, 1, 2, 3].map((spoke) => {
          const angle = (spoke / 4) * Math.PI * 2 + t * 0.1;
          return <line key={spoke} x1={150 + Math.cos(angle) * 28} y1={248 + Math.sin(angle) * 28} x2={150 + Math.cos(angle) * 44} y2={248 + Math.sin(angle) * 44} stroke="#D9B06A" strokeWidth={4} />;
        })}
        <rect x={270} y={262} width={210} height={130} rx={6} fill="#F8E9C8" stroke="#8A5730" strokeWidth={2} />
        <path d="M270 262 L344 328 L410 262" fill="none" stroke="#8A5730" strokeWidth={3} />
        <path d="M270 392 L344 330 L420 392" fill="none" stroke="#8A5730" strokeWidth={2} opacity={0.6} />
        {[0, 1, 2].map((coin) => (
          <g key={coin} transform={`translate(${344 + coin * 34} 424)`}>
            <ellipse cx={0} cy={0} rx={17} ry={6} fill="#C98A3C" />
            <ellipse cx={0} cy={-4} rx={17} ry={6} fill="#E5B76A" />
            <circle cx={0} cy={-4} r={4} fill="#8C5620" opacity={0.6} />
          </g>
        ))}
        <rect x={44} y={398} width={86} height={10} rx={3} fill="#8A5730" />
        <PeriodFigure x={396} y={396} scale={1.5} pose="sit" top="#DCE4D2" bottom="#3A2A20" moustache />
      </CareerPanel>

      <CareerPanel x={1290} y={280} index={2} assetId="GEN-03-WORK-CLASSROOM" emphasis={emphasis[2]} title="ஆசிரியர்" english="SCHOOL TEACHER" accent="#A9572F">
        <rect x={34} y={140} width={452} height={232} fill="#33514A" />
        <rect x={34} y={140} width={452} height={232} fill="none" stroke="#8A5730" strokeWidth={8} />
        <text x={66} y={202} fontSize={42} fill="#F3E2BC" fontFamily={tamilFonts.serif} lang="ta">
          அ ஆ இ
        </text>
        <text x={66} y={264} fontSize={30} fill="#F3E2BC" fontFamily="Georgia, serif">
          2 + 2 = 4
        </text>
        <path d="M70 286 L270 286" stroke="#F3E2BC" strokeWidth={2} opacity={0.4} />
        <rect x={34} y={372} width={452} height={20} fill="#8A5730" />
        <PeriodFigure x={338} y={384} scale={1.8} pose="stand" top="#D9A23E" bottom="#4A3A2A" saree armRaise={28} />
        <line x1={382} y1={248} x2={448} y2={182} stroke="#6B4021" strokeWidth={4} strokeLinecap="round" />
        <text x={300} y={424} fontSize={13} fill="#6B4021" fontFamily="Arial, sans-serif" letterSpacing={2}>
          CLASS VI
        </text>
      </CareerPanel>

      <Caption tamil="அரசு வேலை · வங்கி · ஆசிரியர்" english="RESPECTED WORK, STEADY INCOME" progress={caption} width={760} />
    </g>
  );
}

/* ────────────────────────────── media leap ────────────────────────────── */

function Telegram({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 34})`} opacity={p}>
      <ellipse cx={0} cy={118} rx={128} ry={16} fill="#120904" opacity={0.4} />
      <rect x={-116} y={-120} width={232} height={232} rx={4} fill="#F2DCA0" />
      <rect x={-116} y={-120} width={232} height={232} rx={4} fill="none" stroke="#B98A54" strokeWidth={2} />
      <rect x={-116} y={-120} width={232} height={44} fill="#8C5620" />
      <text x={-100} y={-90} fontSize={24} fill="#F8E9C8" fontFamily={tamilFonts.serif} lang="ta">
        தந்தி
      </text>
      <text x={78} y={-92} fontSize={10} fill="#F8E9C8" fontFamily="Arial, sans-serif" letterSpacing={2}>
        TELEGRAM
      </text>
      {Array.from({ length: 6 }, (_, line) => (
        <g key={line}>
          <line x1={-96} y1={-52 + line * 24} x2={92} y2={-52 + line * 24} stroke="#8A5730" strokeWidth={2.4} opacity={0.5} />
          <line x1={-96} y1={-42 + line * 24} x2={40 + (line % 3) * 24} y2={-42 + line * 24} stroke="#B98A54" strokeWidth={1.6} opacity={0.5} />
        </g>
      ))}
      <g transform="rotate(-9)">
        <rect x={-34} y={50} width={96} height={34} rx={3} fill="none" stroke="#A9502F" strokeWidth={2.4} />
        <text x={14} y={73} textAnchor="middle" fontSize={12} fill="#A9502F" fontFamily="Arial, sans-serif" letterSpacing={1}>
          DELIVERED
        </text>
      </g>
      <rect x={62} y={-70} width={36} height={44} fill="#C96B3C" />
      <circle cx={80} cy={-48} r={9} fill="#8C4A2A" />
    </g>
  );
}

function RadioCabinet({ x, y, p, pulse }: { x: number; y: number; p: number; pulse: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 34})`} opacity={p}>
      <ellipse cx={0} cy={112} rx={142} ry={18} fill="#120904" opacity={0.44} />
      <rect x={-132} y={-108} width={264} height={212} rx={16} fill={`url(#s03-radio-wood)`} />
      <rect x={-120} y={-96} width={240} height={188} rx={12} fill="none" stroke="#D9A86A" strokeWidth={2} opacity={0.55} />
      <rect x={-104} y={-78} width={142} height={146} rx={8} fill="#2E1A10" />
      {Array.from({ length: 10 }, (_, slat) => (
        <line key={slat} x1={-96} y1={-68 + slat * 13} x2={30} y2={-68 + slat * 13} stroke="#8A5A30" strokeWidth={5} opacity={0.7} />
      ))}
      <rect x={54} y={-80} width={74} height={38} rx={4} fill="#E8C98C" />
      {Array.from({ length: 8 }, (_, tick) => (
        <line key={tick} x1={62 + tick * 8} y1={-74} x2={62 + tick * 8} y2={tick % 2 === 0 ? -60 : -65} stroke="#6B4021" strokeWidth={1.4} />
      ))}
      <line x1={60 + (Math.sin(pulse * 0.4) * 0.5 + 0.5) * 58} y1={-78} x2={60 + (Math.sin(pulse * 0.4) * 0.5 + 0.5) * 58} y2={-52} stroke="#A9502F" strokeWidth={2.6} />
      <circle cx={72} cy={-8} r={12} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      <circle cx={112} cy={-8} r={12} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      <circle cx={72} cy={30} r={12} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      <circle cx={112} cy={30} r={12} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      <text x={0} y={74} textAnchor="middle" fontSize={11} fill="#F2D8A6" fontFamily="Arial, sans-serif" letterSpacing={4}>
        VALVE RADIO
      </text>
      {[0, 1, 2, 3].map((ring) => {
        const wave = (pulse * 0.16 + ring / 4) % 1;
        return (
          <path
            key={ring}
            d={`M118 ${-92 + ring * 18} q${30 + wave * 70} ${12 + ring * 4} ${44 + wave * 96} ${44 + ring * 8}`}
            fill="none"
            stroke="#F2D8A6"
            strokeWidth={3}
            opacity={(1 - wave) * 0.32}
            strokeLinecap="round"
          />
        );
      })}
      <ellipse cx={0} cy={0} rx={230} ry={190} fill={`url(#s03-media-glow)`} opacity={0.45 * p} />
    </g>
  );
}

function Television({ x, y, p, t }: { x: number; y: number; p: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 34})`} opacity={p}>
      <ellipse cx={0} cy={130} rx={158} ry={18} fill="#120904" opacity={0.44} />
      <rect x={-138} y={-112} width={276} height={236} rx={22} fill="#6B4021" />
      <rect x={-126} y={-100} width={252} height={212} rx={16} fill="#3A2418" />
      <rect x={-110} y={-88} width={186} height={170} rx={26} fill="#1E1410" stroke="#C98A3C" strokeWidth={3} />
      <g clipPath="url(#s03-tv-clip)">
        <rect x={-110} y={-88} width={186} height={170} fill="#DCE4D2" />
        <rect x={-110} y={-20} width={186} height={102} fill="#8EA39A" />
        <circle cx={-24} cy={-8} r={22} fill="#4A2E1E" />
        <path d="M-58 34 Q-24 4 10 34 L10 82 L-58 82 Z" fill="#3F6E68" />
        <circle cx={54} cy={8} r={15} fill="#B98A54" />
        <path d="M34 40 q20 -22 40 0 L74 82 L34 82 Z" fill="#A9572F" />
        {Array.from({ length: 14 }, (_, line) => (
          <line key={line} x1={-110} y1={-88 + line * 12 + ((t * 26) % 12)} x2={76} y2={-88 + line * 12 + ((t * 26) % 12)} stroke="#2E1A10" strokeWidth={1.6} opacity={0.18} />
        ))}
      </g>
      <circle cx={96} cy={-44} r={10} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      <circle cx={96} cy={-12} r={10} fill="#C98A3C" stroke="#3A2418" strokeWidth={2} />
      {[0, 1, 2].map((slot) => (
        <rect key={slot} x={84} y={16 + slot * 14} width={24} height={6} rx={3} fill="#2E1A10" opacity={0.7} />
      ))}
      <path d="M-60 -112 L-100 -176 M60 -112 L104 -174" stroke="#3A2418" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-100} cy={-176} r={5} fill="#C98A3C" />
      <circle cx={104} cy={-174} r={5} fill="#C98A3C" />
      <text x={0} y={148} textAnchor="middle" fontSize={11} fill="#F2D8A6" fontFamily="Arial, sans-serif" letterSpacing={3}>
        TELEVISION
      </text>
      <ellipse cx={0} cy={0} rx={240} ry={210} fill={`url(#s03-tv-glow)`} opacity={0.4 * p} />
    </g>
  );
}

function MediaWorld({ radioAt }: { radioAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const telegram = progressAtFrame(frame - secondsToFrames(0.25, fps), { duration: secondsToFrames(0.8, fps), easing: "outCubic" });
  const radio = progressAtFrame(frame - radioAt + secondsToFrames(0.4, fps), { duration: secondsToFrames(0.85, fps), easing: "outCubic" });
  const tv = progressAtFrame(frame - radioAt, { duration: secondsToFrames(0.65, fps), easing: "outCubic" });
  const caption = progressAtFrame(frame - secondsToFrames(1.4, fps), { duration: secondsToFrames(0.8, fps), easing: "outCubic" });

  return (
    <g>
      <defs>
        <linearGradient id="s03-media-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3E2113" />
          <stop offset="62%" stopColor="#2E180D" />
          <stop offset="100%" stopColor="#1E0F08" />
        </linearGradient>
        <linearGradient id="s03-radio-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B97A3E" />
          <stop offset="52%" stopColor="#8A5730" />
          <stop offset="100%" stopColor="#5A3418" />
        </linearGradient>
        <radialGradient id="s03-media-glow">
          <stop offset="0%" stopColor="#FFD58B" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FFD58B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s03-tv-glow">
          <stop offset="0%" stopColor="#BFE3DA" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#BFE3DA" stopOpacity="0" />
        </radialGradient>
        <clipPath id="s03-tv-clip">
          <rect x={-110} y={-88} width={186} height={170} rx={26} />
        </clipPath>
        <pattern id="s03-media-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2" fill="#F2D8A6" opacity="0.12" />
        </pattern>
      </defs>

      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-media-wall)" />
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-media-dots)" />
      <rect x={-40} y={770} width={2000} height={350} fill="#5A3418" opacity={0.55} />
      <rect x={-40} y={762} width={2000} height={12} fill="#8A5730" opacity={0.6} />

      <text x={110} y={112} fontSize={15} fill="#D9B06A" fontFamily="Arial, sans-serif" letterSpacing={4}>
        A CHANGING WORLD
      </text>
      <text x={110} y={170} fontSize={46} fill="#F8E9C8" fontFamily="Georgia, serif" fontWeight="bold">
        News got faster
      </text>
      <text x={112} y={204} fontSize={20} fill="#D9B06A" fontFamily={tamilFonts.sans} lang="ta">
        தகவல் பயணம் சுருங்கியது
      </text>

      <line x1={150} y1={700} x2={1770} y2={700} stroke="#C98A3C" strokeWidth={2} strokeDasharray="4 10" opacity={0.45} />
      {[
        { x: 300, label: "TELEGRAM" },
        { x: 960, label: "RADIO" },
        { x: 1620, label: "TELEVISION" },
      ].map((node) => (
        <g key={node.label} transform={`translate(${node.x} 700)`}>
          <circle r={7} fill="#C98A3C" />
          <text x={0} y={34} textAnchor="middle" fontSize={16} fill="#E8C98C" fontFamily="Georgia, serif">
            {node.label}
          </text>
        </g>
      ))}

      <Telegram x={300} y={540} p={telegram} />
      <g opacity={radio} transform={`translate(0 ${(1 - radio) * 34})`}>
        <ellipse cx={960} cy={635} rx={146} ry={19} fill="#120904" opacity={0.44} />
        <ArtworkBox assetId="GEN-03-MEDIA-RADIO" x={747} y={317} width={426} height={322} grade="town"
          fallback={<RadioCabinet x={960} y={540} p={1} pulse={t * 4} />} />
      </g>
      <Television x={1620} y={540} p={tv} t={t} />

      <Caption tamil="தந்தி → வானொலி → தொலைக்காட்சி" english="MESSAGES BECAME PICTURES" progress={caption} width={900} size={29} />
    </g>
  );
}

/* ────────────────────────────── night work ────────────────────────────── */

function NightRoom({ seconds, withPortal = false }: { seconds: number; withPortal?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const flicker = 0.72 + Math.sin(frame * 0.19) * 0.12 + Math.sin(frame * 0.07) * 0.06;
  const pen = progressAtFrame(frame - secondsToFrames(1.2, fps), {
    duration: secondsToFrames(2.6, fps),
    easing: "linear",
  });
  const needle = Math.sin(t * 16) * 4;

  return (
    <g>
      <defs>
        <linearGradient id="s03-night-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3A2314" />
          <stop offset="70%" stopColor="#2A170D" />
          <stop offset="100%" stopColor="#1C0E07" />
        </linearGradient>
        <radialGradient id="s03-desk-lamp">
          <stop offset="0%" stopColor={PALETTE.lamp} stopOpacity="0.48" />
          <stop offset="52%" stopColor="#E39A46" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E39A46" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s03-moon-window" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2E4F5A" />
          <stop offset="100%" stopColor="#1E343A" />
        </linearGradient>
        <pattern id="s03-night-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.8" fill="#F2D8A6" opacity="0.1" />
        </pattern>
      </defs>

      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-night-wall)" />
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#s03-night-dots)" />
      <rect x={-40} y={780} width={2000} height={340} fill="#4A2C16" />
      <rect x={-40} y={772} width={2000} height={10} fill="#6B4021" opacity={0.6} />
      {Array.from({ length: 7 }, (_, board) => (
        <line key={board} x1={-40 + board * 300} y1={780} x2={-140 + board * 340} y2={1080} stroke="#2E1A10" strokeWidth={4} opacity={0.5} />
      ))}

      {/* window with moon */}
      <g transform="translate(1460 140)">
        <rect x={0} y={0} width={340} height={380} fill="#6B4021" />
        <rect x={16} y={16} width={308} height={348} fill="url(#s03-moon-window)" />
        <circle cx={236} cy={92} r={46} fill="#F2E2B8" opacity={0.9} />
        <circle cx={222} cy={82} r={8} fill="#D9C69A" opacity={0.5} />
        <circle cx={254} cy={110} r={5} fill="#D9C69A" opacity={0.4} />
        {Array.from({ length: 24 }, (_, star) => (
          <circle
            key={star}
            cx={24 + seededUnit(81, star) * 292}
            cy={20 + seededUnit(82, star) * 160}
            r={0.8 + seededUnit(83, star) * 1.4}
            fill="#F8E9C8"
            opacity={0.5}
          />
        ))}
        <path d="M16 300 Q70 260 130 296 Q190 258 250 296 Q288 278 324 296 L324 364 L16 364 Z" fill="#16262A" />
        {[0, 1, 2, 3, 4].map((light) => (
          <rect key={light} x={40 + light * 54} y={310 - (light % 3) * 10} width={10} height={10} fill="#F2D8A6" opacity={0.5} />
        ))}
        <line x1={170} y1={16} x2={170} y2={364} stroke="#6B4021" strokeWidth={10} />
        <line x1={16} y1={190} x2={324} y2={190} stroke="#6B4021" strokeWidth={10} />
        <rect x={-14} y={378} width={368} height={16} fill="#8A5730" />
      </g>

      {/* calendar and certificate */}
      <g transform="translate(1120 240)">
        <rect x={0} y={0} width={110} height={144} fill="#F2DCA0" stroke="#8C5620" strokeWidth={2} />
        <rect x={0} y={0} width={110} height={32} fill="#A9572F" />
        <text x={55} y={22} textAnchor="middle" fontSize={14} fill="#F8E9C8" fontFamily="Arial, sans-serif" letterSpacing={2}>
          1964
        </text>
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 5 }, (_, col) => (
            <circle key={`${row}-${col}`} cx={12 + col * 18} cy={48 + row * 17} r={2} fill="#8A5730" opacity={0.55} />
          )),
        )}
        <circle cx={84} cy={118} r={18} fill="none" stroke="#A9502F" strokeWidth={2} opacity={0.7} />
      </g>
      <g transform="translate(820 226) rotate(-1.5)">
        <rect x={0} y={0} width={232} height={150} fill="#E8D3A4" stroke="#8C5620" strokeWidth={4} />
        <rect x={14} y={14} width={204} height={122} fill="none" stroke="#B98A54" strokeWidth={1.5} />
        <text x={116} y={62} textAnchor="middle" fontSize={16} fill="#6B4021" fontFamily={tamilFonts.serif} lang="ta">
          பட்டயம்
        </text>
        <line x1={58} y1={84} x2={174} y2={84} stroke="#8C5620" strokeWidth={2} opacity={0.6} />
        <text x={116} y={108} textAnchor="middle" fontSize={10} fill="#8A5730" fontFamily="Arial, sans-serif" letterSpacing={2}>
          HARD WORK
        </text>
      </g>

      {/* desk and father */}
      <g transform="translate(300 654) scale(1.12)">
        <rect x={0} y={0} width={560} height={26} rx={6} fill="#7A4A22" />
        <rect x={0} y={26} width={560} height={8} fill="#5A3418" />
        <rect x={34} y={34} width={18} height={190} fill="#4A2C16" />
        <rect x={508} y={34} width={18} height={190} fill="#4A2C16" />
        <rect x={88} y={-6} width={196} height={8} rx={3} fill="#E8D3A4" />
        <rect x={104} y={-16} width={150} height={10} rx={2} fill="#F2DCA0" />
        {Array.from({ length: 5 }, (_, line) => (
          <line key={line} x1={112} y1={-8 + line * 0} x2={112 + 130 * pen} y2={-8} stroke="#6B4021" strokeWidth={1} opacity={0.2} />
        ))}
        <g transform="translate(316 -14)">
          <rect x={0} y={0} width={96} height={10} rx={4} fill="#8C5620" />
          <circle cx={12} cy={4} r={4} fill="#C98A3C" />
        </g>
        <g transform="translate(438 -66)">
          <ellipse cx={0} cy={0} rx={56} ry={10} fill="#3A2418" />
          <rect x={-4} y={-58} width={8} height={58} fill="#C98A3C" />
          <path d="M-24 -58 q24 -34 48 0 q-24 22 -48 0" fill="#F2C173" />
          <ellipse cx={0} cy={-60} rx={64} ry={44} fill="url(#s03-desk-lamp)" opacity={0.9} />
        </g>
        <PeriodFigure x={330} y={-2} scale={2.35} pose="sit" top="#F2E7CE" bottom="#4A3A2A" glasses moustache headTilt={2} />
        <path d={`M${378} ${-66} q26 8 34 22`} fill="none" stroke="#8A5E3C" strokeWidth={8} strokeLinecap="round" />
        <line x1={410} y1={-44} x2={396 + pen * 22} y2={-10} stroke="#3A2418" strokeWidth={3} strokeLinecap="round" />
      </g>
      <ellipse cx={820} cy={610} rx={470} ry={330} fill="url(#s03-desk-lamp)" opacity={0.42 * flicker} />

      {/* mother at the sewing machine */}
      <g transform="translate(1180 760)">
        <rect x={0} y={0} width={250} height={18} rx={5} fill="#8C5620" />
        <rect x={24} y={18} width={10} height={116} fill="#6B4021" />
        <rect x={216} y={18} width={10} height={116} fill="#6B4021" />
        <path d="M42 0 L94 0 L84 -44 L54 -44 Z" fill="#3A2418" />
        <circle cx={166} cy={-26} r={20} fill="none" stroke="#C98A3C" strokeWidth={4} />
        <circle cx={166} cy={-26} r={6} fill="#C98A3C" />
        {Array.from({ length: 6 }, (_, spoke) => (
          <line key={spoke} x1={166} y1={-26} x2={166 + Math.cos((spoke / 6 + t * 0.6) * Math.PI * 2) * 16} y2={-26 + Math.sin((spoke / 6 + t * 0.6) * Math.PI * 2) * 16} stroke="#C98A3C" strokeWidth={2} />
        ))}
        <path d={`M104 -6 L140 -54 L148 ${-54 + needle}`} fill="none" stroke="#E8D3A4" strokeWidth={3} />
        <PeriodFigure x={-24} y={-8} scale={2.0} pose="sit" saree top="#3F6E68" bottom="#8C4A2A" facing={-1} headTilt={4} />
        <path d="M74 -36 q22 4 30 12" fill="none" stroke="#8A5E3C" strokeWidth={7} strokeLinecap="round" />
      </g>

      {/* child studying on the floor */}
      <g transform="translate(1000 928)">
        <ellipse cx={0} cy={22} rx={78} ry={12} fill="#120904" opacity={0.4} />
        <PeriodFigure x={0} y={0} scale={1.1} pose="sit" top="#D9A23E" bottom="#3A2A20" />
        <rect x={54} y={26} width={90} height={12} rx={3} fill="#F2DCA0" />
        <path d="M90 26 L98 16 L110 26" fill="none" stroke="#F2DCA0" strokeWidth={2} />
      </g>

      {withPortal && (
        <g transform="translate(960 430)">
          <TimeMachineTransition
            seconds={seconds}
            startYear={1964}
            endYear={1965}
            cx={0}
            cy={0}
            rx={150}
            ry={112}
            portalDelay={0.35}
            portalDuration={2.2}
            intensity={1}
            yearX={0}
            yearY={330}
            yearScale={0.56}
            yearDelay={0.8}
            yearDuration={1.4}
            label="NEXT"
            seamColor="#F5C98B"
          />
        </g>
      )}
    </g>
  );
}

/* ────────────────────────────── scene ────────────────────────────── */

export type S03BabyBoomersProps = {
  seconds: number;
  withAudio?: boolean;
};

/**
 * S03 — Baby Boomers (1946-1964).
 *
 * The corrected cue sheet gives two long windows: identity/humour, then
 * careers/communication/work. The scene splits those into six visual beats so
 * every narration phrase has a picture:
 *   arrival town, uncle's stories, three careers, media leap, night work, 1965.
 */
export function S03BabyBoomers({ withAudio = true }: S03BabyBoomersProps) {
  const { fps } = useVideoConfig();
  const cueStart = analogCueStarts("S03", fps);
  const uncle = cueStart(2);
  const work = cueStart(3);
  const careers = cueStart(4);
  const bank = cueStart(5);
  const school = cueStart(6);
  const media = cueStart(7);
  const television = cueStart(8);
  const night = cueStart(9);
  const televisionRoom = television + AT(1.35, fps);
  const uncleSeconds = (work - uncle) / fps;
  const tvSeconds = (night - televisionRoom) / fps;
  const departure = localSubsceneCue("S03-b").end - AT(2.5, fps);
  const departureSeconds = (TIMING.durationFrames - departure) / fps;

  return (
    <SceneCanvas
      withAudio={withAudio}
      audioStartFrame={TIMING.startFrame}
      audioEndFrame={TIMING.endFrame}
    >
      {/* A — 1964 town, title. */}
      <Sequence layout="none" name="S03 A — 1964 town" from={0} durationInFrames={uncle}>
        <ArtworkShot assetId="GEN-03-TOWN-BG" grade="town" camera={{ seconds: uncle / fps, zoomTo: 1.047 }}
          fallback={<TownWorld seconds={uncle / fps} />} />
        <SceneBeat seconds={8.2} fadeIn={0.35} fadeOut={0.45}>
          <GenerationTitle
            name="Baby Boomers"
            years="1946 – 1964"
            tamil="பேபி பூமர்கள்"
            startDelay={0.9}
            exitAt={6.4}
            align="center"
            x={960}
            y={232}
            scale={0.94}
            titleSize={70}
            tone="dark"
            accent="#F2C878"
            accentDeep="#8C4A1C"
            ink="#2E1A0D"
            paper="#FBF0D8"
            scrim="#F7E4BC"
            scrimOpacity={0.82}
            celebratory
            subtitle="THE YEARS OF OPTIMISM"
          />
          <Caption
            tamil="காலப் பயணம்"
            english="THE TIME MACHINE ARRIVES"
            x={1110}
            y={900}
            width={700}
            progress={progressAtFrame(secondsToFrames(2.6, fps), { duration: secondsToFrames(0.7, fps) })}
          />
        </SceneBeat>
      </Sequence>

      {/* B — the uncle's stories (S03-a). */}
      <Sequence layout="none" name="S03 B — the uncle's stories" from={uncle} durationInFrames={work - uncle}>
        <ArtworkShot assetId="GEN-03-TOWN-FAMILY" grade="town" camera={{ seconds: uncleSeconds }}
          fallback={<UncleRoom />} />
        <SceneBeat seconds={uncleSeconds} fadeIn={0.45} fadeOut={0.45}>
          <GenerationBadge name="Baby Boomers" years="1946 – 1964" x={72} y={60} opacity={0.94} />
          <Caption
            tamil="பெரியப்பாவின் கதைகள்"
            english="THE UNCLE'S STORIES"
            x={96}
            y={980}
            width={680}
            progress={progressAtFrame(secondsToFrames(0.9, fps), { duration: secondsToFrames(0.7, fps) })}
          />
        </SceneBeat>
      </Sequence>

      <Sequence layout="none" name="S03 — from the family trade" from={work} durationInFrames={careers - work}>
        <ArtworkShot assetId="GEN-02-VILLAGE-TRADE-VERANDA" grade="town"
          camera={{ seconds: (careers - work) / fps, focusX: 0.67, zoomTo: 1.06 }} fallback={<TownWorld seconds={(careers - work) / fps} />} />
        <Caption tamil="குடும்பத் தொழிலிலிருந்து புதிய வேலைகளுக்கு" english="FROM FAMILY TRADES TO NEW JOBS"
          x={96} y={980} width={930} progress={1} />
      </Sequence>

      <Sequence layout="none" name="S03 — three careers" from={careers} durationInFrames={media - careers}>
        <CareersWorld bankAt={bank - careers} schoolAt={school - careers} />
      </Sequence>

      <Sequence layout="none" name="S03 — telegram, radio and television" from={media} durationInFrames={televisionRoom - media}>
        <MediaWorld radioAt={television - media} />
      </Sequence>

      <Sequence layout="none" name="S03 — television with the family" from={televisionRoom} durationInFrames={night - televisionRoom}>
        <ArtworkShot assetId="GEN-03-MEDIA-TV-FAMILY" grade="town"
          camera={{ seconds: tvSeconds, focusX: 0.70, zoomTo: 1.065 }}
          fallback={<MediaWorld radioAt={0} />}>
          <PlateScreen color="#cde7e4" points="1558,320 1709,295 1724,510 1556,534">
            <path d="M1545 488 Q1590 463 1632 478 T1732 469 V543 H1545Z" fill="#688184" opacity={0.18} />
          </PlateScreen>
        </ArtworkShot>
        <Caption tamil="வானொலியிலிருந்து தொலைக்காட்சிக்கு" english="FROM RADIO TO TELEVISION"
          x={96} y={980} width={870} progress={1} />
      </Sequence>

      {/* E — hard work at night (S03-b close). */}
      <Sequence layout="none" name="S03 E — night work" from={night} durationInFrames={departure - night}>
        <NightRoom seconds={(departure - night) / fps} />
        <SceneBeat seconds={(departure - night) / fps} fadeIn={0.45} fadeOut={0}>
          <Caption
            tamil="கடின உழைப்பு · நீண்ட இரவுகள்"
            english="HARD WORK, LONG NIGHTS"
            x={96}
            y={980}
            width={800}
            progress={progressAtFrame(secondsToFrames(0.5, fps), { duration: secondsToFrames(0.6, fps) })}
          />
        </SceneBeat>
      </Sequence>

      {/* F — hand-off to 1965. */}
      <Sequence layout="none" name="S03 F — 1965" from={departure} durationInFrames={TIMING.durationFrames - departure}>
        <NightRoom seconds={departureSeconds} withPortal />
        <SceneBeat seconds={departureSeconds} fadeIn={0.25} fadeOut={0}>
          <GenerationBadge name="Baby Boomers" years="1946 – 1964" x={72} y={58} opacity={0.86} />
        </SceneBeat>
      </Sequence>
    </SceneCanvas>
  );
}

