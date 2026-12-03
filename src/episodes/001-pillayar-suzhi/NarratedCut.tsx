import {
  AbsoluteFill, Html5Audio, Sequence, getStaticFiles, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { Branding, type BrandingAssets } from "../../components/Branding";
import { Transition } from "../../engines/Transition";
import { progressAtFrame } from "../../utils/timing";
import { DEFAULT_FPS } from "../../utils/video";
import {
  ExpandedAum, ExpandedCoffee, ExpandedForms, ExpandedResemblance, useSceneTime, type ExpansionTheme,
} from "./expanded-scenes";
import { RoyalGoldenBlessings } from "./RoyalGoldenBlessings";
import { Effort, Notebook, PageTurn, Questions } from "./scenes";
import { brandingMedia } from "./timing";
import { narrationAsset, reviewTimeline, visualCues, type ReviewScene } from "./visual-timing";

export type NarratedCutProps = {
  includeIntro: boolean;
  includeOutro: boolean;
  includeMarks: boolean;
  theme?: ExpansionTheme;
};

export function availableBranding(): BrandingAssets {
  const names = new Set(getStaticFiles().map(({ name }) => name));
  const asset = (file: string) => names.has(`branding/${file}`) ? file : undefined;
  return {
    intro: asset(brandingMedia.intro.file),
    outro: asset(brandingMedia.outro.file),
    logo: asset(brandingMedia.logo),
    circularLogo: asset(brandingMedia.circularLogo),
    watermark: asset(brandingMedia.watermark),
  };
}

export function NarratedScene({ clip, theme }: { clip: ReviewScene; theme?: ExpansionTheme }) {
  const { local, seconds, speech } = useSceneTime(clip);
  switch (clip.id) {
    case "S01": return <ExpandedCoffee clip={clip} theme={theme} />;
    case "S02": {
      const c = visualCues.S02;
      return <Notebook seconds={seconds} narration={{ paper: local(c.paper), title: local(c.title), underline: local(c.underline),
        strokes: [local(c.loop), local(c.curve), local(c.extension), local(c.upperBar), local(c.lowerBar)],
        complete: local(c.complete) }} />;
    }
    case "S03": return <Questions seconds={seconds} narration={{ first: speech, underline: local(visualCues.S03.underline),
      meaning: local(visualCues.S03.meaning) }} />;
    case "S04": return <RoyalGoldenBlessings seconds={seconds} narration={{ invocation: local(visualCues.S04.invocation),
      details: local(visualCues.S04.details), caption: local(visualCues.S04.caption) }} />;
    case "S05": return <ExpandedResemblance clip={clip} theme={theme} />;
    case "S06": return <ExpandedAum clip={clip} theme={theme} />;
    case "S07": return <PageTurn seconds={seconds} />;
    case "S08": return <ExpandedForms clip={clip} theme={theme} step={0} />;
    case "S09": return <ExpandedForms clip={clip} theme={theme} step={1} />;
    case "S10": return <ExpandedForms clip={clip} theme={theme} step={2} />;
    case "S11": return <Effort seconds={seconds} growth={{ roots: local(visualCues.S11.roots),
      stem: local(visualCues.S11.stem), leaves: local(visualCues.S11.leaves) }} />;
    case "S12": return <ExpandedCoffee clip={clip} theme={theme} evening />;
    default: throw new Error(`Missing narrated picture for ${clip.id}`);
  }
}

export function Narration({ from = 0, trimBefore = 0, durationInFrames }: {
  from?: number; trimBefore?: number; durationInFrames: number;
}) {
  return <Sequence name="Approved narration" from={from} durationInFrames={durationInFrames}>
    <Html5Audio src={staticFile(narrationAsset)} trimBefore={trimBefore} />
  </Sequence>;
}

function resolveCut(fps: number, props: NarratedCutProps) {
  const assets = availableBranding();
  const intro = props.includeIntro && Boolean(assets.intro);
  const outro = props.includeOutro && Boolean(assets.outro);
  return { assets, intro, outro, cut: reviewTimeline(fps, intro, outro) };
}

export function narratedCutMetadata({ props }: { props: NarratedCutProps }) {
  return { durationInFrames: resolveCut(DEFAULT_FPS, props).cut.durationInFrames };
}

function OutroDissolve({ assets, overlap }: { assets: BrandingAssets; overlap: number }) {
  const frame = useCurrentFrame();
  const opacity = progressAtFrame(frame, { duration: overlap - 1, easing: "inOutCubic" });
  // Keep the clip mounted at zero opacity so its embedded audio starts on time.
  return <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
    <Branding assets={assets} part="outro" />
  </AbsoluteFill>;
}

export function NarratedCut(props: NarratedCutProps & { narration: boolean }) {
  const { fps } = useVideoConfig();
  const { assets, intro, outro, cut } = resolveCut(fps, props);
  return <AbsoluteFill style={{ background: props.theme?.deepBrown ?? "#261613" }}>
    {intro && <Sequence name="Intro" durationInFrames={cut.audioStart}><Branding assets={assets} part="intro" /></Sequence>}
    {cut.scenes.map((clip) => {
      const logo = clip.id === "S01" && !intro && assets.logo ? "logo"
        : clip.id === "S12" && !outro && assets.circularLogo ? "circularLogo" : "watermark";
      const picture = <AbsoluteFill>
        <NarratedScene clip={clip} theme={props.theme} />
        {props.includeMarks && <Branding assets={assets} part={logo} style={{ position: "absolute", top: "5.5%", right: "5.5%",
          width: logo === "watermark" ? "5%" : "9%", opacity: logo === "watermark" ? .55 : .92 }} />}
      </AbsoluteFill>;
      return <Sequence key={clip.id} name={clip.id} from={clip.from} durationInFrames={clip.durationInFrames}>
        {clip.overlap > 1 ? <Transition from={null} to={picture} duration={(clip.overlap - 1) / fps}
          effect={clip.transition} inkRoughness={8} /> : picture}
      </Sequence>;
    })}
    {outro && <Sequence name="Outro" from={cut.outroFrom} durationInFrames={cut.outroFrames}>
      <OutroDissolve assets={assets} overlap={cut.outroOverlap} />
    </Sequence>}
    {props.narration && <Narration from={cut.audioStart} durationInFrames={cut.audioFrames} />}
  </AbsoluteFill>;
}
