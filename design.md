# SYNQORA — Design Document

> **Tagline:** *Connect Your Mind. Discover Your Potential.*
> **Purpose:** AI-powered cognitive wellness companion for memory practice, attention exercises, emotional self-reflection, and healthy daily routines.

---

## 1. Visual Identity & Aesthetic Direction

SYNQORA uses a **calm, encouraging, and trustworthy** visual language designed to reduce cognitive friction and support gentle daily habits.

- **Mood & Tone:** Warm, encouraging, low-pressure ("One small step is enough", "Small steps are still progress").
- **Theme Strategy:** Soft off-white canvas (`#f6f7fb`) with crisp elevated white surfaces (`#ffffff`), anchored by deep navy (`#19223c`) and accented with lavender (`#7769d7`), aqua (`#52c6c1`), and mint (`#4caa8c`).
- **Dark Mode Ready:** Opt-in `[data-theme="dark"]` token overrides defined in [`frontend/src/styles/tokens.css`](frontend/src/styles/tokens.css).

---

## 2. Design Tokens

All design tokens live in [`frontend/src/styles/tokens.css`](frontend/src/styles/tokens.css) and are imported first in [`frontend/src/index.css`](frontend/src/index.css).

### 2.1 Color Palette

#### Brand & Accent Colors (Light Mode)
| Token | Value | Role |
| --- | --- | --- |
| `--color-navy` | `#19223c` | Brand wordmark, deep contrast anchor |
| `--color-navy-light` | `#252b4a` | Hero gradient start |
| `--color-navy-lighter` | `#353a51` | Subtle dark neutral |
| `--color-lavender` | `#7769d7` | Primary brand accent, eyebrows, active links, buttons |
| `--color-lavender-light` | `#8172e8` | Active nav text, brand gradient start |
| `--color-lavender-lighter` | `#efedff` | Active/hover nav background, violet icon tint |
| `--color-lavender-muted` | `#aaa0ed` | Selected mood card border |
| `--color-aqua` | `#52c6c1` | Brand gradient end |
| `--color-mint` | `#4caa8c` | Mint category icon foreground |
| `--color-mint-lighter` | `#e4f7f1` | Mint icon background |
| `--color-mint-bg` | `#edf8f2` | Mood feedback banner background |
| `--color-peach` | `#e19568` | Peach category icon foreground |
| `--color-peach-light` | `#fff0e6` | Peach icon background |
| `--color-gold` | `#c59b42` | Gold category icon foreground |
| `--color-gold-light` | `#fff6df` | Gold icon background |

#### Semantic & Surface Colors (Light / Dark)
| Token | Light Mode | Dark Mode (`[data-theme="dark"]`) | Usage |
| --- | --- | --- | --- |
| `--color-bg` | `#f6f7fb` | `#111629` | Page canvas |
| `--color-bg-elevated` | `#ffffff` | `#1a2038` | Cards, sidebar, elevated panels |
| `--color-border` | `#e9eaf1` | `#2a2f4a` | Card & shell hairlines |
| `--color-border-strong` | `#d8d4f4` | `#3a3f5a` | Dashed "coming soon" borders |
| `--color-text-primary` | `#20243b` | `#f6f7fb` | Page titles, primary copy |
| `--color-text-secondary` | `#343951` | `#e9eaf1` | Profile labels, search input |
| `--color-text-tertiary` | `#43485e` | `#d8d4f4` | Section headings, stat values |
| `--color-text-muted` | `#8990a6` | `#8990a6` | Descriptions, nav items, breadcrumbs |
| `--color-text-muted-light` | `#9b9eb0` | `#9b9eb0` | Eyebrows, micro-captions, kbd hints |
| `--color-focus` | `#a69df5` | `#a69df5` | Accessible `:focus-visible` ring |
| `--color-error` | `#f08b89` | `#f87171` | Notification dot, error states |
| `--color-success` | `#3e9774` | — | Mood check-in confirmation text |

