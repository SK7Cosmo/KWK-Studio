import {useCallback, useRef} from "react";
import {AbsoluteFill, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame} from "remotion";
import {videoConfig} from "../utils/video";
import {KamalaShowcase} from "./KamalaShowcase";

const portrait = staticFile("shared/kamala/expressions/expr_03_joyful.png");
const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");

// Diagnostic copy of the showcase's native-size canvas path. The unkeyed
// control isolates drawImage and the pixel round-trip from matte removal.
function CanvasSample({scale, keyed}: {scale: number; keyed: boolean}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useCallback((image: HTMLImageElement) => {
    const target = canvas.current!;
    target.width = image.naturalWidth;
    target.height = image.naturalHeight;
    const ctx = target.getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    const pixels = ctx.getImageData(0, 0, target.width, target.height);
    const rgb = pixels.data;
    if (keyed) {
      for (let i = 0; i < rgb.length; i += 4) {
        const distance = Math.max(Math.abs(rgb[i] - 224), Math.abs(rgb[i + 1] - 220), Math.abs(rgb[i + 2] - 211));
        rgb[i + 3] = (distance - 12) * 6;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }, [keyed]);
  return <>
    <canvas ref={canvas} style={{display: "block", transformOrigin: "top left", transform: `scale(${scale})`}} />
    <Img src={portrait} onImageFrame={draw} style={{display: "none"}} />
  </>;
}

function QualityTest() {
  const frame = useCurrentFrame();
  if (frame < 3) {
    const scale = [1, 1.5, 2][frame];
    const sizing = frame === 0 ? {} : {width: 320 * scale};
    return <AbsoluteFill style={{backgroundColor: "#e0dcd3", flexDirection: "row"}}>
      <div style={{width: 640}}><Img src={portrait} style={sizing} /></div>
      <div style={{width: 640}}><Img src={portrait} style={{transformOrigin: "top left", transform: `scale(${scale})`}} /></div>
      <div style={{width: 640}}><CanvasSample scale={scale} keyed /></div>
    </AbsoluteFill>;
  }

  // Frame 3 delegates to the untouched timeline at 12 seconds (frame 360).
  if (frame === 3) return <Sequence from={3 - 360}><KamalaShowcase /></Sequence>;

  // Reproduce that settled portrait's actual placement, including fractional
  // coordinates. Frames 4/5 bypass the key. Frame 6 removes only the lean.
  const zoom = 1.03;
  const size = 3.55;
  const left = 975 - 166 * size;
  const top = 260 - 44 * size;
  if (frame >= 7) {
    // Collapse both scales and the rotation into one mapping. Frame 8 instead
    // uses the final layout width with no transforms, for an upright control.
    const scale = size * zoom;
    const x = 975 - 166 * scale;
    const y = 432 + (top - 432) * zoom;
    if (frame === 8) return <Img src={portrait} style={{position: "absolute", left: x, top: y, width: 320 * scale}} />;
    return <AbsoluteFill style={{transform: "rotate(0.9deg)", transformOrigin: `975px ${432 + (1080 - 432) * zoom}px`}}>
      <div style={{position: "absolute", left: x, top: y}}>
        <CanvasSample scale={scale} keyed />
      </div>
    </AbsoluteFill>;
  }
  return <AbsoluteFill style={{transform: "scale(1.03)", transformOrigin: "975px 40%"}}>
    <Img src={kitchen} style={{width: "100%", transformOrigin: "top left", transform: "translateX(-720px) scale(2.15)"}} />
    <AbsoluteFill style={{transformOrigin: "975px 100%", transform: frame === 6 ? "rotate(0deg)" : "rotate(0.9deg)"}}>
      <div style={{position: "absolute", left, top}}>
        {frame === 4
          ? <Img src={portrait} style={{transformOrigin: "top left", transform: "scale(3.55)"}} />
          : <CanvasSample scale={size} keyed={frame === 6} />}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
}

// Standalone diagnostic entry. Keep the production composition registry intact.
registerRoot(() => <Composition id="KamalaQuality" component={QualityTest}
  {...videoConfig("landscape", 1)} durationInFrames={9} />);
