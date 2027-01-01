# Project context

This file reflects repository and connected-service status verified through 2026-12-29. Repository code, Git history, Sanity dataset queries, webhook delivery logs, and GitHub Actions runs are authoritative for implementation status; unverified owner-reported details are labeled.

## Purpose and design direction

The site is Harsh Parashar's personal website, presenting product thinking, professional identity, and photography. The About content describes a design background and current Product Manager title. The site is intended to feel editorial, cinematic, and personal rather than like a generic portfolio or corporate résumé.

Preserve its existing typography pairing (clean sans serif with expressive italic serif), muted earthy palette, whitespace, photography-led composition, and restrained movement. Avoid redesigns, decorative excess, generic cards, and copy that invents personal or professional details. Photography remains prominent, and local image assets and Lightroom behavior should be preserved.

Current visible copy verified in code includes the home headline “Looking closer. Making meaning.” and About headline “I like to look twice.” The design tokens and global typography are in `src/layouts/SiteLayout.astro`; visual styling is otherwise written in plain CSS in Astro pages and components.

## Architecture and routes

### Public website

- Astro generates static output (`output: 'static'` in `astro.config.mjs`).
- The public routes are `/` (`src/pages/index.astro`), `/photography/`, `/about/`, `/work/`, and static `/work/[slug]/` case-study detail pages generated from published Sanity documents.
- `src/layouts/SiteLayout.astro` provides document metadata, global CSS variables and styles, Astro `ClientRouter` transitions, reduced-motion rules, reveal behavior, and browser lifecycle setup.
- Shared components in `src/components/` are `SiteNav.astro`, `SiteFooter.astro`, `LightroomSlideshow.astro`, `PhotoPreview.astro`, `PhotoViewer.astro`, and `PhotographyCollections.astro`.
- The public site uses Astro components and plain CSS. Root `package.json` has no Tailwind or React dependency.
- Netlify configuration exists in `netlify.toml` (`npm run build`, `dist`, Node `22.23.4`). A production Netlify deployment or domain connection is not verified by repository configuration.

### Local content and imagery

Local content modules are in `src/data/`: `about.ts`, `site.ts`, `photography.ts`, `lightroom.ts`, and `work.ts`. Static image assets are in `public/images/optimized/`; original photography is retained in `public/images/photography/`.

Some content already has Sanity-backed alternatives, while page structure and much editorial copy remain in the Astro files:

- Home: hero image and alternative text, selected photography metadata, section headings and product copy (`src/pages/index.astro`, `src/data/site.ts`). Profile and site settings are passed from CMS accessors where available.
- Photography: page introduction and editorial copy (`src/pages/photography.astro`); local preview image paths, alt text, captions, dimensions, and layout (`src/data/photography.ts`); configured shared album and embed URLs (`src/data/lightroom.ts`). Optional Sanity collection cards are rendered by `PhotographyCollections.astro`.
- About: local profile fallback and observations (`src/data/about.ts`), page headings and supporting narrative (`src/pages/about.astro`). Profile/settings values can come from Sanity.
- Work: page's approach and journey copy (`src/pages/work.astro`); local current-role fallback and empty selected-project/milestone arrays (`src/data/work.ts`). Verified LinkedIn work history is available as local fallback content; published Sanity work experience takes precedence when present. Sanity case studies are rendered by the page; published case studies with slugs also generate detail routes in `src/pages/work/[slug].astro`.
- Site-wide contact and social fallbacks are in `src/data/site.ts`; navigation labels/routes and SEO descriptions are currently code-level presentation/configuration.

These locations describe the current implementation, not a requirement to move all copy into CMS. Keep visual structure, interaction logic, and navigation presentation in code unless a future requirement says otherwise.

## Existing interactions

Implementation is present in the current code:

- Astro `ClientRouter` and root view-transition CSS provide page navigation transitions.
- `SiteLayout.astro` implements `IntersectionObserver` reveal/stagger behavior and CSS view-timeline parallax for supported desktop browsers; global CSS includes reduced-motion handling.
- `PhotoViewer.astro` uses the native `<dialog>` element, local photo data, previous/next controls, arrow-key handling, touch-swipe navigation, background scroll locking, and focus restoration.
- Navigation, links, images, and buttons include CSS hover/focus/active feedback.
- The Lightroom slideshow is a separate iframe with a direct album-link fallback. Its current frame is responsive by aspect ratio and minimum height.

