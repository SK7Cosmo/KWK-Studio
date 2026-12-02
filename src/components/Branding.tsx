import type { CSSProperties } from "react";
import { Img, OffthreadVideo, staticFile } from "remotion";

export type BrandingAssets = {
  logo?: string;
  circularLogo?: string;
  watermark?: string;
  intro?: string;
  outro?: string;
};

export function Branding({
  assets,
  part,
  style,
  muted,
  volume,
}: {
  assets?: BrandingAssets;
  part: keyof BrandingAssets;
  style?: CSSProperties;
  muted?: boolean;
  volume?: number | ((frame: number) => number);
}) {
  const file = assets?.[part];
  if (!file) return null;

  const src = staticFile(`branding/${file}`);
  if (part !== "intro" && part !== "outro") {
    return <Img src={src} style={style} alt={part === "watermark" ? "" : "Koffee with Kamala"} />;
  }

  return (
    <OffthreadVideo
      src={src}
      muted={muted}
      volume={volume}
      style={{ width: "100%", height: "100%", objectFit: "contain", ...style }}
    />
  );
}
