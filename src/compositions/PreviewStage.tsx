import type { ReactNode } from "react";
import { Stage } from "../components/Stage";
import { resolveAnimationStyle, type AnimationStyleName } from "../theme/animationStyles";

export function PreviewStage({ preset, title, children }: {
  preset: AnimationStyleName; title: string; children: ReactNode;
}) {
  const { theme } = resolveAnimationStyle(preset);
  return (
    <Stage theme={theme}>
      <h1 style={{ fontSize: 54, lineHeight: 1.1, margin: "0 0 36px", letterSpacing: "-0.035em" }}>{title}</h1>
      <div style={{ position: "relative", flex: 1, minHeight: 0 }}>{children}</div>
    </Stage>
  );
}
