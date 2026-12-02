import type { ComponentType } from "react";
import { AbsoluteFill, Composition, Folder, Sequence, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { secondsToFrames, videoConfig } from "../../utils/video";
import { RoyalGoldenBlessings } from "./RoyalGoldenBlessings";
import {
  Aum, Blessings, Closing, Effort, Forms, Notebook, PageTurn, Questions, Resemblance, Welcome, type SceneProps,
} from "./scenes";
import { sceneTimings } from "./timing";

type SceneDefinition = {
  id: string;
  component: ComponentType<SceneProps>;
  showcaseStart: number;
};

export const scenes = [
  { id: "S01", component: Welcome, showcaseStart: .52 },
  { id: "S02", component: Notebook, showcaseStart: .58 },
  { id: "S03", component: Questions, showcaseStart: .63 },
  { id: "S04", component: RoyalGoldenBlessings, showcaseStart: .95 },
  { id: "S05", component: Resemblance, showcaseStart: .48 },
  { id: "S06", component: Aum, showcaseStart: .65 },
  { id: "S07", component: PageTurn, showcaseStart: 0 },
  { id: "S08", component: (props) => <Forms {...props} step={0} />, showcaseStart: .21 },
  { id: "S09", component: (props) => <Forms {...props} step={1} />, showcaseStart: .28 },
  { id: "S10", component: (props) => <Forms {...props} step={2} />, showcaseStart: .84 },
  { id: "S11", component: Effort, showcaseStart: .58 },
  { id: "S12", component: Closing, showcaseStart: .58 },
] satisfies readonly SceneDefinition[];

const previewSeconds = 3.65;
const excerptSeconds = 2.2;
const royalGoldenSeconds = sceneTimings.find(({ id }) => id === "S04")!.seconds;

const sceneMetadata: CalculateMetadataFunction<SceneProps> = ({ props, defaultProps }) => {
  const seconds = Number.isFinite(props.seconds) ? Math.max(1, props.seconds) : defaultProps.seconds;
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
    {scenes.map(({ id, component }) => {
      const seconds = id === "S04" ? royalGoldenSeconds : previewSeconds;
      return <Composition key={id} id={`PillayarSuzhi-${id}`}
        component={component} defaultProps={{ seconds }} calculateMetadata={sceneMetadata}
        {...videoConfig("landscape", seconds)} />;
    })}
    <Composition id="PillayarSuzhi-S04-ShrineFallback" component={Blessings}
      defaultProps={{ seconds: previewSeconds }} calculateMetadata={sceneMetadata}
      {...videoConfig("landscape", previewSeconds)} />
    <Composition id="PillayarSuzhiVisualShowcase" component={PillayarSuzhiVisualShowcase}
      {...videoConfig("landscape", scenes.length * excerptSeconds)} />
  </Folder>;
}
