import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix } from "../../../utils/timing";
import { Caption, Device, displayFont, ScreenTitle, TapRing, useReveal, VideoTiles } from "../components/DigitalDevices";
import { DigitalScene, DigitalTitle, SideLight, useDigitalTheme } from "../components/DigitalScene";
import type { DigitalSceneProps } from "../scenes";

export function S06GenerationZ({ withAudio, theme }: DigitalSceneProps) {
  return <DigitalScene id="S06" withAudio={withAudio} theme={theme} beats={{
    1: (seconds) => <DigitalTitle name="Generation Z" years="1997–2012" tamil="ஜென் Z" exitAt={seconds - 1.55} />,
    2: <PhoneHome />,
    3: (seconds) => <SocialApps seconds={seconds} />,
    4: <ConnectedWorld />,
    5: <OnlineLesson />,
    6: <BankingAtHome />,
    7: <UpiPayment />,
    8: (seconds) => <BankingScreens seconds={seconds} />,
    9: (seconds) => <PersonalChoices seconds={seconds} />,
    10: <OverseasWork />,
    11: <GenerationLeadIn />,
  }} />;
}

function PhoneHome() {
  const theme = useDigitalTheme();
  return <g>
    <SideLight />
    <Device kind="phone" x={154} y={258} scale={1.28}>
      <ScreenTitle y={58}>Connected</ScreenTitle>
      <path d="M62 121q64-60 128 0m-104 24q40-37 80 0m-60 25q20-18 40 0" fill="none"
        stroke={theme.accent} strokeWidth={7} strokeLinecap="round" />
      <circle cx={126} cy={193} r={6} fill={theme.accent} />
      {["Chat", "Video", "Photos", "Web"].map((label, i) => {
        const x = 26 + (i % 2) * 105;
        const y = 235 + Math.floor(i / 2) * 65;
        return <g key={label} transform={`translate(${x} ${y})`}>
          <rect width={96} height={48} rx={10} fill={theme.background} opacity={0.87} />
          <text x={48} y={31} textAnchor="middle" fill={theme.foreground} fontSize={17}>{label}</text>
        </g>;
      })}
      <TapRing x={76} y={260} delay={2.6} />
    </Device>
    <Caption y={924}>The internet in your pocket</Caption>
  </g>;
}

function SocialApps({ seconds }: { seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { foreground, accent, background } = useDigitalTheme();
  const step = Math.min(2, Math.floor(3 * frame / (seconds * fps)));
  return <g>
    <SideLight />
    <Device kind="phone" x={154} y={258} scale={1.28} rise={0}>
      <ScreenTitle>{["Messages", "Video", "Social feed"][step]}</ScreenTitle>
      <path d="M24 64h204" stroke={accent} opacity={0.55} strokeWidth={2} />
      {step === 0 && <g fill={foreground} fontSize={18}>
        <rect x={22} y={104} width={162} height={61} rx={15} fill={background} />
        <text x={37} y={140}>Study group?</text>
        <rect x={53} y={182} width={174} height={72} rx={15} fill={accent} />
        <text x={70} y={226} fill={background}>Link sent ✓✓</text>
        <rect x={22} y={268} width={153} height={55} rx={14} fill={background} />
        <text x={38} y={301}>See you there.</text>
      </g>}
      {step === 1 && <g>
        <VideoTiles x={22} y={98} width={208} height={146} labels={["Watch together"]} />
        <circle cx={126} cy={154} r={23} fill={background} />
        <path d="m119 142 18 12-18 12Z" fill={foreground} />
        <VideoTiles x={22} y={260} width={208} height={92} labels={["More videos", "Live"]} active={-1} />
      </g>}
      {step === 2 && <g>
        <VideoTiles x={22} y={86} width={208} height={160} labels={["Photo update"]} />
        <path d="M32 266c-13-12-25 6-1 20 24-14 11-32 1-20Z" fill={accent} />
        <path d="M58 274h141m-141 27h108m-108 22h131" stroke={foreground} strokeWidth={3} opacity={0.56} />
      </g>}
      <path d="M38 370h176" stroke={accent} opacity={0.5} strokeWidth={2} />
      {[50, 126, 202].map((x, i) => (
        <circle key={x} cx={x} cy={370} r={step === i ? 7.5 : 4.5} fill={accent} />
      ))}
    </Device>
  </g>;
}

function ConnectedWorld() {
  const { accent } = useDigitalTheme();
  const sweep = useReveal(1.9, 0.3);
  return <g>
    <SideLight />
    <path d="M325 678Q445 402 720 420T1040 340" fill="none" stroke={accent} strokeWidth={4}
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sweep} opacity={0.7} />
    <Device kind="phone" x={155} y={294} scale={1.06}>
      <ScreenTitle>Explore</ScreenTitle>
      <g fill="none" stroke={accent} strokeWidth={2.6}>
        <circle cx={126} cy={190} r={92} />
        <ellipse cx={126} cy={190} rx={44} ry={92} />
        <path d="M34 190h184m-174-38q82 26 164 0M44 228q82-26 164 0" opacity={0.6} />
        <path d="M68 221Q103 117 182 164" strokeWidth={4} />
      </g>
      <TapRing x={188} y={165} delay={0.14} />
    </Device>
    <Caption y={844}>The world at a tap</Caption>
  </g>;
}

