# Harsh Parashar — personal website

The public website is an Astro static site deployed to GitHub Pages through GitHub Actions. Sanity Studio lives in the separate `studio/` directory and is deployed to Sanity's hosted Studio service. Published Sanity content is fetched during Astro's build; existing local content remains the fallback until a matching published document is available.

## Sanity environment

The Sanity project is **Harsh Personal Website** (`f6fvrwi7`) in the `HarshParashar1` organization, with the `production` dataset. The public project ID is configured as a safe default in the app and Studio; environment variables can override it. Local `.env` files remain untracked.

```sh
cp .env.example .env
cp studio/.env.example studio/.env
```

The examples are already populated with the project ID. Keep the same project ID and dataset in both files:

| Variable | Used by | Value |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | Astro build | Your Sanity project ID |
| `PUBLIC_SANITY_DATASET` | Astro build | `production` |
| `SANITY_STUDIO_PROJECT_ID` | Studio | The same Sanity project ID |
| `SANITY_STUDIO_DATASET` | Studio | `production` |

The Astro API version is explicitly pinned to `2026-03-01` in `astro.config.mjs`. The public dataset needs to allow published-content reads; no frontend API token is configured or exposed. If the project uses a private dataset, add a server-only read token to the GitHub Actions build environment and keep it out of every `PUBLIC_` variable and Studio config.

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

If Sanity is not configured, empty, or unreachable during a build, the site uses its existing local data. When a public dataset has content, Astro fetches it at build time and creates static HTML. After editing or publishing content, trigger a new GitHub Pages deployment; no Sanity webhook or automatic publishing is configured yet.

## Deployment

### Public website — GitHub Pages

The production deployment is GitHub Pages using the **GitHub Actions** source. The workflow is `.github/workflows/deploy-pages.yml`: it installs dependencies, runs `npm run build`, uploads `dist/`, and deploys the Pages artifact. The separate `.github/workflows/site-build.yml` workflow validates pull requests and pushes.

The public project ID is a non-secret build setting and is configured as a source default, so GitHub Actions can build with Sanity enabled without a repository secret or variable. If private-dataset access is required, use a GitHub Actions secret for a server-only token; never expose it through a `PUBLIC_` variable. Keep repository Settings → Pages → Build and deployment → Source set to **GitHub Actions**. Do not use the legacy branch-based Jekyll publisher.

`netlify.toml` is retained as an optional deployment configuration only. Netlify is not the verified production host and should not be used as the source of truth for deployment instructions.

### Sanity-hosted Studio

The project has been created and its `production` dataset initialized. The local Studio schema remains the source of truth in `studio/schemaTypes/`. From the repository root, install Studio dependencies if needed, then run `npm run studio:dev` to verify the connection. Log in with `npx sanity login` from the Studio directory before deploying:

```sh
npm run studio:build
npm run studio:deploy
```

The Studio is deployed at [harsh-personal-website.sanity.studio](https://harsh-personal-website.sanity.studio/). Its Sanity deployment app ID is recorded in `studio/sanity.cli.ts`, so subsequent deployments should not need to prompt for it. Authenticate locally with `npx sanity login` from `studio/`, then run the root scripts `npm run studio:build` and `npm run studio:deploy`. For unattended deployment later, use a secret `SANITY_AUTH_TOKEN`; never commit or expose it.
