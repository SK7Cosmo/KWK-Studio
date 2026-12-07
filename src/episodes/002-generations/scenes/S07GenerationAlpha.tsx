import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix } from "../../../utils/timing";
import { Caption, Device, displayFont, ScreenTitle, TapRing, useReveal, VideoTiles } from "../components/DigitalDevices";
import { DigitalScene, DigitalTitle, SideLight, useDigitalTheme } from "../components/DigitalScene";
import type { DigitalSceneProps } from "../scenes";

export function S07GenerationAlpha({ withAudio, theme }: DigitalSceneProps) {
  return <DigitalScene id="S07" withAudio={withAudio} theme={theme} beats={{
    1: (seconds) => <DigitalTitle name="Generation Alpha" years="2013–2024" tamil="ஜென் ஆல்ஃபா" exitAt={seconds - 0.85} />,
    2: <EarlyLearning />,
    3: <FamiliarRoom />,
    4: <AlphaPhone mode="touch" />,
    5: <SchoolLaptop />,
    6: <AlphaPhone mode="video" />,
    7: <AlphaPhone mode="social" />,
    8: <HomeTV />,
    9: <HomeTV streaming />,
    10: <AIAssistant />,
    11: <VirtualReality />,
    12: <Robotics mode="move" />,
    13: <Robotics mode="observe" />,
    14: <Robotics mode="decide" />,
    15: <Robotics mode="pause" />,
  }} />;
}

function EarlyLearning() {
  const theme = useDigitalTheme();
  const progress = useReveal(1.75, 0.5);
  return <g>
    <SideLight />
    <Device kind="tablet" x={155} y={341} scale={1.32}>
      <ScreenTitle>Match the shapes</ScreenTitle>
      <circle cx={75} cy={147} r={30} fill={theme.accent} />
      <rect x={174} y={117} width={60} height={60} rx={8} fill="#ef9e86" />
      <path d="M306 177l32-64 33 64Z" fill="#dcc28b" />
      <rect x={165} y={108} width={78} height={78} rx={13} fill="none"
        stroke={theme.foreground} strokeWidth={4} opacity={progress} />
      <TapRing x={204} y={148} delay={0.55} />
    </Device>
    <Caption y={795}>Learning by touching</Caption>
  </g>;
}

function FamiliarRoom() {
  const { accent } = useDigitalTheme();
  const progress = useReveal(1.3, 0.4);
  return <g>
    <SideLight opacity={0.52} />
    <path d="M176 762h258q38 0 64-26l71-70h269" fill="none" stroke={accent} strokeWidth={3}
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} opacity={0.63} />
    <Caption y={833}>Technology from childhood</Caption>
  </g>;
}

function AlphaPhone({ mode }: { mode: "touch" | "video" | "social" }) {
  const theme = useDigitalTheme();
  return <g>
    <SideLight />
    <Device kind="phone" x={155} y={255} scale={1.31} rise={mode === "social" ? 0 : 14}>
      <ScreenTitle>{mode === "touch" ? "Mobile phone" : mode === "video" ? "Video library" : "Social feed"}</ScreenTitle>
      {mode === "touch" && <g>
        <rect x={28} y={89} width={196} height={210} rx={17} fill={theme.background} />
        <circle cx={126} cy={187} r={49} fill={theme.accent} />
        <path d="m117 165 33 22-33 22Z" fill={theme.background} />
        <TapRing x={126} y={187} delay={0.1} />
      </g>}
      {mode === "video" && <g>
        <VideoTiles x={22} y={76} width={208} height={154} labels={["Watch"]} />
        <path d="m115 117 34 22-34 22Z" fill={theme.foreground} />
        <VideoTiles x={22} y={245} width={208} height={107} labels={["Stories", "Learning"]} active={-1} />
      </g>}
      {mode === "social" && <g>
        <VideoTiles x={22} y={76} width={208} height={172} labels={["Photo update"]} />
        <path d="M33 262c-14-12-26 7-1 21 25-14 12-33 1-21Z" fill={theme.accent} />
        <path d="M57 272h150m-150 25h101m-101 28h126" stroke={theme.foreground} strokeWidth={4} opacity={0.53} />
      </g>}
      <rect x={86} y={377} width={80} height={5} rx={2.5} fill={theme.accent} opacity={0.67} />
    </Device>
  </g>;
}

function SchoolLaptop() {
  const theme = useDigitalTheme();
  return <g>
    <SideLight />
    <Device kind="laptop" x={154} y={330} scale={1.34}>
      <ScreenTitle>Today’s lesson</ScreenTitle>
      <rect x={23} y={74} width={374} height={133} rx={11} fill={theme.background} />
      <path d="M51 110h122m-122 26h106m-106 26h122m45-50 31 23 30-23 28 23 50-46"
        stroke={theme.accent} strokeWidth={4} fill="none" />
      <TapRing x={355} y={90} delay={0.21} />
    </Device>
  </g>;
}

