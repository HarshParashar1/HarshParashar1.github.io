# Decisions

Decision IDs are stable. The previous version had no IDs; this version assigns IDs to the existing decision topics and records additional accepted constraints. Status distinguishes owner-approved direction from implementation evidence. Future decisions should append new IDs rather than reuse or renumber these.

## Confirmed decisions

### D-001 — Astro for the public website

**Status:** Accepted; implemented.
**Decision:** Keep the public site in Astro with file-based routes and static generation.
**Reason:** It supports the content-led site and custom HTML/CSS/interactions without requiring a full client framework. Existing `astro.config.mjs` sets `output: 'static'`.

### D-002 — Plain CSS, no unnecessary frontend framework

**Status:** Accepted; implemented.
**Decision:** Use Astro components and plain CSS; do not add Tailwind or React to the public app for convenience.
**Reason:** The site needs direct control over editorial composition and styling, with a lightweight frontend. React is isolated to the separate Sanity Studio dependencies.

### D-003 — Native Astro page transitions

**Status:** Accepted; implemented.
**Decision:** Use Astro `ClientRouter` / View Transitions for navigation.
**Reason:** It provides the intended transition experience without a separate routing or animation dependency.

### D-004 — Restrained motion

**Status:** Accepted; implemented in part through CSS and small browser-native scripts.
**Decision:** Prefer existing CSS and native browser capabilities for transitions, reveals, parallax, and feedback. Respect `prefers-reduced-motion`; add an animation library only for a specific justified requirement.
**Reason:** Movement supports the editorial pacing but should not become decoration or add unnecessary weight.

### D-005 — Lightroom remains the photography archive

**Status:** Accepted; current code preserves local previews and an iframe integration.
**Decision:** Adobe Lightroom remains the primary photography library. Keep local source/optimized image assets and the Lightroom shared album/iframe separate. Do not migrate or extract the full Lightroom archive as part of ordinary site work.
**Reason:** The website presents selected work while Lightroom remains the owner's archive and editing workflow. The embed's actual slideshow rendering remains unresolved; preserve its direct-link fallback.

### D-006 — Separate Sanity Studio and Astro content client

**Status:** Accepted; hosted Studio, project connection, published documents, and build integration verified.
**Decision:** Keep Sanity Studio separately hosted in `studio/`; use the official Astro integration/client to read content during static generation. Do not embed Studio in the website.
**Reason:** CMS editing stays separate from the public site's presentation and runtime.

### D-007 — Preserve local content fallbacks

**Status:** Accepted; implemented in `src/lib/cms.ts` and the fallback client.
**Decision:** Retain local data when Sanity is unconfigured, missing content, or unavailable, where a local fallback exists. Optional CMS lists may remain empty until populated.
**Reason:** The site should continue to build with its current content while Sanity setup and content entry happen incrementally.

### D-008 — GitHub Pages deployment

**Status:** Accepted; production deployment verified through GitHub Actions on 2026-12-04.
**Decision:** Use GitHub Pages with the repository Pages source set to **GitHub Actions**. Keep Astro static output and the dedicated `.github/workflows/deploy-pages.yml` deployment workflow. Retain `netlify.toml` only as optional, inactive configuration.
**Reason:** The Astro build and Pages artifact deployment both completed successfully. The legacy branch-based Jekyll workflow attempted to parse Astro files and is not the production deployment path.

### D-009 — Preserve the editorial visual identity

**Status:** Accepted; established in current site.
**Decision:** Maintain the editorial, contemporary, cinematic and photography-led composition; clean sans serif with expressive italic serif; muted earthy colors; generous whitespace; and deliberate image/copy hierarchy. Do not redesign pages without explicit approval.
**Reason:** This distinct visual language is core to the personal site and should not collapse into a generic portfolio template.

### D-010 — Publish only verified personal and professional information

**Status:** Accepted.
**Decision:** Do not invent employers, responsibilities, dates, qualifications, achievements, projects, milestones, or personal experiences. Keep missing details absent until supplied.
**Reason:** Unsupported filler or visible editorial instructions would misrepresent the owner.

### D-011 — Keep architecture lightweight and content/presentation distinct

**Status:** Accepted; reflected in the Astro pages, `src/data/`, `src/lib/cms.ts`, and separate Studio.
**Decision:** Avoid unnecessary dependencies, services, frameworks, and abstractions. Keep layout and interactions in presentation code and editable content in data/CMS where practical.
**Reason:** This keeps the site maintainable and gives custom HTML, CSS, layout, and animation control.

### D-012 — Preserve responsive and accessible interactions

**Status:** Accepted; responsive CSS and accessibility behavior are present in source.
**Decision:** Preserve responsive layouts, keyboard and touch support, focus behavior, reduced-motion preferences, and existing navigation/viewer behavior.
**Reason:** Visual effects and photography interactions must remain usable across devices and input modes.

