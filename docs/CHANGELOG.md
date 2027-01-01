# Changelog

Chronological record of repository milestones. Commit hashes, subjects, and dates below are taken from `git log` as inspected on 2026-11-28. Summaries are limited to verified commit subjects, current-source facts, and owner-reported history clearly marked as such. Do not infer dates or completed work from a plan or request.

## 2026-11-15 — Initial Astro project

- Commit `a96fe26`: `Initial commit from Astro`.

## 2026-11-15 — Initial editorial homepage

- Commit `106281a`: `Initial editorial homepage`.
- This is the verified commit for the initial homepage milestone.

## 2026-11-15 — Responsive photography layout

- Commit `831f5c0`: `Refine responsive photography layout`.

## 2026-11-15 — Personal photography on homepage

- Commit `08579a4`: `Integrate personal photography into homepage`.

## 2026-11-15 — Editorial photography page

- Commit `dbb618f`: `Build editorial photography page`.

## 2026-11-25 — Photography source-image checkpoint

- Commit `7cdead3`: `Checkpoint existing photography source images`.

## 2026-11-26 — Core pages

- Commit `4e558c9`: `Build personal website core pages`.
- The current source contains Home, Photography, About, and Work routes; the commit subject records the milestone, while exact scope belongs to its Git diff.

## 2026-11-26 — Contact-links checkpoint

- Commit `0f730a5`: `Checkpoint confirmed contact links`.
- This resolves a discrepancy in the supplied handover: it associated this hash with “Initial editorial homepage,” but `git log` assigns that message to `106281a`.

## 2026-11-27 — Content and integration refinement

- Commit `6439d2c`: `Refine website content and integrations`.
- The handover reports content cleanup, contact-link refinement, a warm hero treatment, and a Lightroom embed fallback. The Lightroom iframe's actual rendering is not verified by source code or the commit subject; see `PROJECT_CONTEXT.md`.

## 2026-11-27 — Editorial interactions and transitions

- Commit `3f12259`: `Introduce editorial interactions and transitions`.
- Current source verifies Astro `ClientRouter`, reduced-motion-aware reveals/parallax, and the local-photo dialog viewer. The handover reports manual interaction checks by the owner; this is not equivalent to fresh automated browser testing.

## 2026-11-28 — Documentation and CMS working-tree snapshot

- The CMS-related code/configuration and documentation changes were present as uncommitted working-tree changes at inspection. This is a status snapshot, not a Git commit or a claim that a live Sanity project has been connected.
- A production Astro build was run during the preceding documentation task and generated all four routes. No build was run as part of the current documentation merge.

## 2026-12-04 — Build checks and case-study pages

- Added a GitHub Actions workflow for the root Astro production build on pushes and pull requests targeting `main`.
- Added static `/work/[slug]/` case-study routes for published Sanity case studies, including cover imagery and basic Portable Text paragraph, heading, emphasis, quote, and inline-image rendering.
- Linked published case studies from the Work overview.
- GitHub source changes were committed on a feature branch and opened as PR #1. The GitHub Actions result and a fresh local build remain unverified.

## 2026-12-04 — Rich-text list rendering

- Extended the case-study content renderer to display ordered and bulleted lists from Sanity Portable Text.
- Added semantic list markup and restrained styling consistent with the existing case-study typography.

## Future entry format

```md
## YYYY-MM-DD — Concise summary

- Verified change and affected area.
- Checks run and their results.
- Commit: `hash` (if committed).
```

## 2026-12-04 — GitHub Pages deployment and case-study renderer fix

- Added a GitHub Actions deployment workflow that builds the Astro site and publishes the generated `dist/` artifact to GitHub Pages.
- Kept the existing pull-request build workflow as a separate verification step.
- Extracted Portable Text span formatting into a dedicated Astro component so JSX is rendered in an Astro template rather than inside frontmatter TypeScript.
- Case-study content now supports ordered and bulleted lists, heading levels, inline emphasis, code, blockquotes, and images.

**GitHub Pages setup:** In repository Settings → Pages → Build and deployment, set the source to **GitHub Actions**. The legacy branch-based Jekyll publisher attempts to parse `.astro` source files and must no longer be used.


## 2026-12-04 — Deployment documentation and launch QA checkpoint

