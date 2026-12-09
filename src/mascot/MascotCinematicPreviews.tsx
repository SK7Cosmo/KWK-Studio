import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { type MascotAccessory } from "./mascot-accessories";
import { type MascotSceneCue } from "./mascot-scene";
import { clamp, smoothstep } from "./mascot-animation";
import { secondsToFrames } from "../utils/video";

const shots = {
  curiosity: 5.5,
  lesson: 6,
  reaction: 4.5,
};
export const CINEMATIC_SECONDS = shots.curiosity + shots.lesson + shots.reaction;
export const PORTRAIT_SECONDS = shots.curiosity;
const lessonReviewSeconds = 4.2;
export const HELD_PROP_REVIEW_SECONDS = 8.6;

const palettes = {
  curiosity: { wall: "#19303b", shade: "#0a121b", pool: "#63747d", floor: "#18242b", ink: "#f7e6cc", accent: "#eac58e" },
  lesson: { wall: "#314940", shade: "#122522", pool: "#799485", floor: "#233731", ink: "#f6ebd5", accent: "#b8d8b6" },
  reaction: { wall: "#573946", shade: "#271824", pool: "#a26761", floor: "#392731", ink: "#ffe9cf", accent: "#f4bb9c" },
};

type Shot = keyof typeof shots;
const ground = 0.865;

function Stage({ shot, portrait }: { shot: Shot; portrait: boolean }) {
  const p = palettes[shot];
  const horizon = portrait ? "72%" : "79%";
  return <AbsoluteFill style={{ background: p.shade, overflow: "hidden" }}>
    <AbsoluteFill style={{ height: horizon, background: `radial-gradient(ellipse at ${portrait ? "49% 60%" : "64% 45%"}, ${p.pool}, ${p.wall} 45%, ${p.shade} 97%)` }} />
    <svg viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"
      style={{ position: "absolute", inset: 0, opacity: 0.5 }} aria-hidden>
      <g fill="none" stroke={p.accent} strokeOpacity=".22">
        {Array.from({ length: 6 }, (_, i) => {
          const x = 4 + i * 204;
          return <path key={i} d={`M${x} 492V150a90 90 0 0 1 180 0v342m-168 0V151a78 78 0 0 1 156 0v341`} />;
        })}
      </g>
      <g fill={p.accent} opacity=".55">
        {Array.from({ length: 7 }, (_, i) =>
          <circle key={i} cx={i * 151 + 44} cy={170 + (i % 3) * 105} r={i % 2 === 0 ? 2 : 0.9} />)}
      </g>
    </svg>
    <div style={{
      position: "absolute", inset: `${horizon} 0 0`,
      borderTop: "1px solid #ffdb9d22",
      background: `radial-gradient(ellipse at 65% 0%, ${p.wall}, transparent 65%), linear-gradient(${p.floor}, ${p.shade})`,
    }} />
    <AbsoluteFill style={{
      opacity: 0.3,
      background: "radial-gradient(circle at 53% 47%, transparent 37%, #080710 100%)",
    }} />
  </AbsoluteFill>;
}

function Title({ shot, portrait = false }: { shot: Shot; portrait?: boolean }) {
  const p = palettes[shot];
  const lines = {
    curiosity: ["Curiosity", "What makes the aroma bloom?"],
    lesson: ["Filter coffee", "Hot water carries the coffee’s aroma from the grounds into the cup."],
    reaction: ["The first sip", "A little joy in every cup."],
  }[shot];
  return <div style={{
    position: "absolute", top: portrait ? "12%" : "19%", left: portrait ? "10%" : "9%",
    color: p.ink, width: portrait ? "80%" : "42%", fontFamily: "Georgia, serif",
  }}>
    <div style={{ height: 3, width: 63, background: p.accent, marginBottom: 23 }} />
    <div style={{ fontSize: portrait ? 112 : 100, letterSpacing: "-0.055em", lineHeight: 1.02 }}>{lines[0]}</div>
    <div style={{ font: `${portrait ? 34 : 29}px Segoe UI, sans-serif`, lineHeight: 1.42, color: p.accent, marginTop: 22 }}>{lines[1]}</div>
  </div>;
}