function HomeTV({ streaming = false }: { streaming?: boolean }) {
  const theme = useDigitalTheme();
  const reveal = useReveal(1.15, 0.13);
  return <g>
    <SideLight />
    <Device kind="television" x={155} y={317} scale={1.39} rise={streaming ? 0 : 14}>
      <ScreenTitle>{streaming ? "Streaming on demand" : "Smart television"}</ScreenTitle>
      <VideoTiles y={67} height={134} labels={streaming ? ["Stories", "Films", "Learning"] : ["Channels", "Apps", "Input"]}
        active={streaming && reveal > 0.91 ? 1 : 0} />
      {streaming && <path d={`M25 219h${mix(80, 372, reveal)}`} stroke={theme.accent} strokeWidth={3} />}
    </Device>
  </g>;
}

function AIAssistant() {
  const theme = useDigitalTheme();
  const result = useReveal(0.78, 0.4);
  return <g>
    <SideLight />
    <Device kind="tablet" x={156} y={313} scale={1.33}>
      <ScreenTitle>AI learning tool</ScreenTitle>
      <rect x={23} y={71} width={373} height={49} rx={9} fill={theme.background} />
      <text x={40} y={102} fontSize={20} fill={theme.foreground}>Sort these examples by shape</text>
      <g opacity={result} transform={`translate(26 ${136 + 15 * (1 - result)})`}>
        <rect width={369} height={71} rx={10} fill={theme.accent} />
        <circle cx={37} cy={36} r={15} fill={theme.background} />
        <text x={61} y={43} fontSize={19} fill={theme.background}>Circle</text>
        <path d="m200 50 16-30 17 30Z" fill={theme.background} />
        <text x={248} y={43} fontSize={19} fill={theme.background}>Triangle</text>
      </g>
    </Device>
  </g>;
}

function VirtualReality() {
  const theme = useDigitalTheme();
  const rise = useReveal(0.55);
  return <g>
    <SideLight />
    <g transform={`translate(158 ${378 + 25 * (1 - rise)})`}>
      <path d="M37 137Q16 17 132 0h194q130 28 117 137" fill="none" stroke="#272c32" strokeWidth={37} />
      <path d="M13 69Q133 42 224 64q105-22 216 5l-17 106q-9 46-62 53h-84q-36 0-53-31-17 31-53 31H83q-57-7-62-53Z"
        fill="#b8c1c4" stroke="#e4ebeb" strokeWidth={4} />
      <path d="M38 92Q224 60 414 92l-13 61H52Z" fill="#243845" />
      <path d="M80 111q144-25 288 0" fill="none" stroke={theme.accent} strokeWidth={4} opacity={rise} />
    </g>
    <Caption y={759}>Virtual reality</Caption>
  </g>;
}

const robotLabels = {
  move: "Robotic arm",
  observe: "People and machines",
  decide: "Who guides the machine?",
  pause: "Human control",
};

function Robotics({ mode }: { mode: keyof typeof robotLabels }) {
  const theme = useDigitalTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const movingAngle = 26 * Math.sin(frame / fps * 1.45);
  const engage = useReveal(0.75, 0.4);
  const mainAngle = mode === "move" ? -13 + movingAngle
    : mode === "pause" ? mix(-15, 4, engage) : -15;
  const status = mode === "pause" && engage > 0.94 ? "PAUSED" : "READY";
  const controller = mode === "decide" || mode === "pause";
  return <g>
    <SideLight />
    <g transform="translate(355 652)" fill={theme.surface} stroke={theme.accent} strokeWidth={4}>
      <path d="M-134 37H134l44 37h-356Z" />
      <rect x={-107} y={-5} width={214} height={45} rx={13} />
      <g transform={`rotate(${mainAngle})`}>
        <path d="M-36-3-28-185 35-181 36-3Z" fill="#345564" />
        <circle cy={-178} r={34} />
        <g transform="translate(0 -180) rotate(25)">
          <path d="M-3-25h157l33 23-29 29H0Z" fill="#557782" />
          <circle cx={151} r={23} />
          <path d="m172 2 45 17 5 35m-51-38 20 21-6 18" fill="none" strokeWidth={6} />
        </g>
        <circle r={25} fill="#345564" />
      </g>
    </g>
    {controller && <g transform="translate(590 606)" fontFamily={displayFont}>
      <rect width={227} height={127} rx={18} fill={theme.background} stroke={theme.accent} strokeWidth={3} />
      <circle cx={48} cy={56} r={17} fill={status === "PAUSED" ? "#ef9e86" : theme.accent} />
      <text x={80} y={65} fontSize={21} fill={theme.foreground}>{status}</text>
      <text x={26} y={104} fontSize={16} fill={theme.foreground}>Operator panel</text>
      {mode === "pause" && <TapRing x={48} y={56} delay={0.45} />}
    </g>}
    <Caption y={818}>{robotLabels[mode]}</Caption>
  </g>;
}