These are code-level implementation claims; browser-wide behavior should still be regression-tested after relevant changes. The supplied handover reports owner manual testing of interactions, but that historical report is not a fresh automated browser test.

## Dependencies and commands

Root `package.json` declares:

- `astro`: `^7.4.12`
- `@sanity/astro`: `^3.6.2`
- `@sanity/client`: `^8.17.0`
- `vite` (dev dependency): `^8.3.8`
- Node engine: `>=22.23.4`

Studio dependencies are separately declared in `studio/package.json`: Sanity `^5.31.2`, React and React DOM `^19.2.3`, and styled-components `^6.1.19`. These are Studio dependencies; the public Astro app does not use React.

Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run studio:dev`, `npm run studio:build`, and `npm run studio:deploy`. The dev-server background command and its status/log/stop commands are in root `AGENTS.md`.

## CMS and integrations

### Sanity implementation status

The separate Sanity Studio is in `studio/`, with `sanity.config.ts`, `sanity.cli.ts`, and schemas in `studio/schemaTypes/` for Profile, Photography Collection, Work Experience, Case Study, Site Settings, and the reusable social-link object.

The current schemas define:

- **Profile:** name, short introduction, full biography, current title, location, email, optional profile photograph with alt text, and social links.
- **Photography Collection:** title, slug, description, optional cover photograph with alt text, Lightroom shared/embed URLs, display order, and featured flag.
- **Work Experience:** company, role, start/end dates, description, display order, and current-position flag.
- **Case Study:** title, slug, short description, detailed content, optional cover image, optional project date, display order, and published flag.
- **Site Settings:** contact email, social links, footer description, and availability message.
- **Social link object:** label and URL, reused by Profile and Site Settings.

The official `@sanity/astro` integration is conditionally enabled in `astro.config.mjs` if `PUBLIC_SANITY_PROJECT_ID` is configured. Dataset defaults to `production`; API version is explicitly `2026-03-01`; output remains static. `src/lib/cms.ts` contains published-content GROQ queries, mapping, and local fallback logic. Without a configured project ID, `sanity:client` resolves to `src/lib/sanity-client-fallback.ts`. Missing or failed Sanity data falls back to local data where defined and empty arrays for optional collections/experience/case studies.

The Sanity project **Harsh Personal Website** (`f6fvrwi7`) is in the owner's `HarshParashar1` organization, with the `production` dataset. The public project ID is configured as a non-secret default in Astro and Studio and is also present in both environment examples. The local Studio schema is authoritative and was deployed to [harsh-personal-website.sanity.studio](https://harsh-personal-website.sanity.studio/). The CLI deployment app ID is recorded at the top-level `deployment.appId` in `studio/sanity.cli.ts`. The Work Experience schema stores validated `YYYY-MM` strings for start/end months; the hosted schema was directly queried and confirmed after redeployment. The Studio browser initially showed stale date inputs until its site data was cleared.

The published `production` dataset currently contains eleven documents: fixed-ID `profile` and `siteSettings` documents, five `workExperience` records, and four `photographyCollection` records. The photography collections are Places & Perspectives (`places-perspectives`), People & Moments (`people-moments`), The Living World (`the-living-world`), and Light & After Hours (`light-after-hours`). Each has a published cover image uploaded to Sanity and a concise editorial description. The four collections are ordered 0–3 and featured. They are editorial groupings, not separate Lightroom albums. The five records cover Knowmax (Product Manager and Product Designer), Hanyang University, Demeter Commerce Private Limited, and Montage — The Photography Club, IIT Guwahati. Work dates retain month precision. Optional full biography, footer description, and availability fields were intentionally left blank and were not overwritten.

A Sanity webhook named **Trigger website rebuild** is enabled for the `production` dataset. It filters to `profile`, `siteSettings`, `photographyCollection`, `workExperience`, and `caseStudy`; create/update/delete events trigger it, while drafts and versions are excluded. It POSTs a `{ ref: main }` projection to the GitHub Actions `workflow_dispatch` endpoint. Its Authorization token is stored only in Sanity's webhook configuration and must never be copied into repository files or chat. A real publish test returned HTTP 204 and triggered workflow run [48630774075](https://github.com/HarshParashar1/HarshParashar1.github.io/actions/runs/48630774075), which completed successfully. Published Sanity edits now automatically request a new static Astro build and GitHub Pages deployment.

The published dataset has been queried and verified. The four photography collection documents and their image assets resolve correctly. Profile, Site Settings, five Work Experience records, and four Photography Collection records are published.

Environment variables currently documented:

| Variable | Use |
| --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | Astro integration project ID. |
| `PUBLIC_SANITY_DATASET` | Astro dataset; defaults to `production`. |
| `SANITY_STUDIO_PROJECT_ID` | Studio project ID. |
| `SANITY_STUDIO_DATASET` | Studio dataset; defaults to `production`. |

The public dataset must permit published reads for the current token-free build path. Do not put private credentials in `PUBLIC_` variables or client-side code. If private-dataset access becomes necessary, decide on a server/build-only secret path before implementing it.

### Lightroom

The owner has one shared Lightroom archive: `https://adobe.ly/3XO4Dnh`, with existing embed share ID `544f7b17465c49ecb4153c69976f38b3`. The Photography page now presents four editorial collections: Places & Perspectives, People & Moments, The Living World, and Light & After Hours. Their cover images are stored in Sanity. These are website groupings only; all photography remains in the one shared Lightroom archive. The four cards do not imply four separate Lightroom albums.

