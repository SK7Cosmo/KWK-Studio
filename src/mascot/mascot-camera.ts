import { lerp, smoothstep, type Vec2 } from "./mascot-animation.ts";

export type MascotCameraPose = { zoom: number; focus: Vec2 };
export type MascotCameraCue = MascotCameraPose & { at: number; duration: number };

/** Moves the world as a unit. Keep captions and overlay artwork outside that transform. */
export function sampleMascotCamera(cues: readonly MascotCameraCue[], seconds: number): MascotCameraPose {
  const evaluate = (from: MascotCameraPose, next: MascotCameraCue, time: number) => {
    const weight = next.duration === 0 ? 1 : smoothstep(next.at, next.at + next.duration, time);
    return {
      zoom: lerp(from.zoom, next.zoom, weight),
      focus: {
        x: lerp(from.focus.x, next.focus.x, weight),
        y: lerp(from.focus.y, next.focus.y, weight),
      },
    };
  };
  let from = { zoom: 1, focus: { x: .5, y: .5 } };
  let active: MascotCameraCue | undefined;
  for (const cue of cues) {
    if (cue.at > seconds) break;
    if (active) from = evaluate(from, active, cue.at);
    active = cue;
  }
  return active ? evaluate(from, active, seconds) : from;
}

export function projectMascotCamera({ zoom, focus }: MascotCameraPose, point: Vec2): Vec2 {
  return { x: .5 + (point.x - focus.x) * zoom, y: .5 + (point.y - focus.y) * zoom };
}
