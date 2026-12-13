# BUILD-PLAN: ipranjal.com v4

**For the coding agent.** Planning is finished; your job is to build. Work through the phases in order, tick the checkboxes in this file as you go, and log anything you can't resolve in `docs/v4/OPEN-ITEMS.md` instead of stopping to ask.

## 0. Ground rules (non-negotiable)

1. **Read first, in this order:** `AGENTS.md` → this file → `docs/v4/website-content-v4.md` (all copy and the visual spec) → `docs/v4/about.md` (facts and dates) → `docs/v4/DESIGN.md` (design system) → `docs/v4/portfolio-site-plan.md` (the why). `docs/v4/positioning-and-pr-plan.md` is reference only (the long bio for `/about` tone).
2. **Copy comes from `website-content-v4.md`.** Don't invent claims, numbers, clients, dates or stack details. Where a value is missing, omit it from the page and log it in `OPEN-ITEMS.md`.
3. **Never ship `[CONFIRM …]` text.** Strip it from rendered output; the build check enforces this (phase 9).
4. **Design is unchanged.** Reuse `src/styles/global.css` tokens, fonts, components and the blueprint illustration style. New styles extend `global.css`; no new design language, no CSS framework.
5. **Visual-first.** Every section leads with a visual (screenshot frame, SVG diagram, stat tile, timeline). Respect the word budgets in the content file.
6. **No prices anywhere.** No Kit, Topmate, guides, newsletter signup, LinkedIn Insight Tag or ads pixels.
7. **Copy style:** no em dashes (`—`) in shipped copy (the build fails on them); one `h1` per page; no `href="#"`.
8. **Stack:** Astro (static) + **Svelte 5 islands** with **UI SDK for Svelte** for interactive components only. Pages stay `.astro`. Package manager is **pnpm**.
9. **Progressive enhancement.** Every page must work and show all content with JavaScript off. Islands enhance; they never hold the only copy of content.
10. **Git:** work on branch `v4`. Commit after each phase with a clear message. **Never push to `main`**, which deploys to production. Open a PR, or stop at the end and report.

---

## 1. Target structure

```
ipranjal-website/
├─ AGENTS.md                      # agent entry point
├─ BUILD-PLAN.md                  # this file
├─ docs/v4/                       # plan, content, facts, design (not published)
├─ src/
│  ├─ content.config.ts           # collections: work (new), writing, research
│  ├─ content/work/*.md           # case studies + work cards (new)
│  ├─ content/writing/*.md        # essays → shown at /notes
│  ├─ content/research/*.md
│  ├─ data/site.ts                # links, nav, offers, timeline, stats, FAQ (v4)
│  ├─ layouts/Layout.astro        # nav, footer, CTA, SEO, JSON-LD, md alternate
│  ├─ components/                 # Astro static components (below)
│  ├─ components/islands/*.svelte # UI SDK islands (below)
│  ├─ illustrations/              # blueprint SVGs, incl. new arch-*.svg diagrams
│  ├─ assets/work/<slug>/         # screenshots (if present)
│  ├─ lib/                        # writing.ts, work.ts, agent-text.ts (md/llms generation)
│  └─ pages/                      # routes (phase 6, 7)
├─ public/                        # robots.txt, CNAME, .nojekyll, favicon, motion.js
├─ scripts/verify-build.mjs       # rewritten for v4
└─ tests/*.test.mjs               # rewritten for v4
```

---

## Phase 0: Setup
- [x] `git checkout -b v4`
- [x] `pnpm install` (Svelte, `@astrojs/svelte`, `@ui-sdk/svelte`, `@ui-sdk/core` are already in `package.json`; the integration is already in `astro.config.mjs`; `svelte.config.js` exists)
- [x] Read `node_modules/@ui-sdk/svelte/docs/llms.txt`, then `node_modules/@ui-sdk/core/docs/core.md` and `rendering.md`. Optionally run `npx skills@latest add vercel-labs/ui --skill ui-sdk`. Online docs: https://ui-sdk.dev/docs/svelte, https://ui-sdk.dev/docs/agents
- [x] Switch CI to pnpm in `.github/workflows/deploy.yml`: add `pnpm/action-setup` (with the pnpm version from `packageManager`, or latest 10.x), `cache: pnpm` in setup-node, `pnpm install --frozen-lockfile`, `pnpm run check`, `pnpm run build`, `pnpm test`. Add `"packageManager"` to `package.json`. Commit the updated `pnpm-lock.yaml`; `package-lock.json` stays deleted.
- [x] Remove `predev`/`prebuild` (`package-guides.mjs`) from `package.json` scripts.
- [x] Rewrite `README.md` for v4 (pnpm commands, where content lives, deployment, no Kit).
- **Done when:** `pnpm dev` runs and `pnpm run check` passes (some pages may still be v3).

