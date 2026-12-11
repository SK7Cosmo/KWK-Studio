export const openingShots = [
  { id: "peek", start: 0 },
  { id: "welcome", start: 95 },
  { id: "door", start: 245 },
  { id: "coffee", start: 408 },
  { id: "seat", start: 459 },
  { id: "talk", start: 499 },
  { id: "return", start: 565 },
  { id: "look-back", start: 735 },
  { id: "face", start: 801 },
] as const;

export const openingPeek = { from: 13, eyeContact: 36, retreat: 68 } as const;
export const arrivalWalkSeconds = 1.8;
export const arrivalStartX = .686;
export const arrivalEndX = .638;
