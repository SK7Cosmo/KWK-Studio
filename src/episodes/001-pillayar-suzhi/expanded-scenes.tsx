import type { ReactNode } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { ConceptDiagram } from "../../engines/ConceptDiagram";
import { KineticTypography } from "../../engines/KineticTypography";
import { PaperAnimation } from "../../engines/PaperAnimation";
import { StrokeDrawing } from "../../engines/StrokeDrawing";
import { FilterCoffeeSet } from "../../illustrations/FilterCoffeeSet";
import { progressAtFrame, type Easing } from "../../utils/timing";
import { secondsToFrames } from "../../utils/video";
import { Coffee } from "./artwork/Coffee";
import { ganeshaStudy } from "./artwork/Ganesha";
import { PillayarSuzhiMark } from "./artwork/PillayarSuzhiMark";
import { area, Caption, Engagement, Label, SceneSurface } from "./scenes";
import { beatsForScene, visualCues, type ExpandedSceneId, type ReviewScene } from "./visual-timing";

export const expansionPalette = {
  brown: "#432821", deepBrown: "#261613", cream: "#fff0cc", gold: "#ffe0a7",
  paper: "#faedd0", paperEdge: "#c9a47e", ink: "#674637", accentInk: "#8d4335",
};

export type ExpansionTheme = Partial<typeof expansionPalette>;
type SceneProps = { clip: ReviewScene; theme?: ExpansionTheme };

export function useSceneTime(clip: ReviewScene) {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const at = (seconds: number) => secondsToFrames(seconds, fps) - clip.audioFrom;
  const local = (seconds: number) => at(seconds) / fps;
  const cue = (seconds: number, length = .5, easing: Easing = "inOutCubic") => progressAtFrame(frame, {
    delay: at(seconds), duration: Math.max(1, at(seconds + length) - at(seconds)), easing,
  });
  return { frame, fps, local, cue, seconds: clip.durationInFrames / fps, speech: (clip.speechStart - clip.audioFrom) / fps };
}

function BeatTrack({ id, clip, children }: { id: ExpandedSceneId; clip: ReviewScene; children: readonly ReactNode[] }) {
  const { fps } = useVideoConfig();
  return <>{beatsForScene(id, clip, fps).map((beat, index) => (
    <Sequence key={beat.id} name={`${beat.id} ${beat.name}`} from={beat.from} durationInFrames={beat.durationInFrames}>
      {children[index]}
    </Sequence>
  ))}</>;
}

function BeatFade({ duration, children }: { duration?: number; children: ReactNode }) {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const fade = secondsToFrames(.28, fps);
  const incoming = progressAtFrame(frame, { duration: fade, easing: "outCubic" });
  const outgoing = duration === undefined ? 1 : 1 - progressAtFrame(frame, { delay: duration - fade, duration: fade });
  return <AbsoluteFill style={{ opacity: incoming * outgoing }}>{children}</AbsoluteFill>;
}

