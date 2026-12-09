import { MASCOT_EMOTIONS, type MascotEmotion } from "./mascot-acting.ts";

const blindOrder = [
  "neutral", "curious", "excited", "concern", "discovery",
  "thinking", "warm", "sadness", "realization", "amusement",
  "investigation", "surprised", "satisfaction", "confusion", "happy",
] as const satisfies readonly MascotEmotion[];

export const BLIND_BEAT_SECONDS = 2.3;
export const BLIND_SECONDS = BLIND_BEAT_SECONDS * blindOrder.length;
export const blindBeats = blindOrder.map((emotion, index) => ({
  at: index * BLIND_BEAT_SECONDS,
  emotion,
  from: blindOrder[index - 1],
}));

export const contactEmotions = MASCOT_EMOTIONS;
export const comparisonGroups = [
  ["surprised", "discovery", "realization"],
  ["curious", "thinking", "investigation", "confusion"],
] as const satisfies readonly (readonly MascotEmotion[])[];
export const COMPARISON_BEAT_SECONDS = 3.6;
export const COMPARISON_SECONDS = COMPARISON_BEAT_SECONDS * comparisonGroups.length;
