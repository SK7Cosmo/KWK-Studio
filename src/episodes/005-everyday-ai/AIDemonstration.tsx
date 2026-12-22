import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../../theme/tamilFonts";
import pack from "./demo-pack.json";
import { demoProgress, reveal, typedWords, type DemoId } from "./timeline";

export const art = (id: string) => staticFile(`episodes/005-everyday-ai/artwork/${id}.png`);
export const font = `"${tamilFonts.sans}", Arial, sans-serif`;
const palette: Record<DemoId, string> = { D01: "#27645b", D02: "#8b3956", D03: "#366b8d", D04: "#394d70", D05: "#4d7040", D06: "#824a63" };
const titles: Record<DemoId, string> = { D01: "சமையல்", D02: "புடவை தேர்வு", D03: "பின்னங்கள்", D04: "மாதச் செலவுகள்", D05: "வார உணவுத் திட்டம்", D06: "பிறந்தநாள் வாழ்த்து" };
const shortPrompts: Record<DemoId, string[]> = {
  D01: ["உருளைக்கிழங்கு, வெங்காயம், தக்காளி இருக்கிறது.", "அடிப்படை மசாலா • இரண்டு பேர்", "20 நிமிடத்தில் என்ன சமைக்கலாம்?"],
  D02: ["மெரூன் பிளவுஸ் இருக்கிறது.", "திருமண வரவேற்பு • ₹2,000 பட்ஜெட்", "மூன்று புடவை கலர், டிசைன் சொல்லுங்கள்."],
  D03: ["ஒரு தோசையை வைத்து", "அரை, கால் பின்னங்களை எளிமையாக விளக்குங்கள்."],
  D04: ["மாத வருமானம் ₹40,000", "வாடகை ₹10,000 · மளிகை ₹8,000 · கல்வி ₹5,000", "பில்கள் ₹3,000 · போக்குவரத்து ₹4,000 · இதர செலவுகள் ₹7,000", "மொத்தச் செலவு ₹37,000", "₹5,000 சேமிக்க என்ன செய்யலாம்?"],
  D05: ["தென்னிந்திய உணவுகள்", "ஒரு வாரத்திற்கான சத்தான காலை உணவுப் பட்டியல்"],
  D06: ["25 வருடத் தோழிக்குப் பிறந்தநாள்", "அன்பும் நகைச்சுவையும் கலந்த நான்கு வரி வாழ்த்து"],
};
const panel: CSSProperties = { background: "#fff", borderRadius: 28, boxShadow: "0 14px 36px #1b343417", overflow: "hidden" };
const caption: CSSProperties = { fontSize: 27, color: "#52646b", lineHeight: 1.45 };
const money = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Count a money value on the shot clock; used for the owner-confirmed budget figures. */
function CountMoney({ from, to, at, duration = 1.4 }: { from: number; to: number; at: number; duration?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.max(0, Math.min(1, (frame / fps - at) / duration));
  const eased = 1 - Math.pow(1 - p, 3);
  return <>{money(Math.round(from + (to - from) * eased))}</>;
}

export function Photo({ id, style }: { id: string; style?: CSSProperties }) {
  return <Img src={art(id)} style={{ width: "100%", height: "100%", objectFit: "cover", ...style }} />;
}

function Frame({ id, children, right }: { id: DemoId; children: ReactNode; right?: ReactNode }) {
  return <AbsoluteFill lang="ta" style={{ background: `linear-gradient(135deg, #f6f4ea 30%, ${palette[id]}26), #f6f4ea`, color: "#21383c", fontFamily: font, padding: "56px 85px" }}>
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #d5dfd8", height: 94, marginBottom: 34 }}>
      <div style={{ display: "flex", gap: 25, alignItems: "center" }}>
        <span style={{ width: 58, height: 58, borderRadius: 18, background: palette[id], color: "white", display: "grid", placeItems: "center", fontSize: 36 }}>✦</span>
        <div style={{ fontSize: 43, fontWeight: 750 }}>{titles[id]}</div>
      </div>
      <div style={{ color: palette[id], fontSize: 28, fontWeight: 700 }}>AI உதாரணம்</div>
    </header>
    <div style={{ position: "relative", flex: 1, display: "flex", gap: 32, minHeight: 0 }}>{children}{right}</div>
  </AbsoluteFill>;
}

export function PromptPresentation({ id, seconds }: { id: DemoId; seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const input = pack.demos.find(d => d.id === id)!.visual.input_artwork;
  return <Frame id={id}>
    <div style={{ ...panel, width: "44%", position: "relative" }}><Photo id={input} style={{ objectFit: id === "D02" ? "contain" : "cover", transform: `scale(${1 + time / seconds * .035})` }} /></div>
    <div style={{ ...panel, flex: 1, alignSelf: "center", padding: 48, border: "1px solid #d7dfdc" }}>
      <div style={{ ...caption, marginBottom: 30 }}>உங்கள் கேள்வி</div>
      {id === "D02" && <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 26, fontSize: 24 }}><Photo id="A10" style={{ width: 135, height: 90, borderRadius: 13 }} />📎 படம் இணைக்கப்பட்டது</div>}
      {shortPrompts[id].map((line, i, lines) => <div key={line} style={{ fontSize: 39, lineHeight: 1.64, fontWeight: 550, marginBottom: 8, opacity: reveal(time, i * seconds / (lines.length + 1), .7) }}>{line}</div>)}
      <div style={{ textAlign: "right", marginTop: 32 }}><span style={{ display: "inline-block", background: palette[id], color: "white", borderRadius: 18, padding: "14px 26px", fontSize: 30 }}>அனுப்பு ↑</span></div>
    </div>
  </Frame>;
}

