import { validateMascotTrack, type MascotPerformanceCue, type MascotScenePlan } from "./mascot-production.ts";

type Format = Parameters<typeof validateMascotTrack>[1];
type Scene = MascotScenePlan["scene"];
type SubScene = { sceneId: string; cueId: string; startMs: number; endMs: number; phrase: string };
export type ChoreographyNarration = { scenes: readonly Scene[]; subScenes: readonly SubScene[] };

type Direction = {
  cueId: string;
  /** Optional storyboard shot ID when distinct from the semantic subscene cue ID. */
  shotId?: string;
  purpose: string;
  notes?: string;
  proposedArtifact?: string;
};

type PerformanceDirection = Direction & {
  decision: "perform" | "rest";
  status: "planned" | "implemented" | "visually-verified";
  /** Source revision or render path and range. */
  evidence?: string;
  performance: MascotPerformanceCue & Required<Pick<MascotPerformanceCue, "duration" | "position" | "scale">>;
  protectedAreas?: MascotScenePlan["protectedAreas"];
};

export type ChoreographyPlan = {
  schemaVersion: 1;
  /** All semantic cues are reviewed, including beats given to primary artwork. */
  beats: readonly (PerformanceDirection | (Direction & { decision: "absent" }))[];
};

const isObject = (value: unknown) => value !== null && typeof value === "object" && !Array.isArray(value);
const hasText = (value: unknown) => typeof value === "string" && value.trim().length > 0;

