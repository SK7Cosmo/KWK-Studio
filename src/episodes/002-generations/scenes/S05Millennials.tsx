import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix } from "../../../utils/timing";
import { Caption, Device, displayFont, ScreenTitle, TapRing, useReveal } from "../components/DigitalDevices";
import { DigitalScene, DigitalTitle, SideLight, useDigitalTheme } from "../components/DigitalScene";
import type { DigitalSceneProps } from "../scenes";

export function S05Millennials({ withAudio, theme }: DigitalSceneProps) {
  return <DigitalScene id="S05" withAudio={withAudio} theme={theme} beats={{
    1: (seconds) => <DigitalTitle name="Millennials" years="1981–1996" tamil="மில்லெனியல்கள்" exitAt={seconds - 0.8} />,
    2: <PowerUp />,
    3: <Workstation />,
    4: <Workstation connected />,
    5: <FeaturePhone />,
    6: (seconds) => <Satellite seconds={seconds} />,
    7: <HomeDevices />,
    8: <DeskComparison />,
    9: <IdeaSketch />,
    10: <Prototype />,
    11: <Caption y={899}>Startup teams</Caption>,
  }} />;
}

function PowerUp() {
  const { accent } = useDigitalTheme();
  const power = useReveal(2.6, 0.18);
  return <g>
    <SideLight opacity={0.48} />
    <path d="M158 677h180l48-66h202l84-58h174" fill="none" stroke={accent} strokeWidth={4}
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - power} opacity={0.77} />
    <TapRing x={846} y={553} delay={2.15} />
    <Caption y={754}>From analog to digital</Caption>
  </g>;
}

