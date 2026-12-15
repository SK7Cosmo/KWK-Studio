import type { MascotAccessory } from "./mascot-accessories.ts";
import type { MascotEmotion } from "./mascot-acting.ts";
import { gestureRegistry, type ArmSide, type ModularGesture } from "./mascot-gestures.ts";

export const gestureBeatSeconds = 3.5;
const lead = .30;
const duration = 2.9;
const hold = 1.76;
const countLabel = ["One", "Two", "Three", "Four", "Five"];

type GestureBeat = {
  key: string;
  title: string;
  note: string;
  cue: ModularGesture;
  emotion: MascotEmotion;
  accessories?: readonly MascotAccessory[];
  mirrored?: boolean;
  detail?: boolean;
  episodeScale?: number;
};

function beat(id: ModularGesture["id"], side?: ArmSide, count?: ModularGesture["count"]): GestureBeat {
  const name = gestureRegistry[id].name;
  const detail = [count && countLabel[count - 1], side === "L" ? "Screen left" : side === "R" ? "Screen right" : null];
  return {
    key: [id, count, side].filter(Boolean).join("-").toLowerCase(),
    title: count ? `${name} · ${detail[0]}` : name,
    note: [id, detail[1]].filter(Boolean).join(" · "),
    cue: { id, side, count, at: lead, duration, hold },
    emotion: id === "G11" ? "thinking" : id === "G12" ? "amusement" : "neutral",
  };
}

const both = (id: ModularGesture["id"], count?: ModularGesture["count"]) => [beat(id, "L", count), beat(id, "R", count)];

export const gestureCoverageBeats = [
  ...both("G01"), ...both("G02"), beat("G03"), ...both("G04"), ...both("G05"), ...both("G06"),
  ...both("G07"), beat("G08"), beat("G09"), ...([1, 2, 3, 4, 5] as const).flatMap((n) => both("G10", n)),
  ...both("G11"), beat("G12"), beat("G13"), beat("G14"),
  ...both("V01"), beat("V02"),
];

const combinedBeats: GestureBeat[] = [
  { ...beat("G08"), key: "confusion-question", title: "Shrug + question mark", note: "Combined performance · Confusion",
    emotion: "confusion", accessories: [{ id: "question", kind: "question", at: .18, duration: 3,
      size: 112, anchor: { space: "mascot", position: { x: 725, y: 340 } } }] },
  { ...beat("G05", "L"), key: "pointing-magnifier", title: "Pointing + magnifier", note: "Combined performance · Investigation",
    emotion: "investigation", accessories: [{ id: "magnifier", kind: "magnifier", at: .18, duration: 3,
      size: 150, anchor: { space: "hand", side: "R" } }] },
];

const mirroredWave = { ...beat("G07", "L"), key: "g07-mirrored", mirrored: true, note: "G07 · Mirrored placement" };
export const gestureShowcaseBeats = [
  ...both("G01"), ...both("G02"), beat("G04", "L"), ...both("G05"), beat("G06", "L"),
  beat("G07", "L"), mirroredWave, beat("G08"),
  ...([1, 2, 3, 5] as const).map((count) => beat("G10", "L", count)),
  beat("G10", "R", 3), beat("V01", "L"), beat("V02"),
  ...combinedBeats,
];

export const gestureMasterBeats: GestureBeat[] = [
  ...gestureCoverageBeats,
  ...([beat("G03"), beat("G09"), beat("G10", "L", 4), beat("G11", "L"), beat("G12")] as const)
    .map((entry) => ({ ...entry, key: `${entry.key}-mirrored`, mirrored: true,
      note: `${entry.cue.id} · Mirrored placement` })),
  ...combinedBeats,
  ...[beat("G09"), beat("G11", "R"), beat("G12"), combinedBeats[1]]
    .map((entry) => ({ ...entry, key: `${entry.key}-episode-size`, episodeScale: .59,
      note: `${entry.note} · Episode display size` })),
];

export function gestureTimecode(frame: number, fps: number) {
  const seconds = Math.floor(frame / fps);
  return [Math.floor(seconds / 60), seconds % 60, frame % fps]
    .map((value) => String(value).padStart(2, "0")).join(":");
}

export const gesturePortraitBeats = [
  beat("G03"), { ...beat("G04", "L"), mirrored: true, note: "G04 · Mirrored placement" }, mirroredWave, combinedBeats[1],
];
export const gestureCloseupBeats = [beat("G03"), beat("G13"), beat("G10", "L", 5)];
export const gestureCloseupTimes = [1.75, 1.9, 1.75] as const;

const heart = beat("G03");
export const gestureHeartBeats: GestureBeat[] = [
  { ...heart, note: "G03 · Front" },
  { ...heart, key: "g03-mirrored", note: "G03 · Mirrored", mirrored: true },
  { ...heart, key: "g03-detail", note: "G03 · Front", title: "Wrists and finger contact", detail: true },
  { ...heart, key: "g03-mirrored-detail", note: "G03 · Mirrored", title: "Wrists and finger contact", detail: true, mirrored: true },
];

export const gestureReviewIds = {
  master: "KWK-Mascot-V2MasterShowcase",
  showcase: "KWK-Mascot-GestureShowcase",
  portrait: "KWK-Mascot-GesturePortrait",
  closeups: "KWK-Mascot-GestureCloseups",
  heart: "KWK-Mascot-G03HeartReview",
} as const;
