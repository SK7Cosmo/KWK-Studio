import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { AmbientEffects } from "../../engines/AmbientEffects";
import { ConceptDiagram } from "../../engines/ConceptDiagram";
import { KineticTypography } from "../../engines/KineticTypography";
import { PaperAnimation } from "../../engines/PaperAnimation";
import { ShapeAnimation, type AnimatedShape } from "../../engines/ShapeAnimation";
import { StrokeDrawing } from "../../engines/StrokeDrawing";
import { resolveAnimationStyle } from "../../theme/animationStyles";
import { tamilFonts } from "../../theme/tamilFonts";
import { progressAtFrame } from "../../utils/timing";
import { secondsToFrames } from "../../utils/video";
import { Coffee } from "./artwork/Coffee";
import { DevotionalPortrait, ShrineArch } from "./artwork/DevotionalPortrait";
import { ganeshaStudy } from "./artwork/Ganesha";
import { Growth } from "./artwork/Growth";
import { FountainPen, Lamp, PaperGrain } from "./artwork/Paper";

export type SceneProps = { seconds: number };
type Tone = Parameters<typeof resolveAnimationStyle>[0];

function area(x: number, y: number, w: number, h?: number): CSSProperties {
  return { position: "absolute", left: x + "%", top: y + "%", width: w + "%",
    height: h === undefined ? undefined : h + "%" };
}

function useCues(seconds: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = Math.min(seconds, 5) / 3.65;
  const cue = (at: number, length = .45) => progressAtFrame(frame, {
    delay: secondsToFrames(at * beat, fps), duration: secondsToFrames(length * beat, fps), easing: "outCubic",
  });
  return { beat, cue };
}

function SceneSurface({ tone, background, children, dark = false }: {
  tone: Tone; background: string; children: ReactNode; dark?: boolean;
}) {
  const { theme } = resolveAnimationStyle(tone);
  return <Stage theme={theme}>
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {children}
      <PaperGrain dark={dark} />
    </AbsoluteFill>
  </Stage>;
}

function Caption({ children, style, sans = false }: { children: ReactNode; style: CSSProperties; sans?: boolean }) {
  return <div lang="ta" style={{ fontFamily: tamilFonts[sans ? "sans" : "serif"], fontWeight: 650,
    lineHeight: 1.55, ...style }}>{children}</div>;
}

function Label({ children, style }: { children: ReactNode; style: CSSProperties }) {
  return <Caption sans style={{ fontSize: 34, fontWeight: 550, ...style }}>{children}</Caption>;
}

export function Welcome({ seconds }: SceneProps) {
  const { beat } = useCues(seconds);
  return <SceneSurface tone="goldenDevotional" background="#432821" dark>
    <Coffee seconds={seconds} evening={false} />
    <div style={{ ...area(7, 27, 45), color: "#fff0cc", textShadow: "0 3px 18px #29191b" }}>
      <div lang="en" style={{ fontFamily: "Georgia, serif", fontSize: 36, letterSpacing: 2 }}>Koffee with Kamala</div>
      <KineticTypography lang="ta" font="serif" text="வணக்கங்க!" reveal="line" delay={beat * .16} duration={beat * .74}
        style={{ fontSize: 98, fontWeight: 750, marginTop: 32 }} />
      <KineticTypography lang="ta" text="உங்கள் ஆதரவுக்கு நன்றி" reveal="line" delay={beat * 1.1} duration={beat * .55}
        style={{ fontSize: 41, color: "#ffe0a7", marginTop: 11 }} />
    </div>
  </SceneSurface>;
}

const titleUnderline = { viewBox: "0 0 560 48", paths: [
  { d: "M12 25C137 9 319 12 547 20", width: 2.8 },
  { d: "M69 32C189 23 283 25 358 28", width: 1.4 },
] };

