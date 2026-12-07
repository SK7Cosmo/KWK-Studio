export const GROQ_TRANSCRIPTION_ENDPOINT = "https://api.groq.com/openai/v1/audio/transcriptions";
export const GROQ_WHISPER_MODEL = "whisper-large-v3";

export type TranscriptionBackend = "groq" | "whisper-cpp";

export type NormalizeTranscriptionOptions = {
  fps: number;
  /** Decoded narration duration. Falls back to provider metadata or the last segment. */
  durationMs?: number;
  /** Language requested from the provider, for example "ta". */
  language?: string;
  gapThresholdMs?: number;
  coverageWarningRatio?: number;
  durationToleranceMs?: number;
};

export type NormalizedTranscriptionSegment = {
  id: number;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrameExclusive: number;
  text: string;
};

export type TranscriptionGap = {
  afterSegmentId: number;
  startMs: number;
  endMs: number;
  durationMs: number;
  exceedsThreshold: boolean;
};

export type TranscriptionValidation = {
  errors: string[];
  warnings: string[];
  gaps: TranscriptionGap[];
  leadingSilenceMs: number;
  trailingSilenceMs: number;
  speechDurationMs: number;
  coverageRatio: number;
};

export type NormalizedTranscription = {
  backend: TranscriptionBackend;
  languageRequested?: string;
  languageDetected?: string;
  durationMs: number;
  /** Where durationMs came from: an explicit option, provider metadata or the last segment. */
  durationSource: "options" | "provider" | "segments";
  text: string;
  segments: NormalizedTranscriptionSegment[];
  validation: TranscriptionValidation;
};

export type TranscriptionProvenance = {
  schemaVersion: 1;
  tool: { name: "kwk-transcribe"; version: 1 };
  backend: TranscriptionBackend;
  provider: "groq" | "whisper.cpp";
  model: string;
  endpoint?: string;
  languageRequested?: string;
  languageDetected?: string;
  generatedAt: string;
  requestId?: string;
  audio: {
    path: string;
    sha256: string;
    bytes: number;
    durationMs?: number;
    durationSource: "ffprobe" | "cli-override" | "provider" | "segments";
  };
  output: {
    durationMs: number;
    segments: number;
    raw: { path: string; sha256: string; bytes: number };
    normalized: { path: string; sha256: string; bytes: number };
  };
  validation: { errors: number; warnings: number; gaps: number };
  command?: string[];
};

const languageAliases: Record<string, string> = {
  tamil: "ta", english: "en", hindi: "hi", telugu: "te", malayalam: "ml", kannada: "kn",
};

export function normalizeLanguage(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const key = value.trim().toLowerCase();
  if (!key) return undefined;
  return languageAliases[key] ?? key;
}

/** Parse whisper.cpp timestamps such as 00:00:06,060 or 00:00:06.060. */
export function timecodeToMilliseconds(value: string): number {
  const match = /^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[,.](\d{1,3}))?$/.exec(value.trim());
  if (!match) throw new Error(`Invalid timecode "${value}". Expected HH:MM:SS,mmm.`);
  const [, hours = "0", minutes, seconds, fraction = "0"] = match;
  return ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000 +
    Number(fraction.padEnd(3, "0"));
}

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as UnknownRecord : undefined;
}

function asFiniteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function asText(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

type RawSegment = { sourceIndex: number; startMs?: number; endMs?: number; text?: string };

function assertFps(fps: number): void {
  if (!Number.isFinite(fps) || fps <= 0) throw new Error(`fps must be a positive number; received ${fps}.`);
}

function finalizeTranscription(
  backend: TranscriptionBackend,
  rawSegments: readonly RawSegment[],
  options: NormalizeTranscriptionOptions,
  provider: { languageDetected?: string; durationMs?: number; text?: string },
): NormalizedTranscription {
  assertFps(options.fps);
  const { fps } = options;
  const gapThresholdMs = options.gapThresholdMs ?? 2000;
  const coverageWarningRatio = options.coverageWarningRatio ?? 0.5;
  const durationToleranceMs = options.durationToleranceMs ?? 1000;
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!Number.isFinite(gapThresholdMs) || gapThresholdMs < 0) {
    throw new Error(`gapThresholdMs must be a non-negative number; received ${gapThresholdMs}.`);
  }

  const valid: Array<{ sourceIndex: number; startMs: number; endMs: number; text: string }> = [];
  rawSegments.forEach((segment) => {
    const label = `Segment ${segment.sourceIndex}`;
    const { startMs, endMs } = segment;
    if (startMs === undefined) { errors.push(`${label}: start is missing or not a finite number.`); return; }
    if (endMs === undefined) { errors.push(`${label}: end is missing or not a finite number.`); return; }
    if (startMs < 0) { errors.push(`${label}: start ${startMs} ms is negative.`); return; }
    if (endMs < startMs) { errors.push(`${label}: end ${endMs} ms is before start ${startMs} ms.`); return; }
    if (endMs === startMs) { errors.push(`${label}: zero-length segment at ${startMs} ms.`); return; }
    const text = segment.text ?? "";
    if (!text.trim()) warnings.push(`${label}: empty text at ${startMs} ms.`);
    valid.push({ sourceIndex: segment.sourceIndex, startMs, endMs, text });
  });

  const ordered = valid.every((segment, index) => index === 0 || segment.startMs >= valid[index - 1].startMs);
  if (!ordered) errors.push("Segments are not ordered by start time.");
  valid.forEach((segment, index) => {
    const previous = valid[index - 1];
    if (previous && segment.startMs < previous.endMs) {
      warnings.push(
        `Segment ${segment.sourceIndex} overlaps the previous segment by ${previous.endMs - segment.startMs} ms.`,
      );
    }
  });
  if (valid.length === 0) errors.push("No usable transcription segments were found.");
  if (valid.length > 0 && valid.every((segment) => !segment.text.trim())) {
    errors.push("Every transcription segment has empty text.");
  }

  const sorted = [...valid].sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs);
  const derivedDurationMs = sorted.length > 0 ? sorted[sorted.length - 1].endMs : 0;
  const durationSource: NormalizedTranscription["durationSource"] =
    options.durationMs !== undefined ? "options" : provider.durationMs !== undefined ? "provider" : "segments";
  const durationMs = options.durationMs ?? provider.durationMs ?? derivedDurationMs;
  if (durationSource === "provider") {
    warnings.push(`Duration ${durationMs} ms came from provider metadata and was not independently measured.`);
  }
  if (durationSource === "segments") {
    warnings.push(`Duration was derived from the last segment (${derivedDurationMs} ms).`);
  }
  if (!Number.isFinite(durationMs) || durationMs <= 0) {
    errors.push(`Duration must be a positive number; received ${durationMs}.`);
  }
  sorted.forEach((segment) => {
    if (segment.endMs > durationMs + durationToleranceMs) {
      errors.push(
        `Segment ${segment.sourceIndex} ends at ${segment.endMs} ms, beyond the ${durationMs} ms narration duration.`,
      );
    } else if (segment.endMs > durationMs) {
      warnings.push(`Segment ${segment.sourceIndex} ends ${segment.endMs - durationMs} ms beyond the narration duration.`);
    }
  });

  const segments: NormalizedTranscriptionSegment[] = sorted.map((segment, index) => {
    const startFrame = Math.floor(segment.startMs * fps / 1000);
    const endFrameExclusive = Math.ceil(segment.endMs * fps / 1000);
    if (endFrameExclusive <= startFrame) {
      warnings.push(`Segment ${segment.sourceIndex} is shorter than one frame; it will span one frame.`);
    }
    return {
      id: index + 1,
      startMs: segment.startMs,
      endMs: segment.endMs,
      startFrame,
      endFrameExclusive: Math.max(startFrame + 1, endFrameExclusive),
      text: segment.text,
    };
  });

  const merged: Array<{ startMs: number; endMs: number; lastId: number }> = [];
  for (const segment of segments) {
    const last = merged[merged.length - 1];
    if (last && segment.startMs <= last.endMs) {
      if (segment.endMs > last.endMs) { last.endMs = segment.endMs; last.lastId = segment.id; }
    } else {
      merged.push({ startMs: segment.startMs, endMs: segment.endMs, lastId: segment.id });
    }
  }
  const gaps: TranscriptionGap[] = [];
  merged.forEach((interval, index) => {
    const next = merged[index + 1];
    if (!next) return;
    const duration = next.startMs - interval.endMs;
    if (duration > 0) {
      gaps.push({
        afterSegmentId: interval.lastId,
        startMs: interval.endMs,
        endMs: next.startMs,
        durationMs: duration,
        exceedsThreshold: duration >= gapThresholdMs,
      });
    }
  });
  gaps.filter((gap) => gap.exceedsThreshold).forEach((gap) => {
    warnings.push(`Gap of ${gap.durationMs} ms after segment ${gap.afterSegmentId}.`);
  });

  const speechDurationMs = merged.reduce((sum, interval) => sum + (interval.endMs - interval.startMs), 0);
  const coverageRatio = durationMs > 0 ? speechDurationMs / durationMs : 0;
  if (durationMs > 0 && coverageRatio < coverageWarningRatio) {
    warnings.push(
      `Speech covers ${(coverageRatio * 100).toFixed(1)}% of the narration, below ${(coverageWarningRatio * 100).toFixed(0)}%.`,
    );
  }
  const leadingSilenceMs = merged[0]?.startMs ?? 0;
  const trailingSilenceMs = merged.length > 0 ? Math.max(0, durationMs - merged[merged.length - 1].endMs) : durationMs;
  if (leadingSilenceMs >= gapThresholdMs) {
    warnings.push(`Narration starts ${leadingSilenceMs} ms after zero; verify the source offset.`);
  }
  if (trailingSilenceMs >= gapThresholdMs) {
    warnings.push(`Narration ends ${trailingSilenceMs} ms before the decoded duration; verify trailing silence.`);
  }

  const languageRequested = normalizeLanguage(options.language);
  const languageDetected = normalizeLanguage(provider.languageDetected);
  if (languageRequested && languageDetected && languageRequested !== languageDetected) {
    warnings.push(`Detected language "${languageDetected}" differs from the requested "${languageRequested}".`);
  }

  const joined = segments.map((segment) => segment.text).join("");
  return {
    backend,
    languageRequested,
    languageDetected,
    durationMs,
    durationSource,
    text: provider.text?.trim() ? provider.text : joined,
    segments,
    validation: {
      errors, warnings, gaps, leadingSilenceMs, trailingSilenceMs, speechDurationMs, coverageRatio,
    },
  };
}

