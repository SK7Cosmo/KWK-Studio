import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import {
  cueAt,
  expressionPreset,
  smoothstep,
  type MascotCue,
} from "./mascot-animation";

export type MascotBackground = "light" | "dark";

export type MascotNeutralProps = {
  background?: MascotBackground;
};

export type MascotRigDemoProps = {
  background?: MascotBackground;
};

export type MascotShowcaseProps = {
  /** "auto" follows the cue sheet; a fixed tone is useful for review stills. */
  background?: MascotBackground | "auto";
};

const palettes = {
  light: {
    top: "#F6EBD9",
    bottom: "#E2CBA6",
    glow: "rgba(255,246,228,0.9)",
    ink: "#4A2E1C",
    muted: "#8A6A4F",
    line: "rgba(74,46,28,0.18)",
    track: "rgba(74,46,28,0.12)",
  },
  dark: {
    top: "#241710",
    bottom: "#0D0805",
    glow: "rgba(120,72,34,0.42)",
    ink: "#F4E4C8",
    muted: "#C6A582",
    line: "rgba(244,228,200,0.18)",
    track: "rgba(244,228,200,0.14)",
  },
} as const;

function Backdrop({ tone, opacity = 1 }: { tone: MascotBackground; opacity?: number }) {
  const palette = palettes[tone];
  return (
    <AbsoluteFill
      style={{
        opacity,
        background: `linear-gradient(180deg, ${palette.top} 0%, ${palette.bottom} 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(46% 42% at 50% 40%, ${palette.glow} 0%, rgba(0,0,0,0) 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(120% 95% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.22) 100%)",
          mixBlendMode: tone === "light" ? "multiply" : "normal",
          opacity: tone === "light" ? 0.5 : 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, ${tone === "light" ? "rgba(123,85,48,0.16)" : "rgba(0,0,0,0.42)"} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
}

function Caption({ tone, left, right }: { tone: MascotBackground; left: string; right?: string }) {
  const palette = palettes[tone];
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 54,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        color: palette.muted,
        fontSize: 19,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
      }}
    >
      <span>{left}</span>
      {right ? <span style={{ letterSpacing: "0.1em" }}>{right}</span> : null}
    </div>
  );
}

export function MascotNeutral({ background = "light" }: MascotNeutralProps) {
  return (
    <AbsoluteFill>
      <Backdrop tone={background} />
      <KWKCh001Mascot design="v01" scale={1.36} focus={{ x: 0.5, y: 0.499 }} idle={0} wave={0} blink={false} steam={0.7} />
      <Caption tone={background} left="KWK-CH-001 · neutral" right="identity 1.0.0 · review only" />
    </AbsoluteFill>
  );
}

const phases = [
  { from: 0, to: 66, label: "idle · steam" },
  { from: 66, to: 90, label: "blink" },
  { from: 90, to: 195, label: "arm wave" },
  { from: 195, to: 255, label: "davara settle" },
  { from: 255, to: 360, label: "idle return" },
] as const;

export function MascotRigDemo({ background = "dark" }: MascotRigDemoProps) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const wave = interpolate(frame, [90, 120, 162, 192], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const davara = interpolate(frame, [195, 213, 237, 255], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const idleBoost = 1 + 0.7 * interpolate(frame, [195, 214, 236, 255], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steamBurst = interpolate(frame, [195, 214, 236, 255], [0, 0.5, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const palette = palettes[background];
  const phase = phases.find((entry) => frame >= entry.from && frame < entry.to) ?? phases[phases.length - 1];
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill>
      <Backdrop tone={background} />
      <KWKCh001Mascot design="v01"
        scale={1.3}
        focus={{ x: 0.5, y: 0.499 }}
        idle={idleBoost}
        wave={wave}
        davara={davara}
        steam={0.85 + steamBurst}
      />
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 58,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: palette.muted,
          fontSize: 18,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        KWK-CH-001 · rig feasibility
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 54,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: palette.ink,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
          <span style={{ fontSize: 25, letterSpacing: "0.08em" }}>{phase.label}</span>
          <span style={{ fontSize: 17, letterSpacing: "0.14em", color: palette.muted }}>
            {Math.floor(frame / fps).toString().padStart(2, "0")}s · {(frame % fps).toString().padStart(2, "0")}f
          </span>
        </div>
        <div style={{ position: "relative", height: 3, background: palette.track, borderRadius: 2 }}>
          <div style={{ position: "absolute", inset: 0, width: `${progress * 100}%`, background: palette.line, borderRadius: 2 }} />
          {phases.slice(1).map((entry) => (
            <div
              key={entry.from}
              style={{
                position: "absolute",
                top: -4,
                left: `${(entry.from / (durationInFrames - 1)) * 100}%`,
                width: 1,
                height: 11,
                background: palette.track,
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------------------- */
/* KWK-10D animation showcase                                                 */
/* -------------------------------------------------------------------------- */

const SHOWCASE_CUES: MascotCue[] = [
  { at: 0, expression: "warm", gesture: "none", background: "light", label: "warm · idle breathing", gaze: { x: 0, y: 0 }, transition: 0.4 },
  { at: 3.4, expression: "happy", gesture: "wave", background: "light", label: "happy · friendly wave", gaze: { x: 0.3, y: 0 }, transition: 0.5 },
  { at: 7.0, expression: "curious", gesture: "point", background: "dark", label: "curious · directional point", gaze: { x: 0.8, y: -0.2 }, transition: 0.5 },
  { at: 10.6, expression: "surprised", gesture: "peekaboo", background: "dark", label: "surprised · peek-a-boo", gaze: { x: 0, y: 0.3 }, transition: 0.35 },
  { at: 14.4, expression: "thinking", gesture: "think", background: "light", label: "thinking · chin tap tilt", gaze: { x: -0.7, y: -0.5 }, transition: 0.6 },
  { at: 18.2, expression: "excited", gesture: "bounce", background: "light", label: "excited · restrained bounce", gaze: { x: 0, y: -0.2 }, transition: 0.4 },
  { at: 22.0, expression: "happy", gesture: "nod", background: "dark", label: "happy · nod", gaze: { x: -0.2, y: 0.1 }, transition: 0.5 },
  { at: 25.6, expression: "warm", gesture: "wave", background: "dark", label: "warm · wave (dark check)", gaze: { x: 0.2, y: 0 }, transition: 0.5 },
  { at: 29.2, expression: "excited", gesture: "peekaboo", background: "light", label: "excited · peek-a-boo", gaze: { x: 0, y: 0.2 }, transition: 0.4 },
  { at: 33.2, expression: "warm", gesture: "none", background: "light", label: "warm · settle", gaze: { x: 0, y: 0 }, transition: 0.6 },
];

export const SHOWCASE_DURATION_SECONDS = 36;

function cueDuration(cues: MascotCue[], index: number): number {
  const next = cues[index + 1];
  return next ? next.at - cues[index].at : SHOWCASE_DURATION_SECONDS - cues[index].at;
}

export function MascotAnimationShowcase({ background = "auto" }: MascotShowcaseProps) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const timeline = cueAt(SHOWCASE_CUES, time, fps);
  const cue = timeline.cue;
  const duration = cueDuration(SHOWCASE_CUES, timeline.cueIndex);
  const localSeconds = Math.max(0, time - cue.at);
  const gestureStrength =
    smoothstep(0, 0.68, localSeconds) * (1 - smoothstep(duration - 0.7, duration, localSeconds));

  const targetTone: MascotBackground = background === "auto" ? cue.background ?? "light" : background;
  const previousTone: MascotBackground = background === "auto" ? timeline.previous?.background ?? targetTone : targetTone;
  const darkMix = targetTone === "dark" ? 1 : 0;
  const previousDark = previousTone === "dark" ? 1 : 0;
  const darkAmount = interpolate(
    smoothstep(0, 0.6 * fps, timeline.localFrame),
    [0, 1],
    [previousDark, darkMix],
  );
  const tone: MascotBackground = darkAmount > 0.5 ? "dark" : "light";
  const palette = palettes[tone];

  return (
    <AbsoluteFill>
      <Backdrop tone="light" />
      <Backdrop tone="dark" opacity={darkAmount} />
      <KWKCh001Mascot design="v01"
        scale={1.32}
        focus={{ x: 0.5, y: 0.5 }}
        expression={timeline.expression}
        gesture={cue.gesture}
        gestureStrength={gestureStrength}
        gaze={timeline.gaze}
        gestureTime={localSeconds}
        intensity={cue.intensity ?? 1}
        steam={cue.steam ?? 1}
        timing={{ speed: 1, overlap: 0.7, entrance: 0.8, exit: 0.8 }}
        blink
        seed={11}
      />
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 58,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: palette.muted,
          fontSize: 18,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        KWK-CH-001 · expression + animation showcase · KWK-10D
      </div>
      <div
        style={{
          position: "absolute",
          right: 72,
          top: 58,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: palette.muted,
          fontSize: 16,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          textAlign: "right",
        }}
      >
        {tone} background check
        <br />
        review only · no approval claimed
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 54,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: palette.ink,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
          <span style={{ fontSize: 27, letterSpacing: "0.06em" }}>{cue.label ?? cue.expression}</span>
          <span style={{ fontSize: 17, letterSpacing: "0.14em", color: palette.muted }}>
            {Math.floor(time).toString().padStart(2, "0")}s · {(frame % fps).toString().padStart(2, "0")}f ·{" "}
            {cue.expression} / {cue.gesture}
          </span>
        </div>
        <div style={{ position: "relative", height: 3, background: palette.track, borderRadius: 2 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${(frame / Math.max(1, durationInFrames - 1)) * 100}%`,
              background: palette.line,
              borderRadius: 2,
            }}
          />
          {SHOWCASE_CUES.slice(1).map((entry) => (
            <div
              key={entry.at}
              style={{
                position: "absolute",
                top: -4,
                left: `${(entry.at / SHOWCASE_DURATION_SECONDS) * 100}%`,
                width: 1,
                height: 11,
                background: palette.track,
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/** Midpoint frame of each showcase cue, for representative expression stills. */
export const SHOWCASE_STILLS = SHOWCASE_CUES.map((cue, index) => ({
  frame: Math.round((cue.at + cueDuration(SHOWCASE_CUES, index) / 2) * 30),
  label: cue.label ?? cue.expression ?? "cue",
  expression: cue.expression ?? "warm",
  background: cue.background ?? "light",
}));
