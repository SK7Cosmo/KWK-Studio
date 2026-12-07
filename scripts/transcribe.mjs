import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import {
  GROQ_TRANSCRIPTION_ENDPOINT,
  GROQ_WHISPER_MODEL,
  createTranscriptionProvenance,
  normalizeGroqTranscription,
  normalizeWhisperCppTranscription,
} from "../src/utils/transcription.ts";

const usage = `Transcribe an episode narration without modifying it.

Usage:
  npm run transcribe -- --audio <file> --out <dir> [--backend groq] [--execute]
  npm run transcribe -- --audio <file> --out <dir> --backend whisper-cpp --whisper-cli <exe> --whisper-model <bin> [--execute]
  npm run transcribe -- --validate <raw.json> [--raw-format groq|whisper-cpp] [--out <dir>]

Options:
  --audio <file>          Original narration audio (read-only).
  --out <dir>             Output directory for raw, normalized and provenance JSON.
  --backend <name>        "groq" (default) or "whisper-cpp" (explicit offline fallback).
  --language <code>       Requested language, default "ta".
  --fps <number>          Composition FPS for frame conversion, default 30.
  --duration-ms <number>  Decoded duration override; otherwise ffprobe is tried.
  --ffprobe <exe>         Existing ffprobe executable; defaults to FFPROBE_PATH or PATH.
  --gap-threshold-ms <n>  Gap warning threshold, default 2000.
  --execute               Actually run the backend. Without it, prints a plan only.
  --whisper-cli <exe>     Existing whisper.cpp executable (never downloaded).
  --whisper-model <bin>   Existing model weights (never downloaded).
  --whisper-arg <arg>     Extra whisper.cpp argument; repeat as needed.
  --validate <raw.json>   Normalize an existing raw response without network access.
  --raw-format <name>     Format for --validate, default follows --backend.
  --help                  Show this message.

Groq credentials come from the GROQ_API_KEY environment variable and are never
written to disk. Running with --execute is the developer's approval for a paid
API call. There is no automatic fallback: a failed Groq run exits with an error.
`;

const { values } = parseArgs({
  options: {
    audio: { type: "string" },
    out: { type: "string" },
    backend: { type: "string", default: "groq" },
    language: { type: "string", default: "ta" },
    fps: { type: "string", default: "30" },
    "duration-ms": { type: "string" },
    ffprobe: { type: "string" },
    "gap-threshold-ms": { type: "string" },
    execute: { type: "boolean", default: false },
    "whisper-cli": { type: "string" },
    "whisper-model": { type: "string" },
    "whisper-arg": { type: "string", multiple: true },
    validate: { type: "string" },
    "raw-format": { type: "string" },
    help: { type: "boolean", default: false },
  },
});

if (values.help) {
  console.log(usage);
  process.exit(0);
}

const backend = values.backend;
if (backend !== "groq" && backend !== "whisper-cpp") {
  throw new Error(`Unsupported backend "${backend}". Use "groq" or "whisper-cpp".`);
}
const fps = Number(values.fps);
if (!Number.isFinite(fps) || fps <= 0) throw new Error(`--fps must be a positive number; received ${values.fps}.`);
const gapThresholdMs = values["gap-threshold-ms"] === undefined ? undefined : Number(values["gap-threshold-ms"]);
const durationOverride = values["duration-ms"] === undefined ? undefined : Number(values["duration-ms"]);
if (durationOverride !== undefined && (!Number.isFinite(durationOverride) || durationOverride <= 0)) {
  throw new Error(`--duration-ms must be a positive number; received ${values["duration-ms"]}.`);
}
const normalizeOptions = {
  fps,
  durationMs: durationOverride,
  language: values.language,
  gapThresholdMs,
};

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const repoPath = (path) => relative(process.cwd(), resolve(path)).split(sep).join("/");
const writeJson = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  const bytes = Buffer.from(`${JSON.stringify(value, null, 2)}\n`, "utf8");
  writeFileSync(path, bytes);
  return { path, bytes: bytes.length, sha256: sha256(bytes) };
};
const readJson = (path) => {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`Could not read JSON from ${path}: ${error.message}`);
  }
};

function ffprobeDurationMs(audioPath, ffprobe) {
  const result = spawnSync(ffprobe, [
    "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", audioPath,
  ], { encoding: "utf8" });
  if (result.status !== 0) return undefined;
  const seconds = Number(result.stdout.trim());
  return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 1000) : undefined;
}

