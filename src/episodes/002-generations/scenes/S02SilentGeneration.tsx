import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../../theme/tamilFonts";
import { mix, progressAtFrame, seededUnit } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { cameraTransform, clamp, SceneBeat, SceneCanvas } from "../components/SceneCanvas";
import { GenerationBadge, GenerationTitle } from "../components/GenerationTitle";
import { TimeMachineTransition } from "../components/TimeMachineTransition";
import { sceneTiming } from "../timing";
import { analogCueStarts } from "../audio-sync/analog-cues";
import { ArtworkBox, ArtworkShot } from "../components/AnalogArtwork";

const TIMING = sceneTiming("S02");
const AT = (seconds: number, fps: number) => secondsToFrames(seconds, fps);

const PALETTE = {
  skyTop: "#D8BC8C",
  skyMid: "#EED8B2",
  skyLow: "#F8EACD",
  sun: "#F9DFA8",
  haze: "#E7D0A5",
  hillFar: "#A89A6C",
  hillNear: "#82764A",
  fieldFar: "#B8A064",
  fieldMid: "#CBB073",
  fieldNear: "#DCC488",
  fieldDeep: "#9E854D",
  soil: "#7A5936",
  soilDark: "#5E4328",
  roof: "#7B4A33",
  roofDark: "#5B3423",
  roofLight: "#A56644",
  wall: "#D0AF7F",
  wallShade: "#AF8C5F",
  wood: "#6B4526",
  woodLight: "#9C7045",
  ink: "#332014",
  inkSoft: "#5A3E2A",
  olive: "#716D3C",
  oliveDark: "#4D4B29",
  cream: "#F8ECD2",
  brass: "#C79A5B",
  brassDeep: "#8B5E2A",
  lamp: "#FFCB7E",
} as const;

/* ────────────────────────────── figures ────────────────────────────── */

type PersonProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  cloth: string;
  clothDark?: string;
  skin?: string;
  hair?: string;
  pose?: "sit" | "stand" | "bend" | "child";
  shawl?: boolean;
  rim?: string;
};

/**
 * Small period figure. Faces are deliberately under-detailed: the scene reads
 * as an illustration rather than a generated portrait.
 */
function Person({
  x,
  y,
  scale = 1,
  facing = 1,
  cloth,
  clothDark = "#3B2418",
  skin = "#8A5E3C",
  hair = "#2A1810",
  pose = "stand",
  shawl = false,
  rim = "#F6D7A3",
}: PersonProps) {
  const seated = pose === "sit";
  const child = pose === "child";
  const bend = pose === "bend";
  const s = (child ? 0.66 : 1) * scale;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {seated ? (
        <>
          <path d="M-24 -8 Q-34 -18 -18 -24 L22 -22 Q34 -18 24 -6 Q8 4 -24 -8 Z" fill={clothDark} />
          <path d="M-12 -20 Q0 -30 12 -20 L10 -12 L-10 -12 Z" fill={cloth} opacity={0.8} />
        </>
      ) : (
        <>
          <path d={bend ? "M-20 -6 Q-16 -30 -2 -38 L16 -30 L20 -4 Z" : "M-18 -4 L-12 -54 L12 -54 L20 -4 Z"} fill={clothDark} />
          {!bend && <line x1={-6} y1={-8} x2={-6} y2={-52} stroke={cloth} strokeWidth={9} strokeLinecap="round" />}
          {!bend && <line x1={7} y1={-8} x2={7} y2={-52} stroke={cloth} strokeWidth={9} strokeLinecap="round" />}
        </>
      )}

      <path
        d={bend ? "M-17 -34 Q-4 -48 14 -38 L18 -62 Q4 -74 -15 -64 Z" : "M-20 -54 Q-2 -66 20 -54 L24 -96 Q4 -108 -18 -96 Z"}
        fill={cloth}
      />
      <path
        d={bend ? "M-15 -63 Q2 -74 17 -62 L15 -56 Q0 -64 -14 -57 Z" : "M-18 -95 Q2 -106 22 -95 L21 -87 Q1 -96 -17 -88 Z"}
        fill={shawl ? PALETTE.cream : clothDark}
        opacity={shawl ? 0.94 : 0.5}
      />

      {shawl && <path d="M-15 -94 Q-2 -82 16 -94 L8 -58 L-10 -60 Z" fill={PALETTE.cream} opacity={0.88} />}

      <line
        x1={bend ? -16 : -18}
        y1={bend ? -62 : -90}
        x2={bend ? -30 : -28}
        y2={bend ? -38 : -62}
        stroke={skin}
        strokeWidth={bend ? 8 : 10}
        strokeLinecap="round"
      />
      <line
        x1={bend ? 14 : 18}
        y1={bend ? -62 : -90}
        x2={bend ? 28 : 25}
        y2={bend ? -45 : -66}
        stroke={skin}
        strokeWidth={bend ? 8 : 10}
        strokeLinecap="round"
      />

      <circle cx={bend ? 2 : 2} cy={bend ? -78 : -116} r={bend ? 11 : 14} fill={skin} />
      <path
        d={bend ? "M-9 -82 Q2 -92 13 -82 Q12 -74 2 -72 Q-8 -74 -9 -82 Z" : "M-12 -120 Q2 -132 16 -120 Q15 -112 2 -110 Q-11 -112 -12 -120 Z"}
        fill={hair}
      />
      {child && <circle cx={-8} cy={-121} r={5} fill={hair} />}

      <path
        d={bend ? "M-11 -80 Q2 -87 14 -79" : "M-12 -118 Q2 -124 16 -117"}
        fill="none"
        stroke={rim}
        strokeWidth={2}
        opacity={0.42}
        strokeLinecap="round"
      />
    </g>
  );
}

/* ────────────────────────────── landscape ────────────────────────────── */

function Palm({
  x,
  y,
  height,
  color,
  sway,
  opacity = 1,
}: {
  x: number;
  y: number;
  height: number;
  color: string;
  sway: number;
  opacity?: number;
}) {
  const topX = x + sway;
  const topY = y - height;

  return (
    <g opacity={opacity}>
      <path
        d={`M${x - 9} ${y} Q${x + 10} ${y - height * 0.52} ${topX} ${topY}`}
        fill="none"
        stroke={color}
        strokeWidth={15}
        strokeLinecap="round"
      />
      <path
        d={`M${x - 2} ${y} Q${x + 18} ${y - height * 0.48} ${topX + 6} ${topY + 8}`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        opacity={0.5}
      />
      {Array.from({ length: 9 }, (_, frond) => {
        const baseAngle = -172 + frond * 20;
        const angle = (baseAngle + Math.sin(sway * 0.08 + frond) * 2.5) * (Math.PI / 180);
        const length = height * (0.3 + seededUnit(11, frond) * 0.1);
        const dirX = Math.cos(angle);
        const dirY = Math.sin(angle);
        const tipX = topX + dirX * length;
        const tipY = topY + dirY * length * 0.5 + length * 0.16;
        const ctrlX = topX + dirX * length * 0.55;
        const ctrlY = topY + dirY * length * 0.42 - length * 0.06;
        const leafColor = frond % 2 === 0 ? color : "#5F5D32";

        return (
          <g key={frond}>
            <path
              d={`M${topX} ${topY} Q${ctrlX} ${ctrlY} ${tipX} ${tipY}`}
              fill="none"
              stroke={leafColor}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {Array.from({ length: 9 }, (_, leaf) => {
              const tt = 0.18 + leaf * 0.088;
              const inv = 1 - tt;
              const px = inv * inv * topX + 2 * inv * tt * ctrlX + tt * tt * tipX;
              const py = inv * inv * topY + 2 * inv * tt * ctrlY + tt * tt * tipY;
              const dx = 2 * inv * (ctrlX - topX) + 2 * tt * (tipX - ctrlX);
              const dy = 2 * inv * (ctrlY - topY) + 2 * tt * (tipY - ctrlY);
              const norm = Math.hypot(dx, dy) || 1;
              const tx = dx / norm;
              const ty = dy / norm;
              const nx = -ty;
              const ny = tx;
              const leafLen = (10 + seededUnit(12, frond * 10 + leaf) * 8) * (1 - tt * 0.35);
              return [-1, 1].map((side) => (
                <line
                  key={side}
                  x1={px}
                  y1={py}
                  x2={px + nx * side * leafLen + tx * leafLen * 0.5}
                  y2={py + ny * side * leafLen + ty * leafLen * 0.5 + leafLen * 0.32}
                  stroke={leafColor}
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.82}
                />
              ));
            })}
          </g>
        );
      })}
      {[0, 1, 2].map((nut) => (
        <circle
          key={nut}
          cx={topX - 8 + nut * 9}
          cy={topY + 14 + nut * 5}
          r={5}
          fill={color}
          opacity={0.9}
        />
      ))}
    </g>
  );
}

