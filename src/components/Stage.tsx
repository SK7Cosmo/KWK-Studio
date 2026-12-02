import type { ReactNode } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import type { StudioTheme } from "../theme/theme";

export function Stage({ theme, children }: { theme: StudioTheme; children: ReactNode }) {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.background,
        color: theme.foreground,
        paddingInline: Math.round(width * theme.safeArea.horizontal),
        paddingBlock: Math.round(height * theme.safeArea.vertical),
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
