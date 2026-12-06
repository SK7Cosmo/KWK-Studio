# Generations episode edit

Status: scaffold placeholder for episode `002-generations`. Production scenes, narrative timing and approvals are not implemented. Follow the [episode intake](../../../docs/PRODUCTION_PLAYBOOK.md#1-episode-intake) steps to fill the episode-owned files.

## Episode-owned files

- Source: `src/episodes/002-generations/`
- Public media: `public/episodes/002-generations/`
- Review renders: `renders/002-generations/`
- Delivery exports: `exports/002-generations/`

## Local preview

```powershell
npm run studio
npm run compositions
npm run render -- Generations-S01 renders/002-generations/Generations-S01-540p.mp4 --scale=0.5
```

## Next steps

1. Place the original recording in `public/episodes/002-generations/` and record its SHA-256.
2. Build the transcript and review config, then approve cues with `npm run review:narration -- src/episodes/002-generations/narration-review.json`.
3. Replace the placeholder scene with episode scenes and register the narrated cut in `src/Root.tsx` alongside the preview folder.