function Rows({
  y,
  height,
  rows,
  color,
  opacity,
  sway,
}: {
  y: number;
  height: number;
  rows: number;
  color: string;
  opacity: number;
  sway: number;
}) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: rows }, (_, row) => {
        const rowY = y + (row / rows) * height;
        const drift = Math.sin(sway * 0.6 + row * 0.7) * 2;
        return (
          <path
            key={row}
            d={`M-120 ${rowY} Q480 ${rowY - 10} 960 ${rowY + drift} T2100 ${rowY - 4}`}
            fill="none"
            stroke={color}
            strokeWidth={row % 3 === 0 ? 2.2 : 1}
            opacity={0.42}
          />
        );
      })}
    </g>
  );
}

function Paddy({ sway }: { sway: number }) {
  const bands = [
    { y: 606, h: 74, fill: PALETTE.fieldFar, rows: 5, tufts: 26, tone: "#7E7844" },
    { y: 672, h: 92, fill: PALETTE.fieldMid, rows: 6, tufts: 28, tone: "#6E7A3E" },
    { y: 754, h: 118, fill: PALETTE.fieldNear, rows: 7, tufts: 30, tone: "#6B7438" },
    { y: 862, h: 120, fill: "#CBB06C", rows: 6, tufts: 26, tone: "#7A6A36" },
  ];

  return (
    <g>
      {bands.map((band, bandIndex) => (
        <g key={bandIndex}>
          <rect x={-160} y={band.y} width={2240} height={band.h + 2} fill={band.fill} />
          {Array.from({ length: 5 }, (_, patch) => (
            <ellipse
              key={patch}
              cx={-60 + patch * 470 + seededUnit(71 + bandIndex, patch) * 110}
              cy={band.y + band.h * (0.3 + seededUnit(72 + bandIndex, patch) * 0.4)}
              rx={130 + seededUnit(73 + bandIndex, patch) * 160}
              ry={band.h * 0.22}
              fill="#8C9452"
              opacity={0.16 + seededUnit(74 + bandIndex, patch) * 0.1}
            />
          ))}
          <Rows y={band.y} height={band.h} rows={band.rows} color={band.tone} opacity={0.35} sway={sway + bandIndex} />
          {Array.from({ length: band.tufts }, (_, tuft) => {
            const tx = -100 + (tuft / (band.tufts - 1)) * 2120 + seededUnit(21 + bandIndex, tuft) * 26;
            const ty = band.y + 10 + seededUnit(31 + bandIndex, tuft) * (band.h - 16);
            const bend = Math.sin(sway * 1.4 + tuft * 0.5 + bandIndex) * 3;
            const size = 9 + (bandIndex + 1) * 2.2 + seededUnit(32 + bandIndex, tuft) * 5;
            const leafColor = tuft % 4 === 0 ? "#7E863F" : tuft % 4 === 1 ? "#8A7A3C" : "#6E7436";
            return (
              <g key={tuft} transform={`translate(${tx} ${ty})`}>
                <path d={`M0 0 l${bend - 5} ${-size} M0 0 l${bend} ${-size * 0.86} M0 0 l${bend + 5} ${-size * 0.68}`}
                  stroke={leafColor} strokeWidth={2} strokeLinecap="round" opacity={0.72} fill="none" />
                <path d={`M0 0 l${bend - 9} ${-size * 0.42} M0 0 l${bend + 9} ${-size * 0.38}`}
                  stroke={leafColor} strokeWidth={1.6} strokeLinecap="round" opacity={0.55} fill="none" />
              </g>
            );
          })}
        </g>
      ))}

      {/* Water channels catching the sky */}
      <path d="M-60 900 Q420 872 930 906 T2000 892" fill="none" stroke="#E7D6AE" strokeWidth={18} opacity={0.34} />
      <path d="M-60 900 Q420 872 930 906 T2000 892" fill="none" stroke="#F8EDD2" strokeWidth={3} opacity={0.36} />
      <path d="M-40 1012 Q520 986 980 1018 T2010 1000" fill="none" stroke="#8E7441" strokeWidth={26} opacity={0.22} />
    </g>
  );
}