- Corrected deployment documentation to identify GitHub Pages via GitHub Actions as the verified production host; retained Netlify configuration as optional/inactive.
- Documented the deployment workflow and the requirement to keep GitHub Pages source set to GitHub Actions.
- Confirmed source-level QA scope: Home, Photography, About, Work, shared layout, and photo viewer. Browser/device visual QA is still outstanding because no live browser session was available in this pass.
- Sanity remains unconnected: project ID and GitHub Actions environment variables are not configured. No credentials were present in the repository and none were fabricated.

- Corrected two homepage calls to action so the About and Photography links navigate to their dedicated pages rather than looping to sections on the homepage.


## 2026-12-04 — Temporary Lightroom archive presentation

- Added a single temporary Photography collection card using the existing main Lightroom album and an existing local photograph as its cover.
- This is a presentation fallback only; named collections remain deferred until the owner organizes them in Sanity.
- The existing embedded slideshow and direct Lightroom album link remain in place.


## 2026-12-04 — Verified profile and work-history content

- Read the owner's logged-in LinkedIn profile through the connected browser.
- Standardised the public professional title to “Product Manager” per the owner's explicit preference.
- Updated About copy using the verified design-to-product path and current Knowmax context.
- Added month-accurate local work-history fallback for Knowmax, Hanyang University, Demeter Commerce, and Montage. Published Sanity experience takes precedence when present; no exact days or unsupported achievements were invented.
- Updated the Work timeline to display month and year for both local month-level dates and Sanity date values.


## 2026-12-04 — Sanity project provisioned

- Created the Sanity project **Harsh Personal Website** (`f6fvrwi7`) in the owner's existing `HarshParashar1` organization.
- Initialized the `production` dataset and configured CORS for local Astro development (`http://localhost:4321`) and the GitHub Pages origin (`https://harshparashar1.github.io`).
- Configured the public project ID as a non-secret default in Astro and the standalone Studio, and populated both environment examples.
- Did not store or expose generated API tokens. The local Studio schema is still authoritative and still needs deployment from the Studio project; hosting and content population remain outstanding.


## 2026-12-04 — Sanity Studio deployed

