# OPEN-ITEMS: ipranjal.com v4

*Unconfirmed facts, approvals and external setup. Omit these from public copy until resolved.*

## Pranjal to confirm

| Project | Claims, permission or assets still needed |
|---|---|
| Taskflo AI | Confirm full stack (languages, policy engine and model providers), current four-check workflow claims, and provide a Studio workflow screenshot or demo. |
| TravelBaba | Confirm years, exact drafted work bullets, stack, permission for 500+ agents / 1K+ itineraries / 150+ countries, founder quote, desktop itinerary-builder screenshot. |
| 2xCrypto | Confirm years, stack, wallet chains/key management, team size, outcomes and quote. Website was unavailable; current hero is illustrative, not a product screenshot. Provide archived desktop trading-screen capture if available. |
| BakBak | Confirm years, exact architecture and AI-advice work, stack, permission for the 1,000+ neighbours claim, founder quote, phone screenshots. |
| CORO (Ordercoro) | Confirm app years (separate from 2017 architecture), flows built, backend stack, public stats, founder quote and phone screens for ordering and khata. |
| Clinical-study portal (PureSoftware) | Confirm dates, stack, problem and permission to name uMotif or show screens. Current public title is anonymised. |
| Insurance work (anonymised) | Confirm permission for anonymised architecture diagrams; verify workflow features and whether each describes delivered work or a reference design. Use only de-identified extraction examples. |
| Corpusvision | Confirm title: Founder or Co-founder & CTO. Confirm the current-company case-study facts. Provide the list or approved logos of client apps represented by the portfolio image. |
| Metro Home | Confirm role and year. |
| On Wheels | Confirm role and year. |
| Insurance document extraction | The supplied illustrative maker shot displays Taskflo branding and an app.taskflo.com address. Confirm it is appropriate for this separate case study or provide a replacement. |

## Notes and publishing

- Four new notes remain `draft: true`: `document-intelligence-on-azure`, `running-ai-agents-inside-your-own-aws-account`, `the-same-agent-on-azure`, and `agentic-workflows-that-pass-security-review`. Review factual claims and architecture before publishing. AWS/Azure articles describe reference designs unless a case study explicitly says otherwise.
- Seven LinkedIn post drafts exist under `docs/v4/posts/`. Do not schedule until corresponding notes and any project claims are approved.
- All seven note banners and all nine work hero images exist. The 2xCrypto hero is illustrative; replace it with an archived product capture if one becomes available.
- Official Microsoft documentation was checked for Azure Content Understanding in Foundry Tools, Azure Document Intelligence in Foundry Tools, Microsoft Foundry Agent Service and Durable Functions human interaction. Amazon Bedrock Guardrails documentation was checked for agent guardrail association.

## Setup and external blockers

- [ ] Create and verify Cal.com event **Free intro call**: 60 minutes, Google Meet, slug `intro` (`https://cal.com/ipranjal/intro`), with the four intake questions in `website-content-v4.md` §10. `/call/` currently redirects there, but the event URL returned 404 during finalisation.
- [ ] After merge: submit sitemap in Google Search Console and Bing Webmaster Tools, enable IndexNow, run the Cloudflare Agent Readiness scan, and check AI answers monthly.
- [ ] Run mobile Lighthouse. The allowed shell command was blocked by the environment allowlist; no Lighthouse scores are available. Do not treat this gate as passed.
- [ ] Open the requested PR. The `v4` branch is pushed, but `gh pr create` returned `GraphQL: must be a collaborator (createPullRequest)`. A repository collaborator must open it from `v4` into `main` using the prepared summary and screenshots.

## Verification record

- `pnpm run check`, `pnpm run build` and `pnpm test` pass: 35 HTML pages, 945 local URLs, 15 tests, zero failures. The build verifier rejects featured projects without heroes.
- Responsive sweep covered 21 routes at CSS widths 375 and 1440: one `h1` and no horizontal page overflow. Work cards, FAQ details and the native need-selection form remain in server-rendered HTML with scripts blocked. Keyboard and reduced-motion checks passed for the Work tabs, skip link and hero.
- Screenshots cover all 21 sitemap routes plus a 404 path at CSS widths 375 and 1440; 42 viewport captures are in the session workspace. Ten representative screenshots are under `docs/v4/screenshots/` and excluded from public output. Lighthouse remains unrun.
- The 2xCrypto live link was removed after the external site failed to load; the case study remains available.
