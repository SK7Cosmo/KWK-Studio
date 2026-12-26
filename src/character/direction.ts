import type {ChoreographyNarration} from "../mascot/mascot-choreography.ts";
import type {MascotScenePlan} from "../mascot/mascot-production.ts";
import {secondsToFrames} from "../utils/video.ts";
import {directArtifact, type Artifact, type DirectedArtifact} from "./artifacts.ts";
import {intersects, layoutKamala, type Staging, type Viewport} from "./presentation.ts";

export type Narration = Pick<ChoreographyNarration, "scenes"> & Partial<Pick<ChoreographyNarration, "subScenes">>;
export type Format = Viewport & {fps: number};
export type Direction =
  | {role: "absent"}
  | (Staging & {
    role: "presenter" | "companion" | "reaction";
    /** Seconds inside the selected scene or phrase. Omit duration to use the remainder. */
    at?: number;
    duration?: number;
    entry?: "cut" | "fade" | "settle";
    exit?: "cut" | "fade";
    enterSeconds?: number;
    exitSeconds?: number;
    artifact?: Artifact;
  });

type Decision = {
  /** Editorial reason, including the intended emotion or attention target. */
  purpose: string;
  direction: Direction;
};
export type SceneDirection = {
  protectedAreas?: MascotScenePlan["protectedAreas"];
  attention?: "information" | "shared" | "emotion";
  tone?: "serious" | "safety" | "playful" | "warm" | "neutral";
} & (Decision & {beats?: never} | {beats: readonly (Decision & {cueId: string})[]; direction?: never});

export type EpisodeDirection = Readonly<Record<string, SceneDirection>>;
export type Performance = {
  id: string;
  purpose: string;
  role: Exclude<Direction["role"], "absent">;
  from: number;
  durationInFrames: number;
  enterFrames: number;
  exitFrames: number;
  settle: boolean;
  layout: ReturnType<typeof layoutKamala>;
  artifact?: DirectedArtifact;
};

const finite = Number.isFinite;
const text = (value: string) => typeof value === "string" && !!value.trim();

function compileDecision(decision: Decision, id: string, start: number, end: number, origin: number,
  scene: SceneDirection, format: Format, findings: string[]): Performance | null {
  const {direction: cue, purpose} = decision;
  if (!text(purpose) || !cue || typeof cue !== "object") throw new Error(`${id}: record the storyboard purpose and character decision`);
  if (cue.role === "absent") {
    if (Object.keys(cue).some(key => key !== "role")) throw new Error(`${id}: absent beat cannot have artwork`);
    return null;
  }
  if (!["presenter", "companion", "reaction"].includes(cue.role)) throw new Error(`${id}: unknown character role`);
  if ((cue.entry !== undefined && !["cut", "fade", "settle"].includes(cue.entry))
    || (cue.exit !== undefined && !["cut", "fade"].includes(cue.exit))) throw new Error(`${id}: invalid transition`);

  const at = cue.at ?? 0;
  const duration = cue.duration ?? end - start - at;
  const enter = cue.enterSeconds ?? (cue.entry && cue.entry !== "cut" ? .45 : 0);
  const exit = cue.exitSeconds ?? (cue.exit === "fade" ? .35 : 0);
  if (![at, duration, enter, exit].every(finite) || at < 0 || duration <= 0
    || start + at + duration > end + 1e-9 || enter < 0 || exit < 0 || enter + exit > duration
    || (cue.entry === "cut" && enter > 0) || (cue.exit === "cut" && exit > 0)) {
    throw new Error(`${id}: invalid character window or transitions outside the approved cue`);
  }
  const frame = (s: number) => secondsToFrames(s, format.fps);
  const first = frame(start + at);
  const last = frame(start + at + duration);
  const enterFrames = frame(enter);
  const exitFrames = frame(exit);
  const durationInFrames = last - first;
  if (duration * format.fps < 1 - 1e-9 || durationInFrames <= enterFrames + exitFrames)
    throw new Error(`${id}: no readable hold at this FPS`);

  const layout = layoutKamala(cue, format);
  const areas = (scene.protectedAreas ?? []).map(area => {
    const {x, y, width, height} = area;
    if (!text(area.id) || ![x, y, width, height].every(finite)
      || !(x >= 0 && y >= 0 && width > 0 && height > 0 && x + width <= 1 && y + height <= 1))
      throw new Error(`${id}: invalid protected area`);
    const bounds = {x: x * format.width, y: y * format.height, width: width * format.width, height: height * format.height};
    if (intersects(layout.bounds, bounds)) throw new Error(`${id}: Kamala covers ${area.id}`);
    return bounds;
  });
  const artifact = cue.artifact && directArtifact(cue.artifact, layout, format,
    {at: enter, duration: duration - enter - exit}, areas, id);
  if (artifact && (artifact.duration * format.fps < 2 || frame(artifact.at + artifact.duration) <= frame(artifact.at)))
    throw new Error(`${id}: artifact needs at least two frames to appear`);

  // Review findings never rewrite the editor's approved choice.
  if (scene.attention === "information" && cue.type === "expression")
    findings.push(`${id}: confirm the portrait leaves reading space for the primary information.`);
  if (["safety", "serious"].includes(scene.tone ?? "") && cue.artifact?.kind === "confetti")
    findings.push(`${id}: review celebration against the warning or serious tone.`);
  if (artifact && artifact.duration < .8) findings.push(`${id}: check the short artifact hold while listening.`);

  return {id, purpose, role: cue.role, from: first - origin, durationInFrames,
    enterFrames, exitFrames, settle: cue.entry === "settle", layout, artifact};
}

