# ipranjal.com v4: Page Content (visual-first)

*The copy and visual spec for every page. The plan is in `portfolio-site-plan.md`. **[CONFIRM: …]** marks a gap to fill before publishing. Don't publish a number until the project owner approves it.*

## Rules for every page
- **Show, don't tell.** Every section leads with a visual (screenshot, diagram, stat tile or timeline). Text is a caption to the visual.
- **Word budgets:** Home ≤ 150 words outside the cards · each case study ≤ 180 words · Work with me ≤ 250 · About ≤ 120.
- **Bullets:** at most 3 per block, at most 12 words each.
- **Diagrams:** use the existing blueprint illustration style (thin blueprint-blue lines, one violet highlighted path).
- **Screenshots:** in device frames (laptop or phone), with the blue-tinted treatment so they sit in the palette.
- **Voice:** first person, plain, specific.

---

## 0. Global

**Navigation:** Work · Work with me · About · Notes · **[Book a free intro call ↗]**
**Footer:** *Written by a human. Readable by agents.* · Research · For AI agents · Taskflo AI ↗ · LinkedIn ↗ · GitHub ↗ · hello@ipranjal.com · © 2026 · Privacy

**Global CTA block** (the end of every page)
- **Visual:** a small blueprint diagram: you → 1-hour call → a clear next step
- **Heading:** Building something that has to work?
- **Line:** The first hour is free. You leave with a clear next step either way.
- **Buttons:** [Book a free intro call ↗] · hello@ipranjal.com

---

## 1. Home `/`

### Hero
- **Visual:** portrait (blue-tinted) on the right; behind it, a slowly animating blueprint of scattered parts snapping into one system (reuse the current hero motion, simplified; static on mobile)
- **Label:** `00 / PRANJAL PANDEY`
- **Headline:** **I build AI systems that survive Monday morning.**
- **Sub (1 line):** AI workflows, agents and products, from architecture to production.
- **Buttons:** [Book a free intro call ↗] · [See my work →]

### Proof tiles (4 stat tiles)
| `13` | `19` | `M.Tech + PhD` | `5 industries` |
|---|---|---|---|
| years building | age I founded my first company | AI & Multi-Agent Systems, IIT Jodhpur | AI · fintech · social · foodtech · healthtech |

### Two doors (2 large illustrated cards)
| **[illustration: blueprint toolbox]** **Need something built?** AI workflows, AI products, a CTO on call → `/work-with-me` | **[illustration: two paths joining]** **Founder or investor?** Build together, or back Taskflo AI → `/work-with-me#founders` |
|---|---|

### Selected work (main visual section)
- **Label:** `01 / SELECTED WORK`
- **Heading:** A few things I've built.
- **Note (small mono):** `5 OF MANY · MORE ON /WORK`
- **Layout:** large screenshot cards, alternating left and right. Each card: device mockup, name, category chip, one line, role chip.

| Card | One line | Role chip | Visual |
|---|---|---|---|
| **Taskflo AI** · AI infra | Run AI agents in your own cloud. Every action checked and logged. | Founder | Studio screenshot or the 4-check flow diagram |
| **TravelBaba** · AI | Itinerary + quote for a travel agent in under a minute. | AI consultant & workflow dev | Laptop: itinerary builder |
| **2xCrypto** · Fintech | A crypto exchange, from trading engine to custom wallets on AWS. | Technical head | Laptop: trading screen |
| **BakBak** · Social | Your neighbourhood within 1 km: issues, shops, people. | Architecture & AI advisory | Phone: nearby feed |
| **CORO** · Foodtech | Order chai to your desk. Zero commission for the café. | Built the mobile app | Phone: ordering flow |

### How I work (3-step diagram)
- **Visual:** the existing Diagnose → Decide → Build component, shown as a 3-node blueprint path with icons
- **Captions:** *Find the real blocker* → *Make the trade-off explicit* → *Ship something your team can run*

