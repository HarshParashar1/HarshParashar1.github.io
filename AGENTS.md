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


## Production deployment

- Production hosting is GitHub Pages with repository Pages source set to **GitHub Actions**.
- Deployment workflow: `.github/workflows/deploy-pages.yml`; build/PR validation: `.github/workflows/site-build.yml`.
- Keep `netlify.toml` as optional/inactive configuration unless the owner explicitly changes hosting.
- Never commit local `.env` files, Sanity tokens, or credentials. Public Astro builds use `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET`; any private-dataset token must be a server/build-only GitHub Actions secret, never a `PUBLIC_` variable.
- A Sanity webhook is configured for published Profile, Site Settings, Photography Collection, Work Experience, and Case Study changes. It dispatches the GitHub Pages deployment workflow on `main`; verify delivery and workflow completion after publishing.


## Production verification discipline

- Record the scope of visual verification precisely. Owner confirmation on one phone verifies that mobile path only; it does not establish desktop, all-route, accessibility, or cross-browser QA.
- After changing the Lightroom iframe, preserve the shared album URL and direct album fallback. Confirm actual rendering in a browser; an HTTP success or successful static build is not proof that the third-party slideshow renders.
- Before claiming a custom domain is connected, verify both the GitHub Pages custom-domain setting and the authoritative DNS records. Never change nameservers or web records without checking existing email and verification records first.
- Do not create placeholder case studies. Wait for verified, shareable project details from the owner.


## Current production state — 2027-01-01

- Production domain: `https://harshparashar.com`.
- GitHub Pages custom domain is configured; the owner confirmed DNS validation succeeded and Enforce HTTPS became available and enabled.
- The owner confirmed the apex, `www`, and former `github.io` URLs resolve/redirect to the custom domain and the live site now loads.
- After the initial Pages deployment reported success but served GitHub's 404 page, the deployment job was rerun (attempt 2) and completed successfully. The owner then confirmed the site was live. Do not repeat DNS changes for this resolved incident.
- The owner confirmed desktop and mobile QA, including the Lightroom slideshow on mobile. Do not claim additional browser/accessibility testing beyond this scope.


## SEO and canonical domain

- The canonical production origin is `https://harshparashar.com`. Keep Astro's `site` setting aligned with this origin.
- The shared `SiteLayout.astro` owns canonical, Open Graph, and Twitter metadata. Preserve page-specific titles/descriptions and use absolute URLs for canonical/social image values.
- `/sitemap.xml` is generated from the static public routes plus published Sanity case studies. Photography collections are presented on the single `/photography/` route; do not create fictitious per-collection URLs.
- `/robots.txt` points crawlers to the production sitemap. Keep its sitemap URL aligned with the canonical domain.
- A successful build/deployment does not by itself prove public endpoint contents. Verify production endpoints and page-source metadata before claiming they are live.


## Analytics

- Google Analytics 4 is optional and configured through the public build-time variable `PUBLIC_GOOGLE_ANALYTICS_ID` (format `G-XXXXXXXXXX`). Do not commit a real account identifier into `.env.example`; configure it as a GitHub Actions repository variable and in local `.env` only when the owner supplies it.
- The shared layout loads Google's official `gtag.js` only when a valid Measurement ID is present. Page views are sent on Astro's `astro:page-load` event so client-side navigation is counted without duplicate automatic page views.
- No Measurement ID is currently supplied, so tracking remains disabled until the owner creates/selects a GA4 web data stream and configures the ID.


## Google Analytics 4 configuration

- The current GA4 Measurement ID is `G-8105TV42QY`, supplied by the owner and previously used for the domain's Adobe Portfolio website. It is a public identifier, not a secret.
- `src/layouts/SiteLayout.astro` uses this as the default and permits `PUBLIC_GOOGLE_ANALYTICS_ID` to override it. Do not treat the ID as a credential or add it to a secrets store.
- The shared layout sends page views on Astro's `astro:page-load` event. Verify actual collection in GA4 Realtime/DebugView after deployment; a successful static build alone does not prove collection.


## Case-study publication

- The owner has approved publishing Content Health ahead of its January 2027 release. Label it as planned for January 2027 until the owner confirms it has shipped.
- Do not fabricate adoption, quality, revenue, customer, or performance metrics. Omit placeholders until the owner provides defensible figures.
- Use invented sample content only in original visuals and label all visuals “Illustrative product concepts”. Never include real customer/product screenshots or confidential details.
