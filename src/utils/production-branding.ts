import { assembleBrandedEpisode } from "./episode-assembly.ts";
import { secondsToFrames } from "./video.ts";

export const officialClips = {
  intro: { file: "intro.mp4", seconds: 5 },
  outro: { file: "outro.mp4", seconds: 5 },
} as const;

export const closingHoldSeconds = 0.2;
export const outroDissolveSeconds = 0.5;

export function productionBrandingAssembly(contentFrames: number, fps: number, introAtSourceFrame?: number) {
  return assembleBrandedEpisode({
    fps,
    contentFrames,
    introAtSourceFrame,
    introFrames: secondsToFrames(officialClips.intro.seconds, fps),
    holdFrames: secondsToFrames(closingHoldSeconds, fps),
    outroFrames: secondsToFrames(officialClips.outro.seconds, fps),
    dissolveFrames: secondsToFrames(outroDissolveSeconds, fps),
  });
}

export function productionBrandingTimeline(contentFrames: number, fps: number, introAtSourceFrame?: number) {
  const assembly = productionBrandingAssembly(contentFrames, fps, introAtSourceFrame);
  return {
    introFrames: assembly.introFrames,
    contentEnd: assembly.contentEndFrame,
    outroFrom: assembly.outroStartFrame,
    outroFrames: assembly.outroFrames,
    holdFrames: assembly.holdFrames,
    dissolveFrames: assembly.dissolveFrames,
    durationInFrames: assembly.durationInFrames,
  };
}
