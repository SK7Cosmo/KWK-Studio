import sheet from "./visual-cues.json" with { type: "json" };
import scenes from "./cue-scenes.json" with { type: "json" };

export type AnalogSceneId = "S02" | "S03" | "S04";

export function analogCueStarts(sceneId: AnalogSceneId, fps: number) {
  const scene = scenes.scenes.find((entry) => entry.sceneId === sceneId);
  if (!scene) throw new Error(`Missing Generations scene cue: ${sceneId}`);
  return (cueNumber: number) => {
    const cueId = `${sceneId}-V${String(cueNumber).padStart(2, "0")}`;
    const cue = sheet.cues.find((entry) => entry.cueId === cueId);
    if (!cue) throw new Error(`Missing Generations visual cue: ${cueId}`);
    return Math.round((cue.startFrame - scene.startFrame) * fps / sheet.fps);
  };
}