## Phase 1: Remove v3
- [x] Delete pages: `business`, `individuals`, `guide`, `guides`, `kit`, `thanks`, `welcome`, `links`, `press` (`src/pages/*.astro`).
- [x] `[shortlink].astro`: keep **only** `/call/` → `site.call`. Remove `/session`, `/strategy`, `/career`, `/playbook`, `/newsletter`.
- [x] Delete components: `Signup.astro`, `TaskScorer.astro`. Delete `src/data/guides.ts`, `scripts/package-guides.mjs`, `public/files/` (PDFs, zip), `assets/social-business.svg`, `assets/social-individuals.svg`, `assets/social-kit.svg`.
- [x] Delete illustrations that are only used by removed pages (`choose-individual`, `guide-personal`, `guide-business` and any other unreferenced ones). Check with `grep` before deleting.
- [x] `site.ts`: remove `strategy`, `career`, `sessions`, `kitAction`, `kitUid`, `kitHosted`. Set `call` to the new Cal.com event URL: **`https://cal.com/ipranjal/intro`** (log in OPEN-ITEMS that Pranjal must create this 60-min event; the old `ai-pilot` URL is v3).
- [x] `Analytics.astro`: remove the LinkedIn Insight Tag, the `/thanks` and `/welcome` page events, `download_guide`, `strategy_session_click`, `career_session_click`. Keep GA4 `G-TYBVMJLK06` and the opt-out. Events are added in phase 8.
- [x] `Layout.astro`: remove the Signup, audience, `hasSignup`, `campaign` and social-card props and their imports.
- [x] Writing collection schema: remove the `audience` field and drop it from the 3 essays' frontmatter.
- [x] Delete v3 tests: `latest-critique`, `final-critique`, `critique-v4`, `audiences`, `document-layout` (rewrite `site.test.mjs` and `analytics.test.mjs` in phase 9).
- [x] `privacy.astro`: remove Kit, newsletter and LinkedIn sections; keep GA4, the opt-out, Cal.com and email.
- **Done when:** `grep -ri "kit\.com\|topmate\|gumroad\|razorpay\|/guide\|/kit\|individuals\|newsletter\|insight" src public` returns nothing relevant, and the site builds.

## Phase 2: Data model
- [x] Add a **`work`** collection in `src/content.config.ts`:
  ```ts
  work: glob('**/*.md', base './src/content/work'), schema:
    title, slug?, oneLiner, category: enum(['AI','Fintech','Social','Foodtech','HealthTech','Enterprise','Platforms']),
    tags: string[], role, years?: string, url?: url, stack: string[] = [],
    featured: boolean = false, order: number, hasPage: boolean = true,
    problem?: string, architecture: { illustration: string, alt: string },   // src/illustrations/arch-<slug>.svg
    whatIDid: string[] (max 3), outcomes: {value:string,label:string}[] = [],
    quote?: {text, name, role}, hero: {image: image(), alt, device: enum(['laptop','phone']), framed: boolean},
    gallery: {image: image(), alt, device}[] = [], status?: string, draft: boolean = false
  ```
- [x] Create nine `src/content/work/` entries: five featured projects (order 1–5) plus `clinical-study-portal.md`, `insurance-ai-workflows.md`, `insurance-document-extraction.md` and `corpusvision.md`. Every entry has a page and framed hero; omit unconfirmed fields and log them.
- [x] Rewrite `src/data/site.ts` for v4: `site` (name, email, url, linkedin, github, scholar, taskflo, call), `navigation` (Work, Work with me, About, Notes), `stats` (4 proof tiles), `offers` (3), `steps` (4 "how it works" steps), `timelineShort` (home, 8 rows incl. PureSoftware and Happiest Minds), `timeline` (full, from `about.md`), `beliefs` (only if used), `faq` (5), `notFit` (3 chips), `doors` (2).
- [x] Add `src/lib/work.ts`: `featuredWork()`, `allWork()`, `workPages()`, sorted by `order`.
- **Done when:** the collection type-checks and every fact traces back to `docs/v4`.

