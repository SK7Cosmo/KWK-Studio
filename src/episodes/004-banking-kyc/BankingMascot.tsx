import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { KWKCh001Mascot, type KWKCh001MascotProps } from "../../mascot/KWKCh001Mascot";
import { sampleMascotActing, type MascotEmotion } from "../../mascot/mascot-acting";
import type { MascotAccessory } from "../../mascot/mascot-accessories";
import type { Vec2 } from "../../mascot/mascot-animation";
import { ease } from "./BankingVisualShowcase";

type Beat = {
  at: number;
  emotion: MascotEmotion;
  look: Vec2;
  onset?: number;
  intensity?: number;
  audience?: boolean;
  gesture?: NonNullable<KWKCh001MascotProps["gesture"]>;
  gestureDuration?: number;
  strength?: number;
};

type Performance = {
  from: number;
  to: number;
  ground: Vec2;
  scale: number;
  tone: string;
  lightFrom?: "left" | "right";
  beats: readonly [Beat, ...Beat[]];
  accessories?: readonly MascotAccessory[];
  fadeIn?: number;
  fadeOut?: number;
};

const amber = "#ffd6a0";
const cool = "#b6e1ff";
const paper = "#fff1d1";
const audience = { x: .5, y: .48 };

// Source seconds follow the approved picture and narration. Beat and prop times are local.
const performances: Performance[] = [
  { from: 0, to: 8.43, ground: { x: .555, y: .944 }, scale: .39, tone: amber, lightFrom: "right", beats: [
    { at: 0, emotion: "warm", look: { x: .31, y: .30 } },
    { at: 1.2, emotion: "curious", look: { x: .33, y: .30 }, gesture: "lean-in", gestureDuration: 2.05, strength: .56 },
    { at: 3.47, emotion: "curious", look: { x: .65, y: .30 }, onset: .55 },
    { at: 6.2, emotion: "warm", look: { x: .32, y: .29 }, gesture: "nod", gestureDuration: 1.38, strength: .56 },
  ] },
  { from: 11.8, to: 14.8, ground: { x: .555, y: .944 }, scale: .39, tone: amber, lightFrom: "right", beats: [
    { at: 0, emotion: "curious", look: { x: .67, y: .31 } },
    { at: .38, emotion: "thinking", look: { x: .37, y: .29 }, gesture: "ponder", gestureDuration: 1.87, strength: .86 },
    { at: 2.22, emotion: "realization", look: { x: .32, y: .30 }, onset: .46 },
  ] },
  { from: 38.76, to: 47.5, ground: { x: .725, y: .896 }, scale: .66, tone: cool, fadeIn: 1.05, beats: [
    { at: 0, emotion: "warm", look: audience, audience: true },
    { at: 2.4, emotion: "happy", look: audience, audience: true, gesture: "vanakkam", gestureDuration: 2.25, strength: .84 },
    { at: 5.15, emotion: "warm", look: { x: .32, y: .42 }, gesture: "point", gestureDuration: 2.44, strength: .76 },
    { at: 7.74, emotion: "satisfaction", look: audience, audience: true },
  ] },
  { from: 62.6, to: 67.32, ground: { x: .773, y: .88 }, scale: .59, tone: paper, beats: [
    { at: 0, emotion: "curious", look: { x: .26, y: .34 } },
    { at: 1.03, emotion: "happy", look: { x: .28, y: .43 }, gesture: "point", gestureDuration: 2.35, strength: .83 },
    { at: 3.53, emotion: "satisfaction", look: audience, audience: true },
  ] },
  { from: 86.35, to: 100.236, ground: { x: .832, y: .894 }, scale: .61, tone: cool, beats: [
    { at: 0, emotion: "curious", look: { x: .26, y: .19 } },
    { at: 1.42, emotion: "happy", look: { x: .37, y: .27 }, gesture: "point", gestureDuration: 2.58, strength: .79 },
    { at: 5.76, emotion: "warm", look: { x: .51, y: .44 } },
    { at: 8.8, emotion: "discovery", look: { x: .59, y: .54 }, gesture: "lean-in", gestureDuration: 2.25, strength: .66 },
    { at: 11.6, emotion: "satisfaction", look: { x: .59, y: .71 }, gesture: "nod", gestureDuration: 1.42, strength: .65 },
  ] },
  { from: 112.676, to: 118.856, ground: { x: .112, y: .921 }, scale: .41, tone: paper, beats: [
    { at: 0, emotion: "curious", look: { x: .37, y: .38 } },
    { at: .68, emotion: "investigation", look: { x: .39, y: .54 }, gesture: "lean-in", gestureDuration: 2.35, strength: .64 },
    { at: 3.3, emotion: "investigation", look: { x: .62, y: .54 }, gesture: "point", gestureDuration: 1.86, strength: .66 },
    { at: 5.22, emotion: "satisfaction", look: { x: .62, y: .53 } },
  ], accessories: [{ id: "expiry-lens", kind: "magnifier", at: .42, duration: 5.01, size: 215,
    inspect: true, anchor: { space: "hand", side: "R" } }] },
  { from: 122.476, to: 134, ground: { x: .22, y: .892 }, scale: .68, tone: cool, beats: [
    { at: 0, emotion: "thinking", look: { x: .53, y: .48 } },
    { at: 2.73, emotion: "curious", look: { x: .62, y: .46 }, gesture: "lean-in", gestureDuration: .8, strength: .52 },
    { at: 3.524, emotion: "surprised", look: { x: .63, y: .46 }, onset: .15, intensity: 1.22,
      gesture: "recoil", gestureDuration: 1.25, strength: .95 },
    { at: 5.39, emotion: "discovery", look: { x: .62, y: .48 } },
    { at: 7.85, emotion: "curious", look: { x: .65, y: .46 } },
    { at: 8.68, emotion: "discovery", look: { x: .64, y: .46 }, gesture: "nod", gestureDuration: 1.75, strength: .83 },
    { at: 10.05, emotion: "satisfaction", look: { x: .64, y: .46 }, onset: .65 },
  ], accessories: [
    { id: "nrega-reveal", kind: "exclamation", at: 3.61, duration: 1.65, size: 101,
      anchor: { space: "scene", position: { x: .158, y: .47 } } },
  ] },
  { from: 153.09, to: 157.84, ground: { x: .804, y: .834 }, scale: .58, tone: paper, fadeOut: .36, beats: [
    { at: 0, emotion: "curious", look: { x: .305, y: .52 } },
    { at: .94, emotion: "discovery", look: { x: .88, y: .464 }, gesture: "nod", gestureDuration: 1.76, strength: .78 },
    { at: 2.59, emotion: "satisfaction", look: { x: .31, y: .55 }, gesture: "point", gestureDuration: 1.62, strength: .68 },
  ], accessories: [{ id: "npr-idea", kind: "bulb", at: .91, duration: 3.29, size: 121,
    anchor: { space: "scene", position: { x: .88, y: .464 } } }] },
  { from: 212.86, to: 224.64, ground: { x: .119, y: .891 }, scale: .54, tone: paper, fadeIn: .35, fadeOut: .48, beats: [
    { at: 0, emotion: "curious", look: { x: .328, y: .6 } },
    { at: .65, emotion: "confusion", look: { x: .32, y: .60 }, gesture: "ponder", gestureDuration: 1.7, strength: .96 },
    { at: 2.50, emotion: "confusion", look: { x: .64, y: .46 }, gesture: "lean-in", gestureDuration: 1.76, strength: .68 },
    { at: 4.45, emotion: "realization", look: { x: .34, y: .55 }, gesture: "nod", gestureDuration: 1.8, strength: .83 },
    { at: 6.94, emotion: "investigation", look: { x: .44, y: .54 }, gesture: "lean-in", gestureDuration: 2.24, strength: .74 },
    { at: 9.20, emotion: "satisfaction", look: { x: .41, y: .84 }, gesture: "nod", gestureDuration: 1.6, strength: .66 },
  ], accessories: [{ id: "verify-lens", kind: "magnifier", at: 6.82, duration: 3.23, size: 199,
    inspect: true, anchor: { space: "hand", side: "R" } }] },
  { from: 242.56, to: 249, ground: { x: .861, y: .901 }, scale: .58, tone: cool, beats: [
    { at: 0, emotion: "investigation", look: { x: .643, y: .60 } },
    { at: 1.6, emotion: "curious", look: { x: .642, y: .53 }, gesture: "lean-in", gestureDuration: 1.7, strength: .66 },
    { at: 3.52, emotion: "discovery", look: { x: .65, y: .695 }, intensity: 1.18, gesture: "nod", gestureDuration: 1.92, strength: .8 },
    { at: 5.50, emotion: "happy", look: { x: .66, y: .69 } },
  ], accessories: [{ id: "ekyc-result", kind: "sparkles", at: 3.69, duration: 2.18, size: 114,
    anchor: { space: "scene", position: { x: .895, y: .55 } } }] },
  { from: 254.2, to: 264.6, ground: { x: .346, y: .895 }, scale: .53, tone: paper, fadeIn: .38, fadeOut: .52, beats: [
    { at: 0, emotion: "curious", look: { x: .63, y: .39 } },
    { at: 1.21, emotion: "warm", look: { x: .627, y: .41 }, gesture: "nod", gestureDuration: 1.95, strength: .66 },
    { at: 3.56, emotion: "curious", look: { x: .619, y: .63 }, gesture: "lean-in", gestureDuration: 2.65, strength: .59 },
    { at: 6.87, emotion: "investigation", look: { x: .622, y: .42 } },
    { at: 8.7, emotion: "warm", look: { x: .635, y: .63 } },
  ] },
  { from: 294.369, to: 316, ground: { x: .219, y: .838 }, scale: .76, tone: amber, beats: [
    { at: 0, emotion: "warm", look: audience, audience: true },
    { at: 4.9, emotion: "thinking", look: { x: .47, y: .63 }, gesture: "think", gestureDuration: 2.25, strength: .73 },
    { at: 7.66, emotion: "realization", look: { x: .48, y: .66 }, gesture: "nod", gestureDuration: 1.8, strength: .65 },
    { at: 10, emotion: "happy", look: audience, audience: true },
    { at: 14.32, emotion: "warm", look: { x: .56, y: .65 }, gesture: "point", gestureDuration: 2.2, strength: .7 },
    { at: 17.7, emotion: "happy", look: audience, audience: true, gesture: "wave", gestureDuration: 2.43, strength: .93 },
    { at: 20.17, emotion: "satisfaction", look: audience, audience: true },
  ], accessories: [{ id: "farewell-celebration", kind: "confetti", at: 17.85, duration: 2.31, size: 325, layer: "behind",
    anchor: { space: "scene", position: { x: .228, y: .61 } } }] },
];

