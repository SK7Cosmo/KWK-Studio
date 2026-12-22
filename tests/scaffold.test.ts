import assert from "node:assert/strict";
import { existsSync, readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  EPISODE_ID_PATTERN,
  EPISODE_SCAFFOLD_SOURCE_FILES,
  assertCompositionPrefixAvailable,
  assertEpisodeDirectoryAvailable,
  compositionIdPatternsFromSource,
  createEpisodeScaffold,
  defaultCompositionPrefix,
  episodeIdsIn,
  registerEpisodeInEntry,
  removeEpisodeFromEntry,
  validateCompositionPrefix,
} from "../src/utils/episode-scaffold.ts";

const repo = fileURLToPath(new URL("../", import.meta.url));

function tempRoot() {
  return mkdtempSync(join(tmpdir(), "kwk-scaffold-"));
}

const episodeTemplate = () => join(repo, "templates", "episode-scaffold");
const srcEpisodesIn = (root: string) => join(root, "src", "episodes");
const publicEpisodesIn = (root: string) => join(root, "public", "episodes");

function testId(id: string): void {
  if (!EPISODE_ID_PATTERN.test(id)) {
    throw new Error(`Invalid episode ID "${id}". Use a three-digit number and a lower-case slug, for example "002-generations".`);
  }
}

test("validates episode IDs and composition prefixes and derives a prefix from a title", () => {
  assert.match("002-generations", EPISODE_ID_PATTERN);
  for (const invalid of ["2-generations", "002-Generations", "002_generations", "episode-002", "002-", "002-a b"]) {
    assert.throws(() => testId(invalid), /Invalid episode ID/);
  }
  assert.equal(defaultCompositionPrefix("Generations"), "Generations");
  assert.equal(defaultCompositionPrefix("My Second Show"), "MySecondShow");
  assert.throws(() => defaultCompositionPrefix("02 Generations"), /Invalid composition prefix/);
  assert.throws(() => validateCompositionPrefix("lower"), /Invalid composition prefix/);
});

test("episode directories are unique and the scaffold refuses duplicates and overwrites", () => {
  const fake = tempRoot();
  try {
    const episodes = srcEpisodesIn(fake);
    assert.deepEqual(episodeIdsIn(episodes), []);
    assert.equal(assertEpisodeDirectoryAvailable(episodes, "002-generations"), "002-generations");
    createEpisodeScaffold({
      templateDir: episodeTemplate(), srcEpisodesDir: episodes, publicEpisodesDir: publicEpisodesIn(fake),
      id: "002-generations", title: "Generations", prefix: "Generations",
    });
    assert.deepEqual(episodeIdsIn(episodes), ["002-generations"]);
    assert.throws(() => assertEpisodeDirectoryAvailable(episodes, "002-other"), /already used by "002-generations"/);
    assert.throws(() => assertEpisodeDirectoryAvailable(episodes, "002-generations"), /already exists/);
    assert.throws(() => createEpisodeScaffold({
      templateDir: episodeTemplate(), srcEpisodesDir: episodes, publicEpisodesDir: publicEpisodesIn(fake),
      id: "002-generations", title: "Generations", prefix: "Generations",
    }), /already exists/);
  } finally {
    rmSync(fake, { recursive: true, force: true });
  }
});

test("the generated scaffold matches the contract and leaves no unresolved tokens", () => {
  const fake = tempRoot();
  try {
    const result = createEpisodeScaffold({
      templateDir: episodeTemplate(), srcEpisodesDir: srcEpisodesIn(fake), publicEpisodesDir: publicEpisodesIn(fake),
      id: "002-generations", title: "Generations", prefix: "Generations",
    });
    assert.deepEqual(result.sourceDir.split(/[\\/]/).slice(-3), ["src", "episodes", "002-generations"]);
    for (const file of EPISODE_SCAFFOLD_SOURCE_FILES) {
      const filePath = join(result.sourceDir, file);
      assert.ok(existsSync(filePath), `expected ${file}`);
      assert.doesNotMatch(readFileSync(filePath, "utf8"), /__[A-Z]+__/, `unresolved token in ${file}`);
    }
    assert.ok(existsSync(join(result.sourceDir, "artwork", ".gitkeep")));
    assert.ok(existsSync(join(result.publicDir, ".gitkeep")));
    const episode = JSON.parse(readFileSync(join(result.sourceDir, "narration-review.json"), "utf8"));
    assert.equal(episode.id, "002-generations");
    assert.equal(episode.title, "Generations");
    assert.ok(readFileSync(join(result.sourceDir, "Episode.tsx"), "utf8").includes("Generations-S01"));
  } finally {
    rmSync(fake, { recursive: true, force: true });
  }
});

test("composition ID collision detection recognizes static and dynamic patterns from source", () => {
  const fake = tempRoot();
  try {
    const src = join(fake, "src");
    createEpisodeScaffold({
      templateDir: episodeTemplate(), srcEpisodesDir: srcEpisodesIn(fake), publicEpisodesDir: publicEpisodesIn(fake),
      id: "002-generations", title: "Generations", prefix: "Generations",
    });
    const episode = readFileSync(join(src, "episodes", "002-generations", "Episode.tsx"), "utf8");
    assert.deepEqual(compositionIdPatternsFromSource(episode), ["Generations-S01"]);
    assert.throws(() => assertCompositionPrefixAvailable(src, "Generations"), /registered pattern "Generations-S01"/);
    assert.equal(assertCompositionPrefixAvailable(src, "AnotherTitle"), "AnotherTitle");
  } finally {
    rmSync(fake, { recursive: true, force: true });
  }
});

test("the real episodes stay reserved and a fresh fixture number stays free (read-only)", () => {
  const realSrcEpisodes = join(repo, "src", "episodes");
  assert.deepEqual(episodeIdsIn(realSrcEpisodes), [
    "001-pillayar-suzhi",
    "002-generations",
    "003-mascot-intro",
    "004-banking-kyc",
    "005-everyday-ai",
  ]);
  assert.throws(() => assertEpisodeDirectoryAvailable(realSrcEpisodes, "001-pillayar-suzhi"), /already exists/);
  assert.throws(() => assertEpisodeDirectoryAvailable(realSrcEpisodes, "003-mascot-intro"), /already exists/);
  assert.doesNotThrow(() => assertEpisodeDirectoryAvailable(realSrcEpisodes, "999-scaffold-fixture"));
  assert.throws(() => assertCompositionPrefixAvailable(join(repo, "src"), "PillayarSuzhi"), /conflicts with/);
  assert.doesNotThrow(() => assertCompositionPrefixAvailable(join(repo, "src"), "ScaffoldFixture"));
});

test("Root entry registration is idempotent and round-trips through removal", () => {
  const fake = tempRoot();
  try {
    const original = [
      `import { PillayarSuzhiPreviews } from "./episodes/001-pillayar-suzhi/previews";`,
      `import { videoConfig } from "./utils/video";`,
      ``,
      `export function Root() {`,
      `  return (<><PillayarSuzhiPreviews /></>);`,
      `}`,
    ].join("\n");
    const registered = registerEpisodeInEntry(original, "002-generations", "Generations");
    assert.ok(registered.includes(`import { GenerationsPreviews } from "./episodes/002-generations/Episode";`));
    assert.ok(registered.includes("<GenerationsPreviews />"));
    assert.throws(() => registerEpisodeInEntry(registered, "002-generations", "Generations"), /already registered/);
    assert.equal(removeEpisodeFromEntry(registered, "002-generations", "Generations"), original);
  } finally {
    rmSync(fake, { recursive: true, force: true });
  }
});
