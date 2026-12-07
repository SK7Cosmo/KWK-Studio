import { framesToMilliseconds } from "./timing.ts";

export type AssemblySegmentKind = "intro" | "content" | "hold" | "outro";

export type AssemblySegment = {
  id: string;
  kind: AssemblySegmentKind;
  startFrame: number;
  durationInFrames: number;
  endFrameExclusive: number;
};

export type BrandedAssemblyInput = {
  fps: number;
  contentFrames: number;
  /** Optional narration length used to reject a cut that would clip the voice. */
  narrationFrames?: number;
  introFrames?: number;
  holdFrames?: number;
  outroFrames?: number;
  /** Picture handoff that continues under the opening frames of the outro. */
  dissolveFrames?: number;
};

export type BrandedAssembly = {
  fps: number;
  introFrames: number;
  contentFrames: number;
  holdFrames: number;
  outroFrames: number;
  dissolveFrames: number;
  contentStartFrame: number;
  contentEndFrame: number;
  outroStartFrame: number;
  pictureHandoffEndFrame: number;
  durationInFrames: number;
  durationMs: number;
  segments: AssemblySegment[];
};

function assertFrameCount(name: string, value: number, minimum = 0): void {
  if (!Number.isSafeInteger(value) || value < minimum) {
    throw new Error(`${name} must be an integer >= ${minimum}; received ${value}.`);
  }
}

function assertFps(fps: number): void {
  if (!Number.isFinite(fps) || fps <= 0) {
    throw new Error(`fps must be a positive number; received ${fps}.`);
  }
}

/**
 * Assemble the approved KWK delivery order: intro, episode body, closing hold,
 * then outro. The closing picture may continue under the outro's dissolve.
 * All boundaries are integer frames so the result is deterministic.
 */
export function assembleBrandedEpisode({
  fps, contentFrames, narrationFrames, introFrames = 0, holdFrames = 0, outroFrames = 0, dissolveFrames = 0,
}: BrandedAssemblyInput): BrandedAssembly {
  assertFps(fps);
  assertFrameCount("contentFrames", contentFrames, 1);
  assertFrameCount("introFrames", introFrames);
  assertFrameCount("holdFrames", holdFrames);
  assertFrameCount("outroFrames", outroFrames);
  assertFrameCount("dissolveFrames", dissolveFrames);
  if (narrationFrames !== undefined) {
    assertFrameCount("narrationFrames", narrationFrames, 1);
    if (narrationFrames > contentFrames) {
      throw new Error(
        `The ${contentFrames}-frame episode body would clip ${narrationFrames} frames of narration.`,
      );
    }
  }
  if (dissolveFrames > 0 && outroFrames > 0 && dissolveFrames > outroFrames) {
    throw new Error(`The ${dissolveFrames}-frame dissolve does not fit inside the ${outroFrames}-frame outro.`);
  }

  const contentStartFrame = introFrames;
  const contentEndFrame = contentStartFrame + contentFrames;
  const outroStartFrame = contentEndFrame + holdFrames;
  const pictureHandoffEndFrame = outroStartFrame + dissolveFrames;
  const outroEndFrame = outroStartFrame + outroFrames;
  const durationInFrames = Math.max(pictureHandoffEndFrame, outroEndFrame);

  const allSegments: AssemblySegment[] = [
    { id: "intro", kind: "intro", startFrame: 0, durationInFrames: introFrames, endFrameExclusive: introFrames },
    { id: "content", kind: "content", startFrame: contentStartFrame, durationInFrames: contentFrames, endFrameExclusive: contentEndFrame },
    { id: "hold", kind: "hold", startFrame: contentEndFrame, durationInFrames: holdFrames, endFrameExclusive: outroStartFrame },
    { id: "outro", kind: "outro", startFrame: outroStartFrame, durationInFrames: outroFrames, endFrameExclusive: outroStartFrame + outroFrames },
  ];
  const segments = allSegments.filter((segment) => segment.durationInFrames > 0);

  return {
    fps, introFrames, contentFrames, holdFrames, outroFrames, dissolveFrames,
    contentStartFrame, contentEndFrame, outroStartFrame, pictureHandoffEndFrame,
    durationInFrames, durationMs: framesToMilliseconds(durationInFrames, fps), segments,
  };
}

/** Convert an episode-body frame into the final branded-video frame. */
export function bodyFrameToDeliveryFrame(bodyFrame: number, assembly: BrandedAssembly): number {
  if (!Number.isSafeInteger(bodyFrame) || bodyFrame < 0 || bodyFrame > assembly.contentFrames) {
    throw new Error(
      `Body frame must be an integer in [0, ${assembly.contentFrames}]; received ${bodyFrame}.`,
    );
  }
  return assembly.contentStartFrame + bodyFrame;
}
