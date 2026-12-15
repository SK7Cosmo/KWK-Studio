import { readFileSync } from "node:fs";
import { mascotChoreographyCapabilities } from "../src/mascot/mascot-capabilities.ts";
import { reviewChoreography } from "../src/mascot/mascot-choreography.ts";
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
      ...(props.modularGesture && { modularGesture: props.modularGesture }),
      accessories: props.accessories.map(({ kind, anchor }) => ({ kind, anchor })),
    })),
  };
}

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

function formatChoreographyReport(report) {
  const lines = ["# Mascot choreography utilization", ""];
  for (const { id, decisions } of report.scenes ?? []) {
    const tally = decisions.map(({ decision }) => decision ?? "unreviewed");
    lines.push(`## ${id}`, "", `${tally.filter((value) => value === "perform").length} performances · ${tally.filter((value) => value === "rest").length} rests · ${tally.filter((value) => value === "absent").length} absent beats`, "");
    for (const beat of report.beats.filter(({ sceneId }) => sceneId === id)) {
      const { cueId, phrase, startMs, endMs, direction, utilization } = beat;
      lines.push(`- **${cueId} · ${startMs / 1000}–${endMs / 1000}s** “${phrase}”`);
      if (!direction) continue;
      lines.push(`  - ${direction.decision}. ${direction.purpose}`);
      if (utilization) {
        const { expression, gesture, accessories, artifacts, move, startSeconds, endSeconds } = utilization;
        const timestamp = `${startSeconds.toFixed(2)}–${endSeconds.toFixed(2)}s`;
        const choices = [expression, gesture, ...accessories, ...artifacts, move && (move.steps ? `${move.steps} steps` : "reposition")].filter(Boolean);
        lines.push(`  - ${choices.join(", ")} · ${timestamp} · ${direction.status}${direction.evidence ? ` · ${direction.evidence}` : ""}`);
      }
      if (direction.notes) lines.push(`  - Review note. ${direction.notes}`);
      if (direction.proposedArtifact) lines.push(`  - Artifact proposal. ${direction.proposedArtifact}`);
    }
    lines.push("");
  }
  lines.push("## Review findings", "");
  const findings = [...report.issues, ...report.findings.map(({ cueId, message }) => `${cueId} · ${message}`),
    ...(report.repeatedCombinations ?? []).map(({ combination, cueIds }) => `Repeated ${combination} · ${cueIds.join(", ")}`)];
  lines.push(...(findings.length ? findings.map((finding) => `- ${finding}`) : ["No technical issues or automatic review prompts."]));
  return lines.join("\n");
}

try {
  let results;
  if (input === "--capabilities" && !format) {
    console.log(JSON.stringify(mascotChoreographyCapabilities, null, 2));
  } else if (input === "--choreography") {
    const [, planPath, scenesPath, subScenesPath, formatName, ...options] = process.argv.slice(2);
    const flags = options.filter((option) => option !== "--markdown");
    const fps = Number(flags[0] ?? DEFAULT_FPS);
    if (!planPath || !scenesPath || !subScenesPath || !Object.hasOwn(videoFormats, formatName)
      || flags.length > 1 || !Number.isFinite(fps) || fps <= 0) {
      throw new Error("Usage: npm run mascot:qa -- --choreography <plan.json> <scenes.json> <subscenes.json> <landscape|portrait> [fps] [--markdown]");
    }
    const narration = { scenes: readJson(scenesPath).scenes, subScenes: readJson(subScenesPath).subScenes };
    const { plans: _plans, ...report } = reviewChoreography(readJson(planPath), narration, { ...videoFormats[formatName], fps });
    console.log(options.includes("--markdown") ? formatChoreographyReport(report) : JSON.stringify(report, null, 2));
    if (report.issues.length) process.exitCode = 1;
  } else if (input === "--performance-review" && !format) {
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
      throw new Error("Usage: npm run mascot:qa -- <scene-plan.json> <landscape|portrait> [fps], --rehearsal, --performance-review, --capabilities, or --choreography.");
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
