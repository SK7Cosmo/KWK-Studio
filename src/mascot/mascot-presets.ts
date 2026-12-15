import registry from "./mascot-registry.json" with { type: "json" };
import type { AccessoryKind } from "./mascot-accessories.ts";
import type { MascotEmotion } from "./mascot-acting.ts";
import type { MascotExpressionName, MascotGestureName } from "./mascot-animation.ts";

export const mascotCapabilities = registry.production;

/** Existing artwork, timed and staged relative to the mascot on new choreography cues. */
export const choreographyArtifacts = {
  heart: { anchor: { x: 852, y: 410 }, size: 175, layer: "front" },
  bulb: { anchor: { x: 863, y: 395 }, size: 180, layer: "front" },
  confetti: { anchor: { x: 512, y: 550 }, size: 520, layer: "behind" },
} as const;

type PerformancePreset = {
  expression: MascotExpressionName;
  emotion: MascotEmotion;
  gesture: MascotGestureName;
  /** Suggested appearance and gesture lengths in seconds. Longer windows hold the expression. */
  seconds: number;
  gestureSeconds: number;
  intensity: number;
  accessory?: Exclude<AccessoryKind, "book">;
  fallback: "observation" | "explanation" | "curiosity" | "surprise";
};

export const mascotPresets = {
  greeting: { emotion: "warm", expression: "happy", gesture: "wave", seconds: 2.5, gestureSeconds: 1.8, intensity: 0.75, fallback: "observation" },
  farewell: { emotion: "warm", expression: "warm", gesture: "wave", seconds: 3, gestureSeconds: 2.1, intensity: 0.6, fallback: "observation" },
  curiosity: { emotion: "curious", expression: "curious", gesture: "none", seconds: 2, gestureSeconds: 0, intensity: 0.5, accessory: "question", fallback: "observation" },
  thinking: { emotion: "thinking", expression: "thinking", gesture: "think", seconds: 2.5, gestureSeconds: 1.6, intensity: 0.65, accessory: "thought", fallback: "curiosity" },
  realization: { emotion: "realization", expression: "happy", gesture: "nod", seconds: 2, gestureSeconds: 0.9, intensity: 0.8, accessory: "bulb", fallback: "observation" },
  surprise: { emotion: "surprised", expression: "surprised", gesture: "none", seconds: 1.5, gestureSeconds: 0, intensity: 0.65, accessory: "exclamation", fallback: "observation" },
  discovery: { emotion: "discovery", expression: "surprised", gesture: "nod", seconds: 2, gestureSeconds: 0.9, intensity: 0.8, accessory: "sparkles", fallback: "surprise" },
  explanation: { emotion: "happy", expression: "happy", gesture: "point", seconds: 3, gestureSeconds: 2.2, intensity: 0.8, fallback: "observation" },
  investigation: { emotion: "investigation", expression: "curious", gesture: "none", seconds: 3, gestureSeconds: 2.2, intensity: 0.8, accessory: "magnifier", fallback: "explanation" },
  celebration: { emotion: "excited", expression: "excited", gesture: "bounce", seconds: 2.5, gestureSeconds: 1.4, intensity: 0.75, accessory: "confetti", fallback: "observation" },
  observation: { emotion: "neutral", expression: "warm", gesture: "none", seconds: 2.5, gestureSeconds: 0, intensity: 0.25, fallback: "observation" },
} as const satisfies Record<string, PerformancePreset>;

export type MascotPresetName = keyof typeof mascotPresets;