/** Uses source-clock semantic cue bounds and the production runtime's exact frame compilation. */
export function reviewChoreography(plan: ChoreographyPlan, narration: ChoreographyNarration, format: Format) {
  const issues: string[] = [];
  const plans: MascotScenePlan[] = [];
  const sourceCues = new Map<string, SubScene>();
  const seen = new Set<string>();
  const performanceIds = new Set<string>();
  const scenes = new Map<string, Scene>();
  const directions = new Map<string, ChoreographyPlan["beats"][number]>();

  if (plan?.schemaVersion !== 1 || !Array.isArray(plan.beats) || !Array.isArray(narration?.scenes)
    || !Array.isArray(narration?.subScenes)) {
    return { issues: ["Expected choreography schemaVersion 1, beats, narration scenes and semantic subScenes."], plans: [], beats: [], findings: [] };
  }

  for (const scene of narration.scenes) {
    if (!hasText(scene?.id) || !Number.isFinite(scene.startSeconds) || !Number.isFinite(scene.endSeconds)
      || scene.startSeconds < 0 || scene.startSeconds >= scene.endSeconds || scenes.has(scene.id)) {
      issues.push("Narration has invalid or duplicate scene bounds.");
      continue;
    }
    scenes.set(scene.id, scene);
  }
  for (const cue of narration.subScenes) {
    const scene = scenes.get(cue?.sceneId);
    if (!scene || !hasText(cue.cueId) || !hasText(cue.phrase) || sourceCues.has(cue.cueId)
      || !Number.isFinite(cue.startMs) || !Number.isFinite(cue.endMs) || cue.endMs <= cue.startMs
      || cue.startMs / 1000 < scene.startSeconds - 1e-9 || cue.endMs / 1000 > scene.endSeconds + 1e-9) {
      issues.push(`Invalid or duplicate semantic narration cue "${cue?.cueId}".`);
      continue;
    }
    sourceCues.set(cue.cueId, cue);
  }
  for (const scene of scenes.values()) {
    if (![...sourceCues.values()].some((cue) => cue.sceneId === scene.id)) issues.push(`${scene.id}: Missing semantic cues.`);
  }
  if (!scenes.size) issues.push("Narration requires at least one scene.");

  for (const beat of plan.beats as ChoreographyPlan["beats"]) {
    const cue = sourceCues.get(beat?.cueId);
    if (!cue || seen.has(cue.cueId)) {
      issues.push(`Unknown or duplicate choreography cue "${beat?.cueId}".`);
      continue;
    }
    seen.add(cue.cueId);
    directions.set(cue.cueId, beat);
    if (!hasText(beat.purpose) || (beat.shotId !== undefined && !hasText(beat.shotId))
      || (beat.notes !== undefined && !hasText(beat.notes))
      || (beat.proposedArtifact !== undefined && !hasText(beat.proposedArtifact))) {
      issues.push(`${cue.cueId}: Write the purpose and complete any optional notes, shot ID or artifact proposal.`);
    }
    if (beat.decision === "absent") {
      if ("performance" in beat || "status" in beat || "evidence" in beat) issues.push(`${cue.cueId}: Absent beats cannot have a performance or render status.`);
      continue;
    }
    if (beat.decision !== "perform" && beat.decision !== "rest") {
      issues.push(`${cue.cueId}: Choose perform, rest or absent.`);
      continue;
    }
    const { performance, status, evidence } = beat;
    if (!["planned", "implemented", "visually-verified"].includes(status)
      || status !== "planned" && !hasText(evidence)) {
      issues.push(`${cue.cueId}: Record a valid implementation status and evidence for implemented or verified work.`);
    }
    if (!isObject(performance) || !hasText(performance.id) || performanceIds.has(performance.id)
      || !Number.isFinite(performance.at) || !Number.isFinite(performance.duration)
      || !Number.isFinite(performance.scale) || !isObject(performance.position)) {
      issues.push(`${cue.cueId}: Provide a unique performance ID, offset, duration, position and scale.`);
      continue;
    }
    performanceIds.add(performance.id);
    const scene = scenes.get(cue.sceneId)!;
    const start = scene.startSeconds + performance.at;
    if (start < cue.startMs / 1000 - 1e-9 || start + performance.duration > cue.endMs / 1000 + 1e-9) {
      issues.push(`${cue.cueId}: Performance must stay inside its source narration cue.`);
    }
    plans.push({ scene, protectedAreas: beat.protectedAreas, cues: [performance] });
  }
  for (const cue of sourceCues.values()) {
    if (!seen.has(cue.cueId)) issues.push(`${cue.cueId}: Review this narration cue and record perform, rest or absent.`);
  }

  const track = issues.length ? { issues: [], runs: [] } : validateMascotTrack(plans, format);
  issues.push(...track.issues);
  const compiled = new Map(track.runs.flatMap((run) => run.performances).map((cue) => [cue.id, cue]));
  const findings: { cueId: string; message: string }[] = [];
  const combinations = new Map<string, string[]>();
  const beats = [...sourceCues.values()].sort((a, b) => a.startMs - b.startMs).map((cue) => {
    const direction = directions.get(cue.cueId);
    const base = { ...cue, direction };
    if (!direction || direction.decision === "absent") return base;
    const item = compiled.get(direction.performance?.id);
    if (!item) return base;
    const { props, move, from, durationInFrames } = item;
    const gesture = props.modularGesture?.id ?? props.cues[0]?.gesture ?? "none";
    const expression = props.acting?.emotion ?? item.emotion;
    const accessories = props.accessories.filter(({ kind }) => kind === "magnifier").map(({ kind }) => kind);
    const artifacts = props.accessories.filter(({ kind }) => kind !== "magnifier").map(({ kind }) => kind);
    const duration = durationInFrames / format.fps;
    const activeGesture = gesture !== "none" && gesture !== "G14";
    if (direction.decision === "rest" && (activeGesture || move || accessories.length || artifacts.length)) {
      issues.push(`${cue.cueId}: A rest cue must settle without gestures, travel, props or artifacts.`);
    }
    if (direction.decision === "perform") {
      const combination = [gesture, expression, ...accessories, ...artifacts].join(" + ");
      const uses = combinations.get(combination) ?? [];
      uses.push(cue.cueId);
      combinations.set(combination, uses);
    }
    if (!move && duration > 3 && (!activeGesture || (props.modularGesture?.hold ?? 0) > 3)) {
      findings.push({ cueId: cue.cueId, message: "Review the long still appearance or hold against the narration." });
    }
    if (artifacts.length && props.accessories.some((asset) => asset.duration > 3)) {
      findings.push({ cueId: cue.cueId, message: "Review the sustained artifact for visual clutter." });
    }
    if (activeGesture && props.placement.scale < mascotScaleForDetail) {
      findings.push({ cueId: cue.cueId, message: "Check hand readability at episode viewing size." });
    }
    return { ...base, utilization: {
      expression, gesture, accessories, artifacts, move, from, durationInFrames,
      startSeconds: from / format.fps, endSeconds: (from + durationInFrames) / format.fps,
    } };
  });
  return {
    issues, plans: issues.length ? [] : plans, beats, findings,
    repeatedCombinations: [...combinations].filter(([, cueIds]) => cueIds.length > 1).map(([combination, cueIds]) => ({ combination, cueIds })),
    scenes: [...scenes.keys()].map((id) => ({
      id, decisions: beats.filter((beat) => beat.sceneId === id).map(({ cueId, direction }) => ({ cueId, decision: direction?.decision })),
    })),
  };
}

// Advisory only. The established EP04 supporting scale was .59.
const mascotScaleForDetail = .59;
