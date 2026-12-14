import { productionBrandingAssembly } from "../../utils/production-branding.ts";

export const episodeId = "KWK-EP04-BankingKYC";
export const episodeFps = 30;
export const narrationPath = "episodes/004-banking-kyc/narration.mp3";
export const narrationSamples = 15_163_462;
export const narrationSampleRate = 48_000;
export const introSourceMs = 47_500;

// Source-clock storyboard starts in milliseconds. The decoded sample count owns the end.
export const cueStarts = [
  ["S01a", 0],
  ["S01b", 3_180],
  ["S01c", 11_800],
  ["S01d", 21_140],
  ["S01e", 38_760],
  ["S02a", 47_500],
  ["S02b", 54_200],
  ["S03a", 61_100],
  ["S03b", 67_320],
  ["S03c", 74_360],
  ["S03d", 83_420],
  ["S04a", 92_636],
  ["S04b", 100_236],
  ["S04c", 107_976],
  ["S04d", 112_676],
  ["S04e", 115_976],
  ["S04f", 118_856],
  ["S05a", 122_476],
  ["S05b", 126_000],
  ["S05c", 130_000],
  ["S05d", 134_000],
  ["S05e", 141_860],
  ["S05f", 149_340],
  ["S05g", 165_093],
  ["S06a", 173_033],
  ["S06b", 185_213],
  ["S06c", 188_933],
  ["S07a", 200_380],
  ["S07b", 207_040],
  ["S07c", 212_860],
  ["S07d", 219_800],
  ["S08a", 224_640],
  ["S08b", 226_860],
  ["S08c", 237_540],
  ["S08d", 242_560],
  ["S09a", 249_000],
  ["S09b", 254_440],
  ["S09c", 261_020],
  ["S09d", 269_989],
  ["S10a", 277_409],
  ["S10b", 289_409],
  ["S10c", 294_369],
  ["S10d", 308_329],
  ["S10e", 311_940],
] as const;

export type CueId = typeof cueStarts[number][0];

export function episodeTiming(fps: number) {
  const sourceFrames = Math.ceil(narrationSamples * fps / narrationSampleRate);
  const introAtSourceFrame = Math.round(introSourceMs * fps / 1000);
  const startFrames = cueStarts.map(([, ms]) => Math.round(ms * fps / 1000));
  return {
    sourceFrames,
    introAtSourceFrame,
    assembly: productionBrandingAssembly(sourceFrames, fps, introAtSourceFrame),
    cues: cueStarts.map(([id, sourceMs], index) => ({
      id, sourceMs, from: startFrames[index],
      end: startFrames[index + 1] ?? sourceFrames,
    })),
  };
}
