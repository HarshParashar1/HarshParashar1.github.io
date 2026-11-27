# Project instructions

## Before changing files

- Read the relevant routes, components, data/configuration, and docs; inspect `git status` first.
- Preserve uncommitted work. Do not reset, clean, overwrite, discard, or force-checkout existing work without explicit permission.
- Use the current repository as the source of truth for implementation status. Do not invent biographical, professional, project, contact, date, or photographic details.

## Architecture and design

- Preserve the existing editorial, cinematic identity: typography, whitespace, composition, muted earthy palette, and photography-led layouts. Do not redesign a page without explicit approval.
- Keep the public site Astro and statically generated, with Astro components and plain CSS. Avoid adding Tailwind, React to the public site, or other dependencies without a concrete need.
- Keep Sanity Studio separate in `studio/`, retain local content fallbacks, and preserve Lightroom and local photography behavior.
- Preserve responsive layouts, keyboard/touch accessibility, reduced-motion support, and existing interactions when changing unrelated code. Prefer existing browser/CSS capabilities over new animation dependencies.

## Verification and documentation

- After implementation, run `npm run build`; if Studio changes, also run `npm run studio:build`. Report checks accurately.
- Update `docs/CHANGELOG.md` for significant changes, `docs/DECISIONS.md` for architectural decisions, and `docs/PROJECT_CONTEXT.md` when architecture or project status changes.
- Keep this file focused on durable instructions. Merge documentation instead of replacing useful existing information; distinguish verified facts from proposals and unknowns.

## Development server

Start Astro in background mode:

```sh
astro dev --background
```

Manage it with `astro dev status`, `astro dev logs`, and `astro dev stop`.

Astro guides: [routing](https://docs.astro.build/en/guides/routing/), [components](https://docs.astro.build/en/basics/astro-components/), [styling](https://docs.astro.build/en/guides/styling/), [content collections](https://docs.astro.build/en/guides/content-collections/).
