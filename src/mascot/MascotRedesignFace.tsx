import { useId, type CSSProperties } from "react";
import { Img, staticFile } from "remotion";
import type { MascotFacePose } from "./mascot-acting";
import { clamp, type MascotExpressionParams, type Vec2 } from "./mascot-animation";
import { MascotRealisticFeatures } from "./MascotRealisticFeatures";
import { redesign, redesignEye, redesignMouth } from "./mascot-redesign";

const canvas = 1024;
const plateStyle: CSSProperties = { position: "absolute", inset: 0, width: canvas, height: canvas };

export function redesignAsset(name: string) {
  return staticFile(`${redesign.root.replace(/^public\//, "")}/${name}.png`);
}

export function RedesignPlate({ name, style }: { name: string; style?: CSSProperties }) {
  return <Img src={redesignAsset(name)} style={{ ...plateStyle, ...style }} />;
}

export function MascotRedesignFace({ pose, blink, gaze, legacy, realismReview = false }: {
  realismReview?: boolean | "r2";
  pose: MascotFacePose; blink: number; gaze: Vec2;
  legacy?: Pick<MascotExpressionParams, "mouthX" | "mouthY" | "cheek">;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const mouth = redesignMouth(pose.mouth);
  const id = (name: string) => `${name}-${uid}`;
  const url = (name: string) => `url(#${id(name)})`;
  return <>
    <RedesignPlate name="nose" />
    <RedesignPlate name="pottu" />
    {(["L", "R"] as const).map((side) => {
      const brow = pose[side === "L" ? "browL" : "browR"];
      const { x, y } = redesign.anchors[side === "L" ? "browL" : "browR"];
      return <RedesignPlate key={side} name={side === "L" ? "brow-left" : "brow-right"} style={{
        transformOrigin: `${x}px ${y}px`,
        transform: `translateY(${-brow.lift}px) rotate(${brow.angle}deg) scaleY(${brow.arch})`,
      }} />;
    })}
    {realismReview ? <MascotRealisticFeatures pose={pose} blink={blink} gaze={gaze} legacy={legacy} canonicalLips={realismReview === "r2"} /> :
    <svg width={canvas} height={canvas} style={plateStyle} aria-hidden>
      <defs>
        <radialGradient id={id("sclera")} cx="54%" cy="59%" r="66%">
          <stop offset=".55" stopColor="#ddcbb6" />
          <stop offset="1" stopColor="#8d6c51" />
        </radialGradient>
        <radialGradient id={id("iris")} cy="78%" r="68%">
          <stop stopColor="#936237" />
          <stop offset=".7" stopColor="#59391f" />
          <stop offset=".93" stopColor="#37251a" />
          <stop offset="1" stopColor="#24190f" />
        </radialGradient>
        <linearGradient id={id("lip")} x2="0%" y2="100%">
          <stop stopColor="#701b11" />
          <stop offset=".38" stopColor="#a43522" />
          <stop offset=".76" stopColor="#de7056" />
          <stop offset="1" stopColor="#963d28" />
        </linearGradient>
        <linearGradient id={id("upper-lip")} x2="0%" y2="100%">
          <stop stopColor="#be4a37" />
          <stop offset="1" stopColor="#872819" />
        </linearGradient>
        <linearGradient id={id("mouth-depth")} x2="0%" y2="100%">
          <stop stopColor="#32130e" />
          <stop offset=".7" stopColor="#431810" />
          <stop offset="1" stopColor="#913c2a" />
        </linearGradient>
        <filter id={id("lid-soft")}><feGaussianBlur stdDeviation="1.6" /></filter>
        <radialGradient id={id("cheek")}>
          <stop stopColor="#cc793c" stopOpacity=".65" />
          <stop offset="1" stopColor="#b04e25" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("mouth-clip")}><path d={mouth.opening} /></clipPath>
      </defs>
      {(["L", "R"] as const).map((side) => {
        const eye = redesignEye(side, pose, blink, gaze);
        const { x, y } = eye.iris;
        return <g key={side}>
          <defs><clipPath id={id(side)}><path d={eye.aperture} /></clipPath></defs>
          {/* A metallic lid rim surrounds the aperture. The interior vanishes under a blink. */}
          <path d={eye.aperture} fill="none" stroke="#4c2d15" strokeWidth={11} opacity={0.23} />
          <path d={eye.edge} fill="none" stroke="#f5cc8d" strokeWidth={6} opacity={0.43} filter={url("lid-soft")}
            transform="translate(0 -3)" strokeLinecap="round" />
          <g opacity={Math.min(1, eye.open * 6)} clipPath={url(side)}>
            <path d={eye.aperture} fill={url("sclera")} />
            <ellipse cx={x} cy={y} rx="21" ry="23" fill={url("iris")} />
            {Array.from({ length: 28 }, (_, index) => {
              const angle = index * Math.PI / 14;
              const radius = 16 + (index * 17 % 5);
              return <line key={index} x1={x + Math.cos(angle) * 12} y1={y + Math.sin(angle) * 13}
                x2={x + Math.cos(angle) * radius} y2={y + Math.sin(angle) * (radius + 2)}
                stroke={index % 3 === 0 ? "#d0a266" : "#2e2117"} opacity={0.19} strokeWidth="1.1" />;
            })}
            <circle cx={x} cy={y - 1} r={eye.pupilRadius} fill="#120e0b" />
            <ellipse cx={x + 7} cy={y - 9} rx="5.2" ry="3.6" fill="#fff2db" opacity=".85" transform={`rotate(-25 ${x + 7} ${y - 9})`} />
            <circle cx={x - 6} cy={y + 6} r="1.8" fill="#ecd7b4" opacity=".42" />
          </g>
          <path d={eye.aperture} opacity={Math.min(1, eye.open * 5)} fill="none" stroke="#302017" strokeWidth="2.7" />
          <path d={eye.edge} fill="none" stroke="#211711" strokeWidth="4.6" strokeLinecap="round" />
        </g>;
      })}
      {legacy && legacy.cheek > 0 && <g opacity={clamp(legacy.cheek, 0, 1) * 0.38}>
        <ellipse cx="433" cy="510" rx="31" ry="18" fill={url("cheek")} />
        <ellipse cx="586" cy="510" rx="31" ry="18" fill={url("cheek")} />
      </g>}
      <g transform={legacy && `translate(${legacy.mouthX * 5} ${legacy.mouthY * 3})`}>
        <path d={mouth.lip} fill={url("lip")} stroke="#792a1b" strokeWidth="2" />
        {mouth.open > 0.06 && <g opacity={Math.min(1, (mouth.open - 0.06) * 8)}>
          <path d={mouth.opening} fill={url("mouth-depth")} />
          <g clipPath={url("mouth-clip")}>
            <ellipse cx={mouth.center.x} cy={mouth.bottom + 2} rx={mouth.spread * 0.57}
              ry={9 + mouth.open * 8} fill="#a6473a" opacity=".75" />
          </g>
        </g>}
        <path d={mouth.upperLip} fill={url("upper-lip")} />
        <path d={mouth.slit} fill="none" stroke="#512016" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>}
  </>;
}