function Bull({
  x,
  y,
  scale = 1,
  step,
  body = "#E9DEC7",
  shade = "#C9B994",
}: {
  x: number;
  y: number;
  scale?: number;
  step: number;
  body?: string;
  shade?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={6} cy={40} rx={74} ry={11} fill="#5E4328" opacity={0.22} />
      {/* barrel body with a zebu hump at the shoulders */}
      <path d="M-58 -8 Q-64 -40 -34 -52 Q-8 -64 14 -50 Q34 -42 44 -24 L44 0 Q24 8 -8 6 L-46 4 Q-58 2 -58 -8 Z" fill={body} />
      <path d="M-34 -48 Q-10 -76 16 -52 Q2 -50 -6 -38 Q-20 -34 -34 -48 Z" fill={body} />
      <path d="M-28 -50 Q-10 -64 8 -52" fill="none" stroke={shade} strokeWidth={3} opacity={0.45} strokeLinecap="round" />
      <path d="M-52 -2 Q-42 -18 -14 -22 Q10 -24 26 -12" fill="none" stroke={shade} strokeWidth={5} opacity={0.32} strokeLinecap="round" />
      {/* neck and head */}
      <path d="M38 -38 Q58 -48 72 -34 L68 -14 Q52 -8 38 -16 Z" fill={body} />
      <path d="M64 -40 Q84 -50 96 -32 Q98 -16 82 -14 Q68 -14 62 -26 Z" fill={body} />
      <ellipse cx={90} cy={-20} rx={12} ry={7} fill={shade} opacity={0.5} />
      <circle cx={86} cy={-21} r={1.7} fill="#4A3624" />
      <circle cx={77} cy={-32} r={2.5} fill="#33231A" />
      <path d="M70 -40 Q66 -58 54 -62" fill="none" stroke={shade} strokeWidth={4} strokeLinecap="round" />
      <path d="M84 -42 Q90 -58 102 -56" fill="none" stroke={shade} strokeWidth={4} strokeLinecap="round" />
      <path d="M68 -38 q-12 -6 -18 2 q10 6 18 2" fill={shade} opacity={0.85} />
      <path d="M48 -16 Q50 4 38 10" fill="none" stroke={shade} strokeWidth={4} opacity={0.7} strokeLinecap="round" />
      {/* legs and hooves */}
      <path d="M-46 2 l-4 34 M-18 4 l-2 36 M20 4 l2 36 M40 0 l6 34" fill="none" stroke={shade} strokeWidth={9} strokeLinecap="round" />
      <path d={`M-50 36 l-6 ${4 + step} M-20 40 l-4 ${4 - step} M22 40 l4 ${4 + step} M46 34 l6 ${4 - step}`} fill="none" stroke="#8A7A58" strokeWidth={5} strokeLinecap="round" />
      {/* tail */}
      <path d="M-56 -18 Q-68 4 -58 28" fill="none" stroke={shade} strokeWidth={4} strokeLinecap="round" />
      <path d="M-58 28 q-6 8 2 11" fill="none" stroke="#8A744E" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function BullockTeam({ x, y, progress, dust }: { x: number; y: number; progress: number; dust: number }) {
  const step = Math.sin(progress * Math.PI * 12) * 3;
  const ox = x + progress * 130;

  return (
    <g transform={`translate(${ox} ${y})`}>
      {/* tilled furrows and dust */}
      {[0, 1, 2, 3].map((furrow) => (
        <path
          key={furrow}
          d={`M-260 ${42 + furrow * 10} Q-120 ${34 + furrow * 8} ${-8 + furrow * 6} ${50 + furrow * 10}`}
          fill="none"
          stroke={PALETTE.soilDark}
          strokeWidth={3}
          opacity={0.34}
        />
      ))}
      <ellipse cx={-40} cy={34} rx={120} ry={22} fill="#D9C08E" opacity={0.3} />
      {[0, 1, 2].map((puff) => (
        <circle
          key={puff}
          cx={-196 - puff * 20 - dust * 10}
          cy={36 - puff * 8}
          r={10 + puff * 5}
          fill="#E7D2A5"
          opacity={0.22 - puff * 0.05}
        />
      ))}

      <Bull x={0} y={-8} scale={0.78} step={-step} body="#E2D6BD" />
      <Bull x={44} y={16} scale={0.8} step={step} body="#EFE5D0" />

      {/* yoke, plough and farmer */}
      <line x1={-6} y1={-46} x2={-128} y2={-34} stroke={PALETTE.wood} strokeWidth={10} strokeLinecap="round" />
      <line x1={-16} y1={-40} x2={-128} y2={-28} stroke={PALETTE.wood} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <line x1={-128} y1={-32} x2={-176} y2={54} stroke={PALETTE.wood} strokeWidth={8} strokeLinecap="round" />
      <line x1={-176} y1={52} x2={-142} y2={-50} stroke={PALETTE.wood} strokeWidth={5} strokeLinecap="round" />
      <path d="M-196 50 L-166 44 L-156 76 L-186 84 Z" fill="#6E6250" />
      <path d="M-190 80 q-24 6 -40 -2" fill="none" stroke={PALETTE.soilDark} strokeWidth={4} opacity={0.55} />

      <ellipse cx={-152} cy={2} rx={34} ry={8} fill="#6E4E2F" opacity={0.28} />
      <Person x={-150} y={-4} scale={0.92} cloth="#EFE2C6" clothDark="#7A5A3A" shawl pose="stand" />
      <path d="M-160 -66 q10 2 18 12" fill="none" stroke="#8A5E3C" strokeWidth={8} strokeLinecap="round" />
      <circle cx={-140} cy={-52} r={5} fill="#8A5E3C" />
    </g>
  );
}

function TransplantingWomen({ sway }: { sway: number }) {
  return (
    <g>
      {[0, 1, 2].map((woman) => (
        <g key={woman} transform={`translate(${1230 + woman * 86} ${880 + (woman % 2) * 26})`}>
          <ellipse cx={0} cy={26} rx={34} ry={9} fill="#7F693C" opacity={0.3} />
          <Person
            x={0}
            y={10}
            scale={0.76}
            cloth={woman === 1 ? "#A7523D" : "#6F7A4C"}
            clothDark="#4D3826"
            pose="bend"
          />
          <path
            d={`M${-22 + Math.sin(sway * 1.6 + woman) * 5} -20 q10 10 18 2`}
            fill="none"
            stroke="#7C6A3C"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

function BullockCart() {
  return (
    <g transform="translate(1470 780)">
      <ellipse cx={70} cy={94} rx={150} ry={16} fill="#5E4328" opacity={0.18} />

      {/* bulls stand ahead of the cart and pull it to the right */}
      <Bull x={-56} y={62} scale={0.72} step={2} body="#E4D9C0" />
      <Bull x={-8} y={64} scale={0.75} step={-2} body="#F0E7D2" />

      {/* shafts back to the cart */}
      <line x1={-40} y1={28} x2={34} y2={22} stroke={PALETTE.wood} strokeWidth={7} strokeLinecap="round" />
      <line x1={0} y1={40} x2={34} y2={30} stroke={PALETTE.wood} strokeWidth={6} strokeLinecap="round" />

      {/* cart bed and woven canopy */}
      <g transform="translate(44 0)">
        <path d="M-16 16 L150 16 L168 4 L2 4 Z" fill="#B08A58" />
        <path d="M-14 8 Q76 -46 156 8 L150 16 Q76 -30 -8 16 Z" fill="#C9A96E" opacity={0.92} />
        <path d="M-12 8 Q76 -40 154 8" fill="none" stroke="#8A653D" strokeWidth={2.6} opacity={0.6} />
        {[0, 1, 2, 3].map((rib) => (
          <path key={rib} d={`M${16 + rib * 36} 12 Q${34 + rib * 36} -22 ${52 + rib * 36} 12`} stroke="#8A653D" strokeWidth={2} opacity={0.36} fill="none" />
        ))}
        <rect x={-18} y={12} width={192} height={9} rx={3} fill="#8A653D" />
        <path d="M-18 21 L174 21" stroke="#5E3D25" strokeWidth={2} opacity={0.5} />

        {/* wheels */}
        <circle cx={20} cy={50} r={44} fill="none" stroke="#5E3D25" strokeWidth={7} />
        <circle cx={20} cy={50} r={9} fill="#5E3D25" />
        {Array.from({ length: 10 }, (_, spoke) => (
          <line
            key={spoke}
            x1={20 + Math.cos((spoke / 10) * Math.PI * 2) * 39}
            y1={50 + Math.sin((spoke / 10) * Math.PI * 2) * 39}
            x2={20}
            y2={50}
            stroke="#5E3D25"
            strokeWidth={3}
          />
        ))}
        <circle cx={160} cy={50} r={42} fill="none" stroke="#5E3D25" strokeWidth={6} />
        <circle cx={160} cy={50} r={8} fill="#5E3D25" />
        {Array.from({ length: 9 }, (_, spoke) => (
          <line
            key={spoke}
            x1={160 + Math.cos((spoke / 9) * Math.PI * 2) * 37}
            y1={50 + Math.sin((spoke / 9) * Math.PI * 2) * 37}
            x2={160}
            y2={50}
            stroke="#5E3D25"
            strokeWidth={3}
          />
        ))}

        {/* driver seated at the front */}
        <Person x={16} y={12} scale={0.7} cloth="#DCC9A2" clothDark="#5E4328" pose="sit" facing={-1} />
      </g>
    </g>
  );
}

function VillageHouse({ familyProgress, lampFlicker }: { familyProgress: number; lampFlicker: number }) {
  return (
    <g transform="translate(34 244)">
      {/* rear kitchen smoke */}
      {[0, 1, 2].map((puff) => (
        <path
          key={puff}
          d={`M118 -44 q${16 + puff * 6} -54 ${-4 + puff * 10} -96 q${-12 - puff * 4} -38 ${8 + puff * 5} -72`}
          fill="none"
          stroke="#F3E3C4"
          strokeWidth={13 - puff * 2}
          opacity={0.07 + puff * 0.03}
          strokeLinecap="round"
        />
      ))}

      {/* roof */}
      <path d="M-20 188 L292 34 L604 188 Z" fill={`url(#s02-roof)`} />
      <path d="M292 34 L604 188 L582 206 L292 70 L4 206 L-20 188 Z" fill={PALETTE.roofDark} />
      {Array.from({ length: 12 }, (_, tile) => (
        <path
          key={tile}
          d={`M${30 + tile * 24} ${184 - tile * 4} Q${292} ${70 - tile * 1.5} ${554 - tile * 24} ${184 - tile * 4}`}
          fill="none"
          stroke="#4E2D1E"
          strokeWidth={2}
          opacity={0.42}
        />
      ))}
      <path d="M282 34 L302 34 L310 18 L294 18 Z" fill={PALETTE.roofDark} />
      <line x1={-14} y1={190} x2={598} y2={190} stroke="#4E2D1E" strokeWidth={7} opacity={0.7} />
      <line x1={292} y1={36} x2={292} y2={190} stroke="#4E2D1E" strokeWidth={4} opacity={0.28} />

      {/* wall and shadow under the eaves */}
      <rect x={38} y={196} width={532} height={274} fill={`url(#s02-wall)`} />
      <path d="M38 196 L570 196 L570 236 L38 274 Z" fill="#6B4526" opacity={0.28} />
      <rect x={52} y={216} width={504} height={226} fill="none" stroke="#8E6B45" strokeWidth={2} opacity={0.34} />

      {/* door with carved frame */}
      <rect x={214} y={300} width={132} height={170} rx={4} fill={PALETTE.wood} />
      <rect x={224} y={310} width={112} height={152} rx={3} fill="#3A2317" />
      <rect x={228} y={314} width={104} height={148} rx={2} fill={`url(#s02-door-glow)`} opacity={0.5} />
      <ellipse cx={280} cy={430} rx={54} ry={26} fill="#FFCB7E" opacity={0.12} />
      <line x1={280} y1={310} x2={280} y2={462} stroke="#6B4526" strokeWidth={4} />
      <circle cx={264} cy={392} r={3.4} fill={PALETTE.brass} />
      <circle cx={296} cy={392} r={3.4} fill={PALETTE.brass} />
      <path d="M214 288 L346 288 L346 304 L214 304 Z" fill="#8C5B37" />

      {/* shuttered window */}
      <g transform="translate(392 314)">
        <rect x={0} y={0} width={112} height={104} fill="#4A2E1C" />
        <rect x={6} y={6} width={46} height={92} fill={PALETTE.woodLight} />
        <rect x={60} y={6} width={46} height={92} fill={PALETTE.woodLight} />
        {Array.from({ length: 7 }, (_, slat) => (
          <g key={slat}>
            <line x1={8} y1={14 + slat * 12} x2={50} y2={14 + slat * 12} stroke="#6B4526" strokeWidth={2} />
            <line x1={62} y1={14 + slat * 12} x2={104} y2={14 + slat * 12} stroke="#6B4526" strokeWidth={2} />
          </g>
        ))}
      </g>

      {/* hanging pots and drying chillies */}
      <line x1={512} y1={214} x2={512} y2={300} stroke="#6B4526" strokeWidth={2.6} />
      {[0, 1].map((pot) => (
        <path key={pot} d={`M${490 + pot * 18} ${248 + pot * 34} q-14 22 0 34 q14 -12 0 -34`} fill="#A9704A" />
      ))}
      <path d="M548 262 q16 10 10 32" fill="none" stroke="#A64A32" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      <path d="M560 258 q18 12 12 36" fill="none" stroke="#A64A32" strokeWidth={7} strokeLinecap="round" opacity={0.8} />

      {/* banana bunch and a small wall calendar */}
      <g transform="translate(566 318)" opacity={0.94}>
        <path d="M0 0 q28 18 34 48 q-20 -6 -34 -18 q-22 18 -40 8 q8 -28 40 -38 Z" fill="#8C9A4E" />
        <path d="M2 12 q18 12 22 30" fill="none" stroke="#6E7A38" strokeWidth={3} opacity={0.7} />
        <path d="M2 12 q-12 12 -20 16" fill="none" stroke="#6E7A38" strokeWidth={3} opacity={0.7} />
      </g>
      <g transform="translate(130 226)">
        <rect x={0} y={0} width={62} height={82} rx={2} fill="#F4E4C4" stroke="#9C7A50" strokeWidth={1.4} />
        <rect x={0} y={0} width={62} height={20} fill="#8B5E2A" />
        <text x={31} y={15} textAnchor="middle" fontSize={9} fill="#F7E7C8" fontFamily="Arial, sans-serif" letterSpacing={1}>
          1928
        </text>
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 5 }, (_, col) => (
            <circle key={`${row}-${col}`} cx={9 + col * 11} cy={31 + row * 10} r={1.8} fill="#8A6A44" opacity={0.5} />
          )),
        )}
      </g>

      {/* plaster patches and wood grain */}
      <path d="M86 244 q46 -16 92 0 q18 22 4 38 q-52 12 -96 -2 q-8 -20 0 -36 Z" fill="#C9A778" opacity={0.34} />
      <path d="M410 392 q28 -10 48 6 q6 20 -12 26 q-30 4 -40 -10 q-2 -12 4 -22 Z" fill="#B08A58" opacity={0.26} />
      {Array.from({ length: 7 }, (_, grain) => (
        <path key={grain} d={`M${224 + grain * 15} 452 q4 -30 0 -62`} fill="none" stroke="#4E2F1D" strokeWidth={1} opacity={0.34} />
      ))}

      {/* veranda pillars, beam and floor */}
      <rect x={44} y={470} width={520} height={18} fill="#7C5332" />
      {[58, 506].map((pillar) => (
        <g key={pillar}>
          <rect x={pillar} y={470} width={28} height={166} fill={`url(#s02-pillar)`} />
          <rect x={pillar - 8} y={470} width={44} height={13} fill="#5E3D25" />
          <rect x={pillar - 8} y={624} width={44} height={13} fill="#5E3D25" />
        </g>
      ))}
      <path d="M20 636 L580 636 L614 690 L-14 690 Z" fill="#B08A58" />
      <path d="M-14 690 L614 690 L614 706 L-14 706 Z" fill="#8A653D" />
      <path d="M64 706 L540 706 L568 742 L36 742 Z" fill="#9B7448" opacity={0.8} />

      {/* household mat, pots and lamp */}
      <ellipse cx={304} cy={690} rx={210} ry={24} fill="#7C5332" opacity={0.16} />
      <rect x={126} y={674} width={372} height={17} rx={4} fill="#C6A96F" />
      <path d="M126 682 L498 682" stroke="#8E6B45" strokeWidth={2} opacity={0.5} />
      <path d="M142 690 q8 24 0 34 M482 690 q-8 24 0 34" fill="none" stroke="#7C5332" strokeWidth={3} opacity={0.5} />

      {/* family, elders at the centre */}
      <g transform="translate(-24 -24)">
        <Person x={214} y={684} scale={1.2} cloth="#EFE3C8" clothDark="#7C5A3A" pose="sit" shawl hair="#D5CEC0" />
        <Person x={292} y={690} scale={1.13} cloth="#9E5B45" clothDark="#5A3327" pose="sit" hair="#D8D0C2" />
        <Person x={250} y={670} scale={0.86} cloth="#C79A5B" clothDark="#5E4328" pose="child" />
        <Person x={332} y={672} scale={0.82} cloth="#7C8A58" clothDark="#4D3826" pose="child" />
        <Person x={372} y={690} scale={1.1} cloth="#B2724A" clothDark="#5E4328" pose="sit" facing={-1} />
        <Person x={446} y={688} scale={1.05} cloth="#7D8460" clothDark="#4D3826" pose="sit" />
      </g>

      {/* bench, grinding stone and pots */}
      <g transform="translate(90 646)">
        <rect x={0} y={0} width={130} height={12} rx={3} fill="#8A653D" />
        <rect x={8} y={12} width={8} height={42} fill="#6B4526" />
        <rect x={112} y={12} width={8} height={42} fill="#6B4526" />
        <path d="M14 -4 q50 -18 102 0" fill="none" stroke="#B08A58" strokeWidth={3} opacity={0.6} />
      </g>
      <g transform="translate(494 660)">
        <ellipse cx={0} cy={18} rx={52} ry={13} fill="#7C5A3A" opacity={0.4} />
        <path d="M-46 10 q46 -18 92 0 q-10 12 -92 0 Z" fill="#8E8170" />
        <ellipse cx={4} cy={4} rx={33} ry={8} fill="#A79A86" />
        <rect x={-10} y={-16} width={52} height={12} rx={5} fill="#B5A890" transform="rotate(-8)" />
      </g>
      <g transform="translate(504 592)">
        <path d="M-4 0 q-22 12 -7 30 q18 -4 27 -20 Z" fill="#A9704A" />
        <path d="M-4 0 q2 -18 12 -24 q8 16 6 26 q-10 6 -18 -2 Z" fill="#C08A5A" />
        <ellipse cx={2} cy={2} rx={14} ry={5} fill="#7C4E32" />
      </g>

      {/* lamp and coffee on the mat */}
      <g transform="translate(430 668)" opacity={0.6 + familyProgress * 0.4}>
        <ellipse cx={0} cy={0} rx={18} ry={6} fill="#6B4526" />
        <rect x={-3} y={-28} width={6} height={28} fill="#8B5E2A" />
        <path d="M-8 -28 q8 -14 16 0 q-8 8 -16 0" fill={`rgba(255,203,126,${0.55 + lampFlicker * 0.3})`} />
        <ellipse cx={0} cy={-30} rx={30} ry={18} fill={`url(#s02-lamp-glow)`} opacity={0.8} />
      </g>

      {/* kolam at the threshold */}
      <g transform="translate(300 756)" opacity={0.72}>
        {[0, 1, 2, 3].map((ring) => (
          <circle key={ring} cx={0} cy={0} r={8 + ring * 9} fill="none" stroke="#F8EBD0" strokeWidth={1.4} strokeDasharray="2 5" />
        ))}
        {Array.from({ length: 8 }, (_, petal) => {
          const angle = (petal / 8) * Math.PI * 2;
          return (
            <ellipse
              key={petal}
              cx={Math.cos(angle) * 26}
              cy={Math.sin(angle) * 12}
              rx={9}
              ry={4}
              fill="none"
              stroke="#F8EBD0"
              strokeWidth={1.3}
              opacity={0.8}
              transform={`rotate(${(petal / 8) * 360} ${Math.cos(angle) * 26} ${Math.sin(angle) * 12})`}
            />
          );
        })}
      </g>

      {/* cow and chickens */}
      <g transform="translate(642 588)">
        <ellipse cx={0} cy={74} rx={62} ry={12} fill="#5E4328" opacity={0.26} />
        <ellipse cx={0} cy={22} rx={58} ry={30} fill="#E9DFC9" />
        <path d="M-40 0 Q0 -22 44 2 L38 18 Q0 2 -34 18 Z" fill="#F2E9D6" />
        <path d="M42 4 Q66 -8 76 8 Q64 20 42 18 Z" fill="#DED2BA" />
        <path d="M58 -4 Q66 -20 76 -8" fill="none" stroke="#A99570" strokeWidth={5} strokeLinecap="round" />
        <path d="M58 4 Q72 -2 80 4" fill="none" stroke="#A99570" strokeWidth={4} strokeLinecap="round" />
        <circle cx={60} cy={12} r={2.6} fill="#2E2014" />
        <line x1={-28} y1={44} x2={-30} y2={70} stroke="#CFC2A6" strokeWidth={6} strokeLinecap="round" />
        <line x1={12} y1={44} x2={14} y2={70} stroke="#CFC2A6" strokeWidth={6} strokeLinecap="round" />
        <path d="M-46 8 q-10 18 0 30" fill="none" stroke="#A99570" strokeWidth={3} />
        <path d="M-58 6 Q-112 -4 -150 18" fill="none" stroke="#8A744E" strokeWidth={2} opacity={0.7} />
      </g>
      {[0, 1, 2].map((hen) => (
        <g key={hen} transform={`translate(${520 + hen * 28} ${844 - (hen % 2) * 10})`}>
          <ellipse cx={0} cy={0} rx={10} ry={6} fill="#F0E4CC" />
          <circle cx={10} cy={-4} r={4} fill="#E6D7B9" />
          <circle cx={12} cy={-5} r={1.2} fill="#3A2A1A" />
          <path d="M14 -4 l6 -2 l-6 -3 Z" fill="#C98A3E" />
          <path d="M-4 6 l-1 8 M2 6 l1 8" stroke="#B5873E" strokeWidth={1.6} />
        </g>
      ))}
    </g>
  );
}

/* ────────────────────────────── world ────────────────────────────── */

function RuralWorld({
  seconds,
  focusX = 0.5,
  focusY = 0.54,
  zoomFrom = 1,
  zoomTo = 1.06,
  familyProgress = 0,
}: {
  seconds: number;
  focusX?: number;
  focusY?: number;
  zoomFrom?: number;
  zoomTo?: number;
  familyProgress?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = cameraTransform(frame, fps, { seconds, focusX, focusY, zoomFrom, zoomTo });
  const t = frame / fps;
  const sway = t * 2.4;
  const lampFlicker = 0.5 + Math.sin(frame * 0.19) * 0.2 + Math.sin(frame * 0.07) * 0.12;

  return (
    <g transform={cam.transform}>
      <defs>
        <linearGradient id="s02-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.skyTop} />
          <stop offset="52%" stopColor={PALETTE.skyMid} />
          <stop offset="100%" stopColor={PALETTE.skyLow} />
        </linearGradient>
        <radialGradient id="s02-sun">
          <stop offset="0%" stopColor="#FFF4D2" />
          <stop offset="46%" stopColor={PALETTE.sun} />
          <stop offset="100%" stopColor="#E8B96A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s02-hill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.hillFar} />
          <stop offset="100%" stopColor={PALETTE.hillNear} />
        </linearGradient>
        <linearGradient id="s02-roof" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.roofLight} />
          <stop offset="48%" stopColor={PALETTE.roof} />
          <stop offset="100%" stopColor={PALETTE.roofDark} />
        </linearGradient>
        <linearGradient id="s02-wall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCBF91" />
          <stop offset="55%" stopColor={PALETTE.wall} />
          <stop offset="100%" stopColor={PALETTE.wallShade} />
        </linearGradient>
        <linearGradient id="s02-pillar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A5F3A" />
          <stop offset="45%" stopColor="#C69A68" />
          <stop offset="100%" stopColor="#6B4526" />
        </linearGradient>
        <radialGradient id="s02-door-glow" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#FFD08A" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#C97A3E" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3A2317" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s02-lamp-glow">
          <stop offset="0%" stopColor={PALETTE.lamp} stopOpacity="0.5" />
          <stop offset="100%" stopColor={PALETTE.lamp} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s02-vignette" cx="50%" cy="46%" r="72%">
          <stop offset="52%" stopColor="#2A160A" stopOpacity="0" />
          <stop offset="100%" stopColor="#2A160A" stopOpacity="0.48" />
        </radialGradient>
        <linearGradient id="s02-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8E6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFF8E6" stopOpacity="0" />
        </linearGradient>
        <filter id="s02-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="s02-foliage-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <rect x={-240} y={-160} width={2400} height={1300} fill={`url(#s02-sky)`} />

      {/* sun and haze */}
      <circle cx={1510 + t * 1.6} cy={250} r={190} fill={`url(#s02-sun)`} opacity={0.62} />
      <circle cx={1510 + t * 1.6} cy={250} r={74} fill="#FFEEC2" opacity={0.9} />
      <circle cx={1510 + t * 1.6} cy={250} r={138} fill="none" stroke="#FFE9B9" strokeWidth={3} opacity={0.18} />
      {[0, 1, 2].map((band) => (
        <ellipse
          key={band}
          cx={960 + band * 120}
          cy={470 - band * 26}
          rx={860 + band * 120}
          ry={26 + band * 8}
          fill={PALETTE.haze}
          opacity={0.18 - band * 0.035}
        />
      ))}
      {[
        { x: 280, y: 190, w: 520, h: 46, o: 0.32 },
        { x: 760, y: 112, w: 620, h: 34, o: 0.24 },
        { x: 1240, y: 150, w: 480, h: 52, o: 0.28 },
        { x: 420, y: 300, w: 700, h: 30, o: 0.16 },
      ].map((cloud, index) => (
        <ellipse
          key={index}
          cx={cloud.x + t * 2}
          cy={cloud.y}
          rx={cloud.w / 2}
          ry={cloud.h / 2}
          fill={`url(#s02-cloud)`}
          opacity={cloud.o}
          filter="url(#s02-soft-blur)"
        />
      ))}

      {/* light shafts */}
      {[0, 1, 2, 3].map((ray) => (
        <polygon
          key={ray}
          points={`1510,250 ${250 + ray * 170},1080 ${610 + ray * 170},1080`}
          fill="#FFE9B9"
          opacity={0.035 + Math.sin(t * 0.2 + ray) * 0.008}
        />
      ))}

      {/* distant hills and tree line */}
      <path d="M-100 552 Q210 486 470 536 Q720 472 990 520 Q1240 470 1500 522 Q1730 482 2020 536 L2020 624 L-100 624 Z" fill={PALETTE.hillFar} opacity={0.62} />
      <path d="M-100 584 Q250 526 520 566 Q800 512 1080 560 Q1370 516 1660 562 Q1850 536 2020 566 L2020 676 L-100 676 Z" fill={PALETTE.hillNear} opacity={0.74} />

      {/* small temple gopuram on the horizon */}
      <g transform="translate(1110 468)" opacity={0.56}>
        <rect x={-34} y={42} width={68} height={62} fill="#8E7A50" />
        <path d="M-42 42 L0 -58 L42 42 Z" fill="#9E8A5A" />
        <path d="M-30 42 L0 -34 L30 42 Z" fill="#8A7448" />
        <path d="M-18 42 L0 -10 L18 42 Z" fill="#77633C" />
        <rect x={-3} y={-74} width={6} height={18} fill="#6E5A36" />
      </g>

      {/* palms */}
      <Palm x={1650} y={700} height={382} color={PALETTE.oliveDark} sway={sway * 6} opacity={0.9} />
      <Palm x={1800} y={684} height={330} color={PALETTE.olive} sway={sway * 5 + 8} opacity={0.78} />
      <Palm x={1280} y={616} height={252} color={PALETTE.oliveDark} sway={sway * 4 + 14} opacity={0.62} />
      <Palm x={1030} y={604} height={196} color={PALETTE.olive} sway={sway * 3 + 4} opacity={0.48} />
      <Palm x={780} y={606} height={168} color={PALETTE.oliveDark} sway={sway * 2.4 + 12} opacity={0.36} />

      {/* fields */}
      <Paddy sway={sway} />

      {/* long shadows and soil speckle */}
      <path d="M20 880 L600 820 L780 900 L140 980 Z" fill="#6E4E2F" opacity={0.12} />
      <path d="M1500 780 L1800 760 L1880 860 L1560 900 Z" fill="#6E4E2F" opacity={0.1} />
      {Array.from({ length: 46 }, (_, speck) => (
        <ellipse
          key={speck}
          cx={seededUnit(91, speck) * 1960 - 20}
          cy={660 + seededUnit(92, speck) * 380}
          rx={2 + seededUnit(93, speck) * 5}
          ry={1 + seededUnit(94, speck) * 1.6}
          fill="#6E5733"
          opacity={0.16 + seededUnit(95, speck) * 0.12}
        />
      ))}

      {/* farm work */}
      <BullockCart />
      <TransplantingWomen sway={sway} />
      <BullockTeam x={770} y={796} progress={mix(0, 1, progressAtFrame(frame, { duration: secondsToFrames(seconds, fps) }))} dust={t} />

      {/* village house and joint family */}
      <VillageHouse familyProgress={familyProgress} lampFlicker={lampFlicker} />

      {/* foreground grass framing */}
      <path d="M-40 1080 Q40 930 140 1010 Q170 940 230 1000 L250 1080 Z" fill="#6E6436" opacity={0.5} />
      <path d="M1700 1080 Q1760 940 1860 1000 Q1900 930 1960 1010 L2000 1080 Z" fill="#5A542D" opacity={0.48} />
      {Array.from({ length: 24 }, (_, blade) => {
        const bx = seededUnit(61, blade) * 1920;
        const by = 1040 + seededUnit(62, blade) * 40;
        const bh = 30 + seededUnit(63, blade) * 54;
        return (
          <path
            key={blade}
            d={`M${bx} ${by} q${Math.sin(sway + blade) * 6} ${-bh * 0.5} ${Math.sin(sway + blade) * 12} ${-bh}`}
            fill="none"
            stroke="#4F4A28"
            strokeWidth={3}
            opacity={0.45}
          />
        );
      })}

      {/* dust motes */}
      {Array.from({ length: 30 }, (_, mote) => {
        const life = (t * 0.03 + seededUnit(41, mote)) % 1;
        return (
          <circle
            key={mote}
            cx={seededUnit(42, mote) * 1920 + Math.sin(t * 0.3 + mote) * 24}
            cy={240 + seededUnit(43, mote) * 720 - life * 90}
            r={1.2 + seededUnit(44, mote) * 2.2}
            fill="#FFF0C9"
            opacity={Math.sin(life * Math.PI) * 0.4}
          />
        );
      })}

      {/* birds */}
      {Array.from({ length: 7 }, (_, bird) => {
        const bx = ((seededUnit(51, bird) * 2000 + t * (13 + bird * 2)) % 2100) - 90;
        const by = 150 + seededUnit(52, bird) * 170;
        const flap = Math.sin(t * 5 + bird) * 4;
        return (
          <path
            key={bird}
            d={`M${bx} ${by} q8 ${-6 + flap} 16 0 M${bx + 16} ${by} q8 ${-6 + flap} 16 0`}
            fill="none"
            stroke="#4C3B22"
            strokeWidth={2.2}
            opacity={0.42}
            strokeLinecap="round"
          />
        );
      })}

      {/* out-of-focus foreground framing */}
      <g filter="url(#s02-foliage-blur)" opacity={0.34}>
        <path d="M-70 10 Q40 40 120 0 Q90 76 150 116 Q40 108 10 190 Q-40 110 -70 130 Z" fill="#4D4A28" />
        <path d="M1990 6 Q1880 42 1806 6 Q1844 80 1774 120 Q1884 112 1912 190 Q1960 112 1990 130 Z" fill="#4D4A28" />
        <path d="M-40 1140 Q50 1020 150 1060 Q200 1016 250 1090 L262 1140 Z" fill="#403E22" />
        <path d="M1960 1140 Q1880 1020 1790 1060 Q1740 1018 1690 1090 L1678 1140 Z" fill="#403E22" />
      </g>

      <rect x={-240} y={-160} width={2400} height={1300} fill={`url(#s02-vignette)`} />
    </g>
  );
}

/* ────────────────────────── communication props ────────────────────────── */

function Newspaper({ progress }: { progress: number }) {
  return (
    <g transform="translate(1220 570) rotate(-5)" opacity={progress}>
      <ellipse cx={0} cy={290} rx={250} ry={34} fill="#1E1008" opacity={0.34} />
      <g transform={`scale(1 ${mix(0.2, 1, progress)})`}>
        <rect x={-236} y={-268} width={472} height={540} rx={4} fill="#F2E3C5" />
        <rect x={-236} y={-268} width={472} height={540} rx={4} fill="none" stroke="#BBA077" strokeWidth={2} />
        <line x1={0} y1={-268} x2={0} y2={272} stroke="#C6AE86" strokeWidth={2} />
        <line x1={-226} y1={-190} x2={-12} y2={-190} stroke="#7C5A3A" strokeWidth={3} />
        <text x={-226} y={-204} fontSize={30} fill="#5E3D25" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
          செய்தி
        </text>
        <text x={-226} y={-168} fontSize={12} fill="#8A6A44" fontFamily="Arial, sans-serif" letterSpacing={3}>
          DAILY CHRONICLE
        </text>
        <line x1={-226} y1={-156} x2={-12} y2={-156} stroke="#8A6A44" strokeWidth={1.4} />
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <g key={row}>
            <line x1={-226} y1={-136 + row * 26} x2={-60 + (row % 3) * 18} y2={-136 + row * 26} stroke="#6B4A2E" strokeWidth={5} opacity={0.62} />
            <line x1={-226} y1={-124 + row * 26} x2={-34 + (row % 2) * 26} y2={-124 + row * 26} stroke="#8C6A44" strokeWidth={2.4} opacity={0.5} />
          </g>
        ))}
        <rect x={-226} y={40} width={200} height={148} fill="#D8C49E" stroke="#A98C62" strokeWidth={2} />
        <path d="M-226 158 Q-170 118 -118 150 Q-64 112 -26 148 L-26 188 L-226 188 Z" fill="#9C8A58" />
        <circle cx={-70} cy={80} r={24} fill="#C8A66A" />
        <path d="M-226 120 Q-170 96 -110 122 Q-64 100 -26 118" fill="none" stroke="#8C7A4C" strokeWidth={3} />
        {Array.from({ length: 10 }, (_, row) => (
          <g key={row}>
            <line x1={12} y1={-238 + row * 26} x2={216} y2={-238 + row * 26} stroke={row === 0 ? "#6B4A2E" : "#8C6A44"} strokeWidth={row === 0 ? 4 : 2.2} opacity={0.62} />
            <line x1={12} y1={-226 + row * 26} x2={190 + (row % 3) * 14} y2={-226 + row * 26} stroke="#9C7C56" strokeWidth={1.8} opacity={0.5} />
          </g>
        ))}
        {Array.from({ length: 8 }, (_, row) => (
          <line key={row} x1={-226} y1={206 + row * 7} x2={216} y2={206 + row * 7} stroke="#8C6A44" strokeWidth={1.6} opacity={0.22} />
        ))}
      </g>
      {/* hands holding the paper */}
      <path d="M-180 246 q34 -18 74 0 q18 12 4 26 q-46 18 -86 0 q-12 -14 8 -26 Z" fill="#6B4429" />
      <path d="M180 240 q-34 -18 -74 0 q-18 12 -4 26 q46 18 86 0 q12 -14 -8 -26 Z" fill="#6B4429" />
    </g>
  );
}