/** Compile against the listening export once. All output frames are relative to their scene. */
export function compileCharacterDirection(plan: EpisodeDirection, narration: Narration, format: Format) {
  if (![format.width, format.height].every(v => Number.isFinite(v) && v > 0)) throw new Error("Invalid frame size");
  if (!Number.isFinite(format.fps) || format.fps <= 0) throw new Error("Expected a positive FPS");
  const scenes = new Map<string, Performance[]>();
  const findings: string[] = [];
  for (const {id, startSeconds, endSeconds} of narration.scenes) {
    if (!text(id) || scenes.has(id) || !finite(startSeconds) || !finite(endSeconds)
      || startSeconds < 0 || endSeconds <= startSeconds) throw new Error(`Invalid or duplicate scene: ${id}`);
    const track: Performance[] = [];
    scenes.set(id, track);
    if (!Object.hasOwn(plan, id)) continue;
    const scene = plan[id];
    if (!scene || typeof scene !== "object") throw new Error(`${id}: expected storyboard direction data`);
    const origin = secondsToFrames(startSeconds, format.fps);

    function add(decision: Decision, ref: string, start: number, end: number) {
      const performance = compileDecision(decision, ref, start, end, origin, scene, format, findings);
      if (performance) track.push(performance);
    }
    if (scene.beats === undefined) {
      add(scene, id, startSeconds, endSeconds);
      continue;
    }
    if (scene.direction !== undefined || !Array.isArray(scene.beats) || !scene.beats.length)
      throw new Error(`${id}: choose one scene direction or a nonempty list of phrase decisions`);
    const seen = new Set<string>();
    const phrases = narration.subScenes?.filter(cue => cue.sceneId === id) ?? [];
    const readingHolds: {from: number; end: number; cueId: string}[] = [];
    for (const beat of scene.beats) {
      const matches = phrases.filter(cue => cue.cueId === beat.cueId);
      const cue = matches[0];
      if (matches.length !== 1 || !text(beat.cueId) || seen.has(beat.cueId) || !text(cue.phrase)
        || !(cue.startMs >= startSeconds * 1000 - 1e-6 && cue.endMs <= endSeconds * 1000 + 1e-6
          && cue.startMs < cue.endMs)) throw new Error(`${id}: missing, duplicate or invalid narration cue ${beat.cueId}`);
      seen.add(beat.cueId);
      const start = cue.startMs / 1000;
      const end = cue.endMs / 1000;
      if (beat.direction?.role === "absent") {
        readingHolds.push({from: secondsToFrames(start, format.fps) - origin,
          end: secondsToFrames(end, format.fps) - origin, cueId: beat.cueId});
      }
      add(beat, `${id}/${beat.cueId}`, start, end);
    }
    track.sort((a, b) => a.from - b.from);
    for (const gap of readingHolds) {
      if (track.some(row => row.from < gap.end && row.from + row.durationInFrames > gap.from))
        throw new Error(`${id}/${gap.cueId}: a performance overlaps an approved absence`);
    }
    for (let i = 1; i < track.length; i++) {
      if (track[i].from < track[i - 1].from + track[i - 1].durationInFrames)
        throw new Error(`${track[i].id}: overlapping Kamala appearances`);
    }
  }
  for (const key of Object.keys(plan)) if (!scenes.has(key)) throw new Error(`Unknown storyboard scene: ${key}`);
  return {scenes, findings};
}
