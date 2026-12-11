import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { EnvironmentBackdrop } from "../../illustrations/CinematicEnvironment";
import { TopicArtwork, topicArtworkPack, type TopicArtworkAsset } from "../../illustrations/TopicArtwork";
import { lerp, smoothstep } from "../../mascot/mascot-animation";
import { tamilFonts } from "../../theme/tamilFonts";
import { ThoughtTrail } from "./CinematicEffects";
import { stagingCue, topicCues, topicGatherFrame, topicGrid } from "./staging-timing";
import { tabletop } from "./tabletop";

const lead = stagingCue("S04-01");
const naming = stagingCue("S05-01");
const topics = topicCues.map((cue, index) => ({ cue, asset: topicArtworkPack.assets[index] }));
const paths = [
  "M273 307 Q450 98 628 307", "M628 307 Q805 98 983 307",
  "M983 307 C1170 428 1216 525 1096 564 C873 614 496 505 273 677",
  "M273 677 Q451 515 628 677", "M628 677 Q805 515 983 677",
];
const treatments = ["#ebdca7", "#d3e9ff", "#ffd6a1", "#dbc9ff", "#fff0be", "#f9d9be"];

function Tile({ asset, x, y, emphasis, appear, tint }: {
  asset: TopicArtworkAsset; x: number; y: number; emphasis: number; appear: number; tint: string;
}) {
  const size = lerp(205, 249, emphasis);
  return <div style={{ position: "absolute", left: x, top: y + 20 * (1 - appear), width: size, height: size,
    opacity: appear, transform: "translate(-50%,-50%)" }}>
    <div style={{ position: "absolute", inset: lerp(-24, -58, emphasis), opacity: .56 + .44 * emphasis,
      background: `radial-gradient(ellipse,${tint}ee, ${tint}49 48%, transparent 72%)` }} />
    <div style={{ position: "relative", filter: "drop-shadow(0 7px 9px #101b2d80)" }}>
      <TopicArtwork asset={asset} width={size} height={size} />
    </div>
    <div lang="ta" style={{ position: "absolute", left: "50%", top: "100%", transform: "translateX(-50%)",
      background: "#fff0d8", border: "1px solid #c49e70", borderRadius: 15,
      color: "#382a26", fontFamily: tamilFonts.sans, fontWeight: 740, fontSize: 30,
      width: "max-content", maxWidth: 284, textAlign: "center", lineHeight: 1.25,
      padding: "7px 14px", boxShadow: "0 5px 18px #0a142587" }}>
      {asset.names.ta}
    </div>
  </div>;
}

export function ImaginationJourney() {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = lead.startFrame + localFrame;
  const second = localFrame / fps;
  const closing = smoothstep(naming.startFrame - .56 * fps, naming.startFrame, frame);
  const aperture = smoothstep(1.62, 4.2, second);
  const travel = smoothstep(3.3, 7.6, second);
  const artExit = 1 - smoothstep(naming.startFrame - .62 * fps, naming.startFrame - .14 * fps, frame);
  const active = topics.filter(({ cue }) => cue.startFrame <= frame).length - 1;
  const portalX = tabletop.notebook.contact[0];
  const portalY = lerp(542, tabletop.notebook.y + 56, closing);
  const radius = 2300 * aperture * (1 - closing);
  return <>
    {aperture < 1 && <ThoughtTrail points={[[595, 697, 26], [609, 637, 38], [631, 565, 61]]}
      progress={smoothstep(.34, 2.07, second)} />}
    {radius > 0 && <AbsoluteFill style={{ maskImage: `radial-gradient(circle at ${portalX}px ${portalY}px,
      black ${radius * .67}px, transparent ${radius}px)` }}>
      <EnvironmentBackdrop plate="E07" drift={.042 + .072 * travel} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg,#06192717 0%, #061b2a10 57%, #061b2a95 75%, #071b2cbd)" }} />
      <div style={{ position: "absolute", left: 1355, top: 824, width: 325, height: 86,
        background: "radial-gradient(ellipse,#b7ddde53, #7ec1cf25 44%, transparent 71%)" }} />
      {active < 0 && <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        <path d="M275 809 C355 749 426 746 484 685 S559 592 666 522" pathLength="1" strokeDasharray="1"
          strokeDashoffset={1 - travel} fill="none" stroke="#ffe7b9" strokeWidth="6" strokeLinecap="round" />
      </svg>}
      {active >= 0 && <AbsoluteFill style={{ opacity: artExit }}>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
          {paths.slice(0, active).map((path, i) => <path key={path} d={path} fill="none" stroke="#f9d89c"
            opacity=".58" strokeWidth="3" pathLength="1" strokeDasharray="1"
            strokeDashoffset={1 - smoothstep(0, .47 * fps, frame - topics[i + 1].cue.startFrame)} />)}
        </svg>
        {topics.slice(0, active + 1).map(({ asset, cue }, i) => {
          const appear = smoothstep(-1, .26 * fps, frame - cue.startFrame);
          const next = topics[i + 1]?.cue.startFrame ?? topicGatherFrame;
          const emphasis = appear * (1 - smoothstep(next, next + .36 * fps, frame));
          return <Tile key={asset.id} asset={asset} x={topicGrid[i][0]} y={topicGrid[i][1]}
            emphasis={emphasis} appear={appear} tint={treatments[i]} />;
        })}
      </AbsoluteFill>}
    </AbsoluteFill>}
  </>;
}
