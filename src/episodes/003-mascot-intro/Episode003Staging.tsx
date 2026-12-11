import { AbsoluteFill, Audio, Composition, Freeze, Sequence, staticFile, useCurrentFrame } from "remotion";
import { BrandedEpisode } from "../../components/BrandedEpisode";
import type { EnvironmentGrade } from "../../illustrations/CinematicEnvironment";
import { MascotCueLayer } from "../../mascot/MascotCueLayer";
import { videoFormats } from "../../utils/video";
import { CoffeeCornerScene, NarrationFirstOpening } from "./CoffeeCorner";
import { ImaginationJourney } from "./ImaginationJourney";
import { NamingInvitation } from "./NamingInvitation";
import { episode003Assembly, episode003Fps, episode003Narration, episode003SourceFrames, proposedIntroCut } from "./review-timing";
import { episode003StagingId, stagingCue, stagingMascotPlans, stagingSubscenes } from "./staging-timing";

const topicStart = stagingCue("S04-01").startFrame;
const topicEnd = stagingCue("S05-01").startFrame;
const invitationStart = stagingCue("S05-02").startFrame;
const farewellStart = stagingCue("S06-01").startFrame;

function StagingPicture({ grade }: { grade: EnvironmentGrade }) {
  const frame = useCurrentFrame();
  if (frame < proposedIntroCut) return <NarrationFirstOpening grade={grade} />;

  const cue = stagingSubscenes.find(({ endFrameExclusive }) => frame < endFrameExclusive) ?? stagingSubscenes.at(-1)!;
  const imaginative = frame >= topicStart && frame < topicEnd;
  const performer = <MascotCueLayer plans={stagingMascotPlans} design="v02" artworkPack="cinematic-v1" cinematicPolish />;
  const notebookPrelude = frame < topicStart + 135 || frame >= topicEnd - 18;
  return <AbsoluteFill>
    {(!imaginative || notebookPrelude) && <CoffeeCornerScene cue={imaginative && frame >= topicEnd - 18 ? "topic-return" : cue.cueId} frame={frame - cue.startFrame}
      performer={imaginative ? null : performer} grade={grade} />}
    {imaginative && <>
      <Sequence from={topicStart} durationInFrames={topicEnd - topicStart} name="Notebook and imagined route">
        <ImaginationJourney />
      </Sequence>
      {performer}
    </>}
    <Sequence from={invitationStart} durationInFrames={farewellStart - invitationStart} name="Naming invitation">
      <NamingInvitation />
    </Sequence>
  </AbsoluteFill>;
}

function Episode003Staging({ grade }: { grade: EnvironmentGrade }) {
  const finalSourceFrame = episode003SourceFrames - 1;
  return <BrandedEpisode contentFrames={episode003SourceFrames} introAtSourceFrame={proposedIntroCut} closingPicture={
    <Sequence trimBefore={finalSourceFrame} layout="none">
      <Freeze frame={finalSourceFrame}><StagingPicture grade={grade} /></Freeze>
    </Sequence>
  }>
    <StagingPicture grade={grade} />
    <Audio src={staticFile(episode003Narration)} />
  </BrandedEpisode>;
}

export function Episode003StagingRegistration() {
  return <Composition id={episode003StagingId} component={Episode003Staging} defaultProps={{ grade: "cool" }}
    {...videoFormats.landscape} fps={episode003Fps} durationInFrames={episode003Assembly().durationInFrames} />;
}
