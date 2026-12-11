import {
  blendExpressionParams, clamp, expressionPreset, lerp, smoothstep,
  type MascotExpressionName, type MascotExpressionParams, type MascotGestureName, type MascotPlacement, type Vec2,
} from "./mascot-animation.ts";

export type MascotAppearance = {
  /** Scene-local seconds. Duration defaults to the remaining scene. */
  at?: number;
  duration?: number;
  enter?: MascotTransition;
  exit?: MascotTransition;
};

export type MascotTransition = {
  duration: number;
  /** Composition-pixel offset at the hidden end of the transition. */
  offset?: Vec2;
  scale?: number;
};

export type MascotMove = {
  position: Vec2;
  scale: number;
  duration: number;
  steps?: 2 | 3;
};

/** The support foot holds its world-space contact while the other foot swings.
 * Both the gait and framing use the same eased ground path. */
export function sampleMascotMove(
  start: { position: Vec2; scale: number }, move: MascotMove, seconds: number, width: number,
  feet: { left: number; right: number },
  direction = 1,
) {
  const progress = clamp(seconds / move.duration, 0, 1);
  const placementAt = (phase: number) => {
    const t = smoothstep(0, 1, phase);
    return { position: mixPoint(start.position, move.position, t), scale: lerp(start.scale, move.scale, t) };
  };
  const steps = move.steps;
  if (!steps) return { ...placementAt(progress), walk: undefined };
  // Leave time for a weight shift before toe-off and a quiet settle after landing.
  const travel = clamp((progress - .10) / .79, 0, 1);
  const placement = placementAt(travel);
  const phase = Math.min(steps - 1, Math.floor(travel * steps));
  const step = travel * steps - phase;
  const lift = Math.sin(Math.PI * step) ** 2;
  const weight = smoothstep(0, .10, progress) * (1 - smoothstep(.89, 1, progress));
  const rightLeads = move.position.x > start.position.x;
  const rightSwing = rightLeads ? phase % 2 === 0 : phase % 2 !== 0;
  const contactX = (at: number, foot: number) => {
    const contact = placementAt(at);
    return contact.position.x * width + foot * contact.scale * direction;
  };
  const foot = (offset: number, from: number, to = from, swinging = false) => {
    const x = lerp(contactX(from, offset), contactX(to, offset), smoothstep(0, 1, step));
    return { x: (x - placement.position.x * width) / (placement.scale * direction) - offset, y: swinging ? -19 * lift : 0 };
  };
  const lead = (offset: number) => {
    const intermediate = steps === 3 ? 2 / 3 : 1;
    if (phase === 0) return foot(offset, 0, intermediate, true);
    if (phase === 1) return foot(offset, intermediate);
    return foot(offset, intermediate, 1, true);
  };
  const follow = (offset: number) => {
    if (phase === 0) return foot(offset, 0);
    if (phase === 1) return foot(offset, 0, 1, true);
    return foot(offset, 1);
  };
  const referenceRightLeads = rightLeads === (direction > 0);
  const left = referenceRightLeads ? follow(feet.left) : lead(feet.left);
  const right = referenceRightLeads ? lead(feet.right) : follow(feet.right);
  const travelDirection = rightLeads ? direction : -direction;
  const swingDirection = rightSwing ? 1 : -1;
  const anticipation = (1 - smoothstep(.05, .28, progress)) * weight;
  return { ...placement, walk: {
    left, right, weight,
    swing: direction * swingDirection * 7 * lift,
    bounce: 3.6 * lift - 3 * anticipation,
    sway: -travelDirection * 4 * anticipation - direction * 4 * swingDirection * lift,
  } };
}

export type MascotLighting = {
  brightness?: number;
  contrast?: number;
  saturation?: number;
  warmth?: number;
  /** Optional softly colored rim light. */
  key?: { color: string; opacity: number; from: "left" | "right" };
  shadow?: false | { color?: string; opacity?: number; width?: number; depth?: number; offset?: Vec2 };
};

export type MascotSceneCue = {
  at: number;
  transition?: number;
  expression?: MascotExpressionName;
  gesture?: MascotGestureName;
  gestureDuration?: number;
  /** Normalized scene targets. Null releases a previous target. */
  gazeTarget?: Vec2 | null;
  pointTarget?: Vec2 | null;
  position?: Vec2;
  scale?: number;
  intensity?: number;
  speed?: number;
};

const mixPoint = (a: Vec2, b: Vec2, t: number) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });

export function sampleAppearance(frame: number, fps: number, sceneFrames: number, appearance: MascotAppearance) {
  const start = Math.round((appearance.at ?? 0) * fps);
  const end = appearance.duration === undefined
    ? sceneFrames
    : start + Math.max(0, Math.round(appearance.duration * fps));
  const localFrame = frame - start;
  const transitionAmount = (distance: number, transition?: MascotTransition) => {
    const frames = Math.round((transition?.duration ?? 0) * fps);
    return frames > 0 ? smoothstep(0, frames, distance) : 1;
  };
  const enter = transitionAmount(localFrame, appearance.enter);
  const exit = transitionAmount(end - frame - 1, appearance.exit);
  const offset = (transition: MascotTransition | undefined, progress: number) => ({
    x: (transition?.offset?.x ?? 0) * (1 - progress),
    y: (transition?.offset?.y ?? 0) * (1 - progress),
  });
  const inOffset = offset(appearance.enter, enter);
  const outOffset = offset(appearance.exit, exit);
  return {
    localFrame,
    visible: frame >= start && frame < end,
    opacity: enter * exit,
    scale: lerp(appearance.enter?.scale ?? 1, 1, enter) * lerp(appearance.exit?.scale ?? 1, 1, exit),
    offset: { x: inOffset.x + outOffset.x, y: inOffset.y + outOffset.y },
  };
}

