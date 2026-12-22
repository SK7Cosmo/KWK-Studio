import { AbsoluteFill, Audio, Composition, Freeze, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Branding } from "../../components/Branding";
import { MascotCueLayer } from "../../mascot/MascotCueLayer";
import { reviewChoreography, type ChoreographyPlan } from "../../mascot/mascot-choreography";
import { officialClips } from "../../utils/production-branding";
import { AIDemonstration, art, font, Photo, PromptPresentation, DosaFractions, Poem } from "./AIDemonstration";
import manifest from "./scene-manifest.json";
import mascotPlan from "./mascot-plan.json";
import baselineMascotPlan from "./mascot-plan-pilot-baseline.json";
import { demoFrames, demoIds, fps, narrationSpans, pilotContentFrames, pilotFrames, pilotSegments, segments, reveal, type DemoId } from "./timeline";
import type { ReactNode } from "react";
import { CookingDemoV2 } from "./PilotDemoV2";
import { ChoreographyPicture, RevisedNarrationShot } from "./PilotVisualsV2";

const format = { width: 1920, height: 1080, fps };
const brand = { intro: officialClips.intro.file, outro: officialClips.outro.file, watermark: "watermark.png" };
type Shot = typeof manifest.segments[number];

function Header({ children, color = "#fff" }: { children: ReactNode; color?: string }) {
  return <div lang="ta" style={{ fontFamily: font, color, fontSize: 65, fontWeight: 750, lineHeight: 1.42 }}>{children}</div>;
}

