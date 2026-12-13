# CRITIQUE: ipranjal.com v4 (local build, 13 Dec 2026)

*Reviewed at http://127.0.0.1:4321 on desktop (1024 px pane) and mobile (375 px): Home, Work, the 2xCrypto case study and Work with me. Not reviewed: About, Notes, Research, /agents, 404, JS-off and keyboard runs. Run those before the PR.*

**Overall:** the structure, copy and tone match the v4 plan, and the nav, CTA, offers and founders sections work. The biggest problem is the **work showcase**. Every project is shown as a small architecture diagram inside an empty laptop or phone frame. It reads as placeholder content, which undercuts the whole "proof of work" idea. Fixing visuals (P0) matters more than everything else here combined.

---

## P0: fix before launch

### 1. The showcase has no real product images
- **Seen:** on Home and `/work`, all 9 cards show an SVG architecture diagram inside a CSS device frame. On phone frames (BakBak, CORO) a tiny diagram floats inside a huge empty phone, which looks broken. On mobile the diagram text is about 6–8 px and unreadable.
- **Fix:** replace every showcase visual with a **real product image** (screenshot in a themed device mockup), following `docs/v4/IMAGES.md`. Architecture diagrams appear **only inside the case study**, in the "How it fits together" section.
- **Where:** `WorkCard.astro`, `DeviceFrame.astro`, `src/content/work/*.md` (`hero`, `card`).

### 2. Case-study hero repeats the architecture diagram
- **Seen:** `/work/2xcrypto/` shows the same diagram in the hero frame and again under "How it fits together".
- **Fix:** the hero uses the product image (`hero`); the diagram appears once, in the architecture section.

### 3. Diagram text leaks into reading order
- **Seen:** the page text of `/work/2xcrypto/` starts with "CLIENTS Apps KYC · ADMIN API MATCHING ENGINE…" before the `h1`, and the diagram text appears twice. Screen readers, search snippets and agents all read this first.
- **Fix:** inline SVGs get `role="img"` and `aria-labelledby` pointing to their `<title>`/`<desc>`, with their text not exposed separately; any decorative copy gets `aria-hidden="true"`. Better still, render diagrams as `<img src="…svg" alt="…">`. Keep the diagram description in the Markdown mirror as one sentence.

### 4. 2xcrypto.com doesn't load
- **Seen:** the site failed to load in the browser and in an earlier fetch. A dead "Visit 2xCrypto ↗" link hurts credibility on the strongest end-to-end project.
- **Fix:** check whether the site is live. If not, remove the live link (keep the case study) and log it in `OPEN-ITEMS.md`. Screenshots will have to come from Pranjal's archive.

---

## P1: should fix

### 5. Home is too long
- **Seen:** 6,231 px on desktop and 8,836 px on mobile. Five alternating full-width work cards take about 700 px each.
- **Fix:** show the 5 projects as a 2-column grid (with the first card larger) or as smaller alternating rows (image about 55% width, max 420 px tall). Target ≤ 4,500 px on desktop.

### 6. Proof tiles wrap badly
- **Seen:** "M.Tech + PhD" wraps across two lines, and on mobile "5 industries" breaks mid-word ("industrie / s"). The label sits *above* the value ("age I founded my first company" → "19"), so it reads backwards.
- **Fix:** keep values short (`13`, `19`, `PhD`, `5`), put the label under the value, use `overflow-wrap: normal; hyphens: none`, and reduce the value size on mobile (`clamp(28px, 7vw, 40px)`).

### 7. Timeline is cut off
- **Seen:** the horizontal timeline overflows at desktop width and stops at "2025 Independ…". The 2026 node (Taskflo AI + Happiest Minds), the most important one, is hidden, and nothing shows that the row scrolls.
- **Fix:** use a wrapping 4×2 grid on desktop and a vertical line on mobile. Or keep the scroll, but add scroll-snap, edge fades, arrow buttons, and start scrolled to the end.

### 8. Diagrams don't work on mobile
- **Seen:** architecture diagrams scale down to an unreadable size at 375 px.
- **Fix:** give each diagram a stacked portrait version for small screens (`<picture>` with `media="(max-width: 600px)"`), or let it scroll horizontally at a readable size with a "scroll →" hint.

### 9. Case study "at a glance" wastes space
- **Seen:** Role and Industry tiles are large, and the Stack tile spans the full width with a single "AWS" chip. Years is missing, so the grid looks unbalanced.
- **Fix:** one compact row of 3–4 tiles. Omit any empty tile entirely, or merge them into a single "facts" strip: `Technical head · Fintech · AWS`.

### 10. 2xCrypto diagram label overlaps
- **Seen:** in `arch-2xcrypto.svg`, "KYC · ADMIN" overlaps the box border.
- **Fix:** widen the box or move the label. Check every `arch-*.svg` at 1x and on mobile.

### 11. Starter sprint line looks like stray text
- **Seen:** on `/work-with-me/`, "Want to start small?…" shows as a thin text line with a left border between sections.
- **Fix:** make it a small callout card with an icon and a "Book a call" link, aligned to the offer grid.

---

## P2: polish

12. **Two visual languages:** 3D-style icons (doors, Diagnose/Decide/Build, offers) next to flat blueprint line diagrams. Once real product images are in, keep the 3D icons for "how I work" and offers, and use line diagrams only in case studies.
13. **Mobile header:** the "Book a free intro call" button plus "Menu" is tight at 375 px. Shorten it to "Book a call" below 400 px.
14. **Hero caption:** "PhD researcher, IIT Jodhpur" should match the agreed wording: "M.Tech + PhD, IIT Jodhpur".
15. **Work page rhythm:** once images exist, give featured projects larger cards and the four non-featured ones (uMotif, insurance ×2, Corpusvision) a compact row.

---

## Checks still to run
- [ ] About, Notes, Research, /agents, 404, Privacy: visual pass at 375 and 1440 px
- [ ] JS disabled: Work filter shows all cards, FAQ is readable
- [ ] Keyboard tab-through on Work filter, FAQ and NeedPicker
- [ ] `prefers-reduced-motion` on the hero
- [ ] Lighthouse (mobile) after the images land; watch LCP with new hero images (use responsive `srcset`, WebP/AVIF, `fetchpriority="high"` only on the first card)
