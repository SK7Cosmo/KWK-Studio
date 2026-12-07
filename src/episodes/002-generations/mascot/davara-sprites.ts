export type SpriteSpec = { file: string; width: number; height: number };

export const tumblerSprites = {
  happy: { file: "shared/mascot/tumbler-happy.png", width: 95, height: 84 },
  surprised: { file: "shared/mascot/tumbler-surprised.png", width: 92, height: 95 },
  thinking: { file: "shared/mascot/tumbler-thinking.png", width: 93, height: 102 },
} satisfies Record<string, SpriteSpec>;

export const davaraSprites = {
  happy: { file: "shared/mascot/davara-happy.png", width: 125, height: 70 },
  surprised: { file: "shared/mascot/davara-surprised.png", width: 124, height: 70 },
  amused: { file: "shared/mascot/davara-amused.png", width: 124, height: 70 },
} satisfies Record<string, SpriteSpec>;

export const tumblerAspect = (mood: keyof typeof tumblerSprites) => {
  const { width, height } = tumblerSprites[mood];
  return { width, height };
};

export const davaraAspect = (mood: keyof typeof davaraSprites) => {
  const { width, height } = davaraSprites[mood];
  return { width, height };
};