### Now: Taskflo AI (banner)
- **Visual:** the existing `TaskfloShowcase`, with the diagram Studio → sealed bundle → your cloud → Authorise · Comply · Execute · Attest
- **Line:** The trust layer for enterprise AI agents. In development, talking with regulated enterprises.
- **Links:** [taskflo.ai ↗] · [Case study →]

### Short timeline (horizontal blueprint line with dots and logos)
| Year | Node |
|---|---|
| 2013 | Started coding at 15 · Gleron+ |
| 2017 | Freelance & consulting · food-delivery architecture |
| 2018 | Founded Corpusvision at 19 |
| 2021 | CTO, Mirakia |
| 2022 | Systems Architect, **PureSoftware** |
| 2023 | M.Tech + PhD, AI & Multi-Agent Systems, **IIT Jodhpur** |
| 2025 | Independent AI advisor |
| 2026 | Founded **Taskflo AI** · Partner Consultant, **Happiest Minds** |

[Full story →]

### Global CTA

---

## 2. Work `/work`

- **Heading:** Work
- **Line:** Selected projects across AI, fintech, social, foodtech and healthtech. I'm clear on each one about what I did.
- **Filters:** All · AI · Fintech · Social · Foodtech · HealthTech · Enterprise *(UI SDK Svelte Tabs, operable by agents, see §9)*
- **Grid (screenshot cards):** the 5 home cards, plus:

| Card | One line | Role | Visual |
|---|---|---|---|
| **uMotif: study pre-enrollment portal** · HealthTech | Pre-screening and enrolling participants for clinical studies. | Built at PureSoftware [CONFIRM: exact role] | Laptop: enrollment flow [CONFIRM: screenshots allowed?] |
| **AI workflow platform, US insurance brokerage** · Enterprise AI | Agent workflows for producers and servicers, inside a regulated business. | Partner Consultant (Happiest Minds) | Anonymised architecture diagram |
| **Insurance document extraction** · AI | Structured data from messy insurance documents with Azure Content Understanding. | Built the analyzers | Before → after diagram |
| **Corpusvision (2018–22)** · Platforms | Apps and platforms for multiple companies, from a company I started at 19. | Founder & CTO | Logo wall of client apps [CONFIRM] |

---

## 3. Case studies `/work/[slug]`

**Visual layout (the same for every case study):**
1. **Hero:** full-width screenshot in a device frame, plus name, one-liner and live link
2. **At a glance:** 4 tiles: *Role* · *Years* · *Industry* · *Stack (icon chips)*
3. **Problem:** one sentence, set large
4. **Architecture:** the centrepiece diagram, full width
5. **What I did:** 3 bullets with icons
6. **Gallery:** 3 screenshots, swipeable *(UI SDK)*
7. **Outcome:** stat tiles (approved numbers only)
8. **Quote:** the founder's photo and one line
9. **Next project →** and the global CTA

### 3.1 Taskflo AI `/work/taskflo`
- **One-liner:** The trust layer for enterprise AI agents.
- **At a glance:** Founder · 2026 → · AI infrastructure · Temporal, AWS, Azure [CONFIRM: rest of stack]
- **Problem:** Regulated companies can't let an AI agent touch production without knowing exactly what it may do.
- **Architecture:** Studio → signed sealed bundle → customer cloud (runtime + policy + audit log) → enterprise systems; a human-approval branch
- **What I did:**
  - Split design from runtime: data never leaves the customer's cloud
  - Built four checks on every action: Authorise · Comply · Execute · Attest
  - Declared bounds per workflow: cost, reach, irreversible actions, approvals
- **Outcome tile:** `In development` · talking with banking, insurance and healthcare teams
- **CTA:** Investor? → hello@ipranjal.com

