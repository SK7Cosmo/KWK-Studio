import type {Direction} from "./direction";

export type Scene =
  | "kitchen" | "welcome" | "ingredients" | "coffee" | "milk"
  | "double" | "measure" | "serve" | "guests" | "compare" | "finish";

export type Beat = {
  at: number;
  scene: Scene;
  emphasis?: "arrow" | "highlight";
  kamala: Direction;
};

// Silent blocking in seconds. Each trigger explains the editorial choice.
// Camera, information and character are independent, including a reading hold.
export const storyboard: Beat[] = [
  {at: 0, scene: "kitchen", kamala: {
    trigger: "Invite the viewer in", role: "presenter", expression: "smile", transition: "settle", enter: .75,
  }},
  {at: 2, scene: "kitchen", kamala: {trigger: "A welcome visitor", role: "reaction", expression: "happy"}},
  {at: 4, scene: "kitchen", kamala: {trigger: "A knock at the door", role: "reaction", expression: "surprised"}},
  {at: 6, scene: "kitchen", kamala: {trigger: "Who else is here?", role: "reaction", expression: "curious"}},
  {at: 8, scene: "kitchen", kamala: {
    trigger: "Count the guests", role: "reaction", expression: "thoughtful",
    accent: {kind: "thought", x: 1375, y: 255, size: 345},
  }},
  {at: 10, scene: "kitchen", kamala: {trigger: "Will there be enough?", role: "reaction", expression: "concerned"}},

  {at: 12, scene: "welcome", kamala: {
    trigger: "Offer coffee", role: "companion", gesture: "welcome", transition: "settle",
  }},
  {at: 14.5, scene: "ingredients", kamala: {trigger: "Name the ingredients", role: "companion", gesture: "explain"}},
  {at: 17, scene: "coffee", kamala: {trigger: "Measure the decoction", role: "companion", gesture: "point", placement: "left"}},
  {at: 19.5, scene: "milk", kamala: {trigger: "Add hot milk", role: "companion", gesture: "present", placement: "left"}},

  {at: 22, scene: "kitchen", kamala: {
    trigger: "Another guest", role: "reaction", expression: "surprised",
    accent: {kind: "exclamation", x: 1335, y: 302, size: 195},
  }},
  {at: 24, scene: "kitchen", kamala: {
    trigger: "Enough for two?", role: "reaction", expression: "curious",
    accent: {kind: "question", x: 1350, y: 305, size: 186},
  }},
  {at: 26, scene: "kitchen", kamala: {
    trigger: "Yes, we can share", role: "reaction", expression: "happy",
    accent: {kind: "confetti", x: 960, y: 540, size: 1000, delay: .24},
  }},
  {at: 28, scene: "kitchen", kamala: {
    trigger: "Make them feel at home", role: "presenter", expression: "smile",
    accent: {kind: "heart", x: 1340, y: 342, size: 174},
  }},

  {at: 30.5, scene: "double", emphasis: "arrow", kamala: {
    trigger: "Double the servings", role: "companion", gesture: "point", placement: "left",
  }},
  {at: 33, scene: "measure", emphasis: "highlight", kamala: {
    trigger: "Double both amounts", role: "companion", gesture: "explain",
  }},
  {at: 35.5, scene: "serve", kamala: {
    trigger: "Two coffees are ready", role: "companion", gesture: "present", placement: "left",
    accent: {kind: "sparkles", x: 736, y: 505, size: 212, color: "#ae5219"},
  }},

  {at: 38, scene: "guests", kamala: {
    trigger: "What if four people come?", role: "presenter", expression: "curious", placement: "left",
    accent: {kind: "question", x: 899, y: 285, size: 146},
  }},
  {at: 40.5, scene: "compare", kamala: {trigger: "Read the quantities first", role: "absent"}},
  {at: 42.5, scene: "compare", kamala: {
    trigger: "Explain the same ratio", role: "companion", gesture: "explain", placement: "left", transition: "settle",
  }},
  {at: 44.5, scene: "compare", emphasis: "highlight", kamala: {
    trigger: "Focus on the four-cup column", role: "companion", gesture: "point", placement: "left",
  }},
  {at: 47.5, scene: "finish", kamala: {
    trigger: "Coffee for everyone", role: "presenter", expression: "happy", placement: "left",
  }},
];

export const durationSeconds = 50;
