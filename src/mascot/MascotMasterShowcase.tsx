import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Branding } from "../components/Branding";
import { FilterCoffeeSet } from "../illustrations/FilterCoffeeSet";
import { officialClips } from "../utils/production-branding";
import { secondsToFrames } from "../utils/video";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import type { MascotAccessory } from "./mascot-accessories";
import { smoothstep, type MascotPlacement, type Vec2 } from "./mascot-animation";
import { mascotCapabilities, mascotPresets, type MascotPresetName } from "./mascot-presets";
import type { MascotAppearance, MascotSceneCue } from "./mascot-scene";

type Beat = {
  at: number;
  title?: string;
  preset?: MascotPresetName;
  detail?: string;
  cue?: Omit<MascotSceneCue, "at">;
  effect?: { position: Vec2; size: number; duration: number; layer?: "behind" | "front" };
};

type Chapter = {
  title: string;
  seconds: number;
  palette: keyof typeof palettes;
  placement: MascotPlacement;
  beats: readonly Beat[];
  cues?: readonly MascotSceneCue[];
  accessories?: readonly MascotAccessory[];
  appearance?: MascotAppearance;
  set?: "filter" | "tray";
};

const palettes = {
  daylight: { edge: "#b8a491", pool: "#f8ecd9", floor: "#97816c", ink: "#292018", accent: "#69462c", light: "#ffe8c9" },
  blue: { edge: "#13262f", pool: "#57707a", floor: "#10242c", ink: "#fff2db", accent: "#edcb9b", light: "#abd6e6" },
  green: { edge: "#152e28", pool: "#59736a", floor: "#132821", ink: "#fcf1db", accent: "#c0dccc", light: "#b7e4cd" },
  plum: { edge: "#2f1c29", pool: "#7a4f55", floor: "#291520", ink: "#ffeadc", accent: "#f5bda8", light: "#f3adb4" },
  dark: { edge: "#161011", pool: "#624637", floor: "#1b1211", ink: "#fff0da", accent: "#e9c093", light: "#ffd6a5" },
} as const;

const ground = 0.85;
const filterTop = { x: 0.72, y: 0.49 };
const filterBottom = { x: 0.72, y: 0.59 };
const ideaMark = { x: 0.84, y: 0.36 };

