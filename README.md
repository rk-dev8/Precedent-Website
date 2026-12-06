# Precedent Website

The marketing website for **Precedent**, preconstruction software for general contractors. Precedent drafts scope, quantities and pricing from a contractor's own past bids.

This is an **informational website**: a single static page that explains the product and gives contact details for booking a pilot. It has no backend, database, authentication or form submissions. Contact happens through `mailto:` and `tel:` links.

## Tech stack

- **[React 19](https://react.dev/)** for UI components
- **[TypeScript](https://www.typescriptlang.org/)** (~5.8) for type checking
- **[Vite 7](https://vite.dev/)** for the dev server and production build, using `@vitejs/plugin-react`
- **Plain CSS** with custom properties for design tokens (`src/index.css`). No CSS framework.
- **Google Fonts**: Inter and IBM Plex Mono, loaded in `index.html`

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm

### Install and run

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173 by default.

### Scripts

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot module reloading   |
| `npm run build`     | Type-check, then build a production bundle in `dist/` |
| `npm run preview`   | Serve the production build locally                    |
| `npm run typecheck` | Run the TypeScript compiler without emitting files    |

## Project structure

```
.
├── index.html              # HTML entry: meta tags, fonts, root element
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Page layout: puts the sections in order
│   ├── index.css           # Global styles and design tokens
│   ├── assets/             # Product screenshots and imagery
│   └── components/
│       ├── Hero.tsx        # Header and headline
│       ├── Problem.tsx     # The problem Precedent solves
│       ├── HowItWorks.tsx  # How the product works
│       ├── Product.tsx     # Product feature showcase
│       ├── About.tsx       # About the company and founder
│       ├── Contact.tsx     # Pilot booking and contact details
│       ├── Footer.tsx
│       └── Logo.tsx
├── vite.config.ts
└── tsconfig*.json
```

## Editing content

- **Page copy** lives directly in the components under `src/components/`. Each section of the page is one component.
- **Section order** is set in `src/App.tsx`.
- **Colors, fonts and layout widths** are CSS custom properties at the top of `src/index.css` (for example `--green`, `--font-sans`, `--max-width`).
- **Images** go in `src/assets/` and are imported into components so Vite can fingerprint them at build time.
- **SEO title and description** are in `index.html`.

## Deployment

`npm run build` writes a fully static site to `dist/`. Deploy that folder to any static host (for example Netlify, Vercel, Cloudflare Pages, GitHub Pages or S3 with CloudFront). No server-side runtime or environment variables are needed.
