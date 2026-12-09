import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Branding } from "../components/Branding";
import { FilterCoffeeSet } from "../illustrations/FilterCoffeeSet";
import { officialClips } from "../utils/production-branding";
import { secondsToFrames } from "../utils/video";
import type { MascotDesign } from "./mascot-redesign";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { smoothstep } from "./mascot-animation";
import { emotionLabel } from "./mascot-acting";
import {
  CANONICAL_SHOWCASE_TITLE, CANONICAL_TITLE_SECONDS, showcaseChapters, showcaseSeconds, palettes, performanceCues,
  accessoryLabel, displayName, presetFor, scenarioLabel, stageAccessories, type Beat, type Chapter,
} from "./mascot-master-showcase";
export { MASTER_SHOWCASE_SECONDS } from "./mascot-master-showcase";

function SetBackdrop({ chapter }: { chapter: Chapter }) {
  const palette = palettes[chapter.palette];
  const x = (chapter.placement.position?.x ?? 0.5) * 100;
  return <AbsoluteFill style={{ backgroundColor: palette.edge }}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${x}% 41%, ${palette.pool}, ${palette.edge} 73%)` }} />
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute" }} aria-hidden>
      <g fill="none" stroke={palette.accent} strokeOpacity=".19" strokeWidth="1.4">
        <path d="M42 830V327Q42 170 200 170H1720Q1878 170 1878 327V830" />
        <path d="M62 830V328Q62 192 200 192H1720Q1858 192 1858 328V830" />
      </g>
    </svg>
    <div style={{ position: "absolute", inset: "77% 0 0", borderTop: `1px solid ${palette.accent}50`,
      background: `radial-gradient(ellipse at ${x}% 0%, ${palette.pool}92, transparent 64%), linear-gradient(${palette.edge}, ${palette.floor})` }} />
    {chapter.set === "tray" && <svg viewBox="0 0 1920 1080" width="100%" height="100%"
      style={{ position: "absolute" }} aria-hidden>
      <path d="M1040 892Q1352 867 1676 891Q1620 937 1355 936Q1090 935 1040 892Z"
        fill="#523640" stroke="#8c6468" strokeWidth="2" />
    </svg>}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 52%, #120d1254)" }} />
  </AbsoluteFill>;
}

function FilterSet() {
  return <div style={{ position: "absolute", left: "60%", top: "29%", width: "28%", height: "48%",
    borderRadius: 16, border: "1px solid #acd2ba60", background: "linear-gradient(150deg,#344f42,#1b352c)",
    boxShadow: "0 26px 60px #10221980", color: "#f5e9d0" }}>
    <div style={{ padding: "30px 36px 0", font: "38px Georgia, serif" }}>Filter coffee set</div>
    <svg width="100%" height="86%" viewBox="0 0 500 370" style={{ position: "absolute", bottom: 0 }} aria-hidden>
      <FilterCoffeeSet position={[250, 218]} material="polishedBrass" steamIntensity={0.3} />
    </svg>
  </div>;
}

function Tray() {
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden>
    <defs><linearGradient id="master-tray" x2="0" y2="1">
      <stop stopColor="#745059" /><stop offset="1" stopColor="#2d1928" />
    </linearGradient></defs>
    <path d="M1040 892Q1340 927 1676 891L1663 921Q1340 959 1055 920Z" fill="url(#master-tray)" />
    <path d="M1040 892Q1340 927 1676 891" stroke="#bb8a79" strokeWidth="2" fill="none" />
  </svg>;
}

function ChapterTitles({ chapter, beat, cinematic, canonical }: { chapter: Chapter; beat: Beat; cinematic: boolean; canonical: boolean }) {
  const palette = palettes[chapter.palette];
  const preset = presetFor(beat);
  const expression = beat.cue?.expression ?? preset?.expression;
  const gesture = beat.cue?.gesture ?? preset?.gesture;
  const scenario = scenarioLabel(beat);
  const title = cinematic ? emotionLabel(beat.acting.emotion) : scenario;
  const details = [
    cinematic ? (title !== scenario && scenario) : expression && displayName(expression),
    gesture && gesture !== "none" && displayName(gesture),
    preset && "accessory" in preset && accessoryLabel(preset.accessory),
  ].filter(Boolean).join("  ·  ");
  const interaction = chapter.set === "filter";
  return <AbsoluteFill style={{ color: palette.ink, fontFamily: "Segoe UI, sans-serif" }}>
    <div style={{ position: "absolute", left: 138, top: 98, color: palette.accent,
      fontSize: 24, fontWeight: 600, letterSpacing: 5, textTransform: "uppercase" }}>
      {chapter.title}
    </div>
    <div style={{ position: "absolute", right: 138, top: 100, color: palette.accent,
      fontSize: 18, letterSpacing: 3, textTransform: "uppercase" }}>
      {canonical ? "KWK Mascot V1.0" : "KWK-CH-001 · Review only"}
    </div>
    <div style={{ position: "absolute", left: 138, top: interaction ? 182 : 378, width: interaction ? 810 : 660 }}>
      <div style={{ height: 2, width: 68, background: palette.accent, marginBottom: 22 }} />
      <div style={{ font: `${interaction ? 66 : 94}px/1.05 Georgia, serif`, letterSpacing: "-0.045em" }}>
        {title}
      </div>
      {details && <div style={{ fontSize: 26, marginTop: 16, fontWeight: 600 }}>{details}</div>}
      {!interaction && beat.detail && <div style={{ fontSize: 25, marginTop: 16 }}>{beat.detail}</div>}
    </div>
    {interaction && beat.detail && <div style={{ position: "absolute", left: 138, bottom: 86,
      fontSize: 25, color: palette.ink }}>{beat.detail}</div>}
  </AbsoluteFill>;
}

function ShowcaseChapter({ chapter, cinematic, design, canonical = false }: {
  chapter: Chapter; cinematic: boolean; design: MascotDesign; canonical?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const beat = chapter.beats.filter((entry) => entry.at <= time).at(-1) ?? chapter.beats[0];
  const fade = smoothstep(0, 0.35, time) * (1 - smoothstep(chapter.seconds - 0.4, chapter.seconds - 1 / fps, time));
  const palette = palettes[chapter.palette];
  const settle = chapter.palette === "dark"
    ? 0.9 * smoothstep(3.3, 3.62, time) * (1 - smoothstep(3.9, 4.74, time))
    : 0;
  const neutral = chapter.palette === "daylight" && time < 3.3;
  return <AbsoluteFill style={{ opacity: fade }}>
    <SetBackdrop chapter={chapter} />
    <KWKCh001Mascot
      design={design}
      realismReview={canonical ? undefined : false}
      placement={chapter.placement}
      cues={performanceCues(chapter, cinematic)}
      accessories={stageAccessories(chapter, cinematic)}
      acting={cinematic ? beat.acting : undefined}
      actingAt={beat.at + (beat.reactionAt ?? 0)}
      appearance={chapter.appearance}
      background={chapter.set === "filter" ? <FilterSet /> : undefined}
      foreground={chapter.set === "tray" ? <Tray /> : undefined}
      steam={neutral ? 0.7 : 0.95}
      idleIntensity={chapter.palette === "daylight" ? smoothstep(3.3, 4.1, time) : 0.3}
      blink
      davara={settle}
      lighting={{
        saturation: chapter.palette === "daylight" ? 1 : 0.94,
        key: { from: chapter.set === "filter" ? "right" : "left", color: palette.light, opacity: 0.27 },
        shadow: { opacity: 0.72, width: 445, depth: 51, color: "#160e13d9" },
      }}
    />
    <ChapterTitles chapter={chapter} beat={beat} cinematic={cinematic} canonical={canonical} />
    <div style={{ position: "absolute", bottom: 58, left: 138, right: 138, height: 2, background: `${palette.accent}45` }}>
      <div style={{ width: `${frame / Math.max(1, durationInFrames - 1) * 100}%`, height: "100%", background: palette.accent }} />
    </div>
  </AbsoluteFill>;
}

function Bookend({ part }: { part: "intro" | "outro" }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const isIntro = part === "intro";
  const opacity = isIntro
    ? 1 - smoothstep(durationInFrames - 0.5 * fps, durationInFrames - 1, frame)
    : smoothstep(0, 0.42 * fps, frame);
  return <AbsoluteFill style={{ opacity }}>
    <Branding assets={{ [part]: officialClips[part].file }} part={part} muted />
  </AbsoluteFill>;
}

function CanonicalTitle() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const opacity = smoothstep(0, 0.42, frame / fps) * (1 - smoothstep(durationInFrames / fps - 0.4, durationInFrames / fps, frame / fps));
  return <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 38%, #5d493b, #171214 73%)",
    justifyContent: "center", alignItems: "center", textAlign: "center", color: "#f8ead5", opacity,
    fontFamily: "Georgia, serif",
  }}>
    <h1 style={{ margin: 0, fontSize: 80, lineHeight: 1.16, fontWeight: 400, maxWidth: 1480 }}>{CANONICAL_SHOWCASE_TITLE}</h1>
  </AbsoluteFill>;
}

export function MascotMasterShowcase({ cinematic = false, design = "v01", canonical = false }: {
  cinematic?: boolean; design?: MascotDesign; canonical?: boolean;
}) {
  const { fps } = useVideoConfig();
  const introFrames = secondsToFrames(officialClips.intro.seconds, fps);
  const length = showcaseSeconds(cinematic, canonical);
  const outroFrom = secondsToFrames(length - officialClips.outro.seconds, fps);
  return <AbsoluteFill style={{ backgroundColor: "#141013" }}>
    <Sequence name="Official KWK opening" durationInFrames={introFrames}><Bookend part="intro" /></Sequence>
    {canonical && <Sequence name="KWK Mascot V1.0 title" from={introFrames}
      durationInFrames={secondsToFrames(CANONICAL_TITLE_SECONDS, fps)}><CanonicalTitle /></Sequence>}
    {showcaseChapters(cinematic, canonical).map(({ chapter, at, end }) => {
      const from = secondsToFrames(at, fps);
      return <Sequence key={chapter.title} name={chapter.title} from={from}
        durationInFrames={secondsToFrames(end, fps) - from}>
        <ShowcaseChapter chapter={chapter} cinematic={cinematic} design={design} canonical={canonical} />
      </Sequence>;
    })}
    <Sequence name="Official KWK closing" from={outroFrom}
      durationInFrames={secondsToFrames(length, fps) - outroFrom}><Bookend part="outro" /></Sequence>
  </AbsoluteFill>;
}

const previewExcerpts = [
  { chapterTitle: "Expression & gaze", at: 8, seconds: 4 },
  { chapterTitle: "Scene interaction", at: 4.9, seconds: 5.1 },
  { chapterTitle: "Movement & depth", at: 0, seconds: 4.2 },
  { chapterTitle: "Closing performance", at: 0, seconds: 6 },
];
export const REDESIGN_CINEMATIC_PREVIEW_SECONDS = previewExcerpts.reduce((sum, part) => sum + part.seconds, 0);

export function MascotRedesignCinematic() {
  const { fps } = useVideoConfig();
  const chapters = showcaseChapters(true);
  let start = 0;
  return <AbsoluteFill style={{ background: "#141013" }}>
    {previewExcerpts.map(({ chapterTitle, at, seconds }) => {
      const { chapter } = chapters.find((entry) => entry.chapter.title === chapterTitle)!;
      const from = secondsToFrames(start, fps);
      start += seconds;
      return <Sequence key={chapterTitle} name={chapterTitle} from={from}
        durationInFrames={secondsToFrames(start, fps) - from}>
        <Sequence from={-secondsToFrames(at, fps)} durationInFrames={secondsToFrames(chapter.seconds, fps)}>
          <ShowcaseChapter chapter={chapter} cinematic design="v02" />
        </Sequence>
      </Sequence>;
    })}
  </AbsoluteFill>;
}
