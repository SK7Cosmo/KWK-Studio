import { AbsoluteFill, Audio, Composition, Folder, Freeze, Sequence, type CalculateMetadataFunction } from "remotion";
import { BrandedEpisode } from "../../components/BrandedEpisode";
import { productionBrandingTimeline } from "../../utils/production-branding";
import { videoConfig } from "../../utils/video";
import { S01Opening, S02SilentGeneration, S03BabyBoomers, S04GenerationX, type SceneProps } from "./scenes";
import { GENERATIONS_NARRATION } from "./components/SceneCanvas";
import type { DigitalThemeOverride } from "./components/DigitalScene";
import { S05Millennials } from "./scenes/S05Millennials";
import { S06GenerationZ } from "./scenes/S06GenerationZ";
import { S07GenerationAlpha } from "./scenes/S07GenerationAlpha";
import { S08ReturnToPresent } from "./scenes/S08ReturnToPresent";
import { S09Reflection } from "./scenes/S09Reflection";
import { ClosingPictureHold, S10Closing } from "./scenes/S10Closing";
import { closingHold, compositionPrefix, digitalSceneIds, generationsDeliveryFrames, generationsDurationFrames, generationsFps, sceneTiming, type DigitalSceneId } from "./timing";

const sceneMetadata: CalculateMetadataFunction<SceneProps> = ({ props, defaultProps }) => {
  const seconds = Number.isFinite(props.seconds) ? Math.max(1, props.seconds) : defaultProps.seconds;
  return { props: { seconds }, durationInFrames: Math.round(seconds * generationsFps) };
};

const s01 = sceneTiming("S01");
const s02 = sceneTiming("S02");
const s03 = sceneTiming("S03");
const s04 = sceneTiming("S04");

const s10 = sceneTiming("S10");
// Start the hold's local clock on the frozen frame to keep the freeze inside the composition.
const closingLocalFrame = s10.durationFrames - 1;
const episodeSeconds = generationsDurationFrames / generationsFps;
const productionDuration = productionBrandingTimeline(generationsDeliveryFrames, generationsFps).durationInFrames;
const digitalScenes = {
  S05: { component: S05Millennials, name: "Millennials" },
  S06: { component: S06GenerationZ, name: "Generation Z" },
  S07: { component: S07GenerationAlpha, name: "Generation Alpha" },
  S08: { component: S08ReturnToPresent, name: "Return to the present" },
  S09: { component: S09Reflection, name: "Intergenerational reflection" },
  S10: { component: S10Closing, name: "Closing" },
};

type GenerationsEpisodeProps = {
  theme?: Partial<Record<DigitalSceneId, DigitalThemeOverride>>;
  showClosingMark?: boolean;
};

/** The original recording plays once, continuously, from frame zero. */
export function GenerationsEpisode({ theme, showClosingMark }: GenerationsEpisodeProps) {
  return (
    <AbsoluteFill>
      <Audio src={GENERATIONS_NARRATION} />
      <Sequence layout="none" name="S01 — introduction" from={s01.startFrame} durationInFrames={s01.durationFrames}>
        <S01Opening seconds={s01.seconds} withAudio={false} />
      </Sequence>
      <Sequence layout="none" name="S02 — Silent Generation" from={s02.startFrame} durationInFrames={s02.durationFrames}>
        <S02SilentGeneration seconds={s02.seconds} withAudio={false} />
      </Sequence>
      <Sequence layout="none" name="S03 — Baby Boomers" from={s03.startFrame} durationInFrames={s03.durationFrames}>
        <S03BabyBoomers seconds={s03.seconds} withAudio={false} />
      </Sequence>
      <Sequence layout="none" name="S04 — Generation X" from={s04.startFrame} durationInFrames={s04.durationFrames}>
        <S04GenerationX seconds={s04.seconds} withAudio={false} />
      </Sequence>
      {digitalSceneIds.map((id) => {
        const { component: Scene, name } = digitalScenes[id];
        const { seconds, startFrame, durationFrames } = sceneTiming(id);
        return (
          <Sequence key={id} layout="none" name={`${id} — ${name}`} from={startFrame} durationInFrames={durationFrames}>
            <Scene seconds={seconds} withAudio={false} theme={theme?.[id]} showClosingMark={showClosingMark} />
          </Sequence>
        );
      })}
      <Sequence layout="none" name="Closing picture hold" from={closingHold.startFrame}
        durationInFrames={closingHold.endFrame - closingHold.startFrame} trimBefore={closingLocalFrame}>
        <Freeze frame={closingLocalFrame}>
          <ClosingPictureHold seconds={s10.seconds} theme={theme?.S10} showClosingMark={showClosingMark} />
        </Freeze>
      </Sequence>
    </AbsoluteFill>
  );
}

function GenerationsProduction(props: GenerationsEpisodeProps) {
  return (
    <BrandedEpisode contentFrames={generationsDeliveryFrames} closingPicture={
      <Freeze frame={closingLocalFrame}>
        <ClosingPictureHold seconds={s10.seconds} theme={props.theme?.S10} showClosingMark={props.showClosingMark} />
      </Freeze>
    }>
      <GenerationsEpisode {...props} />
    </BrandedEpisode>
  );
}

export function GenerationsPreviews() {
  return (
    <Folder name={compositionPrefix}>
      <Composition id="Generations-S01" component={S01Opening}
        defaultProps={{ seconds: s01.seconds }} calculateMetadata={sceneMetadata}
        {...videoConfig("landscape", s01.seconds, generationsFps)} />
      <Composition id="Generations-S02" component={S02SilentGeneration}
        defaultProps={{ seconds: s02.seconds }}
        {...videoConfig("landscape", s02.seconds, generationsFps)} />
      <Composition id="Generations-S03" component={S03BabyBoomers}
        defaultProps={{ seconds: s03.seconds }}
        {...videoConfig("landscape", s03.seconds, generationsFps)} />
      <Composition id="Generations-S04" component={S04GenerationX}
        defaultProps={{ seconds: s04.seconds }}
        {...videoConfig("landscape", s04.seconds, generationsFps)} />
      {digitalSceneIds.map((id) => {
        const { seconds } = sceneTiming(id);
        return <Composition key={id} id={`Generations-${id}`} component={digitalScenes[id].component}
          defaultProps={{ seconds }} {...videoConfig("landscape", seconds, generationsFps)} />;
      })}
      <Composition id="Generations-Content" component={GenerationsEpisode}
        defaultProps={{}} {...videoConfig("landscape", episodeSeconds, generationsFps)} />
      <Composition id="Generations-Episode" component={GenerationsProduction} defaultProps={{}}
        {...videoConfig("landscape", episodeSeconds, generationsFps)} durationInFrames={productionDuration} />
    </Folder>
  );
}