Adobe Lightroom remains the photography archive/source of truth. The current shared album and embed URLs are stored in `src/data/lightroom.ts`; collection schemas allow future collection-specific album/embed links. The slideshow remains isolated from the local-photo viewer. The owner-provided browser screenshot from 2026-12-29 shows the embedded slideshow area rendering as a blank dark rectangle. The direct album link is present and remains the fallback. Adobe's current Lightroom help documents an official embed-code option in the Share & Invite panel; the existing manually constructed iframe URL has not yet been compared with the current owner-generated embed code. Treat iframe rendering as unresolved until visually verified in a real browser. Do not infer success from HTTP status alone.

### GitHub Pages, Netlify and domain

GitHub Pages is the verified production deployment target. The repository uses `.github/workflows/deploy-pages.yml` to build Astro and deploy the `dist/` artifact; a deployment on 2026-12-04 completed successfully. Repository Settings → Pages should remain set to **GitHub Actions**. The separate `.github/workflows/site-build.yml` validates builds on pushes and pull requests.

`netlify.toml` remains in the repository as optional configuration, but Netlify is not the verified production host and should not be described as the active deployment. The handover names `harshparashar.com` and reports that it was purchased through Google and later moved to Squarespace, with a historical renewal estimate around ₹2,400/year beginning in February. Those registrar and billing details are not verified by this repository and may be stale; current ownership, DNS, billing, and connection status need external verification before action.

## Current repository and Git status

The repository main branch includes the Sanity project integration, hosted Studio configuration, webhook automation, four photography collection documents (in the live dataset), and the local CMS-fetch fix merged in PR #11 (`779e2492d08e97ff4fa34b5232bf61311f62821d`). The owner's local working-tree state is not observable through GitHub; always run `git status` locally before changing files and preserve any uncommitted work.

Verified recent Git history appears in `CHANGELOG.md`. In particular, `106281a` is the verified “Initial editorial homepage” commit; `0f730a5` is “Checkpoint confirmed contact links.”

## Status and roadmap

**Implemented in code:** four primary Astro routes plus generated case-study detail routes; editorial design and responsive CSS; local photography and fullscreen viewer; Lightroom iframe plus direct fallback; Astro transitions and lightweight interaction system; Sanity Studio schemas/configuration; Astro Sanity integration/accessors and local fallbacks; GitHub Pages build/deployment workflow.

**Verified:** Sanity project and `production` dataset; hosted Studio and deployed schemas; eleven published CMS documents (Profile, Site Settings, five Work Experience records, four Photography Collections); four published collection cover assets; successful Sanity webhook delivery; webhook-triggered GitHub Actions build and Pages deployment; local CMS fetch fix merged and deployed in PR #11. The owner confirmed the four collections appear in local development after pulling `main`. **Still to verify or complete:** production visual QA of all routes and responsive states; Lightroom iframe rendering in a real browser; custom-domain/DNS status; public, shareable case-study content. Netlify remains optional/inactive.

Next incremental milestones:

1. Resolve and visually verify the Lightroom embed using the current owner-generated embed code; keep the single shared album and direct-link fallback.
2. Run live browser QA across Home, Photography, About, and Work at desktop and mobile widths; check the published Work timeline and navigation/viewer interactions.
3. Verify `harshparashar.com` registrar, DNS, and custom-domain connection before changing domain settings.
4. Add only public, verified case-study details when the owner supplies them. Do not invent projects, outcomes, or metrics.