/** Normalize a Groq Whisper verbose_json response. Text is preserved verbatim. */
export function normalizeGroqTranscription(
  raw: unknown, options: NormalizeTranscriptionOptions,
): NormalizedTranscription {
  const record = asRecord(raw);
  if (!record) throw new Error("Malformed Groq response: expected a JSON object.");
  const rawSegments = record.segments;
  if (!Array.isArray(rawSegments)) throw new Error("Malformed Groq response: segments[] is missing.");
  const segments: RawSegment[] = rawSegments.map((entry, sourceIndex) => {
    const segment = asRecord(entry);
    if (!segment) return { sourceIndex };
    const start = asFiniteNumber(segment.start);
    const end = asFiniteNumber(segment.end);
    return {
      sourceIndex,
      startMs: start === undefined ? undefined : Math.round(start * 1000),
      endMs: end === undefined ? undefined : Math.round(end * 1000),
      text: asText(segment.text),
    };
  });
  const duration = asFiniteNumber(record.duration);
  return finalizeTranscription("groq", segments, options, {
    languageDetected: asText(record.language),
    durationMs: duration === undefined ? undefined : Math.round(duration * 1000),
    text: asText(record.text),
  });
}

/** Normalize whisper.cpp's -oj JSON output. Offsets win over parsed timestamps. */
export function normalizeWhisperCppTranscription(
  raw: unknown, options: NormalizeTranscriptionOptions,
): NormalizedTranscription {
  const record = asRecord(raw);
  if (!record) throw new Error("Malformed whisper.cpp response: expected a JSON object.");
  const transcription = record.transcription;
  if (!Array.isArray(transcription)) {
    throw new Error("Malformed whisper.cpp response: transcription[] is missing.");
  }
  const segments: RawSegment[] = transcription.map((entry, sourceIndex) => {
    const item = asRecord(entry);
    if (!item) return { sourceIndex };
    const offsets = asRecord(item.offsets) ?? {};
    const timestamps = asRecord(item.timestamps) ?? {};
    let startMs = asFiniteNumber(offsets.from);
    let endMs = asFiniteNumber(offsets.to);
    if (startMs === undefined) {
      const from = asText(timestamps.from);
      if (from !== undefined) {
        try { startMs = timecodeToMilliseconds(from); } catch { startMs = undefined; }
      }
    }
    if (endMs === undefined) {
      const to = asText(timestamps.to);
      if (to !== undefined) {
        try { endMs = timecodeToMilliseconds(to); } catch { endMs = undefined; }
      }
    }
    return { sourceIndex, startMs, endMs, text: asText(item.text) };
  });
  return finalizeTranscription("whisper-cpp", segments, options, {
    languageDetected: asText(asRecord(record.result)?.language),
  });
}

/** Assemble the provenance record. Never include credentials or request headers. */
export function createTranscriptionProvenance(
  input: Omit<TranscriptionProvenance, "schemaVersion" | "tool">,
): TranscriptionProvenance {
  return { schemaVersion: 1, tool: { name: "kwk-transcribe", version: 1 }, ...input };
}