const curiosityCues = (target: { x: number; y: number }): MascotSceneCue[] => [
  { at: 0, expression: "curious", gazeTarget: target, transition: 0 },
  { at: 0.55, expression: "thinking", gesture: "think", gestureDuration: 1.55, transition: 0.5 },
  { at: 2.25, expression: "surprised", gesture: "nod", gestureDuration: 0.8, transition: 0.26 },
  { at: 3.18, expression: "happy", gazeTarget: null, transition: 0.55 },
];

function Curiosity({ portrait = false }: { portrait?: boolean }) {
  const x = portrait ? 0.49 : 0.65;
  const target = portrait ? { x: 0.77, y: 0.47 } : { x: 0.79, y: 0.34 };
  const bulb = portrait ? { x: 0.75, y: 0.46 } : { x: 0.81, y: 0.34 };
  const size = portrait ? 178 : 150;
  const effects: MascotAccessory[] = [
    { id: "question", kind: "question", at: 0.47, duration: 1.65, size: size * 0.75,
      anchor: { space: "scene", position: target } },
    { id: "idea", kind: "bulb", at: 2.23, duration: 2.77, size, anchor: { space: "scene", position: bulb } },
  ];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = smoothstep(2.2, 2.7, frame / fps) * (1 - smoothstep(4.65, 5.15, frame / fps));
  return <AbsoluteFill>
    <Stage shot="curiosity" portrait={portrait} />
    <Title shot="curiosity" portrait={portrait} />
    <KWKCh001Mascot design="v01"
      placement={{ position: { x, y: portrait ? 0.79 : ground }, scale: portrait ? 1.04 : 1.1 }}
      cues={curiosityCues(target)}
      accessories={effects}
      appearance={{ enter: { duration: 0.58, offset: { x: 34, y: 12 }, scale: 0.96 }, exit: { duration: 0.45 } }}
      lighting={{ brightness: 0.94 + glow * 0.14, saturation: 0.89, contrast: 1.05,
        key: { from: "right", color: "#ffc07d", opacity: glow * 0.48 },
        shadow: { color: "#060e16e0", opacity: 0.78, width: 484, depth: 59 } }}
    />
  </AbsoluteFill>;
}

const lessonCues: MascotSceneCue[] = [
  { at: 0, expression: "warm", gazeTarget: { x: 0.22, y: 0.71 }, transition: 0 },
  { at: 0.92, expression: "happy", gesture: "point", gestureDuration: 3.5,
    gazeTarget: { x: 0.562, y: 0.49 }, pointTarget: { x: 0.562, y: 0.49 }, transition: 0.62 },
  { at: 2.8, gazeTarget: { x: 0.57, y: 0.64 }, pointTarget: { x: 0.57, y: 0.64 },
    position: { x: 0.349, y: ground }, scale: 0.84, transition: 0.68 },
  { at: 4.58, expression: "warm", gesture: "nod", gestureDuration: 0.8, gazeTarget: null, transition: 0.33 },
];

