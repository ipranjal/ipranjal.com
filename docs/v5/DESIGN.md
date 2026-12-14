# Midnight Signal

V5 keeps the Midnight Blueprint foundation and gives the founder story more energy. Use the existing Syne, IBM Plex Sans and IBM Plex Mono families.

## Tokens

Canvas `#05060F`, deep `#080D1A`, panel `#111827`, ice `#D8ECF8`, fog `#9DA7BA`, blueprint `#B6D9FC`, violet `#663AF3` and violet text `#A48BFF`. Taskflo uses `#5850F4`; Corpusvision uses `#FD6F22` and `#EDEEFF`. Reserve `#D6FF3D` for small highlights.

Project surfaces: insurance `#2D9CDB`, TravelBaba `#1F4FD8`, 2xCrypto `#F5B700`, BakBak `#FF5E5B`, CORO `#FF8000`, clinical `#2BB39A`, insurance workflows `#663AF3`, Metro Home `#0E9F9A`, On Wheels `#E63946`, and Scrawler `#6A5ACD`. Use dark or light ink according to contrast, at least 4.5:1 for text.

Home hero display is `clamp(48px, 6.2vw, 80px)` and section display is `clamp(40px, 5vw, 80px)`. Display type uses Syne 700. Cards use a 26px radius. The doors section retains the dark canvas.

Styles are organized into `tokens.css`, `base.css`, shared component styles, `work.css`, and `home.css`. At narrow widths the hero accent is horizontally compressed to retain a single line.

How I work and Field notes occupy separate sections. Method cards use three columns on desktop; notes use three, two or one. The timeline is an equal-width, horizontally scrollable track at 1024px and wider, and a vertical list below that.

Work uses the same project-colour cards on Home and Work. Taskflo leads as a full-width feature, with a 60/40 image and copy split on desktop. Standard cards contain their images in 16:10 frames and align their subgrid rows in three, two or one columns. Incomplete filtered rows expand to fill the grid. Maker shots use responsive AVIF and WebP variants; the feature and first Work row load eagerly.

## Motion

Motion is progressive enhancement. Text starts visible, and reduced-motion visitors see static, fully visible content. The blueprint grid and marquee are the only continuous movement. Pointer effects apply only to fine hover-capable pointers.

`src/lib/motion.ts` provides short reveals and stagger, hero word-rise, counters from 60%, 6px magnetic buttons, 2-degree tilt, pointer spotlight, playback-rate-controlled marquee and 750ms doodle draw-in. Years never count. The timeline is never pinned.

Doodles derive from the supplied set, inherit `currentColor`, and are decorative. Keep at most two visible per viewport and preserve their static shape without JavaScript.
