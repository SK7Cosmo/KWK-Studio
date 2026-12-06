import { existsSync } from "node:fs";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  EPISODE_SCAFFOLD_GITKEEPS,
  EPISODE_SCAFFOLD_SOURCE_FILES,
  EPISODE_TEMPLATE_DIR,
  assertCompositionPrefixAvailable,
  createEpisodeScaffold,
  defaultCompositionPrefix,
  episodeImportLine,
  episodeRegistrationLine,
  publicDir,
  renderDir,
  sourceDir,
  validateCompositionPrefix,
  validateEpisodeId,
  registerEpisodeInEntry,
} from "../src/utils/episode-scaffold.ts";

const root = `${fileURLToPath(new URL("../", import.meta.url))}`.replace(/[\\/]$/, "");

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    "composition-prefix": { type: "string" },
    register: { type: "boolean", default: false },
  },
});

if (positionals.length !== 2) {
  throw new Error("Usage: npm run scaffold:episode -- <episode-id> <title> [--composition-prefix Prefix] [--register]");
}
const [requestedId, title] = positionals;
const id = validateEpisodeId(requestedId);
const prefix = values["composition-prefix"]
  ? validateCompositionPrefix(values["composition-prefix"])
  : defaultCompositionPrefix(title);
const templateDir = join(root, EPISODE_TEMPLATE_DIR);
const srcEpisodesDir = join(root, "src", "episodes");
const publicEpisodesDir = join(root, "public", "episodes");

if (!existsSync(templateDir)) {
  throw new Error(`Missing episode template directory ${EPISODE_TEMPLATE_DIR}.`);
}

assertCompositionPrefixAvailable(join(root, "src"), prefix);

createEpisodeScaffold({ templateDir, srcEpisodesDir, publicEpisodesDir, id, title, prefix });

let entryPath;
if (values.register) {
  entryPath = join(root, "src", "Root.tsx");
  writeFileSync(entryPath, registerEpisodeInEntry(readFileSync(entryPath, "utf8"), id, prefix));
}

console.log(`Created episode scaffold ${id} for "${title}" (composition prefix ${prefix}).`);
console.log(`  ${[...EPISODE_SCAFFOLD_SOURCE_FILES, ...EPISODE_SCAFFOLD_GITKEEPS].map((file) => `${sourceDir(id)}/${file}`).join("\n  ")}`);
console.log(`  ${publicDir(id)}/.gitkeep`);

if (entryPath) {
  console.log(`Registered ${id} in src/Root.tsx.`);
} else {
  console.log("Register the preview in src/Root.tsx:");
  console.log(`  ${episodeImportLine(id, prefix)}`);
  console.log(`  ${episodeRegistrationLine(prefix)}`);
}

console.log("Preview and render:");
console.log(`  npm run render -- ${prefix}-S01 ${renderDir(id)}/${id}-S01-540p.mp4 --scale=0.5`);
console.log("Add the episode to docs/EPISODE_REGISTRY.md, then follow docs/PRODUCTION_PLAYBOOK.md#1-episode-intake.");
