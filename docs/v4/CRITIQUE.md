# CRITIQUE: ipranjal.com v4 final review

*Reviewed against the final production build, responsive routes and current source. Original findings are retained as resolved records below.*

**Overall:** resolved P0, P1 and P2 findings. Work cards and case-study heroes use framed project images; architecture diagrams are confined to case studies. The build, route and content checks pass. Mobile Lighthouse remains unrun because the environment blocked its command; no score is claimed.

## P0: resolved

1. **Showcase had no product imagery.** Fixed: every work entry has a framed hero; cards use responsive `Picture` output in AVIF/WebP, 16:9. First home card alone is eager/high priority.
2. **Case-study hero repeated the diagram.** Fixed: case-study hero uses its hero image; architecture SVG appears only in “How it fits together.”
3. **Diagram text leaked into reading order.** Fixed: diagrams render as images with descriptive alt text and a single caption; Markdown mirrors keep one-sentence descriptions.
4. **2xcrypto.com failed to load.** Fixed: removed external project link and retained case study. Current hero is an illustrative fallback, not a product screenshot; archive capture remains an open item in `OPEN-ITEMS.md`.

## P1: resolved

5. **Home was too long.** Fixed: desktop home measures 4,484 px, within the 4,500 px target; featured work uses a large first card and compact remainder.
6. **Proof tiles wrapped badly.** Fixed: values are `13`, `19`, `PhD`, `5`; labels sit below values and avoid mid-word wrapping. Hero caption uses “M.Tech + PhD, IIT Jodhpur.”
7. **Timeline hid 2026.** Fixed: desktop timeline wraps to a 4-column grid; mobile uses a vertical line. 2026 is present.
8. **Diagrams were unreadable on mobile.** Fixed: diagrams retain readable width in a horizontally scrollable region with a visible hint.
9. **At-a-glance facts wasted space.** Fixed: compact facts strip omits unknown fields.
10. **2xCrypto diagram label overlapped.** Fixed: moved label; all architecture SVGs were checked in the production render.
11. **Starter sprint looked like stray text.** Fixed: converted it to a card with illustration and booking link.

## P2: resolved

12. **Two visual languages competed.** Product imagery is used for project cards and case-study heroes; blueprint diagrams appear only in case-study architecture sections.
13. **Mobile header CTA was tight.** Fixed: CTA shortens to “Book a call” below 400 px.
14. **Hero caption wording was inconsistent.** Fixed: uses “M.Tech + PhD, IIT Jodhpur.”
15. **Work page lacked featured/non-featured rhythm.** Fixed: five featured projects use larger cards; four non-featured projects use compact cards.

## Verification

- [x] 21 routes checked at CSS widths 375 and 1440; each has one `h1` and no horizontal page overflow.
- [x] JavaScript-blocked Work page retains all nine cards; Work with me retains native FAQ details and need-selection form.
- [x] Keyboard checks passed for skip link and Work tabs; native FAQ opens, NeedPicker selects by keyboard, and booking form submits selected need. Reduced-motion mode disables motion.
- [x] `pnpm run check && pnpm run build && pnpm test` passes; build verifies heroes and generated metadata.
- [ ] Mobile Lighthouse: blocked by shell allowlist; scores remain unknown.