function mimeType(path) {
  switch (extname(path).toLowerCase()) {
    case ".mp3": return "audio/mpeg";
    case ".wav": return "audio/wav";
    case ".m4a": return "audio/mp4";
    case ".flac": return "audio/flac";
    case ".ogg": return "audio/ogg";
    default: return "application/octet-stream";
  }
}

function printSummary(label, transcription, outputs = []) {
  const { validation } = transcription;
  console.log(`${label}: ${transcription.segments.length} segments, ${transcription.durationMs} ms ` +
    `(duration source: ${transcription.durationSource}), ` +
    `${(validation.coverageRatio * 100).toFixed(1)}% speech coverage.`);
  console.log(`  errors: ${validation.errors.length}, warnings: ${validation.warnings.length}, ` +
    `gaps: ${validation.gaps.length} (${validation.gaps.filter((gap) => gap.exceedsThreshold).length} over threshold)`);
  for (const error of validation.errors.slice(0, 8)) console.log(`  error: ${error}`);
  if (validation.errors.length > 8) console.log(`  ... ${validation.errors.length - 8} more errors`);
  for (const warning of validation.warnings.slice(0, 8)) console.log(`  warning: ${warning}`);
  if (validation.warnings.length > 8) console.log(`  ... ${validation.warnings.length - 8} more warnings`);
  for (const output of outputs) console.log(`  wrote: ${output.path} (${output.bytes} bytes, sha256 ${output.sha256})`);
  if (validation.errors.length > 0) process.exitCode = 1;
}

// Offline mode: normalize an existing provider response without any network call.
if (values.validate) {
  const rawBytes = readFileSync(values.validate);
  const raw = JSON.parse(rawBytes.toString("utf8"));
  const rawFormat = values["raw-format"] ?? backend;
  const transcription = rawFormat === "whisper-cpp"
    ? normalizeWhisperCppTranscription(raw, normalizeOptions)
    : normalizeGroqTranscription(raw, normalizeOptions);
  const outputs = values.out
    ? [writeJson(resolve(values.out, "transcript.normalized.json"), transcription)]
    : [];
  printSummary(`${repoPath(values.validate)} (${rawFormat})`, transcription, outputs);
  process.exit(process.exitCode ?? 0);
}

if (!values.audio) throw new Error("--audio is required. See --help.");
if (!values.out) throw new Error("--out is required. See --help.");
const audioPath = resolve(values.audio);
if (!existsSync(audioPath)) throw new Error(`Narration audio not found: ${values.audio}`);
const outDir = resolve(values.out);
const audioBytes = readFileSync(audioPath);
const audioSha256 = sha256(audioBytes);
const ffprobeCommand = values.ffprobe ?? process.env.FFPROBE_PATH ?? "ffprobe";
let durationSource = durationOverride === undefined ? undefined : "cli-override";
let durationMs = durationOverride;
if (durationMs === undefined) {
  durationMs = ffprobeDurationMs(audioPath, ffprobeCommand);
  if (durationMs !== undefined) durationSource = "ffprobe";
}
console.log(`Narration: ${repoPath(audioPath)}`);
console.log(`  ${audioBytes.length} bytes, sha256 ${audioSha256}`);
if (durationMs !== undefined) {
  console.log(`  duration: ${durationMs} ms ` +
    `(${durationSource === "ffprobe" ? `independently measured by ${basename(ffprobeCommand)}` : "from --duration-ms"})`);
} else {
  console.log("  duration: not independently measured (ffprobe unavailable); provider duration will be labelled.");
}

if (backend === "whisper-cpp") {
  if (!values["whisper-cli"] || !values["whisper-model"]) {
    throw new Error("whisper.cpp needs --whisper-cli and --whisper-model. Nothing is downloaded automatically.");
  }
  if (!existsSync(values["whisper-cli"])) throw new Error(`whisper.cpp executable not found: ${values["whisper-cli"]}`);
  if (!existsSync(values["whisper-model"])) throw new Error(`whisper.cpp model not found: ${values["whisper-model"]}`);
}

