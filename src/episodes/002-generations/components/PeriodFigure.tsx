export type FigureProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: "stand" | "walk" | "sit" | "child" | "bend";
  skin?: string;
  hair?: string;
  top?: string;
  bottom?: string;
  saree?: boolean;
  veshti?: boolean;
  armRaise?: number;
  legPhase?: number;
  headTilt?: number;
  moustache?: boolean;
  glasses?: boolean;
  grey?: boolean;
  rim?: string;
};

/**
 * Flat period figure for the S03/S04 interiors.
 *
 * Proportions are deliberately simple but jointed: head, neck, shoulders, waist,
 * lap and feet are separate shapes so seated figures do not collapse into a
 * single blob at large scales.
 */
export function PeriodFigure({
  x,
  y,
  scale = 1,
  facing = 1,
  pose = "stand",
  skin = "#8A5E3C",
  hair = "#241710",
  top = "#F2E5C9",
  bottom = "#4A3A2A",
  saree = false,
  veshti = false,
  armRaise = 0,
  legPhase = 0,
  headTilt = 0,
  moustache = false,
  glasses = false,
  grey = false,
  rim = "#FFE1B0",
}: FigureProps) {
  const seated = pose === "sit";
  const child = pose === "child";
  const bend = pose === "bend";
  const s = (child ? 0.68 : 1) * scale;
  const hairColor = grey ? "#CFC6B6" : hair;
  const stride = pose === "walk" ? Math.sin(legPhase) * 9 : 0;
  const hipY = seated ? -10 : bend ? -34 : -44;
  const shoulderY = seated ? -58 : bend ? -64 : -80;
  const headY = seated ? -80 : bend ? -80 : -104;
  const headR = seated ? 13.5 : 14;
  const handX = (seated ? 30 : 30) + armRaise * 0.62;
  const handY = (seated ? -34 : -50) - armRaise * 1.45;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {/* legs / drape */}
      {seated ? (
        <>
          <ellipse cx={0} cy={-8} rx={27} ry={12} fill={bottom} />
          <path d="M-25 -8 Q0 -20 25 -8" fill="none" stroke={bottom} strokeWidth={9} />
          <path d="M-25 -8 Q-32 -2 -24 2 M25 -8 Q32 -2 24 2" fill="none" stroke={skin} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        </>
      ) : bend ? (
        <>
          <path d="M-14 0 L-18 -34 L-4 -36 L2 0 Z" fill={bottom} />
          <path d="M6 0 L4 -34 L18 -36 L22 0 Z" fill={bottom} />
        </>
      ) : (
        <>
          <path d={`M-14 0 L${-8 - stride} -42 L${2 - stride * 0.4} -42 L4 0 Z`} fill={bottom} />
          <path d={`M6 0 L${3 + stride * 0.5} -42 L${13 + stride} -42 L18 0 Z`} fill={bottom} />
          <path d={`M-15 1 l-4 3 M18 1 l4 3`} stroke="#2E1A0D" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          {veshti && (
            <>
              <path d={`M-16 1 L-20 -30 L22 -30 L25 1 Z`} fill={bottom} />
              <path d={`M-16 1 L-20 -7 L22 -7 L25 1 Z`} fill="#C79A5B" opacity={0.45} />
            </>
          )}
        </>
      )}

      {/* torso: shoulders, waist, then drape */}
      <path
        d={
          seated
            ? "M-16 -22 Q-21 -48 -12 -58 Q0 -64 12 -58 Q21 -48 16 -22 Q0 -15 -16 -22 Z"
            : bend
              ? "M-18 -32 Q-22 -58 -12 -68 Q0 -74 12 -68 Q22 -58 18 -32 Q0 -25 -18 -32 Z"
              : "M-17 -38 Q-22 -68 -12 -82 Q0 -88 12 -82 Q22 -68 17 -38 Q0 -31 -17 -38 Z"
        }
        fill={top}
      />

      {saree ? (
        <>
          <path
            d={
              seated
                ? "M8 -58 Q28 -50 32 -18 L20 -16 Q18 -42 4 -50 Z"
                : "M10 -80 Q34 -66 38 -12 L24 -10 Q22 -58 4 -72 Z"
            }
            fill={top}
            opacity={0.94}
          />
          <path
            d={
              seated
                ? "M-16 -24 Q0 -16 16 -24 L24 -2 Q0 8 -24 -2 Z"
                : "M-17 -40 Q0 -32 17 -40 L25 0 Q0 10 -25 0 Z"
            }
            fill={bottom}
          />
          <path
            d={seated ? "M-14 -24 Q0 -16 14 -24" : "M-15 -40 Q0 -32 15 -40"}
            fill="none"
            stroke="#F5D89C"
            strokeWidth={2.6}
            opacity={0.5}
          />
        </>
      ) : (
        <>
          {veshti && (
            <path
              d={seated ? "M-16 -24 Q0 -15 16 -24 L22 -2 Q0 8 -22 -2 Z" : "M-17 -40 Q0 -32 17 -40 L23 0 Q0 9 -23 0 Z"}
              fill={bottom}
            />
          )}
          <path
            d={seated ? "M-3 -58 L0 -48 L3 -58" : "M-3 -82 L0 -70 L3 -82"}
            fill="none"
            stroke="#B98A54"
            strokeWidth={1.6}
            opacity={0.7}
          />
          {[0, 1].map((button) => (
            <circle
              key={button}
              cx={0}
              cy={(seated ? -44 : -66) + button * 10}
              r={1.3}
              fill="#B98A54"
              opacity={0.7}
            />
          ))}
        </>
      )}

      {/* neck */}
      <rect x={-4} y={seated ? -66 : bend ? -74 : -94} width={8} height={9} rx={3} fill={skin} />

      {/* arms */}
      <path
        d={seated ? `M12 -56 Q24 -48 ${handX} ${handY}` : bend ? "M12 -66 Q24 -54 28 -34" : `M12 -78 Q24 -66 ${handX} ${handY}`}
        fill="none"
        stroke={top}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path
        d={seated ? `M12 -56 Q24 -48 ${handX} ${handY}` : bend ? "M12 -66 Q24 -54 28 -34" : `M12 -78 Q24 -66 ${handX} ${handY}`}
        fill="none"
        stroke={rim}
        strokeWidth={2}
        opacity={0.28}
        strokeLinecap="round"
      />
      <path
        d={seated ? "M-12 -56 Q-24 -48 -24 -34" : bend ? "M-12 -66 Q-24 -54 -24 -34" : "M-12 -78 Q-24 -66 -24 -50"}
        fill="none"
        stroke={top}
        strokeWidth={9}
        strokeLinecap="round"
      />

      <circle cx={handX} cy={handY} r={4.4} fill={skin} />
      <circle cx={seated ? -24 : -24} cy={seated ? -34 : bend ? -34 : -50} r={4.2} fill={skin} />

      {/* head */}
      <g transform={`rotate(${headTilt} 0 ${headY})`}>
        <circle cx={1} cy={headY} r={headR} fill={skin} />
        <path
          d={
            seated
              ? "M-12 -84 Q1 -96 14 -84 Q13 -76 1 -75 Q-11 -76 -12 -84 Z"
              : "M-13 -108 Q1 -121 15 -108 Q14 -99 1 -98 Q-12 -99 -13 -108 Z"
          }
          fill={hairColor}
        />
        {grey && <path d={`M-9 ${headY + 2} Q1 ${headY + 8} 12 ${headY + 2}`} fill="none" stroke={hairColor} strokeWidth={2.4} opacity={0.75} />}
        <g opacity={0.85}>
          <circle cx={-4} cy={headY - 1} r={1.35} fill="#2A1810" />
          <circle cx={6} cy={headY - 1} r={1.35} fill="#2A1810" />
          <path d={`M-3 ${headY + 6} q4 3 7 0`} fill="none" stroke="#5A3424" strokeWidth={1.4} strokeLinecap="round" />
        </g>
        {moustache && (
          <path d={`M-5 ${headY + 5} q5 -3 10 0 q-5 2 -10 0`} fill="#3A2418" opacity={0.95} />
        )}
        {glasses && (
          <g fill="none" stroke="#33251A" strokeWidth={1.6} opacity={0.85}>
            <circle cx={-4} cy={headY - 1} r={4} />
            <circle cx={6} cy={headY - 1} r={4} />
            <line x1={0} y1={headY - 1} x2={2} y2={headY - 1} />
          </g>
        )}
      </g>

      <path
        d={seated ? "M-14 -54 Q-18 -62 -6 -66" : "M-14 -80 Q-18 -88 -6 -94"}
        fill="none"
        stroke={rim}
        strokeWidth={2.4}
        opacity={0.32}
        strokeLinecap="round"
      />
    </g>
  );
}
