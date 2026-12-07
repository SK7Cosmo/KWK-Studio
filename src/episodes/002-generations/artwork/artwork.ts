import registry from "./artwork-registry.json" with { type: "json" };

const assets = new Map(registry.assets.map((asset) => [asset.assetId, asset]));

export function resolveGenerationsArtwork(assetId: string) {
  return assets.get(assetId);
}

export function resolveAnalogArtwork(assetId: string) {
  const asset = resolveGenerationsArtwork(assetId);
  return asset?.use === "analog-preview" ? asset : undefined;
}

export function resolveDigitalArtwork(assetId: string) {
  const asset = resolveGenerationsArtwork(assetId);
  return asset?.pack === "digital" ? asset : undefined;
}
