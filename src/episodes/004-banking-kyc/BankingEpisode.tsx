import type { ReactNode } from "react";
import { AbsoluteFill, Audio, Composition, Freeze, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandedEpisode } from "../../components/BrandedEpisode";
import { TableContact } from "../../illustrations/CinematicEnvironment";
import { tamilFonts } from "../../theme/tamilFonts";
import { videoFormats } from "../../utils/video";
import { BankingPhone } from "./BankingPhone";
import { EpisodeMascot } from "./BankingMascot";
import { Opening, StoryPlate } from "./BankingStory";
import { DocumentFolder, PhotoPrint, Photocopy, PortraitSilhouette, SpecimenBook, SpecimenCard, SpecimenLetter, VerificationIndicator, ovdNames, type Ovd } from "./BankingVisualKit";
import { Caption, Document, Expiry, GalleryDetail, Heading, ObjectPlane, PanelLights, Plate, aspects, ease, plateSrc } from "./BankingVisualShowcase";
import { episodeFps, episodeId, episodeTiming, narrationPath, type CueId } from "./episode-timing";

const familiar = ["aadhaar", "passport", "licence", "voter"] as const;
const discoveries = ["job", "npr"] as const;

function clock(time: number, source: number[], poses: number[]) {
  return interpolate(time, source, poses, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
}

function Title({ children, x, y, width, size = 68, tamil = false, light = false, opacity = 1 }: {
  children: ReactNode; x: number; y: number; width: number; size?: number; tamil?: boolean; light?: boolean; opacity?: number;
}) {
  return <div lang={tamil ? "ta" : undefined} style={{
    position: "absolute", left: x, top: y, width, color: light ? "#183743" : "#fcf6e9",
    fontFamily: tamil ? `"${tamilFonts.sans}", sans-serif` : "Arial, sans-serif",
    fontSize: size, fontWeight: 750, lineHeight: 1.12, opacity,
    textShadow: light ? "0 1px 11px #fff9e6" : "0 3px 16px #071626, 0 2px 5px #071626",
  }}>{children}</div>;
}

function Bank({ cue, time }: { cue: CueId; time: number }) {
  switch (cue) {
    case "S02a":
      return time < .47 ? <Plate id="A02" /> : <Plate id="A03">
        <div style={{ position: "absolute", left: 407, top: 715, width: 1055, height: 141,
          background: "radial-gradient(ellipse,#92c8b42b,transparent 69%)", transform: `translateX(${145 * ease(.5, 6, time)}px)` }} />
      </Plate>;
    case "S02b":
      return time < 1.04 ? <Plate id="A03" /> : <Plate id="A04">
        <Title tamil x={1125} y={233} width={550} size={69} opacity={ease(1.8, 2.43, time)}>என்ன தேவை?</Title>
      </Plate>;
    case "S03a":
      if (time < 1.48) return <StoryPlate id="A17" time={time} duration={1.48} scale={1.055} />;
      return <Plate id="A04">
        <div style={{ position: "absolute", left: 107, top: 307, width: 678, padding: "24px 32px", border: "2px solid #e6faf2", borderRadius: 16,
          background: "linear-gradient(145deg,#d8eee5f5,#bbddd6e8)", boxShadow: "0 15px 26px #102d3654", color: "#173b40",
          opacity: ease(1.66, 2.08, time), transform: `perspective(2000px) rotateY(${6 - 4 * ease(2, 4.4, time)}deg)` }}>
          <div style={{ fontSize: 111, fontWeight: 800, letterSpacing: -6 }}>KYC</div>
          <div style={{ fontSize: 57, fontWeight: 700, opacity: ease(3.92, 4.35, time) }}>Know Your Customer</div>
        </div>
      </Plate>;
    case "S03b": {
      if (time < 2.35) return <StoryPlate id="A17" time={time} duration={2.35} travel={-.009} />;
      const q = ease(2.35, 4.9, time);
      return <Plate id="A05">
        <ObjectPlane x={410 + 20 * q} y={700 - 40 * q} width={323 + 44 * q} height={222 + 30 * q} roll={-8 + 4 * q}
          opacity={ease(2.35, 3.2, time)}>
          <div style={{ height: "100%", borderRadius: 21, border: "2px solid #e9f3eb", background: "linear-gradient(125deg,#e9f5f2,#adcecc)",
            display: "grid", gridTemplateColumns: "43% 57%", alignItems: "center" }}>
            <PortraitSilhouette /><div style={{ color: "#20414d", fontSize: 44, fontWeight: 750 }}>Identity</div>
          </div>
        </ObjectPlane>
      </Plate>;
    }
    case "S03c":
    case "S07a": {
      const handoff = cue === "S03c" ? 2.72 : 4.05;
      if (time < handoff) return <StoryPlate id="A18" time={time} duration={handoff}
        scale={1.036} travel={-.020} origin="55% 69%" />;
      const q = ease(handoff, handoff + 1, time);
      const reveal = cue === "S03c" ? ease(4.4, 7.24, time) : 0;
      return <Plate id={cue === "S03c" ? "A05" : "A09"}>
        <ObjectPlane x={618 + 36 * q} y={759 - 45 * q} width={520} height={310} pitch={16 - 11 * q} roll={-11 + 7 * q} opacity={q}>
          <DocumentFolder />
          {reveal > 0 && <div style={{ position: "absolute", left: 100, top: -170 * reveal, width: 334, transform: "rotate(6deg)" }}>
            <SpecimenLetter declaration />
          </div>}
        </ObjectPlane>
        {cue === "S03c" && <Title x={1190} y={380} width={610} opacity={ease(6.5, 7.48, time)}>KYC<br />documents</Title>}
      </Plate>;
    }
    default:
      return time < 2.93 ? <Plate id="A04" /> : <Plate id="A06">
        <Title x={203} y={117} width={1210} size={88}>OVD</Title>
        <Title x={209} y={231} width={1230} size={58} opacity={ease(5.45, 5.91, time)}>Officially Valid Documents</Title>
      </Plate>;
  }
}

function Gallery({ cue, time }: { cue: CueId; time: number }) {
  if (cue === "S04c") {
    // The four names share one transcript segment. These solo reads are editorial estimates.
    const edges = [0, 1.09, 2.12, 3.35];
    const index = edges.filter(edge => time >= edge).length - 1;
    return <GalleryDetail kind={familiar[index]} time={.83 + (time - edges[index]) * 1.45} />;
  }
  if (cue === "S05b" || cue === "S05c") {
    return <GalleryDetail kind={cue === "S05b" ? "job" : "npr"} time={Math.min(time, 3.8)} />;
  }
  if (cue === "S05g" && time > 1.2) {
    const group = time < 4.47 ? familiar.slice(0, 3) : ["voter", ...discoveries] as const;
    return <Plate id="A06">
      <Heading title="6 OVDs" x={192} y={105} />
      <div style={{ position: "absolute", left: 183, top: 309, width: 1332, height: 480, borderRadius: 32,
        border: "2px solid #78bcc374", boxShadow: "0 21px 42px #0a173b90", background: "linear-gradient(142deg,#102c49ea,#102437ef 63%,#32607aec)" }} />
      {group.map((kind, i) => {
        const book = kind === "passport" || kind === "job";
        const w = book ? 188 : kind === "npr" ? 243 : 325;
        const x = 403 + 432 * i;
        const q = ease(.02 + i * .13, .55 + i * .13, time - (time < 4.47 ? 1.2 : 4.47));
        return <div key={kind}>
          <ObjectPlane x={x} y={523 + (1 - q) * 38} width={w} height={w * aspects[kind]} yaw={-10 + q * 7} opacity={.54 + q * .46}>
            <Document kind={kind} />
          </ObjectPlane>
          <Caption x={x} y={690} width={414} light size={51}>{ovdNames[kind]}</Caption>
        </div>;
      })}
    </Plate>;
  }
  const count = cue === "S04a" ? Math.min(6, Math.floor(ease(2.8, 5.8, time) * 6)) : cue === "S05g" ? 6 : 4;
  return <Plate id="A06">
    <PanelLights time={time} shown={cue === "S04a" ? 0 : count} anticipation={cue === "S04a"} countOnly={cue === "S04a"} litCount={count} />
    <Heading title={cue === "S04b" ? "Four familiar documents" : cue === "S05a" ? "Two more documents" : "6 OVDs"}
      x={200} y={108} width={1300} />
    {cue === "S04b" && familiar.map((kind, i) => {
      const q = ease(.45 + i * 1.39, 1.15 + i * 1.39, time);
      const w = kind === "passport" ? 134 : 241;
      return <ObjectPlane key={kind} x={354 + i * 317} y={765 - q * 22} width={w} height={w * aspects[kind]} opacity={q} yaw={-12 + i * 7} roll={-6 + i * 4}>
        <Document kind={kind} />
      </ObjectPlane>;
    })}
  </Plate>;
}
function DiscoveryContext({ cue, time }: { cue: CueId; time: number }) {
  const job = cue !== "S05f";
  const wide = time < (job ? 1.12 : 3.75) && cue !== "S05e";
  const close = cue === "S05e" || (!job && time >= 8.5);
  const q = ease(0, 3.65, time);
  const unfold = job ? (close ? 1 : ease(.95, 2.65, time)) : ease(3.55, 6.7, time);
  const y = job ? (close ? 595 : 634) : (close ? 605 : 620);
  return <Plate id={job ? "A07" : "A08"}>
    {wide && <div style={{ position: "absolute", left: (job ? 715 : 370) + q * 450, top: job ? 442 : 385,
      width: 476, height: 187, background: "radial-gradient(ellipse,#fff9ac56,transparent 68%)" }} />}
    {!wide && <>
      <div style={{ position: "absolute", left: 35, top: 62, width: job ? 1240 : 1130, height: 345,
        background: "radial-gradient(ellipse at 39% 32%,#122b25b5,transparent 69%)" }} />
      <Title x={110} y={112} width={1195} size={cue === "S05d" ? 56 : 70}>
        {cue === "S05d" && time >= 3.9 ? <>Mahatma Gandhi National Rural<br />Employment Guarantee Act</> :
          cue === "S05f" && time < 8.5 ? "National Population Register" : job ? "NREGA Job Card" : "NPR Letter"}
      </Title>
      <ObjectPlane x={job ? (close ? 593 : 550 + 133 * unfold) : (close ? 539 : 509 + 67 * q)} y={y}
        width={job ? (close ? 394 : 298) : (close ? 636 : 495)} height={job ? (close ? 501 : 379) : (close ? 636 : 495)}
        yaw={job ? -9 + 7 * q : 9 - 12 * q} pitch={5} roll={job ? -4 : 3 - 4 * q}>
        {job ? <SpecimenBook kind="job" opening={unfold} /> : <SpecimenLetter opening={unfold} />}
      </ObjectPlane>
      {!job && close && <div style={{ position: "absolute", left: 867, top: 519, display: "grid", gap: 43,
        fontSize: 54, color: "#fff7e8", fontWeight: 750, opacity: ease(8.72, 9.39, time) }}>
        {["Name", "Address"].map(label => <div key={label} style={{ borderLeft: "5px solid #d8d995", padding: "8px 22px",
          background: "linear-gradient(110deg,#203b2dec,#294b3ad9)", boxShadow: "0 9px 24px #10241a60" }}>{label}</div>)}
      </div>}
    </>}
  </Plate>;
}

function DeskEvidence({ cue, time }: { cue: CueId; time: number }) {
  if (cue === "S04d" || cue === "S04e" || cue === "S04f") {
    const pose = cue === "S04d" ? clock(time, [0, 2.6], [-.22, .92]) :
      cue === "S04e" ? clock(time, [0, 1, 2.9], [.92, 1.54, 3.08]) :
      clock(time, [0, .85, 2.7], [3.08, 3.69, 4.5]);
    return <Expiry time={pose} episodeStage={cue === "S04d" ? "pair" : cue === "S04e" ? "fields" : "result"} />;
  }
  if (cue === "S06a" || cue === "S06b") {
    const photo = cue === "S06b";
    const q = ease(.08, 1.04, time);
    const declaration = ease(4.82, 6.18, time);
    return <Plate id={photo || time >= .9 ? "A09" : "A05"}>
      {photo ? <>
        <ObjectPlane x={712 + 167 * q} y={601 - 40 * q} width={360} height={470} roll={-12 + 14 * q} opacity={q}><PhotoPrint /></ObjectPlane>
        <Title light x={1105} y={473} width={400} size={62} opacity={q}>Passport-size<br />photo</Title>
      </> : time >= .9 && <>
        <ObjectPlane x={642 + 103 * (1 - declaration)} y={568} width={520} height={326} yaw={-6} roll={-7}>
          <SpecimenCard kind="pan" reflection={.24 + .28 * q} />
        </ObjectPlane>
        <Caption x={645} y={783} width={420} size={56}>PAN</Caption>
        {declaration > 0 && <>
          <ObjectPlane x={1143 + 76 * (1 - declaration)} y={561} width={447} height={447} roll={5} opacity={declaration}>
            <SpecimenLetter declaration />
          </ObjectPlane>
          <div style={{ opacity: declaration }}><Caption x={1146} y={807} width={470} size={56}>Declaration</Caption></div>
        </>}
      </>}
    </Plate>;
  }
  const copyOnly = cue === "S07b";
  const reviewed = cue === "S07d";
  const bridge = cue === "S08a";
  const original = copyOnly ? 0 : reviewed || bridge ? 1 : ease(1.24, 2.33, time);
  const reading = copyOnly ? 0 : reviewed || bridge ? 1 : ease(4.6, 5.35, time);
  const settle = copyOnly ? ease(1.9, 3.07, time) : 1;
  const detail = reading > .85;
  const tag = reviewed ? ease(2.62, 3.62, time) : bridge ? 1 : 0;
  const digital = bridge && time >= .95;
  const transfer = bridge ? ease(.14, 2.2, time) : 0;
  return <Plate id={digital ? "A10" : "A09"}>
    {!digital && <>
      <ObjectPlane x={650 - 95 * (1 - settle)} y={548 + 61 * (1 - settle)} width={detail ? 515 : 486} height={detail ? 455 : 429}
        opacity={settle * (1 - .82 * transfer)} roll={-8 + 6 * settle}>
        <Photocopy highlight={reading} />
      </ObjectPlane>
      {original > 0 && <ObjectPlane x={1174 + 95 * (1 - original)} y={565 - 49 * (1 - original)}
        width={detail ? 575 : 526} height={detail ? 360 : 330} roll={11 - 8 * original} opacity={original * (1 - transfer)}>
        <SpecimenCard kind="aadhaar" highlight={reading} />
      </ObjectPlane>}
      {!bridge && settle > .39 && <Caption x={638} y={806} width={460} size={56}>Photocopy</Caption>}
      {!bridge && original > .68 && <Caption x={1174} y={806} width={402} size={56}>Original</Caption>}
      {!bridge && reviewed && <div style={{ position: "absolute", left: 584, top: 881, fontSize: 47, opacity: tag }}>
        <VerificationIndicator>Compared</VerificationIndicator>
      </div>}
    </>}
    {(reading > 0 || digital) && <div style={{
      position: "absolute", left: 459, top: 562, width: 893, height: 64, border: `3px solid ${digital ? "#a4f1ff" : "#246c6c"}`,
      borderRadius: 13, boxShadow: digital ? "0 0 55px #7cd8ff, inset 0 0 21px #9ef3ff" : "0 3px 8px #33535127",
      background: digital ? "linear-gradient(90deg,#549bc348,#9df6ff9e,#549bc348)" : "#74bfb61e", opacity: reading,
      transform: `scaleX(${digital ? 1 - .34 * ease(.95, 2.25, time) : .56 + .44 * reading})`, transformOrigin: "left center",
    }} />}
  </Plate>;
}

function Device({ cue, time, source }: { cue: CueId; time: number; source: number }) {
  const capture = cue === "S06c";
  const video = cue.startsWith("S09");
  const auth = !capture && !video;
  const mode = capture ? "capture" : video ? "video" : "auth";
  const pose = capture ? clock(source, [188.933, 193, 195, 195.55, 200.38], [0, .55, 1.68, 2.2, 4]) :
    video ? clock(source, [249, 261.02, 264.489, 272.269, 274.409, 277.409], [0, 0, 3.4, 6.54, 6.55, 8.5]) :
    clock(source, [226.86, 234.52, 236.16, 237.54, 237.78, 240.22, 240.66, 242.56, 246.72], [0, .3, .55, 2.34, 2.35, 3.85, 4, 6.7, 8]);
  const stage = video ? (cue === "S09a" || cue === "S09b" ? "call" : "evidence") : undefined;
  const q = capture ? ease(2.9, 4.48, time) : video ? ease(249.8, 254.1, source) : ease(226.86, 229.5, source);
  const zoom = video ? ease(260.66, 262, source) : auth ? ease(232.3, 236.15, source) : ease(193.1, 196.25, source);
  const x = capture ? 478 : video ? 1196 : 1195;
  const label = capture ? "Live photo" : video ? "Video KYC" : cue === "S08b" ? "Aadhaar" : cue === "S08c" ? "One-time password" : "e-KYC";
  const detail = capture ? "Example capture" : video ? cue === "S09a" ? "Illustrative call" : cue === "S09b" ? "Bank officer" :
    cue === "S09d" && source >= 274.409 ? "Review complete" : pose < 3.4 ? "Show your face" : "Show the document" :
    cue === "S08b" ? "Sample banking app" : cue === "S08c" ? source < 240.66 ? "OTP received" : "Enter OTP" : "Illustrative identity check";
  const humanPlate = cue === "S08b" ? "A19" : cue === "S09a" ? "A20" : null;
  const handoff = video ? 4.40 : 4.12;
  const pictureOpacity = humanPlate ? ease(handoff, handoff + .72, time) : 1;
  return <>
    {humanPlate && pictureOpacity < 1 && <StoryPlate id={humanPlate} time={time} duration={handoff + .72}
      scale={1.036} travel={-.016} origin={video ? "51% 65%" : "53% 75%"} />}
    {pictureOpacity > 0 && <AbsoluteFill style={{ opacity: pictureOpacity }}>
      <Plate id={capture ? "A05" : video ? "A11" : "A10"}>
          {video && <div style={{ position: "absolute", left: 21, top: 177, width: 865, height: 351,
            background: "radial-gradient(ellipse at 43% 50%,#fff9e9f2 20%,#fff9e9af 53%,transparent 71%)" }} />}
          {auth && q < 1 && <div style={{ position: "absolute", left: 459, top: 562, width: 590, height: 64, border: "3px solid #a4f1ff",
            borderRadius: 13, boxShadow: "0 0 55px #7cd8ff, inset 0 0 21px #9ef3ff", background: "#9df6ff45", opacity: 1 - q }} />}
          <div style={{ opacity: capture ? ease(3.55, 4.74, time) : video ? ease(251.05, 251.8, source) : .62 + .38 * q }}>
            <Heading title={label} detail={detail} x={capture ? 1200 : 117} y={video ? 290 : 260} width={capture ? 575 : 700} dark={video} />
          </div>
          {auth && cue === "S08d" && <ObjectPlane x={336} y={626} width={342} height={214} yaw={13} roll={-11}
            opacity={1 - .55 * ease(242.65, 244.45, source)}><SpecimenCard kind="aadhaar" /></ObjectPlane>}
          <TableContact x={x + 63} y={video ? 929 : 967} width={538} depth={77} strength={q * .77} />
          <div style={{ position: "absolute", left: x - 235 + 65 * (1 - q), top: 143 - 34 * zoom + 40 * (1 - q), opacity: q,
            transform: `perspective(1700px) scale(${.89 + .15 * zoom}) rotateY(${-17 + 14 * zoom}deg) rotateX(${video ? 4 : -1}deg) rotateZ(${-5 + 4 * zoom}deg)` }}>
            <BankingPhone mode={mode} time={pose} officerSrc={plateSrc("A05")} reflection={video ? .58 : .38} videoStage={stage} />
          </div>
      </Plate>
    </AbsoluteFill>}
  </>;
}

function Closing({ cue, time, source }: { cue: CueId; time: number; source: number }) {
  const recap = cue === "S10a";
  if (recap && time < 3.88) return <StoryPlate id="A13" time={time} duration={3.88}
    scale={1.046} travel={-.019} origin="57% 65%" />;
  const like = cue === "S10b";
  const bye = cue === "S10e";
  const naming = cue === "S10c";
  const prompt = ease(300.05, 300.7, source) * (1 - ease(307.98, 308.46, source));
  const review = ease(3.88, 4.65, time) * (1 - ease(10.27, 11.45, time));
  return <Plate id="A12">
    {recap && <div style={{ position: "absolute", inset: 0, opacity: review }}>
      <Title x={844} y={162} width={520} size={96}>KYC</Title>
      <div style={{ position: "absolute", left: 393, top: 358, width: 1120, height: 392, borderRadius: 48,
        background: "linear-gradient(135deg,#111e42f1,#242c58e8,#2b3c66e3)", border: "2px solid #e2c98e90",
        boxShadow: "0 22px 45px #1d254a95, inset 0 1px #ffdeae60" }} />
      {["6 OVDs", "Verify", "Digital KYC"].map((label, i) => {
        const q = ease(4.10 + i * .95, 4.92 + i * .95, time);
        const x = 593 + i * 355;
        return <div key={label} style={{ opacity: q, transform: `translateY(${31 * (1 - q)}px)` }}>
          <ObjectPlane x={x} y={525} width={i === 2 ? 104 : 210} height={i === 2 ? 175 : 140} roll={i === 0 ? -8 : 3}>
            {i === 0 ? <DocumentFolder /> : i === 1 ? <SpecimenCard kind="aadhaar" /> :
              <div style={{ width: "100%", height: "100%", borderRadius: 18, background: "linear-gradient(145deg,#6593a7,#182a4a)",
                border: "4px solid #adddeb", display: "grid", placeItems: "center" }}>
                <div style={{ width: 51, height: 46, border: "3px solid #d9f8ff", borderRadius: 6 }}><PortraitSilhouette /></div>
              </div>}
          </ObjectPlane>
          <Caption x={x} y={656} width={345} size={52} light>{label}</Caption>
        </div>;
      })}
    </div>}
    {like && <Title x={433} y={360} width={420} size={104} opacity={ease(1.9, 2.75, time)}>Like</Title>}
    {naming && <Title tamil light x={857} y={684} width={690} size={66} opacity={prompt}>என்ன பேர் வைக்கலாம்?</Title>}
    {cue === "S10d" && <Title x={915} y={663} width={565} size={78} opacity={ease(.64, 1.31, time)}>Subscribe</Title>}
    {bye && <Img src={staticFile("branding/logo-circular.png")} alt="Koffee with Kamala" width={137} height={137}
      style={{ position: "absolute", left: 100, top: 88, opacity: ease(.1, .85, time), objectFit: "contain",
        filter: "drop-shadow(0 8px 16px #18273788)" }} />}
  </Plate>;
}

function CuePicture({ cue, sourceStart }: { cue: CueId; sourceStart: number }) {
  const { fps } = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const source = sourceStart + time;
  switch (cue) {
    case "S01a": case "S01b": case "S01c": case "S01d": case "S01e":
      return <Opening source={source} />;
    case "S02a": case "S02b": case "S03a": case "S03b": case "S03c": case "S03d": case "S07a":
      return <Bank cue={cue} time={time} />;
    case "S04a": case "S04b": case "S04c": case "S05a": case "S05b": case "S05c": case "S05g":
      return <Gallery cue={cue} time={time} />;
    case "S05d": case "S05e": case "S05f":
      return <DiscoveryContext cue={cue} time={time} />;
    case "S04d": case "S04e": case "S04f": case "S06a": case "S06b": case "S07b": case "S07c": case "S07d": case "S08a":
      return <DeskEvidence cue={cue} time={time} />;
    case "S06c": case "S08b": case "S08c": case "S08d": case "S09a": case "S09b": case "S09c": case "S09d":
      return <Device cue={cue} time={time} source={source} />;
    case "S10a": case "S10b": case "S10c": case "S10d": case "S10e":
      return <Closing cue={cue} time={time} source={source} />;
  }
}

function Picture() {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const cue = episodeTiming(fps).cues.find(({ end }) => frame < end);
  if (!cue) return null;
  return <>
    <Sequence key={cue.id} name={cue.id} from={cue.from} durationInFrames={cue.end - cue.from}>
      <CuePicture cue={cue.id} sourceStart={cue.from / fps} />
    </Sequence>
    <EpisodeMascot />
  </>;
}

export function BankingEpisode() {
  const { fps } = useVideoConfig();
  const { sourceFrames, introAtSourceFrame } = episodeTiming(fps);
  const finalSourceFrame = sourceFrames - 1;
  return <BrandedEpisode contentFrames={sourceFrames} introAtSourceFrame={introAtSourceFrame} closingPicture={
    <Sequence trimBefore={finalSourceFrame} layout="none">
      <Freeze frame={finalSourceFrame}><Picture /></Freeze>
    </Sequence>
  }>
    <AbsoluteFill>
      <Picture />
      <Audio src={staticFile(narrationPath)} />
    </AbsoluteFill>
  </BrandedEpisode>;
}

export function BankingEpisodeRegistration() {
  return <Composition id={episodeId} component={BankingEpisode}
    {...videoFormats.landscape} fps={episodeFps} durationInFrames={episodeTiming(episodeFps).assembly.durationInFrames} />;
}
