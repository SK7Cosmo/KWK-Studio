import {
  accessoryLabel, CANONICAL_SHOWCASE_SECONDS, CANONICAL_SHOWCASE_TITLE, CANONICAL_TITLE_SECONDS,
  canonicalCueExample, CINEMATIC_MASTER_SHOWCASE_SECONDS, displayName, performanceCues, scenarioId, showcaseCueEvents,
  scenarioLabel, showcaseChapters, stageAccessories,
} from "../src/mascot/mascot-master-showcase.ts";
import { blindBeats, BLIND_BEAT_SECONDS } from "../src/mascot/mascot-expression-review.ts";
import { emotionLabel, MASCOT_EMOTIONS } from "../src/mascot/mascot-acting.ts";
import { mascotCapabilities } from "../src/mascot/mascot-presets.ts";
import { gestureBeatSeconds, gestureMasterBeats, gestureReviewIds, gestureTimecode } from "../src/mascot/mascot-gesture-review.ts";
import { officialClips } from "../src/utils/production-branding.ts";
import { DEFAULT_FPS, secondsToFrames, videoFormats } from "../src/utils/video.ts";

const fps = DEFAULT_FPS;
const { width, height } = videoFormats.landscape;
if (process.argv.includes("--v2-gestures")) {
  const segment = secondsToFrames(gestureBeatSeconds, fps);
  const stamp = (frame) => gestureTimecode(frame, fps);
  const lines = [
    "# Mascot V2 Master Showcase timestamp index", "",
    `Studio ID \`${gestureReviewIds.master}\` · ${width} × ${height} · ${fps} fps · silent · ends at ${stamp(gestureMasterBeats.length * segment)}`,
    "",
    "Timecodes use minutes, seconds and frames. Each range excludes its end frame. Screen side refers to the unmirrored character.",
    "",
    "| Start | End | Gesture | Performance |",
    "| --- | --- | --- | --- |",
    ...gestureMasterBeats.map(({ title, note }, index) =>
      `| ${stamp(index * segment)} | ${stamp((index + 1) * segment)} | ${title} | ${note} |`),
    "",
  ];
  process.stdout.write(lines.join("\n"));
  process.exit(0);
}

const time = (seconds) => {
  const frame = secondsToFrames(seconds, fps);
  const minutes = Math.floor(frame / (fps * 60));
  const wholeSeconds = Math.floor(frame / fps) % 60;
  const fields = formatCanonical ? [Math.floor(minutes / 60), minutes % 60, wholeSeconds, frame % fps] : [minutes, wholeSeconds, frame % fps];
  return fields.map((part) => String(part).padStart(2, "0")).join(":");
};
const formatCanonical = process.argv.includes("--canonical");
const range = (begin, end) => `${time(begin)}–${time(end)}`;
const blindReview = process.argv.includes("--blind-review");
if (blindReview) {
  const key = ["# KWK-10H blind expression preview answer key", "",
    "Timecodes are minutes:seconds:frames. A new transition begins at each start time.", "",
    ...blindBeats.map(({ at, emotion }, index) =>
      `${index + 1}. ${range(at, at + BLIND_BEAT_SECONDS)} · ${emotionLabel(emotion)}`), ""];
  process.stdout.write(key.join("\n"));
  process.exit(0);
}

