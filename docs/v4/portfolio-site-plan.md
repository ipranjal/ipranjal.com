# ipranjal.com v4: Proof-of-Work Plan (FINAL)

*Finalised Dec 2026. The v4 docs are this plan, `website-content-v4.md` (page copy, visual spec, SEO/agent layer, outreach), `positioning-and-pr-plan.md` (positioning, LinkedIn, PR) and `about.md` (facts). The build steps are in `../../BUILD-PLAN.md`. Design stays the same.*

**Goal:** sign at least one new paid engagement. Every page, link and integration has to help with that or it goes.

## Decisions (locked)
| Topic | Decision |
|---|---|
| Audience | (1) Clients hiring for consulting or contract builds; (2) founders and investors. **AI agents acting for them are welcome too** |
| Hero | **"I build AI systems that survive Monday morning."** |
| Featured work | 5 selected projects (out of many): Taskflo AI, TravelBaba, 2xCrypto, BakBak, CORO. Never claim "only 5" |
| Offers | AI workflows & agents · AI products & MVPs · Fractional CTO · an optional short starter sprint |
| Founders & investors | Build with founders for cash + equity; invest in Taskflo AI |
| Prices | **None shown anywhere.** Scoped on the call |
| First step | **Free 1-hour intro call** (Cal.com), plus email |
| Market | India + global, English |
| Happiest Minds | No restriction on selling; the client stays anonymised |
| Education wording | **M.Tech + PhD in AI and Multi-Agent Systems, IIT Jodhpur (since 2023)** |
| Content style | **Visual-first:** screenshots, diagrams, stat tiles; strict word budgets |
| Agents | Agent discovery files (llms.txt, markdown mirrors, JSON-LD, welcoming robots.txt) + **UI SDK** components with WebMCP |
| Tech | **Astro + Svelte 5 islands** (`@astrojs/svelte`) with **UI SDK for Svelte** (`@ui-sdk/svelte`, `@ui-sdk/core`). Pages stay `.astro`; design unchanged |

## 1. Who the site is for
| Visitor | What they need to see | Action |
|---|---|---|
| **Client** needing an AI system built | Shipped products, his exact role in each, architecture | Free 1-hour call |
| **Founder** wanting a technical partner | End-to-end builds, openness to cash + equity | Free 1-hour call |
| **Investor** (Taskflo AI) | Track record, thesis, honest stage | Email / call |
| **AI agent** researching or booking for one of these people | Clean facts, `/llms.txt`, `/agents`, operable UI | Booking link / email |

## 2. Positioning
- **One line:** I design and build AI systems that ship: agent workflows, AI products and the platforms underneath them.
- **Proof tiles:** 13 years building · founder at 19 · M.Tech + PhD, IIT Jodhpur · 5 industries
- **Short timeline:** Gleron+ 2013 → Corpusvision 2018 → Mirakia 2021 → PureSoftware 2022 → IIT Jodhpur 2023 → independent 2025 → Taskflo AI + Happiest Minds 2026

## 3. Sitemap
**Navigation:** Work · Work with me · About · Notes · **[Book a free intro call]**
**Footer:** Research · For AI agents · Taskflo AI ↗ · LinkedIn · GitHub · hello@ipranjal.com

| Page | URL |
|---|---|
| Home | `/` |
| Work | `/work` |
| Case studies | `/work/taskflo`, `/travelbaba`, `/2xcrypto`, `/bakbak`, `/ordercoro` (later `/umotif`) |
| Work with me | `/work-with-me` (`#founders`) |
| About | `/about` |
| Notes | `/notes` (`/writing` redirects) |
| Research | `/research` |
| For AI agents | `/agents` |
| Agent files | `/llms.txt`, `/llms-full.txt`, `*.md` mirrors, `robots.txt`, `sitemap.xml` |
| 404, Privacy | kept |

**Remove:** `/business`, `/individuals`, `/guide`, `/guides`, `/kit`, `/thanks`, `/welcome`, `/links`, `/press`, and the shortlinks `/playbook`, `/strategy`, `/career`, `/session`, `/newsletter`. Redirects: `/business` → `/work-with-me`; `/guide`, `/kit`, `/individuals` → `/`.

## 4. Work
- **Featured 5:** Taskflo AI (Founder) · TravelBaba (AI consultant & workflow developer) · 2xCrypto (Technical head, end to end) · BakBak (Architecture & AI advisory) · CORO (Built the Flutter app)
- **More on `/work`:** uMotif study pre-enrollment portal (PureSoftware) · AI workflow platform for a US insurance brokerage (anonymised) · insurance document extraction (Azure Content Understanding) · Corpusvision client apps
- **Case-study layout:** hero screenshot → 4 at-a-glance tiles → one-line problem → architecture diagram → 3 bullets → gallery → outcome tiles → quote → next project

## 5. Integrations
| Item | Decision |
|---|---|
| Kit, Topmate, guides, LinkedIn Insight Tag, GA4 guide/session events, TaskScorer | **Remove** (with their pages, `guides.ts`, `scripts/package-guides.mjs`, the v3 social SVGs and the v3 critique tests) |
| Cal.com | Keep: new **60-min "Free intro call"** with 4 intake questions |
| GA4 | Keep: `call_click`, `email_click`, `case_study_view` only |
| UI SDK for Svelte (islands) | **Add:** Work filters, gallery, FAQ, "what do you need?" picker; agent bridge + WebMCP |

## 6. SEO & agents
Full spec in `website-content-v4.md` §9: updated sitemap + Search Console/Bing + IndexNow · per-page titles, canonicals, auto OG images · JSON-LD (Person, ProfessionalService, CreativeWork, FAQPage, BreadcrumbList) · robots.txt welcoming AI crawlers with Content Signals · `/llms.txt` + `/llms-full.txt` · markdown mirrors · `/agents` page · launch checks (Cloudflare Agent Readiness, Lighthouse, Rich Results) · a monthly "what do AIs say about me" check.

## 7. Getting the first engagement
- **Week 1:** message the 4 project founders: permission, a quote, numbers, a referral.
- **Weeks 1–2:** 40 warm messages.
- **Weeks 2–6:** one LinkedIn case study a week, always led by a diagram or screenshot.
- **Ongoing:** one buying-intent channel (a curated freelance network **or** founder communities).
- **30-day target:** 40 messages · 10 conversations · 3 proposals · **1 signed engagement**.
- PR, LinkedIn profile and content cadence: `positioning-and-pr-plan.md`.

## 8. Rollout
- **Week 1:** strip integrations and pages · new home · `/work` with Taskflo and 2xCrypto · Cal.com · agent files + sitemap · outreach starts
- **Week 2:** remaining case studies · `/work-with-me` · About · `/agents` · UI SDK Svelte islands · redirects
- **Week 3+:** quotes, uMotif, weekly posts, build logs

## 9. Still to fill
Years and stack for every project; your exact work at TravelBaba, BakBak and uMotif; 2xCrypto scale; permission to show numbers and to name uMotif; CORO dates and stats; screenshots and founder quotes.
