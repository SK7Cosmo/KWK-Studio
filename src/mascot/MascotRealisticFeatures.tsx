import { useId, useLayoutEffect, useRef, type CSSProperties } from "react";
import { Img, staticFile } from "remotion";
import type { MascotFacePose } from "./mascot-acting";
import type { MascotExpressionParams, Vec2 } from "./mascot-animation";
import {
  FACE_TEXTURE_BOUNDS, realisticEye, realisticMouth, surfacePath, type Surface,
} from "./mascot-face-realism";
import { canonicalMouth } from "./mascot-canonical-mouth";
import { redesign } from "./mascot-redesign";

const bounds = FACE_TEXTURE_BOUNDS;
const atlasScale = 2;
const bandWidth = 128;
const bandHeight = 32;
const overlay: CSSProperties = { position: "absolute", inset: 0 };

function realismTexture(name: string) {
  return staticFile(`${redesign.root.replace(/^public\//, "")}/face-r1/${name}.png`);
}

function drawBand(context: CanvasRenderingContext2D, atlas: HTMLImageElement, band: Surface, row: number) {
  const lo = band[0].x;
  const hi = band[band.length - 1].x;
  const start = Math.ceil((lo - bounds.x) * atlasScale - 0.5);
  const end = Math.ceil((hi - bounds.x) * atlasScale - 0.5);
  for (let col = start; col < end; col += 1) {
    const u = ((col + 0.5) / atlasScale + bounds.x - lo) / (hi - lo);
    const point = u * (band.length - 1);
    const index = Math.floor(point);
    const fraction = point - index;
    const left = band[index];
    const right = band[index + 1];
    const top = left.top + (right.top - left.top) * fraction;
    const bottom = left.bottom + (right.bottom - left.bottom) * fraction;
    if (bottom - top <= 0.06) continue;
    context.drawImage(atlas, u * (bandWidth - 1), bandHeight * row + 0.5, 1, bandHeight - 1,
      col, (top - bounds.y) * atlasScale, 1, (bottom - top) * atlasScale);
  }
}