function ImageCard({ id, title, subtitle, opacity = 1, emphasis = false }: { id: string; title: string; subtitle: string; opacity?: number; emphasis?: boolean }) {
  return <div style={{ ...panel, flex: 1, minWidth: 0, opacity, transform: `translateY(${(1-opacity)*22}px) scale(${emphasis ? 1.018 : 1})`, outline: emphasis ? "5px solid #b98a52" : "5px solid transparent", outlineOffset: -5, transition: "none" }}>
    <Photo id={id} style={{ height: 305 }} />
    <div style={{ padding: "25px 24px", fontSize: 31, fontWeight: 700, lineHeight: 1.38 }}>{title}<div style={{ ...caption, marginTop: 12 }}>{subtitle}</div></div>
  </div>;
}

function Cooking({ time }: { time: number }) {
  const items = pack.demos[0].visual.cards as string[][];
  const steps = ["உருளைக்கிழங்கைச் சிறிய துண்டுகளாக நறுக்கவும்.", "எண்ணெய், கடுகு, வெங்காயம் சேர்த்து வதக்கவும்.", "தக்காளி, மஞ்சள், மிளகாய்த்தூள், உப்பு சேர்க்கவும்.", "உருளைக்கிழங்கு, சிறிது தண்ணீர் சேர்த்து மூடி வேகவிடவும்."];
  if (time < 7.5) return <div style={{ width: "100%" }}><h2 style={{ fontSize: 40, margin: "3px 0 35px" }}>நான்கு சமையல் யோசனைகள்</h2><div style={{ display: "flex", gap: 22 }}>{items.map(([title, subtitle], i) => <ImageCard key={title} id={`A${19 + i}`} title={title} subtitle={subtitle} opacity={reveal(time, i * .68)} />)}</div><p style={{ ...caption, marginTop: 32 }}>சமையல் நேரம் தோராயமானது.</p></div>;
  return <div style={{ display: "flex", width: "100%", gap: 34 }}>
    <div style={{ ...panel, width: 620 }}><Photo id="A19" style={{ height: 491 }} /><div style={{ padding: 32, fontSize: 38, fontWeight: 750 }}>உருளைக்கிழங்கு மசாலா<div style={{ ...caption, marginTop: 16 }}>2 பேர் · சுமார் 20 நிமிடம்</div></div></div>
    <div style={{ ...panel, flex: 1, padding: "35px 45px" }}><div style={{ fontSize: 39, fontWeight: 750, marginBottom: 24 }}>எளிய செய்முறை</div>
      {steps.map((step, i) => <div key={step} style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 20, opacity: reveal(time, 7.5 + i * 1.15), fontSize: 31, lineHeight: 1.45 }}><span style={{ flex: "0 0 52px", height: 52, borderRadius: 26, background: "#e1eee4", display: "grid", placeItems: "center", fontWeight: 700 }}>{i+1}</span><span>{step}</span></div>)}
    </div>
  </div>;
}

