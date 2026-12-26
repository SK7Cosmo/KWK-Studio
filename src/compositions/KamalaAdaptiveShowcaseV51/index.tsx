import {
  AbsoluteFill, Composition, Img, registerRoot, Sequence, staticFile, useVideoConfig,
} from "remotion";
import {secondsToFrames, videoConfig} from "../../utils/video";
import {Kamala} from "../KamalaAdaptiveShowcase/Kamala";
import {Recipe} from "../KamalaAdaptiveShowcase/Recipe";
import {storyboard, durationSeconds, type Beat} from "../KamalaAdaptiveShowcase/storyboard";

const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");
const table = staticFile("episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png");

const counterEdge = 924;
const portraitWidth = 640;

// Keep the marks on the clear wall above the tiles. Confetti needs enough
// horizontal spread to fall outside the glasses throughout its arc.
function resizePortrait(beat: Beat): Beat {
  const cue = beat.kamala;
  if (cue.role !== "presenter" && cue.role !== "reaction") return beat;
  const scale = portraitWidth / 320;
  if (!cue.accent) return {...beat, kamala: {...cue, scale}};

  const {accent} = cue;
  const confetti = accent.kind === "confetti";
  const size = Math.round(accent.size * portraitWidth / 912);
  return {...beat, kamala: {
    ...cue,
    scale,
    accent: {
      ...accent,
      x: beat.scene === "guests" ? 846 : accent.x,
      size: confetti ? 960 : size,
    },
  }};
}

function KitchenShot({beat, duration}: {beat: Beat; duration: number}) {
  const room = ["kitchen", "guests", "finish"].includes(beat.scene);
  const closing = beat.scene === "finish" || beat.scene === "guests";
  return <AbsoluteFill style={{overflow: "hidden", background: "#fcf1d8"}}>
    {room ? <>
      <Img src={kitchen} style={{position: "absolute", width: 2496, left: -485, top: -62}} />
      <AbsoluteFill style={{background: closing
        ? "linear-gradient(90deg, transparent 14%, #2b15094d 37%, #261609ea 69%, #291407e8)"
        : "radial-gradient(ellipse at 50% 45%, #f2be6433, #30180866)"}} />
    </> : <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 46% 22%, #fffcf1, #f8e6c9 90%)",
      borderTop: "16px solid #11524c",
    }}>
      <div style={{borderTop: "5px solid #cb8a39", marginTop: 8}} />
    </AbsoluteFill>}
    <Kamala cue={beat.kamala} duration={duration} edge={counterEdge} />
    <Img src={table} style={{position: "absolute", width: 2672, left: -376,
      top: counterEdge - Math.round(2672 * 337 / 1672)}} />
    <Recipe beat={beat} />
  </AbsoluteFill>;
}

export function KamalaAdaptiveShowcaseV51() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill>
    {storyboard.map((beat, i) => {
      const end = storyboard[i + 1]?.at ?? durationSeconds;
      const from = secondsToFrames(beat.at, fps);
      return <Sequence key={beat.at} name={beat.kamala.trigger} from={from}
        durationInFrames={secondsToFrames(end, fps) - from}>
        <KitchenShot beat={resizePortrait(beat)} duration={end - beat.at} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

registerRoot(() => <Composition id="KamalaAdaptiveShowcaseV51" component={KamalaAdaptiveShowcaseV51}
  {...videoConfig("landscape", durationSeconds)} />);
