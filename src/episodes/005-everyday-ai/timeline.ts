import manifest from "./scene-manifest.json" with { type: "json" };

export const fps = manifest.fps;
export const samplesPerFrame = manifest.sampleRate / fps;
export const segments = manifest.segments;
export const demoIds = ["D01", "D02", "D03", "D04", "D05", "D06"] as const;
export type DemoId = typeof demoIds[number];
export const demoFrames = (id: DemoId) => {
  const segment = segments.find(s => s.id === id)!;
  return segment.compositionEndFrameExclusive - segment.compositionStartFrame;
};
export const pilotSegments = segments.slice(0, segments.findIndex(s => s.id === "S03d") + 1);
export const pilotContentFrames = pilotSegments.at(-1)!.compositionEndFrameExclusive;
export const pilotFrames = pilotContentFrames + 6 + 5 * fps;

/** Source positions are half-open. In inserted frames there is no narration to map. */
export function compositionToSource(frame: number) {
  const s = segments.find(s => frame >= s.compositionStartFrame && frame < s.compositionEndFrameExclusive);
  return s?.kind === "narration" ? s.sourceStartFrame! + frame - s.compositionStartFrame : null;
}

export function sourceToComposition(frame: number) {
  const s = segments.find(s => s.kind === "narration" && frame >= s.sourceStartFrame! && frame < s.sourceEndFrameExclusive!);
  return s ? s.compositionStartFrame + frame - s.sourceStartFrame! : null;
}

/** Combine adjacent speech shots so audio splits occur only at inserts. */
export function narrationSpans(cut = segments) {
  const spans: { from: number; duration: number; sourceFrame: number; firstSample: number; lastSample: number }[] = [];
  for (const s of cut) {
    if (s.kind !== "narration") continue;
    const duration = s.compositionEndFrameExclusive - s.compositionStartFrame;
    const previous = spans.at(-1);
    if (previous && previous.from + previous.duration === s.compositionStartFrame) {
      previous.duration += duration;
      previous.lastSample = s.sourceEndSampleExclusive!;
    } else {
      spans.push({ from: s.compositionStartFrame, duration, sourceFrame: s.sourceStartFrame!,
        firstSample: s.sourceStartSample!, lastSample: s.sourceEndSampleExclusive! });
    }
  }
  return spans;
}

export function demoProgress(id: DemoId, frame: number, rate = fps) {
  const time = Math.max(0, frame / rate);
  const duration = demoFrames(id) / fps;
  const responseStart = id === "D03" ? .65 : id === "D06" ? 1.35 : 2.6;
  return {
    time, duration, responseStart,
    submitted: time >= .45,
    generating: time >= .45 && time < responseStart,
    response: Math.max(0, time - responseStart),
    visible: time >= responseStart,
    fade: Math.min(1, Math.max(0, (duration - time) / .3)),
  };
}

/** Reveal complete words so Tamil shaping and combining marks stay intact. */
export const typedWords = (text: string, progress: number) => {
  const words = text.split(" ");
  return words.slice(0, Math.ceil(words.length * Math.max(0, Math.min(1, progress)))).join(" ");
};
export const reveal = (time: number, at: number, duration = .32) => Math.max(0, Math.min(1, (time - at) / duration));

export type InteractionTiming = {
  typingEnd: number;
  answerStart: number;
  duration: number;
  typingCues: readonly number[];
};
export const cookingDemoTiming = {
  typingEnd: 3,
  answerStart: 4.6,
  selectionStart: 9.7,
  recipeStart: 10.4,
  duration: demoFrames("D01") / fps,
  typingCues: [0.2, 1.15, 2.05],
} satisfies InteractionTiming & { selectionStart: number; recipeStart: number };

export function interactionState(time: number, timing: InteractionTiming) {
  return {
    submitted: time >= timing.typingEnd,
    processing: time >= timing.typingEnd && time < timing.answerStart,
    answered: time >= timing.answerStart,
  };
}
