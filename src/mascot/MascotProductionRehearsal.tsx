import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { FilterCoffeeSet } from "../illustrations/FilterCoffeeSet";
import { MascotCueLayer } from "./MascotCueLayer";
import { mascotRehearsal } from "./mascot-rehearsal";

export function MascotProductionRehearsal() {
  const { fps, width, height } = useVideoConfig();
  const portrait = height > width;
  const { artwork, caption, scenes } = mascotRehearsal(portrait ? "portrait" : "landscape", fps);
  return <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 45% 58%, #345260, #122830 75%)", color: "#fff4dc",
  }}>
    {scenes.map(({ scene, from, durationInFrames, plan }) =>
      <Sequence key={scene.id} name={scene.title} from={from} durationInFrames={durationInFrames}>
        <div style={{
          position: "absolute", left: artwork.x * width, top: artwork.y * height,
          width: artwork.width * width, height: artwork.height * height, overflow: "hidden",
          borderRadius: 26, border: "2px solid #82aba6", background: "linear-gradient(150deg,#24484d,#132c33)",
          boxSizing: "border-box",
        }}>
          <div style={{ position: "absolute", top: "8%", left: "8%", font: `${portrait ? 50 : 55}px Georgia, serif` }}>
            {scene.title}
          </div>
          <svg viewBox="0 0 500 370" width="100%" height="82%" style={{ position: "absolute", bottom: 0 }} aria-hidden>
            <FilterCoffeeSet position={portrait ? [315, 255] : [250, 213]} material="polishedBrass" steamIntensity={0.3} />
          </svg>
        </div>
        <MascotCueLayer design="v01" plan={plan} lighting={{ saturation: 0.9, key: { color: "#9bd8d0", from: "left", opacity: 0.24 } }} />
        <div style={{
          position: "absolute", left: caption.x * width, top: caption.y * height,
          width: caption.width * width, height: caption.height * height,
          display: "grid", placeItems: "center", font: `500 ${portrait ? 40 : 34}px Segoe UI, sans-serif`,
        }}>{scene.line}</div>
      </Sequence>
    )}
  </AbsoluteFill>;
}