export function Notebook({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  const ink = cue(.65, 1.25);
  const focus = cue(1.45, 2);
  return <SceneSurface tone="traditionalInk" background="radial-gradient(ellipse at 51% 21%, #ba8661, #6d4538 64%, #4e3029)" dark>
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M0 ${20 + i * 29}Q400 ${-2 + i * 30} 960 ${34 + i * 29}`}
        stroke="#ebbb88" fill="none" opacity=".15" />)}
    </svg>
    <div style={{ ...area(10, 12, 79, 76), transform: `rotate(-3deg) scale(${1 + focus * .045})`, transformOrigin: "57% 54%",
      boxShadow: "0 26px 55px #28150fa0, 5px 10px #ae8158, 9px 16px #5d382b" }}>
      <PaperAnimation effect="notebook" preset="sketchbook" duration={beat * .64}
        colors={{ surface: "#fbefd4", edge: "#c9a27f", ruling: "#77574026" }}>
        <div style={{ ...area(15, 24, 74, 44), color: "#422e29" }}>
          <div style={{ clipPath: `inset(0 ${100 * (1 - ink)}% 0 0)` }}>
            <Caption style={{ fontSize: 99, fontWeight: 760 }}>பிள்ளையார் சுழி</Caption>
          </div>
          <StrokeDrawing artwork={titleUnderline} preset="ink" stroke="#83543c" delay={beat * 1.28}
            duration={beat * .88} style={{ width: "98%", height: "23%" }} />
        </div>
      </PaperAnimation>
    </div>
    <div style={{ ...area(63, 67, 29, 14), transform: "rotate(-24deg)", filter: "drop-shadow(1px 13px 9px #341f27a8)" }}>
      <FountainPen />
    </div>
  </SceneSurface>;
}

const questionInk = { viewBox: "0 0 397 22", paths: [{ d: "M4 16Q176 1 392 9", width: 1.6 }] };

export function Questions({ seconds }: SceneProps) {
  const { beat } = useCues(seconds);
  return <SceneSurface tone="parchment" background="radial-gradient(ellipse at 69% 36%, #f7dbad, #e0af7a 73%, #c19164)">
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <path d="M956-35Q744 69 792 239T926 557M991-42Q792 73 837 228T955 545" fill="none"
        stroke="#a2513a" strokeWidth="1.2" opacity=".35" />
      <circle cx="821" cy="414" r="58" fill="none" stroke="#a2513a" strokeDasharray="1 7" opacity=".46" />
      <path d="M62 88v36m-18-18h36M859 104v42m-21-21h42" stroke="#ae6549" opacity=".48" />
    </svg>
    <KineticTypography lang="ta" font="serif" text={"ஏன் பிள்ளையார் சுழி\nபோட வேண்டும்?"}
      keywords={["ஏன்"]} highlight="#933d2b" questionMark delay={beat * .16} stagger={beat * .13} duration={beat * .56}
      style={{ ...area(10, 21, 83), fontSize: 87, fontWeight: 720, color: "#402628", lineHeight: 1.37 }} />
    <StrokeDrawing artwork={questionInk} stroke="#9a4d31" duration={beat * .65} delay={beat * .85}
      style={area(10, 43, 28, 5)} />
    <KineticTypography lang="ta" text="அதோட அர்த்தம் என்ன?" keywords={["அர்த்தம்"]} highlight="#933d2b" questionMark
      delay={beat * 1.23} stagger={beat * .17} duration={beat * .62}
      style={{ ...area(24, 65, 70), fontSize: 73, fontWeight: 650, color: "#532d29" }} />
  </SceneSurface>;
}

export function Blessings({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const push = progressAtFrame(frame, { duration: Math.max(1, secondsToFrames(seconds, fps) - 1) });
  const lampLight = cue(.1, .8);
  const ambientDuration = seconds + .4;
  return <SceneSurface tone="goldenDevotional" dark background="radial-gradient(ellipse at 50% 39%, #412728, #20141d 57%, #100b13)">
    <AbsoluteFill style={{ transform: `scale(${1 + .046 * push})`, transformOrigin: "50% 46%" }}>
      <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
        <path d="M121 412V164Q121 75 213 19M839 412V164Q839 75 747 19M50 432H910M0 457H960M0 493H960"
          fill="none" stroke="#ac7657" opacity=".13" />
        <path d="M127 418V165Q127 83 219 21M833 418V165Q833 83 741 21M315 436L206 540M645 436L754 540"
          fill="none" stroke="#ab7356" opacity=".085" />
      </svg>
      <div style={{ ...area(0, 0, 100, 100), opacity: .26 + .62 * cue(.12, 1.35) }}><ShrineArch /></div>
      <div style={{ ...area(0, 0, 100, 100), opacity: lampLight }}>
        <AmbientEffects viewBox="0 0 960 540" effects={[
          { kind: "glow", x: 480, y: 235, size: 234, color: "#e7a663", intensity: .31, duration: ambientDuration },
          { kind: "particles", x: 231, y: 394, size: 155, color: "#ffe3a8", intensity: .23, duration: ambientDuration, seed: 32 },
          { kind: "particles", x: 729, y: 394, size: 155, color: "#ffe3a8", intensity: .19, duration: ambientDuration, seed: 53 },
        ]} />
      </div>
      <div style={area(24, 6, 52, 77)}><DevotionalPortrait beat={beat} cue={cue} /></div>
      <div style={{ ...area(9, 71, 17, 14), opacity: .15 + .85 * lampLight }}><Lamp /></div>
      <div style={{ ...area(73, 71, 17, 14), opacity: .15 + .85 * lampLight }}><Lamp /></div>
      <div style={{ ...area(0, 0, 100, 100), opacity: lampLight }}>
        <AmbientEffects viewBox="0 0 960 540" effects={[
          { kind: "glow", x: 173, y: 394, size: 120, color: "#faad5b", intensity: .58, duration: ambientDuration },
          { kind: "glow", x: 787, y: 394, size: 120, color: "#faad5b", intensity: .54, duration: ambientDuration, seed: 26 },
          { kind: "flame", x: 173, y: 395, size: 47, color: "#fab762", intensity: .92, duration: ambientDuration, seed: 13 },
          { kind: "flame", x: 787, y: 395, size: 45, color: "#fab762", intensity: .9, duration: ambientDuration, seed: 26 },
        ]} />
      </div>
    </AbsoluteFill>
    <KineticTypography lang="ta" font="serif" text="விநாயகர் அருளுடன்" reveal="line"
      delay={beat * 2.06} duration={beat * .78}
      style={{ ...area(20, 84, 60), textAlign: "center", fontSize: 54, color: "#ffe5b3", fontWeight: 650,
        textShadow: "0 3px 14px #1b1019" }} />
  </SceneSurface>;
}

export function Resemblance({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  return <SceneSurface tone="pencilSketch" background="radial-gradient(ellipse at 46% 22%, #ffedd0, #e5c9a5 75%, #d6b28e)">
    <Label style={{ ...area(10, 10, 80), textAlign: "center", color: "#744035", fontSize: 40 }}>ஒரு வடிவ ஒற்றுமை</Label>
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
      <g fill="none" stroke="#965643">
        <circle cx="280" cy="264" r="145" opacity=".22" /><circle cx="680" cy="264" r="145" opacity=".22" />
        <path d="M480 153v223" strokeDasharray="2 6" opacity=".43" />
        <path d="M330 312q64 35 106 10m88 0q53 29 100-12" pathLength="1" strokeDasharray="1 1"
          strokeDashoffset={1 - cue(1.26, .85)} strokeWidth="2" opacity=".68" />
        <path d="M242 220q29-49 78-16m293 15q38-43 78-18" pathLength="1" strokeDasharray="1 1"
          strokeDashoffset={1 - cue(1.56, .83)} strokeWidth="2" opacity=".56" />
      </g>
    </svg>
    <StrokeDrawing artwork={ganeshaStudy} mode="simultaneous" delay={beat * .18} duration={beat * 1.36}
      stroke="#654335" easing="outCubic" style={area(14.2, 29, 30, 39)} />
    <Caption style={{ ...area(55.8, 23, 30, 48), display: "grid", placeItems: "center", lineHeight: 1,
      color: "#654335", fontSize: 260, opacity: cue(.45, .66) }}>ௐ</Caption>
    <Label style={{ ...area(14, 80, 30), textAlign: "center", color: "#592e25" }}>பிள்ளையாரின் முகம்</Label>
    <Label style={{ ...area(55.8, 80, 30), textAlign: "center", color: "#592e25" }}>ஓம்</Label>
  </SceneSurface>;
}

export function Aum({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  const center = cue(1.66, .75);
  return <SceneSurface tone="modernInfographic" dark background="radial-gradient(ellipse at 50% 52%, #254c50, #172e35 68%, #12232d)">
    <Label style={{ ...area(10, 11, 80), color: "#a8d3ce", textAlign: "center", fontSize: 39 }}>ஒரு ஆன்மிக விளக்கம்</Label>
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
      <g fill="none" stroke="#75aaa4">
        <path d="M128 269H832M480 126v263" strokeDasharray="2 8" opacity=".38" />
        <circle cx="480" cy="247" r="121" opacity=".21" /><circle cx="480" cy="247" r="138" opacity=".14" />
        <path d="M177 291H329m302 0h152" opacity=".45" />
      </g>
      <circle cx="480" cy="247" r={105 + center * 10} fill="#87b6a5" fillOpacity={center * .12}
        stroke="#e9ca86" strokeWidth="1.4" opacity={center} />
    </svg>
    <ConceptDiagram viewBox="0 0 960 540" nodes={[]} duration={beat * .6} colors={{ text: "#edf2dd" }}
      style={area(0, 0, 100, 100)} labels={[
        { id: "a", x: 253, y: 266, lang: "ta", text: "அகரம்", size: 38, at: beat * .18 },
        { id: "plus-a", x: 366, y: 263, text: "+", size: 26, at: beat * .53 },
        { id: "u", x: 480, y: 266, lang: "ta", text: "உகரம்", size: 41, at: beat * .66 },
        { id: "plus-m", x: 594, y: 263, text: "+", size: 26, at: beat * .91 },
        { id: "m", x: 709, y: 266, lang: "ta", text: "மகரம்", size: 38, at: beat * 1.05 },
      ]} />
    <Caption style={{ ...area(39, 55, 22), fontSize: 45, textAlign: "center", color: "#f5d291", opacity: center }}>ஓம்</Caption>
  </SceneSurface>;
}

export function PageTurn({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  return <SceneSurface tone="traditionalInk" background="radial-gradient(ellipse at 54% 37%, #88624b, #382a2a)" dark>
    <div style={{ ...area(12, 12, 76, 76), transform: "rotate(-2deg)", boxShadow: "4px 11px 32px #281a1a" }}>
      <PaperAnimation effect="pageTurn" duration={beat * 1.06} preset="parchment"
        colors={{ surface: "#f5dfb8", edge: "#a77854" }}>
        <svg viewBox="0 0 730 400" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
          <path d="M27 49V28h34m608 0h34v21M27 351v21h34m608 0h34v-21" stroke="#98613e" fill="none" />
          <path d="M120 200h86m318 0h86M284 300h162" stroke="#98613e" fill="none" opacity=".49" />
          <path d="M340 127q24-44 51 0-28 19-51 0Z M365 110v32" fill="none" stroke="#98613e" opacity=".65" />
        </svg>
        <Caption style={{ ...area(16, 44, 68), opacity: cue(.68, .68), textAlign: "center",
          color: "#573429", fontSize: 74 }}>இன்னொரு விளக்கம்</Caption>
      </PaperAnimation>
    </div>
  </SceneSurface>;
}

const forms = [
  { id: "circle", kind: "circle", cx: 219, cy: 264, r: 62 },
  { id: "curve", kind: "path", d: "M419 308C446 307 484 290 505 253C518 233 524 213 544 207" },
  { id: "line", kind: "line", x1: 678, y1: 263, x2: 801, y2: 263 },
] satisfies AnimatedShape[];
const formNames = ["வட்டம்", "வளைவு", "நேர்கோடு"];
const meanings = ["முதலும் முடிவும் இல்லை", "அருளால் விரியும் செயல்", "தடையின்றித் தொடரும் செயல்"];

export function Forms({ seconds, step }: SceneProps & { step: number }) {
  const { beat, cue } = useCues(seconds);
  const activeX = [219, 480, 740][step];
  const recap = step === 2 ? cue(2.04, .75) : 0;
  const notes = step === 2 ? ["தொடக்கம்", "விரிவு", "தொடர்ச்சி"] : formNames;
  return <SceneSurface tone="parchment" background="radial-gradient(ellipse at 50% 43%, #faedd0, #e3c39b 76%, #c9a47e)">
    <Label style={{ ...area(9, 11, 82), textAlign: "center", color: "#764538", fontSize: 37 }}>இன்னொரு விளக்கம்</Label>
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
      <path d="M105 264H855" stroke="#996349" strokeDasharray="1 7" opacity=".46" />
      {[219, 480, 740].map((x) => <g key={x} fill="none" stroke="#b38a65">
        <circle cx={x} cy="264" r="91" opacity=".44" /><circle cx={x} cy="264" r="97" opacity=".24" />
        <path d={`M${x} 159v16m0 177v17m-106-105h16m179 0h16`} opacity=".53" />
      </g>)}
      <circle cx={activeX} cy="264" r={91 + cue(.25, 1.95) * 19} fill="none" stroke="#a95b40"
        opacity={.13 + .25 * (1 - cue(.25, 1.95))} />
      {step === 1 && <path d="M424 327q76-10 122-94m-107 97q83-7 125-86" fill="none"
        stroke="#a95b40" strokeDasharray="2 6" opacity={cue(.65, 1.12) * .57} />}
    </svg>
    <ShapeAnimation viewBox="0 0 960 540" style={area(0, 0, 100, 100)}
      shapes={forms.slice(0, step + 1).map((form, i) => ({
        ...form, at: i === step ? beat * .17 : 0, duration: i === step ? beat * 1.44 : 0,
        stroke: i === step ? "#8d4335" : "#a17356", width: i === step ? 6 : 4,
      }))} />
    {notes.slice(0, step + 1).map((name, i) => <div key={i} style={{ ...area([11.8, 39, 66.1][i], 70, 22),
      textAlign: "center", opacity: i === step ? cue(.77, .63) : 1 }}>
      <Label style={{ color: i === step ? "#813d31" : "#704e3e", opacity: 1 - recap }}>{formNames[i]}</Label>
      {step === 2 && <Label style={{ position: "absolute", inset: 0, color: "#813d31", opacity: recap }}>{name}</Label>}
    </div>)}
    <KineticTypography lang="ta" text={meanings[step]} reveal="line" delay={beat * .75} duration={beat * .62}
      style={{ ...area(10, 81, 80), textAlign: "center", color: "#53382e", fontSize: 51, fontWeight: 690 }} />
  </SceneSurface>;
}

export function Effort({ seconds }: SceneProps) {
  const { beat } = useCues(seconds);
  return <SceneSurface tone="layeredPaperCut" background="#e7d7ac">
    <Growth seconds={seconds} beat={beat} />
    <KineticTypography lang="ta" font="serif" text={"முயற்சி\nதொடரட்டும்"} reveal="line"
      delay={beat * .37} stagger={beat * .28} duration={beat * .76}
      style={{ ...area(8.5, 26, 45), fontSize: 91, lineHeight: 1.39, fontWeight: 720, color: "#304330" }} />
    <div style={{ ...area(9, 59, 36, .25), background: "#746343", opacity: .55 }} />
  </SceneSurface>;
}

function Engagement({ kind, children }: { kind: "like" | "subscribe"; children: ReactNode }) {
  return <span lang="en" style={{ display: "inline-flex", gap: 12, alignItems: "center", fontSize: 30 }}>
    <svg viewBox="0 0 32 32" width="35" height="35" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {kind === "like"
        ? <path d="M5 14h5v13H5zm5 1q5-3 6-10 4-2 5 2l-1 6h6q3 0 2 4l-3 8q-1 2-4 2H10" />
        : <path d="M4 10q0-3 4-3h16q4 0 4 3v12q0 3-4 3H8q-4 0-4-3zm9 1 9 5-9 5Z" />}
    </svg>
    {children}
  </span>;
}

export function Closing({ seconds }: SceneProps) {
  const { beat, cue } = useCues(seconds);
  return <SceneSurface tone="goldenDevotional" background="#432821" dark>
    <Coffee seconds={seconds} evening />
    <div style={{ ...area(7, 24, 52), color: "#fff0cc", textShadow: "0 3px 18px #29191b" }}>
      <KineticTypography lang="ta" font="serif" text="மீண்டும் சந்திப்போம்" reveal="line"
        delay={beat * .2} duration={beat * .7} style={{ fontSize: 73, fontWeight: 760 }} />
      <KineticTypography lang="ta" text="அடுத்த முறை, வேறொரு தலைப்பு" reveal="line"
        delay={beat * .82} duration={beat * .67} style={{ fontSize: 40, color: "#ffe0a7", marginTop: 19 }} />
      <div style={{ display: "flex", gap: 32, marginTop: 56, color: "#ffe1a7" }}>
        <span style={{ opacity: cue(1.2), transform: `translateY(${12 * (1 - cue(1.2))}px)` }}>
          <Engagement kind="like">Like</Engagement>
        </span>
        <span style={{ opacity: cue(1.54), transform: `translateY(${12 * (1 - cue(1.54))}px)` }}>
          <Engagement kind="subscribe">Subscribe</Engagement>
        </span>
      </div>
    </div>
  </SceneSurface>;
}