The owner has said that additional work details can be supplied later; do not make up employer, dates, qualifications, achievements, projects, or responsibilities.


## Verified profile content checkpoint — 2026-12-04

The owner's logged-in LinkedIn profile was read through the connected browser on 2026-12-04. The public-site copy and local fallback now use the preferred title **Product Manager** (not the internal LinkedIn title wording). Verified experience includes Knowmax (Product Manager, Jul 2026–present; Product Designer, Jul 2024–Jul 2026), Hanyang University (Research Intern, May–Jul 2023), Demeter Commerce Private Limited (Design Intern, Mar–May 2023), and Montage — The Photography Club, IIT Guwahati (Head of Design, May 2022–Apr 2023). Month-level dates are retained because the profile does not provide exact days. The current Product Manager description is based on the profile's stated work across product strategy/roadmap, AI capabilities, third-party integrations, enterprise migrations, and cross-functional delivery. The local work-history fallback is in `src/data/work.ts`; published Sanity experience takes precedence when documents exist. No case studies or measurable outcomes have been invented.

The About fallback now reflects the verified design-to-product path, Knowmax context, and photography practice. LinkedIn remains a source for profile facts, not a reason to reproduce the entire résumé verbatim.


## 2026-12-29 — Photography collections and local Sanity fetch

Four editorial Photography collections were created and published in Sanity with original cover images: Places & Perspectives, People & Moments, The Living World, and Light & After Hours. The website continues to use one shared Lightroom album as the complete archive; collection cards are editorial groupings and do not represent separate Lightroom albums. The Sanity publish webhook triggered the GitHub Pages deployment successfully.

The owner found that local Astro development still displayed the temporary single-album fallback. `fetchPublished` in `src/lib/cms.ts` had an unnecessary `PUBLIC_SANITY_PROJECT_ID` guard even though `astro.config.mjs` already configures the Sanity client with the project default. PR #11 removed that guard. The Astro build and GitHub Pages deployment both passed; the owner confirmed all four collections appeared locally after pulling `main` and restarting Astro.

The Lightroom iframe remains a known unresolved issue: the owner's latest browser screenshot showed a blank dark embed area. Adobe's current help describes copying an official embed code from Share & Invite. The next task is to compare that current embed code with the existing manually constructed URL and verify actual browser rendering.


## Production verification checkpoint — 2027-01-01

This checkpoint supersedes the earlier 2026-12-29 statements that the Lightroom embed was unresolved. PR #13 (`716305e3a985e73101dc5222303db314f6e1f53a`) merged as `4e8b2388015fa53c70ad306e7ebf1a79ef0c1ead`. It changed the iframe wrapper to match Adobe's supplied `.lr_embed` structure while retaining the existing share URL and direct-album fallback. The GitHub Pages production build and deployment both completed successfully on 2027-01-01 (workflow run `53125138041`); the owner subsequently confirmed that the live site and Lightroom slideshow work on a phone. Treat mobile production rendering and the Lightroom slideshow as owner-verified. Desktop visual QA and a full route-by-route accessibility/interaction regression remain outstanding; do not describe those as completed based only on a mobile check.

A fresh published Sanity query on 2027-01-01 returned eleven documents: Profile, Site Settings, five Work Experience records, and four Photography Collections. The Profile publishes the title `Product Manager`. A separate query returned zero published Case Study documents. Do not add placeholder case studies or invent outcomes. Site Settings exists but its queried optional title/domain/SEO/Lightroom URL fields are empty; current page fallbacks remain relevant.

The repository root has no `CNAME` file. The GitHub Pages custom-domain configuration could not be read through the available repository connector, and the public registrar/DNS state has not been authoritatively established. The status of `harshparashar.com` therefore remains unverified. Do not change DNS, nameservers, email records, or billing until the active registrar and authoritative DNS provider are confirmed in the owner's account.

Current status: production deployment and mobile Lightroom rendering verified; published CMS content verified; desktop/full-site QA, custom-domain connection, and public case-study content remain open. The case-study content item is intentionally waiting on owner-supplied, shareable facts rather than a technical blocker.


## 2027-01-01 — Custom domain and Pages recovery