## Phase 3: Layout & globals
- [x] Nav: Work · Work with me · About · Notes · primary button **Book a free intro call ↗** → `/call/`.
- [x] Footer per content file §0: "Written by a human. Readable by agents." · Research · For AI agents (`/agents/`) · Taskflo AI ↗ · LinkedIn ↗ · GitHub ↗ · email · © · Privacy.
- [x] `CtaBlock.astro`: the global CTA (with a small blueprint diagram: you → 1-hour call → next step). Rendered at the end of every page except 404.
- [x] SEO in `Layout.astro`: title, description, canonical, OG/Twitter, `og:image` (per-page override, default portrait), `<link rel="alternate" type="text/markdown" href="<page>.md">` when the page has a mirror, sitemap link.
- [x] JSON-LD (in the layout; per-page additions via a prop): `Person` (name, url, email, jobTitle "AI systems builder · Founder, Taskflo AI", alumniOf IIT Jodhpur, sameAs LinkedIn/GitHub/Scholar, knowsAbout [Document intelligence, Agentic AI, AI architecture, AWS, Azure, Multi-agent systems]) and `WebSite` on every page. Keep `BlogPosting` for notes.
- **Done when:** every page shares the layout, and the Rich Results test shape is valid (check the JSON with `JSON.parse` in tests).

## Phase 4: Static visual components (Astro)
Build in `src/components/`, styled with the existing tokens:
- [x] `StatTiles.astro`: 2–4 tiles (big mono value + label). Home proof strip, case-study at-a-glance, outcomes.
- [x] `DeviceFrame.astro`: use responsive `Picture` output (AVIF/WebP) in a 16:9 container. `framed: true` renders supplied device mockup bare; CSS device shell is only for raw screenshots. Missing featured heroes fail verification. Architecture SVGs never appear in cards or heroes.
- [x] `WorkCard.astro`: frame + name + category chip + one-liner + role chip; large/alternating variant for home, compact for `/work`.
- [x] `ArchitectureDiagram.astro`: renders `src/illustrations/arch-<slug>.svg` full width with a caption.
- [x] **Author 5 architecture SVGs** `arch-taskflo|travelbaba|2xcrypto|bakbak|ordercoro.svg` from the flows in content file §3. Match the existing illustration style: thin `#B6D9FC` strokes, mono labels, one violet (`#663AF3`/`#A48BFF`) highlighted path, transparent background, accessible `<title>`. Also a small `cta-flow.svg` and `steps-flow.svg` if needed.
- [x] `Timeline.astro`: `horizontal` (home, dots on a blueprint line) and `vertical` (about).
- [x] `StepFlow.astro`: numbered horizontal steps (Work with me "How it works"; it can wrap `Method.astro` styling).
- [x] `DoorCard.astro`, `Chips.astro`, `QuoteCard.astro` (only renders if a quote exists).
- [x] Reuse `Portrait.astro`, `Illustration.astro`, `Method.astro`, `TaskfloShowcase.astro`, `WritingCard.astro`.
- **Done when:** a scratch page (deleted afterwards) renders each component at mobile and desktop widths.

## Phase 5: Interactive islands (Svelte + UI SDK)
In `src/components/islands/`. Each one is hydrated with `client:visible` (or `client:idle`). **The server-rendered fallback contains the full content.**
- [x] `WorkFilter.svelte`: UI SDK **Tabs**: All · AI · Fintech · Social · Foodtech · HealthTech · Enterprise; filters the `/work` grid. No-JS fallback: all cards visible.
- [x] `Gallery.svelte`: case-study screenshot gallery (UI SDK behaviours for roving focus and selection, keyboard-operable). Only rendered when `gallery.length > 0`.
- [x] `Faq.svelte`: FAQ accordion (UI SDK). No-JS fallback: `<details>` list.
- [x] `NeedPicker.svelte`: UI SDK **Select**: "What do you need?" (AI workflows & agents · AI product / MVP · Fractional CTO · Founder: build together · Investor: Taskflo) → updates the booking button href to `/call/` (or the Cal.com URL with a prefilled note, if Cal.com supports a query param for it; verify, and otherwise keep the plain link and log it).
- [x] **Agent bridge:** follow the UI SDK agent docs for Svelte (`Connect an Agent`, `WebMCP`). Register the islands' actions with WebMCP **only when the browser supports it** (feature-detect). Use the `allow` callback to permit only: switch filter tab, open/close FAQ item, select gallery item, choose a need, follow the booking link. Nothing else.
- [x] Add a short "For agents" note to `AGENTS.md` describing the exposed actions.
- **Done when:** keyboard-only use works, the components show up in UI SDK's `agent.snapshot()` (or the documented Svelte equivalent) in dev, and JS-off rendering still shows everything.

