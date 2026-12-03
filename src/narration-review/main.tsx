import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { themes } from "../theme/theme";
import {
  cueSheet, formatTime, initialProgress, nudgeBounds, nudgeSize, restoreProgress,
  type Progress, type Review,
} from "./cues";

type ReviewSource = { review: Review; revision: string };
type PlaybackWindow = { start: number; end: number };

const { background, foreground, surface, accent, line, muted } = themes.neutral;
const theme = Object.fromEntries(Object.entries({ background, foreground, surface, accent, line, muted })
  .map(([name, value]) => [`--${name}`, value])) as CSSProperties;

function loadProgress(review: Review, storageKey: string) {
  try {
    return { progress: restoreProgress(review, localStorage.getItem(storageKey)), storageMessage: "" };
  } catch {
    return { progress: initialProgress(review), storageMessage: "Saved progress could not be loaded." };
  }
}

function BoundaryControl({ label, time, proposed, neighbor, ready, listen, nudge }: {
  label: "Start" | "End";
  time: string;
  proposed: string;
  neighbor: string;
  ready: boolean;
  listen: () => void;
  nudge: (direction: number, unit: "frame" | "tenth") => void;
}) {
  return <fieldset className="boundary">
    <legend>{label}</legend>
    <div className="boundary-time">
      <strong className="time">{time}</strong>
      <button disabled={!ready} onClick={listen}>Listen to {label.toLowerCase()}</button>
    </div>
    <p className="hint">Proposed <span className="time">{proposed}</span>{neighbor && ` · ${neighbor}`}</p>
    <div className="nudges">
      <button aria-label={`Move ${label.toLowerCase()} back 0.1 seconds`} onClick={() => nudge(-1, "tenth")}>−0.1 s</button>
      <button aria-label={`Move ${label.toLowerCase()} back one frame`} onClick={() => nudge(-1, "frame")}>−1 frame</button>
      <button aria-label={`Move ${label.toLowerCase()} forward one frame`} onClick={() => nudge(1, "frame")}>+1 frame</button>
      <button aria-label={`Move ${label.toLowerCase()} forward 0.1 seconds`} onClick={() => nudge(1, "tenth")}>+0.1 s</button>
    </div>
  </fieldset>;
}