- Added root `CNAME` for `harshparashar.com` in PR #15 (`ffdec875526be646a099f9368beb6de4afa6ebd6`). GitHub Pages custom-domain setting was also configured manually by the owner.
- Owner configured the four GitHub Pages apex A records and `www` CNAME in Squarespace DNS, preserving existing domain-connect and Google verification records.
- GitHub Pages reported successful DNS validation and subsequently enabled Enforce HTTPS.
- Initial deployment workflow run `53128520828` reported success, but all site URLs still served GitHub's 404. The published Pages artifact was inspected and contained root `index.html` and expected route/assets.
- Reran the deployment job (workflow run `53128520828`, attempt 2). It completed successfully; owner confirmed `https://harshparashar.com` then served the site and the alternate URLs redirected to the apex.
- Owner confirmed desktop and mobile QA. Custom-domain migration is operational; no further DNS changes are required for this incident.


## Production status update — 2027-01-01 (supersedes earlier checkpoint)

The custom-domain migration is complete and owner-verified. Production is `https://harshparashar.com`; the owner configured GitHub Pages' custom domain and Squarespace DNS, GitHub DNS validation passed, Enforce HTTPS is enabled, and the owner confirmed the apex and alternate URLs resolve/redirect correctly. Desktop and mobile QA were confirmed by the owner, including the Lightroom slideshow on mobile. The earlier statements in this file that the custom domain was unverified and desktop QA remained outstanding are historical checkpoints, not current status. No further DNS changes are required.

SEO foundations were added in PR #17 and merged as commit `9a4aa7a2100d19a791fd008d7b2c7c96ef9d3847`. The change sets Astro's canonical site origin, adds canonical URL plus Open Graph/Twitter metadata in the shared layout, generates `/sitemap.xml` for static routes and published case studies, and adds `/robots.txt` with the sitemap pointer. PR build run `53135904558` passed; post-merge Site build run `53143078061` and GitHub Pages deployment run `53143078086` both completed successfully. The public sitemap/robots endpoint contents have not yet been independently verified through an HTTP-capable browser in this session; do not overstate that check.

Sanity remains at eleven published documents (Profile, Site Settings, five Work Experience, four Photography Collections) with zero published Case Studies in the latest verified query. No case-study placeholders should be created. Site Settings schema supports only `contactEmail`, `socialLinks`, `footerDescription`, and `availabilityMessage`; do not attempt to populate unsupported SEO/domain/Lightroom fields. Local fallback values remain in use for the two optional footer fields.

Current next work: decide whether to add privacy-conscious analytics and which provider, then consider structured data only where factual details are grounded. Search Console submission requires the owner's Google account action. Public case-study content still depends on verified, shareable details supplied by the owner.


## 2027-01-01 — Google Analytics 4 integration

- Added optional GA4 support to the shared layout using Google's official `gtag.js`, with no additional npm dependency.
- GA4 loads only when `PUBLIC_GOOGLE_ANALYTICS_ID` is configured. Automatic page-view sending is disabled and page views are emitted on Astro's `astro:page-load` event so client-side route transitions are measured.
- Added the empty variable to `.env.example`. A real Measurement ID has not yet been supplied; production tracking remains disabled until the owner creates a GA4 web data stream and configures the GitHub Actions repository variable.


## GA4 activation — 2027-01-01

The owner supplied the existing Google Analytics 4 Measurement ID `G-8105TV42QY`, previously used with the domain's Adobe Portfolio site. The shared layout now uses this ID as its default while still allowing `PUBLIC_GOOGLE_ANALYTICS_ID` to override it at build time. Because a GA4 Measurement ID is public client-side configuration (not an authentication secret), it is safe to appear in the generated page source. New website page views will be recorded in the same GA4 property/data stream, alongside historical data already held there. Use the Hostname dimension to distinguish traffic by host if reports include other hostnames. Production activation is pending this commit's deployment and live verification.


## 2027-01-01 — Personal website replacement direction

The owner confirmed that this site is replacing the older Adobe Portfolio site as the primary personal website. The old photography landing page is redundant with the Photography page and Lightroom archive; the old About/contact content is being consolidated into About; the old résumé is being replaced by the Work page. Design projects remain on Behance and should be available only through a secondary archive link, not the main navigation. The agreed primary navigation is Home, Photography, About, and Work.

The owner confirmed three public social profiles for the new site: personal Instagram (`https://www.instagram.com/_harshparashar_/`), photography Instagram (`https://www.instagram.com/somewherebyharsh/`), and LinkedIn (`https://www.linkedin.com/in/harshparashar1/`). The exact Behance profile URL is not yet established.

