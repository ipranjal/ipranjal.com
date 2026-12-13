# ipranjal.com

Pranjal Pandey's personal site, built with Astro and Svelte 5 islands and deployed to GitHub Pages.

## Development

Requires Node 22.12 or newer and pnpm 10.32.1.

```sh
pnpm install
pnpm dev
```

Validate and preview:

```sh
pnpm run check
pnpm run build
pnpm test
pnpm run preview
```

## Editing

- Page copy, visual specifications and canonical facts: [docs/v4/](docs/v4/)
- Work and writing content: [src/content/](src/content/)
- Site links and structured content: [src/data/site.ts](src/data/site.ts)
- Images and illustrations: [src/assets/](src/assets/) and [src/illustrations/](src/illustrations/)
- Shared styles: [src/styles/global.css](src/styles/global.css)

The site has no newsletter, guide downloads or Kit integration.

## Deployment

The GitHub Pages workflow runs on pushes to `main` and deploys validated `dist/` output. Local builds do not publish changes.
