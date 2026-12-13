# AGENTS.md: ipranjal.com (v4)

You are building **v4** of Pranjal Pandey's personal site: a visual-first, proof-of-work portfolio that sells AI-system builds to founders and companies, and invites founders and investors to work with him. **Planning is done. Build.**

## Start here
1. **`BUILD-PLAN.md`**: the step-by-step build, phases 0–10 with checkboxes. Follow it in order and tick boxes as you go.
2. **`docs/v4/website-content-v4.md`**: all page copy, the visual spec, word budgets, and the SEO/agent layer (§9).
3. **`docs/v4/about.md`**: canonical facts, names and dates. Never contradict it.
4. **`docs/v4/DESIGN.md`**: the design system (unchanged from v3: Midnight Blueprint, Syne, IBM Plex).
5. `docs/v4/portfolio-site-plan.md`: why the decisions were made. `docs/v4/positioning-and-pr-plan.md`: tone reference only.
6. **`docs/v4/OPEN-ITEMS.md`**: write every missing fact, asset or decision here instead of stopping to ask.

## Stack
- Astro 7 (static output, GitHub Pages, `trailingSlash: 'always'`, directory build format). Pages are `.astro`.
- **Svelte 5 islands** (`@astrojs/svelte`) for interactive pieces only, built with **UI SDK for Svelte** (`@ui-sdk/svelte`, `@ui-sdk/core`) so AI agents can read and operate them.
  - UI SDK docs for agents: `node_modules/@ui-sdk/svelte/docs/llms.txt`
  - New components: `node_modules/@ui-sdk/core/docs/core.md`, `rendering.md`
  - Online: https://ui-sdk.dev/docs/svelte · https://ui-sdk.dev/docs/agents
- GSAP for the hero motion (existing `src/scripts/home.ts`, `public/motion.js`).
- **pnpm** only. Commands: `pnpm dev`, `pnpm run check`, `pnpm run build`, `pnpm test`.

## Hard rules
- Copy only from `docs/v4`. No invented claims, numbers, clients or stack details. Never ship `[CONFIRM …]` text.
- No prices. No Kit, Topmate, guides, newsletter signup, LinkedIn Insight Tag or ad pixels.
- No em dashes in shipped copy, one `h1` per page, no `href="#"`, real `alt` text on every image.
- Every page works with JavaScript off; islands only enhance.
- Work on branch `v4`. **Never push to `main`** (it deploys to production). Finish with a PR.

## Agent-operable UI (filled in during phase 5)
The islands expose these actions to in-browser agents (WebMCP, when supported), behind an `allow` list:
- `/work/`: switch the category filter tab
- `/work/<slug>/`: select a gallery image
- `/work-with-me/`: open/close an FAQ item; choose "What do you need?"; follow the booking link
Booking itself always happens on Cal.com, by the human.