The owner supplied an award notice for Wiki Loves Monuments 2023 in India. The official Wikimedia Commons winners page lists photographer Harsh7284 for Mighty Humayun's Tomb in second place and Tomb of Isa Khan in Humayun Tomb Complex in tenth place. Both entries are linked from the About page. The owner's notice states that both photographs advanced to the international competition; no international placement is claimed. Official results: https://commons.wikimedia.org/wiki/Commons:Wiki_Loves_Monuments_2023_in_India/Winners.

The Work page now includes the verified Bachelor of Design qualification from IIT Guwahati (2020–2024). Product case studies remain pending the owner's separate research handoff from Claude; do not create placeholders or infer outcomes.


## 2027-01-01 — Case-study dossier and profile corrections

The owner supplied Personal Website Case Studies (DRAFT).md. Follow its copy and privacy rules: first-person, plain language; no invented claims, client names, colleague names, pricing, internal links, AI vendors, scoring formulas, or real product screenshots. Any visual product screens must be redrawn with invented sample content and labelled “Illustrative”. Keep all [ADD: ...] metrics out of public copy until supplied. Content Health must not be published until the feature is live. AI Simulator is described as live with customer pilots under way; Smart Blocks is described as released December 2026.

The owner explicitly rejected responsibility for completed enterprise client migrations. Remove that claim from all About and Work copy and from the published Sanity Knowmax Product Manager work-experience description. Retain accurate responsibilities from the dossier: product strategy, roadmap, AI features, third-party integrations, and relevant product/design delivery work.

The owner confirmed Behance profile https://www.behance.net/harshparashar1. It is a secondary archive link only; keep design work out of the primary navigation. Instagram, LinkedIn, and Behance marks should appear with text labels in shared social areas.

The homepage “A little more about me” CTA must navigate to /about/, not the homepage Work section. The school name is not yet confirmed; do not invent it. IIT Guwahati Bachelor of Design remains on Work.


The first public case-study content from the dossier is AI Simulator. It is published in Sanity and generates /work/ai-simulator/. The short Smart Blocks project is presented on the Work overview only, with no separate detail route. Content Health remains unpublished until the owner confirms the feature is live. The homepage CTA, social icons, Behance link, and migration-claim correction are included in the current feature branch pending CI and merge.


The About page now includes St. Xavier School, Delhi (Science) and the following owner-confirmed activities: Vice President, Abacus Club (Computer Science); Associate Editor, Xavier Times Magazine; Student Council Prefect. Do not show attendance years. This entry is personal history and should sit separately from the IIT Guwahati degree on Work.


## 2027-01-02 — Case studies and remaining content pass

Content Health and AI Simulator are both published Sanity case studies, ordered Content Health first. Content Health is labelled as planned for January 2027, based on the owner's confirmation that the feature is going live this month. AI Simulator remains described as live with customer pilots under way. Both pages show dossier-backed role, scope and status details plus original CSS-built illustrative concepts using invented sample content. No adoption, performance, or customer metrics are fabricated; the dossier's [ADD] placeholders are omitted. Smart Blocks remains a short Work-page project.

The local About fallback no longer claims enterprise client migrations, and the About copy now reads “a Product Manager”. Work-page section numbering has been corrected. Case-study visuals are generated in the shared dynamic route and remain responsive.


The Work page links to the owner's complete CV hosted in Google Drive from the Education section. Use the owner-provided URL; do not copy the CV into the repository unless requested.


## Career positioning and photography recognition (2027-01-02)

The owner's international Product Manager search prioritises East Asia, with Product Manager, AI Product Manager, and Platform/B2B SaaS roles in scope. Seniority is flexible and should be calibrated to actual role scope rather than title alone. Positioning should emphasise the design-to-product transition, current Product Manager role at Knowmax, AI-enabled enterprise knowledge products, platform capabilities, and hands-on product delivery. Do not imply ML engineering expertise or invent business outcomes.

The Photography page now includes a concise Wiki Loves Monuments 2023 India recognition feature, in addition to the fuller recognition section on About. It links both Commons file pages and the official national winners page. Preserve the restrained editorial treatment and photography-first hierarchy.

Social icon marks for Instagram, LinkedIn, and Behance are already implemented in About and the shared footer. The St. Xavier School, Delhi section is already implemented on About; attendance years are intentionally omitted. Behance remains a secondary archive link, not primary navigation.
