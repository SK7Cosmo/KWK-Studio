import type { ReactNode } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { officialClips, productionBrandingAssembly } from "../utils/production-branding";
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
export function BrandedEpisode({ children, contentFrames, closingPicture, introAtSourceFrame }: {
  children: ReactNode;
  contentFrames: number;
  closingPicture: ReactNode;
  introAtSourceFrame?: number;
}) {
  const { fps } = useVideoConfig();
  const cut = productionBrandingAssembly(contentFrames, fps, introAtSourceFrame);
  return (
    <AbsoluteFill>
      {cut.segments.filter(({ kind }) => kind === "intro" || kind === "content").map((segment) =>
        <Sequence key={segment.id} name={segment.kind === "intro" ? "Official KWK intro" : "Episode content"}
          from={segment.startFrame} durationInFrames={segment.durationInFrames} trimBefore={segment.sourceStartFrame}>
          {segment.kind === "intro" ? <Branding assets={assets} part="intro" /> : children}
        </Sequence>
      )}
      <Sequence name="Picture under branding handoff" from={cut.contentEndFrame}
        durationInFrames={cut.holdFrames + cut.dissolveFrames}>
        {closingPicture}
      </Sequence>
      <Sequence name="Official KWK outro" from={cut.outroStartFrame} durationInFrames={cut.outroFrames}>
        <OutroDissolve durationInFrames={cut.dissolveFrames} />
      </Sequence>
    </AbsoluteFill>
  );
}
