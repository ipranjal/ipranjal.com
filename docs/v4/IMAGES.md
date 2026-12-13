# IMAGES: product showcase images for v4

*How to make and use the work images. Rule: **the showcase shows the product; the architecture lives inside the case study.** Fixes CRITIQUE #1–#2.*

## 1. What each project needs

| File | Size | Used in |
|---|---|---|
| `src/assets/work/<slug>/hero.png` | 2400 × 1500 (16:10) | Case-study hero, home showcase card |
| `src/assets/work/<slug>/card.png` | crop of hero, 1600 × 1000 | `/work` grid (optional; Astro can crop the hero) |
| `src/assets/work/<slug>/og.png` | 1200 × 630 | Open Graph (generated from hero with `getImage`) |
| `src/assets/work/<slug>/gallery-1..3.png` | 1600 × 1000 or 1080 × 1920 (phone) | Case-study gallery (optional) |

Astro converts to WebP/AVIF at build. Keep the sources as PNG.

**Slugs:** `taskflo`, `travelbaba`, `2xcrypto`, `bakbak`, `ordercoro`, `umotif`, `insurance-ai-workflows`, `insurance-document-extraction`, `corpusvision`

## 2. Shared visual style (append to every prompt)

> Dark premium product showcase on a deep midnight navy background (#05060F), faint technical blueprint grid lines in icy blue (#B6D9FC at about 8% opacity), soft violet rim light (#663AF3) behind the device, subtle cool reflections, calm and precise, lots of negative space, studio-lit, high detail, 16:10 composition, device centred slightly right, no people, no hands, no extra text, no logos other than what is on the supplied screen, no watermarks.

The look is "Midnight Blueprint": midnight canvas, icy-blue line accents and one violet glow. Never use light or white backgrounds, stock-photo desks, plants or coffee cups.

## 3. Projects with a live site: real screenshots in themed mockups

### Step A: capture real screenshots (Pranjal, about 15 minutes)
Use Chrome DevTools, not the OS screenshot tool, so you get exact size and 2× sharpness:
1. Open the site, then press **Cmd+Opt+I** → **Cmd+Shift+M** (device toolbar).
2. **Desktop:** set Responsive **1440 × 900**, DPR **2**, then **⋮ → Capture screenshot** (the viewport, not full size).
3. **Phone:** choose **iPhone 14 Pro** (393 × 852, DPR 3), then **Capture screenshot**.
4. Save to `ipranjal-website/.shots/<slug>-desktop.png` / `<slug>-phone-1.png` (`.shots/` is git-ignored; add it to `.gitignore` if it's missing).

| Project | Capture | Notes |
|---|---|---|
| **Taskflo AI** (taskflo.ai) | Desktop hero; best is a **Studio** workflow screen from the product | The Studio UI sells it far better than the marketing page |
| **TravelBaba** (travelbaba.ai) | Desktop hero, plus an **itinerary builder / generated itinerary** screen from the app (logged in) | The landing hero is light-themed; the mockup frame carries the dark theme |
| **2xCrypto** (2xcrypto.com) | **Site didn't load during review.** Use an archived trading-screen screenshot | If there's no screenshot, use the generated fallback in §4 |
| **BakBak** (bakbakindia.com) | **Phone:** 2–3 app screens (nearby feed, Mudda, Dukaan): App Store screenshots or the app itself | Mobile-first product, so use a phone mockup |
| **CORO** (ordercoro.com) | **Phone:** 2 app screens (menu/order, khata) | Same as BakBak |

### Step B: make the themed mockup in Higgsfield
1. Upload the screenshot (`media_upload`, or the Higgsfield web uploader).
2. `generate_image` with the screenshot as a reference. For the model, use one whose `models_explore` purpose is *editing a supplied image while keeping the rest unchanged*, so the UI stays pixel-faithful.
3. Prompt (desktop):
   > Place the supplied website screenshot, unchanged and fully legible, on the screen of a slim dark space-grey laptop, three-quarter view slightly from the left. [STYLE BLOCK]
4. Prompt (phone):
   > Place the two supplied app screenshots, unchanged and fully legible, on two slim black smartphones, one upright in front and one slightly behind and tilted, floating. [STYLE BLOCK]
5. Reject any result where the screen text is altered, blurred or invented. The screen must be the real product.

**Fallback when an edit model distorts the UI:** generate **one empty-screen laptop scene and one empty-screen two-phone scene** once (same style, the screens solid #00FF00), then composite every screenshot into them with a small `sharp` perspective-warp script (`scripts/compose-showcase.mjs`). It's consistent and faithful, and costs only 2 generations.

## 4. Projects without a public screen: generated images

No fake brand names, no readable fake text, and no fake metrics. The UI is abstract (shapes, bars, blocks) so nothing pretends to be a real screenshot.

| Slug | Prompt (+ STYLE BLOCK) |
|---|---|
| `umotif` | A slim laptop showing an abstract clinical-study enrollment dashboard: a vertical step progress tracker, eligibility checklist cards with check marks, a participant funnel chart, soft teal and blue accent bars, no readable text. A small medical-trial pictogram (clipboard with a heart-rate line) floating in thin blueprint lines beside it. |
| `insurance-ai-workflows` | A wide dark monitor showing an abstract AI workflow canvas: connected rounded nodes for intake, policy check, human approval and audit, one path glowing violet, a side panel of approval cards, no readable text. Thin blueprint-line insurance shield icon floating nearby. |
| `insurance-document-extraction` | Floating stack of semi-transparent insurance documents on the left (abstract lines, no readable text) flowing through a glowing scan line into structured data cards and a clean table on the right, the transformation drawn with thin icy-blue blueprint lines and a violet highlight. |
| `corpusvision` | A tidy arrangement of three slim smartphones and one tablet showing varied abstract app interfaces (feeds, dashboards, maps, e-commerce cards), no readable text or logos, arranged like a portfolio flat-lay on a dark blueprint grid. |
| `2xcrypto` (fallback only) | A slim laptop showing an abstract dark crypto-exchange trading screen: candlestick chart in green and red, an order book with depth bars, a buy/sell panel, a wallet balance card with a shield icon, no readable brand names or real numbers. |

Generate 2 variants each and keep the best. Same aspect ratio for all (16:10).

## 5. Wiring into the site (agent)
- `src/content/work/<slug>.md` frontmatter:
  ```yaml
  hero: { image: ../../assets/work/<slug>/hero.png, alt: "<Project> shown on a laptop: <what the screen shows>", framed: true }
  gallery: [ { image: ../../assets/work/<slug>/gallery-1.png, alt: "...", device: phone } ]
  ```
- `framed: true` means the image already contains the device. **`DeviceFrame.astro` must then render the image bare** (no CSS laptop/phone frame) and fall back to the CSS frame only for raw screenshots.
- `WorkCard.astro` and the case-study hero use `hero`. **Never render `arch-*.svg` in cards or heroes.** It belongs only in the "How it fits together" section.
- Use `<Image>`/`<Picture>` with `widths={[640, 960, 1280, 1600]}` and `sizes`, `formats={['avif','webp']}`, `loading="lazy"` except on the first visible card (`loading="eager"`, `fetchpriority="high"`).
- OG: `getImage({ src: hero, width: 1200, height: 630, fit: 'cover' })` passed to the Layout.
- Alt text describes what the screen shows, because agents and screen readers rely on it.
- Update `scripts/verify-build.mjs` to fail when a featured project has no `hero`.

## 6. Status (13 Dec 2026): generated ✅

All 9 hero images were generated in Higgsfield (GPT Image 2.6, high quality, 2688 × 1520, 16:9). The real-site heroes use live screenshots captured with thum.io at 1440 × 900 (desktop) and 390 × 844 (phone) as reference images.

**To get them into the repo, run once on your machine:**
```sh
node scripts/fetch-work-images.mjs
```
It writes `src/assets/work/<slug>/hero.png` for every slug below.

| Slug | Image | Source | Alt text to use |
|---|---|---|---|
| `taskflo` | laptop, real taskflo.ai homepage | live screenshot | Taskflo website on a laptop: "The trust layer for enterprise AI agents" with the four-check flow |
| `travelbaba` | laptop, real travelbaba.ai homepage | live screenshot | TravelBaba on a laptop: AI platform for travel agents with itinerary previews |
| `ordercoro` | laptop, real ordercoro.com homepage with app screens | live screenshot | CORO website on a laptop showing the ordering app on three phones |
| `bakbak` | laptop + phone, real bakbakindia.com (desktop + mobile) | live screenshots | BakBak on a laptop and a phone: "Your neighbourhood, finally online" with the nearby feed |
| `2xcrypto` | laptop, abstract dark trading screen | generated (site was down) | A crypto exchange trading screen with a candlestick chart, order book and wallet panel |
| `umotif` | laptop, abstract enrollment dashboard | generated | A clinical-study enrollment dashboard with a step tracker, eligibility checks and a funnel |
| `insurance-ai-workflows` | wide monitor, abstract agent workflow canvas | generated | An AI workflow canvas with intake, policy check, human approval and audit steps |
| `insurance-document-extraction` | documents → structured data | generated | Insurance documents flowing through a scan into structured data fields and a table |
| `corpusvision` | phones + tablet flat-lay | generated | A set of mobile and tablet apps: social feed, analytics, delivery map and shop |

**Note:** the 2xCrypto image is illustrative, not the real product. Replace it with a real screenshot-based mockup when one is available (same Step B prompt). The site was down on 13 Dec.

**Aspect ratio:** the images are 16:9 (not 16:10 as in §1). Use `aspect-ratio: 16 / 9` on the card and hero containers and `fit: 'cover'` for crops.

**Regenerating:** the reference screenshots live in Higgsfield media (`taskflo-desktop.png`, `travelbaba-desktop.png`, `ordercoro-desktop.png`, `bakbak-desktop.png`, `bakbak-phone.png`). Prompts are in §3–§4. About 2 credits per image at high/2k.
