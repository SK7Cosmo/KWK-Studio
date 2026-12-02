import type { ComponentType } from "react";
import { AbsoluteFill, Composition, Folder, Sequence, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { secondsToFrames, videoConfig } from "../../utils/video";
import {
  Aum, Blessings, Closing, Effort, Forms, Notebook, PageTurn, Questions, Resemblance, Welcome, type SceneProps,
} from "./scenes";

type SceneDefinition = {
  id: string;
  component: ComponentType<SceneProps>;
  provisionalSeconds: number;
  showcaseStart: number;
};

export const scenes = [
  { id: "S01", component: Welcome, provisionalSeconds: 23, showcaseStart: .52 },
  { id: "S02", component: Notebook, provisionalSeconds: 8, showcaseStart: .58 },
  { id: "S03", component: Questions, provisionalSeconds: 10, showcaseStart: .63 },
  { id: "S04", component: Blessings, provisionalSeconds: 13, showcaseStart: .44 },
  { id: "S05", component: Resemblance, provisionalSeconds: 11, showcaseStart: .48 },
  { id: "S06", component: Aum, provisionalSeconds: 14, showcaseStart: .65 },
  { id: "S07", component: PageTurn, provisionalSeconds: 5, showcaseStart: 0 },
  { id: "S08", component: (props) => <Forms {...props} step={0} />, provisionalSeconds: 10, showcaseStart: .21 },
  { id: "S09", component: (props) => <Forms {...props} step={1} />, provisionalSeconds: 9, showcaseStart: .28 },
  { id: "S10", component: (props) => <Forms {...props} step={2} />, provisionalSeconds: 20, showcaseStart: .84 },
  { id: "S11", component: Effort, provisionalSeconds: 12, showcaseStart: .58 },
  { id: "S12", component: Closing, provisionalSeconds: 19, showcaseStart: .58 },
] satisfies readonly SceneDefinition[];

const previewSeconds = 3.65;
const excerptSeconds = 2.2;

const sceneMetadata: CalculateMetadataFunction<SceneProps> = ({ props }) => {
  const seconds = Number.isFinite(props.seconds) ? Math.max(1, props.seconds) : previewSeconds;
  return { props: { seconds }, durationInFrames: secondsToFrames(seconds) };
};

export function PillayarSuzhiVisualShowcase() {
  const { fps } = useVideoConfig();
  const length = secondsToFrames(excerptSeconds, fps);
  return <AbsoluteFill>
    {scenes.map(({ id, component: Scene, showcaseStart }, i) => (
      <Sequence key={id} name={id} from={i * length} durationInFrames={length}
        trimBefore={secondsToFrames(showcaseStart, fps)}>
        <Scene seconds={previewSeconds} />
      </Sequence>
    ))}
  </AbsoluteFill>;
}

export function PillayarSuzhiPreviews() {
  return <Folder name="PillayarSuzhi">
    {scenes.map(({ id, component }) => <Composition key={id} id={`PillayarSuzhi-${id}`}
      component={component} defaultProps={{ seconds: previewSeconds }} calculateMetadata={sceneMetadata}
      {...videoConfig("landscape", previewSeconds)} />)}
    <Composition id="PillayarSuzhiVisualShowcase" component={PillayarSuzhiVisualShowcase}
      {...videoConfig("landscape", scenes.length * excerptSeconds)} />
  </Folder>;
}
