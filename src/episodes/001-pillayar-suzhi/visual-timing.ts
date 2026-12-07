import approved from "../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json" with { type: "json" };
import { brandingMedia, sceneTimings } from "./timing.ts";
import { closingHoldSeconds, outroDissolveSeconds } from "../../utils/production-branding.ts";
import { secondsToFrames } from "../../utils/video.ts";

export const approvedNarration = approved;
export const narrationAsset = approved.source.replace(/^public\//, "");

// Absolute source seconds. Internal splits and accents are editorial estimates from KWK-05B.
// The approved export supplies all outer speech intervals. See KWK-05C.2.md for listening notes.
export const expandedBeats = {
  S01: [["Welcome"], ["Introductory video", 10], ["Viewer thanks", 16.74], ["Choosing the first topic", 23.9]],
  S05: [["Character question"], ["Face and Om", 71.72], ["Ear-to-ear trace", 79.68], ["Trunk curl", 85], ["Resemblance", 91]],
  S06: [["Named sounds"], ["Spoken letters", 101], ["Combined sound", 106], ["Middle position", 110.14], ["Ukāram interpretation", 114.52]],
  S08: [["Loop closes"], ["Meaning of the circle", 130.82]],
  S09: [["Origin and join"], ["Expansion and curve", 142.4]],
  S10: [["Continuity"], ["Straight line and bars", 157.58], ["Beginning", 160.91], ["Expansion", 164.99],
    ["Continuation and synthesis", 167.67], ["Final question", 178.51]],
  S12: [["Reflection"], ["Like", 194.85], ["Subscribe", 196.85], ["Next topic", 202.01], ["Farewell", 208.46]],
} as const satisfies Record<string, readonly (readonly [string, number?])[]>;

export type ExpandedSceneId = keyof typeof expandedBeats;
export const expandedSceneIds = Object.keys(expandedBeats) as ExpandedSceneId[];

export const visualCues = {
  S01: { channel: 1.6, like: 18.35, subscribe: 19.54, page: 28.34 },
  S02: { paper: 31.68, title: 32.15, underline: 33.26, loop: 33.75, curve: 35.10, extension: 36.42,
    upperBar: 37.16, lowerBar: 37.74, complete: 38.29 },
  S03: { underline: 45.3, meaning: 46.88 },
  S04: { invocation: 56.68, details: 58.34, caption: 61.7 },
  S05: { character: 68.2, faceLabel: 73.08, om: 74.73, leftEar: 80.15, rightEar: 82.45, trunk: 85.38, curl: 88.8 },
  S06: { diagram: 95.08, names: [96.54, 97.86, 99.33], sounds: [101.64, 102.6, 103.5],
    combine: 108.14, middle: 113.5, mark: 115.75 },
  S08: { loop: 127.1, closed: 130.72 },
  S09: { join: 138.6, curve: 141.6, named: 148.15, complete: 148.85 },
  S10: { extension: 154.2, named: 159.35, upperBar: 160.38, lowerBar: 160.96, barsDone: 161.53,
    beginning: 161.82, expansion: 165.32, continuation: 169.5, synthesis: 172.65, ruling: 173.45 },
  S11: { roots: 181.8, stem: 185.65, leaves: 189.1 },
  S12: { like: 195.1, subscribe: 200.49, next: 203.63, goodbye: 209.4 },
} as const;

export function reviewTimeline(fps: number, includeIntro = false, includeOutro = false) {
  const speech = approved.scenes.map(({ startTick, endTick, id }) => ({
    id, start: Math.floor(startTick * fps / approved.ticksPerSecond),
    end: Math.ceil(endTick * fps / approved.ticksPerSecond),
  }));
  const audioStart = includeIntro ? secondsToFrames(brandingMedia.intro.seconds, fps) : 0;
  const outroFrames = includeOutro ? secondsToFrames(brandingMedia.outro.seconds, fps) : 0;
  const audioFrames = Math.ceil(approved.decodedDurationSeconds * fps);
  const outroStart = audioFrames + secondsToFrames(closingHoldSeconds, fps);
  const pictureEnd = outroStart + secondsToFrames(outroDissolveSeconds, fps);
  const scenes = speech.map((cue, index) => {
    const audioFrom = speech[index - 1]?.end ?? 0;
    const nextSpeech = speech[index + 1]?.start ?? pictureEnd;
    const durationInFrames = nextSpeech - audioFrom;
    return {
      id: cue.id, audioFrom, from: audioStart + audioFrom, durationInFrames,
      overlap: index === 0 ? 0 : cue.start - audioFrom,
      speechStart: cue.start, speechEnd: cue.end,
      transition: sceneTimings[index].transition!.effect,
    };
  });
  return {
    scenes, audioStart, audioFrames, outroFrames, outroFrom: audioStart + outroStart,
    outroOverlap: pictureEnd - outroStart,
    durationInFrames: audioStart + (includeOutro ? outroStart + outroFrames : pictureEnd),
  };
}

export type ReviewScene = ReturnType<typeof reviewTimeline>["scenes"][number];

export function beatsForScene(id: ExpandedSceneId, clip: ReviewScene, fps: number) {
  const beats: readonly (readonly [string, number?])[] = expandedBeats[id];
  const starts = beats.map(([, at]) => at === undefined ? clip.speechStart : secondsToFrames(at, fps));
  return beats.map(([name], index) => ({
    id: `${id}${String.fromCharCode(65 + index)}`, name,
    sourceAt: starts[index] / fps,
    from: starts[index] - clip.audioFrom,
    durationInFrames: (starts[index + 1] ?? clip.audioFrom + clip.durationInFrames) - starts[index],
  }));
}

export function sceneAudio(clip: ReviewScene, audioFrames: number) {
  return { trimBefore: clip.audioFrom, durationInFrames: Math.min(clip.durationInFrames, audioFrames - clip.audioFrom) };
}