### 3.2 TravelBaba `/work/travelbaba`
- **One-liner:** An itinerary and a quote for a travel agent in under a minute.
- **At a glance:** AI consultant & workflow developer · [CONFIRM: years] · AI / travel · [CONFIRM: stack]
- **Problem:** Small travel agents lose hours building every itinerary and quotation by hand.
- **Architecture:** agent brief → preference parsing → AI itinerary engine → agent edits → quote → PDF / invoice / voucher → WhatsApp
- **What I did:** [CONFIRM: your exact work]
  - Designed the AI workflow from client brief to a day-by-day plan
  - Kept the agent in control: review, edit, manual mode
  - Connected the output to quotes, invoices and vouchers
- **Outcome tiles:** [CONFIRM: permission to show 500+ agents · 1K+ itineraries · 150+ countries]

### 3.3 2xCrypto `/work/2xcrypto`
- **One-liner:** A crypto exchange, built end to end.
- **At a glance:** Technical head · [CONFIRM: years] · Fintech · AWS + [CONFIRM]
- **Problem:** An exchange has to match orders correctly and keep money safe, under heavy market load.
- **Architecture:** clients → API → matching engine → ledger → wallet service (hot / cold) → chains; KYC and admin on the side; all on AWS
- **What I did:**
  - Built the exchange platform end to end
  - Designed custom wallet infrastructure [CONFIRM: chains, key management]
  - Ran the AWS infrastructure: security, scaling, monitoring
- **Outcome tiles:** [CONFIRM: users · coins · volume · uptime]

### 3.4 BakBak `/work/bakbak`
- **One-liner:** Your neighbourhood within 1 km: issues, shops, people.
- **At a glance:** Architecture & AI advisory · [CONFIRM: years] · Social · [CONFIRM: stack]
- **Problem:** Neighbourhood life runs on scattered WhatsApp groups that nobody can search.
- **Architecture:** location-first: geo index → nearby feed · Mudda (civic issues) · Dukaan (local shops) · communities; translation layer for 8 languages
- **What I did:** [CONFIRM: specifics]
  - Shaped the location-first architecture
  - Advised where AI fits: [CONFIRM: translation / moderation / routing]
  - [CONFIRM]
- **Outcome tiles:** Live on iOS + Android · 8 languages · [CONFIRM: OK to show 1,000+ neighbours]

### 3.5 CORO (Ordercoro) `/work/ordercoro`
- **One-liner:** Order chai to your desk. Zero commission for the café.
- **At a glance:** Built the mobile app from scratch · [CONFIRM: years] · Foodtech · Flutter + [CONFIRM: backend]
- **Problem:** Delivery apps' commissions are too high for small cafés and tea stalls.
- **Architecture:** customer app → orders → merchant app; digital khata (pay later); Explore feed
- **What I did:**
  - Built the Flutter app from the ground up, hand-coded before AI tools
  - [CONFIRM: ordering flow, khata, real-time status]
  - [CONFIRM: platform architecture in 2017?]
- **Outcome tiles:** Piloted at a Mumbai business park · opened India-wide Feb 2023 · [CONFIRM: your stats]

### 3.6 uMotif study pre-enrollment portal `/work/umotif` *(added later)*
- **One-liner:** Getting the right participants into clinical studies, faster.
- **At a glance:** [CONFIRM: role] at PureSoftware · [CONFIRM: years] · HealthTech · [CONFIRM: stack]
- **Problem:** [CONFIRM: e.g. manual pre-screening slowed study enrollment]
- **What I did:** [CONFIRM]
- **Note:** check that you're allowed to name uMotif and show screens.

---

## 4. Work with me `/work-with-me`

- **Heading:** I build. I don't just advise.
- **Line:** A few projects at a time. Every engagement starts with a free one-hour call. No rate card; we scope it together.