function RadioSet({ progress, pulse }: { progress: number; pulse: number }) {
  return (
    <g transform="translate(556 840) scale(0.86)" opacity={progress}>
      <ellipse cx={0} cy={154} rx={240} ry={28} fill="#1E1008" opacity={0.4} />
      {/* table */}
      <rect x={-248} y={124} width={496} height={22} rx={5} fill="#6B4526" />
      <rect x={-222} y={146} width={14} height={76} fill="#55351F" />
      <rect x={208} y={146} width={14} height={76} fill="#55351F" />

      {/* cabinet */}
      <rect x={-186} y={-8} width={372} height={132} rx={16} fill={`url(#s02-radio-wood)`} />
      <rect x={-174} y={3} width={348} height={110} rx={12} fill="none" stroke="#D4A574" strokeWidth={1.6} opacity={0.5} />
      <rect x={-158} y={18} width={200} height={80} rx={8} fill="#3A2415" />
      {Array.from({ length: 9 }, (_, slat) => (
        <line key={slat} x1={-150} y1={26 + slat * 8} x2={34} y2={26 + slat * 8} stroke="#8A6238" strokeWidth={4} opacity={0.65} />
      ))}
      <rect x={60} y={20} width={118} height={38} rx={5} fill="#E9CF9E" />
      {Array.from({ length: 13 }, (_, tick) => (
        <line key={tick} x1={68 + tick * 8} y1={26} x2={68 + tick * 8} y2={tick % 3 === 0 ? 38 : 33} stroke="#6B4A2E" strokeWidth={1.2} />
      ))}
      <line x1={mixedDial(pulse)} y1={24} x2={mixedDial(pulse)} y2={44} stroke="#B9603C" strokeWidth={2.4} />
      <circle cx={82} cy={78} r={10} fill="#C79A5B" stroke="#4A2E19" strokeWidth={2} />
      <circle cx={126} cy={78} r={10} fill="#C79A5B" stroke="#4A2E19" strokeWidth={2} />
      <circle cx={170} cy={78} r={10} fill="#C79A5B" stroke="#4A2E19" strokeWidth={2} />
      <text x={0} y={116} textAnchor="middle" fontSize={10} fill="#F0D6A4" fontFamily="Arial, sans-serif" letterSpacing={4} opacity={0.8}>
        RADIO
      </text>

      {/* sound waves travelling slowly */}
      {[0, 1, 2, 3].map((ring) => {
        const wave = ((pulse * 0.22 + ring / 4) % 1);
        return (
          <path
            key={ring}
            d={`M210 ${-40 + ring * 20} q${40 + wave * 100} ${20 + ring * 4} ${60 + wave * 130} ${52 + ring * 8}`}
            fill="none"
            stroke="#EAD3A4"
            strokeWidth={3}
            opacity={(1 - wave) * 0.34}
            strokeLinecap="round"
          />
        );
      })}
      <ellipse cx={0} cy={62} rx={220} ry={90} fill={`url(#s02-radio-glow)`} opacity={0.5 + pulse * 0.2} />
    </g>
  );
}

