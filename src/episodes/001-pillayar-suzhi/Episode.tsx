import {
  AbsoluteFill, Composition, Freeze, Html5Audio, Sequence, getStaticFiles, staticFile,
  useCurrentFrame, useVideoConfig, type CalculateMetadataFunction,
} from "remotion";
import { Branding, type BrandingAssets } from "../../components/Branding";
import { Transition } from "../../engines/Transition";
import { progressAtFrame } from "../../utils/timing";
import { DEFAULT_FPS, secondsToFrames, videoConfig } from "../../utils/video";
import { scenes } from "./previews";
import { brandingMedia, episodeTimeline } from "./timing";

type EpisodeProps = {
  includeIntro: boolean;
  includeOutro: boolean;
  narrationFile: string;
  narrationStartSeconds: number;
};

const defaultProps: EpisodeProps = {
  includeIntro: true, includeOutro: true, narrationFile: "", narrationStartSeconds: 0,
};
const episodePublicPath = "episodes/001-pillayar-suzhi";

function availableBranding(): BrandingAssets {
  const names = new Set(getStaticFiles().map(({ name }) => name));
  const asset = (file: string) => names.has(`branding/${file}`) ? file : undefined;
  return {
    intro: asset(brandingMedia.intro.file),
    outro: asset(brandingMedia.outro.file),
    logo: asset(brandingMedia.logo),
    circularLogo: asset(brandingMedia.circularLogo),
    watermark: asset(brandingMedia.watermark),
  };
}

function getCut(fps: number, props: EpisodeProps) {
  const assets = availableBranding();
  const hasIntro = props.includeIntro && Boolean(assets.intro);
  const hasOutro = props.includeOutro && Boolean(assets.outro);
  return { assets, hasIntro, hasOutro, ...episodeTimeline(fps, hasIntro, hasOutro) };
}

const episodeMetadata: CalculateMetadataFunction<EpisodeProps> = ({ props }) => ({
  durationInFrames: getCut(DEFAULT_FPS, props).durationInFrames,
});

function DelayedScene({ offset, children }: { offset: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  return <Freeze frame={Math.max(0, frame - offset)} active={offset > 0}>{children}</Freeze>;
}

export function PillayarSuzhiEpisode(props: EpisodeProps & { preview?: boolean }) {
  const { fps } = useVideoConfig();
  const { assets, entries, hasIntro, hasOutro } = getCut(fps, props);
  const narrationPath = `${episodePublicPath}/${props.narrationFile}`;
  const hasNarration = !props.preview && props.narrationFile &&
    getStaticFiles().some(({ name }) => name === narrationPath);
  const scenesStart = entries.find(({ id }) => id === "S01")!.startFrame;
  const scenesEnd = entries.find(({ id }) => id === "outro")?.startFrame ?? entries.at(-1)!.startFrame +
    entries.at(-1)!.durationInFrames;
  const narrationStart = scenesStart + secondsToFrames(props.narrationStartSeconds, fps);

  return <AbsoluteFill style={{ background: "#140e10" }}>
    {entries.map((clip, index) => {
      const isBranding = clip.id === "intro" || clip.id === "outro";
      const Scene = scenes.find(({ id }) => id === clip.id)?.component;
      if (!isBranding && !Scene) throw new Error(`Missing component for ${clip.id}`);
      const logo = clip.id === "S01" && !hasIntro && assets.logo ? "logo"
        : clip.id === "S12" && !hasOutro && assets.circularLogo ? "circularLogo" : "watermark";
      const fadeIn = clip.overlap;
      const fadeOut = entries[index + 1]?.overlap ?? 0;
      const art = isBranding
        ? <AbsoluteFill style={{ background: "#140e10" }}>
          <Branding assets={assets} part={clip.id as "intro" | "outro"} muted={props.preview}
            volume={(frame) => Math.min(
              fadeIn ? progressAtFrame(frame, { duration: fadeIn }) : 1,
              fadeOut ? 1 - progressAtFrame(frame, { delay: clip.durationInFrames - fadeOut, duration: fadeOut }) : 1,
            )} />
        </AbsoluteFill>
        : <AbsoluteFill>
          {Scene && <DelayedScene offset={clip.cueOffset}><Scene seconds={clip.seconds} /></DelayedScene>}
          <Branding assets={assets} part={logo} style={{
            position: "absolute", top: "5.5%", right: "5.5%",
            width: logo === "watermark" ? "5%" : "9%", opacity: logo === "watermark" ? .55 : .92,
          }} />
        </AbsoluteFill>;
      return <Sequence key={clip.id} name={clip.id} from={clip.startFrame} durationInFrames={clip.durationInFrames}>
        {clip.overlap > 0 && clip.transition
          ? <Transition from={null} to={art} duration={(clip.overlap - 1) / fps} effect={clip.transition.effect}
            inkRoughness={8} />
          : art}
      </Sequence>;
    })}
    {hasNarration && narrationStart >= 0 && narrationStart < scenesEnd &&
      <Sequence name="Narration" from={narrationStart} durationInFrames={scenesEnd - narrationStart}>
        <Html5Audio src={staticFile(narrationPath)} />
      </Sequence>}
  </AbsoluteFill>;
}

const previewTransitions = ["S01", "S02", "S04", "S05", "S09", "S10", "outro"];

function transitionExcerpts(fps: number, props: EpisodeProps) {
  const { entries } = getCut(fps, props);
  return entries.filter((clip) => previewTransitions.includes(clip.id) && clip.overlap > 0).map((clip) => {
    const lead = Math.min(clip.startFrame, secondsToFrames(.65, fps));
    const tail = Math.min(clip.durationInFrames - clip.overlap, secondsToFrames(1.4, fps));
    return { id: clip.id, from: clip.startFrame - lead, length: lead + clip.overlap + tail };
  });
}

const previewMetadata: CalculateMetadataFunction<EpisodeProps> = ({ props }) => ({
  durationInFrames: transitionExcerpts(DEFAULT_FPS, props).reduce((sum, clip) => sum + clip.length, 0) || 1,
});

function TransitionPreview(props: EpisodeProps) {
  const { fps } = useVideoConfig();
  let cursor = 0;
  return <AbsoluteFill style={{ background: "#140e10" }}>
    {transitionExcerpts(fps, props).map((clip) => {
      const start = cursor;
      cursor += clip.length;
      return <Sequence key={clip.id} name={`Into ${clip.id}`} from={start} trimBefore={clip.from}
        durationInFrames={clip.length}>
        <PillayarSuzhiEpisode {...props} preview />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

export function PillayarSuzhiCuts() {
  return <>
    <Composition id="PillayarSuzhiEpisode" component={PillayarSuzhiEpisode} defaultProps={defaultProps}
      calculateMetadata={episodeMetadata} {...videoConfig("landscape", episodeTimeline(DEFAULT_FPS, true, true).durationInFrames / DEFAULT_FPS)} />
    <Composition id="PillayarSuzhiTransitionPreview" component={TransitionPreview} defaultProps={defaultProps}
      calculateMetadata={previewMetadata} {...videoConfig("landscape", 1)} />
  </>;
}
