import { CinematicBackdrop } from "../components/CinematicBackdrop";
import { ControlPanel, CONTROL_PANEL_ART, CONTROL_PANEL_SIZE } from "../components/ControlPanel";
import { TamilLine, useReveal } from "../components/DigitalDevices";
import { DigitalScene, DigitalTitle, SideLight, useDigitalTheme } from "../components/DigitalScene";
import { TimeMachineTransition } from "../components/TimeMachineTransition";
import { TimeMachineWorkshop } from "../components/TimeMachineWorkshop";
import { YearSelector } from "../components/YearSelector";
import type { DigitalSceneProps } from "../scenes";

export function S08ReturnToPresent({ withAudio, theme }: DigitalSceneProps) {
  return <DigitalScene id="S08" withAudio={withAudio} theme={theme} beats={{
    1: (seconds) => <g>
      <TimeMachineWorkshop seconds={seconds} revealDuration={0} cameraMovement={false} cyanIntensity={0.73} />
      <TimeMachineTransition seconds={seconds} startYear={2013} endYear={2026} portalDelay={0}
        portalDuration={1.55} intensity={1.2} rx={206} ry={163} cy={464} yearY={857}
        yearDelay={0.3} yearDuration={seconds - 0.95} />
    </g>,
    2: (seconds) => <g>
      <CinematicBackdrop src={CONTROL_PANEL_ART} sourceWidth={CONTROL_PANEL_SIZE.width} sourceHeight={CONTROL_PANEL_SIZE.height}
        seconds={seconds} zoomTo={1.025} fadeIn={0} fadeOut={0} dim={0.06} />
      <ControlPanel seconds={seconds} intensity={0.8} />
      <YearSelector seconds={seconds} startYear={2026} endYear={2026} duration={0.1}
        centerX={1000} centerY={794} scale={1.18} label="PRESENT DAY" />
    </g>,
    3: (seconds) => <DigitalTitle name="Generation Beta" years="2025–2039" tamil="ஜென் பீட்டா"
      y={343} exitAt={seconds - 0.85} />,
    4: <OpenFuture />,
  }} />;
}

function OpenFuture() {
  const { accent } = useDigitalTheme();
  const progress = useReveal(2.1);
  return <g>
    <SideLight opacity={0.63} />
    <g transform="translate(155 679)" opacity={progress}>
      <path d="M0 0h225" stroke={accent} strokeWidth={3} pathLength={1}
        strokeDasharray={1} strokeDashoffset={1 - progress} />
    </g>
    <TamilLine y={707} size={41}>{"இவர்கள் என்ன செய்யப்\nபோகிறார்கள்?"}</TamilLine>
  </g>;
}
