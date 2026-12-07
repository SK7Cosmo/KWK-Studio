import cueScenes from "./audio-sync/cue-scenes.json" with { type: "json" };
import cueSubscenes from "./audio-sync/cue-subscenes.json" with { type: "json" };

export const episodeTitle = "Generations";
export const compositionPrefix = "Generations";

export const generationsFps = cueScenes.fps;
export const digitalSceneIds = ["S05", "S06", "S07", "S08", "S09", "S10"] as const;
export type DigitalSceneId = (typeof digitalSceneIds)[number];
type SceneId = "S01" | "S02" | "S03" | "S04" | DigitalSceneId;

export function sceneTiming(id: SceneId) {
  const cue = cueScenes.scenes.find(({ sceneId }) => sceneId === id);
  if (!cue) throw new Error(`Missing Generations scene cue: ${id}`);
  return {
    // Preserve the approved opening's original Studio input.
    seconds: id === "S01" ? cue.durMs / 1000 : cue.durFrames / generationsFps,
    startFrame: cue.startFrame,
    endFrame: cue.endFrameExclusive,
    durationFrames: cue.durFrames,
  };
}

export function localSubsceneCue(cueId: string) {
  const cue = cueSubscenes.subScenes.find((entry) => entry.cueId === cueId);
  const scene = cueScenes.scenes.find(({ sceneId }) => sceneId === cue?.sceneId);
  if (!cue || !scene) throw new Error(`Missing Generations subscene cue: ${cueId}`);
  return {
    start: cue.startFrame - scene.startFrame,
    end: cue.endFrameExclusive - scene.startFrame,
  };
}

export const narrationDurationMs = cueScenes.decodedFileDurationMs;
export const closingHold = {
  startFrame: sceneTiming("S10").endFrame,
  endFrame: Math.ceil(narrationDurationMs * generationsFps / 1000),
};
export const generationsDurationFrames = closingHold.endFrame;
// Delivery keeps the final spoken farewell and a short breath before the branding hold.
export const generationsDeliveryFrames = 12230;