export function ExpandedCoffee({ clip, theme, evening = false }: SceneProps & { evening?: boolean }) {
  const palette = { ...expansionPalette, ...theme };
  const id = evening ? "S12" : "S01";
  const { cue, local, fps, seconds, speech } = useSceneTime(clip);
  const beats = beatsForScene(id, clip, fps);
  const welcome = visualCues.S01;
  const close = visualCues.S12;
  const inset = { ...area(8, 29, 48), color: palette.cream, textShadow: "0 3px 18px #29191b" };
  const title = { fontSize: 70, fontWeight: 750 };
  const channel = <div lang="en" style={{ fontFamily: "Georgia, serif", fontSize: 36, letterSpacing: 2 }}>
    Koffee with Kamala
  </div>;
  const icons = { display: "flex", gap: 30, marginTop: 30, color: palette.gold };
  const like = cue(close.like, .3);
  const subscribe = cue(close.subscribe, .35);
  const requests = <div style={{ ...inset, ...icons }}>
    <span style={{ opacity: like * (1 - .42 * subscribe) }}><Engagement kind="like" size={48}>Like</Engagement></span>
    <span style={{ opacity: subscribe }}><Engagement kind="subscribe" size={48}>Subscribe</Engagement></span>
  </div>;
  return <SceneSurface tone="goldenDevotional" background={palette.brown} dark>
    <Coffee evening={evening} seconds={seconds} camera={evening
      ? { to: { x: 8, scale: 1.017 }, at: local(close.next), duration: 3.6 }
      : { to: { x: 8, scale: 1.022 }, at: speech, duration: 8 }}
      vessel={<FilterCoffeeSet position={[evening ? 734 : 732, 474]} scale={evening ? .96 : 1}
        duration={seconds + .4} highlightIntensity={evening ? .67 : .78}
        steamIntensity={evening ? .65 : .75} steamSpeed={evening ? .85 : 1} />} />
    {evening ? <BeatTrack id={id} clip={clip}>
      <BeatFade duration={beats[0].durationInFrames}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 75% 76%, color-mix(in srgb, ${palette.gold} 8%, transparent), transparent 44%)` }} />
      </BeatFade>
      {requests}
      <AbsoluteFill style={{ opacity: 1 - cue(beats[3].sourceAt - .28, .28) }}>{requests}</AbsoluteFill>
      <BeatFade duration={beats[3].durationInFrames}>
        <Caption style={{ ...inset, ...title, fontSize: 58, opacity: 1 - cue(close.next - .25, .25) }}>இன்னைக்கு ஆன்மிகம்</Caption>
        <Caption style={{ ...inset, ...title, fontSize: 58, opacity: cue(close.next) }}>அடுத்த முறை,<br />வேறொரு தலைப்பு</Caption>
      </BeatFade>
      <Caption style={{ ...inset, ...title, opacity: cue(close.goodbye) }}>மீண்டும்<br />சந்திப்போம்</Caption>
    </BeatTrack> : <BeatTrack id={id} clip={clip}>
      <BeatFade duration={beats[0].durationInFrames}>
        <div style={inset}>
          <KineticTypography lang="ta" text="வணக்கங்க!" font="serif" reveal="line" duration={.55}
            style={{ ...title, fontSize: 96, marginBottom: 14 }} />
          <div style={{ opacity: cue(welcome.channel) }}>{channel}</div>
        </div>
      </BeatFade>
      <BeatFade duration={beats[1].durationInFrames}>
        <div style={inset}>{channel}<Caption style={{ ...title, marginTop: 18 }}>அறிமுக வீடியோ</Caption></div>
      </BeatFade>
      <BeatFade duration={beats[2].durationInFrames}>
        <div style={inset}>
          <Caption style={title}>உங்கள் ஆதரவுக்கு<br />நன்றி</Caption>
          <div style={icons}>
            <span style={{ opacity: cue(welcome.like) }}><Engagement kind="like" size={46} /></span>
            <span style={{ opacity: cue(welcome.subscribe) }}><Engagement kind="subscribe" size={46} /></span>
          </div>
        </div>
      </BeatFade>
      <BeatFade>
        <Caption style={{ ...inset, ...title, top: "22%" }}>முதல் தலைப்பு</Caption>
        <div style={{ ...area(10, 43, 40, 39), transform: `rotate(-5deg) scale(${1 + .06 * cue(welcome.page, 2.3)})`,
          boxShadow: "0 20px 40px #28150f99" }}>
          <PaperAnimation effect="notebook" preset="sketchbook" duration={1}
            colors={{ surface: palette.paper, edge: palette.paperEdge, ruling: "#77574026" }}>{null}</PaperAnimation>
        </div>
      </BeatFade>
    </BeatTrack>}
  </SceneSurface>;
}

const facePosition = area(14.2, 29, 30, 39);
const omPosition = area(55.8, 23, 30, 48);
const omStyle = { ...omPosition, display: "grid", placeItems: "center", lineHeight: 1, fontSize: 260 };
const organ = (part: number) => ({ viewBox: ganeshaStudy.viewBox, paths: [ganeshaStudy.paths[part]] });
const leftEar = organ(2);
const rightEar = organ(1);
const trunk = organ(4);

export function ExpandedResemblance({ clip, theme }: SceneProps) {
  const { paper, paperEdge, ink, accentInk } = { ...expansionPalette, ...theme };
  const { cue, local, fps } = useSceneTime(clip);
  const beats = beatsForScene("S05", clip, fps);
  const timing = visualCues.S05;
  const emphasis = cue(beats[2].sourceAt, .75) * (1 - cue(beats[4].sourceAt, .8));
  const draw = (artwork: typeof ganeshaStudy, at: number, duration: number) => <StrokeDrawing artwork={artwork}
    stroke={accentInk} strokeWidth={4} delay={local(at)} duration={duration} style={facePosition} />;
  const heading = (text: string) => <Label style={{ ...area(10, 10, 80), textAlign: "center", color: ink, fontSize: 42 }}>
    {text}</Label>;
  return <SceneSurface tone="pencilSketch" background={`radial-gradient(ellipse at 46% 22%, ${paper}, ${paperEdge})`}>
    <AbsoluteFill style={{ opacity: cue(beats[1].sourceAt, .5) }}>
      <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
        <g fill="none" stroke={ink}>
          <circle cx="280" cy="264" r="145" opacity=".24" /><circle cx="680" cy="264" r="145" opacity=".24" />
          <path d="M480 153v223" strokeDasharray="2 6" opacity=".43" />
          <path d="M315 312Q355 351 386 334M536 316Q579 354 627 319M238 214Q267 175 312 194M610 212Q649 171 692 192"
            pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - cue(timing.curl, 2.35)} strokeWidth="1.5" opacity=".62" />
        </g>
      </svg>
      <AbsoluteFill style={{ transformOrigin: "29% 50%", transform: `scale(${1 + emphasis * .075})` }}>
        <StrokeDrawing artwork={ganeshaStudy} mode="simultaneous" delay={local(beats[1].sourceAt)} duration={2.15}
          stroke={ink} easing="outCubic" style={facePosition} />
        <AbsoluteFill style={{ opacity: emphasis }}>
          {draw(leftEar, timing.leftEar, 1.5)}
          {draw(rightEar, timing.rightEar, 1.5)}
          {draw(trunk, timing.trunk, 4.65)}
        </AbsoluteFill>
      </AbsoluteFill>
      <Caption style={{ ...omStyle, color: ink, opacity: cue(timing.om, .65) * (1 - .33 * emphasis) }}>ௐ</Caption>
      <Label style={{ ...area(14, 80, 30), textAlign: "center", color: ink, opacity: cue(timing.faceLabel) }}>பிள்ளையாரின் முகம்</Label>
      <Label style={{ ...area(55.8, 80, 30), textAlign: "center", color: ink, opacity: cue(timing.om) }}>ஓம்</Label>
    </AbsoluteFill>
    <BeatTrack id="S05" clip={clip}>
      <BeatFade duration={beats[0].durationInFrames}>
        <Caption style={{ ...area(10, 14, 80), textAlign: "center", color: ink, fontSize: 58 }}>எப்படி பிள்ளையார் சுழி ஆனது?</Caption>
        <Caption style={{ ...area(32, 28, 36), textAlign: "center", color: accentInk, fontSize: 240,
          opacity: cue(timing.character) }}>உ</Caption>
      </BeatFade>
      {heading("ஒரு வடிவ ஒற்றுமை")}
      {heading("இடது காது முதல் வலது காது வரை")}
      {heading("தும்பிக்கையின் சுருள்")}
      {heading("ஒரு வடிவ ஒற்றுமை")}
    </BeatTrack>
  </SceneSurface>;
}

const soundNames = ["அகரம்", "உகரம்", "மகரம்"];
const letters = ["அ", "உ", "ம்"];
const soundSlots = [245, 480, 715];

export function ExpandedAum({ clip, theme }: SceneProps) {
  const { brown, deepBrown, cream, gold } = { ...expansionPalette, ...theme };
  const { cue, local, fps } = useSceneTime(clip);
  const beats = beatsForScene("S06", clip, fps);
  const timing = visualCues.S06;
  const gather = cue(timing.diagram, 1.25);
  const combine = cue(timing.combine, 1.1);
  const middle = cue(timing.middle, .85);
  const mark = cue(timing.mark, .7);
  const active = (index: number) => cue(timing.sounds[index], .22) *
    (index === 2 ? 1 - cue(beats[2].sourceAt, .45) : 1 - cue(timing.sounds[index + 1], .22));
  const ring = (opacity: number) => <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true"
    style={area(0, 0, 100, 100)}>
    <circle cx="480" cy="270" r="102" fill={gold} fillOpacity={.08 * opacity} stroke={gold}
      strokeWidth="1.5" opacity={opacity} />
  </svg>;
  return <SceneSurface tone="goldenDevotional" dark background={`radial-gradient(ellipse at 50% 48%, ${brown}, ${deepBrown})`}>
    <Label style={{ ...area(10, 10, 80), color: cream, textAlign: "center", fontSize: 42, opacity: gather }}>ஒரு ஆன்மிக விளக்கம்</Label>
    <Caption style={{ ...omStyle, left: `${55.8 - 16.8 * gather}%`, top: `${23 - 11 * gather}%`,
      width: `${30 - 8 * gather}%`, height: `${48 - 22 * gather}%`, fontSize: 260 - 112 * gather,
      color: gold, opacity: (1 - .58 * gather * (1 - combine)) * (1 - middle) }}>ௐ</Caption>
    <ConceptDiagram viewBox="0 0 960 540" nodes={[]} duration={.55} colors={{ text: cream }}
      style={area(0, 0, 100, 100)} labels={[
        ...soundNames.map((text, i) => ({ id: text, x: soundSlots[i], y: 247, lang: "ta" as const,
          text, size: 38, at: local(timing.names[i]) })),
        { id: "plus-a", x: 360, y: 248, text: "+", size: 29, at: local(timing.names[1]) },
        { id: "plus-m", x: 600, y: 248, text: "+", size: 29, at: local(timing.names[2]) },
      ]} />
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
      <path d="M245 332v22h470v-22m-235 22v21" fill="none" stroke={gold} strokeWidth="1.5"
        pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - combine} opacity={.85 * (1 - middle)} />
    </svg>
    {letters.map((letter, i) => <Caption key={letter} style={{ ...area(soundSlots[i] / 9.6 - 10, 49, 20),
      color: gold, textAlign: "center", fontSize: 62, opacity: cue(timing.sounds[i], .3) * (.66 + .34 * active(i)) }}>
      {letter}</Caption>)}
    <BeatTrack id="S06" clip={clip}>
      <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
        <path d="M169 270h622" stroke={gold} strokeDasharray="2 7" opacity={gather * .45} />
      </svg>
      <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
        {soundSlots.map((x, i) => <path key={x} d={`M${x - 25} 330h50`} stroke={gold} strokeWidth="2" opacity={active(i)} />)}
      </svg>
      <Caption style={{ ...area(37, 73, 26), textAlign: "center", color: gold, fontSize: 55, opacity: combine }}>ஓம்</Caption>
      {ring(middle)}
      <>{ring(middle)}
        <PillayarSuzhiMark ink={gold} progress={[1, 1, 1, 1, 1]} style={{ ...area(64, 60, 19, 29), opacity: mark }} />
        <Label style={{ ...area(40, 72, 20), color: gold, textAlign: "center", opacity: mark }}>உகரம்</Label>
      </>
    </BeatTrack>
  </SceneSurface>;
}

const markPosition = area(29, 22.5, 42, 49);

export function ExpandedForms({ clip, theme, step }: SceneProps & { step: 0 | 1 | 2 }) {
  const { paper, paperEdge, ink, accentInk } = { ...expansionPalette, ...theme };
  const { cue, fps } = useSceneTime(clip);
  const id = (["S08", "S09", "S10"] as const)[step];
  const beats = beatsForScene(id, clip, fps);
  const loop = visualCues.S08;
  const curve = visualCues.S09;
  const line = visualCues.S10;
  const strokes = [
    step > 0 ? 1 : cue(loop.loop, loop.closed - loop.loop),
    step === 2 ? 1 : step === 1 ? cue(curve.curve, curve.complete - curve.curve) : 0,
    step === 2 ? cue(line.extension, line.named - line.extension) : 0,
    step === 2 ? cue(line.upperBar, line.lowerBar - line.upperBar) : 0,
    step === 2 ? cue(line.lowerBar, line.barsDone - line.lowerBar) : 0,
  ] as const;
  const note = (text: string, opacity = 1) => <Caption style={{ ...area(10, 73, 80), color: ink,
    textAlign: "center", fontSize: 58, opacity }}>{text}</Caption>;
  const focus = (part: 0 | 1 | 2, opacity: number) => <PillayarSuzhiMark ink={accentInk}
    progress={[part === 0 ? strokes[0] : 0, part === 1 ? strokes[1] : 0, part === 2 ? strokes[2] : 0, 0, 0]}
    style={{ ...markPosition, opacity }} />;
  const recap = [line.beginning, line.expansion, line.continuation].map((at) => cue(at));
  const synthesis = cue(line.synthesis, .8);
  return <SceneSurface tone="parchment" background={`radial-gradient(ellipse at 50% 43%, ${paper}, ${paperEdge})`}>
    <Label style={{ ...area(9, 10, 82), textAlign: "center", color: ink, fontSize: 39 }}>இன்னொரு விளக்கம்</Label>
    <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true" style={area(0, 0, 100, 100)}>
      <path d="M105 264H313M647 264H855" stroke={ink} strokeDasharray="1 7" opacity=".46" />
      <path d="M309 139v-12h12m318 0h12v12M309 373v12h12m318 0h12v-12" fill="none" stroke={ink} opacity=".27" />
      {step === 2 && <path d="M112 172H848m-736 44h736m-736 88h736m-736 44h736" fill="none" stroke={ink}
        opacity={.13 * cue(line.ruling, 1.2)} />}
      {step === 1 && <circle cx="437" cy="157" r="12" fill="none" stroke={accentInk} strokeWidth="1.8"
        opacity={cue(curve.join) * (1 - cue(curve.curve, 1.2)) * .8} />}
    </svg>
    <PillayarSuzhiMark ink={ink} style={markPosition} progress={strokes} />
    {step === 0 && <BeatTrack id="S08" clip={clip}>
      {note("வட்டம்", cue(loop.closed - .8, .5) * (1 - cue(beats[1].sourceAt - .22, .22)))}
      {note("முதலும் முடிவும் இல்லை", cue(beats[1].sourceAt))}
    </BeatTrack>}
    {step === 1 && <BeatTrack id="S09" clip={clip}>
      {note("வட்டத்திலிருந்து", cue(curve.join, .65) * (1 - cue(beats[1].sourceAt - .37, .37)))}
      <>{note("அருளால் விரியும் செயல்", cue(beats[1].sourceAt, .7) * (1 - cue(curve.named, .42)))}
        {note("வளைவு", cue(curve.named, .42))}</>
    </BeatTrack>}
    {step === 2 && <>
      {["தொடக்கம்", "விரிவு", "தொடர்ச்சி"].map((label, i) => <Label key={label} style={{ ...area(12 + i * 26, 75, 24),
        fontSize: 48, textAlign: "center", color: accentInk,
        opacity: recap[i] * (1 - .28 * (recap[i + 1] ?? 0) * (1 - synthesis)) }}>{label}</Label>)}
      <BeatTrack id="S10" clip={clip}>
        {note("தடையின்றித் தொடரும் செயல்", cue(line.extension, .65) * (1 - cue(beats[1].sourceAt - .28, .28)))}
        {note("நேர்கோடு", cue(line.named, .45) * (1 - cue(beats[2].sourceAt - .28, .28)))}
        {focus(0, recap[0] * (1 - cue(beats[3].sourceAt - .31, .31)))}
        {focus(1, recap[1] * (1 - cue(beats[4].sourceAt - .31, .31)))}
        {focus(2, recap[2] * (1 - synthesis))}
        <Label style={{ ...area(15, 85, 70), color: ink, fontSize: 36, textAlign: "center",
          opacity: cue(beats[5].sourceAt, .25) }}>இப்போ புரியுதாங்க?</Label>
      </BeatTrack>
    </>}
  </SceneSurface>;
}
