# Midnight Signal

V5 keeps the Midnight Blueprint foundation and gives the founder story more energy. Use the existing Syne, IBM Plex Sans and IBM Plex Mono families.

## Tokens

Canvas `#05060F`, deep `#080D1A`, panel `#111827`, ice `#D8ECF8`, fog `#9DA7BA`, blueprint `#B6D9FC`, violet `#663AF3` and violet text `#A48BFF`. Taskflo uses `#5850F4`; Corpusvision uses `#FD6F22` and `#EDEEFF`. Reserve `#D6FF3D` for small highlights.

Project surfaces: insurance `#2D9CDB`, TravelBaba `#1F4FD8`, 2xCrypto `#F5B700`, BakBak `#FF5E5B`, CORO `#FF8000`, clinical `#2BB39A`, insurance workflows `#663AF3`, Metro Home `#0E9F9A`, On Wheels `#E63946`, and Scrawler `#6A5ACD`. Use dark or light ink according to contrast, at least 4.5:1 for text.

Home hero display is `clamp(56px, 9vw, 150px)` and section display is `clamp(44px, 6vw, 96px)`. Cards use a 26px radius. The ice section interrupts the midnight rhythm once.

## Motion

Motion is progressive enhancement. Text starts visible, and reduced-motion visitors see static, fully visible content. The blueprint grid and marquee are the only continuous movement. Pointer effects apply only to fine hover-capable pointers.

`src/lib/motion.ts` provides short reveals and stagger, hero word-rise, counters from 60%, 6px magnetic buttons, 3-degree tilt, pointer spotlight, playback-rate-controlled marquee, desktop pinned timeline and 750ms doodle draw-in. Years never count. Mobile timelines remain vertical.

Doodles derive from the supplied set, inherit `currentColor`, and are decorative. Keep at most two visible per viewport and preserve their static shape without JavaScript.
