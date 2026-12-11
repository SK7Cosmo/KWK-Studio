import subscenes from "./audio-sync/cue-subscenes.json" with { type: "json" };
import mascotSheet from "./audio-sync/mascot-cues.json" with { type: "json" };
import type { MascotPerformanceCue, MascotScenePlan } from "../../mascot/mascot-production.ts";
import { arrivalEndX, arrivalStartX, arrivalWalkSeconds } from "./opening-shots.ts";

export const stagingSubscenes = subscenes.subScenes;

export const episode003StagingId = "KWK-EP03-CinematicStaging";

export function stagingCue(id: string) {
  const cue = subscenes.subScenes.find(({ cueId }) => cueId === id);
  if (!cue) throw new Error(`Missing Episode 003 cue ${id}`);
  return cue;
}

export const openingCues = ["S01-01", "S01-02", "S01-03", "S01-04"].map(stagingCue);
export const topicCues = ["S04-02", "S04-03", "S04-04", "S04-05", "S04-06", "S04-07"].map(stagingCue);
export const topicGrid = [[273, 307], [628, 307], [983, 307], [273, 677], [628, 677], [983, 677]] as const;
export const topicField = { id: "topic-art", x: .055, y: .094, width: .55, height: .755 };
export const namingField = { id: "naming-copy", x: .08, y: .29, width: .46, height: .27 };

const plans = mascotSheet.plans as MascotScenePlan[];
const matchCut = { duration: 0 };
const topicPosition = { x: .79, y: .805 };
const topicScale = .59;
const notebookPosition = { x: .704, y: .805 };
const topicLead = stagingCue("S04-01");
const experience = stagingCue("S04-07");
const closingWelcome = stagingCue("S06-01");
const together = stagingCue("S06-02");
const togetherAt = (together.startFrame - closingWelcome.startFrame) / subscenes.fps;
const topicGaze = (index: number) => ({ x: topicGrid[index][0] / 1920, y: topicGrid[index][1] / 1080 });
export const topicGatherFrame = Math.round(79.18 * subscenes.fps);
export const closingThanksFrame = Math.round(117.04 * subscenes.fps);

function support(id: string, start: number, end: number,
  gaze: MascotPerformanceCue["gaze"], emotion: "warm" | "curious" | "amusement",
  nod = false): MascotPerformanceCue {
  return {
    id, at: (start - topicLead.startFrame) / subscenes.fps, duration: (end - start) / subscenes.fps,
    position: topicPosition, scale: topicScale, mode: "supporting", continuation: true,
    preset: "observation", gesture: nod ? "nod" : "none", accessory: null,
    ...(nod && { gestureAt: .16, gestureDuration: .84 }),
    gaze, acting: { emotion, intensity: .72, onset: .24, release: 0, audience: gaze === undefined },
  };
}

const supportingCues: MascotPerformanceCue[] = [
  {
    ...support("journey-invitation", topicLead.startFrame, topicLead.startFrame + 88, undefined, "warm"),
    mode: "rich", position: notebookPosition, scale: .78,
    move: { position: topicPosition, scale: topicScale, duration: 2.7 },
  },
  support("journey-look", topicLead.startFrame + 88, topicLead.startFrame + 161, { x: .34, y: .63 }, "curious"),
  support("journey-ready", topicLead.startFrame + 161, topicLead.endFrameExclusive, topicGaze(0), "warm"),
  support("stories-look", topicCues[0].startFrame, topicCues[0].endFrameExclusive, topicGaze(0), "curious", true),
  support("facts-look", topicCues[1].startFrame, topicCues[1].endFrameExclusive, topicGaze(1), "curious"),
  support("spirituality-look", topicCues[2].startFrame, topicCues[2].endFrameExclusive, topicGaze(2), "warm"),
  support("science-look", topicCues[3].startFrame, topicCues[3].endFrameExclusive, topicGaze(3), "curious"),
  support("life-look", topicCues[4].startFrame, topicCues[4].endFrameExclusive, topicGaze(4), "warm"),
  support("experience-look", experience.startFrame, topicGatherFrame, topicGaze(5), "amusement"),
  support("shared-enjoyment", topicGatherFrame, experience.endFrameExclusive, undefined, "warm", true),
];

function continueBeat(cue: MascotPerformanceCue, id: string, split: number,
  changes: Partial<MascotPerformanceCue>): MascotPerformanceCue[] {
  return [{ ...cue, duration: split, exit: undefined }, {
    ...cue, id, at: cue.at + split, duration: cue.duration! - split, move: undefined,
    gesture: "none", gestureAt: undefined, gestureDuration: undefined, pointAt: undefined,
    accessory: null, effect: undefined, gaze: undefined, ...changes,
  }];
}