### Offers (3 illustrated cards)
| **[icon: connected nodes]** **AI workflows & agents** | **[icon: rocket on blueprint]** **AI products & MVPs** | **[icon: compass]** **Fractional CTO** |
|---|---|---|
| Automate a real process, with permissions, approvals and logs. Runs in your cloud. | From idea to launched v1: product, AI and infrastructure. | Architecture, hiring, reviews and roadmap, without a full-time hire. |

**Small strip:** *Want to start small? We can begin with a short sprint on one workflow.*

### How it works (4-step horizontal diagram)
`01 Free call (60 min)` → `02 Written proposal` → `03 Build, with weekly demos` → `04 Handover & docs`

### Founders & investors `#founders` (2 cards)
| **Building something?** | **Investing?** |
|---|---|
| I sometimes build with founders for cash + equity, when I believe in the problem and the person. | **Taskflo AI:** the trust layer for enterprise AI agents. In development. |
| [Book a call ↗] | [taskflo.ai ↗] · hello@ipranjal.com |

### Not a fit if… (3 short chips)
`You want a slide deck, not a system` · `Cheapest wins` · `Uber clone by Friday`

### FAQ *(UI SDK accordion)*
- **Where are you?** India (IST); I work with teams globally.
- **Do you work alone?** I lead and build, and bring in trusted engineers when needed.
- **Which models?** Whatever fits: OpenAI, Anthropic, Google or open source.
- **NDA?** Yes.
- **Cost?** Scoped on the first call. No surprises after that.

---

## 5. About `/about`

- **Visual:** a large portrait, plus the full timeline as a vertical blueprint line with logos and years
- **Heading:** Building things since I was 15.
- **Text (≤ 120 words):**
  I built my first social network at 15. I founded a company at 19 and shipped apps for other businesses for four years. Then I was a CTO, then a systems architect at PureSoftware, building enterprise platforms and early AI integrations. Now I'm a Partner Consultant at Happiest Minds and founder of Taskflo AI.
  Since 2023 I've been at IIT Jodhpur doing an M.Tech + PhD in AI and Multi-Agent Systems: how many agents share resources fairly. It turned out to be the same question I work on every day, which is how to make AI agents do real work safely.
- **Full timeline:** Gleron+ (2013) · TGConnect, Akkado, Ordercoro, Whizcrow (2015–18) · Corpusvision (2018–22) · Mirakia CTO (2021–22) · PureSoftware (2022–26) · IIT Jodhpur M.Tech + PhD (2023–) · Independent AI advisor (2025–) · Taskflo AI (2026–) · Happiest Minds (2026–)
- **Links:** LinkedIn · GitHub · Google Scholar · hello@ipranjal.com

---

## 6. Notes `/notes` (redirect `/writing`)
- **Visual:** cards with banner art (keep the existing banners)
- **Line:** Build logs and lessons from shipping.

## 7. Research `/research` (footer)
- **Line:** My research at IIT Jodhpur is in AI and Multi-Agent Systems: fair allocation among many agents. Papers in plain language.

## 8. 404
- **Visual:** a broken blueprint diagram
- **Heading:** This page didn't survive Monday morning.
- **Links:** [My work →] · [Book a call ↗]

---

## 9. SEO and agent layer ("agents welcome")

**Principle:** humans and agents get the same facts. Every agent file is generated from the same content collections at build time, so nothing drifts.

### 9.1 Classic SEO
- `sitemap.xml`: update `sitemap.xml.ts` with all new pages, case studies and notes, with `lastmod`. Remove the deleted pages.
- Submit the sitemap to Google Search Console and Bing Webmaster Tools; turn on IndexNow pings on deploy (Bing also feeds several AI search tools).
- Each page gets a unique title and description, a canonical URL and an OG image. **Auto-generate a 1200×630 OG image per case study** (screenshot + name + role).
- **JSON-LD:** `Person` on every page (name, jobTitle, alumniOf IIT Jodhpur, sameAs LinkedIn/GitHub/Scholar, `knowsAbout`) · `ProfessionalService` with 3 `Offer`s (no price) on `/work-with-me` · `CreativeWork` per case study (about, author, url, dateCreated) · `BreadcrumbList` · `WebSite` · `FAQPage` on `/work-with-me`.
- Semantic HTML: one `h1` per page, real `alt` text on every screenshot (agents read it), no text baked into images.
- Redirects for removed URLs (`/business`, `/guide`, `/kit`, `/individuals`, `/writing`).

