export function entranceAtFrame(frame: number, durationInFrames: number) {
  const progress = Math.max(0, Math.min(1, frame / Math.max(1, durationInFrames)));
  const eased = 1 - (1 - progress) ** 3;

  return {
    progress: eased,
    opacity: 0.2 + 0.8 * eased,
    scale: 0.55 + 0.45 * eased,
  };
}