export const stagingMascotPlans: MascotScenePlan[] = plans.map((plan): MascotScenePlan => {
  if (plan.scene.id === "S02") {
    const [arrival, greeting, reaction] = plan.cues;
    const position = { x: arrivalEndX, y: .805 };
    const greetingDuration = reaction.at - arrivalWalkSeconds;
    return { ...plan, cues: [
      { ...arrival, id: "physical-arrival", mode: "rich", duration: arrivalWalkSeconds,
        position: { ...position, x: arrivalStartX }, enter: matchCut,
        move: { position, scale: .87, duration: arrivalWalkSeconds, steps: 2 },
        gaze: { x: .51, y: .47 }, acting: { emotion: "warm", intensity: .72 } },
      { ...greeting, mode: "rich", at: arrivalWalkSeconds, duration: greetingDuration, position,
        gestureDuration: 3.3, acting: { emotion: "warm", audience: true } },
      { ...reaction, id: "greeting-reaction", mode: "rich", position, move: undefined,
        acting: { emotion: "warm", audience: true, intensity: .82 } },
    ] };
  }
  if (plan.scene.id === "S04") return { ...plan, cues: supportingCues };
  if (plan.scene.id === "S05") return {
    ...plan, protectedAreas: [plan.protectedAreas![0], namingField],
    cues: plan.cues.map((cue): MascotPerformanceCue => ({
      ...cue, mode: "rich", position: { x: .72, y: .805 }, scale: .62,
      ...(cue.id === "naming-setup" && { position: topicPosition, scale: topicScale,
        move: { ...cue.move!, scale: .62 }, acting: { emotion: "warm", intensity: .85, audience: true, release: 0 } }),
      ...(cue.id === "naming-curiosity" && {
        effect: undefined, gesture: "ponder", gestureAt: .12, gestureDuration: 1.89, intensity: .8,
        gaze: { x: .54, y: .39 }, acting: { emotion: "thinking", intensity: .95, release: 0 },
      }),
      ...(cue.id === "comment-invitation" && {
        gesture: "point", pointAt: { x: .48, y: .46 }, gestureAt: 1.65, gestureDuration: 1.54,
        acting: { emotion: "warm", intensity: .95, release: 0 },
      }),
      ...(cue.id === "name-selection" && { gesture: "nod", gestureAt: .78, gestureDuration: 1.1,
        acting: { emotion: "warm", intensity: .93, audience: true, release: 0 } }),
    })).flatMap((cue) => {
      if (cue.id === "naming-setup") return continueBeat(cue, "notice-unnamed-card", 4.13, {
        position: { x: .72, y: .805 }, scale: .62, gaze: { x: .50, y: .75 },
        acting: { emotion: "curious", intensity: .88, release: 0 },
      });
      if (cue.id === "naming-curiosity") return continueBeat(cue, "your-choice", 2.04, {
        gesture: "celebrate", gestureAt: .14, gestureDuration: 1.48, intensity: .43,
        acting: { emotion: "warm", intensity: .99, audience: true, release: 0 },
      });
      if (cue.id === "comment-invitation") return continueBeat(cue, "ask-the-audience", 3.42, {
        acting: { emotion: "warm", intensity: 1.02, audience: true, release: 0 },
      });
      if (cue.id === "name-selection") return continueBeat(cue, "choose-together", 3.54, {
        acting: { emotion: "happy", intensity: .86, audience: true, release: 0 },
      });
      return [cue];
    }),
  };
  return { ...plan, cues: plan.cues.map(({ effect: _reviewEffect, ...cue }): MascotPerformanceCue => {
    const rich = { ...cue, mode: "rich" as const, acting: { ...cue.acting, release: 0 } };
    if (cue.id === "post-walk-settle") return { ...rich, gaze: { x: .43, y: .70 } };
    if (cue.id === "coffee-warm") return { ...rich, gesture: "nod", gestureAt: .30, gestureDuration: 1.22,
      acting: { emotion: "happy", intensity: .89, audience: true, release: 0 } };
    if (cue.id === "eager-curiosity") return { ...rich, gaze: { x: .355, y: .65 },
      gesture: "lean-in", gestureAt: .14, gestureDuration: 2.2, intensity: .84,
      acting: { emotion: "curious", intensity: .98, release: 0 } };
    if (cue.id === "story-surprise") return { ...rich, gaze: { x: .365, y: .46 },
      gesture: "none", gestureAt: undefined, gestureDuration: undefined,
      acting: { emotion: "curious", intensity: .86, release: 0 } };
    if (cue.id === "question-thinking") return { ...rich, gaze: { x: .42, y: .39 },
      acting: { emotion: "thinking", intensity: 1.05, release: 0 }, gestureAt: 1.19, gestureDuration: 2.7 };
    if (cue.id === "laugh-amusement") return { ...rich, duration: 1.9 };
    if (cue.id === "return-to-corner") return {
      ...rich, at: 25.26, duration: 1.86, gaze: { x: .36, y: .66 },
      move: { position: notebookPosition, scale: .78, duration: 1.7, steps: 3 },
    };
    if (cue.id === "answer-happiness") return { ...rich, gesture: "none", gestureAt: undefined,
      gestureDuration: undefined, acting: { emotion: "thinking", intensity: .84, release: 0 } };
    if (plan.scene.id === "S06") {
      return {
        ...rich, position: { x: .69, y: .805 }, scale: .62,
        ...(cue.id === "welcome-back" && {
          position: { x: .72, y: .805 }, duration: togetherAt,
          move: { position: { x: .69, y: .805 }, scale: .62, duration: 1.8, steps: 2 },
          gaze: { x: .49, y: .41 }, acting: { emotion: "warm", intensity: .9, release: 0 },
        }),
        ...(cue.id === "closing-thought" && { gaze: { x: .526, y: .39 }, gesture: "ponder",
          gestureDuration: 1.53, acting: { emotion: "thinking" as const, intensity: 1.09, release: 0 } }),
        ...(cue.id === "closing-laugh" && { gesture: "chuckle", gestureAt: .04, gestureDuration: 1.32,
          intensity: .96, acting: { emotion: "amusement" as const, intensity: 1.16, audience: true, release: 0 } }),
        ...(cue.id === "closing-wave" && {
          gestureAt: .24, gestureDuration: 1.48, acting: { emotion: "warm", intensity: .93, audience: true, release: 0 },
        }),
      };
    }
    return rich;
  }).flatMap((cue): MascotPerformanceCue[] => {
    if (cue.id === "eager-curiosity") return continueBeat(cue, "share-the-interest", 3.1, {
      gesture: "celebrate", gestureAt: .18, gestureDuration: 1.48, intensity: .54,
      acting: { emotion: "curious", intensity: .85, audience: true, release: 0 },
    });
    if (cue.id === "answer-happiness") return continueBeat(cue, "answer-discovery", 1.08, {
      preset: "observation", accessory: "bulb", gesture: "recoil", gestureAt: .23, gestureDuration: 1.16,
      gaze: { x: .765, y: .40 }, acting: { emotion: "happy", onset: .42, intensity: 1.09, release: 0 },
    }).flatMap((beat) => beat.id === "answer-discovery" ? continueBeat(beat, "share-the-answer", 1.8, {
      acting: { emotion: "happy", intensity: .99, audience: true, release: 0 },
    }) : [beat]);
    if (cue.id === "story-surprise") return continueBeat(cue, "surprised-recoil", 2.52, {
      gesture: "recoil", gestureAt: .08, gestureDuration: .94, intensity: .92, gaze: { x: .765, y: .40 },
      acting: { emotion: "surprised", onset: .15, hold: .62, release: .64, intensity: 1.13 },
    }).flatMap((beat) => beat.id === "surprised-recoil" ? continueBeat(beat, "recover-to-audience", 1.46, {
      acting: { emotion: "warm", intensity: .79, audience: true, release: 0 },
    }) : [beat]);
    if (cue.id === "closing-wave") return continueBeat(cue, "closing-vanakkam",
      (closingThanksFrame - stagingCue("S06-05").startFrame) / subscenes.fps, {
        gesture: "vanakkam", gestureDuration: 1.40, exit: matchCut,
        acting: { emotion: "warm", intensity: .95, audience: true, release: 0 },
      });
    if (cue.id !== "welcome-back") return [cue];
    const greetAudienceAt = 4.50;
    return [{ ...cue, duration: greetAudienceAt }, {
      ...cue, id: "welcome-audience", at: greetAudienceAt, duration: togetherAt - greetAudienceAt,
      position: { x: .69, y: .805 }, scale: .62, move: undefined,
      gaze: undefined, gesture: "nod", gestureAt: .13, gestureDuration: 1.14,
      acting: { emotion: "warm", intensity: .93, audience: true, release: 0 },
    }, {
      id: "together-from-here", at: togetherAt, duration: (together.endFrameExclusive - together.startFrame) / subscenes.fps,
      position: { x: .69, y: .805 }, scale: .62, continuation: true, mode: "rich",
      preset: "greeting", gesture: "celebrate", gestureAt: .28, gestureDuration: 1.48, intensity: .52, accessory: null,
      acting: { emotion: "warm", intensity: .91, audience: true, release: 0 },
    }];
  }) };
}).flatMap((plan): MascotScenePlan[] => {
  if (plan.scene.id !== "S04") return [plan];
  const firstTopicTime = topicCues[0].startFrame / subscenes.fps;
  const preludeDuration = (topicCues[0].startFrame - topicLead.startFrame) / subscenes.fps;
  const [invitation, look, ready, ...discoveries] = plan.cues;
  const captionArea = plan.protectedAreas![0];
  return [{
    ...plan, scene: { ...plan.scene, id: "S04-prelude", endSeconds: firstTopicTime },
    protectedAreas: [captionArea], cues: [invitation, look, ready],
  }, {
    ...plan, scene: { ...plan.scene, startSeconds: firstTopicTime },
    protectedAreas: [captionArea, topicField],
    cues: discoveries.map((cue) => ({ ...cue, at: cue.at - preludeDuration })),
  }];
});