### 9.2 Agent discovery files (static, generated at build)
- **`robots.txt`:** allow everything; welcome AI crawlers by name (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-User`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`); add a `Content-Signal: search=yes, ai-input=yes, ai-train=yes` line and the `Sitemap:` line. Check that no CDN or bot setting blocks AI crawlers.
- **`/llms.txt`:** a curated map: who I am, what I offer, case-study links (to `.md` mirrors), how to book, contact.
- **`/llms-full.txt`:** all the facts and case studies in one file.
- **Markdown mirrors:** every page also built as `.md` (e.g. `/work/taskflo.md`), linked from the HTML with `<link rel="alternate" type="text/markdown">`. *(GitHub Pages can't do `Accept: text/markdown` content negotiation; mirrors + links are the static equivalent.)*
- **`/agents` page ("For AI agents"):** a short human-readable page for agents acting for a user. It lists the canonical facts, what I take on, how to book (the Cal.com link, with the intake questions listed so an agent can prepare answers), the email, and what not to claim (no prices; Taskflo is pre-customer).

### 9.3 Agent-operable UI (UI SDK)
- Use **UI SDK** (ui-sdk.dev, Vercel Labs) for every interactive component, so agents can read and drive them without screenshots: Work filters (**Tabs**), case-study gallery, FAQ, and a "What do you need?" picker (**Select**) on `/work-with-me` that prefills the Cal.com link.
- Wire the **agent bridge** (`createAgent`) and register its tools with **WebMCP**, so in-browser agents can see the components and use their actions. Use the `allow` callback to permit only safe actions (filter, open, choose a topic, open the booking link). Booking itself stays with the human on Cal.com.
- **Stack:** Astro + **Svelte 5 islands** (`@astrojs/svelte`), using **UI SDK for Svelte** (`@ui-sdk/svelte`, `@ui-sdk/core`) for these components only. Pages stay `.astro`, and the design is unchanged. Agent notes for the codebase are in `AGENTS.md`.

### 9.4 Checks before launch
- Run the Cloudflare Agent Readiness scan, Lighthouse (SEO, accessibility, performance) and the Google Rich Results test.
- Ask ChatGPT, Claude and Perplexity "Who is Pranjal Pandey and what does he build?" once a month, and track whether the answers match `/llms.txt`.

---

## 10. Cal.com event
- **Name:** Free intro call · **60 min** · Google Meet
- **Description:** Tell me what you're building. You'll leave with a clear next step, whether or not we work together.
- **Questions:** (1) What are you building or fixing? · (2) Company needing a build / founder / investor · (3) When do you want to start? · (4) Link (optional)

---

## 11. Outreach messages

**A. Project founders (TravelBaba, BakBak, 2xCrypto, CORO)**
> Hi {name}, I'm rebuilding my site around work I've shipped, and {project} is one I'm proud of. OK if I feature it as a case study? I'll send the draft first. If you're comfortable: a 1-line quote, approval to mention {numbers}, and an intro to any founder who needs an AI product or workflow built.

**B. Warm network (40 people)**
> Hi {name}, quick update: I'm now building AI systems for founders and companies (agent workflows, AI products, fractional CTO work), alongside my PhD and Taskflo AI. Recent work is at ipranjal.com/work. If you know anyone trying to get something like this built, I'd love an intro. The first call is a free hour.

**C. LinkedIn, one case study a week:** one-line hook → 3 lines on the decision that mattered → the result → the case-study link. **Always lead with the architecture diagram or a screenshot as the image.**
