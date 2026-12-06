import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

export const EPISODE_ID_PATTERN = /^\d{3}-[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const COMPOSITION_PREFIX_PATTERN = /^[A-Z][A-Za-z0-9]*$/;

const UNRESOLVED_TOKEN = /__[A-Z]+__/;

export const EPISODE_TEMPLATE_DIR = join("templates", "episode-scaffold");

export const EPISODE_SCAFFOLD_SOURCE_FILES = [
  "EPISODE.md",
  "Episode.tsx",
  "STORYBOARD.md",
  "narration-review.json",
  "scenes.tsx",
  "timing.ts",
] as const;

export const EPISODE_SCAFFOLD_GITKEEPS = [".gitkeep", join("artwork", ".gitkeep")] as const;

export function sourceDir(id: string) {
  return join("src", "episodes", id);
}

export function publicDir(id: string) {
  return join("public", "episodes", id);
}

export function renderDir(id: string) {
  return join("renders", id);
}

export function exportDir(id: string) {
  return join("exports", id);
}

export function validateEpisodeId(id: string): string {
  if (!EPISODE_ID_PATTERN.test(id)) {
    throw new Error(
      `Invalid episode ID "${id}". Use a three-digit number and a lower-case slug, for example "002-generations".`,
    );
  }
  return id;
}

export function validateEpisodeTitle(title: string): string {
  const clean = title.trim();
  if (!clean || /["\\\r\n]/.test(clean)) {
    throw new Error("The episode title must be non-empty and must not contain quotes, backslashes or line breaks.");
  }
  return clean;
}

export function validateCompositionPrefix(prefix: string): string {
  if (!COMPOSITION_PREFIX_PATTERN.test(prefix)) {
    throw new Error(
      `Invalid composition prefix "${prefix}". Use PascalCase with letters and digits, for example "Generations".`,
    );
  }
  return prefix;
}

export function defaultCompositionPrefix(title: string): string {
  const words = validateEpisodeTitle(title)
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter(Boolean);
  if (words.length === 0) {
    throw new Error(`Could not derive a composition prefix from "${title}". Pass --composition-prefix.`);
  }
  const raw = words.map((word) => word[0].toUpperCase() + word.slice(1)).join("");
  return validateCompositionPrefix(raw);
}

export function episodeIdsIn(srcEpisodesDir: string): string[] {
  if (!existsSync(srcEpisodesDir)) return [];
  return readdirSync(srcEpisodesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => EPISODE_ID_PATTERN.test(name))
    .sort();
}

export function assertEpisodeDirectoryAvailable(srcEpisodesDir: string, id: string): string {
  validateEpisodeId(id);
  const existing = episodeIdsIn(srcEpisodesDir);
  if (existing.includes(id)) {
    throw new Error(`Episode "${id}" already exists. Refusing to overwrite an existing episode.`);
  }
  const sequence = id.slice(0, 3);
  const clash = existing.find((candidate) => candidate.slice(0, 3) === sequence);
  if (clash) {
    throw new Error(`Episode number ${sequence} is already used by "${clash}". Use the next unused number.`);
  }
  return id;
}

export function compositionIdPatternsFromSource(source: string): string[] {
  const patterns = new Set<string>();
  const staticIds = /\bid="([A-Za-z][A-Za-z0-9-]*)"/g;
  for (const match of source.matchAll(staticIds)) patterns.add(match[1]);
  const templateIds = /[i][d][=][{][`]([^`]*)[`][}]/g;
  for (const match of source.matchAll(templateIds)) {
    const content = match[1];
    if (content.includes("${")) {
      const literal = content.slice(0, content.indexOf("${"));
      if (literal && !/[^A-Za-z0-9-]/.test(literal)) patterns.add(`${literal}*`);
    } else if (/^[A-Za-z][A-Za-z0-9-]*$/.test(content)) {
      patterns.add(content);
    }
  }
  return [...patterns].sort();
}

export function compositionIdPatternsIn(srcRoot: string): string[] {
  const patterns = new Set<string>();
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(path);
      } else if (/\.(ts|tsx)$/.test(entry.name)) {
        for (const pattern of compositionIdPatternsFromSource(readFileSync(path, "utf8"))) patterns.add(pattern);
      }
    }
  };
  if (existsSync(srcRoot)) walk(srcRoot);
  return [...patterns].sort();
}

export function assertCompositionPrefixAvailable(srcRoot: string, prefix: string): string {
  validateCompositionPrefix(prefix);
  const patterns = compositionIdPatternsIn(srcRoot);
  for (const pattern of patterns) {
    if (pattern === `${prefix}-S01` || (pattern.endsWith("*") && `${prefix}-S01`.startsWith(pattern.slice(0, -1)))) {
      throw new Error(`Composition ID "${prefix}-S01" conflicts with the registered pattern "${pattern}". Choose a distinct composition prefix.`);
    }
  }
  return prefix;
}

export function episodeImportLine(id: string, prefix: string) {
  return `import { ${prefix}Previews } from ${JSON.stringify(`./episodes/${id}/Episode`)};`;
}

export function episodeRegistrationLine(prefix: string) {
  return `<${prefix}Previews />`;
}

export function registerEpisodeInEntry(entrySource: string, id: string, prefix: string) {
  const modulePath = `./episodes/${id}/Episode`;
  if (entrySource.includes(modulePath)) {
    throw new Error(`Episode "${id}" is already registered in the entry.`);
  }
  const lines = entrySource.split("\n");
  const importAt = lines.findIndex((line) => line.includes(`from "./episodes/`));
  const rootAt = lines.findIndex((line) => line.includes("</>"));
  if (importAt === -1 || rootAt === -1 || rootAt <= importAt) {
    throw new Error("Could not find the episode imports and root fragment in the entry source.");
  }
  lines.splice(importAt + 1, 0, episodeImportLine(id, prefix));
  lines.splice(rootAt + 1, 0, `      ${episodeRegistrationLine(prefix)}`);
  return lines.join("\n");
}

export function removeEpisodeFromEntry(entrySource: string, id: string, prefix: string) {
  return entrySource
    .split("\n")
    .filter((line) => {
      const trimmed = line.trim();
      if (trimmed === episodeRegistrationLine(prefix)) return false;
      if (trimmed.startsWith(`import { ${prefix}Previews }`) && line.includes(`/episodes/${id}/Episode`)) return false;
      return true;
    })
    .join("\n");
}

export function applyScaffoldTokens(text: string, values: { id: string; title: string; prefix: string }) {
  return text.replace(/__(EPISODE_ID|PREFIX|TITLE)__/g, (_all, name: "EPISODE_ID" | "PREFIX" | "TITLE") =>
    name === "TITLE" ? values.title : name === "PREFIX" ? values.prefix : values.id);
}

export function createEpisodeScaffold(options: {
  templateDir: string;
  srcEpisodesDir: string;
  publicEpisodesDir: string;
  id: string;
  title: string;
  prefix: string;
}) {
  const { templateDir, srcEpisodesDir, publicEpisodesDir, id, title, prefix } = options;
  validateEpisodeId(id);
  const cleanTitle = validateEpisodeTitle(title);
  validateCompositionPrefix(prefix);
  assertEpisodeDirectoryAvailable(srcEpisodesDir, id);
  const targetDir = join(srcEpisodesDir, id);
  mkdirSync(join(targetDir, "artwork"), { recursive: true });
  mkdirSync(join(publicEpisodesDir, id), { recursive: true });
  const values = { id, title: cleanTitle, prefix };
  const writtenSource: string[] = [];
  for (const file of EPISODE_SCAFFOLD_SOURCE_FILES) {
    const content = applyScaffoldTokens(readFileSync(join(templateDir, file), "utf8"), values);
    const target = join(targetDir, file);
    writeFileSync(target, content);
    writtenSource.push(relative(srcEpisodesDir, target).replace(/\\/g, "/"));
  }
  for (const file of EPISODE_SCAFFOLD_GITKEEPS) {
    const target = join(targetDir, file);
    writeFileSync(target, "");
    writtenSource.push(relative(srcEpisodesDir, target).replace(/\\/g, "/"));
  }
  const publicPlaceholder = join(publicEpisodesDir, id, ".gitkeep");
  writeFileSync(publicPlaceholder, "");
  return {
    id,
    prefix,
    sourceDir: join(srcEpisodesDir, id),
    publicDir: join(publicEpisodesDir, id),
    written: [...writtenSource, relative(publicEpisodesDir, publicPlaceholder).replace(/\\/g, "/")],
  };
}

export function validateEpisodeStructure(options: {
  srcEpisodesDir: string;
  publicEpisodesDir: string;
  id: string;
}) {
  const { srcEpisodesDir, publicEpisodesDir, id } = options;
  const source = join(srcEpisodesDir, id);
  const issues: string[] = [];
  if (!existsSync(join(srcEpisodesDir, id))) {
    return { ok: false, id, issues: [`Missing episode source directory ${sourceDir(id)}.`] };
  }
  for (const file of EPISODE_SCAFFOLD_SOURCE_FILES) {
    const path = join(source, file);
    if (!existsSync(path)) issues.push(`Missing ${sourceDir(id)}/${file}.`);
  }
  if (!existsSync(join(source, "artwork"))) issues.push(`Missing ${sourceDir(id)}/artwork/.`);
  if (!existsSync(join(publicEpisodesDir, id))) issues.push(`Missing ${publicDir(id)}.`);
  for (const file of EPISODE_SCAFFOLD_SOURCE_FILES) {
    const content = readFileSync(join(source, file), "utf8");
    if (UNRESOLVED_TOKEN.test(content)) issues.push(`Unresolved scaffold token in ${file}.`);
  }
  return { ok: issues.length === 0, id, issues };
}