- Authenticated to the owner's Sanity account using the local CLI; no token was added to the repository.
- Built the existing local Studio successfully and deployed all schemas (`1/1`) to Sanity's hosted Studio service.
- Hosted Studio: [harsh-personal-website.sanity.studio](https://harsh-personal-website.sanity.studio/).
- Sanity assigned deployment app ID `ra0px2epyur0i12p0yc0x2ny`; recorded it in `studio/sanity.cli.ts` to avoid a future prompt.
- Astro build and GitHub Pages deployment on main had already completed successfully after the Sanity project connection.
- Content documents have not yet been populated; verify the hosted Studio UI and then add Profile and Site Settings first.


## 2026-12-10 — Preserve month-level work dates in Sanity

- Updated the Work Experience schema to store start and end months as `YYYY-MM` strings instead of full calendar dates.
- Added month-format and chronological validation. This preserves the verified precision of the owner's work history without inventing day values.
- The schema change requires a Studio build and redeployment before month-level work records can be entered.
- Automated Studio build/deployment is not available in GitHub Actions; the owner must run the documented root scripts after syncing the merged change.


## 2026-12-10 — Sanity work-history migration and automatic deployment

- Updated the Work Experience schema to use validated YYYY-MM string fields and redeployed the hosted Studio. The hosted schema was inspected and confirmed to expose Start month and End month as strings; browser-side cached Studio assets initially showed stale date inputs and were resolved by clearing site data.
- Published five verified work-history records to the Sanity production dataset: Knowmax (Product Manager; Product Designer), Hanyang University (Research Intern), Demeter Commerce Private Limited (Design Intern), and Montage — The Photography Club, IIT Guwahati (Head of Design). Month-level precision was preserved.
- Confirmed the profile and siteSettings documents also exist in the published dataset. Their intentionally blank optional biography/footer/availability fields were left untouched.
- Corrected the Sanity CLI deployment configuration so deployment.appId is top-level in studio/sanity.cli.ts.
- Configured the Sanity webhook Trigger website rebuild for published website content changes. It sends a POST to the GitHub Actions workflow_dispatch endpoint with projection { ref: main }; drafts and versions are excluded.
- Verified webhook delivery returned HTTP 204 and triggered GitHub Pages workflow run 48630774075, which completed successfully.
- Verified the corresponding static build and GitHub Pages deployment succeeded.


## 2026-12-29 — Sanity photography collections published

- Published four editorial collections in the Sanity `production` dataset: Places & Perspectives, People & Moments, The Living World, and Light & After Hours.
- Uploaded and assigned the four original cover photographs to the corresponding collection documents.
- Kept the single Lightroom shared album as the complete archive; the collection cards are editorial groupings, not separate Lightroom albums.
- Verified all four published documents and their cover asset URLs resolve from Sanity.
- The existing Sanity webhook triggered GitHub Pages deployment run `52577873320`, which completed successfully.

## 2026-12-29 — Fix local Sanity collection fetching

- Removed the redundant `PUBLIC_SANITY_PROJECT_ID` guard from `fetchPublished` in `src/lib/cms.ts`. The Astro config already supplies the Sanity project ID, so the guard incorrectly forced local development to render fallback content when the environment variable was absent.
- Merged as PR #11, commit `779e2492d08e97ff4fa34b5232bf61311f62821d`.
- Astro build run `52584366031` and GitHub Pages deployment run `52584365865` both completed successfully.
- Owner confirmed the four collections appeared in local development after pulling `main` and restarting Astro.

## 2026-12-29 — Lightroom embed follow-up

- The owner's latest Photography page screenshot shows the Lightroom iframe as a blank dark area. The direct album link remains available.
- Current Adobe Lightroom help documents an official embed-code option in the Share & Invite panel. The existing manually constructed iframe URL has not yet been compared against the owner-generated embed code; browser rendering remains unresolved.


## 2027-01-01 — Lightroom embed and production verification

- Merged PR #13 (`4e8b2388015fa53c70ad306e7ebf1a79ef0c1ead`) to match Adobe's supplied `.lr_embed` iframe wrapper while preserving the existing shared album URL and direct-link fallback.
- GitHub Actions production build and GitHub Pages deployment completed successfully (workflow run [53125138041](https://github.com/HarshParashar1/HarshParashar1.github.io/actions/runs/53125138041)).
- Owner confirmed the live site and Lightroom slideshow render on a phone. This verifies the mobile production path; desktop and complete route-by-route visual QA remain outstanding.
- Re-queried the published Sanity dataset: eleven documents (Profile, Site Settings, five Work Experience, four Photography Collections); zero published Case Study documents. Profile title is Product Manager.
- Custom-domain status remains unverified. No root `CNAME` file is present in the repository, and GitHub Pages settings / authoritative DNS were not available for inspection. No DNS changes were made.


### D-019 — GitHub Pages custom domain and recovery

**Status:** Implemented and owner-verified on 2027-01-01.
**Decision:** Serve the Astro site from `https://harshparashar.com` using GitHub Pages with GitHub Actions as the deployment source. Keep the root `CNAME` file and the custom-domain setting in repository Pages settings. Apex DNS uses GitHub Pages A records; `www` uses a CNAME to `HarshParashar1.github.io`.
**Reason:** The owner selected the custom domain for the personal website. GitHub DNS validation and HTTPS provisioning completed. When a successful workflow deployment initially left Pages serving a 404, rerunning the deployment job restored service. The owner confirmed the production domain loaded and alternate URLs redirected to the apex. Do not change DNS as a response to that resolved incident.


## 2027-01-01 — SEO foundations and production deployment

- Merged PR #17 (`feat/seo-foundations`) as commit `9a4aa7a2100d19a791fd008d7b2c7c96ef9d3847` after its PR build passed (run `53135904558`).
- Set Astro's canonical site origin to `https://harshparashar.com`.
- Added canonical URLs and Open Graph/Twitter metadata in the shared site layout, using the existing optimized hero image for social previews.
- Added a prerendered `/sitemap.xml` covering static public routes and published Sanity case studies, plus `/robots.txt` pointing to the sitemap.
- Post-merge Site build run `53143078061` and GitHub Pages deployment run `53143078086` both completed successfully.
- Public sitemap/robots response bodies and live page-source metadata were not independently inspected in this session because the available HTTP retrieval paths could not access those endpoints. Treat deployment as verified, endpoint contents as not yet independently verified.
- Confirmed the production custom domain and desktop/mobile QA from the owner's earlier direct verification; no DNS changes were needed.


### D-021 — Use Google Analytics 4 for website analytics

**Status:** Implementation prepared; activation pending the owner's GA4 Measurement ID.
**Decision:** Use Google Analytics 4 via Google's official `gtag.js` with the Measurement ID supplied at build time through `PUBLIC_GOOGLE_ANALYTICS_ID`. Keep the integration optional, add no third-party package, and explicitly track page views on Astro's `astro:page-load` event to cover client-side navigation.
**Reason:** GA4 is the mainstream analytics standard and has broad reporting, documentation, and future familiarity. Keeping the ID in deployment configuration avoids hardcoding account-specific settings in source. Tracking remains off when the variable is empty.


## 2027-01-01 — Activate existing GA4 property

- Owner supplied Measurement ID `G-8105TV42QY`, already used by the domain's previous Adobe Portfolio website.
- Set it as the default GA4 ID in the shared layout, retaining the optional `PUBLIC_GOOGLE_ANALYTICS_ID` override. The ID is public website configuration, not a secret.
- New Astro website page views will feed the existing GA4 property, preserving its historical data. Use hostname reporting to distinguish visits by host where needed.
- Production activation remains pending successful deployment and verification.


## 2027-01-01 — Personal profile and photography recognition migration

- Added the owner's personal Instagram, photography Instagram, and LinkedIn profiles to the local social-link fallback.
- Added the verified Wiki Loves Monuments 2023 India recognition to About, linking both winning Wikimedia Commons photographs and the official national results.
- Added the verified Bachelor of Design education entry to Work.
- Design projects remain outside the primary navigation; a discreet Behance archive link awaits the owner's exact profile URL.


## 2027-01-01 — Social iconography and profile corrections

- Added Instagram, LinkedIn, and Behance marks to the About and shared footer social links, retaining readable labels and accessible names.
- Added the owner's Behance profile as a secondary archive link; it is not part of primary navigation.
- Removed the unverified enterprise client migration responsibility from local work-history and About fallback copy.
- Corrected the homepage About CTA destination to /about/.
- School details remain pending the owner's exact school name and attendance dates.


## 2027-01-01 — First dossier-backed product content

- Published the AI Simulator case study from the owner's supplied dossier, with no unsupported metrics or private client details.
- Added Smart Blocks as a short project on the Work overview, without creating a separate case-study route.
- Left Content Health unpublished pending confirmation that the feature is live.


## 2027-01-02 — School added to About

- Added St. Xavier School, Delhi to About with the Science stream and three verified school activities/leadership roles.
- Omitted attendance years at the owner's request.


## 2027-01-02 — Publish second case study and complete work-page content pass

- Published Content Health in Sanity after the owner confirmed it is going live in January 2027. Its page identifies the release as planned rather than implying it has already shipped.
- Reordered AI Simulator to second position in Sanity, placing Content Health first.
- Added dossier-backed role/scope/status facts and original CSS-built illustrative product concepts to both case-study pages. Visuals use invented sample content and are labelled Illustrative.
- Removed the unsupported enterprise client migrations claim from the local About fallback and corrected the About page article to “a Product Manager”.
- Corrected Work-page section numbering. No unverified adoption, performance, or customer metrics were added.


## 2027-01-02 — Add downloadable CV

- Added a direct link to the owner's Google Drive CV from the Work page's Education section. The document remains hosted in Drive; no duplicate asset is stored in the repository.


## 2027-01-02 — Feature photography recognition on Photography

- Added a restrained recognition section to the Photography page for the two Wiki Loves Monuments 2023 India national placements (2nd and 10th).
- Linked both original Wikimedia Commons photograph pages and the official national winners page.
- Kept the fuller recognition section on About; no unsupported international competition result or award detail was added.


## 2027-01-02 — Move CV link into Work page first fold

- Moved the existing “View complete CV” link from the Education section into the Work page hero, alongside the existing approach anchor.
- Preserved the existing Google Drive destination and external-link security attributes.
- Kept the Education section focused on education entries.


## 2027-01-02 — Project tracker and favicon

- Added a custom HP monogram SVG favicon using the site's existing charcoal, paper and terracotta palette.
- Added `docs/PROJECT_TRACKER.md` as the version-controlled source of truth for tasks, blockers, decisions and deferred work. A companion Excel workbook is provided as an editable working copy; it does not auto-sync with GitHub.


## 2027-01-02 — Refine favicon

- Replaced the initial favicon treatment with a clean white HP monogram on a fully transparent background, following the supplied logo reference.
- Removed the dark rounded-square treatment; no background shape or decorative texture is used.
