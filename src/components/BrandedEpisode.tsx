import type { ReactNode } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { officialClips, productionBrandingTimeline } from "../utils/production-branding";
import { progressAtFrame } from "../utils/timing";
import { Branding } from "./Branding";

const assets = { intro: officialClips.intro.file, outro: officialClips.outro.file };

function OutroDissolve({ durationInFrames }: { durationInFrames: number }) {
  const frame = useCurrentFrame();
  const opacity = progressAtFrame(frame, { duration: durationInFrames - 1, easing: "inOutCubic" });
  // Mount the clip on its first frame so its audio plays while the picture fades in.
  return <AbsoluteFill style={{ opacity }}><Branding assets={assets} part="outro" /></AbsoluteFill>;
}

/** Wrap an approved content cut and its silent closing picture for delivery. */
export function BrandedEpisode({ children, contentFrames, closingPicture }: {
  children: ReactNode;
  contentFrames: number;
  closingPicture: ReactNode;
}) {
  const { fps } = useVideoConfig();
  const cut = productionBrandingTimeline(contentFrames, fps);
  return (
    <AbsoluteFill>
      <Sequence name="Official KWK intro" durationInFrames={cut.introFrames}>
        <Branding assets={assets} part="intro" />
      </Sequence>
      <Sequence name="Episode content" from={cut.introFrames} durationInFrames={contentFrames}>
        {children}
      </Sequence>
      <Sequence name="Picture under branding handoff" from={cut.contentEnd}
        durationInFrames={cut.holdFrames + cut.dissolveFrames}>
        {closingPicture}
      </Sequence>
      <Sequence name="Official KWK outro" from={cut.outroFrom} durationInFrames={cut.outroFrames}>
        <OutroDissolve durationInFrames={cut.dissolveFrames} />
      </Sequence>
    </AbsoluteFill>
  );
}
