import type { ReactNode } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Photo, font } from "./AIDemonstration";
import { NarratedCookingPrompt } from "./PilotDemoV2";
import { reveal } from "./timeline";
import manifest from "./scene-manifest.json";
import choreography from "./mascot-plan.json";
import { cinematicRoot } from "../../mascot/mascot-cinematic";
import { storyScene } from "./StoryVisuals";

type Shot = typeof manifest.segments[number];
const textStyle = { fontFamily: font, fontSize: 61, fontWeight: 750, lineHeight: 1.43 } as const;
export function CinematicV2({ id, title, detail, children, right = false }: { id: string; title?: ReactNode; detail?: string; children?: ReactNode; right?: boolean }) {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const progress = frame / Math.max(1,durationInFrames);
  return <AbsoluteFill lang="ta" style={{ background: "#162f33", color: "#fff", fontFamily: font }}>
    <Photo id={id} style={{ transform: `scale(${1.015 + progress*.045}) translateX(${(progress-.5)*12}px)` }}/>
    {title && <>
      <AbsoluteFill style={{ background: "linear-gradient(0deg,#0c2428e8 0%,#122b3288 26%,transparent 56%)" }}/>
      <div style={{ position: "absolute", left: right ? 880 : 100, right: 100, bottom: 92, opacity: reveal(frame/fps,.15,.65), textShadow: "0 3px 16px #091e22aa" }}>
        <div style={textStyle}>{title}</div>
        {detail && <div style={{ marginTop: 14, fontSize: 34 }}>{detail}</div>}
      </div>
    </>}
    {children}
  </AbsoluteFill>;
}