const chapters: readonly Chapter[] = [
  {
    title: "Character & presence", seconds: 11, palette: "daylight",
    placement: { position: { x: 0.69, y: ground }, scale: 1.05 },
    beats: [
      { at: 0, title: "Neutral", detail: "Canonical brass appearance" },
      { at: 3.3, preset: "observation", detail: "Idle sway, steam & seeded blink" },
      { at: 7.2, preset: "greeting" },
    ],
  },
  {
    title: "Expression & gaze", seconds: 16, palette: "blue",
    placement: { position: { x: 0.67, y: ground }, scale: 0.96 },
    beats: [
      { at: 0, preset: "curiosity", detail: "Eyes follow a scene target", cue: { gazeTarget: ideaMark },
        effect: { position: ideaMark, size: 125, duration: 3.6 } },
      { at: 4, preset: "thinking", cue: { gazeTarget: { x: 0.48, y: 0.34 } },
        effect: { position: { x: 0.48, y: 0.34 }, size: 168, duration: 3.6 } },
      { at: 8, preset: "realization", cue: { gazeTarget: ideaMark },
        effect: { position: ideaMark, size: 154, duration: 3.65 } },
      { at: 12, preset: "surprise", cue: { gazeTarget: { x: 0.83, y: 0.55 } },
        effect: { position: { x: 0.83, y: 0.55 }, size: 128, duration: 2.8 } },
    ],
    cues: [{ at: 14.8, gazeTarget: null, transition: 0.65 }],
  },
  {
    title: "Scene interaction", seconds: 14, palette: "green", set: "filter",
    placement: { position: { x: 0.39, y: ground }, scale: 0.8, orientation: "mirrored" },
    beats: [
      { at: 0, preset: "investigation", detail: "Magnifier held at rest", cue: { gazeTarget: filterTop } },
      { at: 5.2, preset: "explanation", detail: "Opposite hand points while grip holds", cue: {
        gestureDuration: 4.1, pointTarget: filterTop, gazeTarget: filterTop, transition: 0.55,
      } },
      { at: 10, title: "Release to rest", detail: "Gaze returns · mirrored placement" },
    ],
    cues: [
      { at: 7.05, pointTarget: filterBottom, gazeTarget: filterBottom, transition: 0.7,
        position: { x: 0.405, y: ground }, scale: 0.87 },
      { at: 10, gazeTarget: null, pointTarget: null, expression: "warm", transition: 0.75 },
    ],
    accessories: [{
      id: "investigation-magnifier", kind: "magnifier", anchor: { space: "hand", side: "R" },
      at: 0.5, duration: 9.6, size: mascotCapabilities.accessories.magnifier.size,
    }],
  },
  {
    title: "Movement & depth", seconds: 13, palette: "plum", set: "tray",
    placement: { position: { x: 0.71, y: ground }, scale: 0.77 },
    beats: [
      { at: 0, title: "Peekaboo", detail: "Offset entrance · duck behind the davara lip",
        cue: { expression: "curious", gesture: "peekaboo", gestureDuration: 3.8, intensity: 0.91 } },
      { at: 4.2, preset: "discovery", effect: { position: { x: 0.85, y: 0.48 }, size: 175, duration: 3.1 } },
      { at: 8.15, preset: "celebration", detail: "Confetti behind · tray in front",
        effect: { position: { x: 0.76, y: 0.42 }, size: 690, duration: 3.85, layer: "behind" } },
    ],
    appearance: { enter: { duration: 0.58, offset: { x: 38, y: 16 }, scale: 0.93 } },
  },
  {
    title: "Closing performance", seconds: 6, palette: "dark",
    placement: { position: { x: 0.64, y: ground }, scale: 0.91 },
    beats: [
      { at: 0, preset: "farewell", detail: "Warm wave · floating heart",
        cue: { gazeTarget: { x: 0.81, y: 0.42 } } },
      { at: 3.3, title: "Settle & exit", detail: "Davara settle · offset, scale and fade",
        cue: { gazeTarget: null, transition: 0.65 } },
    ],
    accessories: [
      { id: "farewell-heart", kind: "heart", at: 0.65, duration: 2.7, size: 124,
        anchor: { space: "scene", position: { x: 0.81, y: 0.42 } } },
    ],
    appearance: {
      enter: { duration: 0.48 },
      exit: { duration: 1.05, offset: { x: 56, y: 23 }, scale: 0.91 },
    },
  },
];

export const MASTER_SHOWCASE_SECONDS = officialClips.intro.seconds +
  chapters.reduce((sum, chapter) => sum + chapter.seconds, 0) + officialClips.outro.seconds;

function presetFor(beat: Beat) {
  return beat.preset ? mascotPresets[beat.preset] : undefined;
}

function performanceCues(chapter: Chapter): MascotSceneCue[] {
  const beats = chapter.beats.map((beat): MascotSceneCue => {
    const preset = presetFor(beat);
    return {
      at: beat.at,
      transition: beat.at === 0 ? 0 : 0.48,
      expression: preset?.expression,
      gesture: preset?.gesture,
      gestureDuration: preset?.gestureSeconds,
      intensity: preset?.intensity,
      ...beat.cue,
    };
  });
  return [...beats, ...chapter.cues ?? []];
}

function stageAccessories(chapter: Chapter): MascotAccessory[] {
  const effects = chapter.beats.flatMap((beat): MascotAccessory[] => {
    const preset = presetFor(beat);
    const kind = preset && "accessory" in preset ? preset.accessory : undefined;
    if (!beat.effect || !kind) return [];
    const { position, ...style } = beat.effect;
    return [{ ...style, id: kind, kind, at: beat.at + 0.22, anchor: { space: "scene", position } }];
  });
  return [...effects, ...chapter.accessories ?? []];
}

