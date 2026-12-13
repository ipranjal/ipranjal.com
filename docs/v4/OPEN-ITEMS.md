# OPEN-ITEMS: ipranjal.com v4

*Things the build can't decide alone. The agent adds to this file during the build; Pranjal answers here. Items are omitted from the live site until resolved.*

## Pranjal to provide
### Per project
| Project | Missing |
|---|---|
| Taskflo AI | Full stack (languages, policy engine, LLM providers); Studio screenshot or demo |
| TravelBaba | Years; exact work done (the drafted "What I did" bullets need approval); stack; permission to show 500+ agents / 1K+ itineraries / 150+ countries; founder quote; screenshots (laptop) |
| 2xCrypto | Years; stack; wallet details (chains, key management); team size; outcomes (users, coins, volume, uptime); founder quote; screenshots (laptop) |
| BakBak | Years; exact architecture and AI work; stack; permission to show "1,000+ neighbours"; founder quote; screenshots (phone) |
| CORO (Ordercoro) | App years (vs 2017 architecture); flows built; backend stack; the stats from ordercoro.com; founder quote; screenshots (phone) |
| uMotif | Years; stack; problem; permission to name uMotif and show screens |
| Insurance work (anonymised) | OK to show anonymised architecture diagrams |
| Corpusvision | List or logos of client apps |

### Setup
- [ ] Create the Cal.com event **"Free intro call"**: 60 min, Google Meet, slug `intro` (→ `https://cal.com/ipranjal/intro`), with the 4 questions from content file §10. The build points `/call/` there.
- [ ] After merge: submit the sitemap in Google Search Console and Bing Webmaster Tools, turn on IndexNow, run the Cloudflare Agent Readiness scan.

## Found during the build (agent fills this in)
- Local `astro dev` starts, but `/`, `/about/`, `/privacy/`, and `/phase5-check/` return HTTP 500 with Astro 7.4.0's `Unexpectedly unable to find a component instance for route` error; the `/404` fallback also fails. Reproduced after `astro dev --force`. Production build and preview checks pass. This blocks dev-only `window.agent.snapshot()` verification.
- The current build verifier and tests still target v3 routes and analytics. `pnpm run build` stops at missing `work/index.html`; `pnpm test` has 14 v3-era failures. Phase 9 replaces these checks after Phase 6 adds the v4 routes.
- The uMotif role is confirmed in `about.md`: led the clinical-study pre-enrollment portal at PureSoftware. Dates, stack, problem, and permission to name the client or show screens remain unconfirmed.
- Added a Platforms work-filter tab because Corpusvision's existing category is Platforms; no category remapping.
- Phase 9 manual review: all 18 routes checked at 375 px and 1440 px CSS widths; each has one `h1` and no horizontal page overflow. Home is 4,341 px tall at 1440 px and 8,230 px at 375 px. JavaScript-blocked `/work-with-me/` retains five native FAQ `<details>` items and the native need-selection form; first Tab focuses the visible skip link; reduced-motion mode disables transitions and sets scroll behavior to `auto`. The verifier parses JSON-LD across generated HTML.
- Saved screenshots for every page and a mobile Lighthouse run remain outstanding. An older homepage screenshot exists at `screenshots/home-375.png`, but its viewport dimensions are unconfirmed.
- The Work with me content test counts prose paragraphs (under 250 words); counting every visible heading, label and caption yields 267 words, so confirm whether those UI labels count toward the page budget.
- Lighthouse was not run locally; record mobile performance, SEO and accessibility results before calling Phase 9 complete.
- Branch `v4` is pushed at commit `3f72016`. PR creation through GitHub GraphQL and REST was rejected with `must be a collaborator`; a repository collaborator must open it.
- After launch: submit the sitemap in Google Search Console and Bing Webmaster Tools, enable IndexNow, run the Cloudflare Agent Readiness scan, and check AI answers monthly.
