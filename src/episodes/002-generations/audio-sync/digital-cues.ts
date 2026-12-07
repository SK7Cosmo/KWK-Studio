import mapping from "./cue-artwork-map.json" with { type: "json" };
import sheet from "./visual-cues.json" with { type: "json" };
import boundaries from "./cue-scenes.json" with { type: "json" };
import type { DigitalSceneId } from "../timing.ts";

const artworkByCue = new Map(mapping.cues.map((cue) => [cue.cueId, cue.artworkIds]));

export function digitalCueWindows(sceneId: DigitalSceneId, fps: number) {
  const scene = boundaries.scenes.find((cue) => cue.sceneId === sceneId);
  if (!scene) throw new Error(`Missing Generations scene cue: ${sceneId}`);
  const localFrame = (frame: number) => Math.round((frame - scene.startFrame) * fps / sheet.fps);

  return sheet.cues.filter((cue) => cue.sceneId === sceneId && cue.layer === "primary").map((cue) => ({
    id: cue.cueId,
    number: Number(cue.cueId.split("-V")[1]),
    name: cue.conceptEn,
    from: localFrame(cue.startFrame),
    end: localFrame(cue.endFrameExclusive),
    plate: artworkByCue.get(cue.cueId)?.[0],
  }));
}
