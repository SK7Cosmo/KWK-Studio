# __TITLE__ episode edit

Status: scaffold placeholder for episode `__EPISODE_ID__`. Production scenes, narrative timing and approvals are not implemented. Follow the [episode intake](../../../docs/PRODUCTION_PLAYBOOK.md#1-episode-intake) steps to fill the episode-owned files.

## Episode-owned files

- Source: `src/episodes/__EPISODE_ID__/`
- Public media: `public/episodes/__EPISODE_ID__/`
- Review renders: `renders/__EPISODE_ID__/`
- Delivery exports: `exports/__EPISODE_ID__/`

## Local preview

```powershell
npm run studio
npm run compositions
npm run render -- __PREFIX__-S01 renders/__EPISODE_ID__/__PREFIX__-S01-540p.mp4 --scale=0.5
```

## Next steps

1. Place the original recording in `public/episodes/__EPISODE_ID__/` and record its SHA-256.
2. Build the transcript and review config, then approve cues with `npm run review:narration -- src/episodes/__EPISODE_ID__/narration-review.json`.
3. Replace the placeholder scene with episode scenes and register the narrated cut in `src/Root.tsx` alongside the preview folder.
