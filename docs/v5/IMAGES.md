# V5 image inventory

The maker-shot sources are at `https://d8j0ntlcm91z4.cloudfront.net/user_3IBcqhZ6vyuJuM1RRt1XwgPlpMX/`. Run `node scripts/fetch-work-images.mjs` to download them using Playwright. Each lives at `src/assets/work/<slug>/cover.png`; Astro optimizes these 2688 × 1520 PNGs for cards, case studies and social previews.

| Slug | Source file | Use | Alt text |
|---|---|---|---|
| `taskflo` | hf_20261214_185022_0d44032c-482a-4f3f-9a9a-6ae959a4b13a.png | Work card and case study | Taskflo Studio workflow canvas and audit log on a laptop and phone, against an indigo background with doodles |
| `insurance-document-extraction` | hf_20261214_185149_361b792a-e9b2-4e27-bdad-bd329368f799.png | Work card and case study | Illustrative UI for insurance document extraction, showing a policy and extracted fields on a laptop against a blue background |
| `travelbaba` | hf_20261214_185149_b421e743-9c81-4d93-93a6-b6e7cd53b1d1.png | Work card and case study | TravelBaba itinerary and route map on a laptop, with itinerary creation on a phone against a blue background |
| `2xcrypto` | hf_20261214_185148_71035d17-b8a1-4151-8e31-688caf7b04c1.png | Work card and case study | 2xCrypto trading chart and order book on a laptop with a phone wallet, against a yellow background |
| `bakbak` | hf_20261214_185148_a41556dc-5881-48ef-a924-b6f4bd04289f.png | Work card and case study | BakBak nearby feed, group conversation and chat on three phones against a coral background |
| `ordercoro` | hf_20261214_185147_29f9703d-5033-4e5a-9f8c-317cee061469.png | Work card and case study | CORO customer, shop, delivery and supplier app screens on four phones against an orange background |
| `clinical-study-portal` | hf_20261214_185147_24b99a15-04a1-4bc8-853a-b8a09ce86847.png | Work card and case study | Illustrative UI for a clinical study pre-enrollment dashboard on a laptop and screening form on a phone against a teal background |
| `insurance-ai-workflows` | hf_20261214_185148_d7891922-4b56-4d48-a078-278d3eeec116.png | Work card and case study | Illustrative UI for an insurance brokerage workflow, showing an inbox and human approval on a laptop against a violet background |
| `metro-home` | hf_20261214_185222_15c69147-35a4-4991-b984-4e25f2cd4908.png | Work card and case study | Metro Home room controls and PIN-locked vault on three phones against a teal background |
| `on-wheels` | hf_20261214_185022_ab54422c-5241-4197-b59d-6f75cd9bf328.png | Work card and case study | On Wheels bike service and appointment booking screens on two phones against a red background |
| `scrawler` | hf_20261214_185221_f77a1cf9-177b-4428-85c5-00f473607b6c.png | Work card and case study | Scrawler PHP code and terminal on a laptop against a violet background with doodles |
| `corpusvision` | Local Corpusvision v2 preview, captured by Playwright and composed by `scripts/compose-corpusvision.mjs` | Work card and case study | Corpusvision home page on a laptop against an orange blueprint background with white doodles |

The insurance, brokerage and clinical interfaces are illustrative. The insurance extraction image includes Taskflo branding; see the open item before treating it as a product screenshot.

The doodle source is `hf_20261214_185331_2e53751f-10e2-4208-a3e7-a29b15bc1578.svg`, saved at `src/assets/doodles/doodles.svg` and split into components in `src/components/doodles/`.

The existing portrait is `assets/pranjal-theme.png` (source predates v5; home, About and social previews). The seven existing note covers and their SVG sources remain under `src/assets/writing/`; their individual source filenames are recorded in `scripts/fetch-note-banners.mjs`. They are used for note cards and articles, including four unpublished drafts.

Existing diagrams and illustrations remain under `src/illustrations/`; their uses and provenance are documented in `docs/v4/IMAGES.md` and `scripts/diagrams/README.md`.
