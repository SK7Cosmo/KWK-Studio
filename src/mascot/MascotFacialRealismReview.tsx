import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { secondsToFrames } from "../utils/video";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { emotionLabel, MASCOT_EMOTIONS, sampleMascotActing, type MascotEmotion } from "./mascot-acting";
import { canonicalMouth, canonicalMouthMeasurements } from "./mascot-canonical-mouth";
import { smoothstep } from "./mascot-animation";
import { FACE_REALISM_BEAT_SECONDS, FACE_REALISM_EMOTIONS, realisticMouth } from "./mascot-face-realism";

const stage = { width: 480, height: 366 };
const scale = 1.57;
const focus = { x: 0.499, y: 0.464 };
const page = {
  background: "#231b16", color: "#f3e7d8", fontFamily: "Segoe UI, sans-serif",
  display: "grid", padding: 20, gap: 14, alignContent: "center",
};
const closeup = {
  ...stage, position: "relative", overflow: "hidden", borderRadius: 8,
  background: "radial-gradient(ellipse at 50% 43%, #e2d3bc, #a89072)",
} as const;

function Panel({ emotion, from, moving = false, version = true, label, compact = false, intensityReview = false }: {
  emotion?: MascotEmotion; from?: MascotEmotion; moving?: boolean; version?: true | "r2";
  label?: string; compact?: boolean; intensityReview?: boolean;
}) {
  const { fps } = useVideoConfig();
  const seconds = useCurrentFrame() / fps;
  const intensity = intensityReview
    ? 0.62 + 0.63 * smoothstep(0.25, 1.16, seconds) * (1 - smoothstep(1.54, R2_BEAT_SECONDS - 1 / fps, seconds))
    : undefined;
  const image = compact ? { width: 336, height: 245, scale: 1.22 } : { ...stage, scale };
  return <div>
    <div style={{ ...closeup, width: image.width, height: image.height }}>
      {emotion ? <Sequence layout="none" width={image.width} height={image.height}>
        <KWKCh001Mascot realismReview={version} design="v02" scale={image.scale} focus={focus} idleIntensity={0}
          steam={0} showShadow={false} blink={moving}
          acting={moving ? { emotion, from, release: 0, intensity } : { emotion, onset: 0, release: 0 }} />
      </Sequence> : <Img src={staticFile("branding/Mascot Reference.png")} style={{
        width: 1024 * image.scale, height: 1024 * image.scale, position: "absolute",
        left: image.width / 2 - 1024 * image.scale * focus.x, top: image.height / 2 - 1024 * image.scale * focus.y,
      }} />}
    </div>
    <div style={{ marginTop: 7, fontSize: compact ? 22 : 24 }}>
      {label ?? (emotion ? emotionLabel(emotion) : "Canonical reference")}
      {intensity !== undefined && <span style={{ marginLeft: 18, color: "#ceab87" }}>{Math.round(intensity * 100)}% intensity</span>}
    </div>
  </div>;
}

export function MascotFacialRealismContact() {
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(3, 480px)" }}>
    <Panel />
    {FACE_REALISM_EMOTIONS.map((emotion) => <Panel key={emotion} emotion={emotion} />)}
  </AbsoluteFill>;
}

export function MascotFacialRealismPreview() {
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(2, 480px)" }}>
    <Panel />
    <div style={{ position: "relative", height: 405 }}>
      {FACE_REALISM_EMOTIONS.map((emotion, index) => {
        const begin = secondsToFrames(index * FACE_REALISM_BEAT_SECONDS, fps);
        const end = secondsToFrames((index + 1) * FACE_REALISM_BEAT_SECONDS, fps);
        return <Sequence key={emotion} from={begin} durationInFrames={end - begin}>
          <Panel emotion={emotion} from={FACE_REALISM_EMOTIONS[index - 1]} moving />
        </Sequence>;
      })}
    </div>
  </AbsoluteFill>;
}

const R2_PREVIEW_EMOTIONS = ["neutral", "warm", "happy", "surprised", "discovery", "sadness", "excited"] as const;
const R2_BEAT_SECONDS = 2.4;
export const R2_PREVIEW_SECONDS = R2_PREVIEW_EMOTIONS.length * R2_BEAT_SECONDS;

export function MascotCanonicalMouthComparison() {
  const pose = sampleMascotActing({ emotion: "warm", onset: 0, release: 0 }, 0).mouth;
  const format = (width: number) => `${Math.round(width)} px · ${(width / canonicalMouthMeasurements.noseWidth).toFixed(2)}× nose width`;
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(3, 480px)" }}>
    <Panel label={`Reference · ${format(canonicalMouthMeasurements.width)}`} />
    <Panel emotion="warm" label={`R1 Greeting · ${format(realisticMouth(pose).halfWidth * 2)}`} />
    <Panel emotion="warm" version="r2" label={`R2 Greeting · ${format(canonicalMouth(pose).halfWidth * 2)}`} />
  </AbsoluteFill>;
}

export function MascotCanonicalMouthFocused() {
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(3, 480px)" }}>
    <Panel />
    {FACE_REALISM_EMOTIONS.map((emotion) => <Panel key={emotion} emotion={emotion} version="r2" />)}
  </AbsoluteFill>;
}

export function MascotCanonicalMouthExpressions() {
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(5, 336px)" }}>
    {MASCOT_EMOTIONS.map((emotion) => <Panel key={emotion} emotion={emotion} version="r2" compact />)}
  </AbsoluteFill>;
}

export function MascotCanonicalMouthPreview() {
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ ...page, gridTemplateColumns: "repeat(2, 480px)" }}>
    <Panel />
    <div style={{ position: "relative", height: 405 }}>
      {R2_PREVIEW_EMOTIONS.map((emotion, index) => {
        const begin = secondsToFrames(index * R2_BEAT_SECONDS, fps);
        const end = secondsToFrames((index + 1) * R2_BEAT_SECONDS, fps);
        return <Sequence key={emotion} from={begin} durationInFrames={end - begin}>
          <Panel emotion={emotion} from={R2_PREVIEW_EMOTIONS[index - 1]} version="r2" moving intensityReview />
        </Sequence>;
      })}
    </div>
  </AbsoluteFill>;
}