function mixedDial(pulse: number) {
  return 70 + (Math.sin(pulse * 0.2) * 0.5 + 0.5) * 96;
}

function Letter({ write, fold, travel }: { write: number; fold: number; travel: number }) {
  const route = { x0: 980, y0: 760, cx: 1200, cy: 380, x1: 1560, y1: 348 };
  const p = travel;
  const px = (1 - p) ** 2 * route.x0 + 2 * (1 - p) * p * route.cx + p ** 2 * route.x1;
  const py = (1 - p) ** 2 * route.y0 + 2 * (1 - p) * p * route.cy + p ** 2 * route.y1;

  return (
    <g>
      <path d={`M${route.x0} ${route.y0} Q${route.cx} ${route.cy} ${route.x1} ${route.y1}`} fill="none" stroke="#F2D9A8" strokeWidth={2.4} strokeDasharray="7 9" opacity={0.5 * write} />

      <g transform="translate(940 560)" opacity={mix(0, 1, write) * (1 - fold * 0.2)}>
        <ellipse cx={0} cy={168} rx={200} ry={28} fill="#1E1008" opacity={0.3} />
        <g transform={`scale(1 ${mix(0.15, 1, write)})`}>
          <rect x={-198} y={-150} width={396} height={300} rx={5} fill="#F8EDD4" />
          <rect x={-198} y={-150} width={396} height={300} rx={5} fill="none" stroke="#C1A67A" strokeWidth={2} />
          <rect x={-198} y={-150} width={396} height={54} fill="#EBD8B4" />
          <text x={-172} y={-112} fontSize={20} fill="#6B4A2E" fontFamily={tamilFonts.serif} lang="ta">
            அன்புள்ள தாயே,
          </text>
          {Array.from({ length: 7 }, (_, line) => {
            const lp = clamp(write * 7 - line, 0, 1);
            return (
              <line
                key={line}
                x1={-168}
                y1={-64 + line * 27}
                x2={-168 + 310 * lp}
                y2={-64 + line * 27}
                stroke="#6B4A2E"
                strokeWidth={2.2}
                strokeLinecap="round"
                opacity={0.72}
              />
            );
          })}
          <rect x={116} y={-136} width={54} height={58} rx={3} fill="#D6B07A" stroke="#A8814C" strokeWidth={1.5} />
          <circle cx={143} cy={-108} r={13} fill="#9C5B3A" opacity={0.7} />
          <line x1={-168} y1={118} x2={40} y2={118} stroke="#8A6A44" strokeWidth={2} opacity={0.5} />
          <text x={-168} y={142} fontSize={13} fill="#8A6A44" fontFamily="Arial, sans-serif" letterSpacing={1.6}>
            WITH LOVE
          </text>
        </g>
        <path d="M-180 128 q30 -16 58 0 q10 12 -4 20 q-36 12 -62 0 q-8 -12 8 -20 Z" fill="#6B4429" opacity={0.9} />
      </g>

      {/* folded envelope flying to the village */}
      <g transform={`translate(${px} ${py}) rotate(${mix(-8, 10, p)}) scale(${mix(0.7, 0.42, p)})`} opacity={fold * (1 - Math.max(0, travel - 0.92) * 6)}>
        <rect x={-70} y={-44} width={140} height={88} rx={4} fill="#EFD9B4" stroke="#A8814C" strokeWidth={2} />
        <polygon points="-70,-44 0,12 70,-44" fill="#D8B481" stroke="#A8814C" strokeWidth={1.4} />
        <circle cx={0} cy={10} r={7} fill="#B9603C" opacity={0.8} />
        <path d="M-54 22 L-20 40 M54 22 L20 40" stroke="#A8814C" strokeWidth={1.4} opacity={0.6} />
      </g>

      {/* arrival marker at the village */}
      <g transform="translate(1560 348)" opacity={travel}>
        <circle r={10 + Math.sin(travel * 8) * 2} fill="#FFE4AE" opacity={0.5} />
        <circle r={4} fill="#FFF5D8" />
      </g>
    </g>
  );
}