#### Gradients
- `--gradient-brand`: `linear-gradient(140deg, #8172e8, #52c6c1)` (Brand mark)
- `--gradient-hero`: `linear-gradient(110deg, #252b4a 0%, #4c4a82 56%, #6c75b5 100%)` (Dashboard hero banner)
- `--gradient-support`: `linear-gradient(145deg, #f1efff, #eef9f8)` (Sidebar encouragement card)
- `--gradient-buddy`: `linear-gradient(145deg, #f0efff, #f0fbf8)` (AI Buddy side panel)
- `--gradient-avatar`: `linear-gradient(140deg, #8275e7, #5abbb8)` (User avatar badge)
- `--gradient-buddy-char`: `radial-gradient(circle at 35% 25%, #ffffff, #c4c2ff 55%, #8c8ee7)` (Floating buddy orb)

### 2.2 Typography

Loaded from Google Fonts in [`frontend/src/index.css`](frontend/src/index.css):
- **Body / UI (`--font-sans`):** `'DM Sans', system-ui, -apple-system, sans-serif`
- **Display / Headings (`--font-display`):** `'Manrope', system-ui, -apple-system, sans-serif`

| Token | Size | Typical Use |
| --- | --- | --- |
| `--text-xs` | `9px` | Eyebrows, sidebar section labels, badges, footer |
| `--text-sm` | `10px` | Card descriptions, date chips, button text |
| `--text-base` | `11px` | Base small copy |
| `--text-md` | `12px` | Body text (`body`), breadcrumbs, card titles |
| `--text-lg` | `13px` | Nav items, mission/panel headings |
| `--text-xl` | `14px` | Coming-panel headings |
| `--text-2xl` | `15px` | Side panel feature headings |
| `--text-3xl` | `18px` | Dashboard section headings |
| `--text-4xl` | `clamp(24px, 3vw, 32px)` | Page `<h1>` titles |
| `--text-5xl` | `clamp(27px, 3vw, 39px)` | Hero card `<h2>` headline |

- **Weights:** `400` (`--font-normal`), `500` (`--font-medium`), `600` (`--font-semibold`), `700` (`--font-bold`), `800` (`--font-extrabold`)
- **Line Heights:** `1.17` (`--leading-tight`), `1.6` (`--leading-normal`), `1.8` (`--leading-relaxed`)

### 2.3 Spacing, Radii, Shadows & Motion

- **Spacing Scale (4px base):** `--space-1` (`4px`) through `--space-10` (`40px`) in 4px increments.
- **Border Radii:**
  - `--radius-sm` (`7px`): Chips, play buttons, feedback banners
  - `--radius-md` (`10px`): Search box, primary buttons, buddy speech bubble
  - `--radius-lg` (`11px`): Nav items, mood buttons
  - `--radius-xl` (`12px`): Stat/avatar icons
  - `--radius-2xl` (`14px`): Brand mark, mission icon
  - `--radius-3xl` (`15px`): Cards (`stat-card`, `game-card`, `mission-card`, `mood-card`, `side-panel`)
  - `--radius-4xl` (`20px`): Full-page preview/placeholder containers
  - `--radius-5xl` (`22px`): Hero banner
  - `--radius-full` (`9999px`): Pills / circular controls
- **Shadows:** `--shadow-sm` through `--shadow-xl`, plus `--shadow-focus: 0 0 0 3px var(--color-focus)`.
- **Transitions:** `--transition-fast` (`150ms ease`), `--transition-base` (`200ms ease`), `--transition-slow` (`300ms ease`).
- **Z-Index Layers:** `--z-dropdown` (`10`), `--z-sticky` (`10`), `--z-overlay` (`15`), `--z-sidebar` (`20`), `--z-modal` (`30`), `--z-toast` (`40`), `--z-tooltip` (`50`).

---

## 3. Application Shell & Layout Architecture

The app uses a persistent **Sidebar + Sticky Topbar + Scrollable Content** shell implemented in [`frontend/src/components/Layout/Layout.tsx`](frontend/src/components/Layout/Layout.tsx).

