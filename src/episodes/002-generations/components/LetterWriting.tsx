import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type LetterWritingProps = {
  seconds: number;
  startDelay?: number;
};

/**
 * Letter-writing nostalgia: a sheet that fills with handwriting, the envelope
 * it gets posted in, and a calendar that keeps waiting for a reply.
 */
export function LetterWriting({ seconds, startDelay = 0 }: LetterWritingProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const elapsed = frame - startFrame;

  const paperIn = progressAtFrame(elapsed, {
    duration: secondsToFrames(0.8, fps),
    easing: "outCubic",
  });
  const writeProgress = progressAtFrame(elapsed - secondsToFrames(0.5, fps), {
    duration: secondsToFrames(2.6, fps),
    easing: "linear",
  });
  const envelopeProgress = progressAtFrame(elapsed - secondsToFrames(1.6, fps), {
    duration: secondsToFrames(1, fps),
    easing: "outCubic",
  });
  const stampProgress = progressAtFrame(elapsed - secondsToFrames(2.6, fps), {
    duration: secondsToFrames(0.5, fps),
    easing: "outCubic",
  });
  const calendarProgress = progressAtFrame(elapsed - secondsToFrames(2.3, fps), {
    duration: secondsToFrames(1, fps),
    easing: "outCubic",
  });

  const lineCount = 6;
  const activeLine = Math.min(lineCount - 1, Math.floor(writeProgress * lineCount));
  const activeLineWidth = ((writeProgress * lineCount) % 1) * 300;

  return (
    <g transform="translate(0 96) scale(1.08)">
      <defs>
        <linearGradient id={`${instance}-paper`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBEFD9" />
          <stop offset="100%" stopColor="#E4D4B6" />
        </linearGradient>
        <linearGradient id={`${instance}-envelope`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EFD9B4" />
          <stop offset="100%" stopColor="#C9A167" />
        </linearGradient>
        <radialGradient id={`${instance}-pool`}>
          <stop offset="0%" stopColor="#000000" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id={`${instance}-paper-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Contact shadows so the props sit on the floor instead of floating */}
      <ellipse cx={520} cy={706} rx={210} ry={54} fill={`url(#${instance}-pool)`} opacity={paperIn} />
      <ellipse cx={980} cy={708} rx={210} ry={54} fill={`url(#${instance}-pool)`} opacity={envelopeProgress} />
      <ellipse cx={1440} cy={710} rx={150} ry={44} fill={`url(#${instance}-pool)`} opacity={calendarProgress} />

      {/* Sheet of paper */}
      <g
        transform={`translate(520 566) rotate(-4) scale(${mix(0.92, 1, paperIn)})`}
        opacity={paperIn}
        filter={`url(#${instance}-paper-shadow)`}
      >
        <rect x={-180} y={-116} width={360} height={232} rx={4} fill={`url(#${instance}-paper)`} />
        <rect x={-180} y={-116} width={360} height={232} rx={4} fill="none" stroke="#C9AC80" strokeWidth={1.5} />

        {Array.from({ length: lineCount }, (_, i) => {
          const lineStart = i / lineCount;
          const lineProgress = Math.max(0, Math.min(1, (writeProgress - lineStart) * lineCount));
          const y = -78 + i * 30;
          return (
            <line
              key={i}
              x1={-146}
              y1={y}
              x2={-146 + 300 * lineProgress}
              y2={y}
              stroke="#5A4231"
              strokeWidth={2.6}
              strokeLinecap="round"
              opacity={0.72}
            />
          );
        })}

        {/* Pencil riding the writing head */}
        <g
          transform={`translate(${-146 + activeLineWidth} ${-78 + activeLine * 30}) rotate(38)`}
          opacity={writeProgress > 0 && writeProgress < 1 ? paperIn : 0}
        >
          <rect x={-5} y={-8} width={12} height={74} rx={2} fill="#E8C063" />
          <rect x={-5} y={-8} width={12} height={16} rx={2} fill="#C9A167" />
          <polygon points="-5,66 7,66 1,84" fill="#3A2B20" />
        </g>

        <g transform="translate(104 -66)" opacity={stampProgress}>
          <rect x={-34} y={-34} width={68} height={76} rx={4} fill="#F4E4C6" stroke="#A8814C" strokeWidth={2} />
          <rect x={-26} y={-26} width={52} height={46} rx={2} fill="#B9603C" opacity={0.85} />
          <text x={0} y={34} textAnchor="middle" fontSize={9} fill="#6B4A2E" fontFamily="Arial, sans-serif" letterSpacing={1.5}>
            POST
          </text>
        </g>
      </g>

      {/* Envelope */}
      <g
        transform={`translate(980 570) rotate(2) translate(0 ${mix(60, 0, envelopeProgress)}) scale(${mix(0.9, 1, envelopeProgress)})`}
        opacity={envelopeProgress}
        filter={`url(#${instance}-paper-shadow)`}
      >
        <rect x={-170} y={-108} width={340} height={216} rx={6} fill={`url(#${instance}-envelope)`} />
        <polygon points="-170,-108 0,26 170,-108" fill="#D8B481" opacity={0.85} />
        <polygon points="-170,108 0,26 170,108" fill="#C39A66" opacity={0.9} />
        <rect x={-170} y={-108} width={340} height={216} rx={6} fill="none" stroke="#A8814C" strokeWidth={2} />

        <g transform="translate(104 -62)">
          <rect x={-38} y={-40} width={76} height={84} rx={3} fill="#F6E8CE" stroke="#A8814C" strokeWidth={1.5} />
          <rect x={-28} y={-30} width={56} height={50} rx={2} fill="#8C5A3A" opacity={0.7} />
          <text x={0} y={36} textAnchor="middle" fontSize={9} fill="#6B4A2E" fontFamily="Arial, sans-serif" letterSpacing={1.5}>
            POST
          </text>
        </g>

        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={-120}
            y1={-24 + i * 22}
            x2={-20}
            y2={-24 + i * 22}
            stroke="#8C6A44"
            strokeWidth={2}
            opacity={0.5}
          />
        ))}
      </g>

      {/* Calendar waiting for the reply */}
      <g
        transform={`translate(1440 574) rotate(3) scale(${mix(0.9, 1, calendarProgress)})`}
        opacity={calendarProgress}
        filter={`url(#${instance}-paper-shadow)`}
      >
        <rect x={-96} y={-112} width={192} height={224} rx={8} fill="#FFF6E4" />
        <rect x={-96} y={-112} width={192} height={224} rx={8} fill="none" stroke="#C9AC80" strokeWidth={1.5} />
        <rect x={-96} y={-112} width={192} height={54} rx={8} fill="#8B5E2A" />
        <rect x={-96} y={-70} width={192} height={12} fill="#8B5E2A" />

        <text x={0} y={-76} textAnchor="middle" fontSize={20} fill="#F7E7C8" fontFamily="Arial, sans-serif" letterSpacing={3}>
          DEC
        </text>

        <text x={0} y={14} textAnchor="middle" fontSize={72} fill="#4A2E19" fontFamily="Georgia, serif" fontWeight="bold">
          15
        </text>

        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={-36 + i * 36}
            cy={56}
            r={6}
            fill="#B9603C"
            opacity={0.55 + Math.sin((elapsed + i * 9) * 0.08) * 0.25}
          />
        ))}

        <text x={0} y={94} textAnchor="middle" fontSize={11} fill="#8B5E2A" fontFamily="Arial, sans-serif">
          Waiting for reply…
        </text>
      </g>
    </g>
  );
}
