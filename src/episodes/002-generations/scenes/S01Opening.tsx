import type { ReactNode } from "react";
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { secondsToFrames } from "../../../utils/video";
import { progressAtFrame } from "../../../utils/timing";
import { Stage } from "../../../components/Stage";
import { resolveTheme } from "../../../theme/theme";
import { CinematicBackdrop } from "../components/CinematicBackdrop";
import { TimeMachineWorkshop } from "../components/TimeMachineWorkshop";
import { TimeMachineHero } from "../components/TimeMachineHero";
import { Episode01Callback } from "../components/Episode01Callback";
import { MechanicalGears } from "../components/MechanicalGears";
import { AnimatedClock } from "../components/AnimatedClock";
import { ControlPanel, CONTROL_PANEL_ART, CONTROL_PANEL_SIZE } from "../components/ControlPanel";
import { YearSelector } from "../components/YearSelector";
import { LetterWriting } from "../components/LetterWriting";
import { SmartphoneMessage } from "../components/SmartphoneMessage";
import { GenerationTitles } from "../components/GenerationTitles";
import { TechTradCulture } from "../components/TechTradCulture";
import { PortalVortex } from "../components/PortalVortex";
import { WORKSHOP_ART, WORKSHOP_SIZE } from "../components/TimeMachineWorkshop";
import { HERO_ART, HERO_SIZE } from "../components/TimeMachineHero";

export type S01OpeningProps = {
  seconds: number;
  /** The assembled episode mounts one master narration track instead. */
  withAudio?: boolean;
};

const NARRATION = staticFile("episodes/002-generations/narration.mp3");

/**
 * Beat-level cross-fade wrapper. Sequences overlap by roughly half a second,
 * so each beat's overlays fade in and out inside their own window.
 */
