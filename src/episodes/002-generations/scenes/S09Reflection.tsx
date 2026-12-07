import { useId, type ReactNode } from "react";
import { mix } from "../../../utils/timing";
import { Caption, displayFont, TamilLine, TapRing, useReveal } from "../components/DigitalDevices";
import { DigitalScene, useDigitalTheme } from "../components/DigitalScene";
import type { DigitalSceneProps } from "../scenes";

export function S09Reflection({ withAudio, theme }: DigitalSceneProps) {
  return <DigitalScene id="S09" withAudio={withAudio} theme={theme} beats={{
    1: <ReflectionLine>ஒவ்வொரு தலைமுறைக்கும் ஒரு தனிச்சிறப்பு</ReflectionLine>,
    2: <Tabletop label="Lived experience"><Notebook x={20} /></Tabletop>,
    3: <Tabletop label="Technology skills"><Tablet x={20} /></Tabletop>,
    4: <Tabletop label="Learn from both"><Notebook x={16} /><Tablet x={241} /></Tabletop>,
    5: <ChooseWhatHelps />,
    6: <PracticalTechnology />,
    7: <Kolam />,
    8: <CareForTools />,
    9: <ReflectionLine>உறவுகளும் மனிதநேயமும்</ReflectionLine>,
  }} />;
}

function TableLight() {
  const id = useId();
  const { background } = useDigitalTheme();
  return <g>
    <defs>
      <radialGradient id={id} cx="21%" cy="95%" r="53%">
        <stop offset="0" stopColor={background} stopOpacity={0.97} />
        <stop offset="64%" stopColor={background} stopOpacity={0.73} />
        <stop offset="100%" stopColor={background} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id})`} />
  </g>;
}

function ReflectionLine({ children }: { children: string }) {
  return <g><TableLight /><TamilLine y={835} size={42}>{children}</TamilLine></g>;
}

function Tabletop({ label, children }: { label: string; children: ReactNode }) {
  const progress = useReveal(0.6);
  return <g>
    <TableLight />
    <g transform={`translate(156 ${716 + 15 * (1 - progress)})`}>{children}</g>
    <Caption y={930}>{label}</Caption>
  </g>;
}

function Notebook({ x }: { x: number }) {
  return <g transform={`translate(${x} 9)`}>
    <path d="M0 17Q52 0 103 19q50-18 103-3v124q-54-13-103 5-49-18-103-4Z" fill="#ddc5a0" stroke="#67492f" strokeWidth={4} />
    <path d="M103 20v124M14 40q39-11 75 1m-75 24q39-11 75 1m-75 25q39-11 75 1m33-50q39-11 73-2m-73 25q39-11 73-2m-73 25q39-11 73-2"
      fill="none" stroke="#886b55" strokeWidth={3} />
  </g>;
}

function Tablet({ x, navigation = false }: { x: number; navigation?: boolean }) {
  const theme = useDigitalTheme();
  const progress = useReveal(1.1, 0.28);
  return <g transform={`translate(${x} 9)`}>
    <rect width={214} height={137} rx={14} fill={theme.background} stroke="#cbc2ae" strokeWidth={4} />
    <rect x={12} y={12} width={190} height={113} rx={8} fill="#2b4d48" />
    <path d={navigation ? "M22 100 55 65l44 18 31-46 52 11M47 26l43 30 51 48m-70 15 23-39"
      : "M29 100l39-22 29 6 24-27 23 9 38-36M30 40h49M30 54h33"} stroke={theme.accent}
      strokeWidth={3} fill="none" opacity={progress} />
    {navigation && <g>
      <circle cx={130} cy={37} r={9} fill="#f4e7b7" />
      <TapRing x={130} y={37} delay={0.54} />
    </g>}
  </g>;
}

function ChooseWhatHelps() {
  const { foreground, accent, surface } = useDigitalTheme();
  const progress = useReveal(1.5, 0.23);
  return <Tabletop label="Keep what helps">
    <rect x={4} width={162} height={140} rx={12} fill="#efe0be" />
    <path d="m37 68 22 23 64-56" fill="none" stroke="#3c6756" strokeWidth={8} opacity={progress} />
    <g transform={`translate(${188 + 70 * progress} ${12 + 15 * progress}) rotate(${8 * progress})`}
      opacity={mix(1, 0.35, progress)}>
      <rect width={162} height={123} rx={12} fill={surface} stroke={accent} strokeWidth={3} />
      <path d="M59 41l44 44m-44 0 44-44" stroke={foreground} strokeWidth={6} />
    </g>
  </Tabletop>;
}

function PracticalTechnology() {
  return <Tabletop label="Use technology where it helps"><Tablet x={19} navigation /></Tabletop>;
}

function Kolam() {
  const { foreground } = useDigitalTheme();
  const trace = useReveal(1.3, 0.11);
  return <Tabletop label="Keep our traditions">
    <g transform="translate(105 76)">
      {Array.from({ length: 4 }, (_, i) => <path key={i} transform={`rotate(${90 * i})`}
        d="M0 0C17-19 41-18 54-36S49-68 30-59 11-30 0-13-22 14-36 6"
        fill="none" stroke={foreground} strokeWidth={4} strokeLinecap="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - trace} />)}
      {[[0, 0], [-32, -32], [32, -32], [32, 32], [-32, 32]].map(([x, y]) =>
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill={foreground} />)}
    </g>
  </Tabletop>;
}

function CareForTools() {
  const { accent, foreground } = useDigitalTheme();
  const tidy = useReveal(1.05, 0.15);
  return <Tabletop label="Carry forward good habits">
    <g transform={`translate(${mix(88, 40, tidy)} 24) rotate(${mix(-17, -4, tidy)})`}>
      <rect width={115} height={100} rx={7} fill="#cdad81" />
      <path d="M16 22h83m-83 18h83m-83 18h73m-73 18h51" stroke="#755c49" strokeWidth={3} />
    </g>
    <path d={`M${mix(250, 177, tidy)} 94l107-7-8 11-99 8Z`} fill={accent} />
    <text x={337} y={95} fontFamily={displayFont} fill={foreground} fontSize={27} opacity={tidy}>✓</text>
  </Tabletop>;
}