/* ────────────────────────────── captions ────────────────────────────── */

function BeatCaption({
  tamil,
  english,
  progress,
  x = 92,
  y = 960,
}: {
  tamil: string;
  english: string;
  progress: number;
  x?: number;
  y?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={progress}>
      <rect x={-22} y={-56} width={640} height={104} rx={14} fill="#20120A" opacity={0.6} />
      <rect x={-22} y={-56} width={640} height={104} rx={14} fill="none" stroke={PALETTE.brass} strokeWidth={1.2} opacity={0.48} />
      <circle cx={0} cy={-18} r={5} fill={PALETTE.brass} />
      <text x={18} y={-8} fontSize={30} fill="#F9EBD0" fontFamily={tamilFonts.serif} fontWeight="bold" lang="ta">
        {tamil}
      </text>
      <text x={0} y={26} fontSize={13} fill="#D8B77E" fontFamily="Arial, sans-serif" letterSpacing={3.2}>
        {english}
      </text>
    </g>
  );
}

/* ────────────────────────────── scene ────────────────────────────── */

export type S02SilentGenerationProps = {
  seconds: number;
  withAudio?: boolean;
};

/**
 * S02 — Silent Generation (1928-1945).
 *
 * Beat windows follow the corrected cue sheet. Visual detail tracks the Tamil
 * narration inside each cue: arrival/title, farming and family trades, letters /
 * newspapers / radio, then the joint family. No full cue is left without
 * picture.
 */
