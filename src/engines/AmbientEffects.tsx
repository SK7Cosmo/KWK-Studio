import { useId, type CSSProperties } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAtFrame, seededUnit } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type AmbientEffect = {
  kind: "steam" | "flame" | "glow" | "particles" | "drift";
  x: number;
  y: number;
  color: string;
  duration: number;
  delay?: number;
  intensity?: number;
  size?: number;
  seed?: number;
};
export type AmbientEffectsProps = { viewBox: string; effects: readonly AmbientEffect[]; style?: CSSProperties };

const tau = 2 * Math.PI;

export function AmbientEffects({ viewBox, effects, style }: AmbientEffectsProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();
  return (
    <svg viewBox={viewBox} aria-hidden="true" style={{ width: "100%", height: "100%", pointerEvents: "none", ...style }}>
      {effects.map(({ kind, x, y, color, duration, delay = 0, intensity = 1, size = 80, seed = 1 }, index) => {
        const start = secondsToFrames(delay, fps);
        const length = secondsToFrames(duration, fps);
        const envelope = Math.min(1, Math.max(0, intensity)) * fadeAtFrame(frame,
          { delay: start, duration: Math.min(fps * 0.3, length / 4) },
          { delay: start + length - Math.min(fps * 0.35, length / 4), duration: Math.min(fps * 0.35, length / 4) });
        if (envelope <= 0) return null;
        const time = (frame - start) / fps;
        const phase = seededUnit(seed, 1) * tau;
        const pulse = Math.sin(time * 2.3 + phase);
        const gradientId = `${instance}-ambient-${index}`;
        return (
          <g key={index} opacity={envelope} transform={`translate(${x} ${y}) scale(${size / 80})`}>
            {(kind === "glow" || kind === "drift") && <>
              <defs><radialGradient id={gradientId}>
                <stop stopColor={color} stopOpacity={0.64} />
                <stop offset="1" stopColor={color} stopOpacity={0} />
              </radialGradient></defs>
              <ellipse cx={kind === "drift" ? pulse * 26 : 0}
                cy={kind === "drift" ? Math.cos(time * 1.2 + phase) * 12 : 0}
                rx={kind === "drift" ? 100 : 80 + pulse * 6} ry={kind === "drift" ? 48 : 80 + pulse * 6}
                fill={`url(#${gradientId})`} />
            </>}
            {kind === "steam" && [0, 1, 2].map((strand) => {
              const life = (time * 0.68 + strand / 3) % 1;
              const sway = Math.sin(time * 3 + strand + phase) * 16;
              return <path key={strand} d={`M${strand * 12 - 12} ${-life * 67}
                q${-18 + sway} -14 ${sway * 0.3} -28 t${sway * 0.65} -30`}
                fill="none" stroke={color} strokeWidth={3.3} strokeLinecap="round" opacity={Math.sin(life * Math.PI) * 0.72} />;
            })}
            {kind === "flame" && (() => {
              const lean = Math.sin(time * 17 + phase) * 6 + Math.sin(time * 27 + phase) * 3;
              const top = -54 - pulse * 5 - lean * 0.5;
              return <>
                <path d={`M0 0 C-34 -6 -7 -34 ${lean} ${top} C${lean + 20} -29 31 -8 0 0Z`} fill={color} />
                <path d={`M0 -2 C-10 -4 -9 -14 ${lean / 2} -27 C9 -14 12 -5 0 -2Z`} fill="#FFF3C8" />
              </>;
            })()}
            {kind === "particles" && Array.from({ length: 14 }, (_, particle) => {
              const life = (time * (0.16 + seededUnit(seed, particle * 4 + 2) * 0.25) + seededUnit(seed, particle * 4 + 3)) % 1;
              const x0 = (seededUnit(seed, particle * 4 + 4) - 0.5) * 145;
              const radius = 1 + seededUnit(seed, particle * 4 + 5) * 2.5;
              return <circle key={particle} cx={x0 + Math.sin(life * tau + particle) * 12} cy={-life * 105}
                r={radius} fill={color} opacity={Math.sin(life * Math.PI) * 0.75} />;
            })}
          </g>
        );
      })}
    </svg>
  );
}
