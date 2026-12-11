import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import { BrandedEpisode } from "../../components/BrandedEpisode";
import { FilterCoffeeSet } from "../../illustrations/FilterCoffeeSet";
import { MascotCueLayer } from "../../mascot/MascotCueLayer";
import type { MascotScenePlan } from "../../mascot/mascot-production";
import { tamilFonts } from "../../theme/tamilFonts";
import { videoFormats } from "../../utils/video";
import mascotSheet from "./audio-sync/mascot-cues.json";
import subsceneSheet from "./audio-sync/cue-subscenes.json";
import {
  episode003Fps, episode003Narration, episode003SourceFrames, kwk11bReviewId, kwk11bReviewTiming,
  kwk11b1ReviewId, kwk11b1ReviewTiming, kwk11b2ReviewId, proposedIntroCut,
} from "./review-timing";

const plans = mascotSheet.plans as MascotScenePlan[];
const reveal = subsceneSheet.subScenes.find(({ cueId }) => cueId === "S02-01")!;

function ReviewTabletop() {
  return <AbsoluteFill style={{ overflow: "hidden", background: "#b78e62" }}>
    <AbsoluteFill style={{ bottom: "26%", background: "radial-gradient(ellipse at 62% 40%, #fff1d5, #ebd2aa 59%, #b69068)" }}>
      <svg viewBox="0 0 1920 800" style={{ width: "100%", height: "100%" }} aria-hidden>
        <path d="M0 650H1920 M0 669H1920" stroke="#806349" opacity=".22" />
        <path d="M137 664V178a172 172 0 0 1 344 0v486 M153 664V178a156 156 0 0 1 312 0v486"
          stroke="#627b70" strokeWidth="5" fill="none" opacity=".19" />
      </svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ top: "74%", background: "linear-gradient(177deg, #6d4835, #432a21 70%)",
      borderTop: "2px solid #ce9d60" }} />
    <svg viewBox="0 0 1920 1080" aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <FilterCoffeeSet position={[420, 862]} scale={1.3} steamIntensity={0.25} />
    </svg>
  </AbsoluteFill>;
}

function ReviewBody({ introAtSourceFrame }: { introAtSourceFrame: number }) {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <ReviewTabletop />
    <Audio src={staticFile(episode003Narration)} />
    {frame >= introAtSourceFrame && <MascotCueLayer plans={plans} design="v02" />}
    {frame >= Math.max(introAtSourceFrame, reveal.startFrame) && frame < reveal.endFrameExclusive &&
      <div lang="ta" style={{ position: "absolute", top: "86%", left: "8%", right: "8%",
        color: "#fff3d8", textAlign: "center", fontFamily: tamilFonts.sans, fontSize: 37 }}>
        {reveal.phrase}
      </div>}
  </AbsoluteFill>;
}

function KWK11BReview({ introAtSourceFrame }: { introAtSourceFrame: number }) {
  const { sequences } = kwk11bReviewTiming(introAtSourceFrame);
  return sequences.map(({ from, trimBefore, durationInFrames }) =>
    <Sequence key={from} name="Cinematic review excerpt" from={from} trimBefore={trimBefore} durationInFrames={durationInFrames}>
      <BrandedEpisode contentFrames={episode003SourceFrames} introAtSourceFrame={introAtSourceFrame}
        closingPicture={<ReviewTabletop />}>
        <ReviewBody introAtSourceFrame={introAtSourceFrame} />
      </BrandedEpisode>
    </Sequence>);
}

function FocusedMascotReview() {
  const { trimBefore, durationInFrames } = kwk11b1ReviewTiming();
  return <Sequence name="Reveal and personality" trimBefore={trimBefore} durationInFrames={durationInFrames}>
    <BrandedEpisode contentFrames={episode003SourceFrames} introAtSourceFrame={proposedIntroCut}
      closingPicture={<ReviewTabletop />}>
      <ReviewBody introAtSourceFrame={proposedIntroCut} />
    </BrandedEpisode>
  </Sequence>;
}

export function KWK11BReviewRegistration() {
  return <><Composition id={kwk11bReviewId} component={KWK11BReview}
    {...videoFormats.landscape} fps={episode003Fps} durationInFrames={kwk11bReviewTiming().durationInFrames}
    defaultProps={{ introAtSourceFrame: proposedIntroCut }}
    calculateMetadata={({ props }) => ({ durationInFrames: kwk11bReviewTiming(props.introAtSourceFrame).durationInFrames })} />
    {[kwk11b1ReviewId, kwk11b2ReviewId].map((id) =>
      <Composition key={id} id={id} component={FocusedMascotReview} {...videoFormats.landscape}
        fps={episode003Fps} durationInFrames={kwk11b1ReviewTiming().durationInFrames} />)}</>;
}
