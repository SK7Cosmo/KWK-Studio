import type { MascotCameraCue } from "./mascot-camera.ts";
import { DISCOVERY_LIGHT_PEAK } from "./mascot-cinematic.ts";
import type { MascotPerformanceCue, MascotScenePlan } from "./mascot-production.ts";

export const PERFORMANCE_REVIEW_SECONDS = 65;
const groundY = .82;
const scale = .91;
const atGround = (x: number) => ({ x, y: groundY });
const clue = { x: .626, y: .35 };
const content = { x: .698, y: .455 };

const reviewCues: MascotPerformanceCue[] = [
  { id: "enter-the-room", at: 0, duration: 5, preset: "observation", position: atGround(.287),
    move: { position: atGround(.365), scale, duration: 3.35, steps: 2 }, enter: { duration: .42 },
    acting: { emotion: "warm", onset: 1.1, intensity: .68, audience: true } },
  { id: "greet-the-viewer", at: 5, duration: 7, preset: "greeting", position: atGround(.365),
    gesture: "vanakkam", gestureAt: .82, gestureDuration: 4.65,
    acting: { onset: .6, intensity: .93, audience: true } },
  { id: "notice-the-glint", at: 12, duration: 6, preset: "curiosity", position: atGround(.365),
    gesture: "lean-in", gestureAt: .58, gestureDuration: 3.4, gaze: clue, accessory: null,
    acting: { onset: .92, intensity: .81 } },
  { id: "step-toward-the-glint", at: 18, duration: 6, preset: "curiosity", position: atGround(.365),
    move: { position: atGround(.465), scale, duration: 3.7, steps: 3 }, gaze: clue, accessory: null,
    acting: { onset: .7, intensity: .64 } },
  { id: "consider-the-clue", at: 24, duration: 6, preset: "thinking", position: atGround(.465),
    gesture: "ponder", gestureAt: 1, gestureDuration: 3.95, accessory: null, gaze: clue,
    acting: { onset: .95, intensity: .83 } },
  { id: "inspect-the-glint", at: 30, duration: 4.95, preset: "investigation", position: atGround(.465),
    inspect: "R", acting: { emotion: "curious", onset: .8, intensity: .66, audience: true } },
  { id: "look-past-the-lens", at: 34.95, duration: 1.05, preset: "observation", position: atGround(.465), gaze: clue,
    acting: { emotion: "thinking", onset: .6, intensity: .53 } },
  { id: "the-filament-lights", at: 36, duration: 6.5, preset: "observation", position: atGround(.465),
    accessory: "bulb", gaze: clue, gesture: "recoil", gestureAt: 1.48, gestureDuration: 1.52,
    acting: { emotion: "surprised", onset: DISCOVERY_LIGHT_PEAK, hold: .84, release: 2.15, intensity: .85 } },
  { id: "share-the-delight", at: 42.5, duration: 4.5, preset: "observation", position: atGround(.465),
    gesture: "chuckle", gestureAt: .56, gestureDuration: 2.4,
    acting: { emotion: "amusement", onset: .45, intensity: .92, release: 1.35, audience: true } },
  { id: "make-room-for-the-diagram", at: 47, duration: 4, preset: "observation", position: atGround(.465),
    move: { position: atGround(.365), scale, duration: 3.7, steps: 3 },
    acting: { emotion: "warm", onset: .8, intensity: .64 } },
  { id: "consider-the-diagram", at: 0, duration: 9, preset: "observation", position: atGround(.365), mode: "supporting",
    gesture: "nod", gestureAt: 4.3, gestureDuration: 1.45,
    intensity: .28, gaze: content, acting: { emotion: "curious", onset: 1.15, intensity: .41 } },
  { id: "return-to-the-viewer", at: 0, duration: 5, preset: "observation", position: atGround(.365),
    gesture: "nod", gestureAt: 1.05, gestureDuration: 1.7,
    intensity: .52, acting: { emotion: "warm", onset: .89, intensity: .8, audience: true } },
].map((cue, index) => ({ scale, mode: "rich", ...cue, ...(index > 0 && { continuation: true }) }) as MascotPerformanceCue);

export const diagramArea = { id: "diagram", x: .59, y: .24, width: .337, height: .435 };
export const captionArea = { id: "diagram-caption", x: .59, y: .71, width: .337, height: .11 };
export const performanceReviewPlans: MascotScenePlan[] = [
  { scene: { id: "the-glint", startSeconds: 0, endSeconds: 51 }, cues: reviewCues.slice(0, -2) },
  { scene: { id: "the-diagram", startSeconds: 51, endSeconds: 60 }, cues: reviewCues.slice(-2, -1),
    protectedAreas: [diagramArea, captionArea] },
  { scene: { id: "the-farewell", startSeconds: 60, endSeconds: PERFORMANCE_REVIEW_SECONDS }, cues: reviewCues.slice(-1) },
];

export const performanceReviewCamera: MascotCameraCue[] = [
  { at: 1.25, duration: 3.5, zoom: 1.07, focus: { x: .471, y: .493 } },
  { at: 12.4, duration: 4.1, zoom: 1.012, focus: { x: .494, y: .502 } },
  { at: 18.6, duration: 3.35, zoom: 1.045, focus: { x: .506, y: .485 } },
  { at: 25.4, duration: 3.95, zoom: 1.055, focus: { x: .49, y: .526 } },
  { at: 42.65, duration: 2.95, zoom: 1.057, focus: { x: .495, y: .49 } },
  { at: 46.35, duration: 4.55, zoom: 1, focus: { x: .5, y: .5 } },
  { at: 60.3, duration: 3.85, zoom: 1.065, focus: { x: .465, y: .493 } },
];
