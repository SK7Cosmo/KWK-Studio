import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  createTranscriptionProvenance,
  normalizeGroqTranscription,
  normalizeWhisperCppTranscription,
  timecodeToMilliseconds,
} from "../src/utils/transcription.ts";

const repo = fileURLToPath(new URL("../", import.meta.url));
const options = { fps: 30, durationMs: 12500, language: "ta" };

const groqMock = {
  task: "transcribe",
  language: "Tamil",
  duration: 12.5,
  text: " வணக்கம். இது ஒரு சோதனை.",
  segments: [
    { id: 0, start: 0, end: 3.5, text: " வணக்கம்." },
    { id: 1, start: 4, end: 7.25, text: " இது ஒரு" },
    { id: 2, start: 7.5, end: 12, text: " சோதனை." },
  ],
  x_groq: { id: "req_test" },
};

test("normalizes a mocked Groq response and preserves Tamil text verbatim", () => {
  const result = normalizeGroqTranscription(groqMock, options);
  assert.equal(result.backend, "groq");
  assert.equal(result.languageDetected, "ta");
  assert.equal(result.durationMs, 12500);
  assert.equal(result.durationSource, "options");
  assert.deepEqual(result.segments.map(({ startMs, endMs }) => [startMs, endMs]),
    [[0, 3500], [4000, 7250], [7500, 12000]]);
  assert.deepEqual(result.segments.map(({ startFrame, endFrameExclusive }) => [startFrame, endFrameExclusive]),
    [[0, 105], [120, 218], [225, 360]]);
  assert.equal(result.segments[0].text, " வணக்கம்.");
  assert.equal(result.text, groqMock.text);
  assert.deepEqual(result.validation.errors, []);
  assert.equal(result.validation.gaps.length, 2);
  assert.equal(result.validation.gaps[0].durationMs, 500);
  assert.equal(result.validation.leadingSilenceMs, 0);
  assert.equal(result.validation.trailingSilenceMs, 500);
});

test("keeps minor Tamil spelling variants untouched instead of correcting them", () => {
  const variant = " பிள்ளையார் சுலி";
  const result = normalizeGroqTranscription({
    language: "Tamil", duration: 3, segments: [{ start: 0, end: 3, text: variant }],
  }, { fps: 30, language: "ta" });
  assert.equal(result.segments[0].text, variant);
  assert.equal(result.text, variant);
});

test("reports malformed, reversed, unordered and out-of-range Groq segments", () => {
  assert.throws(() => normalizeGroqTranscription(null, options), /Malformed Groq response/);
  assert.throws(() => normalizeGroqTranscription({ language: "Tamil" }, options), /segments\[\] is missing/);

  const result = normalizeGroqTranscription({
    language: "English", duration: 5,
    segments: [
      { start: 2, end: 1, text: " reversed" },
      { start: "bad", end: 3, text: " malformed" },
      { start: 3, end: 4.5, text: " late" },
      { start: 1, end: 2, text: " early" },
      { start: 4, end: 9, text: " beyond" },
    ],
  }, { ...options, durationMs: undefined });
  assert.ok(result.validation.errors.some((error) => /end 1000 ms is before start 2000 ms/.test(error)));
  assert.ok(result.validation.errors.some((error) => /Segment 1: start is missing/.test(error)));
  assert.ok(result.validation.errors.some((error) => /not ordered by start time/.test(error)));
  assert.ok(result.validation.errors.some((error) => /beyond the 5000 ms narration duration/.test(error)));
  assert.ok(result.validation.warnings.some((warning) => /Detected language "en" differs from the requested "ta"/.test(warning)));
  assert.equal(result.durationSource, "provider");
  assert.ok(result.validation.warnings.some((warning) => /came from provider metadata and was not independently measured/.test(warning)));
  assert.deepEqual(result.segments.map(({ startMs }) => startMs), [1000, 3000, 4000]);
});

