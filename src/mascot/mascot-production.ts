import type { MascotAccessory } from "./mascot-accessories.ts";
import { isMascotEmotion, MAX_ACTING_INTENSITY, type MascotActing, type MascotEmotion } from "./mascot-acting.ts";
import type { MascotGestureName, Vec2 } from "./mascot-animation.ts";
import { mascotCapabilities, mascotPresets, type MascotPresetName } from "./mascot-presets.ts";
import registry from "./mascot-registry.json" with { type: "json" };
import { groundPlacement, mascotSilhouette, type MascotSceneCue } from "./mascot-scene.ts";
import { secondsToFrames } from "../utils/video.ts";

type Rect = { x: number; y: number; width: number; height: number };
type Format = { width: number; height: number; fps: number };
type AccessoryName = keyof typeof mascotCapabilities.accessories;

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
  /** Opt into facial performance, defaulting to the preset's emotion. */
  acting?: MascotActing;
  /** Null disables the preset's accessory. Book artwork is added outside this layer. */
  accessory?: Exclude<AccessoryName, "book"> | null;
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
const cueFields = ["id", "at", "duration", "preset", "position", "scale", "orientation", "gaze", "pointAt", "intensity", "gestureAt", "gesture", "gestureDuration", "accessory", "acting"];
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
  const fields = ["emotion", "from", "intensity", "onset", "hold", "release"];
  requireValue(Object.keys(raw).every((key) => fields.includes(key)), "Unsupported acting field.");
  const { emotion = fallback, from, intensity, onset, hold, release } = raw;
  requireValue(isMascotEmotion(emotion) && (from === undefined || isMascotEmotion(from)), "Unsupported acting emotion.");
  const acting: MascotActing = { emotion, from };
  if (intensity !== undefined) acting.intensity = fieldNumber(intensity, "acting.intensity", 0, MAX_ACTING_INTENSITY);
  if (onset !== undefined) acting.onset = fieldNumber(onset, "acting.onset", 0, seconds);
  if (hold !== undefined) acting.hold = fieldNumber(hold, "acting.hold", 0, seconds);
  if (release !== undefined) acting.release = fieldNumber(release, "acting.release", 0, seconds);
  requireValue((acting.onset ?? 0) + (acting.hold ?? 0) + (acting.release ?? 0) <= seconds + 1e-9,
    "Explicit acting phases must fit the cue duration.");
  return acting;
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
  const accessory = raw.accessory === undefined ? ("accessory" in preset ? preset.accessory : null) : raw.accessory;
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
  const requestedGesture = raw.gesture ?? presetGesture;
  requireValue(raw.gesture !== null && typeof requestedGesture === "string"
    && mascotCapabilities.gestures.some((name) => name === requestedGesture),
  `Unsupported gesture "${requestedGesture}".`);
  const gesture = requestedGesture as MascotGestureName;
  requireValue(!target || gesture === "point", "pointAt requires a pointing performance.");
  requireValue(gesture !== "point" || target, "A pointing performance requires pointAt.");
  requireValue(!accessoryRule || accessoryRule.gestures.includes(gesture),
    `${accessoryName} is incompatible with the ${gesture} gesture.`);
  const gazeTarget = raw.gaze === undefined ? target : point(raw.gaze, "gaze");
  const held = accessoryRule && accessoryRule.mode === "held";
  const holdSize = held ? mascotCapabilities.accessories.magnifier.size : 0;
  // Include the held silhouette, idle/gesture movement and unrotated scene effects.
  const halfWidth = (mascotSilhouette.side + (held ? 85 : 0)) * scale;
  const above = mascotSilhouette.aboveGround * scale;
  const below = (mascotSilhouette.belowGround + (held ? 70 : 0)) * scale;
  const safeArea = {
    x: safeMargins.horizontal, y: safeMargins.vertical,
    width: 1 - 2 * safeMargins.horizontal, height: 1 - 2 * safeMargins.vertical,
  };
  const checkBounds = (bounds: Rect, name: string) => {
    requireValue(contains(safeArea, bounds), `${name} would clip or violate the video safe area. Move it inward or reduce scale.`);
    const obstruction = protectedAreas.find((area) => overlaps(area, bounds));
    requireValue(!obstruction, `${name} overlaps protected area "${obstruction?.id}".`);
  };
  checkBounds({
    x: position.x - halfWidth / width, y: position.y - above / height,
    width: 2 * halfWidth / width, height: (above + below) / height,
  }, held ? "Mascot and held magnifier" : "Mascot");
  const cueSeconds = durationInFrames / fps;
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
    transition: Math.min(0.26, gestureDuration / 3),
  }];
  const accessories: MascotAccessory[] = [];
  if (held) {
    const targetRef = target && ground.unproject(target);
    const shoulderMidpoint = (registry.rig.arms.L.shoulder.x + registry.rig.arms.R.shoulder.x) / 2;
    const side = targetRef && targetRef.x < shoulderMidpoint ? "R" : "L";
    accessories.push({ id, kind: "magnifier", anchor: { space: "hand", side }, size: holdSize, at: 0, duration: cueSeconds });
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
  return {
    id, from, durationInFrames,
    interaction: held ? (target ? "hold-and-point" : "hold") : gesture === "point" ? "point" : accessoryName ? "scene-effect" : "none",
    props: {
      placement, expression: preset.expression, intensity, idleIntensity: 0.18 * intensity,
      ...(acting && { acting }),
      gazeTarget, cues, accessories, appearance: { enter: { duration: fade }, exit: { duration: fade } },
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
  const { pointAt, gestureAt: _gestureAt, gesture: _gesture, gestureDuration: _gestureDuration, ...base } = cue;
  return { ...base, preset, duration: cue.duration ?? original.seconds, accessory: null,
    ...(preset === "explanation" ? { pointAt } : {}) };
}
