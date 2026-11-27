# Harsh Parashar — personal website

The public website is an Astro static site. Sanity Studio lives in the separate `studio/` directory and is deployed to Sanity's hosted Studio service. Published Sanity content is fetched during Astro's build; existing local content remains the fallback until a matching published document is available.

## Sanity environment

The Sanity project ID has not been supplied yet. Copy the examples and add the ID from Sanity Manage; do not commit either `.env` file.

```sh
cp .env.example .env
cp studio/.env.example studio/.env
```

Set the same project ID in both files:

| Variable | Used by | Value |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | Astro build | Your Sanity project ID |
| `PUBLIC_SANITY_DATASET` | Astro build | `production` |
| `SANITY_STUDIO_PROJECT_ID` | Studio | The same Sanity project ID |
| `SANITY_STUDIO_DATASET` | Studio | `production` |

The Astro API version is explicitly pinned to `2026-03-01` in `astro.config.mjs`. The public dataset needs to allow published-content reads; no frontend API token is configured or exposed. If the project uses a private dataset, add a server-only read token to the build environment later and keep it out of every `PUBLIC_` variable and Studio config.

## Install and run

Install the Astro app and Studio dependencies separately:

```sh
npm install
npm --prefix studio install
```

Run the Astro site with `npm run dev`. Run Sanity Studio with `npm run studio:dev` (port 3333 by default). The root install uses `legacy-peer-deps` because the frontend fetches through the official `@sanity/astro` client and does not embed the React-based Studio; the Studio's dependencies are isolated in `studio/`.

## Content models and editing

The Studio schemas are in `studio/schemaTypes/`:

- **Profile** — one fixed-ID document (`profile`) for your name, introduction, biography, title, location, email, optional profile image, and social links.
- **Site settings** — one fixed-ID document (`siteSettings`) for contact details, footer text, availability, and social links.
- **Photography collections** — ordered collection descriptions and optional cover photos, with optional Lightroom album and embed URLs. This does not import or extract photographs from Lightroom.
- **Work experience** — roles, company names, dates, descriptions, ordering, and current-position flag.
- **Case studies** — title, slug, short description, detailed rich text, optional cover/date, order, and a publish toggle.

In Sanity Studio, create the Profile and Site settings singleton entries first, then add collections, work experience, and case studies as needed. Case studies appear on the Work page only after their Sanity `Published` field is enabled. Photography collection documents are shown when published and the existing local photo viewer remains unchanged.

If Sanity is not configured, empty, or unreachable during a build, the site uses its existing local data. When a public dataset has content, Astro fetches it at build time and creates static HTML. After editing or publishing content, run `npm run build` and deploy the result; no webhook or automatic publishing is configured.

## Deployment

### Netlify website

`netlify.toml` sets the static build command, `dist` publish directory, and Node version. Add `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET=production` in Netlify's environment variables before deploying. Keep tokens out of these public variables.

### Sanity-hosted Studio

After setting the Studio environment variables, log in from the Studio directory with `npx sanity login`. Then run from the repository root:

```sh
npm run studio:build
npm run studio:deploy
```

The first deployment prompts for a unique `*.sanity.studio` hostname. No hostname, project ID, deployment token, or webhook is preconfigured. For an unattended Studio deployment later, Sanity requires a secret `SANITY_AUTH_TOKEN`; it is not needed for the local `sanity login` workflow.
