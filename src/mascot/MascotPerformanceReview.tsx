import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { MascotCueLayer } from "./MascotCueLayer";
import { projectMascotCamera, sampleMascotCamera } from "./mascot-camera";
import { smoothstep } from "./mascot-animation";
import {
  captionArea, diagramArea, performanceReviewCamera, performanceReviewPlans,
} from "./mascot-performance-review";

export function MascotPerformanceReview({ cinematicPolish = true }: { cinematicPolish?: boolean }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const seconds = frame / fps;
  const camera = sampleMascotCamera(performanceReviewCamera, seconds);
  const origin = projectMascotCamera(camera, { x: 0, y: 0 });
  const glint = smoothstep(12, 13.1, seconds) * (1 - smoothstep(35.45, 36.05, seconds));
  const diagram = smoothstep(51, 52.2, seconds) * (1 - smoothstep(58.9, 60, seconds));
  return <AbsoluteFill style={{ overflow: "hidden", background: "#2c251e" }}>
    <AbsoluteFill style={{ transformOrigin: "0 0",
      transform: `translate(${origin.x * width}px, ${origin.y * height}px) scale(${camera.zoom})` }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 34% 30%, #d7ad77, #82664c 37%, #493b2f 72%, #292c26 100%)" }} />
      <AbsoluteFill style={{ height: "76%", background: "linear-gradient(108deg, #f9d49a00 9%, #ffcb7c20 34%, #ffe2b400 57%)" }} />
      <AbsoluteFill style={{ top: "76%", background: "radial-gradient(ellipse at 36% 0%, #9d805c, #5b4636 48%, #352920 94%)",
        boxShadow: "0 -3px 16px #39271b38" }} />
      <div style={{ position: "absolute", left: "62.6%", top: "35%", width: 100, height: 100,
        transform: "translate(-50%, -50%)", opacity: glint * (.75 + .18 * Math.sin(seconds * 2.15)),
        background: "radial-gradient(circle, #ffecc1 0, #ffecc1 2%, #ffd98252 9%, transparent 64%)" }} />
      <MascotCueLayer plans={performanceReviewPlans} artworkPack="cinematic-v1" cinematicPolish={cinematicPolish} />
    </AbsoluteFill>
    {diagram > 0 && <AbsoluteFill style={{ opacity: diagram }}>
      <svg viewBox="0 0 645 470" aria-label="A filament glows inside a glass bulb" style={{ position: "absolute",
        left: diagramArea.x * width, top: diagramArea.y * height, width: diagramArea.width * width,
        height: diagramArea.height * height }}>
        <defs>
          <radialGradient id="diagram-glow">
            <stop stopColor="#ffe3a0" stopOpacity=".38" />
            <stop offset="1" stopColor="#ffe3a0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="641" height="466" rx="27" fill="#233c35" stroke="#ceb287" strokeWidth="2" />
        <circle cx="326" cy="203" r="134" fill="url(#diagram-glow)" />
        <g fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M272 334 V300 C269 271 221 244 221 184 A102 102 0 0 1 425 184 C425 244 377 271 374 300 V334 Z"
            stroke="#e9d9b6" />
          <path d="M285 351 H361 M293 369 H353 M310 387 H336" stroke="#d8b77d" />
          <path d="M302 332 V232 L286 195 L303 206 L317 190 L331 208 L346 191 L361 195 L344 232 V332"
            stroke="#ffd27c" />
          <path d="M360 197 H452 L481 172" stroke="#d8b77d" strokeWidth="2" />
          <path d="M213 128 L195 113 M196 185 H173 M212 242 L194 254" stroke="#edc581" strokeWidth="3" />
        </g>
        <text x="486" y="167" fill="#f0dfb9" fontFamily="Georgia, serif" fontSize="24">Filament</text>
      </svg>
      <div style={{ position: "absolute", left: captionArea.x * width, top: captionArea.y * height,
        width: captionArea.width * width, textAlign: "center", color: "#fff1d6",
        font: "32px Georgia, serif", textShadow: "0 1px 4px #231a13" }}>A hot filament gives off light.</div>
    </AbsoluteFill>}
  </AbsoluteFill>;
}
