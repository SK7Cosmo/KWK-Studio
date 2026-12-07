export const easings = {
  linear: (progress: number) => progress,
  outCubic: (progress: number) => 1 - (1 - progress) ** 3,
  inOutCubic: (progress: number) =>
    progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2,
};

export type Easing = keyof typeof easings | ((progress: number) => number);
export type Timing = { delay?: number; duration: number; hold?: number; easing?: Easing };

export function progressAtFrame(frame: number, { delay = 0, duration, easing = "linear" }: Timing) {
  if (frame < delay) return 0;
  if (frame >= delay + duration) return 1;
  const curve = typeof easing === "function" ? easing : easings[easing];
  return curve((frame - delay) / duration);
}

export function staggerTiming(index: number, timing: Timing, interval: number): Timing {
  return { ...timing, delay: (timing.delay ?? 0) + index * interval };
}

export function sequenceTiming(items: readonly Timing[]): Timing[] {
  let cursor = 0;
  return items.map((item) => {
    const delay = cursor + (item.delay ?? 0);
    cursor = delay + item.duration + (item.hold ?? 0);
    return { ...item, delay };
  });
}

export function fadeAtFrame(frame: number, entrance: Timing, exit?: Timing) {
  return progressAtFrame(frame, entrance) * (exit ? 1 - progressAtFrame(frame, exit) : 1);
}

export type Transform = { x?: number; y?: number; rotation?: number; scale?: number };

export function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

export function mixTransform(from: Transform, to: Transform, progress: number): Required<Transform> {
  return {
    x: mix(from.x ?? 0, to.x ?? 0, progress),
    y: mix(from.y ?? 0, to.y ?? 0, progress),
    rotation: mix(from.rotation ?? 0, to.rotation ?? 0, progress),
    scale: mix(from.scale ?? 1, to.scale ?? 1, progress),
  };
}

export function seededUnit(seed: number, index: number) {
  let hash = Math.imul((seed | 0) ^ Math.imul(index | 0, 0x9e3779b9), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 16), 0xc2b2ae35);
  return ((hash ^ (hash >>> 13)) >>> 0) / 2 ** 32;
}

/** Exact frame-to-time conversion, rounded once to the nearest millisecond. */
export function framesToMilliseconds(frames: number, fps: number): number {
  if (!Number.isFinite(frames) || frames < 0) throw new Error(`frames must be a non-negative number; received ${frames}.`);
  if (!Number.isFinite(fps) || fps <= 0) throw new Error(`fps must be a positive number; received ${fps}.`);
  return Math.round((frames * 1000) / fps);
}

/** Human-readable clock for a millisecond value: HH:MM:SS.mmm. */
export function formatTimecode(milliseconds: number): string {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) {
    throw new Error(`milliseconds must be a non-negative number; received ${milliseconds}.`);
  }
  const total = Math.round(milliseconds);
  const hours = Math.floor(total / 3_600_000);
  const minutes = Math.floor((total % 3_600_000) / 60_000);
  const seconds = Math.floor((total % 60_000) / 1000);
  const millis = total % 1000;
  const pad = (value: number, width = 2) => String(value).padStart(width, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(millis, 3)}`;
}

export function entranceAtFrame(frame: number, durationInFrames: number) {
  const eased = progressAtFrame(frame, { duration: Math.max(1, durationInFrames), easing: "outCubic" });

  return {
    progress: eased,
    opacity: 0.2 + 0.8 * eased,
    scale: 0.55 + 0.45 * eased,
  };
}
