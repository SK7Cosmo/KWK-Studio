import { AbsoluteFill } from "remotion";
import { Stage } from "../../components/Stage";
import { resolveTheme } from "../../theme/theme";
import { S01Opening } from "./scenes/S01Opening";

export type SceneProps = { seconds: number };

export function Placeholder({ seconds }: SceneProps) {
  const theme = resolveTheme("parchment");
  return (
    <Stage theme={theme}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>Generations</div>
        <div style={{ fontSize: 42, color: theme.muted, marginTop: 28 }}>
          {seconds} seconds of the episode scaffold preview
        </div>
      </AbsoluteFill>
    </Stage>
  );
}

export { S01Opening };
