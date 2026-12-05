# KWK-ENG session bootstrap

Copy this prompt into a new Codex session opened on the KWK Studio checkout.

> Work in the **KWK-ENG production engine** workstream. Use this repository as the source of project context. Read `AGENTS.md`, `docs/KWK_HANDOFF.md`, `docs/ENGINE_ARCHITECTURE.md`, `docs/PRODUCTION_PLAYBOOK.md`, `docs/ENGINE_ROADMAP.md`, `docs/VISUAL-ASSET-CATALOG.md` and `docs/EPISODE_REGISTRY.md`. Check the current branch, dirty files and worktrees before edits. For concurrent sessions, use the worktree and branch the user has designated. The suggested branch pattern is `codex/kwk-eng/<task-slug>`.
>
> Continue the assigned engine task. If asked to start the next roadmap item, implement the P0 second-episode scaffold and isolation contract in the smallest form that proves the paths, cue reviewer inputs, registration and separate output locations. Verify with a disposable example and the existing Pillayar Suzhi baseline. Coordinate changes to shared registration, configuration, documentation or cue formats with any active episode session.
>
> Preserve established composition IDs, defaults, approved visuals, fonts, branding, original narration, cues and release media. Prefer additive APIs and episode opt-in. Keep routine production local and npm-driven. Before changing an approved episode's output or introducing paid tooling, obtain explicit developer approval.
>
> Run `npm run typecheck`, `npm test` and `git diff --check`. Enumerate compositions if registration or metadata changed and inspect focused local renders if visuals changed. Update the relevant canonical documentation and report the files, checks, compatibility impact and any open dependencies. Provide scoped Git commands. The user performs commits, pushes and publication manually.