function Beat({
  seconds,
  fadeIn = 0.55,
  fadeOut = 0.55,
  children,
}: {
  seconds: number;
  fadeIn?: number;
  fadeOut?: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = Math.max(1, secondsToFrames(seconds, fps));

  const enter = fadeIn > 0
    ? progressAtFrame(frame, { duration: secondsToFrames(fadeIn, fps), easing: "outCubic" })
    : 1;
  const exit = fadeOut > 0
    ? progressAtFrame(frame, {
        delay: Math.max(0, total - secondsToFrames(fadeOut, fps)),
        duration: secondsToFrames(fadeOut, fps),
      })
    : 0;

  return <g opacity={enter * (1 - exit)}>{children}</g>;
}

/**
 * S01 — Time Machine opening.
 *
 * Structural contract: every visual layer is painted inside a single full-bleed
 * <svg>. Remotion's <Sequence> therefore uses layout="none" so it does not wrap
 * its children in an <AbsoluteFill> div, which SVG cannot render.
 *
 * Beat windows follow audio-sync/cue-subscenes.json exactly (30 fps).
 */
export function S01Opening({ seconds, withAudio = true }: S01OpeningProps) {
  const { fps } = useVideoConfig();
  const theme = resolveTheme("cinematic", { safeArea: { horizontal: 0, vertical: 0 } });

  const at = (value: number) => secondsToFrames(value, fps);

  return (
    <Stage theme={theme}>
      {/* Narration is the timing authority: untrimmed, unprocessed, zero offset. */}
      {withAudio && <Audio src={NARRATION} />}

      <svg
        viewBox="0 0 1920 1080"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: "block" }}
      >
        {/* ── Beat 1: cinematic workshop + Time Machine reveal (S01-a) ── */}
        <Sequence layout="none" name="S01 Beat 1 — workshop reveal" from={0} durationInFrames={at(17.67)}>
          <CinematicBackdrop
            src={WORKSHOP_ART}
            sourceWidth={WORKSHOP_SIZE.width}
            sourceHeight={WORKSHOP_SIZE.height}
            seconds={17.67}
            focusX={0.5}
            focusY={0.44}
            zoomFrom={1.02}
            zoomTo={1.12}
            fadeIn={0.9}
            fadeOut={0.8}
            dim={0.06}
            vignette={0.5}
          />
          <TimeMachineWorkshop
            seconds={17.67}
            revealDelay={0}
            revealDuration={1.4}
            cyanIntensity={0.55}
            fadeOut={0.8}
          />
          <TimeMachineHero
            seconds={17.67}
            revealDelay={0.45}
            revealDuration={1.7}
            centerX={960}
            centerY={500}
            widthFraction={0.72}
            fadeOut={0.8}
          />
        </Sequence>

        {/* ── Beat 2: Pillayar Suzhi episode callback (S01-c) ── */}
        <Sequence layout="none" name="S01 Beat 2 — episode 01 callback" from={at(6.3)} durationInFrames={at(6.37)}>
          <Episode01Callback seconds={6.37} startDelay={0} duration={6.07} centerX={1462} centerY={334} scale={0.94} />
        </Sequence>

        {/* ── Beat 3: mechanical activation (S01-d) ── */}
        <Sequence layout="none" name="S01 Beat 3 — mechanical activation" from={at(16.83)} durationInFrames={at(8.17)}>
          <CinematicBackdrop
            src={CONTROL_PANEL_ART}
            sourceWidth={CONTROL_PANEL_SIZE.width}
            sourceHeight={CONTROL_PANEL_SIZE.height}
            seconds={8.17}
            focusX={0.5}
            focusY={0.5}
            zoomFrom={1}
            zoomTo={1}
            fadeIn={0.65}
            fadeOut={0.6}
            dim={0.18}
            vignette={0.55}
          />
          <Beat seconds={8.17} fadeIn={0.7}>
            <ControlPanel seconds={8.17} startDelay={0.45} />
            <MechanicalGears seconds={8.17} startDelay={0.45} activationDelay={0.5} speed={1.1} />
            <YearSelector
              seconds={8.17}
              startYear={2026}
              endYear={1950}
              startDelay={1.6}
              duration={4}
              direction="backward"
              centerX={546}
              centerY={880}
              scale={0.86}
              label="DESTINATION"
            />
          </Beat>
        </Sequence>

        {/* ── Beat 4: letter-writing nostalgia (S01-e) ── */}
        <Sequence layout="none" name="S01 Beat 4 — letter writing" from={at(24)} durationInFrames={at(7.67)}>
          <CinematicBackdrop
            src={WORKSHOP_ART}
            sourceWidth={WORKSHOP_SIZE.width}
            sourceHeight={WORKSHOP_SIZE.height}
            seconds={7.67}
            focusX={0.3}
            focusY={0.68}
            zoomFrom={1.28}
            zoomTo={1.36}
            fadeIn={0.6}
            fadeOut={0.5}
            dim={0.5}
            vignette={0.62}
          />
          <Beat seconds={7.67}>
            <LetterWriting seconds={7.67} startDelay={0.5} />
          </Beat>
        </Sequence>

        {/* ── Beat 5: WhatsApp blue-tick humour (S01-f) ── */}
        <Sequence layout="none" name="S01 Beat 5 — whatsapp blue tick" from={at(30.67)} durationInFrames={at(9.17)}>
          <CinematicBackdrop
            src={WORKSHOP_ART}
            sourceWidth={WORKSHOP_SIZE.width}
            sourceHeight={WORKSHOP_SIZE.height}
            seconds={9.17}
            focusX={0.62}
            focusY={0.42}
            zoomFrom={1.2}
            zoomTo={1.28}
            fadeIn={0.6}
            fadeOut={0.5}
            dim={0.62}
            vignette={0.66}
          />
          <Beat seconds={9.17}>
            <SmartphoneMessage seconds={9.17} startDelay={0.45} />
          </Beat>
        </Sequence>

        {/* ── Beat 6: bilingual Generations title (S01-g) ── */}
        <Sequence layout="none" name="S01 Beat 6 — generations title" from={at(39)} durationInFrames={at(12.67)}>
          <CinematicBackdrop
            src={HERO_ART}
            sourceWidth={HERO_SIZE.width}
            sourceHeight={HERO_SIZE.height}
            seconds={12.67}
            focusX={0.5}
            focusY={0.46}
            zoomFrom={1.08}
            zoomTo={1.16}
            fadeIn={0.7}
            fadeOut={0.55}
            dim={0.7}
            vignette={0.72}
          />
          <Beat seconds={12.67}>
            <GenerationTitles seconds={12.67} startDelay={0.4} cyanEnergy />
          </Beat>
        </Sequence>

        {/* ── Beat 7: technology, tradition and culture (S01-h) ── */}
        <Sequence layout="none" name="S01 Beat 7 — tech / tradition / culture" from={at(51)} durationInFrames={at(10.33)}>
          <CinematicBackdrop
            src={WORKSHOP_ART}
            sourceWidth={WORKSHOP_SIZE.width}
            sourceHeight={WORKSHOP_SIZE.height}
            seconds={10.33}
            focusX={0.5}
            focusY={0.5}
            zoomFrom={1.1}
            zoomTo={1.16}
            fadeIn={0.6}
            fadeOut={0.5}
            dim={0.56}
            vignette={0.62}
          />
          <Beat seconds={10.33}>
            <TechTradCulture seconds={10.33} startDelay={0.52} />
          </Beat>
        </Sequence>

        {/* ── Beat 8: departure toward 1928 (S01-i) ── */}
        <Sequence layout="none" name="S01 Beat 8 — departure to 1928" from={at(60.83)} durationInFrames={at(5.7)}>
          <CinematicBackdrop
            src={WORKSHOP_ART}
            sourceWidth={WORKSHOP_SIZE.width}
            sourceHeight={WORKSHOP_SIZE.height}
            seconds={5.7}
            focusX={0.5}
            focusY={0.43}
            zoomFrom={1}
            zoomTo={1.05}
            fadeIn={0.55}
            fadeOut={0}
            dim={0.3}
            vignette={0.55}
          />
          <Beat seconds={5.7} fadeIn={0.5} fadeOut={0}>
            <PortalVortex
              seconds={5.7}
              cx={960}
              cy={470}
              rx={198}
              ry={152}
              startDelay={0.5}
              duration={4.4}
              intensity={1.25}
            />
            <YearSelector
              seconds={5.7}
              startYear={1950}
              endYear={1928}
              startDelay={1.15}
              duration={3.1}
              direction="backward"
              centerX={960}
              centerY={938}
              scale={0.92}
              label="TIME MACHINE"
            />
            <AnimatedClock
              seconds={5.7}
              startDelay={1}
              reverseSpeed={2.2}
              centerX={250}
              centerY={300}
              scale={0.95}
              opacity={0.9}
            />
          </Beat>
        </Sequence>
      </svg>
    </Stage>
  );
}