```text
+--------------------+---------------------------------------------------+
| Sidebar (252px)    | Topbar (76px, sticky, frosted blur 15px)          |
|                    +---------------------------------------------------+
| [Brand: SYNQORA]   | Page Container (max-width: 1450px, centered)      |
|                    |                                                   |
| MENU               |  <Suspense fallback={<LoadingFallback />}>        |
|  - Home            |    <Outlet />                                     |
|  - AI Buddy        |  </Suspense>                                      |
|  - Memory Lab      |                                                   |
|  - Brain Adventure |                                                   |
|  - Mind Check      |                                                   |
|  - Mind & Motion   |                                                   |
|  - My Growth       |                                                   |
|                    |                                                   |
| [Support Card]     |                                                   |
| [Settings]         |                                                   |
| [Profile Mini]     |                                                   |
+--------------------+---------------------------------------------------+
```

### Layout Dimensions
- `--sidebar-width`: `252px` (desktop), `225px` (`<= 900px`), `270px` slide-out drawer (`<= 680px`)
- `--topbar-height`: `76px` (desktop), `65px` (mobile `<= 680px`)
- `--content-max-width`: `1450px`

### Shell Components
- **Sidebar** ([`Sidebar.tsx`](frontend/src/components/Sidebar/Sidebar.tsx)): Fixed left navigation with brand mark, 7 `NavLink` items with active pill + dot indicator, encouragement support card ("A little reminder"), Settings button, and mini profile footer.
- **Topbar** ([`Topbar.tsx`](frontend/src/components/Topbar/Topbar.tsx)): Frosted glass sticky header (`rgba(255, 255, 255, 0.86)` + `backdrop-filter: blur(15px)`) displaying mobile menu trigger, `Workspace / <Current Page>` breadcrumb, activity search input (`⌘ K` hint), notification bell with unread dot, and user avatar.
- **MobileOverlay** ([`MobileOverlay.tsx`](frontend/src/components/MobileOverlay/MobileOverlay.tsx)): Semi-transparent backdrop (`rgba(17, 22, 41, 0.46)`) shown when the mobile drawer is open.

---

## 4. Information Architecture & Routes

Routes are defined with React Router v7 (`createBrowserRouter`) and lazy-loaded via `React.lazy` in [`frontend/src/routes/routes.tsx`](frontend/src/routes/routes.tsx):

| Route | Component | Status | Purpose |
| --- | --- | --- | --- |
| `/` | [`Home`](frontend/src/pages/Home/Home.tsx) | Implemented | Main dashboard: hero, stats, daily mission, memory games, mood check-in, side panels |
| `/memory-lab` | [`MemoryLab`](frontend/src/pages/MemoryLab/MemoryLab.tsx) | Implemented | Cognitive training catalog with 3 memory games & upcoming challenges banner |
| `/memory-lab/game/:game` | [`GamePreview`](frontend/src/pages/GamePreview/GamePreview.tsx) | Preview / Milestone | Dynamic preview page parsing `:game` slug into Title Case; placeholder for Phaser game engine |
| `/ai-buddy` | [`Placeholder`](frontend/src/pages/Placeholder/Placeholder.tsx) | In Progress | AI companion chat & personalized guidance |
| `/brain-adventure` | [`Placeholder`](frontend/src/pages/Placeholder/Placeholder.tsx) | In Progress | Missions, XP progression, and achievements |
| `/mind-check` | [`Placeholder`](frontend/src/pages/Placeholder/Placeholder.tsx) | In Progress | Mood, energy, sleep, and stress reflection |
| `/mind-motion` | [`Placeholder`](frontend/src/pages/Placeholder/Placeholder.tsx) | In Progress | Gentle movement, stretching, and breathing |
| `/my-growth` | [`Placeholder`](frontend/src/pages/Placeholder/Placeholder.tsx) | In Progress | Saved activity history & cognitive progress charts |

---

## 5. Page & Component Patterns

