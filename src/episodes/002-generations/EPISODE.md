# Generations episode edit

Episode `002-generations` covers generational experiences from the Silent Generation through Gen Beta. The approved episode content has a verified Full HD production master with the official KWK intro and outro. [Production report and MP4](KWK-02F-FINAL-PRODUCTION-REPORT.md)

## Episode-owned files

- Source: `src/episodes/002-generations/`
- Public media: `public/episodes/002-generations/`
- Review renders: `renders/002-generations/`
- Delivery exports: `exports/002-generations/`

## Local preview

```powershell
npm run studio
npm run compositions
```

The [storyboard](STORYBOARD.md#remotion-review) lists the Studio views and diagnostic still command. `Generations-Content` assembles S01–S10 at 1920 × 1080 and 30 FPS with the original narration at zero offset. The [timeline](timing.ts) keeps the approved S10 seam and holds the farewell picture through the decoded audio end. Render `Generations-Episode` for delivery with the official KWK branding enabled by default.

## Production sources

- [Original Tamil narration](../../../public/episodes/002-generations/narration.mp3), [script](script.pdf), [editor transcript](transcript.json) and [reviewer configuration](narration-review.json).
- [Approved scene boundaries](audio-sync/cue-scenes.json), [visual cues](audio-sync/visual-cues.json) and [remaining Tamil timing windows](KWK-02E3-IMPLEMENTATION-REPORT.md#narration-synchronization).
- [Consolidated artwork registry](artwork/artwork-registry.json), [implemented cue-to-artwork mappings](audio-sync/cue-artwork-map.json) and [analog intake and artwork gaps](artwork/KWK-02E2-ARTWORK-GAP-REPORT.md).
