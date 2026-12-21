import { useMemo } from "react";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { choreographyArtifacts } from "./mascot-presets";
import { refinedHandPosePack } from "./mascot-hand-pose-pack";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { sampleMascotRun, validateMascotPlan, validateMascotTrack, type MascotScenePlan } from "./mascot-production";
import type { MascotDesign } from "./mascot-redesign";
import type { MascotLighting } from "./mascot-scene";
import { secondsToFrames } from "../utils/video";

type LayerAppearance = {
  design?: MascotDesign;
  artworkPack?: "cinematic-v1";
  cinematicPolish?: boolean;
  lighting?: Omit<MascotLighting, "shadow">;
};

/** The single-plan form uses scene-local time. The track form uses source time. */
export function MascotCueLayer(props: LayerAppearance & (
  { plan: MascotScenePlan; plans?: never } | { plans: readonly MascotScenePlan[]; plan?: never }
)) {
  if (props.plans) return <MascotTrack {...props} plans={props.plans} />;
  return props.plan.cues.some(({ continuation, move, enter, exit, mode, modularGesture, effect }) =>
    continuation || move || enter || exit || mode || modularGesture || (effect && Object.hasOwn(choreographyArtifacts, effect.kind)))
    ? <MascotTrack {...props} plans={[props.plan]} startSeconds={props.plan.scene.startSeconds} />
    : <ScenePerformances {...props} plan={props.plan} />;
}

function ScenePerformances({ plan, ...appearance }: LayerAppearance & { plan: MascotScenePlan }) {
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const review = useMemo(() => validateMascotPlan(plan, { width, height, fps }, durationInFrames),
    [plan, width, height, fps, durationInFrames]);
  if (review.issues.length) throw new Error(review.issues.join("\n"));
  return review.performances.map(({ id, from, durationInFrames: frames, props }) =>
    <Sequence key={id} name={id} from={from} durationInFrames={frames} layout="none">
      <KWKCh001Mascot {...props} {...appearance} />
    </Sequence>
  );
}

type Run = ReturnType<typeof validateMascotTrack>["runs"][number];

function TrackPerformance({ run, ...appearance }: LayerAppearance & { run: Run }) {
  const frame = useCurrentFrame();
  const format = useVideoConfig();
  const props = sampleMascotRun(run, frame, format);
  return <KWKCh001Mascot {...props} {...appearance} modularHandPack={props.modularGesture ? refinedHandPosePack : undefined} />;
}

function MascotTrack({ plans, startSeconds, ...appearance }: LayerAppearance & {
  plans: readonly MascotScenePlan[]; startSeconds?: number;
}) {
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const { issues, runs } = useMemo(() => validateMascotTrack(plans, { width, height, fps }),
    [plans, width, height, fps]);
  if (issues.length) throw new Error(issues.join("\n"));
  if (appearance.design === "v01" && runs.some((run) => run.performances.some(({ props }) => props.modularGesture))) {
    throw new Error("Modular choreography requires the v02 design.");
  }
  if (runs.some((run) => run.accessories.some(({ inspect }) => inspect))
    && (appearance.artworkPack !== "cinematic-v1" || appearance.design === "v01")) {
    throw new Error("Live-lens inspection requires v02 with the cinematic-v1 artwork pack.");
  }
  const origin = secondsToFrames(startSeconds ?? 0, fps);
  if (startSeconds !== undefined && secondsToFrames(plans[0].scene.endSeconds, fps) - origin !== durationInFrames) {
    throw new Error("Narration window and containing scene sequence must span the same positive number of frames.");
  }
  return runs.map((run) => <Sequence key={run.from} name={run.performances[0].id} from={run.from - origin}
    durationInFrames={run.durationInFrames} layout="none">
    <TrackPerformance run={run} {...appearance} />
  </Sequence>);
}