function Shopping({ time }: { time: number }) {
  const cards = pack.demos[1].visual.cards as {color: string; design: string; swatch: string}[];
  // Compare one pairing at a time, then settle with all three visible.
  const emphasis = time < 2.6 || time > 9.6 ? -1 : Math.min(2, Math.floor((time - 2.6) / 2.4));
  return <div style={{ width: "100%" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 650, marginBottom: 24 }}><Photo id="A10" style={{ width: 135, height: 76, borderRadius: 14 }} />மெரூன் பிளவுஸ் · பொருத்தமான மூன்று வகைகள்</div>
    <div style={{ display: "flex", gap: 26 }}>{cards.map((c, i) => <ImageCard key={c.color} id={`A${23+i}`} title={c.color} subtitle={c.design} opacity={reveal(time, i*.8)} emphasis={emphasis === i} />)}</div>
    <p style={{ ...caption, marginTop: 22 }}>₹2,000 பட்ஜெட்டில் காட்டன் சில்க் / ஆர்ட் சில்க் வகைகளைத் தேடிப் பார்க்கலாம். விலை மாறலாம்.</p>
  </div>;
}

export function DosaFractions({ count = 3, active = count - 1 }: { count?: number; active?: number }) {
  return <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 32, justifyContent: "center" }}>
    {[1,2,4].map((parts, i) => {
      const shown = i < count;
      return <div key={parts} style={{ ...panel, flex: 1, maxWidth: 540, padding: "34px 24px", textAlign: "center", opacity: shown ? 1 : 0, outline: shown && active === i ? "5px solid #6fa3bd" : "5px solid transparent", outlineOffset: -5, transform: `scale(${shown && active === i ? 1.02 : 1})` }}>
      <svg width="350" height="350" viewBox="0 0 300 300">
        <defs><radialGradient id={`dosa-${parts}`}><stop stopColor="#f2ca68"/><stop offset=".86" stopColor="#dca150"/><stop offset="1" stopColor="#b96b2d"/></radialGradient></defs>
        <circle cx="150" cy="150" r="133" fill="#edf1e9" stroke="#cad7ce" strokeWidth="3"/>
        <circle cx="150" cy="150" r="116" fill={`url(#dosa-${parts})`}/>
        {parts > 1 && <path d={parts === 2 ? "M150 150 L150 34 A116 116 0 0 1 150 266 Z" : "M150 150 L150 34 A116 116 0 0 1 266 150 Z"} fill="#f5e6b8" stroke="#825022" strokeWidth="2"/>}
        {parts > 1 && <path d="M150 34V266" stroke="#825022" strokeWidth="3"/>}
        {parts === 4 && <path d="M34 150H266" stroke="#825022" strokeWidth="3"/>}
      </svg>
      <div style={{ fontSize: 70, fontWeight: 800, color: "#285e77" }}>{["1","½","¼"][i]}</div>
      <div style={{ fontSize: 37, fontWeight: 650 }}>{["முழு தோசை","அரை தோசை","கால் தோசை"][i]}</div>
      </div>;
    })}
  </div>;
}

