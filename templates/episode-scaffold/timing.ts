import type {EpisodeDirection} from "../../character/direction";

export const episodeTitle = "__TITLE__";
export const compositionPrefix = "__PREFIX__";

export const sceneTimings = [
  { id: "S01", seconds: 4, narration: "Describe this scene after the listening approval." },
] as const;

// Read docs/production/KWK_CHARACTER_DIRECTION_GUIDE.md before storyboarding.
// Add approved scene or phrase decisions here. Empty gives the picture the floor.
export const characterDirection: EpisodeDirection = {};