function OnlineLesson() {
  const { accent, background, foreground } = useDigitalTheme();
  const progress = useReveal(2.4);
  return <g>
    <SideLight opacity={0.75} />
    <Device kind="laptop" x={150} y={304} scale={1.28}>
      <ScreenTitle>Online class</ScreenTitle>
      <rect x={22} y={70} width={268} height={140} rx={9} fill={background} />
      <path d="M66 174h75l-38-69Zm126-65h55m-55 24h39m-39 24h55" stroke={accent} strokeWidth={4}
        fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(306 ${68 + i * 47})`}>
        <rect width={91} height={40} rx={6} fill={background} />
        <circle cx={16} cy={20} r={7} fill={accent} opacity={0.65} />
        <path d="M32 20h42" stroke={foreground} opacity={0.5} strokeWidth={2} />
      </g>)}
    </Device>
  </g>;
}

function BankInterface({ desktop = false }: { desktop?: boolean }) {
  const theme = useDigitalTheme();
  const w = desktop ? 420 : 252;
  const y = desktop ? 48 : 62;
  return <g fill={theme.foreground}>
    <ScreenTitle y={y} size={desktop ? 29 : 25}>{desktop ? "Internet banking" : "Mobile banking"}</ScreenTitle>
    {["Deposit", "Withdraw", "Transactions"].map((label, i) => (
      <g key={label} transform={`translate(22 ${y + 27 + i * (desktop ? 49 : 76)})`}>
        <rect width={w - 44} height={desktop ? 40 : 60} rx={8} fill={theme.background} />
        <circle cx={25} cy={desktop ? 20 : 30} r={10} fill={theme.accent} opacity={0.58} />
        <text x={46} y={desktop ? 26 : 37} fontSize={18}>{label}</text>
      </g>
    ))}
  </g>;
}

function BankingAtHome() {
  const theme = useDigitalTheme();
  const transition = useReveal(0.9, 0.42);
  return <g>
    <SideLight />
    <g transform="translate(181 408)" opacity={1 - transition} fill="none" stroke={theme.accent} strokeWidth={5}>
      <path d="M0 120h311v67H0ZM42 120V11h218v109M151 11v109M58 71h69m53 0h63" />
      <text x={151} y={247} stroke="none" fill={theme.foreground} textAnchor="middle" fontSize={27} fontFamily={displayFont}>Bank counter</text>
    </g>
    <g opacity={transition}>
      <Device kind="phone" x={155} y={252} scale={1.28} rise={0}><BankInterface /></Device>
      <Caption y={915}>Banking from home</Caption>
    </g>
  </g>;
}

function UpiPayment() {
  const { accent, background, foreground } = useDigitalTheme();
  const scan = useReveal(0.63, 0.05);
  return <g>
    <SideLight />
    <Device kind="phone" x={155} y={252} scale={1.28} rise={0}>
      <ScreenTitle>UPI payment</ScreenTitle>
      <rect x={32} y={90} width={188} height={185} rx={13} fill={background} />
      <path d="M53 141v-29h29m88 0h29v29m0 86v26h-29m-88 0H53v-26" stroke={accent} fill="none" strokeWidth={4} />
      <path d="M88 138h31v19H88zm58 4h24v33h-24zm-49 38h22v41H97zm48 16h30v24h-30z" fill={foreground} opacity={0.6} />
      <path d={`M52 ${mix(114, 250, scan)}h148`} stroke={accent} strokeWidth={4} />
      <text x={126} y={324} textAnchor="middle" fill={foreground} fontSize={22}>Scan to pay</text>
    </Device>
  </g>;
}

function BankingScreens({ seconds }: { seconds: number }) {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  return <g>
    <SideLight />
    {frame / fps < seconds * 0.53
      ? <Device kind="laptop" x={155} y={331} scale={1.35}><BankInterface desktop /></Device>
      : <Device kind="phone" x={155} y={252} scale={1.28} rise={0}><BankInterface /></Device>}
  </g>;
}

function PersonalChoices({ seconds }: { seconds: number }) {
  const theme = useDigitalTheme();
  const reveal = useReveal(0.8);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const selected = Math.min(2, Math.floor(3 * frame / (seconds * fps)));
  return <g>
    <SideLight />
    {["Individuality", "Freedom", "Equality"].map((label, i) => (
      <g key={label} transform={`translate(154 ${379 + i * 103 + 18 * (1 - reveal)})`}>
        <rect width={398} height={77} rx={14} fill={theme.background} fillOpacity={0.82}
          stroke={theme.accent} strokeOpacity={i === selected ? 0.9 : 0.29} strokeWidth={2} />
        <circle cx={38} cy={38} r={8} fill={theme.accent} opacity={i === selected ? 1 : 0.45} />
        <text x={70} y={51} fill={theme.foreground} fontFamily={displayFont} fontSize={34}>{label}</text>
      </g>
    ))}
  </g>;
}

function OverseasWork() {
  const { accent, foreground } = useDigitalTheme();
  const path = useReveal(2.2);
  const opacity = useReveal(0.9, 4.5);
  return <g>
    <SideLight opacity={0.69} />
    <g fill={foreground} fontFamily={displayFont} fontSize={26}>
      <path d="M181 632Q378 344 654 497" fill="none" stroke={accent} strokeWidth={4}
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - path} />
      <circle cx={181} cy={632} r={9} fill={accent} />
      <circle cx={654} cy={497} r={9} fill={accent} opacity={path} />
      <text x={160} y={676}>India</text>
      <text x={518} y={465} opacity={path}>Overseas workplace</text>
      <text x={155} y={787} opacity={opacity} fontSize={37}>Growth in earning opportunities</text>
    </g>
  </g>;
}

function GenerationLeadIn() {
  return <g>
    <SideLight opacity={0.65} />
    <Caption y={812}>The next generation is growing up</Caption>
  </g>;
}