function Budget({ time }: { time: number }) {
  const v = pack.demos[3].visual;
  const expenses = v.expenses!;
  return <div style={{ display: "flex", width: "100%", gap: 28 }}>
    <div style={{ ...panel, flex: 1.55, padding: "30px 34px" }}>
      <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 8 }}>வருமானம் {money(v.income!)} / மாதம்</div>
      <div style={{ ...caption, marginBottom: 17 }}>உறுதி செய்த முழுச் செலவுப் பட்டியல்</div>
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 155px 146px", gap: "16px 16px", alignItems: "center", fontSize: 25 }}>
        <span/><span/><b style={{ color: "#526d85", textAlign: "right", fontSize: 22 }}>தற்போது</b><b style={{ color: "#2e765d", textAlign: "right", fontSize: 22 }}>பரிந்துரை</b>
        {expenses.map((e, i) => <div key={e.label} style={{ display: "contents" }}>
          <span style={{ opacity: reveal(time, i *.35) }}>{e.label}</span>
          <div style={{ display: "grid", gap: 5, opacity: reveal(time, i*.35) }}><div style={{ background: "#849bb1", height: 14, borderRadius: 7, width: `${e.before/100}%` }}/><div style={{ background: "#328365", height: 14, borderRadius: 7, width: `${(e.before + (e.after-e.before)*reveal(time, 3+i*.32, .8))/100}%` }}/></div>
          <span style={{ textAlign: "right" }}>{money(e.before)}</span><span style={{ textAlign: "right", opacity: reveal(time, 3+i*.32), fontWeight: e.before !== e.after ? 750 : 400 }}>{money(e.after)}</span>
        </div>)}
      </div>
      <div style={{ marginTop: 22, borderTop: "2px solid #d9e1e2", paddingTop: 18, fontSize: 30, fontWeight: 700 }}>மொத்தச் செலவு {money(v.total_before!)} → <CountMoney from={v.total_before!} to={v.total_after!} at={3}/></div><div style={{ ...caption, marginTop: 18 }}>கல்வி, போக்குவரத்து உட்பட அனைத்து செலவுகளும் கணக்கில் உள்ளன.</div><div style={{ ...caption, color: "#267257", marginTop: 15 }}>மளிகை −₹500 · பில்கள் −₹300 · இதர செலவுகள் −₹1,200</div>
    </div>
    <div style={{ ...panel, flex: 1, padding: "42px 36px", display: "flex", flexDirection: "column", justifyContent: "center", opacity: reveal(time, 4.9) }}>
      <div style={{ fontSize: 32, color: "#426356", fontWeight: 700 }}>மாத சேமிப்பு</div>
      <div style={{ fontSize: 61, fontWeight: 700, color: "#65798a" }}>{money(v.savings_before!)}</div>
      <div style={{ height: 25, background: "#aab9c5", borderRadius: 12, width: "60%", margin: "12px 0 27px" }}/>
      <div style={{ fontSize: 84, fontWeight: 800, color: "#267257" }}><CountMoney from={v.savings_before!} to={v.savings_after!} at={5.2}/></div>
      <div style={{ height: 27, background: "#328365", borderRadius: 14, width: `${60+40*reveal(time,5.1,.9)}%`, margin: "12px 0 30px" }}/>
      <div style={{ fontSize: 34, color: "#267257", fontWeight: 750 }}>+ {money(2000)}</div>
      <div style={{ ...caption, marginTop: 20 }}>செலவைக் குறைக்க முடிந்தால் மட்டுமே. இவை பரிந்துரைகள்.</div>
    </div>
  </div>;
}

