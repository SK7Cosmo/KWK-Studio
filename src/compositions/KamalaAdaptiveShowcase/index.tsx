import {
  AbsoluteFill, Composition, Img, registerRoot, Sequence, staticFile, useVideoConfig,
} from "remotion";
import {secondsToFrames, videoConfig} from "../../utils/video";
import {Kamala} from "./Kamala";
import {Recipe} from "./Recipe";
import {storyboard, durationSeconds, type Beat} from "./storyboard";

const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");
const table = staticFile("episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png");

function KitchenShot({beat, duration}: {beat: Beat; duration: number}) {
  const room = ["kitchen", "guests", "finish"].includes(beat.scene);
  const closing = beat.scene === "finish" || beat.scene === "guests";
  const edge = 924;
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
    <Kamala cue={beat.kamala} duration={duration} edge={edge} />
    <Img src={table} style={{position: "absolute", width: 2672, left: -376,
      top: edge - Math.round(2672 * 337 / 1672)}} />
    <Recipe beat={beat} />
  </AbsoluteFill>;
}

export function KamalaAdaptiveShowcase() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill>
    {storyboard.map((beat, i) => {
      const end = storyboard[i + 1]?.at ?? durationSeconds;
      const from = secondsToFrames(beat.at, fps);
      return <Sequence key={beat.at} name={beat.kamala.trigger} from={from}
        durationInFrames={secondsToFrames(end, fps) - from}>
        <KitchenShot beat={beat} duration={end - beat.at} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

registerRoot(() => <Composition id="KamalaAdaptiveShowcase" component={KamalaAdaptiveShowcase}
  {...videoConfig("landscape", durationSeconds)} />);
