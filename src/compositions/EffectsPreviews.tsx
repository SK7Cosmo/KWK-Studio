import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AmbientEffects, type AmbientEffect } from "../engines/AmbientEffects";
import { PaperAnimation } from "../engines/PaperAnimation";
import { ShapeAnimation, type AnimatedShape } from "../engines/ShapeAnimation";
import { StrokeDrawing } from "../engines/StrokeDrawing";
import { Transition, type TransitionProps } from "../engines/Transition";
import { resolveAnimationStyle, type AnimationStyleName } from "../theme/animationStyles";
import { tamilFonts } from "../theme/tamilFonts";
import { secondsToFrames } from "../utils/video";
import { PreviewStage } from "./PreviewStage";

const ambient: AmbientEffect[] = [
  { kind: "drift", x: 625, y: 215, color: "#D77B54", size: 380, intensity: 0.28, duration: 3.6 },
  { kind: "steam", x: 290, y: 328, color: "#FFF4DD", size: 120, intensity: 0.9, duration: 3.6 },
  { kind: "glow", x: 905, y: 249, color: "#FFC46B", size: 220, intensity: 0.85, duration: 3.6 },
  { kind: "particles", x: 905, y: 287, color: "#FFE2A0", size: 130, intensity: 0.72, duration: 3.6 },
  { kind: "flame", x: 905, y: 290, color: "#F9B851", size: 110, duration: 3.6, seed: 15 },
];

export function AmbientEffectsPreview() {
  const viewBox = "0 0 1200 570";
  return (
    <PreviewStage preset="goldenDevotional" title="Warmth in motion">
      <div style={{ height: "100%", background: "linear-gradient(160deg, #251A29, #4E2E31)", borderRadius: 24 }}>
        <svg viewBox={viewBox} aria-hidden="true" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <path d="M70 446H1130" stroke="#BE8873" opacity={0.55} />
          <ellipse cx={290} cy={446} rx={142} ry={14} fill="#251921" />
          <path d="M365 349C435 318 443 402 358 407" fill="none" stroke="#DB957D" strokeWidth={17} />
          <path d="M197 330H382Q377 439 290 439Q202 439 197 330Z" fill="#DE9B83" />
          <ellipse cx={289.5} cy={330} rx={92} ry={16} fill="#F5B8A0" />
          <ellipse cx={289.5} cy={333} rx={77} ry={10} fill="#58332F" />
          <ellipse cx={903} cy={446} rx={128} ry={14} fill="#251921" />
          <path d="M804 345Q904 381 1008 341Q982 427 904 427Q827 422 804 345Z" fill="#BF7C53" />
          <path d="M830 409Q904 430 980 410L965 437H847Z" fill="#A26343" />
          <path d="M804 345Q909 322 1008 341Q913 369 804 345Z" fill="#E6A774" />
          <path d="M900 341Q902 315 905 289" stroke="#E9C081" strokeWidth={5} fill="none" />
          <g fill="#F4DCBF" textAnchor="middle" fontSize={25} fontWeight={600}>
            <text x={290} y={514}>Rising steam</text><text x={905} y={514}>Lamplight</text>
          </g>
        </svg>
        <AmbientEffects viewBox={viewBox} effects={ambient} style={{ position: "absolute" }} />
      </div>
    </PreviewStage>
  );
}

const geometry: AnimatedShape[] = [
  { id: "circle", kind: "circle", cx: 211, cy: 260, r: 107, highlightAt: 2.76 },
  { id: "echo", kind: "circle", cx: 211, cy: 260, r: 139, motion: "expand", at: 0.48, width: 2, stroke: "#83B6A1" },
  { id: "curve", kind: "path", d: "M454 328C509 328 477 188 553 188S603 328 678 328S719 200 764 198",
    at: 0.87, highlightAt: 2.95 },
  { id: "line", kind: "line", x1: 879, y1: 329, x2: 1119, y2: 187, at: 1.64, highlightAt: 3.12 },
  { id: "point-a", kind: "circle", cx: 879, cy: 329, r: 10, at: 2.15, motion: "expand", fill: "#F8F1D8" },
  { id: "point-b", kind: "circle", cx: 1119, cy: 187, r: 10, at: 2.32, motion: "expand", fill: "#F8F1D8" },
];

export function ShapeAnimationPreview() {
  const { theme } = resolveAnimationStyle("chalkboard");
  return (
    <PreviewStage preset="chalkboard" title="Circle, curve, line">
      <div style={{ height: "100%", background: "radial-gradient(ellipse, #34564B, #1D342F)", border: "2px solid #527265",
        borderRadius: 18, boxSizing: "border-box" }}>
        <svg viewBox="0 0 1200 540" aria-hidden="true" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <path d="M43 260H1157 M402 118V430 M800 118V430" stroke="#85AA98" strokeDasharray="3 8" opacity={0.46} />
          <g fill="#C3D9C8" fontSize={26} fontFamily={tamilFonts.sans} textAnchor="middle" lang="ta">
            <text x={211} y={466}>வட்டம்</text><text x={611} y={466}>வளைவு</text><text x={1000} y={466}>கோடு</text>
          </g>
        </svg>
        <ShapeAnimation viewBox="0 0 1200 540" shapes={geometry} stroke="#F8F1D8" highlight={theme.accent}
          style={{ position: "absolute" }} />
      </div>
    </PreviewStage>
  );
}

const sprigSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <path d="M112 208Q102 139 142 44" />
  <path d="M120 146Q64 145 53 98Q107 97 120 146Z" />
  <path d="M132 102Q144 53 193 61Q181 107 132 102Z" />
  <path d="M140 49Q114 39 116 14Q147 22 140 49Z" />
</svg>`;
const paperStudies = [
  { preset: "pencilSketch", effect: "notebook", label: "Field notebook" },
  { preset: "traditionalInk", effect: "pageTurn", label: "Turning page" },
  { preset: "parchment", effect: "scroll", label: "Unrolling paper" },
] as const;

export function PaperAnimationPreview() {
  return (
    <PreviewStage preset="parchment" title="Ink on paper">
      <div style={{ height: "100%", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 42,
        alignItems: "center" }}>
        {paperStudies.map(({ preset, effect, label }, index) => {
          const { paper, stroke } = resolveAnimationStyle(preset);
          const delay = index * 0.42;
          return (
            <PaperAnimation key={effect} preset={paper} effect={effect} delay={delay} duration={1.45}
              style={{ height: 610, width: "92%", justifySelf: "center" }}>
              <div style={{ position: "absolute", inset: "54px 32px 46px", textAlign: "center", display: "flex",
                flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: 32, fontFamily: "Georgia, serif" }}>{label}</div>
                <div style={{ flex: 1, minHeight: 0, width: "80%" }}>
                  <StrokeDrawing artwork={sprigSvg} preset={stroke} mode="simultaneous" delay={delay + 0.75}
                    duration={1.3} variation strokeWidth={2.5} />
                </div>
                <div lang="ta" style={{ fontFamily: tamilFonts.serif, fontSize: 35 }}>இலை</div>
              </div>
            </PaperAnimation>
          );
        })}
      </div>
    </PreviewStage>
  );
}

const transitionStudies: { effect: TransitionProps["effect"]; direction: TransitionProps["direction"]; label: string;
  style: AnimationStyleName }[] = [
  { effect: "crossfade", direction: "right", label: "Crossfade", style: "pencilSketch" },
  { effect: "wipe", direction: "down", label: "Directional wipe", style: "modernInfographic" },
  { effect: "paper", direction: "right", label: "Paper wipe", style: "parchment" },
  { effect: "ink", direction: "up", label: "Ink reveal", style: "goldenDevotional" },
  { effect: "scale", direction: "left", label: "Scale", style: "layeredPaperCut" },
  { effect: "slide", direction: "left", label: "Slide", style: "chalkboard" },
];

function TransitionCard({ preset, label, index }: { preset: AnimationStyleName; label: string; index: number }) {
  const { theme } = resolveAnimationStyle(preset);
  return (
    <AbsoluteFill style={{ background: theme.background, color: theme.foreground, display: "grid",
      gridTemplateColumns: "1fr 1fr", placeItems: "center" }}>
      <span style={{ fontSize: 61, fontWeight: 650 }}>{label}</span>
      <svg width={345} height={345} viewBox="0 0 300 300" aria-hidden="true">
        <circle cx={150} cy={150} r={128} fill={theme.surface} stroke={theme.line} strokeWidth={2} />
        <path d="M150 25 275 150 150 275 25 150Z" fill="none" stroke={theme.line} strokeWidth={2} />
        <g transform={`rotate(${index * 30} 150 150)`}>
          <path d="M150 74C244 86 204 174 150 228C96 174 56 86 150 74Z" fill={theme.accent} />
          <circle cx={150} cy={122} r={15} fill={theme.background} />
        </g>
      </svg>
    </AbsoluteFill>
  );
}

export function TransitionPreview() {
  const { fps } = useVideoConfig();
  const slot = secondsToFrames(0.6, fps);
  return (
    <PreviewStage preset="traditionalInk" title="Between scenes">
      <div style={{ position: "absolute", inset: "5% 9%", overflow: "hidden", boxShadow: "0 12px 35px #38251D28" }}>
        {transitionStudies.map(({ effect, direction, label, style }, index) => {
          const previous = transitionStudies[index - 1];
          return (
            <Sequence key={effect} name={label} from={index * slot} durationInFrames={slot}>
              <Transition effect={effect} direction={direction} delay={0.06} duration={0.37}
                from={<TransitionCard preset={previous?.style ?? "traditionalInk"} label={previous?.label ?? "Transitions"} index={index} />}
                to={<TransitionCard preset={style} label={label} index={index + 1} />} />
            </Sequence>
          );
        })}
      </div>
    </PreviewStage>
  );
}