function FilterDiagram() {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const flow = smoothstep(2.5, 3.3, time);
  const water = smoothstep(1, 1.7, time);
  return <div style={{
    position: "absolute", left: "55%", top: "16%", width: "35%", height: "64%", borderRadius: 14,
    border: "1px solid #b8d8b66b", background: "linear-gradient(145deg,#263d32,#172a25)",
    boxShadow: "0 20px 48px #080e0b59", padding: "32px 40px", color: "#f1e7cf",
  }}>
    <div style={{ font: "50px Georgia, serif" }}>How the filter works</div>
    <svg width="100%" height="83%" viewBox="0 0 540 450" aria-hidden>
      <g transform="translate(26 34)">
        <path d="M28 76h219l-16 220q-6 31-35 31H79q-33 0-39-31Z" fill="#d8b67a" fillOpacity=".11"
          stroke="#e5c18b" strokeWidth="3" />
        <path d="M39 184h198m-203-71h205" stroke="#bd9a6e" strokeWidth="2" />
        <ellipse cx="138" cy="76" rx="110" ry="24" fill="#263b32" stroke="#e5c18b" strokeWidth="3" />
        <ellipse cx="138" cy="81" rx="78" ry="10" fill="#a0cad0" opacity={0.17 + water * 0.72} />
        <path d="M53 156h169l-5 25H58Z" fill="#926041" />
        <path d="M55 281q83-18 165 0l-7 15q-6 13-24 13H84q-21 0-29-18Z" fill="#b47348" opacity={0.22 + flow * 0.68} />
        {[110, 139, 168].map((x, i) => <path key={x} d={`M${x} 195v51`} stroke="#e1a672" strokeWidth="4"
          strokeLinecap="round" strokeDasharray="2 15" strokeDashoffset={-((time * 52 + i * 6) % 17)} opacity={flow} />)}
        <g fontFamily="Segoe UI, sans-serif" fontSize="25" fill="#f1e7cf">
          <text x="275" y="112">Hot water</text>
          <text x="275" y="173">Coffee grounds</text>
          <text x="275" y="269">Brewed coffee</text>
        </g>
        <path d="M249 103h18m-29 62h29m-34 97h34" fill="none" stroke="#c9ae83" strokeWidth="2" />
      </g>
    </svg>
  </div>;
}

const magnifierReviewCues: MascotSceneCue[] = [
  { at: 0, expression: "warm", transition: 0 },
  { at: 0.45, gesture: "bounce", gestureDuration: 1.25, transition: 0.28 },
  { at: 1.75, scale: 0.98, transition: 0.65 },
  { at: 2.14, gesture: "point", gestureDuration: 1.76, transition: 0.4,
    gazeTarget: { x: 0.562, y: 0.49 }, pointTarget: { x: 0.562, y: 0.49 } },
  { at: 3.07, gazeTarget: { x: 0.57, y: 0.64 }, pointTarget: { x: 0.57, y: 0.64 }, transition: 0.45 },
];

function Lesson({ magnifierReview = false }: { magnifierReview?: boolean }) {
  return <AbsoluteFill>
    <Stage shot="lesson" portrait={false} />
    <Title shot="lesson" />
    <KWKCh001Mascot design="v01" placement={{ position: { x: 0.325, y: ground },
        scale: magnifierReview ? 0.65 : 0.8, orientation: magnifierReview ? "normal" : "mirrored" }}
      appearance={{ enter: { duration: 0.5, offset: { x: -22, y: 8 } }, exit: { duration: 0.4 } }}
      background={<FilterDiagram />}
      cues={magnifierReview ? magnifierReviewCues : lessonCues}
      accessories={magnifierReview
        ? [{ id: "magnifier", kind: "magnifier", anchor: { space: "hand", side: "L" }, at: 0.15, duration: 4.1, size: 205 }]
        : [{ id: "lesson-magnifier", kind: "magnifier", anchor: { space: "hand", side: "R" },
          at: 0.52, duration: 4.97, size: 205 }]}
      lighting={{ brightness: 0.95, saturation: 0.78, contrast: 1.06,
        key: { from: "left", color: "#9bd6c1", opacity: 0.36 },
        shadow: { color: "#050b09ed", opacity: 0.82, width: 440, depth: 52 } }}
    />
  </AbsoluteFill>;
}

function ForegroundTray() {
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden>
    <defs>
      <linearGradient id="review-tray-edge" x2="0" y2="1">
        <stop stopColor="#67414b" /><stop offset="1" stopColor="#22131e" />
      </linearGradient>
    </defs>
    <path d="M1207 940Q1500 917 1806 936L1874 970Q1515 998 1136 971Z" fill="#130d19" opacity=".52" />
    <path d="M1201 924Q1491 948 1811 924L1798 948Q1509 973 1214 949Z" fill="url(#review-tray-edge)" />
    <path d="M1201 924Q1491 948 1811 924" fill="none" stroke="#c08475" strokeOpacity=".8" strokeWidth="2" />
  </svg>;
}

