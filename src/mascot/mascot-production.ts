import { sampleAccessory, type MascotAccessory } from "./mascot-accessories.ts";
import { isMascotEmotion, MAX_ACTING_INTENSITY, sampleMascotActing, type MascotActing, type MascotEmotion, type MascotFacePose } from "./mascot-acting.ts";
import { lerp, sampleVanakkam, smoothstep, type MascotGestureName, type Vec2 } from "./mascot-animation.ts";
import type { CinematicBackdrop } from "./mascot-cinematic.ts";
import { projectMascotCamera, sampleMascotCamera, type MascotCameraCue } from "./mascot-camera.ts";
import { getGestureDefinition, validModularGesture, type ArmSide, type ModularGesture } from "./mascot-gestures.ts";
import { choreographyArtifacts, mascotCapabilities, mascotPresets, type MascotPresetName } from "./mascot-presets.ts";
import registry from "./mascot-registry.json" with { type: "json" };
import { groundPlacement, mascotSilhouette, sampleAppearance, sampleMascotCues, sampleMascotMove,
  type MascotAppearance, type MascotMove, type MascotSceneCue, type MascotTransition } from "./mascot-scene.ts";
import { redesign } from "./mascot-redesign.ts";
import { secondsToFrames } from "../utils/video.ts";

type Rect = { x: number; y: number; width: number; height: number };
type Format = { width: number; height: number; fps: number };
type AccessoryName = keyof typeof mascotCapabilities.accessories;
type ExpressionEffect = keyof typeof mascotCapabilities.expressionEffects | keyof typeof choreographyArtifacts;
export type MascotPerformanceMode = "rich" | "supporting";

export type MascotPerformanceCue = {
  id: string;
  /** Seconds after the listening-aligned scene starts. */
  at: number;
  duration?: number;
  preset: MascotPresetName;
  position?: Vec2;
  scale?: number;
  orientation?: "normal" | "mirrored";
  gaze?: Vec2;
  pointAt?: Vec2;
  intensity?: number;
  gestureAt?: number;
  /** Optional body gesture override. An omitted value retains preset behavior. */
  gesture?: MascotGestureName;
  gestureDuration?: number;
  /** Opt into the approved v02 hand pack for this standalone appearance. */
  modularGesture?: ModularGesture;
  /** Reference-space hand for a resting magnifier grip. */
  accessorySide?: ArmSide;
  /** Opt into facial performance, defaulting to the preset's emotion. */
  acting?: MascotActing;
  /** Null disables the preset's accessory. Book artwork is added outside this layer. */
  accessory?: Exclude<AccessoryName, "book"> | null;
  /** Optional mascot-relative effect. Times are relative to this cue. */
  effect?: { kind: ExpressionEffect; at?: number; duration: number; enter?: number; exit?: number;
    backdrop?: CinematicBackdrop };
  /** Join the immediately preceding appearance in a source-clock track. */
  continuation?: boolean;
  enter?: MascotTransition;
  exit?: MascotTransition;
  /** Move from this cue's placement. A linked following cue can share the path. */
  move?: MascotMove;
  /** Opt a continuous run into directed secondary acting. */
  mode?: MascotPerformanceMode;
  /** Cinematic-v1 live-lens pass on the chosen hand. */
  inspect?: "L" | "R";
};

export type MascotScenePlan = {
  /** The id and second offsets are shared with the approved narration cue export. */
  scene: { id: string; startSeconds: number; endSeconds: number };
  /** Format or theme insets can increase the registry defaults. */
  safeMargins?: { horizontal: number; vertical: number };
  /** Normalized video rectangles reserved for essential art and captions throughout the scene. */
  protectedAreas?: readonly (Rect & { id: string })[];
  cues: readonly MascotPerformanceCue[];
};

const rules = mascotCapabilities.placement;
const defaultMargins = { horizontal: rules.horizontalMargin, vertical: rules.verticalMargin };
const cueFields = ["id", "at", "duration", "preset", "position", "scale", "orientation", "gaze", "pointAt", "intensity",
  "gestureAt", "gesture", "gestureDuration", "modularGesture", "accessory", "accessorySide", "effect", "acting", "continuation", "enter", "exit", "move", "mode", "inspect"];
const effectSizes: Partial<Record<AccessoryName, number>> = { confetti: 295, bulb: 155, question: 140 };
const groundAnchor = registry.anchors.ground;

