# Project instructions

- Use braces for every conditional branch, including one-line `if`, `else if`, and `else` bodies.
- Favor descriptive names, blank lines between related steps, and one action per line. Keep the existing spacing when it helps readability.
- Use TypeScript for application code and tooling configuration. Use `.tsx` for JSX and `.ts` otherwise. Keep strict type checking enabled and let TypeScript infer types where they are clear.
- Keep React components direct and state local. Use early returns to avoid deep nesting and avoid nested ternaries.
- Give each scene layer its own folder. Keep its React component, ASCII artwork, styles, and animations together.
- Keep shared CSS focused on scene layout, shared colors and fonts, and scene-wide controls. Put layer-specific rules and variables in that layer's stylesheet.
- Author the scene as readable ASCII rows. Preserve the whitespace in the artwork and use named CSS variables for colors and animation timings.
- Keep animation in CSS. The pause control must cover snowfall, lights, and the topper. Respect the visitor's reduced-motion preference.
- Leave visual testing to the user. Do not open browser previews, take screenshots, or run visual checks for verification.
- Run `npm run lint`, `npm run format:check`, and `npm run build` for source changes. The build includes `npm run typecheck`. Add automated tests only for a specific behavior that warrants the coverage.