function Workstation({ connected = false }: { connected?: boolean }) {
  const theme = useDigitalTheme();
  const progress = useReveal(0.43);
  return <g>
    <SideLight />
    <Device kind="crt" x={154} y={238} scale={1.28} rise={connected ? 0 : 22}>
      <rect width={420} height={240} fill="#1a4650" />
      <rect x={22} y={24} width={376} height={192} rx={4} fill="#c5d5cd" />
      <rect x={22} y={24} width={376} height={35} fill="#233f58" />
      <ScreenTitle y={50} x={39} size={19}>{connected ? "Dial-up connection" : "Home computer"}</ScreenTitle>
      {connected ? <g>
        <path d="M68 92h278" stroke="#728f86" strokeWidth={2} strokeDasharray="6 6" />
        <rect x={52} y={113} width={316} height={22} rx={2} fill="#99afa5" />
        <rect x={52} y={113} width={316 * progress} height={22} rx={2} fill="#167775" />
        <text x={52} y={181} fontSize={21} fill="#193734">{progress < 0.96 ? "Connecting…" : "Online"}</text>
      </g> : <g stroke="#345a61" strokeWidth={3} fill="none">
        <path d="M50 95h30l11 10h59v56H50Zm121 0h46l18 18v54h-64Zm21 31h24m-24 15h24" />
        <path d="m274 131 14 13 28-34m-42 52h60" stroke={theme.surface} />
      </g>}
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M0 ${i * 14 + 4}h420`} stroke="#173343" opacity={0.15} />
      ))}
    </Device>
    <Caption y={840}>{connected ? "Internet at home" : "The desktop arrives"}</Caption>
  </g>;
}

function FeaturePhone() {
  return <g>
    <SideLight />
    <Device kind="feature" x={234} y={212} scale={1.5}>
      <rect width={252} height={150} fill="#a6b88d" />
      <path d="M22 40h10V29h10V18h10V8h10v32Zm178-26h33v21h-33m34-15h5v9h-5" fill="#293e32" />
      <text x={126} y={102} fill="#293e32" textAnchor="middle" fontSize={30} fontFamily="monospace">Calling…</text>
    </Device>
    <Caption y={931}>Mobile calls</Caption>
  </g>;
}

function Satellite({ seconds }: { seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useDigitalTheme();
  const beam = useReveal(0.53);
  const showTv = frame / fps >= seconds * 0.45;
  return <g>
    <path d="M1307 576Q1240 370 1139 244M1331 574Q1303 374 1256 228"
      stroke={theme.accent} strokeWidth={5} opacity={0.72} fill="none" pathLength={1}
      strokeDasharray={1} strokeDashoffset={1 - beam} />
    {showTv ? <HomeTelevision x={155} y={324} scale={0.99} /> : null}
    <Caption y={818}>Satellite TV</Caption>
  </g>;
}

function HomeTelevision({ x, y, scale }: { x: number; y: number; scale: number }) {
  const theme = useDigitalTheme();
  const progress = useReveal(0.7);
  return <Device kind="television" x={x} y={y} scale={scale} rise={0}>
    <rect width={420} height={240} fill="#386c74" />
    <circle cx={321} cy={82} r={32} fill="#f1cf91" opacity={0.9} />
    <path d="M0 166 120 80l70 69 62-29 168 79v41H0Z" fill="#192f35" />
    <rect x={0} y={184} width={420} height={56} fill="#162e38" />
    <text x={25} y={219} fontSize={23} fill={theme.foreground}>Channel 03</text>
    <path d={`M25 228h${138 * progress}`} stroke={theme.accent} strokeWidth={2} />
  </Device>;
}

function HomeDevices() {
  return <g>
    <SideLight opacity={0.64} />
    <HomeTelevision x={155} y={312} scale={0.93} />
    <Caption y={775}>New technology, familiar home</Caption>
  </g>;
}

function DeskComparison() {
  const { accent, foreground } = useDigitalTheme();
  const progress = useReveal(2.1);
  return <g>
    <SideLight />
    <g transform="translate(155 450)" fontFamily={displayFont}>
      <path d="M18 3h123l16 134H0Z" fill="#c0aa82" stroke="#edd8a3" strokeWidth={3} />
      <path d="M33 29h90m-91 27h90m-90 27h90m-90 27h62" stroke="#674f46" opacity={0.7} strokeWidth={3} />
      <path d="M182 65h91m-14-15 16 15-16 15" fill="none" stroke={accent} strokeWidth={4} opacity={progress} />
      <g transform={`translate(${mix(310, 290, progress)} 12)`} opacity={progress}>
        <rect width={174} height={107} rx={11} fill="#273e43" stroke={accent} strokeWidth={3} />
        <path d="M30 33h108M30 54h71M30 75h91M64 123h48m-24-16v16" stroke={accent} strokeWidth={4} opacity={0.7} />
      </g>
      <text x={0} y={194} fontSize={25} fill={foreground}>Paper notes</text>
      <text x={289} y={194} fontSize={25} fill={foreground} opacity={progress}>Computer tools</text>
    </g>
  </g>;
}

function IdeaSketch() {
  const draw = useReveal(1.7);
  return <g>
    <SideLight />
    <g transform="translate(154 390) rotate(-7 180 145)">
      <rect width={350} height={274} rx={10} fill="#eadaba" stroke="#bd9b69" strokeWidth={4} />
      <path d="M28 55h294m-294 57h294m-294 57h294m-294 57h294" stroke="#a98c70" opacity={0.45} />
      <path d="M47 77h111v67H47ZM158 111h48m0-34h91v67h-91Zm-43 93h92m-47-60v60" fill="none"
        stroke="#2a6461" strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    </g>
    <Caption y={807}>An idea takes shape</Caption>
  </g>;
}

function Prototype() {
  const theme = useDigitalTheme();
  const progress = useReveal(1.3);
  return <g>
    <SideLight />
    <Device kind="crt" x={155} y={293} scale={1.12}>
      <ScreenTitle>Working prototype</ScreenTitle>
      <path d="M33 83h349v112H33Zm33 84 59-25 47 9 62-31 49 16 66-34" stroke={theme.accent}
        fill="none" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} />
      <TapRing x={350} y={101} delay={1.3} />
    </Device>
  </g>;
}