test("reports incomplete responses, gaps and low speech coverage", () => {
  const empty = normalizeGroqTranscription({ language: "Tamil", duration: 10, segments: [] }, options);
  assert.ok(empty.validation.errors.some((error) => /No usable transcription segments/.test(error)));

  const sparse = normalizeGroqTranscription({
    language: "Tamil", duration: 20,
    segments: [{ start: 0, end: 2, text: " ஒன்று" }, { start: 6, end: 8, text: " இரண்டு" }],
  }, { fps: 30, language: "ta", gapThresholdMs: 2000, coverageWarningRatio: 0.5 });
  assert.equal(sparse.validation.gaps[0].durationMs, 4000);
  assert.equal(sparse.validation.gaps[0].exceedsThreshold, true);
  assert.equal(sparse.validation.trailingSilenceMs, 12000);
  assert.equal(sparse.validation.coverageRatio, 0.2);
  assert.ok(sparse.validation.warnings.some((warning) => /Gap of 4000 ms/.test(warning)));
  assert.ok(sparse.validation.warnings.some((warning) => /below 50%/.test(warning)));
  assert.ok(sparse.validation.warnings.some((warning) => /before the decoded duration/.test(warning)));

  const noDuration = normalizeGroqTranscription({
    segments: [{ start: 0, end: 1, text: " ஒன்று" }],
  }, { fps: 30 });
  assert.equal(noDuration.durationSource, "segments");
  assert.equal(noDuration.durationMs, 1000);
  assert.ok(noDuration.validation.warnings.some((warning) => /derived from the last segment/.test(warning)));
});

test("normalizes whisper.cpp offsets and falls back to its timestamps", () => {
  const result = normalizeWhisperCppTranscription({
    result: { language: "ta" },
    transcription: [
      {
        offsets: { from: 0, to: 1500 },
        timestamps: { from: "00:00:00,000", to: "00:00:01,500" },
        text: " வணக்கம்",
      },
      {
        timestamps: { from: "00:00:02,000", to: "00:00:04,250" },
        text: " இரண்டு",
      },
    ],
  }, { fps: 30, durationMs: 5000, language: "ta" });
  assert.equal(result.backend, "whisper-cpp");
  assert.deepEqual(result.segments.map(({ startMs, endMs }) => [startMs, endMs]), [[0, 1500], [2000, 4250]]);
  assert.deepEqual(result.validation.errors, []);
  assert.throws(() => normalizeWhisperCppTranscription({ result: {} }, options), /transcription\[\] is missing/);
});

test("parses whisper.cpp timecodes strictly", () => {
  assert.equal(timecodeToMilliseconds("00:00:06,060"), 6060);
  assert.equal(timecodeToMilliseconds("01:02:03.456"), 3723456);
  assert.equal(timecodeToMilliseconds("02:03"), 123000);
  assert.throws(() => timecodeToMilliseconds("six seconds"), /Invalid timecode/);
});

test("builds provenance without credentials and with stable identity fields", () => {
  const provenance = createTranscriptionProvenance({
    backend: "groq", provider: "groq", model: "whisper-large-v3",
    endpoint: "https://api.groq.com/openai/v1/audio/transcriptions",
    languageRequested: "ta", languageDetected: "ta", generatedAt: "2026-12-07T00:00:00.000Z",
    requestId: "req_test",
    audio: { path: "public/episodes/x/narration.mp3", sha256: "a".repeat(64), bytes: 10, durationMs: 1000, durationSource: "ffprobe" },
    output: {
      durationMs: 1000, segments: 1,
      raw: { path: "out/transcript.raw.json", sha256: "b".repeat(64), bytes: 20 },
      normalized: { path: "out/transcript.normalized.json", sha256: "c".repeat(64), bytes: 30 },
    },
    validation: { errors: 0, warnings: 1, gaps: 0 },
  });
  assert.equal(provenance.schemaVersion, 1);
  assert.deepEqual(provenance.tool, { name: "kwk-transcribe", version: 1 });
  const serialized = JSON.stringify(provenance);
  assert.ok(!serialized.includes("GROQ_API_KEY"));
  assert.ok(!serialized.includes("Authorization"));
  assert.equal(provenance.requestId, "req_test");
});

test("the CLI validates a mocked raw response offline", () => {
  const temp = mkdtempSync(join(tmpdir(), "kwk-transcribe-"));
  try {
    const rawPath = join(temp, "raw.json");
    writeFileSync(rawPath, JSON.stringify(groqMock));
    const outDir = join(temp, "out");
    const run = spawnSync(process.execPath, [
      join(repo, "scripts", "transcribe.mjs"), "--validate", rawPath,
      "--raw-format", "groq", "--duration-ms", "12500", "--out", outDir,
    ], { encoding: "utf8", cwd: repo });
    assert.equal(run.status, 0, run.stderr);
    assert.ok(existsSync(join(outDir, "transcript.normalized.json")));
    const normalized = JSON.parse(readFileSync(join(outDir, "transcript.normalized.json"), "utf8"));
    assert.equal(normalized.segments.length, 3);
    assert.equal(normalized.durationSource, "options");
    assert.deepEqual(normalized.validation.errors, []);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