export function S02SilentGeneration({ withAudio = true }: S02SilentGenerationProps) {
  const { fps } = useVideoConfig();
  const cueStart = analogCueStarts("S02", fps);
  const farming = cueStart(2);
  const trades = cueStart(3);
  const tools = cueStart(4);
  const communication = cueStart(5);
  const radio = cueStart(6);
  const letter = cueStart(7);
  const elders = cueStart(8);
  const family = cueStart(9);
  const communicationSeconds = (elders - communication) / fps;
  const familySeconds = (TIMING.durationFrames - family) / fps;

  return (
    <SceneCanvas
      withAudio={withAudio}
      audioStartFrame={TIMING.startFrame}
      audioEndFrame={TIMING.endFrame}
    >
      {/* Beat A — Time Machine lands in 1928 rural Tamil Nadu (S02-a). */}
      <Sequence layout="none" name="S02 A — arrival and title" from={0} durationInFrames={farming}>
        <ArtworkShot assetId="GEN-02-VILLAGE-HERO" grade="village" camera={{ seconds: farming / fps, zoomTo: 1.047 }}
          fallback={<RuralWorld seconds={farming / fps} focusY={0.54} />} />
        <SceneBeat seconds={11} fadeIn={0.25} fadeOut={0.9}>
          <ArrivalRift />
          <GenerationTitle
            name="Silent Generation"
            years="1928 – 1945"
            tamil="அமைதி தலைமுறை"
            startDelay={1.15}
            exitAt={10.15}
            align="center"
            x={1012}
            y={250}
            scale={0.95}
            titleSize={68}
            tone="dark"
            accent="#E5BE80"
            accentDeep="#8C5622"
            ink="#2F1B10"
            paper="#FBF0DA"
            scrim="#F6E9CE"
            scrimOpacity={0.78}
          />
          <BeatCaption
            tamil="காலப் பயணம் · 1928"
            english="THE TIME MACHINE LANDS"
            progress={progressAtFrame(secondsToFrames(2.6, fps), { duration: secondsToFrames(0.6, fps) })}
            x={1160}
            y={968}
          />
        </SceneBeat>
      </Sequence>

      <Sequence layout="none" name="S02 — paddy and livelihoods" from={farming} durationInFrames={trades - farming}>
        <ArtworkShot assetId="GEN-02-VILLAGE-BULLOCK-CART" grade="village"
          camera={{ seconds: (trades - farming) / fps, focusX: 0.74, zoomFrom: 1.06, zoomTo: 1.12 }}
          fallback={<RuralWorld seconds={(trades - farming) / fps} focusX={0.64} />}>
          <VillageDetail assetId="GEN-02-VILLAGE-FARMER-01" x={125} y={407} width={900} height={600} />
        </ArtworkShot>
      </Sequence>

      <Sequence layout="none" name="S02 — passing down a trade" from={trades} durationInFrames={tools - trades}>
        <ArtworkShot assetId="GEN-02-VILLAGE-TRADE-VERANDA" grade="village"
          camera={{ seconds: (tools - trades) / fps, focusX: 0.33, zoomTo: 1.048 }}
          fallback={<RuralWorld seconds={(tools - trades) / fps} focusX={0.34} />}>
          <VillageDetail assetId="GEN-02-VILLAGE-POTTER-01" x={476} y={445} width={575} height={525} />
        </ArtworkShot>
      </Sequence>

      <Sequence layout="none" name="S02 — manual tools" from={tools} durationInFrames={communication - tools}>
        <ArtworkShot assetId="GEN-02-VILLAGE-HERO" grade="village"
          camera={{ seconds: (communication - tools) / fps, focusX: 0.75, zoomTo: 1.05 }}
          fallback={<RuralWorld seconds={(communication - tools) / fps} />}>
          <VillageDetail assetId="GEN-02-VILLAGE-FARM-TOOLS-GROUP" x={880} y={503} width={817} height={460} />
        </ArtworkShot>
      </Sequence>

      <Sequence layout="none" name="S02 — newspaper, radio and letter" from={communication} durationInFrames={elders - communication}>
        <ArtworkShot assetId="GEN-02-COMMS-BG-01" grade="village" camera={{ seconds: communicationSeconds, zoomTo: 1.035 }}
          fallback={<RuralWorld seconds={communicationSeconds} focusX={0.42} zoomFrom={1.14} zoomTo={1.2} />} />
        <rect x={0} y={0} width={1920} height={1080} fill="#2A180C" opacity={0.19} />
        <CommunicationBeat radioAt={radio - communication} letterAt={letter - communication} />
        <BeatCaption tamil="செய்தித்தாள் · வானொலி · கடிதம்" english="INFORMATION MOVED SLOWLY"
          progress={1} x={1160} y={968} />
      </Sequence>

      <Sequence layout="none" name="S02 — respect for elders" from={elders} durationInFrames={family - elders}>
        <ArtworkShot assetId="GEN-02-FAMILY-BG-01" grade="village"
          camera={{ seconds: (family - elders) / fps, focusX: 0.45, zoomTo: 1.055 }}
          fallback={<RuralWorld seconds={(family - elders) / fps} focusX={0.2} zoomFrom={1.25} zoomTo={1.3} familyProgress={1} />}>
          <VillageDetail assetId="GEN-02-FAMILY-ELDER-01" x={350} y={400} width={1030} height={686} />
        </ArtworkShot>
        <BeatCaption tamil="பெரியவர்களுக்கு மரியாதை" english="RESPECT FOR ELDERS"
          progress={1} x={1160} y={968} />
      </Sequence>

      {/* Beat D — joint family and the hand-off to 1946 (S02-c). */}
      <Sequence layout="none" name="S02 D — joint family and 1946" from={family} durationInFrames={TIMING.durationFrames - family}>
        <RuralWorld seconds={familySeconds} focusX={0.2} focusY={0.6} zoomFrom={1.3} zoomTo={1.38} familyProgress={1} />
        <SceneBeat seconds={familySeconds} fadeIn={0.7} fadeOut={0}>
          <WarmFamilyLight />
          <GenerationBadge name="Silent Generation" years="1928 – 1945" x={72} y={66} opacity={0.9} />
          <BeatCaption
            tamil="கூட்டு குடும்பம்"
            english="JOINT FAMILY"
            progress={progressAtFrame(secondsToFrames(0.55, fps), { duration: secondsToFrames(0.6, fps) })}
            x={640}
            y={968}
          />
          <g>
            <TimeMachineTransition
              seconds={familySeconds}
              startYear={1945}
              endYear={1946}
              cx={1570}
              cy={596}
              rx={132}
              ry={96}
              portalDelay={0.95}
              portalDuration={2.6}
              intensity={0.9}
              yearX={1570}
              yearY={792}
              yearScale={0.54}
              yearDelay={1.28}
              yearDuration={1.35}
              label="NEXT"
              seamColor="#F5D9A1"
            />
          </g>
        </SceneBeat>
      </Sequence>
    </SceneCanvas>
  );
}

