import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { compileCharacterDirection } from "../../character/direction";
import { KamalaLayer } from "../../character/KamalaLayer";
import { characterDirection } from "./timing";
import { Stage } from "../../components/Stage";
import { resolveTheme } from "../../theme/theme";

export type SceneProps = { seconds: number };

export function Placeholder({ seconds }: SceneProps) {
  const { width, height, fps } = useVideoConfig();
  // This scaffold has one preview scene. In the narrated cut compile against
  // the approved full export once and pass the matching scene-local track.
  const review = useMemo(() => compileCharacterDirection(characterDirection, {
    scenes: [{ id: "S01", startSeconds: 0, endSeconds: seconds }],
  }, { width, height, fps }), [seconds, width, height, fps]);
  const theme = resolveTheme("parchment");
  return (
    <Stage theme={theme}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>__TITLE__</div>
        <div style={{ fontSize: 42, color: theme.muted, marginTop: 28 }}>
          {seconds} seconds of the episode scaffold preview
        </div>
      </AbsoluteFill>
      <KamalaLayer track={review.scenes.get("S01")!} />
    </Stage>
  );
}
