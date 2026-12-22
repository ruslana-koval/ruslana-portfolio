# Ruslana Portfolio

macOS-window style portfolio for a product designer. Pages in v1: Home, About
and five case studies (LunaFlow, CourtSpace, Estateon, The Coat, Sono).

Figma file key: `ffVpNI8eNlNSo9nQEF9fUR`, page "done".

@AGENTS.md

## Design

- Figma is the visual source of truth. Always inspect the relevant Figma node through Figma MCP before building a page or component.
- Translate design intent into maintainable code, not layer-by-layer clones. Reuse layout components and tokens.
- Design tokens (colours, radii, spacing, type scale) live in one place (CSS variables + Tailwind theme, in `src/app/globals.css`) and are not hard-coded in components.

## Content and images

- Case content lives in typed data/MDX files (`src/content/cases/`), separate from layout components.
- Images go to `/public/images/<page>/` with descriptive names and are rendered with `next/image`.
- All site copy is in English. The CourtSpace frame in Figma still has Ukrainian text: translate all of it to English when building that case.

## Accessibility

- Semantic HTML, keyboard-accessible controls, visible focus states, and alt text for every meaningful image.
- `prefers-reduced-motion` is respected for all animation.

## Workflow

- Do not add dependencies without explaining why. Allowed by default: `framer-motion` (animations), `clsx`.
- Run `npm run lint` and `npm run build` before summarising any change.
- Never commit secrets. Do not push to `main` without being asked once the project is set up.