if (process.argv.includes("--canonical")) {
  const chapters = showcaseChapters(true, true);
  const original = new Set(showcaseChapters(false).flatMap(({ chapter }) => chapter.beats)
    .filter((beat) => beat.preset || beat.cue?.gesture === "peekaboo").map(scenarioId));
  const rows = chapters.flatMap(({ chapter, at }) => {
    const events = showcaseCueEvents(chapter, true).toSorted((a, b) => a.cue.at - b.cue.at);
    const gestures = events.filter(({ cue }) => cue.gesture !== undefined).map(({ id, cue }, index, track) => ({
      id, name: cue.gesture, start: cue.at,
      end: Math.min(cue.at + (cue.gestureDuration ?? 1.4), track[index + 1]?.cue.at ?? chapter.seconds),
    }));
    const assets = stageAccessories(chapter, true);
    return chapter.beats.map((beat, index) => {
      const finish = chapter.beats[index + 1]?.at ?? chapter.seconds;
      const id = scenarioId(beat);
      const body = gestures.filter((event) => event.name !== "none" && event.start < finish && event.end > beat.at);
      const accessories = assets.filter((asset) => asset.at < finish && asset.at + asset.duration > beat.at);
      const cueIds = [...new Set([
        ...events.filter(({ cue }) => cue.at >= beat.at && cue.at < finish).map(({ id }) => id),
        ...body.map(({ id }) => id), ...accessories.map(({ id }) => id),
      ])];
      return { id, beat, start: at + beat.at, end: at + finish, body, accessories, cueIds };
    });
  });
  const emphasis = (...items) => items.filter(Boolean).join(", ") || "—";
  const animatedGestures = new Set(rows.flatMap(({ body }) => body.map(({ name }) => name)));
  const lines = [
    `# ${CANONICAL_SHOWCASE_TITLE}`, "",
    `Studio ID \`${mascotCapabilities.cinematicShowcase.canonicalId}\` · ${width} × ${height} · ${fps} fps · ${time(CANONICAL_SHOWCASE_SECONDS)} · silent`,
    "",
    "[Local Full HD master](../renders/kwk10h-final/KWK-Mascot-V1.0-MasterShowcase-1080p.mp4) · [Verification record](../renders/kwk10h-final/verification.md) · [Production workflow](PRODUCTION_PLAYBOOK.md#canonical-mascot-selection-kwk-10h)",
    "",
    "Timecodes are hours:minutes:seconds:frames. Ranges exclude their final frame. The labels use the existing emotion names. Scenario IDs identify the original presets and Peekaboo. The remaining IDs identify supporting beats.",
    "",
    `- **${range(0, officialClips.intro.seconds)}** Official KWK opening`,
    `- **${range(officialClips.intro.seconds, officialClips.intro.seconds + CANONICAL_TITLE_SECONDS)}** V1.0 title`,
    "",
    "## Expression and animation coverage matrix", "",
    `**${new Set(rows.map(({ beat }) => beat.acting.emotion)).size}/${MASCOT_EMOTIONS.length} emotions** · **${original.size}/12 original scenarios** · **${new Set(rows.flatMap(({ accessories }) => accessories.map(({ kind }) => kind))).size}/${Object.keys(mascotCapabilities.accessories).length} accessory types** · **${animatedGestures.size}/${mascotCapabilities.gestures.length - 1} animated gestures plus rest**`,
    "",
    "| Window | Scenario ID | Original | Labeled emotion | Face intensity | Body animation | Props and effects | Cue IDs |",
    "| --- | --- | --- | --- | ---: | --- | --- | --- |",
  ];
  for (const row of rows) {
    const { beat, id } = row;
    lines.push(`| ${range(row.start, row.end)} | \`${id}\` | ${original.has(id) ? "Yes" : "—"} | ${emotionLabel(beat.acting.emotion)} | ${(beat.acting.intensity ?? 1).toFixed(2)} | ${row.body.length ? emphasis(...row.body.map(({ name }) => displayName(name))) : "Rest / idle"} | ${emphasis(...row.accessories.map(({ kind }) => accessoryLabel(kind)))} | ${row.cueIds.map((cue) => "\`" + cue + "\`").join(", ")} |`);
  }

  lines.push("", "## Timed cue tracks", "",
    "The character chapters use procedural coffee steam, seeded blink, stage lighting and a contact shadow. The interaction and story-resolution chapters use the filter-coffee set. The movement chapter layers the tray in front of the mascot and confetti behind it.",
  );
  for (const { chapter, at, end } of chapters) {
    lines.push("", `### ${chapter.title} · ${range(at, end)}`, "");
    for (const beat of chapter.beats) {
      const start = at + beat.at + (beat.reactionAt ?? 0);
      const { onset, hold, release } = beat.acting;
      const times = [start, start + onset, start + onset + hold, start + onset + hold + release];
      lines.push(`- \`${scenarioId(beat)}\` · ${emotionLabel(beat.acting.emotion)} onset / hold / release / end at ${times.map(time).join(" / ")}.`);
    }
    const events = showcaseCueEvents(chapter, true).toSorted((a, b) => a.cue.at - b.cue.at);
    const gestures = events.filter(({ cue }) => cue.gesture !== undefined);
    for (const [i, { id, cue }] of gestures.entries()) {
      if (cue.gesture === "none") continue;
      const until = Math.min(cue.at + (cue.gestureDuration ?? 1.4), gestures[i + 1]?.cue.at ?? chapter.seconds);
      lines.push(`- ${range(at + cue.at, at + until)} · \`${id}\` · ${displayName(cue.gesture)}.`);
    }
    for (const { id, cue } of events) {
      const channels = emphasis(
        cue.gazeTarget === null ? "gaze releases" : cue.gazeTarget && "gaze tracks a scene target",
        cue.pointTarget && "point target", (cue.position || cue.scale) && "animated reframing with position and scale",
      );
      if (channels === "—") continue;
      const start = at + cue.at;
      lines.push(`- ${cue.transition ? range(start, start + cue.transition) : time(start)} · \`${id}\` · ${channels}.`);
    }
    for (const asset of stageAccessories(chapter, true)) {
      const description = asset.kind === "book" ? ", standalone scene illustration"
        : asset.anchor.space === "hand" ? `, ${asset.anchor.side} hand grip in reference space`
          : asset.layer === "behind" ? ", behind the mascot" : ", scene-space effect";
      lines.push(`- ${range(at + asset.at, at + asset.at + asset.duration)} · \`${asset.id}\` · ${accessoryLabel(asset.kind)}${description}.`);
    }
    if (chapter.appearance?.enter) lines.push(`- ${range(at, at + chapter.appearance.enter.duration)} · Offset/scale entrance.`);
    if (chapter.appearance?.exit) {
      lines.push(`- ${time(at + chapter.beats.at(-1).at)} · Davara settles.`,
        `- ${range(end - chapter.appearance.exit.duration, end)} · Offset, scale and fade exit.`);
    }
  }
  lines.push("", `**${range(CANONICAL_SHOWCASE_SECONDS - officialClips.outro.seconds, CANONICAL_SHOWCASE_SECONDS)}** Official KWK closing`,
    "", "## Narration-aligned production cue example", "",
    "Replace these synthetic scene boundaries with the listening-approved boundaries for the episode. Cue offsets and gesture offsets are local to the scene and cue respectively. Facial intensity drives the expression envelope and top-level intensity drives the body performance.",
    "", "\`\`\`json", JSON.stringify(canonicalCueExample, null, 2), "\`\`\`", "",
    "Save the JSON and validate it with \`npm run mascot:qa -- path/to/scene-plan.json landscape 30\`. Mount the plan using \`MascotCueLayer\` in the narration-aligned scene sequence.", "");
  process.stdout.write(lines.join("\n"));
  process.exit(0);
}