function OnPhone({ label, query, answer, showAnswer = false, heroOnly = false }: { label: string; query: string; answer: string; showAnswer?: boolean; heroOnly?: boolean }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame/fps;
  const scale = 1.015 + .045*frame/Math.max(1,durationInFrames);
  return <AbsoluteFill lang="ta" style={{ background: "#1d3d42", fontFamily: font, color: "#fff" }}>
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
      <Photo id="A05"/>
      <div style={{ position: "absolute", left: 688, top: 188, width: 336, height: 696, borderRadius: 43, background: "#eaf3ee", color: "#173b39", overflow: "hidden", padding: "54px 20px 25px", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", width: 190, height: 34, background: "#101717", top: 0, left: 73, borderRadius: "0 0 26px 26px" }}/>
        <div style={{ fontSize: 23, fontWeight: 800, color: "#176c60", paddingBottom: 20, borderBottom: "2px solid #c6d9d2" }}>✦ AI உதவியாளர்</div>
        {heroOnly ? <div style={{ display:"grid", placeItems:"center", height:"74%", color:"#176c60", fontSize:88, fontWeight:800 }}>AI</div> : <><div style={{ marginTop: 26, padding: "18px 15px", borderRadius: 15, background: "#cce6db", fontSize: 25, fontWeight: 650, lineHeight: 1.53 }}>{query}</div>
        {showAnswer && <div style={{ marginTop: 23, padding: "17px 13px", borderRadius: 15, background: "#fff", fontSize: 24, lineHeight: 1.5, opacity: reveal(time,1,.6) }}>✦ {answer}</div>}
        <div style={{ position: "absolute", bottom: 25, left: 20, right: 20, border: "2px solid #a6c8bb", background: "#fff", borderRadius: 18, padding: "15px 20px", fontSize: 21 }}>கேளுங்கள் &nbsp; ↑</div></>}
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(90deg,#142e36a8,transparent 34%,transparent 55%,#102832c4 94%)" }}/>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 1090, right: 70, top: 160, padding: "36px 38px", borderRadius: 24, background: "#173637eb" }}>
      <div style={{ ...textStyle, fontSize: 53 }}>{label}</div>
      {!heroOnly && <><div style={{ fontSize: 37, marginTop: 30, lineHeight: 1.55, color: "#d5f1e8" }}>{query}</div>
      {showAnswer && <div style={{ fontSize: 34, marginTop: 30, lineHeight: 1.55, borderTop: "2px solid #87b8ac", paddingTop: 24, opacity: reveal(time,1,.6) }}>{answer}</div>}</>}
    </div>
  </AbsoluteFill>;
}
function GreetingOnCard({ compact = false }: { compact?: boolean }) {
  return <div lang="ta" style={{ position:"absolute", left:"12%", right:"12%", top:"31%", textAlign:"center", fontFamily:font, color:"#79445c", fontSize:compact ? 51 : 70, fontWeight:750, lineHeight:1.6 }}>இனிய பிறந்தநாள்<br/>வாழ்த்துகள்!</div>;
}
function AbilityExamples() {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const t=frame/fps;
  // Phrase onsets on S02e source clock: 104.36 s, 105.94 s, 109.62 s.
  if(t>=11.32) return <OnPhone label="ChatGPT · Gemini" query="தமிழில் கேட்கலாம்" answer="உங்கள் தேவைக்கு ஏற்ப உதவி கிடைக்கும்." showAnswer/>;
  const choices = [
    { art:"A19", label:"கேள்விக்கு பதில்", query:"என்ன சமைக்கலாம்?", answer:"உருளைக்கிழங்கு மசாலா"},
    { art:"A24", label:"யோசனைகள்", query:"எந்த நிறம் பொருந்தும்?", answer:"பச்சை நிறப் புடவை"},
    { art:"A17", label:"படம்", query:"வாழ்த்து அட்டை உருவாக்கு", answer:"பிறந்தநாள் வாழ்த்து"},
  ];
  const choice=choices[t < 6.06 ? 0 : t < 7.64 ? 1 : 2];
  return <AbsoluteFill lang="ta" style={{ fontFamily: font, background: "#eaf3ef", color: "#163b39", display:"flex", flexDirection:"row" }}>
    <div style={{ width:"53%", padding: "80px 52px 80px 80px", display:"flex", flexDirection:"column", justifyContent:"center" }}>
      <div style={{ color:"#176c60", fontSize: 32, fontWeight:700, marginBottom:25 }}>✦ AI உதாரணம்</div>
      <div style={{ ...textStyle, fontSize: 60, marginBottom: 32 }}>{choice.label}</div>
      <div style={{ background:"#d2e8dd", padding:"28px 32px", borderRadius:24, fontSize:40, lineHeight:1.45 }}>{choice.query}</div>
      <div style={{ background:"#fff", borderRadius:24, padding:"30px 32px", marginTop:24, fontSize:39, fontWeight:650, lineHeight:1.45 }}>✦ &nbsp;{choice.answer}</div>
    </div>
    <div style={{ flex:1, height:"100%", position:"relative" }}><Photo id={choice.art}/>{choice.art === "A17" && <GreetingOnCard compact/>}</div>
  </AbsoluteFill>;
}
function Montage() {
  const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const t=frame/fps;
  const shots = [["A19","சமையல்"],["A24","ஷாப்பிங்"],["A12","கல்வி"],["A04","பட்ஜெட்"],["A14","உணவு"],["A17","வாழ்த்து"]];
  const [id,title] = shots[Math.min(5,Math.floor(t/1.82))];
  return <CinematicV2 id={id} title={title}>{id === "A17" && <GreetingOnCard/>}</CinematicV2>;
}
function CatRecognition() {
  return <AbsoluteFill lang="ta" style={{ background:"#1b383e", fontFamily:font, color:"white" }}>
    <div style={{ position:"absolute", inset:"0 0 0 32%", overflow:"hidden" }}><Photo id="A08" style={{ objectPosition:"48% 50%" }}/></div>
    <AbsoluteFill style={{ background:"linear-gradient(90deg,#19363df8 0%,#19363de8 30%,transparent 58%)" }}/>
    <div style={{ position:"absolute", top:95, left:105, width:560, ...textStyle, fontSize:48 }}>புதிய பூனையையும்<br/>அடையாளம் காணலாம்</div>
  </AbsoluteFill>;
}

export function RevisedNarrationShot({ shot, fallback, storyDriven = false }: { shot: Shot; fallback: ReactNode; storyDriven?: boolean }) {
  const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const t=frame/fps;
  const cueWindow = storyDriven ? performanceWindow(shot) : undefined;
  const performing = cueWindow && t >= cueWindow.start && t < cueWindow.end;
  const Story = storyScene(shot.id);
  if (Story) return <Story/>;
  switch (shot.id) {
    case "S01a": return <CinematicV2 id="A01" title={t>=1.5 ? "நம்ம வீட்டிலும் AI!" : undefined}/>;
    case "S01b": return <CinematicV2 id={t<5.2 ? "A02" : "A03"}/>;
    case "S01c": return t<4.7 ? <CinematicV2 id="A04"/> : <OnPhone label="ஒரு உதவியாளர்" query="செலவுகளைக் கணக்கிடலாமா?" answer="செலவுகளைப் பட்டியலிடுங்கள்." showAnswer/>;
    case "S01d": return <OnPhone label={t<6.4 ? "தமிழில் கேளுங்கள்" : "அதுதான் AI!"} query="என்ன சமைக்கலாம்?" answer="வீட்டில் என்ன இருக்கிறது?" showAnswer={t>=3} heroOnly={Boolean(performing)}/>;
    case "S01e": return <OnPhone label="கேள்வி கேட்கத் தெரிந்தாலே போதும்" query="எளிய தமிழில் விளக்குங்கள்" answer="நிச்சயமாக!" showAnswer/>;
    case "S01f": return <Montage/>;
    case "S02a": return <OnPhone label="செயற்கை நுண்ணறிவு" query="Artificial Intelligence" answer="உதாரணங்கள் மூலம் கற்றல்" showAnswer heroOnly={Boolean(performing)}/>;
    case "S02c": return <CatRecognition/>;
    case "S02e": return <AbilityExamples/>;
    case "S03a": return <CinematicV2 id={t<5 ? "A01" : "A02"}/>;
    case "S03b": return <CinematicV2 id="A02" title={storyDriven && cueWindow && t < cueWindow.end ? undefined : t<7.8 ? "எத்தனை பேருக்கு?" : "எவ்வளவு நேரத்துக்குள்?"}/>;
    case "S03c": return <NarratedCookingPrompt/>;
    case "S03d": return <CinematicV2 id={t<8 ? "A19" : "A01"} title="சமைப்பது நம்ம கையில்"/>;
    case "S08a":
    case "S08d": return storyDriven && performing ? <CinematicV2 id="A16"/> : fallback;
    default: return fallback;
  }
}

// The semantic cue is on the narration scene clock; picture time is shot-local.
function performanceWindow(shot: Shot) {
  const cue = choreography.beats.find(beat => beat.shotId === shot.id)?.performance;
  const scene = manifest.scenes.find(scene => scene.id === shot.sceneId);
  if (!cue || !scene || shot.sourceStartFrame == null) return undefined;
  const start = scene.startSeconds + cue.at - shot.sourceStartFrame / manifest.fps;
  return { start, end: start + cue.duration, right: cue.position.x > .5 };
}

const existingMargin = new Set(["S01a", "S01d", "S02a", "S02c", "S04a", "S04b", "S05a", "S06c", "S07a", "S07d", "S08d", "S09a"]);

/** Create space only around a performance. The original picture stays together,
 * including its existing captions, and returns to full-screen after release. */
export function ChoreographyPicture({ shot, children }: { shot: Shot; children: ReactNode }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const window = performanceWindow(shot);
  if (!window || existingMargin.has(shot.id) || (shot.id === "S01c" && time >= 4.7)) return <>{children}</>;
  const releaseEnd = Math.min((durationInFrames - 1) / fps, shot.id === "S01c" ? 4.7 : Infinity);
  const releaseDuration = Math.max(1 / fps, Math.min(.65, releaseEnd - window.end));
  const amount = Math.min(reveal(time, window.start - .65, .65), 1 - reveal(time, window.end, releaseDuration));
  if (amount <= 0) return <>{children}</>;
  const eased = amount * amount * (3 - 2 * amount);
  const scale = 1 - .38 * eased;
  const book = shot.id === "S05b";
  const backgroundPlate = shot.id === "S03a" && time >= 5 ? "A02"
    : shot.id === "S08a" || shot.id === "S08d" ? "A16" : shot.artworkIds[0];
  return <AbsoluteFill style={{ background: "#18373a" }}>
    <Photo id={backgroundPlate} style={{ position:"absolute", inset:0, filter:"blur(28px) saturate(.72)", transform:"scale(1.11)", opacity:.49 }}/>
    <AbsoluteFill style={{ background: window.right ? "linear-gradient(90deg,#18373a38,#18373aef 100%)" : "linear-gradient(90deg,#18373aef,#18373a38 100%)" }}/>
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: window.right ? "left center" : "right center" }}>{children}</AbsoluteFill>
    {book && amount > 0 && <Img src={staticFile(`${cinematicRoot}/knowledge-book.png`)} style={{ position:"absolute", left:144, top:130, width:403, height:200, objectFit:"contain", opacity:amount }}/>}
  </AbsoluteFill>;
}