function requireValue(value: unknown, message: string): asserts value {
  if (!value) throw new Error(message);
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function fieldNumber(value: unknown, label: string, min: number, max = Infinity): number {
  requireValue(typeof value === "number" && Number.isFinite(value) && value >= min && value <= max,
    `${label} must be a finite number in [${min}, ${max}].`);
  return value;
}

function idOf(value: unknown): string {
  requireValue(typeof value === "string" && value.trim().length > 0, "Expected a nonempty id.");
  return value;
}

function point(value: unknown, label: string): Vec2 {
  requireValue(record(value) && Object.keys(value).length === 2, `${label} must contain x and y.`);
  return { x: fieldNumber(value.x, `${label}.x`, 0, 1), y: fieldNumber(value.y, `${label}.y`, 0, 1) };
}

function compileActing(raw: unknown, fallback: MascotEmotion, seconds: number): MascotActing {
  requireValue(record(raw), "acting must be an object.");
  const fields = ["emotion", "from", "intensity", "onset", "hold", "release", "audience"];
  requireValue(Object.keys(raw).every((key) => fields.includes(key)), "Unsupported acting field.");
  const { emotion = fallback, from, intensity, onset, hold, release, audience } = raw;
  requireValue(isMascotEmotion(emotion) && (from === undefined || isMascotEmotion(from)), "Unsupported acting emotion.");
  const acting: MascotActing = { emotion, from };
  if (audience !== undefined) {
    requireValue(typeof audience === "boolean", "acting.audience must be a boolean.");
    acting.audience = audience;
  }
  if (intensity !== undefined) acting.intensity = fieldNumber(intensity, "acting.intensity", 0, MAX_ACTING_INTENSITY);
  if (onset !== undefined) acting.onset = fieldNumber(onset, "acting.onset", 0, seconds);
  if (hold !== undefined) acting.hold = fieldNumber(hold, "acting.hold", 0, seconds);
  if (release !== undefined) acting.release = fieldNumber(release, "acting.release", 0, seconds);
  requireValue((acting.onset ?? 0) + (acting.hold ?? 0) + (acting.release ?? 0) <= seconds + 1e-9,
    "Explicit acting phases must fit the cue duration.");
  return acting;
}

function compileTransition(raw: unknown, seconds: number): MascotTransition | undefined {
  if (raw === undefined) return undefined;
  requireValue(record(raw) && Object.keys(raw).every((key) => ["duration", "offset", "scale"].includes(key)),
    "Expected an entrance/exit duration with optional offset and scale.");
  const duration = fieldNumber(raw.duration, "transition.duration", 0, seconds);
  const scale = raw.scale === undefined ? undefined : fieldNumber(raw.scale, "transition.scale", 0.5, 1.5);
  if (raw.offset === undefined) return { duration, scale };
  requireValue(record(raw.offset) && Object.keys(raw.offset).length === 2, "transition.offset must contain x and y.");
  return { duration, scale, offset: {
    x: fieldNumber(raw.offset.x, "transition.offset.x", -480, 480),
    y: fieldNumber(raw.offset.y, "transition.offset.y", -270, 270),
  } };
}

function compileEffect(raw: unknown, cueSeconds: number, fps: number): MascotAccessory | undefined {
  if (raw === undefined) return undefined;
  requireValue(record(raw) && Object.keys(raw).every((key) => ["kind", "at", "duration", "enter", "exit", "backdrop"].includes(key)),
    "Expected an effect kind, duration and optional at, enter, exit and confetti backdrop.");
  const { kind, backdrop } = raw;
  requireValue(backdrop === undefined || (kind === "confetti" && typeof backdrop === "string"
    && ["cream", "coffee", "teal", "episode"].includes(backdrop)),
  "Only confetti accepts a cinematic backdrop: cream, coffee, teal or episode.");
  const effects = { ...mascotCapabilities.expressionEffects, ...choreographyArtifacts };
  requireValue(typeof kind === "string" && Object.hasOwn(effects, kind), "Unsupported expression effect.");
  const name = kind as ExpressionEffect;
  const at = fieldNumber(raw.at ?? 0, "effect.at", 0, cueSeconds);
  const duration = fieldNumber(raw.duration, "effect.duration", 3 / fps);
  const startFrame = secondsToFrames(at, fps);
  const endFrame = secondsToFrames(at + duration, fps);
  const seconds = (endFrame - startFrame) / fps;
  requireValue(endFrame <= secondsToFrames(cueSeconds, fps) && endFrame - startFrame >= 3,
    "The expression effect must span at least three frames inside its cue.");
  const enter = fieldNumber(raw.enter ?? Math.min(.24, seconds / 3), "effect.enter", 0, seconds);
  const exit = fieldNumber(raw.exit ?? Math.min(.3, seconds / 3), "effect.exit", 0, seconds);
  requireValue(enter + exit <= seconds + 1e-9, "Effect onset and release must fit its duration.");
  const definition = effects[name];
  return { id: name, kind: name, at: startFrame / fps, duration: seconds, enter, exit, size: definition.size,
    ...("layer" in definition ? { layer: definition.layer } : { appearance: "expression" as const }),
    ...(backdrop !== undefined && { backdrop: backdrop as CinematicBackdrop }),
    anchor: { space: "mascot", position: definition.anchor } };
}

function compileMove(raw: unknown, startSeconds: number, fps: number): MascotMove | undefined {
  if (raw === undefined) return undefined;
  requireValue(record(raw) && Object.keys(raw).every((key) => ["duration", "position", "scale", "steps"].includes(key)),
    "Expected a move with duration, position, scale and optional steps.");
  const seconds = fieldNumber(raw.duration, "move.duration", rules.minimumCueSeconds);
  const duration = (secondsToFrames(startSeconds + seconds, fps) - secondsToFrames(startSeconds, fps)) / fps;
  requireValue(duration * fps >= 3, "move must span at least three frames.");
  const steps = raw.steps;
  requireValue(steps === undefined || steps === 2 || steps === 3, "move.steps must be 2 or 3.");
  requireValue(steps === undefined || duration >= steps * 0.25, "Leave at least 0.25 seconds per step.");
  return {
    duration, steps, position: point(raw.position, "move.position"),
    scale: fieldNumber(raw.scale, "move.scale", rules.minimumScale, rules.maximumScale),
  };
}

const right = (rect: Rect) => rect.x + rect.width;
const bottom = (rect: Rect) => rect.y + rect.height;
const contains = (outer: Rect, inner: Rect) => {
  const epsilon = 1e-9;
  return inner.x >= outer.x - epsilon && inner.y >= outer.y - epsilon
    && right(inner) <= right(outer) + epsilon && bottom(inner) <= bottom(outer) + epsilon;
};
const overlaps = (a: Rect, b: Rect) =>
  a.x < right(b) && right(a) > b.x && a.y < bottom(b) && bottom(a) > b.y;

function compileCue(raw: unknown, format: Format, scene: MascotScenePlan["scene"],
  protectedAreas: NonNullable<MascotScenePlan["protectedAreas"]>, safeMargins: typeof defaultMargins) {
  requireValue(record(raw), "Expected a mascot cue object.");
  const id = idOf(raw.id);
  const unsupported = Object.keys(raw).find((key) => !cueFields.includes(key));
  requireValue(!unsupported, `Unsupported cue field "${unsupported}".`);
  const presetName = raw.preset;
  requireValue(typeof presetName === "string" && Object.hasOwn(mascotPresets, presetName), `Unsupported preset "${presetName}".`);
  const preset = mascotPresets[presetName as MascotPresetName];
  const { duration: requestedDuration = preset.seconds, position: requestedPosition = rules.defaultGround,
    scale: requestedScale = rules.defaultScale, orientation = "normal", intensity: requestedIntensity = preset.intensity,
    gestureAt: requestedGestureAt = 0 } = raw;
  requireValue(raw.effect === undefined || raw.accessory == null, "Choose one expression effect or accessory per cue.");
  const accessory = raw.accessory === undefined
    ? (raw.effect === undefined && "accessory" in preset ? preset.accessory : null) : raw.accessory;
  requireValue(accessory === null || typeof accessory === "string" && Object.hasOwn(mascotCapabilities.accessories, accessory),
    `Unsupported accessory "${accessory}".`);
  requireValue(accessory !== "book", "Held book is deferred. Use standalone scene artwork or the explanation fallback.");
  const accessoryName = accessory as Exclude<AccessoryName, "book"> | null;
  const accessoryRule = accessoryName && mascotCapabilities.accessories[accessoryName];
  const at = fieldNumber(raw.at, "at", 0);
  const duration = fieldNumber(requestedDuration, "duration", rules.minimumCueSeconds);
  const { width, height, fps } = format;
  const sceneOrigin = secondsToFrames(scene.startSeconds, fps);
  const from = secondsToFrames(scene.startSeconds + at, fps) - sceneOrigin;
  const end = secondsToFrames(scene.startSeconds + at + duration, fps) - sceneOrigin;
  const durationInFrames = end - from;
  requireValue(scene.startSeconds + at + duration <= scene.endSeconds + 1e-9 && durationInFrames >= 3,
    "Cue must fit its narration scene and span at least three frames.");
  const position = point(requestedPosition, "position");
  const scale = fieldNumber(requestedScale, "scale", rules.minimumScale, rules.maximumScale);
  const intensity = fieldNumber(requestedIntensity, "intensity", rules.intensityRange[0], rules.intensityRange[1]);
  requireValue(orientation === "normal" || orientation === "mirrored", "Unsupported orientation.");
  const placement = { position, scale, orientation, safeMargins } as const;
  const ground = groundPlacement(format, placement, groundAnchor);
  const target = raw.pointAt === undefined ? undefined : point(raw.pointAt, "pointAt");
  const presetGesture = presetName === "investigation" && target ? "point" : preset.gesture;
  const modular = raw.modularGesture;
  requireValue(modular === undefined || (record(modular)
    && Object.keys(modular).every((key) => ["id", "side", "count", "at", "duration", "hold", "intensity"].includes(key))
    && validModularGesture(modular as ModularGesture)),
  "Expected a valid V2 modularGesture from the gesture registry.");
  const modularGesture = modular as ModularGesture | undefined;
  const modularDefinition = modularGesture && getGestureDefinition(modularGesture.id);
  requireValue(!modularGesture || (raw.gesture === undefined && raw.continuation !== true),
    "A modular gesture requires a standalone appearance and replaces the legacy gesture.");
  const requestedGesture = raw.gesture ?? (modularGesture ? "none" : presetGesture);
  requireValue(raw.gesture !== null && typeof requestedGesture === "string"
    && mascotCapabilities.gestures.some((name) => name === requestedGesture),
  `Unsupported gesture "${requestedGesture}".`);
  const gesture = requestedGesture as MascotGestureName;
  const mode = raw.mode;
  requireValue(mode === undefined || mode === "rich" || mode === "supporting", "Unsupported performance mode.");
  const performanceMode: MascotPerformanceMode | undefined = mode;
  const inspect = raw.inspect;
  requireValue(inspect === undefined || ((inspect === "L" || inspect === "R") && mode === "rich"
    && accessoryName === "magnifier" && gesture === "none" && duration >= 3.3),
  "Inspection requires a rich magnifier cue with a free arm and at least 3.3 seconds.");
  requireValue(mode !== "supporting" || (!accessoryName && !raw.effect
    && (!modularGesture || modularGesture.id === "G14") && (gesture === "none" || gesture === "nod")),
    "Supporting mode accepts restrained presence and nods. Stage content separately.");
  requireValue(!target || gesture === "point", "pointAt requires a pointing performance.");
  requireValue(gesture !== "point" || target, "A pointing performance requires pointAt.");
  requireValue(!accessoryRule || accessoryRule.gestures.includes(gesture),
    `${accessoryName} is incompatible with the ${gesture} gesture.`);
  const gazeTarget = raw.gaze === undefined ? target : point(raw.gaze, "gaze");
  const held = accessoryRule && accessoryRule.mode === "held";
  const accessorySide = raw.accessorySide;
  requireValue(accessorySide === undefined || (held && !inspect && !target && (accessorySide === "L" || accessorySide === "R")),
    "accessorySide requires a resting magnifier without a legacy point target.");
  requireValue(!modularGesture || !inspect, "Live-lens inspection uses the existing non-modular cue path.");
  const heldSide = accessorySide as ArmSide | undefined;
  requireValue(!held || !modularDefinition || ("arm" in modularDefinition
    ? (modularGesture?.side ?? "L") !== (heldSide ?? "L")
    : "legacy" in modularDefinition && modularDefinition.legacy === "rest"),
  "The magnifier occupies a hand required by this modular gesture.");
  const holdSize = held ? mascotCapabilities.accessories.magnifier.size : 0;
  // Include the held silhouette, idle/gesture movement and unrotated scene effects.
  const safeArea = {
    x: safeMargins.horizontal, y: safeMargins.vertical,
    width: 1 - 2 * safeMargins.horizontal, height: 1 - 2 * safeMargins.vertical,
  };
  const checkBounds = (bounds: Rect, name: string) => {
    requireValue(contains(safeArea, bounds), `${name} would clip or violate the video safe area. Move it inward or reduce scale.`);
    const obstruction = protectedAreas.find((area) => overlaps(area, bounds));
    requireValue(!obstruction, `${name} overlaps protected area "${obstruction?.id}".`);
  };
  const checkPlacement = (center: Vec2, size: number) => {
    const halfWidth = (mascotSilhouette.side + (held ? 85 : 0)) * size;
    const above = mascotSilhouette.aboveGround * size;
    const below = (mascotSilhouette.belowGround + (held ? 70 : 0)) * size;
    checkBounds({
      x: center.x - halfWidth / width, y: center.y - above / height,
      width: 2 * halfWidth / width, height: (above + below) / height,
    }, held ? "Mascot and held magnifier" : "Mascot");
  };
  checkPlacement(position, scale);
  const cueSeconds = durationInFrames / fps;
  if (modularGesture) {
    const start = modularGesture.at ?? 0;
    const duration = modularGesture.duration ?? 3.4;
    const edge = (duration - (modularGesture.hold ?? duration * .55)) / 2;
    requireValue(start + duration <= cueSeconds + 1e-9 && edge * fps >= 1,
      "The modular gesture must fit the appearance with at least one frame each to enter and release.");
  }
  const effect = compileEffect(raw.effect, cueSeconds, fps);
  const checkEffect = (center: Vec2, scale: number, seconds: number) => {
    if (!effect || effect.anchor.space !== "mascot" || seconds < effect.at || seconds >= effect.at + effect.duration) return;
    const anchor = redesign.anchors.ground;
    const x = center.x + (effect.anchor.position.x - anchor.x) * ground.direction * scale / width;
    const y = center.y + (effect.anchor.position.y - anchor.y) * scale / height;
    const half = effect.size! * scale * (effect.appearance === "expression" ? .5 : .75);
    checkBounds({ x: x - half / width, y: y - (half + 9 * scale) / height,
      width: 2 * half / width, height: (2 * half + 22 * scale) / height }, effect.kind);
  };
  const acting = raw.acting === undefined ? undefined : compileActing(raw.acting, preset.emotion, duration);
  const gestureAt = fieldNumber(requestedGestureAt, "gestureAt", 0);
  const minimumGestureFrames = Math.max(3, secondsToFrames(0.2, fps));
  requireValue(gesture === "none" ? raw.gestureAt === undefined : secondsToFrames(gestureAt, fps) <= durationInFrames - minimumGestureFrames,
    "gestureAt requires an active gesture and must leave at least 0.2 seconds and three frames for it.");
  const gestureStart = secondsToFrames(gestureAt, fps) / fps;
  const fade = Math.min(0.24, Math.floor((durationInFrames - 1) / 2) / fps);
  const availableGesture = cueSeconds - gestureStart;
  requireValue(gesture !== "none" || raw.gestureDuration === undefined, "gestureDuration requires an active gesture.");
  const gestureDuration = raw.gestureDuration === undefined
    ? Math.min(gesture === presetGesture ? preset.gestureSeconds : 1.4, availableGesture)
    : fieldNumber(raw.gestureDuration, "gestureDuration", minimumGestureFrames / fps, availableGesture);
  const cues: MascotSceneCue[] = gesture === "none" ? [] : [{
    at: gestureStart, gesture, gestureDuration, pointTarget: target,
    transition: Math.min(mode && (gesture === "think" || gesture === "ponder") ? .63 : .26, gestureDuration / 3),
  }];
  const enter = compileTransition(raw.enter, cueSeconds);
  const exit = compileTransition(raw.exit, cueSeconds);
  requireValue(raw.continuation === undefined || typeof raw.continuation === "boolean", "continuation must be a boolean.");
  const move = compileMove(raw.move, scene.startSeconds + at, fps);
  requireValue(mode !== "supporting" || !move, "Finish travel before settling into supporting mode.");
  if (move?.steps) {
    requireValue(move.position.x !== position.x && move.position.y === position.y,
      "A walk requires horizontal travel on one ground plane.");
    requireValue(!modularGesture || modularGesture.id === "G14" || (modularGesture.at ?? 0) >= move.duration,
      "Finish the steps before the modular gesture begins.");
  }
  if (modularGesture || effect && effect.appearance !== "expression") {
    requireValue((enter?.duration ?? 0) + (exit?.duration ?? 0) <= cueSeconds + 1e-9,
      "Entrance and exit must fit within the appearance.");
  }
  if (!move && raw.continuation !== true && effect) checkEffect(position, scale, effect.at);
  const accessories: MascotAccessory[] = [];
  const checkCameraAccessories = (camera: ReturnType<typeof sampleMascotCamera>, seconds: number) => {
    for (const accessory of accessories) {
      if (accessory.anchor.space !== "scene" || !sampleAccessory(accessory, seconds)) continue;
      const center = projectMascotCamera(camera, accessory.anchor.position);
      const side = (accessory.size ?? 160) * .75 * camera.zoom;
      checkBounds({ x: center.x - side / width, y: center.y - (side + 9 * camera.zoom) / height,
        width: 2 * side / width, height: (2 * side + 22 * camera.zoom) / height }, accessory.kind);
    }
  };
  if (effect) {
    accessories.push({ ...effect, id });
  } else if (held) {
    const targetRef = target && ground.unproject(target);
    const shoulderMidpoint = (registry.rig.arms.L.shoulder.x + registry.rig.arms.R.shoulder.x) / 2;
    const side = targetRef && targetRef.x < shoulderMidpoint ? "R" : "L";
    accessories.push({ id, kind: "magnifier", anchor: { space: "hand", side: inspect ?? heldSide ?? side },
      size: inspect ? undefined : holdSize, inspect: inspect ? true : undefined, at: 0, duration: cueSeconds });
  } else if (accessoryName) {
    const size = (effectSizes[accessoryName] ?? 160) * scale;
    const offset = accessoryName === "confetti" ? { x: 0, y: 490 } : { x: 298, y: 560 };
    const center = { x: position.x + ground.direction * offset.x * scale / width, y: position.y - offset.y * scale / height };
    checkBounds({
      x: center.x - size * 0.75 / width, y: center.y - (size * 0.75 + 9) / height,
      width: size * 1.5 / width, height: (size * 1.5 + 22) / height,
    }, accessoryName);
    accessories.push({ id, kind: accessoryName, anchor: { space: "scene", position: center },
      size, at: 0, duration: cueSeconds, layer: accessoryName === "confetti" ? "behind" : "front" });
  }
  const pointing = gesture === "point" || modularGesture?.id === "G05" || modularGesture?.id === "V01";
  return {
    id, from, durationInFrames, continuation: raw.continuation === true, enter, exit, move,
    mode: performanceMode, inspect, checkPlacement, checkEffect, checkCameraAccessories,
    emotion: preset.emotion,
    interaction: held ? (pointing ? "hold-and-point" : "hold") : pointing ? "point" : accessoryName || effect ? "scene-effect" : "none",
    props: {
      placement, expression: preset.expression, intensity, idleIntensity: 0.18 * intensity,
      ...(acting && { acting }),
      ...(modularGesture && { modularGesture }),
      gazeTarget, cues, accessories, appearance: { enter: enter ?? { duration: fade }, exit: exit ?? { duration: fade } },
    },
  };
}

/** Validate external JSON and compile the exact same frame windows used by Remotion. */
export function validateMascotPlan(input: unknown, format: Format, sceneFrames?: number) {
  const issues: string[] = [];
  const performances: ReturnType<typeof compileCue>[] = [];
  try {
    fieldNumber(format.fps, "fps", Number.MIN_VALUE);
    fieldNumber(format.width, "width", 1);
    fieldNumber(format.height, "height", 1);
    requireValue(record(input) && record(input.scene) && Array.isArray(input.cues), "Expected a scene object and a cues array.");
    const startSeconds = fieldNumber(input.scene.startSeconds, "scene.startSeconds", 0);
    const endSeconds = fieldNumber(input.scene.endSeconds, "scene.endSeconds", startSeconds);
    const scene = { id: idOf(input.scene.id), startSeconds, endSeconds };
    const endFrame = secondsToFrames(endSeconds, format.fps);
    const frames = endFrame - secondsToFrames(startSeconds, format.fps);
    requireValue(Number.isSafeInteger(endFrame) && frames > 0 && (sceneFrames === undefined || frames === sceneFrames),
      "Narration window and containing scene sequence must span the same positive number of frames.");
    let safeMargins = defaultMargins;
    if (input.safeMargins !== undefined) {
      requireValue(record(input.safeMargins), "Expected a safeMargins object.");
      safeMargins = {
        horizontal: fieldNumber(input.safeMargins.horizontal, "safeMargins.horizontal", rules.horizontalMargin, 0.49),
        vertical: fieldNumber(input.safeMargins.vertical, "safeMargins.vertical", rules.verticalMargin, 0.49),
      };
    }
    const rawAreas = input.protectedAreas === undefined ? [] : input.protectedAreas;
    requireValue(Array.isArray(rawAreas), "protectedAreas must be an array.");
    const protectedAreas = rawAreas.map((area: unknown) => {
      requireValue(record(area), "Expected a protected area object.");
      const rect = {
        id: idOf(area.id), x: fieldNumber(area.x, "area.x", 0, 1), y: fieldNumber(area.y, "area.y", 0, 1),
        width: fieldNumber(area.width, "area.width", Number.MIN_VALUE, 1),
        height: fieldNumber(area.height, "area.height", Number.MIN_VALUE, 1),
      };
      requireValue(contains({ x: 0, y: 0, width: 1, height: 1 }, rect), `Protected area "${rect.id}" leaves the canvas.`);
      return rect;
    });
    const ids = new Set<string>();
    for (const [index, raw] of input.cues.entries()) {
      try {
        const performance = compileCue(raw, format, scene, protectedAreas, safeMargins);
        requireValue(!ids.has(performance.id), `Duplicate cue id "${performance.id}".`);
        ids.add(performance.id);
        performances.push(performance);
      } catch (error) {
        const label = record(raw) && typeof raw.id === "string" ? raw.id : index + 1;
        issues.push(`${scene.id} / ${label}: ${(error as Error).message}`);
      }
    }
    performances.sort((a, b) => a.from - b.from);
    let previousEnd = 0;
    for (const performance of performances) {
      if (performance.from < previousEnd) issues.push(`${scene.id} / ${performance.id}: Mascot cue overlaps another cue.`);
      previousEnd = Math.max(previousEnd, performance.from + performance.durationInFrames);
    }
  } catch (error) {
    issues.push((error as Error).message);
  }
  return { issues, performances: issues.length ? [] : performances };
}

/** Applies the registered fallback while preserving the intended appearance window. Revalidate the result. */
export function chooseMascotFallback(cue: Omit<MascotPerformanceCue, "accessory"> & { accessory?: AccessoryName | null }): MascotPerformanceCue {
  const original = mascotPresets[cue.preset];
  const candidate = cue.accessory === "book" ? mascotCapabilities.accessories.book.fallback as MascotPresetName : original.fallback;
  const preset = candidate === "explanation" && !cue.pointAt ? "observation" : candidate;
  const { pointAt, gestureAt: _gestureAt, gesture: _gesture, gestureDuration: _gestureDuration,
    effect: _effect, inspect: _inspect, modularGesture: _modularGesture, accessorySide: _accessorySide, ...base } = cue;
  return { ...base, preset, duration: cue.duration ?? original.seconds, accessory: null,
    ...(preset === "explanation" ? { pointAt } : {}) };
}

type CompiledCue = ReturnType<typeof compileCue>;
type ActiveMove = { from: number; start: CompiledCue["props"]["placement"]; move: MascotMove };
type TrackCue = CompiledCue & { activeMove?: ActiveMove; acting: MascotActing; priorFace?: MascotFacePose; priorMode?: MascotPerformanceMode };
export type MascotRun = {
  from: number;
  durationInFrames: number;
  performances: TrackCue[];
  appearance: MascotAppearance;
  cues: MascotSceneCue[];
  accessories: MascotAccessory[];
};

const feet = {
  left: redesign.anchors.footL.x - redesign.anchors.ground.x,
  right: redesign.anchors.footR.x - redesign.anchors.ground.x,
};

function samplePlacement(cue: TrackCue, sourceFrame: number, { fps, width }: Format) {
  const active = cue.activeMove;
  return active ? sampleMascotMove(active.start, active.move, (sourceFrame - active.from) / fps, width, feet,
    cue.mode && active.start.orientation === "mirrored" ? -1 : 1)
    : { ...cue.props.placement, walk: undefined };
}

function sampleTrackFace(cue: TrackCue, sourceFrame: number, fps: number) {
  return sampleMascotActing(cue.acting, (sourceFrame - cue.from) / fps, (cue.durationInFrames - 1) / fps, cue.priorFace);
}

/** Only explicitly adjacent cues share a source-clock appearance. */
export function validateMascotTrack(input: readonly unknown[], format: Format, cameraCues?: readonly MascotCameraCue[]) {
  const issues: string[] = [];
  const runs: MascotRun[] = [];
  const { fps, width, height } = format;
  const performances = input.flatMap((plan) => {
    const result = validateMascotPlan(plan, format);
    issues.push(...result.issues);
    if (!result.performances.length) return [];
    const start = secondsToFrames((plan as MascotScenePlan).scene.startSeconds, fps);
    return result.performances.map((cue) => ({ ...cue, from: start + cue.from }));
  }).sort((a, b) => a.from - b.from);
  if (issues.length) return { issues, runs: [] };

  let label = "Mascot track";
  try {
    if (cameraCues) {
      label = "Mascot camera";
      let previousAt = -Infinity;
      for (const cue of cameraCues) {
        fieldNumber(cue.at, "camera.at", 0);
        fieldNumber(cue.duration, "camera.duration", 0);
        fieldNumber(cue.zoom, "camera.zoom", 1, 1.25);
        point(cue.focus, "camera.focus");
        requireValue(cue.at >= previousAt, "Camera cues must be in time order.");
        previousAt = cue.at;
      }
    }
    for (const cue of performances) {
      label = cue.id;
      const lastRun = runs.at(-1);
      const previous = lastRun?.performances.at(-1);
      const previousEnd = previous && previous.from + previous.durationInFrames;
      const { placement, gazeTarget, intensity, accessories } = cue.props;
      requireValue(previousEnd === undefined || cue.from >= previousEnd, "Track cues overlap.");
      let activeMove: ActiveMove | undefined;
      if (cue.continuation) {
        requireValue(previous && previousEnd === cue.from, "continuation requires an adjacent cue.");
        requireValue(!previous.props.modularGesture, "A modular gesture cannot be followed by a continuation.");
        requireValue(!cue.enter && !previous.exit && placement.orientation === previous.props.placement.orientation,
          "A continuation must keep orientation and leave entrance and exit to the appearance boundaries.");
        requireValue(Boolean(cue.mode) === Boolean(previous.mode), "Specify a mode on every cue in a directed run.");
        requireValue(!cue.mode || cue.props.acting?.onset !== 0, "Use a positive expression onset on linked directed cues.");
        const target = previous.activeMove?.move ?? previous.props.placement;
        requireValue(placement.position.x === target.position.x && placement.position.y === target.position.y && placement.scale === target.scale,
          "A continuation must use the preceding placement or move endpoint.");
        if (previous.activeMove && cue.from < previous.activeMove.from + secondsToFrames(previous.activeMove.move.duration, fps)) {
          requireValue(!cue.move, "A new move cannot interrupt unfinished travel.");
          activeMove = previous.activeMove;
        }
      }
      if (cue.move) activeMove = { from: cue.from, start: placement, move: cue.move };
      requireValue(!cue.mode || !activeMove?.move.steps || (!cue.inspect && cue.props.cues[0]?.gesture !== "vanakkam"
        && !accessories.some((accessory) => accessory.anchor.space === "hand")),
      "Finish the steps before beginning a contact performance.");
      const trackCue: TrackCue = {
        ...cue, activeMove,
        acting: { emotion: cue.emotion, release: 0, ...(cue.mode === "supporting" && { intensity: .5 }), ...cue.props.acting },
        priorMode: cue.continuation ? previous?.mode : cue.mode,
        priorFace: cue.continuation && previous ? sampleTrackFace(previous, cue.from, fps) : undefined,
      };
      const run: MascotRun = cue.continuation ? lastRun! : {
        from: cue.from, durationInFrames: 0, performances: [], cues: [], accessories: [],
        appearance: { enter: cue.props.appearance.enter },
      };
      if (!cue.continuation) runs.push(run);
      const at = (cue.from - run.from) / fps;
      const action = cue.props.cues[0];
      run.cues.push({ at, expression: cue.props.expression, gazeTarget: gazeTarget ?? null, intensity });
      if (action) run.cues.push({ ...action, at: at + action.at });
      run.accessories.push(...accessories.map((accessory) => ({ ...accessory, at: at + (accessory.at ?? 0) })));
      run.performances.push(trackCue);
      run.durationInFrames = cue.from + cue.durationInFrames - run.from;
      run.appearance.exit = cue.props.appearance.exit;
    }
    for (const run of runs) {
      for (const cue of run.performances) {
        label = cue.id;
        const end = cue.from + cue.durationInFrames;
        const move = cue.activeMove;
        requireValue(!move || move.from + secondsToFrames(move.move.duration, fps) <= run.from + run.durationInFrames,
          "The move must finish within one continuous appearance.");
        for (let frame = cue.from; frame < end; frame += 1) {
          const placement = samplePlacement(cue, frame, format);
          const walk = placement.walk;
          requireValue(!walk || Math.max(Math.abs(walk.left.x), Math.abs(walk.right.x)) <= 110,
            "The stride exceeds the short walk range. Shorten the travel or use three steps.");
          const appearance = sampleAppearance(frame - run.from, fps, run.durationInFrames, run.appearance);
          const center = {
            x: placement.position.x + appearance.offset.x / width,
            y: placement.position.y + appearance.offset.y / height,
          };
          const scale = placement.scale * appearance.scale;
          cue.checkPlacement(center, scale);
          cue.checkEffect(center, scale, (frame - cue.from) / fps);
          if (cameraCues) {
            const camera = sampleMascotCamera(cameraCues, frame / fps);
            const framedCenter = projectMascotCamera(camera, center);
            cue.checkPlacement(framedCenter, scale * camera.zoom);
            cue.checkEffect(framedCenter, scale * camera.zoom, (frame - cue.from) / fps);
            cue.checkCameraAccessories(camera, (frame - cue.from) / fps);
          }
        }
      }
    }
  } catch (error) {
    issues.push(`${label}: ${(error as Error).message}`);
  }
  return { issues, runs: issues.length ? [] : runs };
}

export function sampleMascotRun(run: MascotRun, frame: number, format: Format) {
  const sourceFrame = run.from + frame;
  const first = run.performances[0];
  const cue = run.performances.find(({ from, durationInFrames }) => sourceFrame >= from && sourceFrame < from + durationInFrames) ?? first;
  const { position, scale, walk } = samplePlacement(cue, sourceFrame, format);
  const seconds = frame / format.fps;
  const richness = lerp(Number(cue.priorMode === "rich"), Number(cue.mode === "rich"),
    smoothstep(0, .85, (sourceFrame - cue.from) / format.fps));
  const choreography = cue.mode ? sampleMascotCues(run.cues, seconds, {
    position, scale, expression: first.props.expression, intensity: first.props.intensity, speed: 1,
    gazeTarget: first.props.gazeTarget,
  }) : undefined;
  const contact = choreography?.gesture === "vanakkam"
    ? smoothstep(0, .17, sampleVanakkam(choreography.gestureTime / choreography.gestureDuration,
      choreography.gestureStrength).close) : 0;
  const grip = cue.mode ? Math.max(0, ...run.accessories.filter(({ anchor }) => anchor.space === "hand")
    .map((accessory) => sampleAccessory(accessory, seconds)?.opacity ?? 0)) : 0;
  return {
    ...first.props, cues: run.cues, accessories: run.accessories, appearance: run.appearance,
    idleIntensity: 0.16,
    placement: { ...cue.props.placement, position, scale },
    walk,
    continuous: cue.mode ? { richness, contact: Math.max(contact, grip) } : undefined,
    facePose: sampleTrackFace(cue, sourceFrame, format.fps),
  };
}
