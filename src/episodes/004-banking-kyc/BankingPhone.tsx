import { type CSSProperties } from "react";
import { Img } from "remotion";
import { PortraitSilhouette, SpecimenCard, VerificationIndicator } from "./BankingVisualKit";

const section: CSSProperties = { background: "#f8fbfe", border: "2px solid #d7e4eb", borderRadius: 22, padding: "16px 21px" };
const muted = "#455d71";

function CameraFrame({ children, active }: { children: React.ReactNode; active: boolean }) {
  return <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center",
    borderRadius: 16, overflow: "hidden", background: "linear-gradient(145deg,#d8eceb,#adc7ce)" }}>
    {children}
    {active && <svg viewBox="0 0 320 140" preserveAspectRatio="none" width="90%" height="88%"
      style={{ position: "absolute", inset: "6% 5%" }} aria-hidden="true">
      <path d="M7 33V7h38m230 0h38v26m0 74v26h-38m-230 0H7v-26" fill="none"
        stroke="#f9ffff" strokeWidth="4" strokeLinejoin="round" />
    </svg>}
  </div>;
}

function AuthenticationScreen({ time }: { time: number }) {
  const digits = Math.max(0, Math.min(8, Math.floor((time - .55) * 12)));
  const otp = Math.max(0, Math.min(6, Math.floor((time - 4) * 9)));
  const notify = Math.max(0, Math.min(1, (time - 2.35) * 4));
  const authenticated = time >= 6.7;
  const active = otp === 6 && !authenticated;
  const progress = Math.max(0, Math.min(1, (time - 4.75) / 1.9));
  return <>
    <div style={{ ...section, marginTop: 22, borderColor: time < 2.3 ? "#5596a7" : "#d7e4eb" }}>
      <div style={{ color: muted, fontSize: 25, fontWeight: 700 }}>Aadhaar</div>
      <div style={{ fontSize: 39, fontWeight: 800, letterSpacing: 4, height: 48 }}>
        {Array.from({ length: 8 }, (_, i) => <span key={i} style={{ opacity: i < digits ? 1 : .15, marginLeft: i === 4 ? 14 : 0 }}>•</span>)}
      </div>
    </div>
    <div style={{ ...section, padding: "13px 19px", marginTop: 15, background: "#dceef2", color: "#23475b",
      opacity: notify, transform: `translateY(${10 * (1 - notify)}px)`, minHeight: 91 }}>
      <strong style={{ fontSize: 29 }}>OTP received</strong>
      <div style={{ fontSize: 21, marginTop: 3 }}>Example notification</div>
    </div>
    <div style={{ ...section, marginTop: 15, borderColor: time >= 3.75 && otp < 6 ? "#5596a7" : "#d7e4eb" }}>
      <div style={{ color: muted, fontSize: 25, fontWeight: 700 }}>Enter OTP</div>
      <div style={{ display: "flex", gap: 7, marginTop: 10 }}>{Array.from({ length: 6 }, (_, i) =>
        <div key={i} style={{ flex: 1, height: 46, border: "1px solid #b7cad4", textAlign: "center",
          borderRadius: 8, background: i < otp ? "#e4f0f4" : "#fff", fontSize: 32, fontWeight: 800 }}>
          {i < otp ? "•" : ""}
        </div>)}</div>
    </div>
    <div style={{ marginTop: 18, minHeight: 64, fontSize: 30 }}>
      {authenticated ? <VerificationIndicator>Identity verified</VerificationIndicator> : active ?
        <><VerificationIndicator status="working">Authenticating</VerificationIndicator>
          <div style={{ height: 5, marginTop: 10, background: "#d5e5e9", borderRadius: 6 }}>
            <div style={{ background: "#287f88", height: "100%", width: `${100 * progress}%`, borderRadius: 6 }} />
          </div></> : null}
    </div>
  </>;
}

