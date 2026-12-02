import { Sequence, useVideoConfig } from "remotion";
import { ConceptDiagram } from "../engines/ConceptDiagram";
import { KineticTypography } from "../engines/KineticTypography";
import { LayeredIllustration, type IllustrationLayer } from "../engines/LayeredIllustration";
import { StrokeDrawing, type StrokeArtwork } from "../engines/StrokeDrawing";
import { resolveAnimationStyle } from "../theme/animationStyles";
import { tamilFonts } from "../theme/tamilFonts";
import { secondsToFrames } from "../utils/video";
import { AmbientEffectsPreview, PaperAnimationPreview, ShapeAnimationPreview, TransitionPreview } from "./EffectsPreviews";
import { PreviewStage } from "./PreviewStage";

const moth: StrokeArtwork = {
  viewBox: "0 0 780 520",
  paths: [
    { d: "M385 255C334 86 165 53 90 117C72 211 169 285 354 298Z", fill: "#39294B" },
    { d: "M395 255C446 86 615 53 690 117C708 211 611 285 426 298Z", fill: "#39294B" },
    { d: "M361 278C207 252 147 323 167 390C210 469 315 404 382 306Z", fill: "#553052" },
    { d: "M419 278C573 252 633 323 613 390C570 469 465 404 398 306Z", fill: "#553052" },
    { d: "M374 242C376 204 404 204 406 242C418 274 406 342 390 360C374 342 362 274 374 242Z", fill: "#8B5860" },
    { d: "M382 222Q367 175 332 170" },
    { d: "M398 222Q413 175 448 170" },
    { d: "M355 273Q253 139 111 121" },
    { d: "M425 273Q527 139 669 121" },
    { d: "M341 303Q236 315 189 386" },
    { d: "M439 303Q544 315 591 386" },
  ],
};

export function StrokeDrawingPreview() {
  const { theme, stroke } = resolveAnimationStyle("goldenDevotional");
  return (
    <PreviewStage preset="goldenDevotional" title="Drawing with light">
      <div style={{ display: "grid", gridTemplateColumns: "30% 70%", alignItems: "center", height: "100%",
        background: "radial-gradient(ellipse at 70% 50%, #482C48 0%, transparent 62%)" }}>
        <div style={{ borderLeft: `3px solid ${theme.accent}`, padding: "18px 32px" }}>
          <div lang="ta" style={{ fontFamily: tamilFonts.serif, fontSize: 58, fontWeight: 650 }}>ஒளியின் கோடுகள்</div>
          <p style={{ fontSize: 29, color: theme.muted, marginBottom: 0 }}>Gold outline and layered fill</p>
        </div>
        <div style={{ height: "100%", position: "relative" }}>
          <svg viewBox={moth.viewBox} style={{ position: "absolute", width: "100%", height: "100%" }} aria-hidden="true">
            <circle cx={390} cy={257} r={217} stroke="#D9AA6D50" fill="none" strokeWidth={1} />
            <circle cx={390} cy={257} r={233} stroke="#D9AA6D80" fill="none" strokeDasharray="2 10" />
          </svg>
          <StrokeDrawing artwork={moth} duration={2.65} delay={0.12} preset={stroke} fillDuration={0.45}
            variation tipColor="#FFF2CC" style={{ position: "absolute" }} />
        </div>
      </div>
    </PreviewStage>
  );
}

