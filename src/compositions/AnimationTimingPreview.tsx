import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { resolveTheme } from "../theme/theme";
import { entranceAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

const theme = resolveTheme("cinematic");

export function AnimationTimingPreview() {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const timing = entranceAtFrame(frame, secondsToFrames(1.6, fps));
  const trackWidth = width * 0.7;

  return (
    <Stage theme={theme}>
      <div style={{ display: "grid", flex: 1, placeContent: "center", gap: 72 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 70 }}>Frame-based timing</h1>
          <p style={{ fontSize: 32, color: theme.muted }}>Movement, opacity and scale</p>
        </div>
        <svg width={trackWidth} height="200" aria-hidden="true">
          <line x1="78" x2={trackWidth - 78} y1="110" y2="110" stroke={theme.line} strokeWidth="3" />
          {[0, 0.25, 0.5, 0.75, 1].map((step) => (
            <circle key={step} cx={78 + step * (trackWidth - 156)} cy="110" r="6" fill={theme.line} />
          ))}
          <g
            transform={`translate(${78 + timing.progress * (trackWidth - 156)} 110) scale(${timing.scale})`}
            opacity={timing.opacity}
          >
            <circle r="68" fill={theme.surface} stroke={theme.accent} strokeWidth="3" />
            <circle r="24" fill={theme.accent} />
          </g>
        </svg>
        <div style={{ color: theme.muted, fontSize: 30, fontVariantNumeric: "tabular-nums" }}>
          Frame {String(frame).padStart(2, "0")} · {(frame / fps).toFixed(2)} s
        </div>
      </div>
    </Stage>
  );
}