function App({ review, revision }: ReviewSource) {
  const storageKey = `kwk:narration-review:1:${review.id}:${revision}`;
  const [{ progress, storageMessage }, setSaved] = useState(() => loadProgress(review, storageKey));
  const [selected, setSelected] = useState(() => Math.max(0, progress.approvals.indexOf(null)));
  const [linked, setLinked] = useState(true);
  const [audioReady, setAudioReady] = useState(false);
  const [audioMessage, setAudioMessage] = useState("");
  const [exportMessage, setExportMessage] = useState("");
  const player = useRef<HTMLAudioElement>(null);
  const playback = useRef<PlaybackWindow | null>(null);
  const animation = useRef(0);
  const detail = useRef<HTMLElement>(null);

  const duration = review.maxTick / review.ticksPerSecond;
  const scene = review.scenes[selected];
  const startEdge = selected * 2;
  const endEdge = startEdge + 1;
  const approval = progress.approvals[selected];
  const approvedCount = progress.approvals.filter(Boolean).length;
  const allApproved = approvedCount === review.scenes.length;
  const secondsAt = (edge: number) => progress.bounds[edge] / review.ticksPerSecond;

  useEffect(() => {
    function synchronize(event: StorageEvent) {
      if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) {
        setSaved(loadProgress(review, storageKey));
        setExportMessage("");
      }
    }
    window.addEventListener("storage", synchronize);
    return () => {
      window.removeEventListener("storage", synchronize);
      cancelAnimationFrame(animation.current);
    };
  }, [review, storageKey]);

  function save(next: Progress) {
    if (next === progress) return;
    setExportMessage("");
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved({ progress: next, storageMessage: "" });
    } catch {
      setSaved({ progress: next, storageMessage: "Changes could not be saved. Keep this tab open until you export." });
    }
  }

  function stopPreview() {
    if (playback.current) player.current?.pause();
    playback.current = null;
  }

  function stopAtEnd() {
    const audio = player.current;
    const range = playback.current;
    if (audio && range && !audio.seeking && audio.currentTime >= range.end) {
      stopPreview();
      audio.currentTime = range.end;
    }
  }

  function watchPreview() {
    stopAtEnd();
    if (playback.current && !player.current?.paused) animation.current = requestAnimationFrame(watchPreview);
  }

  async function playWindow(start: number, end: number) {
    const audio = player.current;
    if (!audio || !audioReady) return;
    const range = { start: Math.max(0, start), end: Math.min(duration, audio.duration, end) };
    setAudioMessage("");
    playback.current = range;
    audio.currentTime = range.start;
    try {
      await audio.play();
      cancelAnimationFrame(animation.current);
      watchPreview();
    } catch (error) {
      if (playback.current === range) {
        playback.current = null;
        if (!(error instanceof DOMException && error.name === "AbortError")) setAudioMessage("Audio playback could not start.");
      }
    }
  }

  function selectScene(index: number) {
    stopPreview();
    setSelected(index);
    if (window.matchMedia("(max-width: 760px)").matches) detail.current?.scrollIntoView({ block: "start" });
  }

  function exportReview() {
    const sheet = cueSheet(review, progress);
    const blob = new Blob([`${JSON.stringify(sheet, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `${review.id}-approved-cues.json`;
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setExportMessage("Cue sheet download started.");
  }

  return <main className="app" style={theme}>
    <header className="heading">
      <div>
        <p className="episode">KWK Studio / {review.title}</p>
        <h1>Narration review</h1>
      </div>
      {review.hasScriptPdf && <a href="/script.pdf" target="_blank" rel="noreferrer">Open original script PDF</a>}
    </header>

    <section className="transport" aria-label="Narration player and export">
      <div className="audio-player">
        <div className="audio-info">
          <strong>Original recording</strong>
          <span className="time">{formatTime(duration)} · {review.fps} fps</span>
        </div>
        <audio
          ref={player} controls preload="metadata" src="/audio" aria-label="Original narration"
          onLoadedMetadata={({ currentTarget }) => {
            const valid = Math.abs(currentTarget.duration - duration) <= 0.1;
            setAudioReady(valid);
            if (!valid) setAudioMessage("The recording duration differs from the transcript. Check the configured inputs.");
          }}
          onError={() => {
            setAudioReady(false);
            setAudioMessage("The original recording could not be loaded.");
          }}
          onPlay={() => {
            cancelAnimationFrame(animation.current);
            watchPreview();
          }}
          onPause={() => cancelAnimationFrame(animation.current)}
          onSeeking={({ currentTarget }) => {
            const range = playback.current;
            if (range && (currentTarget.currentTime < range.start - 0.001 || currentTarget.currentTime >= range.end)) {
              playback.current = null;
            }
          }}
          onTimeUpdate={stopAtEnd}
          onEnded={() => { playback.current = null; }}
        />
      </div>
      <div className="export">
        <strong aria-live="polite">{approvedCount} of {review.scenes.length} cues approved</strong>
        <button className="primary" onClick={exportReview} disabled={!allApproved}>Export approved JSON</button>
        <p className="hint" aria-live="polite">{exportMessage || (allApproved ? "Ready to download." : "Available after all cues are approved.")}</p>
      </div>
      {(audioMessage || storageMessage) && <p className="error" role="alert">{[audioMessage, storageMessage].filter(Boolean).join(" ")}</p>}
    </section>

    <div className="workbench">
      <nav className="scene-picker" aria-label="Scenes">
        <h2>Scene intervals</h2>
        <ol>
          {review.scenes.map(({ id }, index) => <li key={id}>
            <button onClick={() => selectScene(index)} aria-current={selected === index ? "true" : undefined}>
              <span className="scene-label"><strong>{id}</strong><span className={progress.approvals[index] ? "approved" : "hint"}>
                {progress.approvals[index] ? "Approved" : "Pending"}
              </span></span>
              <span className="time">{formatTime(secondsAt(index * 2))} – {formatTime(secondsAt(index * 2 + 1))}</span>
            </button>
          </li>)}
        </ol>
      </nav>

      <section className="scene" aria-labelledby="scene-title" ref={detail}>
        <header className="scene-heading">
          <h2 id="scene-title">Scene {scene.id}</h2>
          <button disabled={!audioReady} onClick={() => void playWindow(secondsAt(startEdge), secondsAt(endEdge))}>Play scene</button>
        </header>
        <p className="hint">Boundary previews play up to 2 seconds on either side.</p>
        <div className="boundaries">
          {(["Start", "End"] as const).map((label, side) => {
            const edge = startEdge + side;
            const adjacent = side === 0 ? edge - 1 : edge + 1;
            const neighborScene = review.scenes[Math.floor(adjacent / 2)];
            const pause = neighborScene && (Math.abs(secondsAt(edge) - secondsAt(adjacent))).toFixed(3);
            return <BoundaryControl key={label} label={label}
              time={formatTime(secondsAt(edge))} proposed={formatTime(review.proposed[edge] / review.ticksPerSecond)}
              neighbor={neighborScene ? `${pause} s pause ${side === 0 ? `after ${neighborScene.id}` : `before ${neighborScene.id}`}` : ""}
              ready={audioReady} listen={() => void playWindow(secondsAt(edge) - 2, secondsAt(edge) + 2)}
              nudge={(direction, unit) => {
                stopPreview();
                save(nudgeBounds(review, progress, edge, direction * nudgeSize(review, unit), linked));
              }}
            />;
          })}
        </div>
        <label className="link-boundaries">
          <input type="checkbox" checked={linked} onChange={(event) => setLinked(event.currentTarget.checked)} />
          Move neighboring edges together to preserve their pause
        </label>

        <div className="comparison">
          <section aria-labelledby="script-title">
            <h3 id="script-title">Original script cue</h3>
            <p className="tamil script" lang={review.language}>{scene.scriptCue}</p>
          </section>
          <section aria-labelledby="transcript-title">
            <h3 id="transcript-title">Machine transcript</h3>
            {scene.segments.map((segment) => <div className="segment" key={segment.startMs}>
              <p className="hint time">{formatTime(segment.startMs / 1000)} – {formatTime(segment.endMs / 1000)}{segment.sceneIds.length > 1 && ` · Shared by ${segment.sceneIds.join(", ")}`}</p>
              <p className="tamil" lang={review.language}>{segment.text}</p>
              {segment.reviewNote && <details><summary>Transcription note</summary><p>{segment.reviewNote}</p></details>}
            </div>)}
          </section>
        </div>

        <footer className="approval">
          <p className="hint" aria-live="polite">{approval ? "Approved by you. Moving either edge reopens this cue." : "Approve after listening and checking both timestamps. Progress is saved in this browser."}</p>
          <button className={approval ? "" : "primary"} disabled={!approval && !audioReady} onClick={() => save({
            ...progress,
            approvals: progress.approvals.map((value, index) => index === selected ? (approval ? null : new Date().toISOString()) : value),
          })}>{approval ? "Reopen cue" : "Approve cue after listening"}</button>
        </footer>
      </section>
    </div>
  </main>;
}

const root = createRoot(document.getElementById("root")!);
try {
  const response = await fetch("/review.json");
  if (!response.ok) throw new Error("Episode data could not be loaded.");
  const data: ReviewSource = await response.json();
  root.render(<App {...data} />);
} catch {
  root.render(<main className="app" role="alert">Episode data could not be loaded. Restart the narration review server and reload this page.</main>);
}