function Editorial({ id, title, detail, side = "left", tint = "#213f42", children }: { id: string; title?: ReactNode; detail?: string; side?: "left" | "right"; tint?: string; children?: ReactNode }) {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  const progress = Math.min(1, f / Math.max(1,durationInFrames));
  const isLeft = side === "left";
  return <AbsoluteFill lang="ta" style={{ background: `linear-gradient(125deg,${tint},#172f35)`, color: "#fff", fontFamily: font }}>
    <div style={{ position: "absolute", width: 1000, height: 730, top: 175, left: isLeft ? 85 : 835, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 65px #06191555" }}>
      <Img src={art(id)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + .055*progress}) translateX(${(progress-.5)*12}px)` }}/>
      {title && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,#122a2bdf 0%,transparent 62%)" }}/>}
      {title && <div style={{ position: "absolute", bottom: 50, left: 50, right: 50, opacity: reveal(t,.3,.8) }}><Header>{title}</Header>{detail && <div style={{ fontSize: 31, marginTop: 13 }}>{detail}</div>}</div>}
    </div>
    {children}
  </AbsoluteFill>;
}

function Cinematic({ id, title, tint = "#203f3c", children }: { id: string; title?: ReactNode; tint?: string; children?: ReactNode }) {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1,durationInFrames));
  return <AbsoluteFill lang="ta" style={{ background: tint, fontFamily: font }}>
    <Photo id={id} style={{ transform: `scale(${1.025 + p*.05}) translateX(${(p-.5)*14}px)` }}/>
    {title && <><AbsoluteFill style={{ background: "linear-gradient(0deg,#102a2bd9 0%,transparent 58%)" }}/><div style={{ position: "absolute", left: 100, bottom: 95, right: 100, opacity: reveal(frame/fps,.1,.65) }}><Header>{title}</Header></div></>}
    {children}
  </AbsoluteFill>;
}

function Opening() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame/fps;
  return <Editorial id="A01" title={t >= 1.6 ? "நம்ம வீட்டிலும் AI!" : undefined} tint="#285047">
    {t >= 2.3 && <div style={{ position: "absolute", top: 50, left: 1100, width: 625, display: "flex", gap: 16, opacity: reveal(t,2.3,.6) }}>
      {["A02","A03","A04"].map((id,i) => <div key={id} style={{ width: 195, height: 125, borderRadius: 12, overflow: "hidden", opacity: reveal(t, 2.3+i*.3,.5) }}><Photo id={id}/></div>)}
    </div>}
  </Editorial>;
}

function RevealAI() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame/fps;
  return <Editorial id="A05" side="right" tint="#153a47">
    <div style={{ position: "absolute", top: 55, left: 865, display: "flex", alignItems: "center", gap: 36, fontFamily: font, opacity: reveal(t,6.4,.7) }}>
      <div style={{ fontSize: 98, fontWeight: 800, color: "#b8fff0", textShadow: "0 0 35px #78ead6" }}>AI</div>
      <div lang="ta" style={{ fontSize: 37, color: "#e8fff8" }}>நம்ம கையிலே ஒரு உதவியாளர்</div>
    </div>
    <div lang="ta" style={{ position: "absolute", left: 1170, top: 400, width: 190, textAlign: "center", opacity: reveal(t,6.5,.75), color: "#e8fff8", fontFamily: font }}>
      <div style={{ margin: "0 auto 20px", width: 110, height: 110, borderRadius: "50%", background: "radial-gradient(circle,#64d7dd65,transparent 72%)", boxShadow: "0 0 40px #71fff560", border: "1px solid #a5f9ed88", display: "grid", placeItems: "center", fontSize: 57 }}>✦</div>
      <div style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.4 }}>தமிழில்<br/>கேளுங்கள்</div>
    </div>
  </Editorial>;
}

function PreviewGrid() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame/fps;
  const cards = [["A19","சமையல்"],["A24","ஷாப்பிங்"],["A12","கல்வி"],["A04","பட்ஜெட்"],["A14","உணவு"],["A17","வாழ்த்து"]];
  return <AbsoluteFill lang="ta" style={{ background: "#152e35", padding: "75px 105px", fontFamily: font, color: "#fff" }}>
    <Header>ஒரு நாள் · ஆறு உதாரணங்கள்</Header>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 28 }}>
      {cards.map(([id,title],i) => <div key={id} style={{ position: "relative", height: 350, borderRadius: 20, overflow: "hidden", opacity: reveal(t,i*.82,.6), transform: `translateY(${(1-reveal(t,i*.82,.6))*25}px)` }}><Photo id={id}/><div style={{ position:"absolute", left: 0, right: 0, bottom: 0, background: "linear-gradient(0deg,#112a2bdc,transparent)", padding:"60px 25px 18px", fontSize: 30, fontWeight: 700 }}>{title}</div></div>)}
    </div>
  </AbsoluteFill>;
}

function CatCards({ diagram = false }: { diagram?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cats = diagram ? ["A06","A07","A08"] : ["A06","A07"];
  return <AbsoluteFill lang="ta" style={{ background: "#e9f0ec", color: "#234d4b", fontFamily: font, padding: "72px 90px" }}>
    <Header color="#234d4b">{diagram ? "உதாரணங்களிலிருந்து கற்றல்" : "இது பூனை"}</Header>
    <div style={{ display: "flex", alignItems: "center", gap: 28, flex: 1 }}>
      {cats.map((id,i) => <div key={id} style={{ flex: 1, opacity: reveal(frame/fps,.2+i*.8,.65) }}><div style={{ overflow: "hidden", height: diagram ? 400 : 620, borderRadius: 20 }}><Photo id={id}/></div><div style={{ textAlign: "center", fontSize: 34, paddingTop: 20 }}>{diagram && i===2 ? "அடையாளம் காணுதல்" : "பூனை"}</div></div>)}
    </div>
  </AbsoluteFill>;
}

function NarrationShot({ shot }: { shot: Shot }) {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f/fps;
  switch (shot.id) {
    case "S01a": return <Opening/>;
    case "S01b": return <Cinematic id={t < 5.2 ? "A02" : "A03"}/>;
    case "S01c": return <Editorial id={t < 4.7 ? "A04" : "A05"} tint="#624a43"/>;
    case "S01d": return <RevealAI/>;
    case "S01e": return <Editorial id="A05" title="கேள்வி கேட்கத் தெரிந்தாலே போதும்" tint="#245551"/>;
    case "S01f": return t < 9.35 ? <PreviewGrid/> : <Cinematic id="A05"/>;
    case "S02a": return <Editorial id="A05" title="செயற்கை நுண்ணறிவு" detail="Artificial Intelligence" side="left" tint="#253c62"/>;
    case "S02b": return <CatCards/>;
    case "S02c": return <Editorial id="A08" title="புதிய பூனையையும் அடையாளம் காணலாம்" side="right" tint="#374f5c"/>;
    case "S02d": return <CatCards diagram/>;
    case "S02e": return <Editorial id="A05" side="right" title={t < 11 ? "பதில் · யோசனை · படம்" : "ChatGPT · Gemini"} tint="#254e56"/>;
    case "S02f": return <Cinematic id="A01"/>;
    case "S03a": return <Editorial id={t < 5 ? "A01" : "A02"} side="left" tint="#4b6345"/>;
    case "S03b": return <Editorial id="A02" title={t < 6 ? "எத்தனை பேருக்கு?" : "எவ்வளவு நேரம்?"} side="right" tint="#48634c"/>;
    case "S03c": return <PromptPresentation id="D01" seconds={durationInFrames/fps}/>;
    case "S03d": return <Editorial id={t < 8 ? "A19" : "A01"} title="சமைப்பது நம்ம கையில்" tint="#496342"/>;
    case "S04b": return <Editorial id="A10" title="படத்துடன் கேட்கலாம்" side="right" tint="#693d52"/>;
    case "S05c": return <AbsoluteFill style={{ background: "#e8f0ec", fontFamily: font, padding: 80 }} lang="ta"><Header color="#285e77">தோசையும் பின்னங்களும்</Header><DosaFractions count={t < 3.3 ? 1 : t < 8.92 ? 2 : 3}/></AbsoluteFill>;
    case "S08c": return <AbsoluteFill style={{ background: "#fbebe6", padding: "110px 80px 80px", fontFamily: font }} lang="ta"><div style={{ position: "absolute", top: 35, right: 80, color: "#824a63", fontWeight: 700, fontSize: 28 }}>AI உதாரணம்</div><Poem count={1 + Number(t >= 2.9) + Number(t >= 5.58) + Number(t >= 8.52)}/></AbsoluteFill>;
    default: return <Cinematic id={shot.artworkIds[0] ?? "A05"}/>;
  }
}

const choreography = reviewChoreography(baselineMascotPlan as ChoreographyPlan, manifest, format);
const storyChoreography = reviewChoreography(mascotPlan as ChoreographyPlan, manifest, format);
const revisedMascotShots = new Set(["ep05-s01a", "ep05-s02c", "ep05-s03d"]);
const revisedPlans = choreography.plans.filter(plan => plan.cues.some(cue => revisedMascotShots.has(cue.id)));
export function EverydayAIPilot({ revision = 1, full = false }: { revision?: number; full?: boolean }) {
  const frame = useCurrentFrame();
  if (choreography.issues.length) throw new Error(choreography.issues.join("\n"));
  const storyDriven = revision === 3;
  if (storyDriven && storyChoreography.issues.length) throw new Error(storyChoreography.issues.join("\n"));
  const cut = full ? segments.filter(s => s.kind !== "hold" && s.kind !== "outro") : pilotSegments;
  const contentFrames = cut.at(-1)!.compositionEndFrameExclusive;
  const lastShot = cut.at(-1)!;
  const picture = (shot: Shot) => revision === 1 ? <NarrationShot shot={shot}/> : <RevisedNarrationShot shot={shot} fallback={<NarrationShot shot={shot}/>} storyDriven={storyDriven}/>;
  return <AbsoluteFill>
    {cut.map(s => <Sequence key={s.id} name={s.id} from={s.compositionStartFrame} durationInFrames={s.compositionEndFrameExclusive-s.compositionStartFrame}>
      {s.kind === "narration" && (storyDriven ? <ChoreographyPicture shot={s}>{picture(s)}</ChoreographyPicture> : picture(s))}
      {s.kind === "intro" && <Branding assets={brand} part="intro"/>}
      {s.kind === "demo" && (revision !== 1 && s.id === "D01" ? <CookingDemoV2/> : <AIDemonstration id={s.id as DemoId}/>)}
    </Sequence>)}
    {narrationSpans(cut).map(span => <Sequence key={span.from} from={span.from} durationInFrames={span.duration} trimBefore={span.sourceFrame}>
      <Audio src={staticFile("episodes/005-everyday-ai/narration.mp3")} volume={1}/>
      <MascotCueLayer plans={storyDriven ? storyChoreography.plans : revision === 2 ? revisedPlans : choreography.plans} design="v02" artworkPack="cinematic-v1" cinematicPolish/>
    </Sequence>)}
    {frame < contentFrames && cut.some(s => s.kind === "narration" && !(storyDriven && s.id === "S08c") && (revision !== 1 || s.id !== "S03c") && frame >= s.compositionStartFrame && frame < s.compositionEndFrameExclusive) &&
      <Branding assets={brand} part="watermark" style={{ position: "absolute", top: 38, right: 45, width: 105, height: 105, objectFit: "contain", opacity: .75 }}/>}
    <Sequence from={contentFrames} durationInFrames={21}><Freeze frame={lastShot.compositionEndFrameExclusive-lastShot.compositionStartFrame-1}>{picture(lastShot)}</Freeze></Sequence>
    <Sequence from={contentFrames+6} durationInFrames={5*fps}><Outro/></Sequence>
  </AbsoluteFill>;
}
function Outro() {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: reveal(f,0,15) }}><Branding assets={brand} part="outro"/></AbsoluteFill>;
}
function NarratedExample({ id }: { id: "D03" | "D06" }) {
  const shot = manifest.segments.find(s => s.id === (id === "D03" ? "S05c" : "S08c"))!;
  const shotFrames = shot.sourceEndFrameExclusive! - shot.sourceStartFrame!;
  const offset = id === "D06" ? demoFrames(id) : 0;
  return <AbsoluteFill>
    <Sequence from={offset} durationInFrames={shotFrames}>
      <NarrationShot shot={shot}/>
      <Audio src={staticFile("episodes/005-everyday-ai/narration.mp3")} trimBefore={shot.sourceStartFrame!} volume={1}/>
    </Sequence>
    <Sequence from={id === "D03" ? shotFrames : 0} durationInFrames={demoFrames(id)}>
      <AIDemonstration id={id}/>
    </Sequence>
  </AbsoluteFill>;
}
const pointingShot = manifest.segments.find(s => s.id === "S04b")!;
const pointingFrames = pointingShot.sourceEndFrameExclusive! - pointingShot.sourceStartFrame!;
function PointingReview() {
  return <AbsoluteFill>
    <NarrationShot shot={pointingShot}/>
    <Sequence from={0} durationInFrames={pointingFrames} trimBefore={pointingShot.sourceStartFrame!}>
      <Audio src={staticFile("episodes/005-everyday-ai/narration.mp3")} volume={1}/>
      <MascotCueLayer plans={choreography.plans} design="v02" artworkPack="cinematic-v1" cinematicPolish/>
    </Sequence>
  </AbsoluteFill>;
}
export function EverydayAIRegistration() {
  return <>
    <Composition id="KWK-EP05-Pilot" component={EverydayAIPilot} {...format} durationInFrames={pilotFrames}/>
    <Composition id="KWK-EP05-Pilot-V2" component={EverydayAIPilot} defaultProps={{ revision: 2 }} {...format} durationInFrames={pilotFrames}/>
    <Composition id="KWK-EP05-Pilot-Choreography" component={EverydayAIPilot} defaultProps={{ revision: 3 }} {...format} durationInFrames={pilotFrames}/>
    <Composition id="KWK-EP05-ChoreographyReview" component={EverydayAIPilot} defaultProps={{ revision: 3, full: true }} {...format} durationInFrames={manifest.compositionFrames}/>
    <Composition id="KWK-EP05-D01-V2" component={CookingDemoV2} {...format} durationInFrames={demoFrames("D01")}/>
    <Composition id="KWK-EP05-Pointing" component={PointingReview} {...format} durationInFrames={pointingFrames}/>
    {demoIds.map(id => <Composition key={id} id={`KWK-EP05-${id}`} component={AIDemonstration}
      defaultProps={{ id, sample: true }} {...format} durationInFrames={demoFrames(id)}/>)}
    {(["D03", "D06"] as const).map(id => {
      const shot = manifest.segments.find(s => s.id === (id === "D03" ? "S05c" : "S08c"))!;
      return <Composition key={id} id={`KWK-EP05-${id}-Narrated`} component={NarratedExample} defaultProps={{ id }} {...format}
        durationInFrames={demoFrames(id) + shot.sourceEndFrameExclusive! - shot.sourceStartFrame!}/>;
    })}
  </>;
}