/** Protects the animated silhouette including the raised hands and steam.
 * Scene effects, props and foreground scenery have their own layout. */
export const mascotSilhouette = { side: 410, aboveGround: 790, belowGround: 44 };
export const DEFAULT_MASCOT_POSITION = { x: 0.5, y: 0.86 };

export function groundPlacement(
  size: { width: number; height: number },
  placement: MascotPlacement,
  ground: Vec2,
) {
  const { width, height } = size;
  const position = placement.position ?? DEFAULT_MASCOT_POSITION;
  const margins = placement.safeMargins === undefined ? { horizontal: 0.07, vertical: 0.08 } : placement.safeMargins;
  const requestedScale = Math.max(0, placement.scale ?? 1);
  const silhouette = mascotSilhouette;
  const xInset = margins ? width * clamp(margins.horizontal, 0, 0.49) : 0;
  const yInset = margins ? height * clamp(margins.vertical, 0, 0.49) : 0;
  const scale = margins ? Math.min(
    requestedScale, (width - 2 * xInset) / (silhouette.side * 2),
    (height - 2 * yInset) / (silhouette.aboveGround + silhouette.belowGround),
  ) : requestedScale;
  const x = margins
    ? clamp(position.x * width, xInset + scale * silhouette.side, width - xInset - scale * silhouette.side)
    : position.x * width;
  const y = margins
    ? clamp(position.y * height, yInset + scale * silhouette.aboveGround, height - yInset - scale * silhouette.belowGround)
    : position.y * height;
  const direction = placement.orientation === "mirrored" ? -1 : 1;
  return {
    x, y, scale, direction,
    project: (reference: Vec2) => ({
      x: x + (reference.x - ground.x) * scale * direction,
      y: y + (reference.y - ground.y) * scale,
    }),
    unproject: (scene: Vec2) => ({
      x: ground.x + (scene.x * width - x) * direction / (scale || 1),
      y: ground.y + (scene.y * height - y) / (scale || 1),
    }),
  };
}

type Target = { position: Vec2; influence: number };
const target = (position: Vec2 | null): Target => ({ position: position ?? { x: 0, y: 0 }, influence: position ? 1 : 0 });

function mixTarget(a: Target, b: Target, t: number): Target {
  return {
    position: a.influence === 0 ? b.position : b.influence === 0 ? a.position : mixPoint(a.position, b.position, t),
    influence: lerp(a.influence, b.influence, t),
  };
}

/** Cue channels hold until edited. Interrupted transitions resume from the
 * sampled value at the new cue, so seeking never depends on playback order. */
export function sampleMascotCues(
  cues: readonly MascotSceneCue[],
  seconds: number,
  defaults: {
    position: Vec2; scale: number; intensity: number; speed: number;
    expression: MascotExpressionName | Partial<MascotExpressionParams>;
    gazeTarget?: Vec2; pointTarget?: Vec2;
  },
) {
  const ordered = [...cues].sort((a, b) => a.at - b.at);
  const sample = <T,>(initial: T, read: (cue: MascotSceneCue) => T | undefined, mix: (a: T, b: T, t: number) => T) => {
    let from = initial;
    let to = initial;
    let at = 0;
    let duration = 0;
    const valueAt = (time: number) => duration > 0 ? mix(from, to, smoothstep(at, at + duration, time)) : to;
    for (const cue of ordered) {
      if (cue.at > seconds) break;
      const value = read(cue);
      if (value === undefined) continue;
      from = valueAt(cue.at);
      to = value;
      at = cue.at;
      duration = cue.transition ?? 0.35;
    }
    return valueAt(seconds);
  };
  const gestures = ordered.filter((cue) => cue.gesture !== undefined);
  const gestureIndex = gestures.filter((cue) => cue.at <= seconds).length - 1;
  const action = gestures[gestureIndex];
  const gestureTime = action ? seconds - action.at : 0;
  const duration = action ? clamp(
    (gestures[gestureIndex + 1]?.at ?? Infinity) - action.at, 0, action.gestureDuration ?? 1.4,
  ) : 0;
  const ease = Math.min(Math.max(0, action?.transition ?? 0.35), duration / 2);
  const gestureStrength = gestureTime >= duration ? 0 : ease === 0 ? 1
    : smoothstep(0, ease, gestureTime) * (1 - smoothstep(duration - ease, duration, gestureTime));
  const expression = typeof defaults.expression === "string" ? expressionPreset(defaults.expression)
    : { ...expressionPreset("warm"), ...defaults.expression };
  return {
    position: sample(defaults.position, (cue) => cue.position, mixPoint),
    scale: sample(defaults.scale, (cue) => cue.scale, lerp),
    intensity: sample(defaults.intensity, (cue) => cue.intensity, lerp),
    speed: sample(defaults.speed, (cue) => cue.speed, lerp),
    expression: sample(expression,
      (cue) => cue.expression && expressionPreset(cue.expression), blendExpressionParams),
    gaze: sample(target(defaults.gazeTarget ?? null), (cue) => cue.gazeTarget === undefined ? undefined : target(cue.gazeTarget), mixTarget),
    point: sample<Vec2 | null>(defaults.pointTarget ?? null, (cue) => cue.pointTarget, (a, b, t) => a && b ? mixPoint(a, b, t) : b),
    gesture: action?.gesture,
    gestureDuration: duration,
    gestureTime,
    gestureStrength,
  };
}
