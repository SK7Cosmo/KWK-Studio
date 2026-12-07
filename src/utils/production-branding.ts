import { secondsToFrames } from "./video.ts";

export const officialClips = {
  intro: { file: "intro.mp4", seconds: 5 },
  outro: { file: "outro.mp4", seconds: 5 },
} as const;

export const closingHoldSeconds = 0.2;
export const outroDissolveSeconds = 0.5;

export function productionBrandingTimeline(contentFrames: number, fps: number) {
  const introFrames = secondsToFrames(officialClips.intro.seconds, fps);
  const outroFrames = secondsToFrames(officialClips.outro.seconds, fps);
  const holdFrames = secondsToFrames(closingHoldSeconds, fps);
  const dissolveFrames = secondsToFrames(outroDissolveSeconds, fps);
  const contentEnd = introFrames + contentFrames;
  const outroFrom = contentEnd + holdFrames;
  return {
    introFrames, contentEnd, outroFrom, outroFrames, holdFrames, dissolveFrames,
    durationInFrames: outroFrom + outroFrames,
  };
}