## Phase 6: Pages
Copy and layout per `website-content-v4.md` (section numbers in brackets).
- [x] `/` [§1]: hero (portrait + simplified motion from `src/scripts/home.ts`; static on mobile and with `prefers-reduced-motion`) → StatTiles → 2 DoorCards → selected work (five featured cards, first larger) → latest 3 note cards with banners → Method → TaskfloShowcase → horizontal Timeline → CtaBlock. **≤ 150 words outside the cards.**
- [x] `/work/` [§2]: heading + `WorkFilter` + all nine case studies; five featured cards are larger and four non-featured cards compact. Each links to its case study. Server-rendered fallback shows every card.
- [x] `/work/[slug]/` [§3] (generated from `workPages()`): hero image + facts strip → overview/problem → “What it does” → ArchitectureDiagram and caption in “How it fits together” → “What I did” → next project → CtaBlock. Add `CreativeWork` + `BreadcrumbList` JSON-LD. **≤ 180 words.**
- [x] `/work-with-me/` [§4]: heading → 3 offer cards with icons → sprint strip → StepFlow → `#founders` (2 cards) → not-a-fit chips → `Faq` island → `NeedPicker` + CtaBlock. Add `ProfessionalService` (3 `Offer`s, **no price**), `FAQPage` JSON-LD.
- [x] `/about/` [§5]: portrait + ≤ 120 words + vertical Timeline + links.
- [x] `/notes/` [§6]: the existing writing index and articles moved from `/writing/` to `/notes/` (`src/pages/notes/index.astro`, `notes/[...slug].astro`); update `lib/writing.ts` links, RSS and WritingCard.
- [x] `/research/` [§7]: keep, update the intro line.
- [x] `/agents/` [§9.2]: "For AI agents": canonical facts, what I take on, how to book (`/call/` + the 4 intake questions), email, what not to claim (no prices; Taskflo is pre-customer; featured work is a selection), links to `/llms.txt`, `/llms-full.txt` and the `.md` mirrors.
- [x] `/404` [§8]: broken-blueprint visual + 2 links.
- [x] Redirect pages (static, `noindex`, meta refresh + canonical + visible link; reuse the `[shortlink]` pattern): `/business/` → `/work-with-me/`; `/guide/`, `/kit/`, `/individuals/`, `/guides/`, `/thanks/`, `/welcome/`, `/links/`, `/press/` → `/`; `/writing/` and `/writing/<slug>/` → `/notes/…`.
- **Done when:** every page in content file §0–§9 exists with its visuals, and word budgets are met (add a test, phase 9).

## Phase 7: SEO & agent layer [§9]
- [x] `sitemap.xml.ts`: `/`, `/work/`, every `/work/<slug>/`, `/work-with-me/`, `/about/`, `/notes/`, every note, `/research/`, `/agents/`, `/privacy/`, each with `<lastmod>`. Exclude redirects and 404.
- [x] `public/robots.txt`: `User-agent: *` `Allow: /`, plus explicit `Allow: /` groups for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended; `Content-Signal: search=yes, ai-input=yes, ai-train=yes`; `Sitemap: https://ipranjal.com/sitemap.xml`.
- [x] `src/lib/agent-text.ts`: one function per page type that turns collection data plus `site.ts` into clean Markdown (shared by the mirrors and llms files, so nothing drifts).
- [x] Markdown mirrors as static endpoints: `/index.md`, `/work.md`, `/work/<slug>.md`, `/work-with-me.md`, `/about.md`, `/agents.md`, `/notes/<slug>.md`, `/research.md`. Content-Type `text/markdown; charset=utf-8`.
- [x] `/llms.txt` (llmstxt.org format: `# Pranjal Pandey`, `> summary`, sections: About, Work (links to .md mirrors), Work with me, Contact & booking, Optional: notes, research) and `/llms-full.txt` (all mirrors concatenated).
- [x] OG images: generate each case-study image from its hero and each note image from its banner with `getImage`; pass to Layout. Home/About use the portrait.
- [x] RSS: `/rss.xml` points to `/notes/` URLs.
- **Done when:** `dist/` contains robots.txt, sitemap.xml, llms.txt, llms-full.txt and all `.md` mirrors, and each HTML page's `alternate` link resolves.

