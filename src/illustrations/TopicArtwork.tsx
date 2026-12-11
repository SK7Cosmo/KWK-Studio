import { Img, staticFile } from "remotion";
import manifest from "../../public/shared/artwork/topics/v1/manifest.json";

export const topicArtworkPack = manifest;
export type TopicArtworkAsset = typeof manifest.assets[number];

/** Fits the packaged presentation window inside the supplied pixel dimensions. */
export function TopicArtwork({ asset, width, height }: {
  asset: TopicArtworkAsset;
  width: number;
  height: number;
}) {
  const bounds = asset.presentationBounds;
  const scale = Math.min(width / bounds.width, height / bounds.height, 1);
  return <div style={{ width, height, display: "grid", placeItems: "center" }}>
    <div style={{ width: bounds.width * scale, height: bounds.height * scale, position: "relative", overflow: "hidden" }}>
      <Img src={staticFile(asset.path)} alt={asset.names.en} style={{ position: "absolute",
        left: -bounds.x * scale, top: -bounds.y * scale, width: asset.width * scale, height: asset.height * scale }} />
    </div>
  </div>;
}