function ScenePerformance({ performance }: { performance: Performance }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const { beats, ground } = performance;
  const nextIndex = beats.findIndex(({ at }) => time < at);
  const index = nextIndex < 0 ? beats.length - 1 : Math.max(0, nextIndex - 1);
  const beat = beats[index];
  const prior = beats[index - 1] ?? beat;
  const onset = beat.onset ?? .48;
  const turn = ease(beat.at, beat.at + onset, time);
  const focus = beat.audience ? { x: ground.x, y: ground.y - performance.scale * .39 } : beat.look;
  const priorFocus = prior.audience ? { x: ground.x, y: ground.y - performance.scale * .39 } : prior.look;
  const gaze = {
    x: interpolate(turn, [0, 1], [priorFocus.x, focus.x]),
    y: interpolate(turn, [0, 1], [priorFocus.y, focus.y]),
  };
  const priorPose = sampleMascotActing({
    emotion: prior.emotion, onset: 0, release: 0,
    intensity: prior.intensity ?? 1.07, audience: prior.audience,
  }, 0);
  const face = sampleMascotActing({
    emotion: beat.emotion, onset, release: 0,
    intensity: beat.intensity ?? 1.07, audience: beat.audience,
  }, time - beat.at, Infinity, priorPose);
  const enter = performance.fadeIn === undefined ? 1 : ease(0, performance.fadeIn, time);
  const duration = performance.to - performance.from;
  const exit = performance.fadeOut === undefined ? 1 : 1 - ease(duration - performance.fadeOut, duration, time);

  return <AbsoluteFill style={{ opacity: enter * exit, pointerEvents: "none" }}>
    <KWKCh001Mascot artworkPack="cinematic-v1" cinematicPolish
      placement={{ position: ground, scale: performance.scale }}
      expression="warm" intensity={.8} idleIntensity={.1}
      facePose={face}
      gesture={beat.gesture} gestureTime={time - beat.at} gestureDuration={beat.gestureDuration}
      gestureStrength={beat.strength}
      gazeTarget={gaze} pointAt={beat.look}
      lighting={{ key: { from: performance.lightFrom ?? "left", color: performance.tone, opacity: .43 },
        shadow: { opacity: .63 } }}
      accessories={performance.accessories} />
  </AbsoluteFill>;
}

export function EpisodeMascot() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const performance = performances.find(({ from, to }) =>
    frame >= Math.round(from * fps) && frame < Math.round(to * fps));
  if (!performance) return null;

  const start = Math.round(performance.from * fps);
  return <Sequence key={start} name="Mascot performance" from={start}
    durationInFrames={Math.round(performance.to * fps) - start} layout="none">
    <ScenePerformance performance={performance} />
  </Sequence>;
}