## Phase 8: Analytics
- [x] GA4 only, on the live domain, honouring the opt-out. Events: `call_click` (any link to `/call/` or the Cal.com URL, with a `location` param), `email_click` (`mailto:`), `case_study_view` (page view on `/work/<slug>/`, with `project`), and the existing `taskflo_click`. Nothing else.

## Phase 9: Verification
- [x] Rewrite `scripts/verify-build.mjs` for v4. **Required outputs:** `index.html`, `404.html`, `work/index.html`, all 9 `work/<slug>/index.html` pages, `work-with-me/index.html`, `about/index.html`, `notes/index.html`, `research/index.html`, `agents/index.html`, `privacy/index.html`, `call/index.html`, the redirect pages, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `rss.xml`, `CNAME`, `.nojekyll`, the md mirrors, and font/GSAP licences.
  - Keep: one h1, no em dash, no `href="#"`, unique IDs, local links and fragments resolve, private sources not leaked (now `docs/`, `AGENTS.md`, `BUILD-PLAN.md`, `node_modules`, `.agents`). **Allow** `.md` only for the generated mirror paths.
  - Add: fail on `[CONFIRM`, `CONFIRM:`, `TODO`, `lorem`, `₹`, `$` followed by a digit (prices), `topmate`, `kit.com`, `insight.min.js`; every `<img>` has non-empty `alt`; JSON-LD blocks parse; every featured project has a hero, case-study page and Markdown mirror.
- [x] Rewrite `tests/site.test.mjs` (pages, nav, CTA present, word budgets for home/case study/about, no prices, robots and llms content, sitemap URLs) and `tests/analytics.test.mjs` (the 4 events only, no LinkedIn tag).
- [x] `pnpm run check && pnpm run build && pnpm test` all pass.
- [x] Responsive sweep: 21 sitemap routes plus a 404 path checked and screenshotted at CSS widths 375 px and 1440 px; one `h1` and no horizontal page overflow. JS-off fallbacks pass; keyboard checks cover Work tabs, FAQ, NeedPicker selection and booking submission. Reduced-motion mode disables hero motion; JSON-LD parses in the verifier. Forty-two viewport captures are in the session workspace; ten representative PR screenshots are in `docs/v4/screenshots/`.
- [ ] Mobile Lighthouse remains unrun because the environment shell allowlist blocked the command; scores are unknown.

## Phase 10: Hand-off
- [x] Update `docs/v4/OPEN-ITEMS.md` with unconfirmed claims/assets, note drafts, Cal.com setup, Lighthouse limitation and post-launch tasks.
- [x] Push final commits to branch `v4` only; no changes pushed to `main`.
- [ ] Open a PR titled "ipranjal.com v4: proof-of-work site", with a summary and screenshots in the description. **Do not merge.** `gh pr create` returned `GraphQL: must be a collaborator (createPullRequest)`; a repository collaborator must open it.

---

## Content → page map
| Content file section | Page / file |
|---|---|
| §0 Global | `Layout.astro`, `CtaBlock.astro`, `site.ts` |
| §1 Home | `src/pages/index.astro` |
| §2 Work | `src/pages/work/index.astro`, `content/work/*.md` |
| §3 Case studies | `content/work/*.md`, `src/pages/work/[slug].astro`, `illustrations/arch-*.svg` |
| §4 Work with me | `src/pages/work-with-me.astro`, `site.ts` (offers, steps, faq, notFit) |
| §5 About | `src/pages/about.astro`, `site.ts` (timeline) |
| §6 Notes | `src/pages/notes/*` |
| §7 Research | `src/pages/research.astro` |
| §8 404 | `src/pages/404.astro` |
| §9 SEO & agents | Layout, `robots.txt`, `sitemap.xml.ts`, `lib/agent-text.ts`, `*.md.ts`, `llms*.txt.ts`, `/agents`, islands |
| §10 Cal.com | `OPEN-ITEMS.md` (Pranjal sets it up) |
| §11 Outreach | not part of the build |

## Out of scope
Outreach, LinkedIn changes, any newsletter or signup, ads, new design language, new fonts, a CMS, server-side code, and the `ipranjal-backend/` folder.

## Definition of done
All phase checkboxes ticked · `pnpm run check && pnpm run build && pnpm test` green · no `[CONFIRM]`, prices or v3 integrations in `dist/` · every page visual-first and within its word budget · agent files present and consistent with the HTML · PR open on `v4` · `OPEN-ITEMS.md` complete.
