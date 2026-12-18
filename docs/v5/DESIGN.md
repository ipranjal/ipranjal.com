# Midnight Signal

V5 keeps the Midnight Blueprint foundation and gives the founder story more energy. Use the existing Syne, IBM Plex Sans and IBM Plex Mono families.

## Tokens

Canvas `#05060F`, deep `#080D1A`, panel `#111827`, ice `#D8ECF8`, fog `#9DA7BA`, blueprint `#B6D9FC`, violet `#663AF3` and violet text `#A48BFF`. Taskflo uses `#5850F4`; Corpusvision uses `#FD6F22` and `#EDEEFF`. Reserve `#D6FF3D` for small highlights.

Project surfaces: insurance `#2D9CDB`, TravelBaba `#1F4FD8`, 2xCrypto `#F5B700`, BakBak `#FF5E5B`, CORO `#FF8000`, clinical `#2BB39A`, insurance workflows `#663AF3`, Metro Home `#0E9F9A`, On Wheels `#E63946`, and Scrawler `#6A5ACD`. Use dark or light ink according to contrast, at least 4.5:1 for text.

Home hero display is `clamp(48px, 6.2vw, 80px)` and section display is `clamp(40px, 5vw, 80px)`. Display type uses Syne 700. Work cards use a 24px radius. The doors section retains the dark canvas. The shared page frame is at most 1360px wide with `clamp(20px, 3.5vw, 48px)` inline padding.

Styles are organized into `tokens.css`, `base.css`, shared component styles, `work.css`, and `home.css`. At narrow widths the hero accent is horizontally compressed to retain a single line.

Notes use three, two or one columns. The timeline is an equal-width, horizontally scrollable track at 1024px and wider, and a vertical list below that. The shared violet Connect card pairs direct links with a white note form. Quick picks enhance the note with JavaScript; the native form sends notes to Cal.com without it.

Work uses the same project-colour cards on Home and Work. At 1024px and wider, Home has a full-width feature followed by rows of two and three; Work has two full-width features followed by rows of two, three, two and three. Three-card rows become two plus one below 1024px, and all cards stack below 700px. Images retain the maker-shot aspect ratio. Incomplete filtered rows expand to fill the grid. Maker shots use responsive AVIF and WebP variants; the first three cards load eagerly.

Inner pages share the 1360px frame, a Syne 700 page header and the Home Connect card. Work filters use pressed pill controls and reflect their selection in `?tag=`. Case studies use project-colour hero bands, the existing architecture diagrams on dark panels, and content-driven sections that disappear when empty. Demo videos load their privacy-enhanced player only after a visitor chooses to play; the poster links to the original video without JavaScript. Notes reuse Home's cards and About reuses its timeline with the full set of entries.

## Motion

Motion is progressive enhancement. Text starts visible, and reduced-motion visitors see static, fully visible content. The marquee is the only continuous movement. Hover lifts apply only to fine hover-capable pointers.

`src/lib/motion.ts` provides hero word-rise and loop draw, a playback-rate-controlled marquee and a one-shot timeline line accent. Content has no scroll-entry fade. Counters start from their rendered value rather than resetting; final values remain visible without JavaScript. Years never count. The timeline is never pinned.

Doodles derive from the supplied set, inherit `currentColor`, and are decorative. Keep at most two visible per viewport and preserve their static shape without JavaScript.