### D-013 — Generate case-study detail pages from published Sanity content

**Status:** Implemented; GitHub Actions build passed on the merged main branch.
**Decision:** Generate static `/work/[slug]/` pages from published case-study documents and link to them from the Work overview. Render the existing schema's rich-text blocks and inline images without adding a public-site framework or dependency.
**Reason:** The schema already stores detailed case-study content; detail routes make that content usable while preserving Astro static generation and the existing editorial presentation.

## Proposals — not yet approved

### P-001 — Add public case-study content when ready

Publish case studies only when project details are verified and shareable; do not invent case studies, outcomes, or metrics. Compare each stage with the local fallback output.

### P-002 — Resolve the Lightroom embed

Compare the current iframe URL with the owner-generated embed code available in Lightroom's Share & Invite panel. Verify the result in a real browser and retain the direct album link as a fallback.

### P-003 — Confirm external hosting and domain state

Verify any Netlify deployment and the owner-reported `harshparashar.com` domain/DNS status before changing production settings. Repository configuration alone does not establish account or registrar state.


### D-014 — Use Product Manager as the public-facing title

**Status:** Accepted; implemented in public copy and local fallbacks.
**Decision:** Refer to the owner as “Product Manager” throughout the website and project copy. Do not use “Associate Product Manager” in public-facing website content, even where LinkedIn's historical/current role label uses that wording.
**Reason:** This is the owner's explicit preferred professional title for the personal website. Preserve the factual role scope and employment dates separately from title styling.


### D-015 — Use the owner's Sanity project for CMS

**Status:** Accepted; project, `production` dataset, hosted Studio, published Profile/Site Settings documents, and five published Work Experience records verified on 2026-12-10.
**Decision:** Use Sanity project `f6fvrwi7` (`Harsh Personal Website`) in the owner's `HarshParashar1` organization, with dataset `production`. Treat the project ID as public configuration; never commit API tokens.
**Reason:** This connects the existing Studio schemas and Astro static build to one owner-controlled content project while preserving the local fallback path. Hosted Studio: `https://harsh-personal-website.sanity.studio/`.


### D-016 — Preserve month precision in work-history dates

**Status:** Implemented in source; hosted Studio redeployment pending.
**Decision:** Store Work Experience start and end values as `YYYY-MM` strings, not Sanity `date` fields.
**Reason:** The verified source provides month-level dates only. Requiring full dates would force invented day values. Lexicographic month comparison is valid for the normalized `YYYY-MM` format.


### D-017 — Trigger static deployment from published Sanity content

**Status:** Implemented and delivery-tested on 2026-12-10.
**Decision:** Use a Sanity webhook to dispatch the existing GitHub Actions Pages deployment workflow after relevant published content changes. Limit events to the website's configured content types, exclude drafts and document versions, and send { ref: main } as the dispatch payload.
**Reason:** The Astro site is statically generated and reads published Sanity content at build time. A successful webhook delivery (HTTP 204) triggered GitHub Actions workflow run 48630774075, which completed successfully. Authentication is held in the Sanity webhook configuration, not in repository source.


### D-018 — Photography collections are editorial groupings over one Lightroom archive

**Status:** Accepted; four collections published and visible in local development and production build.
**Decision:** Present four curated categories on the Photography page: Places & Perspectives, People & Moments, The Living World, and Light & After Hours. Keep one shared Lightroom album as the complete archive. Do not assign the same Lightroom URL to each category or imply that each collection is a separate Lightroom album.
**Reason:** The website's collections provide an editorial way to browse the owner's photography while Lightroom remains the single source-of-truth archive. Each category has its own cover image and description in Sanity.


### D-014 — Use Adobe's supplied Lightroom embed wrapper

**Status:** Implemented and owner-verified on mobile production on 2027-01-01.
**Decision:** Keep the existing Lightroom share URL and use Adobe's supplied `.lr_embed` positioning wrapper for the iframe. Preserve the direct album link as a fallback.
**Reason:** The owner confirmed the live mobile page and slideshow render after PR #13 was merged and deployed. Desktop regression remains part of outstanding visual QA.
undefined

### D-020 — Use the custom domain as the canonical SEO origin

**Status:** Implemented; PR #17 merged and production deployment completed on 2027-01-01.
**Decision:** Use `https://harshparashar.com` as Astro's canonical site origin. Emit canonical URLs and Open Graph/Twitter metadata from the shared layout, generate a sitemap for static public routes and published case studies, and publish a robots.txt sitemap reference.
**Reason:** The custom domain is the verified production host. Centralizing metadata in the shared layout keeps canonical and social metadata consistent across routes, while the sitemap reflects only URLs that are actually generated. The PR build and post-merge Pages deployment passed (runs `53135904558`, `53143078061`, and `53143078086`). Public endpoint response contents still require independent HTTP verification.


