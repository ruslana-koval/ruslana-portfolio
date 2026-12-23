# Ruslana Portfolio

Product design portfolio built with Next.js, TypeScript and Tailwind CSS.

Requires a stable Node.js release (24 recommended, see `.nvmrc`). The dev server
crashes on the Node 27 alpha.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before
sharing a change. Project rules are in [CLAUDE.md](CLAUDE.md).

## Deploy

Set `SITE_URL` to the public address (see `.env.example`). Canonical links, the
sitemap, robots.txt and the share image use it.

## Structure

- `src/app`: routes, root layout, design tokens (`globals.css`)
- `src/components/layout`: shared window, sidebar and top bar
- `src/content/cases`: case study content
- `src/fonts`: site and case fonts, with notes on replaced fonts
- `public/images/<page>`: images grouped by page
