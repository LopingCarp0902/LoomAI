# Loom

Marketing site for **Loom** — a women-in-AI training initiative. Single-page,
scroll-driven, built to feel premium and cinematic while staying fast,
accessible, and easy for the team to edit.

> Reference brief: [`CLAUDE.md`](./CLAUDE.md). Aesthetic/motion reference clone
> lives in `/reference` (study only — not part of the build, git-ignored).

## Stack

- **Astro 7** — content-first, ships minimal JS
- **Tailwind CSS 4** — CSS-first config (tokens live in `@theme`, _no_ `tailwind.config.js`)
- **Fontsource** — self-hosted Fraunces (display), Inter (body), DM Mono (labels)
- Motion (Lenis + GSAP) and the remaining sections arrive in later phases.

## Run

```bash
npm install
npm run dev        # local dev at http://localhost:4321
npm run build      # production build → dist/
npm run preview    # serve the production build
```

## Where to edit

| You want to change…              | Edit…                                  |
| -------------------------------- | -------------------------------------- |
| Copy, nav links, contact emails  | `src/consts.ts`                        |
| Colors, fonts, type scale, radii | the `@theme` block in `src/styles/global.css` |
| Hero                             | `src/components/Hero.astro`            |
| The woven-thread hero graphic    | `src/components/ThreadField.astro`     |
| Nav / Footer                     | `src/components/Nav.astro`, `Footer.astro` |
| Page assembly                    | `src/pages/index.astro`                |
| `<head>` / SEO / OG tags         | `src/layouts/Base.astro`               |
| Production domain                | `site` in `astro.config.mjs` + `SITE.ogImage` in `consts.ts` |

### Design tokens

All brand tokens are CSS custom properties in `@theme` (`src/styles/global.css`)
and auto-generate Tailwind utilities — e.g. `--color-ink` → `bg-ink`/`text-ink`,
`--radius-pill` → `rounded-pill`, `--text-display` → `text-display`.

## Accessibility & performance (in place from Phase 1)

- Semantic HTML, exactly one `<h1>`, logical heading order, skip-link.
- Keyboard-navigable; visible focus ring; `aria-expanded` mobile menu.
- Contrast: brand pairs were audited for WCAG AA. Note `muted` text must use the
  darker `--color-ink-muted` on ivory (light) surfaces — `muted` on ivory fails AA.
- All motion is gated behind `prefers-reduced-motion` (see `global.css`).
- Fonts self-hosted with `font-display: swap`; no external CDNs.

## Build roadmap (see CLAUDE.md §6)

- **Phase 1 — done:** scaffold, design system, Nav, Footer, Hero. ✅
- **Phase 2 — done:** all sections (Gap, Mission, Programs, Our Name, Partner, Join), static, responsive, light/dark alternation. Section copy lives in `src/consts.ts`; section components in `src/components/sections/`. ✅
- **Phase 3:** motion — Lenis smooth scroll, GSAP reveals, pinned Programs ladder,
  count-up stats, thread drift/parallax, magnetic buttons. All behind `prefers-reduced-motion`.
- **Phase 4:** a11y + Lighthouse pass, form wiring, sitemap/OG polish.

## Team to-dos before launch (from CLAUDE.md §7)

- Confirm the name "Loom"; **verify every statistic and citation**.
- Define governance / revenue model before any partner pitch.
- Decide the live domain; set real contact addresses / form endpoint.
