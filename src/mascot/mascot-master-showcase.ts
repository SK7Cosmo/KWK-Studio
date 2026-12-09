import type { MascotAccessory } from "./mascot-accessories.ts";
import type { MascotActing, MascotEmotion } from "./mascot-acting.ts";
import type { MascotPlacement, Vec2 } from "./mascot-animation.ts";
import { mascotCapabilities, mascotPresets, type MascotPresetName } from "./mascot-presets.ts";
import type { MascotAppearance, MascotSceneCue } from "./mascot-scene.ts";
import { officialClips } from "../utils/production-branding.ts";

export type Beat = {
  at: number;
  title?: string;
  preset?: MascotPresetName;
  detail?: string;
  cue?: Omit<MascotSceneCue, "at">;
  effect?: { position: Vec2; size: number; duration: number; layer?: "behind" | "front" };
  acting: MascotActing & { emotion: MascotEmotion; onset: number; hold: number; release: number };
  reactionAt?: number;
  gestureDelay?: number;
  effectDelay?: number;
};

export type Chapter = {
  title: string;
  seconds: number;
  palette: keyof typeof palettes;
  placement: MascotPlacement;
  beats: readonly Beat[];
  cues?: readonly MascotSceneCue[];
  accessories?: readonly MascotAccessory[];
  appearance?: MascotAppearance;
  set?: "filter" | "tray";
  d2Only?: boolean;
};

