import type { ComponentType } from "react";
import { Composition, Folder, Sequence, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { DEFAULT_FPS, secondsToFrames, videoConfig } from "../../utils/video";
import { RoyalGoldenBlessings } from "./RoyalGoldenBlessings";
import {
  Aum, Closing, Effort, Forms, Notebook, PageTurn, Questions, Resemblance, Welcome, type SceneProps,
} from "./scenes";
import { sceneTimings } from "./timing";

type SceneDefinition = {
  id: string;
  component: ComponentType<SceneProps>;
};

export const scenes = [
  { id: "S01", component: Welcome },
  { id: "S02", component: Notebook },
  { id: "S03", component: Questions },
  { id: "S04", component: RoyalGoldenBlessings },
  { id: "S05", component: Resemblance },
  { id: "S06", component: Aum },
  { id: "S07", component: PageTurn },
  { id: "S08", component: (props) => <Forms {...props} step={0} /> },
  { id: "S09", component: (props) => <Forms {...props} step={1} /> },
  { id: "S10", component: (props) => <Forms {...props} step={2} /> },
  { id: "S11", component: Effort },
  { id: "S12", component: Closing },
] satisfies readonly SceneDefinition[];

const previewSeconds = 3.65;
const royalGoldenSeconds = sceneTimings.find(({ id }) => id === "S04")!.seconds;

const approvalClips = [
  { id: "S02" },
  { id: "S08", excerpt: 3.2 },
  { id: "S09", excerpt: 3.2 },
  { id: "S10", excerpt: 5.2 },
].map(({ id, excerpt }) => {
  const seconds = sceneTimings.find((scene) => scene.id === id)!.seconds;
  return { id, seconds, previewSeconds: Math.min(seconds, excerpt ?? seconds),
    Scene: scenes.find((scene) => scene.id === id)!.component };
});

function StrokeApprovalPreview() {
  const { fps } = useVideoConfig();
  let from = 0;
  return <>{approvalClips.map(({ id, seconds, previewSeconds: clipSeconds, Scene }) => {
    const start = from;
    const durationInFrames = secondsToFrames(clipSeconds, fps);
    from += durationInFrames;
    return <Sequence key={id} name={id} from={start} durationInFrames={durationInFrames}>
      <Scene seconds={seconds} />
    </Sequence>;
  })}</>;
}

const sceneMetadata: CalculateMetadataFunction<SceneProps> = ({ props, defaultProps }) => {
  const seconds = Number.isFinite(props.seconds) ? Math.max(1, props.seconds) : defaultProps.seconds;
  return { props: { seconds }, durationInFrames: secondsToFrames(seconds) };
};

export function PillayarSuzhiPreviews() {
  return <Folder name="PillayarSuzhi">
    {scenes.map(({ id, component }: SceneDefinition) => {
      const seconds = id === "S04" ? royalGoldenSeconds : previewSeconds;
      return <Composition key={id} id={`PillayarSuzhi-${id}`}
        component={component} defaultProps={{ seconds }} calculateMetadata={sceneMetadata}
        {...videoConfig("landscape", seconds)} />;
    })}
    <Composition id="PillayarSuzhiStrokeApproval" component={StrokeApprovalPreview}
      {...videoConfig("landscape", 1)}
      durationInFrames={approvalClips.reduce((sum, clip) => sum + secondsToFrames(clip.previewSeconds, DEFAULT_FPS), 0)} />
  </Folder>;
}
