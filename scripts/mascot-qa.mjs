import { readFileSync } from "node:fs";
import { mascotRehearsal } from "../src/mascot/mascot-rehearsal.ts";
import { validateMascotPlan } from "../src/mascot/mascot-production.ts";
import { mascotCapabilities } from "../src/mascot/mascot-presets.ts";
import { DEFAULT_FPS, videoFormats } from "../src/utils/video.ts";

const [input, format, fpsText, ...extra] = process.argv.slice(2);

function summary(plan, format, fps, sceneFrames) {
  const { issues, performances } = validateMascotPlan(plan, { ...videoFormats[format], fps }, sceneFrames);
  return {
    scene: plan?.scene?.id, issues,
    cues: performances.map(({ id, from, durationInFrames, interaction, props }) => ({
      id, from, durationInFrames, interaction, expression: props.expression,
      ...(props.acting && { acting: props.acting }),
      accessories: props.accessories.map(({ kind, anchor }) => ({ kind, anchor })),
    })),
  };
}

try {
  let results;
  if (input === "--rehearsal" && !format) {
    results = Object.keys(videoFormats).map((name) => {
      const { scenes, rejected, fallback } = mascotRehearsal(name);
      return {
        format: name, rejectedRequest: rejected, fallback,
        scenes: scenes.map(({ plan, durationInFrames }) => summary(plan, name, DEFAULT_FPS, durationInFrames)),
      };
    });
    if (results.some(({ rejectedRequest }) => !rejectedRequest.some((issue) => issue.includes("Held book is deferred")))) {
      throw new Error("The rehearsal must reject the deferred handheld book.");
    }
  } else {
    if (!input || !Object.hasOwn(videoFormats, format) || extra.length) {
      throw new Error("Usage: npm run mascot:qa -- <scene-plan.json> <landscape|portrait> [fps], or use --rehearsal.");
    }
    const fps = fpsText === undefined ? DEFAULT_FPS : Number(fpsText);
    results = [{ format, fps, scenes: [summary(JSON.parse(readFileSync(input, "utf8")), format, fps)] }];
  }
  console.log(JSON.stringify({ approval: mascotCapabilities.approval, technicalValidation: results }, null, 2));
  if (results.some(({ scenes }) => scenes.some(({ issues }) => issues.length))) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
