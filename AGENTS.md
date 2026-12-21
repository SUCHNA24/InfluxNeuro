# AGENTS.md - SYNQORA

## Project Overview
React + TypeScript + Vite frontend for "SYNQORA" - a mind companion app with cognitive training games, mood tracking, and AI buddy features. Single-page app with sidebar navigation.

## Key Commands (run from `/frontend`)

```bash
npm run dev      # Start dev server (Vite)
npm run build    # Type-check + production build (tsc -b && vite build)
npm run lint     # Lint with oxlint
npm run preview  # Preview production build
```

## Architecture

- **Root** (`/`) - Minimal package.json with shared dependencies (lucide-react, react-router-dom, recharts)
- **Frontend** (`/frontend`) - Main application
  - `src/App.tsx` - Minimal router entry point
  - `src/main.tsx` - Entry point
  - `src/routes/routes.tsx` - React Router v7 config with lazy-loaded routes
  - `src/components/` - Shared UI components (Sidebar, Topbar, Layout, MobileOverlay)
  - `src/pages/` - Page components (Home, MemoryLab, GamePreview, Placeholder)
  - `src/styles/tokens.css` - Design tokens (colors, spacing, typography, shadows, radii)
  - `vite.config.ts` - Vite + React plugin, devtools enabled for serve only
  - TypeScript project references: `tsconfig.app.json` (src) + `tsconfig.node.json` (vite.config.ts)

## TypeScript Config Notes
- `erasableSyntaxOnly: true` - Only type-level syntax allowed (no `enum`, `namespace`, etc.)
- `verbatimModuleSyntax: true` - Import/export must be explicit
- `noEmit: true` - Type-check only, no `.js` output
- Target: ES2023, Bundler module resolution

## Linting
- Uses **oxlint** (not ESLint)
- Config in frontend README shows recommended type-aware setup with `tsrs`

## Routing (React Router v7)
- Layout route at root wraps all pages with Sidebar + Topbar
- Pages lazy-loaded via `React.lazy` + `Suspense`
- Routes: `/`, `/memory-lab`, `/memory-lab/game/:game`, `/ai-buddy`, `/brain-adventure`, `/mind-check`, `/mind-motion`, `/my-growth`

## Design System
- Tokens in `src/styles/tokens.css` (imported by `index.css`)
- Navy / Lavender / Aqua / Mint palette
- Dark mode ready via `[data-theme="dark"]`
- `prefers-reduced-motion` support
- WCAG AA focus states

## Development Notes
- Home Dashboard: functional UI with mood selection (localStorage-ready)
- Memory Lab: 3 game cards, click → `/memory-lab/game/:game` preview
- Other modules: placeholder pages marked "Development in progress"
- Phaser games: not yet installed
- Backend: not yet implemented
- No test framework configured
- No CI/CD workflows present

## Gotchas
- Run commands from `/frontend`, not root
- Root `package.json` is not a workspace - it's just for shared deps
- React 19 + TypeScript 7 (strict modern config)
- `node_modules/.tmp/` used for TS build info files
- Lazy routes cause oxlint "only-export-components" warnings (expected)
- Route params use kebab-case (`:game`), component converts to Title Case