# KWK Studio project conventions

## Start here

- Read the [handoff](docs/KWK_HANDOFF.md) first, then the relevant sections of the [architecture](docs/ARCHITECTURE.md), [production playbook](docs/PRODUCTION_PLAYBOOK.md), [visual asset catalog](docs/VISUAL-ASSET-CATALOG.md) and [episode registry](docs/EPISODE_REGISTRY.md) before editing. Read the affected episode's guide, storyboard and approval records before changing any episode or shared dependency it uses.
- Keep context lean: do not auto-load every document or dump large manifests, binary data or unnecessary tool output. Update an existing living document instead of creating a new phase-specific file; Git history retains superseded records.
- Check the current branch, status and user changes. Follow the [workstream rules](docs/KWK_HANDOFF.md#parallel-workstreams). Use `KWK-ENG` for shared infrastructure and `KWK-EP` for episode production. Keep work in the selected scope, coordinate changes to shared files, and leave unrelated improvements to their own workstream.

## Production and implementation

- Start with the episode's crux and rough narrative flow. Record human approval of that flow before generating episode-specific artwork. Use the [production workflow and templates](docs/PRODUCTION_PLAYBOOK.md#episode-production-workflow).
- Keep routine production local and executable using npm. Use React, TypeScript, SVG and CSS. Use Canvas where it simplifies a specific visual effect.
- Derive frame-critical values from Remotion’s current frame and video config. Use scene-local frames within `Sequence` and derive frame counts from the composition FPS. Avoid wall-clock timers, CSS animations and unseeded randomness for video effects.
- Keep episode scripts, order, duration and narration with the episode. Extract reusable scenes and animation engines when a second use case clarifies the interface.
- Use the shared theme as a starting point. Apply episode and scene overrides without mutating presets. Keep important content inside the composition’s safe margins.
- Load Tamil fonts from the repository and keep their license notices. Review Tamil text in an actual render and mark Tamil elements with `lang="ta"`.
- Prefer reusable programmatic visuals. Customize each episode's palette. The Pillayar Suzhi brown-and-gold treatments belong to that episode.
- Use the approved channel marks, intro and outro consistently. Support absent branding as optional input. Preserve approved visuals, timing, media and deliverables unless the developer authorizes the specific change. Keep review media in `renders/` and delivery exports in `exports/`.
- Keep Kamala's original narration primary at source speed and gain. Synchronize the picture with the approved storyboard and listening cues. Main-episode background music, added sound effects and voiceover changes require explicit human approval. [Production policies](docs/PRODUCTION_PLAYBOOK.md#production-and-archival-policies)
- Check changes with `npm run typecheck`, `npm test` and `git diff --check`. Check Studio registration when composition IDs or metadata change. When visuals change, inspect a local test render of the affected output, including Tamil text where applicable.
- Update [the visual asset catalog](docs/VISUAL-ASSET-CATALOG.md#maintain-the-catalog) whenever you add, modify, rename or remove an animation engine, add or modify a scene, add or remove artwork or a reference asset, change a composition ID, add an episode, or change a documented render command or supported customization parameter. Before closing the work, check that the catalog matches the source paths, Studio IDs, commands and example props. Link to canonical timing configuration instead of copying its values.
- Keep production independent of backends, databases, external AI APIs and cloud rendering. Get developer approval before adding a paid dependency or publishing anything.
- Update canonical documentation when work materially changes the project. Follow the [documentation maintenance rules](docs/KWK_HANDOFF.md#documentation-maintenance) and keep episode decisions and timing in their owning files.
- The user performs Git commits and pushes manually. Provide scoped commands for review. Leave merging, pull requests and publication to the user unless the user explicitly directs the workflow, subject to the manual commit and push policy.