### D-022 — Reuse the existing GA4 Measurement ID

**Status:** Accepted by owner; implementation pending production deployment verification.
**Decision:** Reuse the supplied GA4 Measurement ID `G-8105TV42QY` from the domain's previous Adobe Portfolio website. Keep it as the default in the shared layout, with `PUBLIC_GOOGLE_ANALYTICS_ID` available as an override.
**Reason:** Reusing the existing stream retains continuity with historical analytics rather than splitting the same domain's website history into a new property. The Measurement ID is public client configuration, not a secret.


### D-016 — Keep historical design work secondary

**Status:** Owner-approved direction; implementation in progress.
**Decision:** The primary navigation remains Home, Photography, About, and Work. Historical design projects remain available through a secondary Behance archive link, not a primary navigation item or homepage feature.
**Reason:** The owner's current professional identity is Product Manager; design remains relevant background rather than the primary portfolio proposition.

### D-017 — Consolidate public social profiles

**Status:** Owner-approved; local fallback updated.
**Decision:** Present the personal Instagram, photography Instagram, and LinkedIn as distinct links in shared social areas. Label the two Instagram accounts by their purpose.
**Reason:** Each profile serves a different context and should be discoverable without duplicating navigation.

### D-018 — Publish independently verifiable photography recognition

**Status:** Owner-provided award notice and official Wikimedia Commons results cross-checked; implementation in progress.
**Decision:** Include the two national placements from Wiki Loves Monuments 2023 in India in the About page, linking the original Commons file pages and official winners page.
**Reason:** This is a substantive, externally verifiable photography achievement and belongs with the owner's photography identity, not employment history.


### D-019 — Use recognizable social marks with text labels

**Status:** Owner-approved; implementation in progress.
**Decision:** Show Instagram, LinkedIn, and Behance marks alongside readable platform labels in shared social areas. Behance remains a secondary archive link, not a primary navigation item.
**Reason:** Recognizable marks improve scanning while labels preserve clarity and accessibility.

### D-020 — Publish only verified education details

**Status:** School entry pending owner confirmation.
**Decision:** Add the owner's school to About only after receiving its exact name and attendance years (if the owner wants years shown).
**Reason:** The owner values this part of their education; the site should represent it accurately rather than infer it.


### D-021 — Publish dossier-backed case studies selectively

**Status:** AI Simulator published; Smart Blocks overview added; Content Health deferred.
**Decision:** Publish AI Simulator as a full case study and present Smart Blocks as a short Work-page project. Do not publish Content Health until the owner confirms it is live. Omit all bracketed metrics and placeholders from the draft dossier.
**Reason:** Public case studies should reflect the actual release state and contain only verified, shareable details.


### D-022 — Include school as personal history on About

**Status:** Owner-confirmed; implementation in progress.
**Decision:** Add St. Xavier School, Delhi, Science, and the owner's three supplied activities/roles to About. Omit attendance years.
**Reason:** The owner values the school's influence and wants it represented as part of their personal story, not only as a résumé credential.


### D-023 — Publish Content Health ahead of release with explicit status

**Status:** Owner-approved; published in Sanity on 2027-01-02.
**Decision:** Publish the Content Health case study now because the owner confirmed the feature is scheduled to go live in January 2027. Explicitly label its status as a planned January 2027 release. Do not state that it is live or add unverified outcome metrics.
**Reason:** The owner wants the case study included in the portfolio ahead of release, while the page must remain accurate about its current status.

### D-024 — Use original CSS-built illustrative product visuals

**Status:** Implemented in the case-study detail template.
**Decision:** Use responsive, CSS-built illustrative UI concepts with invented sample content for Content Health and AI Simulator. Label all such visuals “Illustrative product concepts”.
**Reason:** This avoids exposing real product/customer data and avoids introducing image assets or dependencies for simple explanatory interface concepts.


### D-025 — Make photography recognition visible on its own page

**Status:** Implemented on the Photography page.
**Decision:** Feature the two Wiki Loves Monuments 2023 India national placements on both About and Photography, linking the original Commons file pages and official national winners page.
**Reason:** The award is a meaningful photography achievement and should be discoverable within the photography portfolio itself, not only in the general biography. Keep the treatment editorial and restrained.

### D-026 — East Asia-first international PM positioning

**Status:** Owner-approved strategic direction; career materials to be developed.
**Decision:** Prioritise East Asia for international Product Manager opportunities, targeting Product Manager, AI Product Manager, and Platform/B2B SaaS roles. Keep seniority flexible and assess each vacancy by actual scope and requirements.
**Reason:** This reflects the owner's relocation priorities and the strongest evidence in the current work history: design-to-product progression, AI-enabled enterprise knowledge products, platform work, and cross-functional delivery. Do not claim ML engineering depth or fabricate business metrics.