const redesigned = process.argv.includes("--redesign");
const showcaseId = redesigned ? mascotCapabilities.cinematicShowcase.redesignId : mascotCapabilities.cinematicShowcase.id;
const lines = [
  redesigned ? "# KWK-10H cinematic capability index" : "# KWK-10G-D2 cinematic capability index",
  "",
  `${showcaseId} · ${width} × ${height} · ${fps} FPS · ${time(CINEMATIC_MASTER_SHOWCASE_SECONDS)} · silent`,
  "",
  "Timecodes are minutes:seconds:frames. Ranges exclude their final frame. Authored face milestones are rounded to the nearest frame.",
  "",
  `**${range(0, officialClips.intro.seconds)}** Official KWK opening · \`${officialClips.intro.file}\``,
];

for (const { chapter, at, end } of showcaseChapters(true)) {
  const set = chapter.set === "filter" ? " Shared FilterCoffeeSet in the background."
    : chapter.set === "tray" ? " Tray in front of the feet and confetti behind the mascot." : "";
  const mirror = chapter.placement.orientation === "mirrored" ? " Mirrored placement." : "";
  lines.push("", `## ${chapter.title} · ${range(at, end)}`, "",
    `Stage palette ${chapter.palette} with procedural steam, seeded blink and cinematic contact shadow.${set}${mirror}`, "",
    "| Beat window | Scenario | Labeled emotion | Face onset / hold / release / end | Performance note |",
    "| --- | --- | --- | --- | --- |");
  chapter.beats.forEach((beat, index) => {
    const start = at + beat.at;
    const finish = at + (chapter.beats[index + 1]?.at ?? chapter.seconds);
    const { emotion, onset, hold, release } = beat.acting;
    const reaction = start + (beat.reactionAt ?? 0);
    const milestones = emotion === "neutral" ? "Rest pose"
      : [reaction, reaction + onset, reaction + onset + hold, reaction + onset + hold + release].map(time).join(" / ");
    lines.push(`| ${range(start, finish)} | ${scenarioLabel(beat)} | ${emotionLabel(emotion)} | ${milestones} | ${beat.detail ?? "—"} |`);
  });

  const cues = performanceCues(chapter, true).sort((a, b) => a.at - b.at);
  const gestures = cues.filter((cue) => cue.gesture !== undefined);
  lines.push("");
  for (const [index, cue] of gestures.entries()) {
    if (cue.gesture === "none") continue;
    const stop = Math.min(cue.at + (cue.gestureDuration ?? 1.4), gestures[index + 1]?.at ?? chapter.seconds);
    lines.push(`- ${range(at + cue.at, at + stop)} · ${displayName(cue.gesture)}${cue.gesture === "point" ? " with the opposite hand while the magnifier grip holds" : ""}.`);
  }
  for (const cue of cues) {
    const channels = [
      cue.gazeTarget === null ? "gaze release" : cue.gazeTarget && "gaze tracks scene target",
      cue.pointTarget && "point target", (cue.position || cue.scale) && "position and scale move",
    ].filter(Boolean);
    if (channels.length) {
      const start = at + cue.at;
      const timing = cue.transition ? range(start, start + cue.transition) : time(start);
      lines.push(`- ${timing} · ${channels.join(", ")}.`);
    }
  }
  for (const asset of stageAccessories(chapter, true)) {
    const note = asset.kind === "book" ? " · standalone scene illustration"
      : asset.kind === "magnifier" ? " · corrected lens and fixed hand grip"
        : asset.layer === "behind" ? " · behind the mascot" : "";
    lines.push(`- ${range(at + asset.at, at + asset.at + asset.duration)} · ${accessoryLabel(asset.kind)}${note}.`);
  }
  if (chapter.appearance?.enter) lines.push(`- ${range(at, at + chapter.appearance.enter.duration)} · mascot entrance.`);
  if (chapter.appearance?.exit) {
    const settleStart = chapter.beats.at(-1).at;
    lines.push(`- ${time(at + settleStart)} · davara settles.`,
      `- ${range(end - chapter.appearance.exit.duration, end)} · offset, scale and fade exit.`);
  }
}

lines.push("", `**${range(CINEMATIC_MASTER_SHOWCASE_SECONDS - officialClips.outro.seconds, CINEMATIC_MASTER_SHOWCASE_SECONDS)}** Official KWK closing · \`${officialClips.outro.file}\``, "");
process.stdout.write(lines.join("\n"));