export function MascotRealisticFeatures({ pose, blink, gaze, legacy, canonicalLips = false }: {
  canonicalLips?: boolean;
  pose: MascotFacePose; blink: number; gaze: Vec2;
  legacy?: Pick<MascotExpressionParams, "mouthX" | "mouthY">;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${name}-${uid}`;
  const fill = (name: string) => `url(#${id(name)})`;
  const eyes = [realisticEye("L", pose, blink, gaze), realisticEye("R", pose, blink, gaze)];
  const mouthGeometry = canonicalLips ? canonicalMouth : realisticMouth;
  const mouth = mouthGeometry(pose.mouth, legacy && { x: legacy.mouthX, y: legacy.mouthY });
  const canvas = useRef<HTMLCanvasElement>(null);
  const atlas = useRef<HTMLImageElement>(null);
  const lipAtlas = useRef<HTMLImageElement>(null);
  const draw = () => {
    const context = canvas.current?.getContext("2d");
    const texture = atlas.current;
    const lipTexture = canonicalLips ? lipAtlas.current : texture;
    if (!context || !texture || !lipTexture) return;
    context.clearRect(0, 0, bounds.width * atlasScale, bounds.height * atlasScale);
    drawBand(context, lipTexture, mouth.upper, 0);
    drawBand(context, lipTexture, mouth.lower, 1);
    eyes.forEach((eye, index) => {
      drawBand(context, texture, eye.lower, 3 + index * 2);
      drawBand(context, texture, eye.lids, 2 + index * 2);
    });
  };
  useLayoutEffect(draw);
  return <>
    <Img src={realismTexture("cheek-relief")} style={{ position: "absolute", left: 366, top: 463, opacity: 0.65 }} />
    <svg width={1024} height={1024} style={overlay} aria-hidden>
      <defs>
        <radialGradient id={id("sclera-left")} cx="60%" cy="47%" r="65%">
          <stop stopColor="#b5a595" /><stop offset=".59" stopColor="#9a8871" /><stop offset="1" stopColor="#48352a" />
        </radialGradient>
        <radialGradient id={id("sclera-right")} cx="60%" cy="56%" r="68%">
          <stop stopColor="#e0d5ca" /><stop offset=".59" stopColor="#bbab9b" /><stop offset="1" stopColor="#5a4434" />
        </radialGradient>
        <linearGradient id={id("socket-shadow")} x2="0%" y2="100%">
          <stop stopColor="#26160d" stopOpacity=".78" /><stop offset=".38" stopColor="#26160d" stopOpacity=".13" />
          <stop offset=".8" stopColor="#26160d" stopOpacity="0" /><stop offset="1" stopColor="#26160d" stopOpacity=".36" />
        </linearGradient>
        <radialGradient id={id("pupil")}>
          <stop offset=".62" stopColor="#100e0d" /><stop offset=".87" stopColor="#16110c" />
          <stop offset="1" stopColor="#1c160f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("reflection")}>
          <stop offset=".48" stopColor="#efe0d1" stopOpacity=".84" />
          <stop offset="1" stopColor="#e1c9a9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("mouth-cavity")} cx="51%" cy="19%" r="88%">
          <stop stopColor="#26110d" /><stop offset=".55" stopColor="#32130e" />
          <stop offset=".84" stopColor="#5b2219" /><stop offset="1" stopColor="#7d3224" />
        </radialGradient>
        <radialGradient id={id("mouth-floor")}>
          <stop stopColor="#a3523b" stopOpacity=".8" /><stop offset="1" stopColor="#753524" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("corner")}>
          <stop stopColor="#34180d" stopOpacity=".61" />
          <stop offset=".52" stopColor="#542715" stopOpacity=".27" />
          <stop offset="1" stopColor="#542715" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("cavity-clip")}><path d={surfacePath(mouth.cavity)} /></clipPath>
      </defs>
      {eyes.map((eye, index) => {
        const side = index === 0 ? "left" : "right";
        const aperture = surfacePath(eye.aperture);
        const { x, y } = eye.iris;
        return <g key={side} opacity={Math.min(1, eye.open * 12)}>
          <defs><clipPath id={id(side)}><path d={aperture} /></clipPath></defs>
          <g clipPath={fill(side)}>
            <path d={aperture} fill={fill(`sclera-${side}`)} />
            <image href={realismTexture(`iris-${side}`)} x={x - 21.3} y={y - 22.7} width="42.6" height="45.4" />
            <circle cx={x} cy={y - 1} r={eye.pupilRadius} fill={fill("pupil")} />
            <ellipse cx={x + 6.5} cy={y - 8} rx={index ? 7.6 : 5} ry={index ? 5.8 : 3.6}
              fill={fill("reflection")} opacity={index ? 0.93 : 0.53} transform={`rotate(26 ${x + 6.5} ${y - 8})`} />
            <path d={aperture} fill={fill("socket-shadow")} />
          </g>
          <path d={aperture} fill="none" stroke="#2b1d13" opacity=".78"
            strokeWidth="2.5" strokeLinejoin="round" />
        </g>;
      })}
      {mouth.corners.map(({ x, y }, i) => <ellipse key={i} cx={x} cy={y + 0.9}
        rx="6.4" ry="4.8" fill={fill("corner")} opacity={0.42 + Math.max(0, pose.mouth.curve) * 0.28} />)}
      <path d={surfacePath(mouth.cavity)} fill={fill("mouth-cavity")} />
      <ellipse cx={mouth.center.x + 3} cy={mouth.center.y + 9} rx={mouth.halfWidth * 0.8}
        ry="8" fill={fill("mouth-floor")} opacity={mouth.openness * 0.7} clipPath={fill("cavity-clip")} />
    </svg>
    <canvas ref={canvas} width={bounds.width * atlasScale} height={bounds.height * atlasScale}
      style={{ position: "absolute", left: bounds.x, top: bounds.y, width: bounds.width, height: bounds.height }} />
    <Img src={realismTexture("lip-lid-bands")} style={{ display: "none" }}
      onLoad={(event) => { atlas.current = event.currentTarget; draw(); }} />
    {canonicalLips && <Img src={staticFile(`${redesign.root.replace(/^public\//, "")}/face-r2/lip-bands.png`)}
      style={{ display: "none" }} onLoad={(event) => { lipAtlas.current = event.currentTarget; draw(); }} />}
    <Img src={realismTexture("iris-left")} style={{ display: "none" }} />
    <Img src={realismTexture("iris-right")} style={{ display: "none" }} />
  </>;
}