function Reaction() {
  const time = useCurrentFrame() / useVideoConfig().fps;
  return <AbsoluteFill>
    <Stage shot="reaction" portrait={false} />
    <Title shot="reaction" />
    <div style={{ position: "absolute", left: "63%", top: "43%", width: "31%", height: "42%",
      background: "radial-gradient(ellipse, #ffbc8b27, transparent 68%)" }} />
    <KWKCh001Mascot design="v01" placement={{ position: { x: 0.783, y: ground }, scale: 0.52, opacity: 0.98 }}
      appearance={{ at: 0.12, duration: 4.26, enter: { duration: 0.48, offset: { x: 31, y: 18 }, scale: 0.83 },
        exit: { duration: 0.52, offset: { x: 20, y: 8 }, scale: 0.96 } }}
      cues={[
        { at: 0, expression: "happy", transition: 0 },
        { at: 0.75, expression: "excited", gesture: "bounce", gestureDuration: 1.48, speed: 0.92, transition: 0.26,
          position: { x: 0.77, y: ground - 0.005 }, scale: 0.56 },
        { at: 2.31, expression: "happy", transition: 0.5, position: { x: 0.783, y: ground }, scale: 0.52 },
      ]}
      accessories={[
        { id: "sparkles-left", kind: "sparkles", at: 0.9, duration: 1.78, size: 248,
          anchor: { space: "mascot", position: { x: 160, y: 410 } } },
        { id: "sparkles-right", kind: "sparkles", at: 1.23, duration: 1.32, size: 206,
          anchor: { space: "mascot", position: { x: 875, y: 335 } }, color: "#f5b4a5" },
        { id: "celebrate", kind: "confetti", at: 1.22, duration: 2.35, size: 590,
          anchor: { space: "scene", position: { x: 0.777, y: 0.62 } }, layer: "behind" },
      ]}
      lighting={{ brightness: 0.99, saturation: 0.95, warmth: 0.11,
        key: { from: "right", color: "#ee969f", opacity: 0.36 + clamp((time - 0.9) * 0.1, 0, 0.12) },
        shadow: { opacity: 0.81, depth: 57, width: 400, color: "#160b15" } }}
      foreground={<ForegroundTray />}
    />
  </AbsoluteFill>;
}

export function MascotCinematicShowcase() {
  const { fps } = useVideoConfig();
  const lessonFrom = secondsToFrames(shots.curiosity, fps);
  const reactionFrom = secondsToFrames(shots.curiosity + shots.lesson, fps);
  return <AbsoluteFill>
    <Sequence name="Curiosity and realization" durationInFrames={lessonFrom}><Curiosity /></Sequence>
    <Sequence name="Educational explanation" from={lessonFrom} durationInFrames={reactionFrom - lessonFrom}><Lesson /></Sequence>
    <Sequence name="Playful reaction" from={reactionFrom}
      durationInFrames={secondsToFrames(CINEMATIC_SECONDS, fps) - reactionFrom}><Reaction /></Sequence>
  </AbsoluteFill>;
}

export function MascotPortraitPreview() {
  return <Curiosity portrait />;
}

export function MascotHeldPropPreview() {
  const { fps } = useVideoConfig();
  const magnifierFrom = secondsToFrames(lessonReviewSeconds, fps);
  return <AbsoluteFill>
    <Sequence name="Mirrored magnifier and independent point" durationInFrames={magnifierFrom}><Lesson /></Sequence>
    <Sequence name="Magnifier grip through motion and scale" from={magnifierFrom}
      durationInFrames={secondsToFrames(HELD_PROP_REVIEW_SECONDS, fps) - magnifierFrom}><Lesson magnifierReview /></Sequence>
  </AbsoluteFill>;
}
