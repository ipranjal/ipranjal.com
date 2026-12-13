# Prompt: finalise ipranjal.com v4 + refocus Notes

You're finishing v4 of ipranjal.com in this folder (branch `v4`). Planning is done. Build, verify, and hand off a PR.

## 0. Read first
AGENTS.md → docs/v4/CRITIQUE.md → docs/v4/IMAGES.md → docs/v4/about.md → docs/v4/website-content-v4.md → scripts/diagrams/README.md. Facts come only from about.md and src/content/work/*.md. Never invent clients, numbers, dates or results.

## 1. Finalise the website
1. Confirm `src/assets/work/*/hero.png` exist (if not, run `node scripts/fetch-work-images.mjs`). Every work card and case-study hero uses them; architecture diagrams appear only in the "How it fits together" section.
2. Work through every remaining item in docs/v4/CRITIQUE.md (P0 → P1 → P2) and tick it off in that file. Especially:
   - Home height ≤ 4,500 px desktop.
   - Timeline shows 2026 without hidden overflow.
   - Proof tiles don't wrap mid-word (13+, 19, PhD, 5+).
   - Starter-sprint callout is a proper card.
   - Diagrams scroll horizontally on mobile with a visible hint.
3. Check every case study (all 9): facts strip, overview + problem, "What it does", diagram + caption, "What I did", next project. No empty sections, no `[CONFIRM`.
4. Home "Latest notes" shows the 3 newest notes (section 2) with banner art.
5. Agent layer: regenerate `/llms.txt`, `/llms-full.txt`, sitemap and Markdown mirrors so they include all 9 case studies and the new notes. Add `knowsAbout` to Person JSON-LD: "Document intelligence", "Agentic AI", "AI architecture", "AWS", "Azure", "Multi-agent systems".
6. SEO: unique title and description per page and note; OG image per note (from its banner); canonical URLs; `/writing/*` redirects to `/notes/*`.
7. Remove leftovers: the `/.shots/` line in .gitignore, any unused illustrations or components (grep before deleting), and `docs/v4/screenshots/` if it isn't referenced.

## 2. Refocus Notes: architecture, document intelligence and agentic AI on AWS and Azure
**Positioning for every note:** I design and build AI systems that run inside a company's own AWS or Azure account: document intelligence, agentic workflows and the architecture that makes them safe to ship. Notes are practical, first-person and diagram-led. Each one should make a CTO or founder think "he's done this; let's talk".

**Notes collection changes:**
- Add a `topics` field (enum: Architecture, Document Intelligence, Agentic AI, AWS, Azure) and a `cloud` field (aws | azure | both | none).
- `/notes` gets a topic filter (UI SDK Svelte Tabs, same pattern as `/work`) and a short intro: "Field notes on architecture, document intelligence and agentic AI on AWS and Azure."

**Existing 3 essays:** keep the URLs. Re-angle each toward architecture and update its banner, description and topics:
- `why-ai-pilots-fail` → why pilots stall *at the architecture layer* (data access, permissions, audit, running in your own cloud).
- `which-tasks-to-automate-with-ai` → add a section on choosing between a document pipeline, a single agent and a multi-step workflow.
- `optimising-token-usage` → add where cost control sits in an AWS/Azure architecture (caching, model routing, batch versus real time).

**Write 4 new notes** (800–1,400 words each, set `draft: true` until Pranjal approves):
1. **"Document intelligence on Azure: from messy PDFs to structured data"**: classify → Azure AI Content Understanding / Document Intelligence analyzers → field schemas → confidence → human review → structured output. Grounded in the insurance document extraction work (client anonymised).
2. **"Running AI agents inside your own AWS account"**: reference architecture with Amazon Bedrock (models, Agents, Guardrails), orchestration (Step Functions or Temporal), IAM least privilege, VPC endpoints, CloudTrail and audit, and human approval.
3. **"The same agent on Azure"**: Azure OpenAI / Azure AI Foundry Agent Service, Logic Apps or Durable Functions / Temporal, Entra ID managed identities, Private Link, Azure Monitor and audit. End with a short AWS ↔ Azure mapping table.
4. **"Agentic workflows that pass security review"**: the four checks (authorise, comply, execute, attest), declared bounds, human-in-the-loop and audit trails, with an honest note that this is the thinking behind Taskflo AI (pre-customer, so no customer claims).

**For every note:**
- **One diagram,** made with `scripts/diagrams` (add a spec, generate the SVG into `src/illustrations/`, and render it in the note with the existing ArchitectureDiagram component), plus a caption.
- **Verify every AWS/Azure service name and capability against the official docs before writing it.** Services get renamed often. If you're unsure, describe the capability generically. Add a short "Further reading" list linking to the official AWS and Azure docs you used.
- **Structure:**
  - the problem in 2–3 sentences;
  - the architecture (diagram first);
  - 3–5 design decisions with trade-offs;
  - what goes wrong in practice;
  - a closing line pointing to the relevant case study and the free intro call.
- **Voice:** plain, specific, no hype, no em dashes, no prices.
- **Banner:** same style as the existing note banners (midnight background, blueprint lines, no purple glow). If you can't generate one, log it in OPEN-ITEMS.md and reuse the closest existing banner.

## 3. LinkedIn posts (one per note)
Create `docs/v4/posts/<note-slug>.md` for all 7 notes. Each post has:
- a one-line hook;
- 5–8 short lines with the key idea;
- the diagram as the image;
- the note link `ipranjal.com/notes/<slug>/?utm_source=linkedin`.

No hashtag walls (3 at most), and the same facts rules as the notes. Add a posting order to `docs/v4/posts/README.md`: one post a week, alternating AWS and Azure, starting with the document intelligence note.

## 4. Verify and hand off
- `pnpm run check && pnpm run build && pnpm test` all pass. Update the tests for the new notes fields and the case-study budget only where needed.
- Screenshot every page and note at 375 px and 1440 px. Check with JavaScript disabled, keyboard-only and with `prefers-reduced-motion`. Run Lighthouse (mobile: SEO and accessibility ≥ 95, performance ≥ 90).
- Update docs/v4/OPEN-ITEMS.md with:
  - every claim in a case study or note that Pranjal must confirm (TravelBaba bullets, BakBak AI advice, the insurance workflow features, naming uMotif);
  - the notes still marked `draft: true`;
  - any missing banners.
- Commit per section, push branch `v4` and open a PR with screenshots and a summary. **Never push to main.**