if (!values.execute) {
  console.log(`Plan: backend ${backend}${backend === "groq" ? ` (${GROQ_WHISPER_MODEL} at ${GROQ_TRANSCRIPTION_ENDPOINT})` : ""}.`);
  if (backend === "groq") {
    console.log("No network request was made. Re-run with --execute to approve the paid Groq call.");
  } else {
    console.log(`No transcription was run. Re-run with --execute to invoke ${values["whisper-cli"]}.`);
  }
  console.log(`Outputs would be written to ${repoPath(outDir)}.`);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
let rawPath;
let transcription;
let requestId;
let command;
let model = GROQ_WHISPER_MODEL;
let endpoint = GROQ_TRANSCRIPTION_ENDPOINT;
let provider = "groq";

if (backend === "groq") {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set. Keep the credential in the environment, never in Git.");
  console.log(`Calling Groq ${GROQ_WHISPER_MODEL} (paid request, approved by --execute)...`);
  const form = new FormData();
  form.append("file", new Blob([audioBytes], { type: mimeType(audioPath) }), basename(audioPath));
  form.append("model", GROQ_WHISPER_MODEL);
  form.append("language", values.language);
  form.append("response_format", "verbose_json");
  form.append("timestamp_granularities[]", "segment");
  form.append("temperature", "0");
  const response = await fetch(GROQ_TRANSCRIPTION_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
    signal: AbortSignal.timeout(15 * 60 * 1000),
  });
  const rawText = await response.text();
  if (!response.ok) {
    const errorPath = resolve(outDir, "transcript.error.json");
    writeJson(errorPath, {
      status: response.status, statusText: response.statusText,
      endpoint: GROQ_TRANSCRIPTION_ENDPOINT, bodySha256: sha256(Buffer.from(rawText)), body: rawText,
    });
    throw new Error(`Groq request failed with ${response.status} ${response.statusText}. ` +
      `Raw error preserved at ${repoPath(errorPath)}. No fallback was attempted.`);
  }
  rawPath = resolve(outDir, "transcript.raw.json");
  mkdirSync(dirname(rawPath), { recursive: true });
  writeFileSync(rawPath, rawText);
  let raw;
  try {
    raw = JSON.parse(rawText);
  } catch {
    throw new Error(`Groq returned invalid JSON. Raw output preserved at ${repoPath(rawPath)}.`);
  }
  requestId = typeof raw.x_groq?.id === "string" ? raw.x_groq.id : undefined;
  transcription = normalizeGroqTranscription(raw, { ...normalizeOptions, durationMs });
} else {
  provider = "whisper.cpp";
  model = basename(values["whisper-model"]);
  endpoint = undefined;
  rawPath = resolve(outDir, "transcript.raw.json");
  const prefix = rawPath.replace(/\.json$/i, "");
  command = [
    values["whisper-cli"], "-f", audioPath, "-m", values["whisper-model"],
    "-l", values.language, "-oj", "-of", prefix, ...(values["whisper-arg"] ?? []),
  ];
  console.log(`Running whisper.cpp: ${command.map((part) => (/\s/.test(part) ? `"${part}"` : part)).join(" ")}`);
  const run = spawnSync(command[0], command.slice(1), { stdio: "inherit" });
  if (run.error) throw new Error(`Could not run whisper.cpp: ${run.error.message}`);
  if (run.status !== 0) throw new Error(`whisper.cpp exited with status ${run.status}. No fallback was attempted.`);
  if (!existsSync(rawPath)) throw new Error(`whisper.cpp did not write ${rawPath}.`);
  transcription = normalizeWhisperCppTranscription(readJson(rawPath), normalizeOptions);
}

if (sha256(readFileSync(audioPath)) !== audioSha256) {
  throw new Error("The narration audio changed during transcription. Preserve the original and re-run.");
}
const normalizedPath = resolve(outDir, "transcript.normalized.json");
const normalizedOutput = writeJson(normalizedPath, transcription);
const rawBytes = readFileSync(rawPath);
const provenance = createTranscriptionProvenance({
  backend,
  provider,
  model,
  endpoint,
  languageRequested: transcription.languageRequested,
  languageDetected: transcription.languageDetected,
  generatedAt: new Date().toISOString(),
  requestId,
  audio: {
    path: repoPath(audioPath), sha256: audioSha256, bytes: audioBytes.length,
    durationMs: transcription.durationMs, durationSource: durationSource ?? transcription.durationSource,
  },
  output: {
    durationMs: transcription.durationMs,
    segments: transcription.segments.length,
    raw: { path: repoPath(rawPath), sha256: sha256(rawBytes), bytes: rawBytes.length },
    normalized: {
      path: repoPath(normalizedPath), sha256: normalizedOutput.sha256, bytes: normalizedOutput.bytes,
    },
  },
  validation: {
    errors: transcription.validation.errors.length,
    warnings: transcription.validation.warnings.length,
    gaps: transcription.validation.gaps.length,
  },
  command,
});
const provenanceOutput = writeJson(resolve(outDir, "transcription.provenance.json"), provenance);
printSummary(`${backend} transcription`, transcription, [normalizedOutput, provenanceOutput]);