function SetBackdrop({ chapter }: { chapter: Chapter }) {
  const palette = palettes[chapter.palette];
  const x = (chapter.placement.position?.x ?? 0.5) * 100;
  return <AbsoluteFill style={{ backgroundColor: palette.edge }}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${x}% 41%, ${palette.pool}, ${palette.edge} 73%)` }} />
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute" }} aria-hidden>
      <g fill="none" stroke={palette.accent} strokeOpacity=".19" strokeWidth="1.4">
        <path d="M42 830V327Q42 170 200 170H1720Q1878 170 1878 327V830" />
        <path d="M62 830V328Q62 192 200 192H1720Q1858 192 1858 328V830" />
      </g>
    </svg>
    <div style={{ position: "absolute", inset: "77% 0 0", borderTop: `1px solid ${palette.accent}50`,
      background: `radial-gradient(ellipse at ${x}% 0%, ${palette.pool}92, transparent 64%), linear-gradient(${palette.edge}, ${palette.floor})` }} />
    {chapter.set === "tray" && <svg viewBox="0 0 1920 1080" width="100%" height="100%"
      style={{ position: "absolute" }} aria-hidden>
      <path d="M1040 892Q1352 867 1676 891Q1620 937 1355 936Q1090 935 1040 892Z"
        fill="#523640" stroke="#8c6468" strokeWidth="2" />
    </svg>}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 52%, #120d1254)" }} />
  </AbsoluteFill>;
}

function FilterSet() {
  return <div style={{ position: "absolute", left: "60%", top: "29%", width: "28%", height: "48%",
    borderRadius: 16, border: "1px solid #acd2ba60", background: "linear-gradient(150deg,#344f42,#1b352c)",
    boxShadow: "0 26px 60px #10221980", color: "#f5e9d0" }}>
    <div style={{ padding: "30px 36px 0", font: "38px Georgia, serif" }}>Filter coffee set</div>
    <svg width="100%" height="86%" viewBox="0 0 500 370" style={{ position: "absolute", bottom: 0 }} aria-hidden>
      <FilterCoffeeSet position={[250, 218]} material="polishedBrass" steamIntensity={0.3} />
    </svg>
  </div>;
}

function Tray() {
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden>
    <defs><linearGradient id="master-tray" x2="0" y2="1">
      <stop stopColor="#745059" /><stop offset="1" stopColor="#2d1928" />
    </linearGradient></defs>
    <path d="M1040 892Q1340 927 1676 891L1663 921Q1340 959 1055 920Z" fill="url(#master-tray)" />
    <path d="M1040 892Q1340 927 1676 891" stroke="#bb8a79" strokeWidth="2" fill="none" />
  </svg>;
}

const displayName = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
const accessoryLabel = (kind: string) => ({
  bulb: "Light bulb", thought: "Thought bubble", question: "Question mark", exclamation: "Exclamation mark",
}[kind] ?? displayName(kind));

function ChapterTitles({ chapter, beat }: { chapter: Chapter; beat: Beat }) {
  const palette = palettes[chapter.palette];
  const preset = presetFor(beat);
  const expression = beat.cue?.expression ?? preset?.expression;
  const gesture = beat.cue?.gesture ?? preset?.gesture;
  const details = [
    expression && displayName(expression),
    gesture && gesture !== "none" && displayName(gesture),
    preset && "accessory" in preset && accessoryLabel(preset.accessory),
  ].filter(Boolean).join("  ·  ");
  const interaction = chapter.set === "filter";
  return <AbsoluteFill style={{ color: palette.ink, fontFamily: "Segoe UI, sans-serif" }}>
    <div style={{ position: "absolute", left: 138, top: 98, color: palette.accent,
      fontSize: 24, fontWeight: 600, letterSpacing: 5, textTransform: "uppercase" }}>
      {chapter.title}
    </div>
    <div style={{ position: "absolute", right: 138, top: 100, color: palette.accent,
      fontSize: 18, letterSpacing: 3, textTransform: "uppercase" }}>
      KWK-CH-001 · Review only
    </div>
    <div style={{ position: "absolute", left: 138, top: interaction ? 182 : 378, width: interaction ? 810 : 660 }}>
      <div style={{ height: 2, width: 68, background: palette.accent, marginBottom: 22 }} />
      <div style={{ font: `${interaction ? 66 : 94}px/1.05 Georgia, serif`, letterSpacing: "-0.045em" }}>
        {beat.title ?? displayName(beat.preset ?? "")}
      </div>
      {details && <div style={{ fontSize: 26, marginTop: 16, fontWeight: 600 }}>{details}</div>}
      {!interaction && beat.detail && <div style={{ fontSize: 25, marginTop: 16 }}>{beat.detail}</div>}
    </div>
    {interaction && beat.detail && <div style={{ position: "absolute", left: 138, bottom: 86,
      fontSize: 25, color: palette.ink }}>{beat.detail}</div>}
  </AbsoluteFill>;
}

function ShowcaseChapter({ chapter }: { chapter: Chapter }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const beat = chapter.beats.filter((entry) => entry.at <= time).at(-1) ?? chapter.beats[0];
  const fade = smoothstep(0, 0.35, time) * (1 - smoothstep(chapter.seconds - 0.4, chapter.seconds - 1 / fps, time));
  const palette = palettes[chapter.palette];
  const settle = chapter.palette === "dark"
    ? 0.9 * smoothstep(3.3, 3.62, time) * (1 - smoothstep(3.9, 4.74, time))
    : 0;
  const neutral = chapter.palette === "daylight" && time < 3.3;
  return <AbsoluteFill style={{ opacity: fade }}>
    <SetBackdrop chapter={chapter} />
    <KWKCh001Mascot
      placement={chapter.placement}
      cues={performanceCues(chapter)}
      accessories={stageAccessories(chapter)}
      appearance={chapter.appearance}
      background={chapter.set === "filter" ? <FilterSet /> : undefined}
      foreground={chapter.set === "tray" ? <Tray /> : undefined}
      steam={neutral ? 0.7 : 0.95}
      idleIntensity={chapter.palette === "daylight" ? smoothstep(3.3, 4.1, time) : 0.3}
      blink
      davara={settle}
      lighting={{
        saturation: chapter.palette === "daylight" ? 1 : 0.94,
        key: { from: chapter.set === "filter" ? "right" : "left", color: palette.light, opacity: 0.27 },
        shadow: { opacity: 0.72, width: 445, depth: 51, color: "#160e13d9" },
      }}
    />
    <ChapterTitles chapter={chapter} beat={beat} />
    <div style={{ position: "absolute", bottom: 58, left: 138, right: 138, height: 2, background: `${palette.accent}45` }}>
      <div style={{ width: `${frame / Math.max(1, durationInFrames - 1) * 100}%`, height: "100%", background: palette.accent }} />
    </div>
  </AbsoluteFill>;
}

function Bookend({ part }: { part: "intro" | "outro" }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const isIntro = part === "intro";
  const opacity = isIntro
    ? 1 - smoothstep(durationInFrames - 0.5 * fps, durationInFrames - 1, frame)
    : smoothstep(0, 0.42 * fps, frame);
  return <AbsoluteFill style={{ opacity }}>
    <Branding assets={{ [part]: officialClips[part].file }} part={part} muted />
  </AbsoluteFill>;
}

export function MascotMasterShowcase() {
  const { fps } = useVideoConfig();
  const introFrames = secondsToFrames(officialClips.intro.seconds, fps);
  const outroFrom = secondsToFrames(MASTER_SHOWCASE_SECONDS - officialClips.outro.seconds, fps);
  return <AbsoluteFill style={{ backgroundColor: "#141013" }}>
    <Sequence name="Official KWK opening" durationInFrames={introFrames}><Bookend part="intro" /></Sequence>
    {chapters.map((chapter, index) => {
      const start = officialClips.intro.seconds + chapters.slice(0, index).reduce((sum, shot) => sum + shot.seconds, 0);
      const from = secondsToFrames(start, fps);
      return <Sequence key={chapter.title} name={chapter.title} from={from}
        durationInFrames={secondsToFrames(start + chapter.seconds, fps) - from}>
        <ShowcaseChapter chapter={chapter} />
      </Sequence>;
    })}
    <Sequence name="Official KWK closing" from={outroFrom}
      durationInFrames={secondsToFrames(MASTER_SHOWCASE_SECONDS, fps) - outroFrom}><Bookend part="outro" /></Sequence>
  </AbsoluteFill>;
}
