import { useMemo } from "react";
import { Sequence, useVideoConfig } from "remotion";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { validateMascotPlan, type MascotScenePlan } from "./mascot-production";
import type { MascotDesign } from "./mascot-redesign";
import type { MascotLighting } from "./mascot-scene";

/** Mount inside the narration-aligned scene Sequence, over artwork and below captions. */
export function MascotCueLayer({ plan, lighting, design }: {
  plan: MascotScenePlan;
  design?: MascotDesign;
  lighting?: Omit<MascotLighting, "shadow">;
}) {
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const review = useMemo(() => validateMascotPlan(plan, { width, height, fps }, durationInFrames),
    [plan, width, height, fps, durationInFrames]);
  if (review.issues.length) throw new Error(review.issues.join("\n"));
  return review.performances.map(({ id, from, durationInFrames: frames, props }) =>
    <Sequence key={id} name={id} from={from} durationInFrames={frames} layout="none">
      <KWKCh001Mascot {...props} design={design} lighting={lighting} />
    </Sequence>
  );
}