function Calendar({ time }: { time: number }) {
  const days = pack.demos[4].visual.days!;
  return <div style={{ width: "100%" }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>{days.map(([day, meal], i) => <div key={day} style={{ ...panel, opacity: reveal(time, i*.85), display: "flex", flexDirection: "column" }}>
      <Photo id={i === 0 ? "A14" : `A${25+i}`} style={{ height: 162 }} /><div style={{ padding: "13px 20px", fontSize: 27, fontWeight: 700 }}>{day}<div style={{ fontSize: 25, fontWeight: 450, lineHeight: 1.4, marginTop: 3 }}>{meal}</div></div>
    </div>)}</div><div style={{ ...caption, marginTop: 18 }}>பொதுவான உணவு யோசனைகள் · தனிப்பட்ட தேவைக்கு ஏற்ப மாற்றலாம்.</div>
  </div>;
}

export function Poem({ count = 4 }: { count?: number }) {
  return <div style={{ ...panel, flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8f2" }}>
    <div style={{ width: "37%", height: "100%" }}><Photo id="A16"/></div>
    <div style={{ flex: 1, padding: 50, textAlign: "center" }}>
      <div style={{ color: "#824a63", fontSize: 35, marginBottom: 38 }}>25 ஆண்டுகள் நட்பு</div>
      {pack.demos[5].visual.lines!.map((line, i) => <div key={line} style={{ fontSize: 37, fontWeight: 550, lineHeight: 1.95, opacity: i < count ? 1 : 0 }}>{line}</div>)}
    </div>
  </div>;
}

export function AIDemonstration({ id, sample = false }: { id: DemoId; sample?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state = demoProgress(id, frame, fps);
  if (!state.visible) {
    const lines = shortPrompts[id];
    const typedWindow = Math.max(.3, state.responseStart - .35);
    const sent = state.time >= state.responseStart - .3;
    return <Frame id={id}>
      <div style={{ ...panel, flex: 1, padding: "62px 65px", alignSelf: "center" }}>
        <div style={{ ...caption, marginBottom: 23 }}>உங்கள் கேள்வி</div>
        {lines.map((line, i) => {
          const progress = (state.time - i * typedWindow / (lines.length + .5)) / .5;
          const typing = progress > 0 && progress < 1;
          return <div key={line} style={{ fontSize: 39, lineHeight: 1.6, minHeight: 62 }}>{typedWords(line, progress)}{typing && <span style={{ color: palette[id], fontWeight: 300 }}>▏</span>}</div>;
        })}
        {id === "D02" && <Photo id="A10" style={{ width: 260, height: 146, borderRadius: 15, marginTop: 22 }}/>}
        <div style={{ height: 8, background: "#dfeae5", borderRadius: 8, overflow: "hidden", marginTop: 24 }}>
          <div style={{ height: "100%", width: `${Math.min(100, Math.max(0, (state.time - (state.responseStart - .6)) / .6) * 100)}%`, background: palette[id] }}/>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, alignItems: "center" }}>
          <span style={{ ...caption }}>{sent ? "பதில் தயாராகிறது" + ".".repeat(1 + Math.floor(state.time * 5) % 3) : " "}</span>
          <span style={{ background: palette[id], color: "white", padding: "15px 28px", borderRadius: 17, fontSize: 28, transform: `scale(${sent ? .94 : 1})` }}>{sent ? "✓ அனுப்பப்பட்டது" : "அனுப்பு ↑"}</span>
        </div>
      </div>
    </Frame>;
  }
  const t = state.response;
  return <Frame id={id}><div style={{ display: "flex", width: "100%", opacity: Math.min(1, reveal(t,0,.25)+.15) }}>
    {id === "D01" && <Cooking time={t}/>}
    {id === "D02" && <Shopping time={t}/>}
    {id === "D03" && <DosaFractions count={1 + Number(t >= .9) + Number(t >= 2.5)} active={t >= 2.5 ? 2 : t >= .9 ? 1 : 0}/>}
    {id === "D04" && <Budget time={t}/>}
    {id === "D05" && <Calendar time={t}/>}
    {id === "D06" && (sample ? <Poem count={Math.min(4, 1+Math.floor(t/0.55))}/> : <div style={{ ...panel, width: "100%", display: "flex", alignItems: "center", gap: 55, padding: 45 }}>
      <Photo id="A17" style={{ width: "55%", height: "100%", objectFit: "contain" }}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 42, color: "#824a63", fontWeight: 700 }}>பிறந்தநாள் வாழ்த்து</div>
        <div style={{ marginTop: 30, display: "grid", gap: 18 }}>
          {[0,1,2,3].map(i => <div key={i} style={{ height: 20, borderRadius: 10, background: i === 0 ? "#824a63" : "#e7c9d4", width: `${88 - i * 9}%`, opacity: reveal(t, .15 + i * .5, .45) }}/>)}
        </div>
        <div style={{ marginTop: 34, fontSize: 31, color: "#824a63", fontWeight: 700, opacity: reveal(t, 2.2, .5) }}>✓ நான்கு வரி தயார்</div>
      </div>
    </div>)}
  </div></Frame>;
}