export const palettes = {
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
      { at: 0, title: "Neutral", detail: "Canonical brass appearance",
        acting: { emotion: "neutral", onset: 0, hold: 2.8, release: 0 } },
      { at: 3.3, preset: "observation", detail: "Idle sway, steam & seeded blink",
        acting: { emotion: "neutral", onset: 0, hold: 3.3, release: 0 } },
      { at: 7.2, preset: "greeting",
        acting: { emotion: "warm", intensity: 1, onset: 0.45, hold: 2.1, release: 0.75 } },
    ],
  },
  {
    title: "Expression & gaze", seconds: 16, palette: "blue",
    placement: { position: { x: 0.67, y: ground }, scale: 0.96 },
    beats: [
      { at: 0, preset: "curiosity", detail: "Eyes follow a scene target", cue: { gazeTarget: ideaMark },
        effect: { position: ideaMark, size: 125, duration: 3.6 },
        acting: { emotion: "curious", intensity: 0.9, onset: 0.55, hold: 2.15, release: 0.72 } },
      { at: 4, preset: "thinking", cue: { gazeTarget: { x: 0.48, y: 0.34 } },
        effect: { position: { x: 0.48, y: 0.34 }, size: 168, duration: 3.6 },
        acting: { emotion: "thinking", intensity: 1, onset: 0.65, hold: 2.08, release: 0.85 } },
      { at: 8, preset: "realization", cue: { gazeTarget: ideaMark },
        effect: { position: ideaMark, size: 154, duration: 3.65 }, gestureDelay: 0.78, effectDelay: 0.85,
        acting: { emotion: "realization", intensity: 1.05, onset: 0.98, hold: 1.9, release: 0.85 } },
      { at: 12, preset: "surprise", cue: { gazeTarget: { x: 0.83, y: 0.55 } },
        effect: { position: { x: 0.83, y: 0.55 }, size: 128, duration: 2.8 }, reactionAt: 0.18,
        acting: { emotion: "surprised", intensity: 1.05, onset: 0.13, hold: 1.55, release: 0.9 } },
    ],
    cues: [{ at: 14.8, gazeTarget: null, transition: 0.65 }],
  },
  {
    title: "Scene interaction", seconds: 14, palette: "green", set: "filter",
    placement: { position: { x: 0.39, y: ground }, scale: 0.8, orientation: "mirrored" },
    beats: [
      { at: 0, preset: "investigation", detail: "Magnifier held at rest", cue: { gazeTarget: filterTop }, reactionAt: 0.58,
        acting: { emotion: "investigation", intensity: 0.95, onset: 0.5, hold: 2.9, release: 0.9 } },
      { at: 5.2, preset: "explanation", detail: "Opposite hand points while grip holds", cue: {
        gestureDuration: 4.1, pointTarget: filterTop, gazeTarget: filterTop, transition: 0.55,
      }, reactionAt: 0.14,
        acting: { emotion: "happy", intensity: 1, onset: 0.55, hold: 2.85, release: 0.92 } },
      { at: 10, title: "Release to rest", detail: "Gaze returns · mirrored placement",
        acting: { emotion: "neutral", onset: 0, hold: 3.2, release: 0 } },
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
        cue: { expression: "curious", gesture: "peekaboo", gestureDuration: 3.8, intensity: 0.91 },
        acting: { emotion: "curious", intensity: 0.78, onset: 0.52, hold: 2.6, release: 0.65 } },
      { at: 4.2, preset: "discovery", effect: { position: { x: 0.85, y: 0.48 }, size: 175, duration: 3.1 },
        gestureDelay: 0.36,
        acting: { emotion: "discovery", intensity: 1.06, onset: 0.32, hold: 2.35, release: 0.94 } },
      { at: 8.15, preset: "celebration", detail: "Confetti behind · tray in front",
        effect: { position: { x: 0.76, y: 0.42 }, size: 690, duration: 3.85, layer: "behind" },
        acting: { emotion: "excited", intensity: 0.95, onset: 0.28, hold: 2.85, release: 1.05 } },
    ],
    appearance: { enter: { duration: 0.58, offset: { x: 38, y: 16 }, scale: 0.93 } },
  },
  {
    title: "A story takes a turn", seconds: 14.4, palette: "blue", d2Only: true,
    placement: { position: { x: 0.67, y: ground }, scale: 1.01 },
    beats: [
      { at: 0, title: "A page out of order", detail: "Checks the page, then looks for an answer",
        cue: { expression: "curious", gazeTarget: { x: 0.88, y: 0.66 }, transition: 0.46 },
        reactionAt: 0.38, acting: { emotion: "confusion", intensity: 0.93, onset: 0.62, hold: 2.55, release: 0.95 } },
      { at: 4.8, title: "A worrying turn", detail: "Looks up as the trouble becomes clear",
        cue: { expression: "thinking", gazeTarget: { x: 0.48, y: 0.47 }, transition: 0.9 },
        reactionAt: 0.22, acting: { emotion: "concern", intensity: 0.93, onset: 0.68, hold: 2.65, release: 0.95 } },
      { at: 9.6, title: "A quiet ending", detail: "Lowers the gaze and takes a moment",
        cue: { expression: "thinking", gazeTarget: { x: 0.62, y: 0.64 }, transition: 1.05 },
        reactionAt: 0.28, acting: { emotion: "sadness", intensity: 0.9, onset: 0.82, hold: 2.3, release: 1.0 } },
    ],
    cues: [{ at: 2.2, gazeTarget: { x: 0.57, y: 0.4 }, transition: 0.75 }],
    accessories: [{
      id: "story-book", kind: "book", anchor: { space: "scene", position: { x: 0.87, y: 0.68 } },
      at: 0.12, duration: 13.9, size: 200, layer: "behind",
    }],
  },
  {
    title: "Finding the last page", seconds: 9.6, palette: "green", d2Only: true, set: "filter",
    placement: { position: { x: 0.40, y: ground }, scale: 0.88 },
    beats: [
      { at: 0, title: "The familiar punch line", detail: "A sideways glance and a restrained chuckle",
        cue: { expression: "excited", gesture: "nod", gestureDuration: 1.3, intensity: 0.34, gazeTarget: filterTop },
        gestureDelay: 0.85, reactionAt: 0.3,
        acting: { emotion: "amusement", intensity: 1, onset: 0.46, hold: 2.48, release: 1.05 } },
      { at: 4.8, title: "All is well", detail: "Looks back to the viewer and settles",
        cue: { expression: "warm", gazeTarget: null, transition: 0.95, intensity: 0.25 },
        reactionAt: 0.2, acting: { emotion: "satisfaction", intensity: 0.97, onset: 0.88, hold: 2.25, release: 1.0 } },
    ],
  },
  {
    title: "Closing performance", seconds: 6, palette: "dark",
    placement: { position: { x: 0.64, y: ground }, scale: 0.91 },
    beats: [
      { at: 0, preset: "farewell", detail: "Warm wave · floating heart",
        cue: { gazeTarget: { x: 0.81, y: 0.42 } },
        acting: { emotion: "warm", intensity: 0.9, onset: 0.43, hold: 1.85, release: 0.85 } },
      { at: 3.3, title: "Settle & exit", detail: "Davara settle · offset, scale and fade",
        cue: { gazeTarget: null, transition: 0.65 },
        acting: { emotion: "satisfaction", intensity: 0.68, onset: 0.62, hold: 1.2, release: 0.72 } },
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

export const CANONICAL_TITLE_SECONDS = 3.5;
export const CANONICAL_SHOWCASE_TITLE = mascotCapabilities.cinematicShowcase.canonicalTitle;

export function showcaseChapters(cinematic: boolean, canonical = false) {
  let start: number = officialClips.intro.seconds + (canonical ? CANONICAL_TITLE_SECONDS : 0);
  return chapters.filter((chapter) => cinematic || !chapter.d2Only).map((chapter) => {
    const at = start;
    start += chapter.seconds;
    return { chapter, at, end: start };
  });
}

export function showcaseSeconds(cinematic: boolean, canonical = false) {
  return (showcaseChapters(cinematic, canonical).at(-1)?.end ?? officialClips.intro.seconds) + officialClips.outro.seconds;
}

export const MASTER_SHOWCASE_SECONDS = showcaseSeconds(false);
export const CINEMATIC_MASTER_SHOWCASE_SECONDS = showcaseSeconds(true);
export const CANONICAL_SHOWCASE_SECONDS = showcaseSeconds(true, true);

export function presetFor(beat: Beat) {
  return beat.preset ? mascotPresets[beat.preset] : undefined;
}

export const displayName = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
export const scenarioLabel = (beat: Beat) => beat.title ?? displayName(beat.preset ?? "");
const accessoryLabels: Partial<Record<MascotAccessory["kind"], string>> = {
  bulb: "Light bulb", thought: "Thought bubble", question: "Question mark", exclamation: "Exclamation mark",
};
export const accessoryLabel = (kind: MascotAccessory["kind"]) => accessoryLabels[kind] ?? displayName(kind);

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const scenarioId = (beat: Beat) => beat.preset ?? slug(scenarioLabel(beat));

export function showcaseCueEvents(chapter: Chapter, cinematic = false) {
  const beats = chapter.beats.flatMap((beat): { id: string; cue: MascotSceneCue }[] => {
    const id = scenarioId(beat);
    const preset = presetFor(beat);
    const cue = {
      at: beat.at,
      transition: beat.at === 0 ? 0 : 0.48,
      expression: preset?.expression,
      gesture: preset?.gesture,
      gestureDuration: preset?.gestureSeconds,
      intensity: preset?.intensity,
      ...beat.cue,
    };
    if (!cinematic || beat.gestureDelay === undefined) return [{ id, cue }];
    return [
      { id, cue: { ...cue, gesture: undefined } },
      { id: `${id}-gesture`, cue: {
        at: beat.at + beat.gestureDelay, gesture: cue.gesture, gestureDuration: cue.gestureDuration, transition: 0.24,
      } },
    ];
  });
  return [...beats, ...(chapter.cues ?? []).map((cue, index) => ({
    id: `${slug(chapter.title)}-track-${index + 1}`, cue,
  }))];
}

export function performanceCues(chapter: Chapter, cinematic = false): MascotSceneCue[] {
  return showcaseCueEvents(chapter, cinematic).map(({ cue }) => cue);
}

export function stageAccessories(chapter: Chapter, cinematic = false): MascotAccessory[] {
  const effects = chapter.beats.flatMap((beat, index): MascotAccessory[] => {
    const preset = presetFor(beat);
    const kind = preset && "accessory" in preset ? preset.accessory : undefined;
    if (!beat.effect || !kind) return [];
    const { position, ...style } = beat.effect;
    const delay = cinematic ? beat.effectDelay ?? 0.22 : 0.22;
    const end = chapter.beats[index + 1]?.at ?? chapter.seconds;
    return [{ ...style, id: kind, kind, at: beat.at + delay,
      duration: cinematic ? Math.min(style.duration, end - beat.at - delay) : style.duration,
      anchor: { space: "scene", position } }];
  });
  return [...effects, ...chapter.accessories ?? []];
}


/** Synthetic scene timings. Episode production supplies listening-approved timings. */
export const canonicalCueExample = {
  scene: { id: "S03-filter-coffee-detail", startSeconds: 18.2, endSeconds: 26 },
  cues: [
    {
      id: "inspect-and-point", at: 0.35, duration: 3.5, preset: "investigation",
      position: { x: 0.36, y: 0.8 }, scale: 0.46, intensity: 0.78,
      pointAt: { x: 0.68, y: 0.51 }, gaze: { x: 0.66, y: 0.49 },
      gesture: "point", gestureAt: 0.55, gestureDuration: 2.2,
      accessory: "magnifier",
      acting: { emotion: "investigation", intensity: 0.95, onset: 0.42, hold: 2.35, release: 0.5 },
    },
    {
      id: "reveals-the-answer", at: 4.25, duration: 3.2, preset: "realization",
      position: { x: 0.36, y: 0.8 }, scale: 0.46, intensity: 0.62,
      gaze: { x: 0.68, y: 0.4 }, gestureAt: 0.82, accessory: "bulb",
      acting: { emotion: "realization", intensity: 1, onset: 0.95, hold: 1.62, release: 0.55 },
    },
  ],
} as const;
