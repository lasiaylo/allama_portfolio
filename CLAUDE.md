# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server with Turbopack (opens browser automatically)
- `npm run build` — Production build
- `npm run lint` — ESLint
- Pre-commit hooks run Prettier automatically via husky + lint-staged

## Architecture

Next.js 15 App Router portfolio site. Content comes from **Contentful CMS** via GraphQL (`src/lib/contentful.js`). Pages are statically generated at build time.

### Routing

- `src/app/[slug]/page.tsx` — Dynamic route for each portfolio tab (e.g., `/work`, `/play`)
- Root `/` redirects to the first tab (configured in `next.config.ts`)
- Hash fragments (`#project-name`) drive the detail view overlay (client-side, via `useHashPage` hook)
- `generateStaticParams()` pre-renders all tab routes

### Data Flow

1. **Server**: Async server components fetch from Contentful (`FetchPages`, `FetchTabandPageNames`, `FetchPersonalInfo`)
2. **Client**: Zustand stores (`src/app/stores.ts`) manage UI state — hover tracking, spotlight visibility, DOM bounds
3. **Navigation**: `PageSelect` component renders tabs and project links; hash changes trigger `DetailedView` overlay
4. **Slugs**: All URL/hash comparisons go through `slug()` from `src/app/util/slugUtil.ts` (wraps `slugify` with `lower: true`)

### Key Components (`src/app/components/`)

- `scatter.tsx` — Grid layout of project preview cards
- `pageSelect.tsx` — Tab navigation + project list
- `detailedView.tsx` — Modal overlay for project details (triggered by URL hash)
- `spotlight.tsx` — Cursor-following spotlight effect using react-spring (states: FOLLOW, PREVIEW, VIGNETTE)
- `contactInfo.tsx` — Profile sidebar

### Styling

- Radix UI Themes (indigo accent) + plain CSS (no Tailwind)
- Global styles in `globals.css` and `page.css`
- Fraunces variable font with custom "SOFT" axis
- CSS custom properties for light/dark theming

## Environment Variables

Requires `.env` with:

- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_DELIVERY_API`
- `CONTENTFUL_PREVIEW_ACCESS_TOKEN` (optional, for draft content preview)

## Conventions

- Path alias: `@/*` → `src/*`
- `"use client"` directive on interactive components; data fetching stays in server components
- Utility functions use PascalCase (`FetchPages`, `SetHash`, `IsInBounds`)
- Constants use SCREAMING_SNAKE_CASE
- react-spring for physics-based animations; CSS transitions for color changes
- `PageData.isSingle` flag — when true, the tab has only one project; affects layout/navigation rendering
