import { readFileSync } from "node:fs";
import { mascotRehearsal } from "../src/mascot/mascot-rehearsal.ts";
import { validateMascotPlan, validateMascotTrack } from "../src/mascot/mascot-production.ts";
import { mascotCapabilities } from "../src/mascot/mascot-presets.ts";
import { auditMascotMotion, sampleMascotAudit } from "../src/mascot/mascot-motion-audit.ts";
import { performanceReviewCamera, performanceReviewPlans } from "../src/mascot/mascot-performance-review.ts";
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
  if (input === "--performance-review" && !format) {
    const reviewFormat = { ...videoFormats.landscape, fps: DEFAULT_FPS };
    const { issues, runs } = validateMascotTrack(performanceReviewPlans, reviewFormat, performanceReviewCamera);
    const auditedRuns = runs.map((run) => ({
      sourceFrom: run.from,
      durationInFrames: run.durationInFrames,
      cues: run.performances.map(({ id, from, durationInFrames }) => ({ id, from, durationInFrames })),
      findings: auditMascotMotion(sampleMascotAudit(run, reviewFormat, true), reviewFormat.fps),
    }));
    console.log(JSON.stringify({ format: reviewFormat, framingIssues: issues, auditedRuns }, null, 2));
    if (issues.length || !runs.length || auditedRuns.some(({ findings }) =>
      findings.some(({ kind }) => kind !== "intentional-hold"))) process.exitCode = 1;
  } else if (input === "--rehearsal" && !format) {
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
      throw new Error("Usage: npm run mascot:qa -- <scene-plan.json> <landscape|portrait> [fps], --rehearsal, or --performance-review.");
    }
    const fps = fpsText === undefined ? DEFAULT_FPS : Number(fpsText);
    const plan = JSON.parse(readFileSync(input, "utf8"));
    const plans = Array.isArray(plan.plans) ? plan.plans : [plan];
    const track = Array.isArray(plan.plans) ? validateMascotTrack(plans, { ...videoFormats[format], fps }) : undefined;
    results = [{
      format, fps, scenes: plans.map((scene) => summary(scene, format, fps)),
      ...(track && { track: { issues: track.issues, runs: track.runs.map(({ from, durationInFrames }) => ({ from, durationInFrames })) } }),
    }];
  }
  if (results) {
    console.log(JSON.stringify({ approval: mascotCapabilities.approval, technicalValidation: results }, null, 2));
    if (results.some(({ scenes, track }) => track?.issues.length || scenes.some(({ issues }) => issues.length))) process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
