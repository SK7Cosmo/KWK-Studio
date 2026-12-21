import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { secondsToFrames } from "../utils/video";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { gestureBeatSeconds, gestureCloseupBeats, gestureHeartBeats, gestureMasterBeats, gesturePortraitBeats,
  gestureShowcaseBeats, gestureTimecode } from "./mascot-gesture-review";
import { g03HandPack } from "./mascot-heart-pack";
import { refinedHandPosePack } from "./mascot-hand-pose-pack";
import { sampleModularGesture } from "./mascot-gestures";
import { registerContactArms, resolveHandPlates, type ModularHandPack } from "./mascot-hand-plates";

const closeupFocus = [
  { x: .50, y: .61 }, { x: .50, y: .63 }, { x: .24, y: .51 },
] as const;

export function MascotGestureReview({ view = "showcase", handPack = view === "heart" ? g03HandPack : refinedHandPosePack }: {
  view?: "master" | "showcase" | "portrait" | "closeups" | "heart"; handPack?: ModularHandPack;
}) {
  const { fps, width, height } = useVideoConfig();
  const beats = view === "master" ? gestureMasterBeats : view === "heart" ? gestureHeartBeats
    : view === "portrait" ? gesturePortraitBeats : view === "closeups" ? gestureCloseupBeats : gestureShowcaseBeats;
  const portrait = width < height;
  const segment = secondsToFrames(gestureBeatSeconds, fps);
  return (
    <AbsoluteFill style={{ background: "#eceae5", color: "#292522", fontFamily: "Arial, sans-serif" }}>
      {beats.map(({ key, title, note, cue, emotion, accessories, mirrored, detail, episodeScale }, index) => {
        const closeup = view === "closeups" || detail;
        const focus = detail ? { x: .5, y: .62 }
          : view === "closeups" ? closeupFocus[index] : { x: .5, y: portrait ? .64 : .62 };
        const sample = sampleModularGesture(cue, 1.75, accessories);
        const plates = resolveHandPlates(sample, handPack);
        const pending = sample.arms && (!plates.L && !plates.R || !registerContactArms(sample, plates));
        return (
          <Sequence name={title} key={key} from={index * segment} durationInFrames={segment}>
            <KWKCh001Mascot design="v02" artworkPack="cinematic-v1" cinematicPolish
              modularGesture={cue} modularHandPack={handPack} acting={{ emotion, intensity: .8 }} actingAt={.18}
              accessories={accessories} idleIntensity={.18} steam={.35}
              scale={episodeScale ?? (closeup ? 2.85 : portrait ? 1.17 : 1.18)}
              focus={focus}
              placement={mirrored ? { orientation: "mirrored" } : undefined} />
            <div style={{ position: "absolute", left: portrait ? 58 : 76, top: portrait ? 185 : 62,
              ...(closeup ? { background: "#eceae5", padding: "12px 18px", borderRadius: 8 } : {}) }}>
              <div style={{ fontSize: 27, fontWeight: 700, color: "#6a594b", marginBottom: 11 }}>{note}</div>
              <div style={{ fontSize: portrait ? 58 : 48, fontWeight: 600 }}>{title}</div>
              {view === "master" && <div style={{ marginTop: 16, fontSize: 24, fontVariantNumeric: "tabular-nums" }}>
                {gestureTimecode(index * segment, fps)}
              </div>}
              {pending && <p style={{ fontSize: 26 }}>Awaiting hand artwork</p>}
            </div>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
