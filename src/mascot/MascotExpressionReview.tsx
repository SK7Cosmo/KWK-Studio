import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { secondsToFrames } from "../utils/video";
import type { MascotDesign } from "./mascot-redesign";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { emotionLabel, type MascotActing, type MascotEmotion } from "./mascot-acting";
import {
  blindBeats, BLIND_BEAT_SECONDS, comparisonGroups, COMPARISON_BEAT_SECONDS, contactEmotions,
} from "./mascot-expression-review";

const backdrop = "radial-gradient(ellipse at 50% 43%, #eee1cc, #cbb79c)";
const ink = "#f6e9d5";
const studio = "#201915";

function Face({ acting, scale, blink = false, design }: { acting: MascotActing; scale: number; blink?: boolean; design: MascotDesign }) {
  return <AbsoluteFill style={{ background: backdrop }}>
    <KWKCh001Mascot realismReview={false} design={design} acting={acting} scale={scale} focus={{ x: 0.498, y: design === "v02" ? 0.46 : 0.48 }}
      idleIntensity={0} steam={0} showShadow={false} blink={blink} />
  </AbsoluteFill>;
}

function Panel({ emotion, still = false, width, height, fps, design = "v01" }: {
  emotion: MascotEmotion; still?: boolean; width: number; height: number; fps: number; design?: MascotDesign;
}) {
  return <div style={{ width, color: ink }}>
    <div style={{ position: "relative", height, overflow: "hidden", borderRadius: 8 }}>
      <Sequence layout="none" width={width} height={height} durationInFrames={still ? 1 : secondsToFrames(COMPARISON_BEAT_SECONDS, fps)}>
        <Face design={design} scale={Math.min(width / 400, height / 333)}
          acting={still ? { emotion, onset: 0, release: 0 } : { emotion, hold: 1.65, release: 0.55 }} />
      </Sequence>
    </div>
    <div style={{ marginTop: 8, fontSize: still ? 27 : 24, textAlign: "center" }}>{emotionLabel(emotion)}</div>
  </div>;
}

export function MascotExpressionContact({ design = "v01" }: { design?: MascotDesign }) {
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ background: studio, fontFamily: "Segoe UI, sans-serif",
    display: "grid", gridTemplateColumns: "repeat(5, 416px)", padding: 24, gap: 18, alignContent: "center" }}>
    {contactEmotions.map((emotion) => <Panel key={emotion} design={design} emotion={emotion} width={416} height={368} fps={fps} still />)}
  </AbsoluteFill>;
}

export function MascotExpressionBlind({ design = "v01" }: { design?: MascotDesign }) {
  const { fps } = useVideoConfig();
  return <AbsoluteFill>
    {blindBeats.map(({ at, emotion, from }, index) => <Sequence key={index}
      from={secondsToFrames(at, fps)} durationInFrames={secondsToFrames(at + BLIND_BEAT_SECONDS, fps) - secondsToFrames(at, fps)}>
      <Face design={design} acting={{ emotion, from, release: 0 }} scale={1.46} blink={index % 3 === 1} />
    </Sequence>)}
  </AbsoluteFill>;
}

export function MascotExpressionComparison() {
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ background: studio, fontFamily: "Segoe UI, sans-serif" }}>
    {comparisonGroups.map((group, index) => <Sequence key={index}
      from={secondsToFrames(index * COMPARISON_BEAT_SECONDS, fps)} durationInFrames={secondsToFrames(COMPARISON_BEAT_SECONDS, fps)}>
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 18 }}>
        {group.map((emotion) => <Panel key={emotion} emotion={emotion} width={332} height={326} fps={fps} />)}
      </AbsoluteFill>
    </Sequence>)}
  </AbsoluteFill>;
}

export function MascotRedesignStill() {
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse, #e2d3bc, #a89072)" }}>
    <KWKCh001Mascot realismReview={false} acting={{ emotion: "warm", onset: 0, release: 0 }} scale={1.35}
      focus={{ x: 0.5, y: 0.55 }} idleIntensity={0} blink={false} steam={0.96} />
  </AbsoluteFill>;
}

const scales = [
  { label: "Face close-up", scale: 2.08, width: 470, focusY: 0.465 },
  { label: "Full character", scale: 0.95, width: 550, focusY: 0.58 },
  { label: "Medium placement", scale: 0.53, width: 365, focusY: 0.58 },
  { label: "Small corner companion", scale: 0.23, width: 362, focusY: 0.58 },
];

export function MascotRedesignScales() {
  const emotion = contactEmotions[useCurrentFrame()];
  return <AbsoluteFill style={{ background: studio, font: "28px Segoe UI, sans-serif", color: ink, padding: 24 }}>
    <div style={{ fontWeight: 650, paddingBottom: 10 }}>{emotionLabel(emotion)}</div>
    <div style={{ display: "flex", gap: 10 }}>
      {scales.map(({ label, scale, width, focusY }, index) =>
        <div key={label} style={{ width }}>
          <div style={{ height: 562, position: "relative", background: backdrop }}>
            <Sequence layout="none" width={width} height={562}>
              <KWKCh001Mascot realismReview={false} acting={{ emotion, onset: 0, release: 0 }} scale={scale}
                focus={index === 3 ? undefined : { x: 0.5, y: focusY }}
                placement={index === 3 ? { position: { x: 0.75, y: 0.82 } } : undefined}
                idleIntensity={0} steam={0} showShadow={false} blink={false} />
            </Sequence>
          </div>
          <div style={{ paddingTop: 9 }}>{label}</div>
        </div>)}
    </div>
  </AbsoluteFill>;
}
