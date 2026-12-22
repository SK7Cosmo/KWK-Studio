import type { ReactNode } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { font, Photo } from "./AIDemonstration";
import { cookingDemoTiming, interactionState, reveal, type InteractionTiming } from "./timeline";
import pack from "./demo-pack.json";

const ink = "#1b3538";
const teal = "#176c60";
const paper = "#f4f8f5";
const audioRoot = "episodes/005-everyday-ai/audio-v2/";
const prompt = [
  "உருளைக்கிழங்கு, வெங்காயம், தக்காளி இருக்கிறது.",
  "அடிப்படை மசாலா · இரண்டு பேர்",
  "20 நிமிடத்தில் என்ன சமைக்கலாம்?",
];
const steps = [
  "இரண்டு உருளைக்கிழங்குகளைச் சிறிய துண்டுகளாக நறுக்கவும்.",
  "எண்ணெய், கடுகு, வெங்காயம் சேர்த்து வதக்கவும்.",
  "தக்காளி, மஞ்சள், மிளகாய்த்தூள், உப்பு சேர்க்கவும்.",
  "உருளைக்கிழங்கு, சிறிது தண்ணீர் சேர்த்து மூடி வேகவிடவும்.",
];


/** Audio is mounted only inside the narration-free demonstration's Sequence. */
export function DemoAudio({ timing, music = "KWK_Cheerful_AI_Demo_24s.wav" }: { timing: InteractionTiming; music?: string }) {
  const { fps } = useVideoConfig();
  const frames = (seconds: number) => Math.round(seconds * fps);
  const end = frames(timing.duration);
  const sound = (file: string) => staticFile(audioRoot + file);
  const typingCueTimes = timing.typingCues.filter(at => at + .8 <= timing.typingEnd);
  return <>
    <Sequence durationInFrames={end}>
      <Audio src={sound(music)} volume={frame => .35 * Math.min(1, frame / frames(.65), Math.max(0, (end - 1 - frame) / frames(.85)))}/>
    </Sequence>
    {typingCueTimes.map(at => <Sequence key={at} from={frames(at)} durationInFrames={frames(.8)}><Audio src={sound("KWK_SFX_Typing.wav")} volume={.12}/></Sequence>)}
    <Sequence from={frames(timing.typingEnd)} durationInFrames={frames(.32)}><Audio src={sound("KWK_SFX_Digital_Beep.wav")} volume={.15}/></Sequence>
    <Sequence from={frames(timing.typingEnd)} durationInFrames={frames(timing.answerStart) - frames(timing.typingEnd)}><Audio src={sound("KWK_SFX_AI_Processing.wav")} volume={.12}/></Sequence>
    <Sequence from={frames(timing.answerStart)} durationInFrames={frames(.32)}><Audio src={sound("KWK_SFX_Digital_Beep.wav")} volume={.15}/></Sequence>
  </>;
}

export function DemoShell({ title, children }: { title: string; children: ReactNode }) {
  return <AbsoluteFill lang="ta" style={{ color: ink, background: paper, fontFamily: font, padding: "52px 88px 60px" }}>
    <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #c3d4cf", paddingBottom: 20, marginBottom: 26 }}>
      <div style={{ display: "flex", gap: 22, alignItems: "center", fontSize: 46, fontWeight: 750 }}><span style={{ color: teal, fontSize: 45 }}>✦</span>{title}</div>
      <span style={{ color: teal, fontWeight: 700, fontSize: 29 }}>AI உதாரணம்</span>
    </header>
    <div style={{ flex: 1, minHeight: 0, display: "flex", position: "relative" }}>{children}</div>
  </AbsoluteFill>;
}

/** Reveal complete words, preserving Tamil shaping and combining marks. */
export function TypedWords({ text, progress }: { text: string; progress: number }) {
  const words = text.split(" ");
  return <>{words.slice(0, Math.ceil(words.length * Math.max(0, Math.min(1, progress)))).join(" ")}</>;
}

