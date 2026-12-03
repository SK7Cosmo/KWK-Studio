import {
  AbsoluteFill, Composition, Freeze, Sequence, useCurrentFrame, useVideoConfig, type CalculateMetadataFunction,
} from "remotion";
import { Branding } from "../../components/Branding";
import { Transition } from "../../engines/Transition";
import { DEFAULT_FPS, secondsToFrames, videoConfig } from "../../utils/video";
import { NarratedCut, availableBranding, narratedCutMetadata, type NarratedCutProps } from "./NarratedCut";
import { scenes } from "./previews";
import { episodeTimeline } from "./timing";
import { reviewTimeline } from "./visual-timing";

const productionDefaults: NarratedCutProps = { includeIntro: true, includeOutro: true, includeMarks: true };

export function PillayarSuzhiEpisode(props: NarratedCutProps) {
  return <NarratedCut {...props} narration />;
}

type TransitionPreviewProps = Pick<NarratedCutProps, "includeIntro" | "includeOutro">;
const transitionDefaults: TransitionPreviewProps = { includeIntro: true, includeOutro: true };

// Keep the KWK-04 transition reel on its original silent visual review cut.
function getLegacyCut(fps: number, props: TransitionPreviewProps) {
  const assets = availableBranding();
  const hasIntro = props.includeIntro && Boolean(assets.intro);
  const hasOutro = props.includeOutro && Boolean(assets.outro);
  return { assets, hasIntro, hasOutro, ...episodeTimeline(fps, hasIntro, hasOutro) };
}

function DelayedScene({ offset, children }: { offset: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  return <Freeze frame={Math.max(0, frame - offset)} active={offset > 0}>{children}</Freeze>;
}

function LegacyCut(props: TransitionPreviewProps) {
  const { fps } = useVideoConfig();
  const { assets, entries, hasIntro, hasOutro } = getLegacyCut(fps, props);

  return <AbsoluteFill style={{ background: "#140e10" }}>
    {entries.map((clip) => {
      const isBranding = clip.id === "intro" || clip.id === "outro";
      const Scene = scenes.find(({ id }) => id === clip.id)?.component;
      if (!isBranding && !Scene) throw new Error(`Missing component for ${clip.id}`);
      const logo = clip.id === "S01" && !hasIntro && assets.logo ? "logo"
        : clip.id === "S12" && !hasOutro && assets.circularLogo ? "circularLogo" : "watermark";
      const art = isBranding
        ? <AbsoluteFill style={{ background: "#140e10" }}>
          <Branding assets={assets} part={clip.id as "intro" | "outro"} muted />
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
  </AbsoluteFill>;
}

const previewTransitions = ["S01", "S02", "S04", "S05", "S09", "S10", "outro"];

function transitionExcerpts(fps: number, props: TransitionPreviewProps) {
  const { entries } = getLegacyCut(fps, props);
  return entries.filter((clip) => previewTransitions.includes(clip.id) && clip.overlap > 0).map((clip) => {
    const lead = Math.min(clip.startFrame, secondsToFrames(.65, fps));
    const tail = Math.min(clip.durationInFrames - clip.overlap, secondsToFrames(1.4, fps));
    return { id: clip.id, from: clip.startFrame - lead, length: lead + clip.overlap + tail };
  });
}

const previewMetadata: CalculateMetadataFunction<TransitionPreviewProps> = ({ props }) => ({
  durationInFrames: transitionExcerpts(DEFAULT_FPS, props).reduce((sum, clip) => sum + clip.length, 0) || 1,
});

function TransitionPreview(props: TransitionPreviewProps) {
  const { fps } = useVideoConfig();
  let cursor = 0;
  return <AbsoluteFill style={{ background: "#140e10" }}>
    {transitionExcerpts(fps, props).map((clip) => {
      const start = cursor;
      cursor += clip.length;
      return <Sequence key={clip.id} name={`Into ${clip.id}`} from={start} trimBefore={clip.from}
        durationInFrames={clip.length}>
        <LegacyCut {...props} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

export function PillayarSuzhiCuts() {
  return <>
    <Composition id="PillayarSuzhiEpisode" component={PillayarSuzhiEpisode} defaultProps={productionDefaults}
      calculateMetadata={narratedCutMetadata}
      {...videoConfig("landscape", reviewTimeline(DEFAULT_FPS, true, true).durationInFrames / DEFAULT_FPS)} />
    <Composition id="PillayarSuzhiTransitionPreview" component={TransitionPreview} defaultProps={transitionDefaults}
      calculateMetadata={previewMetadata} {...videoConfig("landscape", 1)} />
  </>;
}
