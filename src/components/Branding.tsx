import type { CSSProperties } from "react";
import { Img, OffthreadVideo, staticFile } from "remotion";

export type BrandingAssets = {
  logo?: string;
  intro?: string;
  outro?: string;
};

export function Branding({
  assets,
  part,
  style,
}: {
  assets?: BrandingAssets;
  part: keyof BrandingAssets;
  style?: CSSProperties;
}) {
  const file = assets?.[part];
  if (!file) return null;

  const src = staticFile(`branding/${file}`);
  if (part === "logo") return <Img src={src} style={style} alt="Koffee with Kamala" />;

  return (
    <OffthreadVideo
      src={src}
      style={{ width: "100%", height: "100%", objectFit: "contain", ...style }}
    />
  );
}
