import { Stage } from "../components/Stage";
import { tamilFonts } from "../theme/tamilFonts";
import { resolveTheme } from "../theme/theme";

const samples = ["பிள்ளையார் சுழி", "நல்ல தொடக்கம்", "வணக்கம்"];
const theme = resolveTheme("neutral");

export function TamilTypographyPreview() {
  return (
    <Stage theme={theme}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
        <h1 style={{ fontSize: 54, margin: "0 0 52px" }}>Tamil typography</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {Object.values(tamilFonts).map((family) => (
            <section
              key={family}
              style={{ background: theme.surface, borderTop: `3px solid ${theme.accent}`, padding: "24px 36px" }}
            >
              <h2 style={{ margin: 0, fontWeight: 500, color: theme.muted }}>{family}</h2>
              {samples.map((sample, index) => (
                <p
                  key={sample}
                  lang="ta"
                  style={{
                    margin: "30px 0",
                    fontFamily: family,
                    fontSize: 64,
                    fontWeight: 450 + index * 100,
                    lineHeight: 1.5,
                  }}
                >
                  {sample}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </Stage>
  );
}
