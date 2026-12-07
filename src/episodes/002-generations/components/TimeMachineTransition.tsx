import { useCurrentFrame, useVideoConfig } from "remotion";
import { progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { PortalVortex } from "./PortalVortex";
import { YearSelector } from "./YearSelector";

export type TimeMachineTransitionProps = {
  seconds: number;
  startYear: number;
  endYear: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  portalDelay?: number;
  portalDuration?: number;
  intensity?: number;
  yearX?: number;
  yearY?: number;
  yearScale?: number;
  yearDelay?: number;
  yearDuration?: number;
  label?: string;
  /** Optional warm seam that ties the cyan portal to the generation palette. */
  seamColor?: string;
  seamOpacity?: number;
};

/**
 * Short, configurable Time Machine hand-off. It reuses the approved portal and
 * brass year-drum instead of replaying the full S01 activation sequence.
 */
export function TimeMachineTransition({
  seconds,
  startYear,
  endYear,
  cx = 960,
  cy = 470,
  rx = 220,
  ry = 162,
  portalDelay = 0.2,
  portalDuration = 2.4,
  intensity = 1.1,
  yearX,
  yearY = 862,
  yearScale = 0.8,
  yearDelay = 0.9,
  yearDuration = 1.8,
  label = "TIME MACHINE",
  seamColor = "#F0C88C",
  seamOpacity = 0.32,
}: TimeMachineTransitionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const seam = progressAtFrame(frame - secondsToFrames(portalDelay, fps), {
    duration: Math.max(1, secondsToFrames(portalDuration * 0.72, fps)),
    easing: "inOutCubic",
  });
  const seamFade = progressAtFrame(frame - secondsToFrames(portalDelay + portalDuration * 0.75, fps), {
    duration: Math.max(1, secondsToFrames(0.9, fps)),
  });

  return (
    <g>
      <defs>
        <linearGradient id="generations-time-seam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={seamColor} stopOpacity="0" />
          <stop offset="46%" stopColor={seamColor} stopOpacity={seamOpacity} />
          <stop offset="54%" stopColor="#DFF9FF" stopOpacity={seamOpacity * 1.2} />
          <stop offset="100%" stopColor={seamColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      <PortalVortex
        seconds={seconds}
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        startDelay={portalDelay}
        duration={portalDuration}
        intensity={intensity}
      />

      <g opacity={seam * (1 - seamFade)}>
        <ellipse cx={cx} cy={cy} rx={rx * 1.9} ry={ry * 2.05} fill="none" stroke={`url(#generations-time-seam)`} strokeWidth={2} />
        <line
          x1={cx - rx * 2.4}
          y1={cy + 4}
          x2={cx + rx * 2.4}
          y2={cy + 4}
          stroke={`url(#generations-time-seam)`}
          strokeWidth={2.2}
          opacity={0.55}
        />
      </g>

      <YearSelector
        seconds={seconds}
        startYear={startYear}
        endYear={endYear}
        startDelay={yearDelay}
        duration={yearDuration}
        direction={endYear >= startYear ? "forward" : "backward"}
        centerX={yearX ?? cx}
        centerY={yearY}
        scale={yearScale}
        label={label}
      />
    </g>
  );
}
