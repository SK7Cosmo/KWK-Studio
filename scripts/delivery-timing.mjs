import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parseArgs } from "node:util";
import { buildDeliveryTimingReport, chaptersToMarkdown } from "../src/utils/delivery-timing.ts";

const usage = `Convert episode-body timestamps into final branded-video timestamps.

Usage:
  npm run delivery:timing -- --input <timing.json> [--out <report.json>] [--chapters <chapters.md>]

The input describes the delivery assembly and episode-body scenes:
  {
    "episodeId": "002-generations",
    "episodeTitle": "Generations",
    "fps": 30,
    "introFrames": 150,
    "contentFrames": 12230,
    "holdFrames": 6,
    "outroFrames": 150,
    "dissolveFrames": 15,
    "narration": { "startFrame": 0, "endFrameExclusive": 12216 },
    "scenes": [
      { "id": "S01", "title": "Introduction", "startFrame": 0, "endFrameExclusive": 1996 }
    ]
  }

All scene and narration frames are episode-body frames. The report keeps
body-relative and final-video-relative values in separate fields.
`;

const { values } = parseArgs({
  options: {
    input: { type: "string" },
    out: { type: "string" },
    chapters: { type: "string" },
    help: { type: "boolean", default: false },
  },
});

if (values.help || !values.input) {
  console.log(usage);
  process.exit(values.help ? 0 : 1);
}

const inputPath = resolve(values.input);
const input = JSON.parse(readFileSync(inputPath, "utf8"));
const report = buildDeliveryTimingReport(input);

if (values.out) {
  const outPath = resolve(values.out);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Wrote ${report.scenes.length} scene timings to ${values.out}`);
}
if (values.chapters) {
  const chaptersPath = resolve(values.chapters);
  mkdirSync(dirname(chaptersPath), { recursive: true });
  writeFileSync(chaptersPath, chaptersToMarkdown(report));
  console.log(`Wrote ${report.chapters.candidates.length} chapter candidates to ${values.chapters}`);
}
if (!values.out && !values.chapters) {
  console.log(JSON.stringify(report, null, 2));
}
if (!report.chapters.youtube.valid) {
  console.log(`Chapter candidates are not YouTube-ready: ${report.chapters.youtube.problems.join(" ")}`);
}
