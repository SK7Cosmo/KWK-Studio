import { Composition, Folder, useVideoConfig } from "remotion";
import { DEFAULT_FPS, videoConfig } from "../../utils/video";
import type { ExpansionTheme } from "./expanded-scenes";
import { NarratedCut, NarratedScene, Narration, narratedCutMetadata, type NarratedCutProps } from "./NarratedCut";
import { expandedSceneIds, reviewTimeline, sceneAudio } from "./visual-timing";

type ReviewProps = { narration: boolean; theme?: ExpansionTheme };
type ShowcaseProps = NarratedCutProps & ReviewProps;
const previewDefaults: ReviewProps = { narration: true };
const showcaseDefaults: ShowcaseProps = { ...previewDefaults, includeIntro: false, includeOutro: false, includeMarks: true };

const previewClips = reviewTimeline(DEFAULT_FPS).scenes;

export function PillayarSuzhiVisualPreviews() {
  return <Folder name="PillayarSuzhiNarrationReview">
    {expandedSceneIds.map((id) => {
      const clip = previewClips.find((item) => item.id === id)!;
      function ScenePreview({ narration, theme }: ReviewProps) {
        const { fps } = useVideoConfig();
        const cut = reviewTimeline(fps);
        const scene = cut.scenes.find((item) => item.id === id)!;
        return <>
          <NarratedScene clip={scene} theme={theme} />
          {narration && <Narration {...sceneAudio(scene, cut.audioFrames)} />}
        </>;
      }
      return <Composition key={id} id={`PillayarSuzhiExpanded-${id}`} component={ScenePreview}
        defaultProps={previewDefaults} {...videoConfig("landscape", clip.durationInFrames / DEFAULT_FPS)} />;
    })}
    <Composition id="PillayarSuzhiExpansionShowcase" component={NarratedCut} defaultProps={showcaseDefaults}
      calculateMetadata={narratedCutMetadata} {...videoConfig("landscape", reviewTimeline(DEFAULT_FPS).durationInFrames / DEFAULT_FPS)} />
  </Folder>;
}
