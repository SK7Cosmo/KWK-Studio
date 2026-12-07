import type { TransitionProps } from "../../engines/Transition";
import { officialClips } from "../../utils/production-branding.ts";
import { secondsToFrames } from "../../utils/video.ts";

type SceneId = `S${string}`;
type Transition = { seconds: number; effect: TransitionProps["effect"] };
type Clip = { id: string; seconds: number; transition?: Transition };
type SceneTiming = Clip & { id: SceneId; narration: string; cueOffsetSeconds?: number };

// Transitions belong to the incoming clip and overlap the preceding clip.
export const sceneTimings: readonly SceneTiming[] = [
  { id: "S01", seconds: 23, narration: "Welcome and thanks for supporting the introductory video",
    transition: { seconds: .6, effect: "crossfade" } },
  { id: "S02", seconds: 8, narration: "The elders' advice to begin with Pillayar Suzhi",
    transition: { seconds: .65, effect: "paper" } },
  { id: "S03", seconds: 10, narration: "Why draw it, and what does it mean?",
    transition: { seconds: .4, effect: "crossfade" } },
  { id: "S04", seconds: 13, narration: "Begin by seeking Vinayagar's blessings",
    transition: { seconds: .55, effect: "ink" } },
  { id: "S05", seconds: 11, narration: "The speaker sees a resemblance between Ganesha and Om",
    transition: { seconds: .6, effect: "crossfade" } },
  { id: "S06", seconds: 14, narration: "The three sounds and the emphasis on the middle sound",
    transition: { seconds: .45, effect: "crossfade" } },
  { id: "S07", seconds: 5, narration: "Introduce a second interpretation",
    transition: { seconds: .5, effect: "paper" } },
  { id: "S08", seconds: 10, narration: "The circle represents the divine without beginning or end",
    transition: { seconds: .5, effect: "crossfade" } },
  { id: "S09", seconds: 9, narration: "The curve represents expansion through divine grace",
    transition: { seconds: .35, effect: "crossfade" } },
  { id: "S10", seconds: 20, narration: "The straight line represents continuity, followed by the recap",
    transition: { seconds: .35, effect: "crossfade" } },
  { id: "S11", seconds: 12, narration: "The practical takeaway is to keep making an effort",
    transition: { seconds: .6, effect: "crossfade" } },
  { id: "S12", seconds: 19, narration: "Like, subscribe and sign off",
    transition: { seconds: .6, effect: "crossfade" } },
];

export const brandingMedia = {
  intro: { id: "intro", ...officialClips.intro },
  outro: { id: "outro", ...officialClips.outro, transition: { seconds: .7, effect: "crossfade" } },
  logo: "logo.png",
  circularLogo: "logo-circular.png",
  watermark: "watermark.png",
} as const;

export function episodeTimeline(fps: number, includeIntro: boolean, includeOutro: boolean) {
  const clips: readonly (Clip & Partial<Pick<SceneTiming, "narration" | "cueOffsetSeconds">>)[] = [
    ...(includeIntro ? [brandingMedia.intro] : []),
    ...sceneTimings,
    ...(includeOutro ? [brandingMedia.outro] : []),
  ];
  let endFrame = 0;
  let previousDuration = 0;
  let previousOverlap = 0;
  const entries = clips.map((clip) => {
    const durationInFrames = secondsToFrames(clip.seconds, fps);
    const overlap = endFrame && clip.transition ? secondsToFrames(clip.transition.seconds, fps) : 0;
    const cueOffset = secondsToFrames(clip.cueOffsetSeconds ?? 0, fps);
    if (!Number.isInteger(durationInFrames) || durationInFrames < 1 ||
      !Number.isInteger(overlap) || overlap < 0 || overlap >= durationInFrames ||
      (overlap > 0 && overlap + previousOverlap >= previousDuration) ||
      !Number.isInteger(cueOffset) || cueOffset < 0 || cueOffset >= durationInFrames) {
      throw new Error(`Invalid duration, transition overlap or cue offset for ${clip.id}`);
    }
    const startFrame = endFrame - overlap;
    endFrame = startFrame + durationInFrames;
    previousDuration = durationInFrames;
    previousOverlap = overlap;
    return { ...clip, startFrame, durationInFrames, overlap, cueOffset };
  });
  return { entries, durationInFrames: endFrame };
}
