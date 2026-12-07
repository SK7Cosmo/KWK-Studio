import { AbsoluteFill } from "remotion";
import { Stage } from "../../components/Stage";
import { resolveTheme } from "../../theme/theme";
import { S01Opening } from "./scenes/S01Opening";
import { S02SilentGeneration } from "./scenes/S02SilentGeneration";
import { S03BabyBoomers } from "./scenes/S03BabyBoomers";
import { S04GenerationX } from "./scenes/S04GenerationX";
import type { DigitalThemeOverride } from "./components/DigitalScene";

export type SceneProps = { seconds: number; withAudio?: boolean };
export type DigitalSceneProps = SceneProps & { theme?: DigitalThemeOverride };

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

export { S01Opening, S02SilentGeneration, S03BabyBoomers, S04GenerationX };
