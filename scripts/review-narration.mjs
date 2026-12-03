import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";
import { pipeline } from "node:stream";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { build } from "esbuild";
import { prepareReview } from "../src/narration-review/cues.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { port: { type: "string", default: "4173" } },
});
const port = Number(values.port);
if (positionals.length > 1 || !Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Usage: npm run review:narration -- [episode-config.json] [--port 4173]");
}
const configPath = resolve(root, positionals[0] ?? "src/episodes/001-pillayar-suzhi/narration-review.json");
const configText = await readFile(configPath, "utf8");
const episode = JSON.parse(configText);
const audioPath = resolve(root, episode.audio);
const audioType = new Map([[".mp3", "audio/mpeg"], [".wav", "audio/wav"]]).get(extname(audioPath).toLowerCase());
if (!audioType) throw new Error("The narration audio must be an MP3 or WAV file.");
const transcriptText = await readFile(resolve(root, episode.transcript), "utf8");

const hash = createHash("sha256");
for await (const chunk of createReadStream(audioPath)) hash.update(chunk);
const audioSha256 = hash.digest("hex");
const review = prepareReview(episode, JSON.parse(transcriptText), audioSha256);
const revision = createHash("sha256").update(JSON.stringify([configText, transcriptText, audioSha256])).digest("hex");

const uiFolder = resolve(root, "src/narration-review");
const [bundle, html, css, font, audioStat, script] = await Promise.all([
  build({
    entryPoints: [resolve(uiFolder, "main.tsx")],
    bundle: true,
    minify: true,
    format: "esm",
    jsx: "automatic",
    write: false,
  }),
  readFile(resolve(uiFolder, "index.html")),
  readFile(resolve(uiFolder, "review.css")),
  readFile(resolve(root, "public/fonts/NotoSansTamil.ttf")),
  stat(audioPath),
  episode.scriptPdf ? readFile(resolve(root, episode.scriptPdf)) : null,
]);

const staticFiles = new Map([
  ["/", ["text/html; charset=utf-8", html]],
  ["/review.js", ["text/javascript; charset=utf-8", bundle.outputFiles[0].contents]],
  ["/review.css", ["text/css; charset=utf-8", css]],
  ["/review.json", ["application/json; charset=utf-8", JSON.stringify({ review, revision })]],
  ["/NotoSansTamil.ttf", ["font/ttf", font]],
]);
if (script) staticFiles.set("/script.pdf", ["application/pdf", script]);

function serveAudio(req, res) {
  const size = audioStat.size;
  let start = 0;
  let end = size - 1;
  const headers = { "Accept-Ranges": "bytes", "Content-Type": audioType };
  if (req.headers.range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (match?.[1]) {
      start = Number(match[1]);
      if (match[2]) end = Math.min(end, Number(match[2]));
    } else if (match?.[2]) {
      start = Math.max(0, size - Number(match[2]));
    } else {
      start = size;
    }
    if (start > end) {
      res.writeHead(416, { ...headers, "Content-Range": `bytes */${size}` }).end();
      return;
    }
    headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
  }
  res.writeHead(req.headers.range ? 206 : 200, { ...headers, "Content-Length": end - start + 1 });
  if (req.method === "HEAD") res.end();
  else pipeline(createReadStream(audioPath, { start, end }), res, () => {});
}

const host = "127.0.0.1";
const server = createServer((req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.headers.host !== `${host}:${port}`) return res.writeHead(403).end();
  if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  if (req.url === "/audio") return serveAudio(req, res);
  const file = staticFiles.get(req.url);
  if (!file) return res.writeHead(404).end();
  const [type, contents] = file;
  res.writeHead(200, { "Content-Type": type });
  return res.end(req.method === "HEAD" ? undefined : contents);
});
server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Port ${port} is in use. Stop the other server or pass --port <number>.` : error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log(`Narration review for ${review.title}\nOpen http://${host}:${port}/`));
