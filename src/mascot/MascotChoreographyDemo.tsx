import { useMemo } from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { secondsToFrames } from "../utils/video";
import { MascotCueLayer } from "./MascotCueLayer";
import { reviewChoreography, type ChoreographyPlan } from "./mascot-choreography";
import narration from "./choreography-demo.narration.json";
import plan from "./choreography-demo.plan.json";

export const CHOREOGRAPHY_DEMO_ID = "KWK-Mascot-ChoreographyDemo";
export const CHOREOGRAPHY_DEMO_SECONDS = narration.scenes.at(-1)!.endSeconds;

const stages: Record<string, string> = {
  Gather: "Filter coffee", Compare: "Grind and filter", Brew: "Brew the coffee", Close: "The first cup",
};

function GrindDiagram({ large }: { large: boolean }) {
  return <svg width="380" height={large ? 190 : 120} viewBox="0 0 380 120" aria-hidden>
    <path d="M12 63H368" stroke="#38736b" strokeWidth="5" strokeDasharray="22 14" />
    {[48, 118, 186, 251, 322].map((x, index) => (
      <circle key={x} cx={x} cy={index % 2 ? 29 : 38} r={index % 2 ? 13 : 10} fill="#865f40" />
    ))}
    {[40, 90, 138, 288, 340].map((x, index) => (
      <circle key={x} cx={x} cy={77 + index % 3 * 12} r="4.5" fill="#865f40" />
    ))}
  </svg>;
}

export function MascotChoreographyDemo() {
  const { width, height, fps } = useVideoConfig();
  const review = useMemo(() => reviewChoreography(plan as ChoreographyPlan, narration, { width, height, fps }), [width, height, fps]);
  if (review.issues.length) throw new Error(review.issues.join("\n"));

  return <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 55% 31%, #f8f5e9, #e3e7d9)",
    color: "#243d39", fontFamily: "Georgia, serif",
  }}>
    <MascotCueLayer plans={review.plans} design="v02" artworkPack="cinematic-v1" cinematicPolish />
    {review.beats.map(({ cueId, sceneId, startMs, endMs, phrase, direction }) => {
      const start = secondsToFrames(startMs / 1000, fps);
      const end = secondsToFrames(endMs / 1000, fps);
      const centered = direction?.decision === "absent";
      const right = direction && direction.decision !== "absent" && direction.performance.position.x < .5;
      const compare = ["detail", "discovery", "explanation"].includes(cueId);
      return <Sequence key={cueId} name={cueId} from={start} durationInFrames={end - start} layout="none">
        <div style={{
          position: "absolute", top: "29%", width: centered ? "50%" : "36%",
          left: centered ? "25%" : right ? "54%" : "10%",
          textAlign: centered ? "center" : "left",
        }}>
          <div style={{
            color: "#38736b", font: "600 24px Arial, sans-serif",
            letterSpacing: 3, textTransform: "uppercase", marginBottom: 24,
          }}>{stages[sceneId]}</div>
          <div style={{ fontSize: 58, lineHeight: 1.12 }}>{phrase}</div>
          {compare && <div style={{ marginTop: cueId === "explanation" ? 78 : 24 }}><GrindDiagram large={centered} /></div>}
        </div>
      </Sequence>;
    })}
  </AbsoluteFill>;
}