export function TypographyPreview() {
  return (
    <PreviewStage preset="traditionalInk" title="Words in motion">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 0.64fr", gap: 36, height: "100%", alignItems: "stretch" }}>
        <div style={{ background: "#FFF5E4", borderTop: "5px solid #AD563B", padding: "0 58px",
          display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <KineticTypography lang="ta" font="serif" text={"ஒரு நல்ல தொடக்கம்\nஎப்படி அமையும்?"}
            keywords={["தொடக்கம்", "அமையும்"]} questionMark underline stagger={0.29} delay={0.12}
            style={{ fontSize: 80, fontWeight: 650, lineHeight: 1.65 }} />
        </div>
        <div style={{ background: "#422B24", color: "#FFF5E4", padding: "0 48px", display: "flex",
          flexDirection: "column", justifyContent: "center" }}>
          <KineticTypography lang="en" text={"Small steps.\nLasting change."} reveal="line"
            keywords={["lasting"]} highlight="#F4BA83" underline delay={1} stagger={0.44}
            style={{ fontSize: 61, fontWeight: 600, lineHeight: 1.55 }} />
        </div>
      </div>
    </PreviewStage>
  );
}

export function ConceptDiagramPreview() {
  const { theme } = resolveAnimationStyle("modernInfographic");
  return (
    <PreviewStage preset="modernInfographic" title="Sound study">
      <ConceptDiagram viewBox="0 0 1280 580" colors={{ text: theme.foreground, accent: theme.accent }}
        groups={[
          { id: "letters", x: 22, y: 40, width: 602, height: 475, label: "Letter sequence" },
          { id: "shapes", x: 656, y: 40, width: 602, height: 475, label: "Waveform comparison", at: 0.45 },
        ]}
        nodes={[
          { id: "a", text: "A", x: 126, y: 259, width: 115, size: 44, at: 0.3 },
          { id: "u", text: "உ", lang: "ta", x: 324, y: 259, width: 115, size: 49, highlight: true, at: 0.75 },
          { id: "m", text: "M", x: 518, y: 259, width: 115, size: 44, at: 1.2 },
          { id: "pulse", text: "Pulse", x: 823, y: 259, at: 1.55 },
          { id: "wave", text: "Wave", x: 1091, y: 259, at: 1.94 },
        ]}
        links={[{ from: "a", to: "u", arrow: true }, { from: "u", to: "m", arrow: true },
          { from: "pulse", to: "wave" }]}
        labels={[
          { id: "callout", x: 324, y: 390, text: "தமிழ் எழுத்து", lang: "ta", at: 1.75, size: 31 },
          { id: "comparison", x: 957, y: 390, text: "Two ways to represent sound", at: 2.25, size: 27 },
        ]} />
    </PreviewStage>
  );
}

const growthLayers: IllustrationLayer[] = [
  {
    id: "sky", plane: "background", content: <>
      <rect x={-100} y={-100} width={1400} height={850} fill="#E2E7CF" />
      <circle cx={890} cy={175} r={100} fill="#F7D79B" />
      <path d="M-100 400Q180 152 470 389Q822 127 1300 386V700H-100Z" fill="#B6C8A4" />
      <path d="M-100 481Q210 250 590 454Q993 243 1300 444V700H-100Z" fill="#82A790" />
    </>,
  },
  { id: "seed", origin: [600, 421], content: <ellipse cx={600} cy={420} rx={21} ry={9} fill="#865530" />,
    motion: { from: { y: -100, rotation: -35 }, to: {}, at: 0.05, duration: 0.55, easing: "outCubic" },
    reveal: { at: 0.79, duration: 0.25, fromOpacity: 1, toOpacity: 0 } },
  { id: "stem", content: <path d="M598 421Q568 287 639 119" fill="none" stroke="#235747" strokeWidth={14} strokeLinecap="round" />,
    reveal: { at: 0.64, duration: 1.55, fromOpacity: 1, clip: "up" } },
  { id: "leaf-left", origin: [594, 314], content: <path d="M594 314Q469 321 450 206Q571 204 594 314Z" fill="#357965" />,
    motion: { from: { scale: 0.1, rotation: 20 }, to: {}, at: 1, duration: 0.75 },
    reveal: { at: 1, duration: 0.45 } },
  { id: "leaf-right", origin: [603, 256], content: <path d="M603 256Q628 139 747 172Q706 279 603 256Z" fill="#286752" />,
    motion: { from: { scale: 0.1, rotation: -24 }, to: {}, at: 1.4, duration: 0.75 },
    reveal: { at: 1.4, duration: 0.45 } },
  { id: "leaf-top", origin: [636, 127], content: <path d="M636 137Q555 111 573 42Q656 62 636 137Z" fill="#43866A" />,
    motion: { from: { scale: 0.1, rotation: 18 }, to: {}, at: 2, duration: 0.65 },
    reveal: { at: 2, duration: 0.45 } },
  { id: "soil", plane: "foreground", content: <>
    <path d="M-100 489Q235 398 598 426T1300 462V680H-100Z" fill="#AC714F" />
    <path d="M-100 527Q319 474 694 518T1300 523V680H-100Z" fill="#865339" />
    <path d="M-100 580Q380 523 775 579T1300 571V680H-100Z" fill="#664232" />
  </> },
];

export function LayeredIllustrationPreview() {
  return (
    <PreviewStage preset="layeredPaperCut" title="Seed to sprout">
      <div style={{ height: "100%", background: "#E2E7CF", overflow: "hidden", borderRadius: 24 }}>
        <LayeredIllustration width={1200} height={570} layers={growthLayers}
          camera={{ from: { scale: 1.02, x: -32 }, to: { scale: 1.1, x: 18, y: -5 }, duration: 3.3 }}
          style={{ display: "block" }} />
      </div>
    </PreviewStage>
  );
}

export const enginePreviews = {
  StrokeDrawingPreview, TypographyPreview, ConceptDiagramPreview, LayeredIllustrationPreview,
  AmbientEffectsPreview, ShapeAnimationPreview, PaperAnimationPreview, TransitionPreview,
};
export const previewSeconds = 3.6;

export function AnimationShowcase() {
  const { fps } = useVideoConfig();
  const slot = secondsToFrames(previewSeconds, fps);
  return (
    <>
      {Object.entries(enginePreviews).map(([id, Preview], index) => (
        <Sequence key={id} name={id} from={index * slot} durationInFrames={slot}>
          <Preview />
        </Sequence>
      ))}
    </>
  );
}