/* ─────────────────────── beat-specific overlays ─────────────────────── */

function ArrivalRift() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = progressAtFrame(frame, { duration: secondsToFrames(0.9, fps), easing: "outCubic" });
  const close = progressAtFrame(frame - secondsToFrames(1.9, fps), { duration: secondsToFrames(1.4, fps) });
  return (
    <g opacity={open * (1 - close)}>
      <ellipse cx={960} cy={390} rx={330} ry={240} fill="#DFF9FF" opacity={0.12} />
      <ellipse cx={960} cy={390} rx={250} ry={180} fill="none" stroke="#8DFBFF" strokeWidth={3} opacity={0.5} />
      <ellipse cx={960} cy={390} rx={180} ry={128} fill="#BFFBFF" opacity={0.1} />
      {Array.from({ length: 12 }, (_, streak) => {
        const angle = (streak / 12) * Math.PI * 2 + frame * 0.012;
        return (
          <line
            key={streak}
            x1={960 + Math.cos(angle) * 250}
            y1={390 + Math.sin(angle) * 180}
            x2={960 + Math.cos(angle) * 360}
            y2={390 + Math.sin(angle) * 260}
            stroke="#9DF7FF"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.32}
          />
        );
      })}
      <circle cx={960} cy={390} r={60} fill="#F6FEFF" opacity={0.8} />
    </g>
  );
}

function VillageDetail({ assetId, x, y, width, height }: { assetId: string; x: number; y: number; width: number; height: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = progressAtFrame(frame, { duration: AT(0.5, fps), easing: "outCubic" });
  return (
    <g transform={`translate(${(1 - settle) * 18} 0)`}>
      <ellipse cx={x + width / 2} cy={y + height - 15} rx={width * 0.22} ry={height * 0.043} fill="#22170e" opacity={0.29} />
      <ArtworkBox assetId={assetId} x={x} y={y} width={width} height={height} grade="village" />
    </g>
  );
}

function CommunicationBeat({ radioAt, letterAt }: { radioAt: number; letterAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const reveal = (at: number, seconds: number) => progressAtFrame(frame - at, { duration: AT(seconds, fps), easing: "outCubic" });
  const newspaper = 0.46 + 0.54 * reveal(0, 0.25) * (1 - 0.43 * reveal(letterAt, 0.34));
  const radio = reveal(radioAt - AT(0.15, fps), 0.32);
  const write = reveal(letterAt, 0.72);
  const fold = reveal(letterAt + AT(1.1, fps), 0.55);
  const travel = reveal(letterAt + AT(1.65, fps), 2);

  return (
    <g>
      <defs>
        <linearGradient id="s02-radio-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A9704A" />
          <stop offset="55%" stopColor="#7C4E32" />
          <stop offset="100%" stopColor="#4A2E1D" />
        </linearGradient>
        <radialGradient id="s02-radio-glow">
          <stop offset="0%" stopColor="#FFD58B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFD58B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${590 * write} ${202 * write}) scale(${1 - 0.3 * write})`}>
        <Newspaper progress={newspaper} />
      </g>
      <g opacity={radio}>
        <ellipse cx={525} cy={794} rx={254} ry={46} fill="#1e1008" opacity={0.45} />
        <ArtworkBox assetId="GEN-02-COMMS-RADIO-01" x={215} y={395 - 16 * radio} width={650} height={440} grade="village"
          fallback={<g transform="translate(-35 -105)"><RadioSet progress={1} pulse={t * 6} /></g>} />
        <ellipse cx={546} cy={681} rx={94} ry={30} fill="url(#s02-radio-glow)" opacity={0.85 + 0.15 * Math.sin(t * 8)} />
      </g>
      <g transform="translate(90 0)">
        <Letter write={write} fold={fold} travel={travel} />
      </g>
    </g>
  );
}

function WarmFamilyLight() {
  const frame = useCurrentFrame();
  const flicker = 0.65 + Math.sin(frame * 0.21) * 0.12 + Math.sin(frame * 0.07) * 0.08;
  return (
    <g>
      <defs>
        <radialGradient id="s02-family-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFC978" stopOpacity={0.3 * flicker} />
          <stop offset="62%" stopColor="#E8A34E" stopOpacity={0.12 * flicker} />
          <stop offset="100%" stopColor="#E8A34E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s02-floor-warm" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F3C475" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F3C475" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx={640} cy={690} rx={620} ry={330} fill="url(#s02-family-warm)" />
      <rect x={0} y={760} width={1920} height={320} fill="url(#s02-floor-warm)" />
      <g opacity={0.7}>
        <ellipse cx={360} cy={1010} rx={120} ry={22} fill="#2A160A" opacity={0.4} />
        <rect x={344} y={900} width={10} height={110} fill="#8B5E2A" />
        <path d="M-24 -8 q24 -30 48 0 q-24 18 -48 0" transform="translate(349 900)" fill={`rgba(255,203,126,${flicker})`} />
        <ellipse cx={349} cy={892} rx={80} ry={50} fill="#FFC978" opacity={0.12} />
      </g>
    </g>
  );
}
