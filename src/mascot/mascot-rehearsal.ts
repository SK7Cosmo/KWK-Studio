import { chooseMascotFallback, validateMascotPlan, type MascotPerformanceCue, type MascotScenePlan } from "./mascot-production.ts";
import { DEFAULT_FPS, secondsToFrames, videoFormats } from "../utils/video.ts";

const syntheticNarration = [
  { id: "S01", startSeconds: 0, endSeconds: 3, line: "What makes filter coffee different?", title: "Filter coffee" },
  { id: "S02", startSeconds: 3, endSeconds: 7, line: "Look at the tumbler and davara.", title: "Tumbler and davara" },
  { id: "S03", startSeconds: 7, endSeconds: 10, line: "The davara catches the coffee.", title: "The davara" },
] as const;

export const MASCOT_REHEARSAL_SECONDS = syntheticNarration.at(-1)!.endSeconds;

export function mascotRehearsal(format: keyof typeof videoFormats, fps = DEFAULT_FPS) {
  const portrait = format === "portrait";
  const artwork = { id: "artwork", ...(portrait
    ? { x: 0.12, y: 0.2, width: 0.76, height: 0.33 }
    : { x: 0.56, y: 0.13, width: 0.34, height: 0.69 }) };
  const caption = { id: "caption", x: 0.08, y: portrait ? 0.86 : 0.885, width: 0.84, height: portrait ? 0.045 : 0.032 };
  const pointAt = portrait ? { x: 0.69, y: 0.42 } : { x: 0.65, y: 0.48 };
  const left = { x: portrait ? 0.43 : 0.29, y: 0.79 };
  const supported = [
    [
      { id: "question-beat", at: 0.1, duration: 1.25, preset: "curiosity", position: left, scale: 0.54, gaze: pointAt },
      { id: "idea-beat", at: 1.48, duration: 1.4, preset: "realization", position: left, scale: 0.58, gaze: pointAt },
    ],
    [
      { id: "point-to-coffee-set", at: 0.35, duration: 3.4, preset: "investigation",
        gestureAt: 0.7, position: left, scale: portrait ? 0.62 : 0.72, orientation: "mirrored", pointAt },
    ],
  ] satisfies MascotPerformanceCue[][];
  const bookRequest = {
    id: "davara-explanation", at: 0.25, duration: 2.45, preset: "explanation", accessory: "book",
    position: { x: portrait ? 0.57 : 0.35, y: 0.79 }, scale: portrait ? 0.48 : 0.5, intensity: 0.64, pointAt,
  } as const;
  const rejected = validateMascotPlan({
    scene: syntheticNarration[2], protectedAreas: [artwork, caption], cues: [bookRequest],
  }, { ...videoFormats[format], fps });
  const fallback = chooseMascotFallback(bookRequest);
  const scenes = syntheticNarration.map((scene, index) => {
    const from = secondsToFrames(scene.startSeconds, fps);
    const durationInFrames = secondsToFrames(scene.endSeconds, fps) - from;
    const plan: MascotScenePlan = { scene, protectedAreas: [artwork, caption], cues: supported[index] ?? [fallback] };
    return { scene, from, durationInFrames, plan };
  });
  return { scenes, artwork, caption, fallback, rejected: rejected.issues };
}
