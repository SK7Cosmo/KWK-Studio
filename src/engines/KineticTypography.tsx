import type { CSSProperties } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../theme/tamilFonts";
import { mix, progressAtFrame, staggerTiming } from "../utils/timing";
import { keywordFor, splitQuestion, textRuns } from "../utils/typography";
import { secondsToFrames } from "../utils/video";

export type KineticTypographyProps = {
  text: string;
  lang: "ta" | "en";
  font?: keyof typeof tamilFonts;
  reveal?: "word" | "line";
  delay?: number;
  duration?: number;
  stagger?: number;
  slide?: number;
  emphasis?: number;
  keywords?: readonly string[];
  highlight?: string;
  underline?: boolean;
  questionMark?: boolean;
  style?: CSSProperties;
};

export function KineticTypography({
  text, lang, font = "sans", reveal = "word", delay = 0, duration = 0.45, stagger = 0.2,
  slide = 25, emphasis = 1.1, keywords = [], highlight = "#A34F35", underline, questionMark = false, style,
}: KineticTypographyProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { body, mark } = splitQuestion(text, questionMark);
  const lines = body.split(/\r?\n/u);
  const timing = {
    delay: secondsToFrames(delay, fps), duration: secondsToFrames(duration, fps), easing: "outCubic",
  } as const;
  const interval = secondsToFrames(stagger, fps);
  const keys = new Set(keywords.map(keywordFor));
  let wordIndex = 0;
  const at = (index: number) => progressAtFrame(frame, staggerTiming(index, timing, interval));
  return (
    <div lang={lang} aria-label={body + mark}
      style={{ fontFamily: lang === "ta" ? `${tamilFonts[font]}, sans-serif` : "Arial, sans-serif",
        fontSize: 64, lineHeight: 1.5, ...style }}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} aria-hidden="true" style={{
          minHeight: "1lh", whiteSpace: "pre-wrap",
          opacity: reveal === "line" ? at(lineIndex) : 1,
          transform: reveal === "line" ? `translateY(${(1 - at(lineIndex)) * slide}px)` : undefined,
        }}>
          {textRuns(line).map((word, index) => {
            if (/^\s+$/u.test(word)) return word;
            const progress = at(reveal === "line" ? lineIndex : wordIndex++);
            const accented = keys.has(keywordFor(word));
            const scale = accented ? mix(emphasis, 1, progress) : 1;
            return (
              <span key={index} style={{
                position: "relative", display: "inline-block", color: accented ? highlight : undefined,
                opacity: reveal === "word" ? progress : 1,
                transform: `translateY(${reveal === "word" ? (1 - progress) * slide : 0}px) scale(${scale})`,
                transformOrigin: "bottom center",
              }}>
                {word}
                {accented && underline && <span style={{
                  position: "absolute", inset: "auto 0 0.08em", height: "0.045em",
                  background: "currentColor", transform: `scaleX(${progress})`, transformOrigin: "left",
                }} />}
              </span>
            );
          })}
          {lineIndex === lines.length - 1 && mark && (() => {
            const progress = at(reveal === "line" ? lines.length : wordIndex);
            return <span style={{
              color: highlight, opacity: progress, display: "inline-block",
              transform: `translateY(${(1 - progress) * slide}px) scale(${mix(1.35, 1, progress)})`,
            }}>{mark}</span>;
          })()}
        </div>
      ))}
    </div>
  );
}
