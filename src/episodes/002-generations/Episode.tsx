import { Composition, Folder, type CalculateMetadataFunction } from "remotion";
import { DEFAULT_FPS, videoConfig } from "../../utils/video";
import { S01Opening, Placeholder, type SceneProps } from "./scenes";
import { compositionPrefix, sceneTimings } from "./timing";

const previewSeconds = sceneTimings.find(({ id }) => id === "S01")!.seconds;

const sceneMetadata: CalculateMetadataFunction<SceneProps> = ({ props, defaultProps }) => {
  const seconds = Number.isFinite(props.seconds) ? Math.max(1, props.seconds) : defaultProps.seconds;
  return { props: { seconds }, durationInFrames: Math.round(seconds * DEFAULT_FPS) };
};

export function GenerationsPreviews() {
  return (
    <Folder name={compositionPrefix}>
      <Composition id={`Generations-S01`} component={S01Opening}
        defaultProps={{ seconds: previewSeconds }} calculateMetadata={sceneMetadata}
        {...videoConfig("landscape", previewSeconds)} />
    </Folder>
  );
}
