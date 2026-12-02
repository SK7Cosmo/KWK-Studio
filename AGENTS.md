# KWK Studio project conventions

- Keep routine production local and executable using npm. Use React, TypeScript, SVG and CSS. Use Canvas where it simplifies a specific visual effect.
- Derive frame-critical values from Remotion’s current frame and video config. Use scene-local frames within `Sequence` and derive frame counts from the composition FPS. Avoid wall-clock timers, CSS animations and unseeded randomness for video effects.
- Keep episode scripts, order, duration and narration with the episode. Extract reusable scenes and animation engines when a second use case clarifies the interface.
- Use the shared theme as a starting point. Apply episode and scene overrides without mutating presets. Keep important content inside the composition’s safe margins.
- Load Tamil fonts from the repository and keep their license notices. Review Tamil text in an actual render and mark Tamil elements with `lang="ta"`.
- Treat branding as optional input. Use supplied assets and keep generated media in `renders/`.
- Check changes with `npm run typecheck`, `npm test` and a local test render when visuals change.
- Keep production independent of backends, databases, external AI APIs and cloud rendering. Get developer approval before adding a paid dependency or publishing anything.
