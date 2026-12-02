export const DEFAULT_FPS = 30;

export const videoFormats = {
  landscape: { width: 1920, height: 1080 },
  portrait: { width: 1080, height: 1920 },
} as const;

export function secondsToFrames(seconds: number, fps = DEFAULT_FPS): number {
  return Math.round(seconds * fps);
}

export function videoConfig(
  format: keyof typeof videoFormats,
  durationInSeconds: number,
  fps = DEFAULT_FPS,
) {
  return {
    ...videoFormats[format],
    fps,
    durationInFrames: secondsToFrames(durationInSeconds, fps),
  };
}
