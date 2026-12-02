export type StudioTheme = {
  background: string;
  foreground: string;
  surface: string;
  accent: string;
  line: string;
  muted: string;
  safeArea: {
    horizontal: number;
    vertical: number;
  };
};

export type ThemeOverride = Partial<Omit<StudioTheme, "safeArea">> & {
  safeArea?: Partial<StudioTheme["safeArea"]>;
};

export const themes = {
  parchment: {
    background: "#F1E5CF",
    foreground: "#38251D",
    surface: "#FFF5E4",
    accent: "#A34F35",
    line: "#C4A777",
    muted: "#6F5645",
    safeArea: { horizontal: 0.07, vertical: 0.08 },
  },
  neutral: {
    background: "#F6F4EF",
    foreground: "#322621",
    surface: "#FFFFFF",
    accent: "#994D38",
    line: "#BAA892",
    muted: "#675950",
    safeArea: { horizontal: 0.07, vertical: 0.08 },
  },
  cinematic: {
    background: "#231B19",
    foreground: "#FAECD6",
    surface: "#302320",
    accent: "#D9AA6D",
    line: "#886C53",
    muted: "#C9AF9C",
    safeArea: { horizontal: 0.08, vertical: 0.1 },
  },
} satisfies Record<string, StudioTheme>;

export type ThemeName = keyof typeof themes;

export function resolveTheme(preset: ThemeName | StudioTheme, override: ThemeOverride = {}): StudioTheme {
  const base = typeof preset === "string" ? themes[preset] : preset;
  return {
    ...base,
    ...override,
    safeArea: { ...base.safeArea, ...override.safeArea },
  };
}
