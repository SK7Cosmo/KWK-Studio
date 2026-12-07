import { Branding } from "../../../components/Branding";
import { mix } from "../../../utils/timing";
import { displayFont, TamilLine, useReveal } from "../components/DigitalDevices";
import { DigitalPalette, DigitalScene, SideLight, useDigitalTheme } from "../components/DigitalScene";
import { SceneCanvas } from "../components/SceneCanvas";
import { TimeMachineWorkshop } from "../components/TimeMachineWorkshop";
import type { DigitalSceneProps } from "../scenes";

export type ClosingProps = DigitalSceneProps & { showClosingMark?: boolean };

const branding = { circularLogo: "logo-circular.png" };
const adviceQuestion = "அடுத்த தலைமுறைக்கு என்ன\nஅறிவுரை சொல்ல நினைக்கிறீர்கள்?";

export function S10Closing({ seconds, withAudio, theme, showClosingMark = true }: ClosingProps) {
  return (
    <DigitalScene id="S10" withAudio={withAudio} theme={theme} beats={{
      1: <Question>நீங்கள் எந்தத் தலைமுறை?</Question>,
      2: <Question>{adviceQuestion}</Question>,
      3: <Question comments>{adviceQuestion}</Question>,
      4: <WorkshopPause />,
      5: <Engagement />,
      6: <Engagement subscribe />,
      7: <Teaser />,
      8: <Farewell showClosingMark={showClosingMark} />,
    }}>
      <ClosingWorkshop seconds={seconds} />
    </DigitalScene>
  );
}

export function ClosingPictureHold({ seconds, theme, showClosingMark = true }: Omit<ClosingProps, "withAudio">) {
  return (
    <DigitalPalette id="S10" theme={theme}>
      <SceneCanvas withAudio={false}>
        <ClosingWorkshop seconds={seconds} />
        <Farewell showClosingMark={showClosingMark} />
      </SceneCanvas>
    </DigitalPalette>
  );
}

function ClosingWorkshop({ seconds }: { seconds: number }) {
  return <TimeMachineWorkshop seconds={seconds} revealDuration={0} cameraMovement={false} cyanIntensity={0.35} />;
}

function Question({ children, comments = false }: { children: string; comments?: boolean }) {
  const theme = useDigitalTheme();
  const progress = useReveal(0.52);
  return <g>
    <SideLight opacity={0.96} />
    <g transform={`translate(0 ${comments ? 0 : 14 * (1 - progress)})`}>
      <path d="M154 358h106" stroke={theme.accent} strokeWidth={4} />
      <TamilLine y={388} size={43}>{children}</TamilLine>
    </g>
    {comments && <g transform={`translate(154 ${617 + 14 * (1 - progress)})`}>
      <path d="M0 0h585v77H46L24 101V77H0Z" fill={theme.surface} stroke={theme.accent} strokeWidth={3} />
      <TamilLine x={26} y={15} size={32}>கருத்துகளில் சொல்லுங்கள்</TamilLine>
    </g>}
  </g>;
}

function WorkshopPause() {
  const dim = useReveal(1.8);
  return <SideLight opacity={mix(0.56, 0.16, dim)} />;
}

function Engagement({ subscribe = false }: { subscribe?: boolean }) {
  const theme = useDigitalTheme();
  const progress = useReveal(0.36);
  return <g>
    <SideLight />
    <g transform={`translate(155 ${510 + (subscribe ? 0 : 12 * (1 - progress))})`}
      fontFamily={displayFont} fill={theme.foreground} fontSize={30} fontWeight={650}>
      <rect width={183} height={77} rx={28} fill={theme.surface} stroke={theme.accent} strokeWidth={2} />
      <path d="M23 34h12v23H23zm16 23V35l10-17q6-6 10 1l-2 13h13q6 0 4 7l-5 15q-1 4-6 4H39Z"
        fill={theme.accent} />
      <text x={91} y={49}>Like</text>
      {subscribe && <g transform={`translate(${204 + 19 * (1 - progress)} 0)`}>
        <rect width={251} height={77} rx={28} fill={theme.accent} />
        <path d="M22 28h39v26H22Z" fill={theme.background} />
        <path d="m36 32 14 9-14 9Z" fill={theme.accent} />
        <text x={75} y={49} fill={theme.background}>Subscribe</text>
      </g>}
    </g>
  </g>;
}

function Teaser() {
  const { accent } = useDigitalTheme();
  const progress = useReveal(1.8);
  return <g>
    <SideLight opacity={0.92} />
    <TamilLine y={478} size={45}>{"அடுத்த பதிவில் ஒரு\nபுதிய விஷயம்"}</TamilLine>
    <path d={`M156 648h${192 * progress}`} stroke={accent} strokeWidth={3} />
  </g>;
}

function Farewell({ showClosingMark }: { showClosingMark: boolean }) {
  const { accent } = useDigitalTheme();
  const progress = useReveal(1.3);
  const y = showClosingMark ? 603 : 490;
  return <g>
    <SideLight opacity={0.93} />
    <g opacity={mix(0.37, 1, progress)}>
      {showClosingMark && (
        <foreignObject x={154} y={288} width={260} height={260}>
          <Branding assets={branding} part="circularLogo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </foreignObject>
      )}
      <path d={`M156 ${y - 26}h116`} stroke={accent} strokeWidth={3} />
      <TamilLine y={y} size={45}>மீண்டும் மீண்டும் சந்திப்போம்</TamilLine>
    </g>
  </g>;
}