function VideoScreen({ time, officerSrc, stage }: { time: number; officerSrc: string; stage?: "call" | "evidence" }) {
  const document = time >= 3.4;
  const reviewed = time >= 6.55;
  return <>
    <div style={{ ...section, padding: 10, marginTop: 15 }}>
      <div style={{ position: "relative", aspectRatio: "1376 / 768", background: "#1b3443" }}>
        <Img src={officerSrc} alt="Illustrated bank officer" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
        <span style={{ position: "absolute", bottom: 9, left: 9, padding: "5px 9px", borderRadius: 7,
          background: "#16303c", color: "#fff", fontSize: 22, fontWeight: 700 }}>Bank officer</span>
      </div>
    </div>
    <div style={{ ...section, padding: 10, marginTop: 11, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 750, margin: "2px 4px 7px" }}>Applicant</div>
        <div style={{ height: 119 }}><CameraFrame active={stage !== "call" && !document}>
          <div style={{ width: 105, height: 106 }}><PortraitSilhouette /></div>
        </CameraFrame></div>
      </div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 750, margin: "2px 4px 7px" }}>Document</div>
        <div style={{ height: 119 }}><CameraFrame active={document && !reviewed}>
          <div style={{ width: 140, opacity: document ? 1 : 0 }}><SpecimenCard kind="aadhaar" /></div>
        </CameraFrame></div>
      </div>
    </div>
    <div style={{ marginTop: 15, fontSize: 27 }}>
      {reviewed ? <VerificationIndicator>Review complete</VerificationIndicator> :
        <VerificationIndicator status="working">{stage === "call" ? "Illustrative call" : document ? "Checking document" : "Framing applicant"}</VerificationIndicator>}
    </div>
  </>;
}

function CaptureScreen({ time }: { time: number }) {
  const captured = time >= 1.7;
  return <>
    <div style={{ ...section, height: 280, marginTop: 24, padding: 13 }}>
      <CameraFrame active={!captured}>
        <div style={{ width: 194, height: 210 }}><PortraitSilhouette /></div>
      </CameraFrame>
    </div>
    <div style={{ marginTop: 24, fontSize: 31 }}>
      {captured ? <VerificationIndicator>Photo captured</VerificationIndicator> :
        <VerificationIndicator status="working">Frame the portrait</VerificationIndicator>}
    </div>
    <div style={{ position: "absolute", inset: 0, background: "#f6fdff", pointerEvents: "none",
      opacity: captured ? Math.max(0, .78 - (time - 1.7) * 6) : 0 }} />
  </>;
}

export function BankingPhone({ mode, time, officerSrc, reflection = .38, videoStage }: {
  mode: "auth" | "video" | "capture"; time: number; officerSrc: string; reflection?: number; videoStage?: "call" | "evidence";
}) {
  const titles = { auth: "e-KYC", video: "Video KYC", capture: "Live photo" };
  const subtitles = { auth: "Identity check", video: "Assisted identity check", capture: "Camera preview" };
  return <div style={{ width: 470, height: 800, position: "relative", fontFamily: "Arial, sans-serif",
    color: "#152c3d", borderRadius: 57, background: "linear-gradient(115deg,#7395a0,#1c394b 38%,#0a1826 67%,#7499a6)",
    boxShadow: "8px 2px #426371, 13px 8px #1b303e, 17px 24px 34px #03132d84, inset 1px 1px 2px #d8ffff",
    padding: 12, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", right: -10, top: 194, width: 7, height: 86, borderRadius: 3,
      background: "linear-gradient(90deg,#9db1b6,#2b4b5b)" }} />
    <div style={{ height: "100%", border: "3px solid #071622", overflow: "hidden", borderRadius: 46, position: "relative",
      background: "linear-gradient(150deg,#f7fcff,#e8f1f4 74%,#d4e6eb)", boxSizing: "border-box", padding: "44px 21px 22px" }}>
      <div style={{ position: "absolute", width: 83, height: 15, left: "calc(50% - 41px)", top: 12,
        borderRadius: 20, background: "#0b1823", boxShadow: "inset 0 -2px #587380" }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#35536e", margin: "4px 9px 0 auto" }} />
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2, color: "#315f70" }}>SAMPLE · BANKING DEMO</div>
      <div style={{ fontSize: 58, fontWeight: 800, letterSpacing: -2, lineHeight: 1.12, marginTop: 8 }}>{titles[mode]}</div>
      <div style={{ fontSize: 25, fontWeight: 600, color: muted, marginTop: 3 }}>{subtitles[mode]}</div>
      {mode === "auth" ? <AuthenticationScreen time={time} /> : mode === "video" ?
        <VideoScreen time={time} officerSrc={officerSrc} stage={videoStage} /> : <CaptureScreen time={time} />}
      <div style={{ position: "absolute", left: 22, bottom: 23, fontSize: 17, fontWeight: 800,
        letterSpacing: 2, color: "#415d6b" }}>ILLUSTRATIVE SIMULATION</div>
      <div style={{ position: "absolute", width: 111, height: 4, bottom: 10, left: "calc(50% - 55px)",
        borderRadius: 8, background: "#58727f" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: reflection,
        background: "linear-gradient(126deg,#fff7 1%,#fff0 24%,#f6ffff48 24.2%,#f0ffff00 38%,transparent 76%,#e4faff60)" }} />
    </div>
  </div>;
}