export function PromptInteraction({ lines, time, typingEnd, processing = false, submitted = false, photo = "A02", narrated = false }: {
  lines: readonly string[]; time: number; typingEnd: number; processing?: boolean; submitted?: boolean; photo?: string; narrated?: boolean;
}) {
  return <div style={{ display: "flex", flex: 1, gap: 32 }}>
    <div style={{ width: "42%", overflow: "hidden", borderRadius: 26, position: "relative" }}>
      <Photo id={photo} style={{ transform: "scale(1.03)", objectPosition: "50% 50%" }}/>
      <AbsoluteFill style={{ background: "linear-gradient(0deg,#0d282578,transparent 44%)" }}/>
    </div>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff", borderRadius: 28, border: "2px solid #c8d9d2", overflow: "hidden" }}>
      <div style={{ padding: "28px 40px", borderBottom: "2px solid #e3ebe6", color: teal, fontSize: 32, fontWeight: 750 }}>✦ &nbsp; AI உதவியாளர்</div>
      <div style={{ padding: "38px 42px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ color: "#48605d", fontSize: 29, marginBottom: 20 }}>உங்கள் கேள்வி</div>
        <div style={{ background: "#e7f1ed", borderRadius: 24, padding: "28px 32px", minHeight: 286 }}>
          {lines.map((line, i) => {
            const duration = typingEnd / lines.length;
            const progress = (time - i * duration) / (duration * .85);
            return <div key={line} style={{ fontSize: 39, fontWeight: 580, lineHeight: 1.55, minHeight: 61, marginBottom: 13 }}>
              <TypedWords text={line} progress={submitted ? 1 : progress}/>
            </div>;
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, minHeight: 72 }}>
          <span style={{ fontSize: 29, color: teal, fontWeight: 650 }}>{processing ? "பதில் தயாராகிறது" + ".".repeat(1 + Math.floor(time * 4) % 3) : narrated ? "" : submitted ? "✓ கேள்வி அனுப்பப்பட்டது" : "▏"}</span>
          <span style={{ color: "white", background: teal, fontSize: 31, fontWeight: 650, padding: "14px 26px", borderRadius: 22 }}>{submitted ? "✓" : "அனுப்பு ↑"}</span>
        </div>
        {processing && <div style={{ height: 7, background: "#dcebe4", borderRadius: 8, overflow: "hidden" }}><div style={{ height: "100%", width: `${Math.min(100,Math.max(0,(time-typingEnd)*100/1.6))}%`, background: teal }}/></div>}
      </div>
    </div>
  </div>;
}
export function NarratedCookingPrompt() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return <AbsoluteFill lang="ta" style={{ fontFamily: font, color: "#fff", background: "#153637" }}>
    <AbsoluteFill style={{ bottom: 240 }}><Photo id="A02" style={{ objectPosition: "50% 52%", transform: `scale(${1.015 + Math.min(1,time/16)*.035})` }}/></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(0deg,#163637 0%,#163637 24%,#163637c0 34%,transparent 59%)" }}/>
    <div style={{ position: "absolute", left: 90, right: 90, bottom: 65 }}>
      <div style={{ fontSize: 45, fontWeight: 750, marginBottom: 24 }}>AI-யிடம் என்ன கேட்கலாம்?</div>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr .85fr 1fr", gap: 24 }}>
        {prompt.map((line,i) => <div key={line} style={{ color: "#e1f3ed", fontSize: 38, fontWeight: 600, lineHeight: 1.52, padding: "0 24px 0 0", borderRight: i<2 ? "2px solid #83b6aa" : undefined, opacity: reveal(time,[1.5,6.5,10.5][i],.6) }}>{line}</div>)}
      </div>
    </div>
  </AbsoluteFill>;
}

function Options({ time }: { time: number }) {
  const cards = pack.demos[0].visual.cards as string[][];
  const timeFromAnswer = time - cookingDemoTiming.answerStart;
  const selected = time >= cookingDemoTiming.selectionStart;
  return <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
    <div style={{ fontSize: 35, fontWeight: 700, marginBottom: 22 }}>நான்கு சமையல் யோசனைகள் <span style={{ fontSize: 27, marginLeft: 28, fontWeight: 500, color: "#466866" }}>சுமார் 20 நிமிடம்</span></div>
    <div style={{ display: "grid", flex: 1, gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 22, minHeight: 0 }}>
      {cards.map(([title, duration], i) => <div key={title} style={{ display: "flex", alignItems: "stretch", gap: 26, background: "#fff", border: `4px solid ${selected && i===0 ? teal : "#d7e3dd"}`, borderRadius: 24, overflow: "hidden", opacity: reveal(timeFromAnswer,i*.55,.3), boxShadow: selected && i===0 ? "0 0 0 5px #95c5b1" : undefined }}>
        <div style={{ width: "49%", flexShrink: 0 }}><Photo id={`A${19+i}`}/></div>
        <div style={{ alignSelf: "center", padding: "20px 22px 20px 0", fontSize: 38, fontWeight: 700, lineHeight: 1.4 }}>{title}<div style={{ marginTop: 22, fontSize: 30, fontWeight: 600, color: teal }}>{duration}</div>{selected && i===0 && <div style={{ marginTop: 12, fontSize: 26, color: teal }}>✓ தேர்வு</div>}</div>
      </div>)}
    </div>
    <div style={{ fontSize: 26, color: "#466866", marginTop: 20 }}>சமையல் நேரம் தோராயமானது.</div>
  </div>;
}
function Recipe({ time }: { time: number }) {
  const elapsed = time - cookingDemoTiming.recipeStart;
  const active = Math.min(3, Math.floor(elapsed/2.5));
  return <div style={{ display: "flex", gap: 34, flex: 1, alignItems: "stretch" }}>
    <div style={{ width: "41%", position: "relative", borderRadius: 26, overflow: "hidden", background: "#fff" }}>
      <Photo id="A19" style={{ height: "76%", objectPosition: "53% center" }}/>
      <div style={{ padding: "22px 30px", fontSize: 41, fontWeight: 750 }}>உருளைக்கிழங்கு மசாலா<div style={{ color: teal, marginTop: 12, fontSize: 30 }}>2 பேர் · சுமார் 20 நிமிடம்</div></div>
    </div>
    <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 14 }}>
      <div style={{ fontSize: 38, fontWeight: 750, margin: "0 0 8px" }}>எளிய செய்முறை</div>
      {steps.map((step,i) => <div key={step} style={{ display: "flex", flex: 1, alignItems: "center", gap: 24, background: active===i ? "#dcefe7" : "#fff", border: `2px solid ${active===i ? "#62a58c" : "#dbe7e0"}`, borderRadius: 21, padding: "20px 25px", opacity: reveal(elapsed,i*2.5,.3), fontSize: 35, fontWeight: 550, lineHeight: 1.42 }}>
        <span style={{ flex: "0 0 58px", height: 58, borderRadius: 30, background: teal, color: "white", display: "grid", placeItems: "center", fontWeight: 800 }}>{i+1}</span>{step}
      </div>)}
    </div>
  </div>;
}

export function CookingDemoV2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const state = interactionState(time,cookingDemoTiming);
  return <>
    <DemoShell title="சமையல்">
      {!state.answered ? <PromptInteraction lines={prompt} time={time} typingEnd={cookingDemoTiming.typingEnd} {...state}/>
        : time < cookingDemoTiming.recipeStart ? <Options time={time}/> : <Recipe time={time}/>}
    </DemoShell>
    <DemoAudio timing={cookingDemoTiming}/>
  </>;
}
