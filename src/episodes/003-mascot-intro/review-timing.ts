import sceneSheet from "./audio-sync/cue-scenes.json" with { type: "json" };
import subsceneSheet from "./audio-sync/cue-subscenes.json" with { type: "json" };
import { bodyFrameToDeliveryFrame } from "../../utils/episode-assembly.ts";
import { productionBrandingAssembly } from "../../utils/production-branding.ts";
import { secondsToFrames } from "../../utils/video.ts";

export const kwk11bReviewId = "KWK-11B-CinematicReview";
export const kwk11b1ReviewId = "KWK-11B1-CinematicReview";
export const kwk11b2ReviewId = "KWK-11B2-CinematicReview";
export const episode003Fps = sceneSheet.fps;
export const episode003SourceFrames = secondsToFrames(sceneSheet.decodedFileDurationMs / 1000, episode003Fps);
export const proposedIntroCut = sceneSheet.composition.introCutSourceFrame;
export const episode003Narration = "episodes/003-mascot-intro/Mascot Intro Audio.mp3";

export function episode003Assembly(introAtSourceFrame = proposedIntroCut) {
  return productionBrandingAssembly(episode003SourceFrames, episode003Fps, introAtSourceFrame);
}

export function kwk11b1ReviewTiming() {
  const assembly = episode003Assembly();
  const sourceStart = sceneSheet.scenes.find(({ sceneId }) => sceneId === "S02")!.startFrame;
  const sourceEnd = sceneSheet.scenes.find(({ sceneId }) => sceneId === "S03")!.endFrameExclusive;
  return { sourceStart, trimBefore: bodyFrameToDeliveryFrame(sourceStart, assembly), durationInFrames: sourceEnd - sourceStart };
}

export function kwk11bReviewTiming(introAtSourceFrame = proposedIntroCut) {
  const assembly = episode003Assembly(introAtSourceFrame);
  const frames = (seconds: number) => secondsToFrames(seconds, episode003Fps);
  const onDelivery = (sourceFrame: number) => bodyFrameToDeliveryFrame(sourceFrame, assembly);
  const greeting = subsceneSheet.subScenes.find(({ cueId }) => cueId === "S02-02")!.startFrame;
  const personalityEnd = sceneSheet.scenes.find(({ sceneId }) => sceneId === "S03")!.endFrameExclusive;
  const walkSettle = frames(38.7);
  const first = Math.max(0, Math.min(frames(24.8), introAtSourceFrame - frames(4)));
  const ranges = [
    { id: "A", start: first, end: onDelivery(greeting) },
    { id: "B", start: onDelivery(greeting), end: onDelivery(walkSettle) },
    { id: "C", start: onDelivery(walkSettle), end: onDelivery(personalityEnd) },
    { id: "D · Naming", start: onDelivery(frames(86.4)), end: onDelivery(frames(98.6)) },
    { id: "D · Closing", start: onDelivery(frames(111.2)), end: assembly.durationInFrames },
  ];
  const excerpts = [
    { start: ranges[0].start, end: ranges[2].end },
    ...ranges.slice(3),
  ];
  let durationInFrames = 0;
  const sequences = excerpts.map(({ start, end }) => {
    const from = durationInFrames;
    durationInFrames += end - start;
    return { from, trimBefore: start, durationInFrames: end - start };
  });
  return { assembly, ranges, sequences, durationInFrames };
}
