import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { OrbitStudy } from "../illustrations/OrbitStudy";
import { tamilFonts } from "../theme/tamilFonts";
import { resolveTheme, type ThemeName, type ThemeOverride } from "../theme/theme";
import { entranceAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

type FormatPreviewProps = { preset: ThemeName; theme?: ThemeOverride };

export function FormatPreview({ preset, theme: override }: FormatPreviewProps) {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const portrait = height > width;
  const unit = Math.min(width, height) / 1080;
  const theme = resolveTheme(preset, override);
  const reveal = entranceAtFrame(frame, secondsToFrames(0.65, fps));
  const orbit = entranceAtFrame(frame, durationInFrames - 1);

  return (
    <Stage theme={theme}>
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: portrait ? "column" : "row",
          alignItems: portrait ? "flex-start" : "center",
          justifyContent: "center",
          gap: unit * (portrait ? 110 : 100),
        }}
      >
        <div style={{ opacity: reveal.opacity, transform: `translateY(${(1 - reveal.progress) * 32 * unit}px)` }}>
          <div style={{ color: theme.muted, fontSize: 32 * unit }}>Koffee with Kamala</div>
          <h1
            lang="ta"
            style={{
              margin: `${38 * unit}px 0 ${28 * unit}px`,
              fontFamily: tamilFonts.serif,
              fontSize: 88 * unit,
              fontWeight: 650,
              lineHeight: 1.3,
            }}
          >
            நல்ல தொடக்கம்
          </h1>
          <div style={{ width: 104 * unit, height: 3 * unit, background: theme.accent }} />
          <p style={{ marginTop: 30 * unit, fontSize: 29 * unit, color: theme.muted }}>
            Light-ah Sirippom, Deep-ah Yosippom!
          </p>
        </div>
        <div style={{ alignSelf: "center", flexShrink: 0 }}>
          <OrbitStudy size={(portrait ? 640 : 530) * unit} progress={orbit.progress} theme={theme} />
        </div>
      </div>
    </Stage>
  );
}
