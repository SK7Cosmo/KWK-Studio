import { resolveTheme, type StudioTheme, type ThemeName, type ThemeOverride } from "./theme";

export type StrokeStyle = "ink" | "pencil" | "chalk" | "gold";
export type PaperStyle = "clean" | "parchment" | "sketchbook";
export type AnimationStyle = {
  theme: StudioTheme;
  stroke: StrokeStyle;
  paper: PaperStyle;
};

export const strokeStyles = {
  ink: { color: "#38251D", width: 4.5, opacity: 1, variation: 0.05 },
  pencil: { color: "#615952", width: 2.7, opacity: 0.85, variation: 0.24 },
  chalk: { color: "#F8F1D8", width: 5.5, opacity: 0.84, variation: 0.22 },
  gold: { color: "#FFD48B", width: 4, opacity: 1, variation: 0.04 },
} satisfies Record<StrokeStyle, { color: string; width: number; opacity: number; variation: number }>;

const palettes: Record<string, [ThemeName, ThemeOverride, StrokeStyle, PaperStyle]> = {
  traditionalInk: ["parchment", {}, "ink", "parchment"],
  pencilSketch: ["neutral", { background: "#EDEAE4" }, "pencil", "sketchbook"],
  chalkboard: ["cinematic", { background: "#20332F", surface: "#28423B", accent: "#A8DFB4" }, "chalk", "clean"],
  goldenDevotional: ["cinematic", { background: "#22152B", surface: "#382344", accent: "#FFD48B" }, "gold", "parchment"],
  parchment: ["parchment", { surface: "#FAE8C3" }, "ink", "parchment"],
  layeredPaperCut: ["parchment", { background: "#F0E2CF", surface: "#F9F0DF", accent: "#2B6555" }, "ink", "clean"],
  modernInfographic: ["neutral", { background: "#EDF3F5", foreground: "#142D39", accent: "#116A70", line: "#9AB8C0" }, "ink", "clean"],
};

export type AnimationStyleName =
  | "traditionalInk" | "pencilSketch" | "chalkboard" | "goldenDevotional"
  | "parchment" | "layeredPaperCut" | "modernInfographic";

export function resolveAnimationStyle(name: AnimationStyleName, overrides: ThemeOverride = {}): AnimationStyle {
  const [base, colors, stroke, paper] = palettes[name];
  return { theme: resolveTheme(resolveTheme(base, colors), overrides), stroke, paper };
}