### 5.1 Home Dashboard (`/`)
1. **Welcome Row:** Eyebrow (`YOUR PERSONAL SPACE`), personalized greeting (`Good morning, Explorer!`), motivational subcopy, and `"Your daily journey"` date chip.
2. **Hero Card:** Deep-indigo gradient banner with `"YOUR AI COMPANION"` pill, CTA button (`Meet your buddy` -> `/ai-buddy`), and animated floating buddy orb (`🧠`) surrounded by concentric orbits, stars, and a speech bubble (`"Hey, you're doing great! ✨"`).
3. **Stats Grid:** 4-column summary strip (`Current streak`, `Total XP`, `Games played`, `Achievements`) using color-coded icon tiles (`peach`, `violet`, `mint`, `gold`).
4. **Two-Column Content Grid** (`minmax(0, 1fr)` + `265px` right rail):
   - **Main Column:**
     - **Today's Mission:** Single daily challenge card (`Wake up your memory`, `3 minutes`, `+20 XP`) launching `Memory Sequence`.
     - **Explore Memory Games:** 3-column grid of game cards (`Memory Sequence`, `Memory Match`, `Number Recall`) with skill tag, description, estimated duration, and `Play` action.
     - **How are you feeling? (Mood Check-in):** Accessible `radiogroup` with 5 emoji states (`Great`, `Good`, `Okay`, `Low`, `Stressed`), live confirmation banner (`role="status"`), and privacy reassurance note.
   - **Right Rail (Sidebar Panels):**
     - **Weekly Activity:** Empty-state chart illustration linking to `/my-growth`.
     - **Friendly Reminder:** Mint-lavender gradient AI buddy card linking to `/ai-buddy`.
     - **Sleep & Recovery:** Rest reminder card.

### 5.2 Memory Lab (`/memory-lab`) & Game Preview (`/memory-lab/game/:game`)
- **Memory Lab:** 3-column `.memory-grid` displaying cognitive games, plus a dashed `.coming-panel` announcing upcoming challenges (*Word association, spatial memory and focus detective*).
- **Game Preview:** Back link to `/memory-lab`, centered `.game-preview` card rendering the formatted `:game` parameter, and a milestone notice for upcoming Phaser + React game mechanics.

### 5.3 Placeholder Pages
Centered `.coming-page` card displaying a module-specific Lucide icon tinted by brand color (`violet`, `gold`, `peach`, `mint`), title, description, `"Development in progress"` badge, and `"Return to dashboard"` primary button.

---

## 6. Responsive Breakpoints

| Breakpoint | Target | Key Layout Adaptations |
| --- | --- | --- |
| `<= 1120px` | Tablet | `.content-grid` collapses to 1 column; `.right-column` switches to 2 columns with `.growth-panel` spanning 2 rows. |
| `<= 900px` | Small Tablet | Sidebar narrows to `225px`; horizontal padding drops to `24px`; `.stats-grid` and `.game-grid` switch to 2 columns. |
| `<= 680px` | Mobile | Sidebar becomes an off-canvas slide-over drawer (`270px`) with backdrop overlay; `.search-box` and `.date-chip` hide; `.hero-art` scales down as decorative background; `.game-grid`, `.memory-grid`, and `.right-column` stack to 1 column; `.mood-options` wraps cleanly. |

---

## 7. Accessibility & Motion

- **Keyboard Focus:** Global `:focus-visible` outline (`3px solid var(--color-focus)`, `outline-offset: 3px`).
- **Semantics & ARIA:**
  - `role="banner"`, `role="navigation"`, `aria-label` landmarks on sidebar, breadcrumb, and search.
  - `aria-current="page"` on active navigation links.
  - `role="radiogroup"`, `role="radio"`, and `aria-checked` on mood selector buttons.
  - `role="status"` and `aria-live="polite"` on mood feedback and `<LoadingFallback />`.
  - Decorative icons and background illustrations marked `aria-hidden="true"`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` collapses animations and transitions to `0.01ms` and resets smooth scrolling.

---

## 8. Tech Stack & Implementation Notes

- **Frontend Stack:** React `^18.3.1`, TypeScript `~7.0.2`, Vite `^8.4.0`, React Router `^7.18.7`, Lucide React `^1.88.0`, Oxlint `^1.94.0` (with `recharts ^3.11.3` listed in root [`package.json`](package.json)).
- **TypeScript Rules:** Strict modern compiler options (`erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`, `noEmit: true`, `target: es2023`).
- **Planned Architecture Extensions:**
  1. Interactive Phaser + React game canvases inside `/memory-lab/game/:game`.
  2. Data visualization in `My Growth` and `Home` Weekly Activity using `recharts`.
  3. Persistent storage (localStorage / backend API) for mood check-ins, XP, streaks, and game scores.
  4. Dark theme toggle wiring `[data-theme="dark"]` in Settings.
