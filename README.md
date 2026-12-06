# 🥨 Pretzel Day Bakery

[![Live Demo](https://img.shields.io/badge/Demo-Live%20on%20GitHub%20Pages-brightgreen?logo=github)](https://almondelf2.github.io/pretzel-day-bakery/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-purple?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![i18next](https://img.shields.io/badge/i18n-Multilingual%20%2B%20RTL-orange)](https://www.i18next.com/)
[![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-2EAD33?logo=playwright)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> *"I wake up every morning in a bed that's too small, drive my daughter to a school that's too expensive, and then I go to work to a job for which I get paid too little. But on Pretzel Day? Well, I like Pretzel Day."*  
> — **Stanley Hudson**, *The Office*

> 🏆 **Hackathon Project:** Built with **[Replit](https://replit.com/)** as part of the **[Kanz Hackathon](https://ka.nz/hack)**.

Welcome to **Pretzel Day Bakery**, an interactive, multilingual bakery website inspired by Dunder Mifflin's favorite annual Scranton celebration. Built as a modern, responsive single-page application featuring artisan hand-twisted pretzels, custom dips and toppings, a demo cart, a location finder, and complete internationalization with RTL support.

> ℹ️ This is a **front-end demo**: menu data ships with the app, and the order page previews a cart but never sends or stores orders.

---

## 🌟 Live Demo

Experience the fresh pretzels in production:  
👉 **[https://almondelf2.github.io/pretzel-day-bakery/](https://almondelf2.github.io/pretzel-day-bakery/)**

---

## ✨ Features

- **🥨 Pretzel Catalog:** 47 items across Classic, Sweet and Savory Pretzels, Pretzel Dogs, and Dips & Sauces, with category filters, featured picks and a detail page for every item.
- **🛒 Demo Cart:** Item counter, quantity controls and subtotal, saved in `localStorage` so it survives a refresh. Saved items are checked against the current menu when the page loads.
- **🌍 Full Multilingual Support (i18n):**
  - Languages: **English**, **French (Français)**, and **Arabic (العربية)**, remembered between visits.
  - The whole menu (item names, descriptions, categories) is translated, and prices are formatted per locale (`$5.50` · `5,50 $US` · `5.50 US$`).
  - Automatic bidirectional layout switching (**LTR & RTL**), with correct Arabic plural forms.
- **🏆 Scranton Lore & Dundie Awards:** Office-door-sign branding, a Dundie award hero, and team profiles featuring Stanley Hudson, Pam Beesly, Kevin Malone, and William Buttlicker.
- **📍 Bakery Locator:** Three Scranton locations on an interactive OpenStreetMap (Leaflet) map, with hours, phone numbers and Google Maps directions.
- **♿ Accessibility:** Skip-to-content link, keyboard-operable controls, labelled buttons and language switcher, `aria-current`/`aria-pressed` states, no nested interactive elements, and pinch-zoom allowed.
- **⚡ Performance:** Route-level code splitting (the map library only loads on Find Us), lazy-loaded WebP menu photos, and self-hosted fonts with no requests to Google Fonts.
- **🚀 Automated CI/CD:** Every pull request is type-checked, built and smoke-tested with Playwright. Every push to `prod` deploys to GitHub Pages after the same checks pass.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Framework & UI** | [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) on [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/) |
| **Routing** | [Wouter](https://github.com/molefrog/wouter) (lightweight client-side routing, lazy-loaded routes) |
| **Localization** | [i18next](https://www.i18next.com/), [react-i18next](https://react.i18next.com/), language detector, `Intl.NumberFormat` for prices |
| **Maps** | [Leaflet](https://leafletjs.com/), [React Leaflet](https://react-leaflet.js.org/), [OpenStreetMap](https://www.openstreetmap.org/) tiles |
| **Fonts** | DM Sans, Fraunces and Cairo, self-hosted via [Fontsource](https://fontsource.org/) |
| **Build & Tooling** | [Vite 7](https://vitejs.dev/), [TypeScript 5.9](https://www.typescriptlang.org/), [pnpm 10 workspaces](https://pnpm.io/) |
| **Testing** | [Playwright](https://playwright.dev/) smoke tests |
| **Hosting & CI/CD** | [GitHub Pages](https://pages.github.com/) with [GitHub Actions](https://github.com/features/actions) |

---|---|
| **Framework & UI** | [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/) |
| **Routing** | [Wouter](https://github.com/molefrog/wouter) (lightweight, client-side routing) |
| **Localization** | [i18next](https://www.i18next.com/), [react-i18next](https://react.i18next.com/), language detector |
| **Build & Tooling** | [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/), [pnpm workspaces](https://pnpm.io/) |
| **Maps & Data** | [Leaflet](https://leafletjs.com/), [React Leaflet](https://react-leaflet.js.org/) |
| **Hosting & CI/CD** | [GitHub Pages](https://pages.github.com/) with [GitHub Actions](https://github.com/features/actions) |

---

## 📁 Repository Structure

```text
pretzel-day-bakery/
├── .github/workflows/
│   └── deploy.yml                  # Type-check, build and test on PRs; deploy to GitHub Pages from prod
├── artifacts/
│   └── pretzel-day-bakery/         # React + Vite bakery storefront
│       ├── e2e/                    # Playwright smoke tests + GitHub Pages-like static server
│       ├── public/                 # Static assets (images, icons, robots.txt)
│       │   └── images/             # Menu photography, team bios, Dundie award
│       ├── src/
│       │   ├── components/         # Header, Footer, Logo, QuantityControl, shadcn/ui primitives
│       │   ├── contexts/           # CartContext (persisted to localStorage)
│       │   ├── data/               # Bundled pretzel catalog & categories (menu.ts)
│       │   ├── i18n/
│       │   │   ├── locales/        # English, French and Arabic UI copy
│       │   │   └── menu/           # French and Arabic menu translations (keyed by item id)
│       │   ├── pages/              # Home, Menu, Detail, Order, About, Find Us, 404
│       │   ├── App.tsx             # Routes (lazy-loaded) & router setup
│       │   └── main.tsx            # Application entry point
│       ├── .replit-artifact/       # Replit run/deploy settings for the site
│       ├── package.json
│       ├── playwright.config.ts    # Smoke-test configuration
│       └── vite.config.ts          # Base path handling + 404.html SPA fallback
├── .replit                         # Replit workspace configuration
├── scripts/post-merge.sh           # Replit post-merge hook
├── package.json                    # Root pnpm workspace configuration
├── pnpm-workspace.yaml             # Workspace packages, dependency catalog, supply-chain settings
├── LICENSE
└── README.md
```

---

## 🚀 Local Development Setup

### Prerequisites

- **Node.js:** 20.19+ or 22.12+ (required by Vite 7; CI uses Node 22)
- **pnpm:** v10. The exact version is pinned in `package.json` (`packageManager`), so running `corepack enable` once picks it up automatically.

### 1. Clone the repository

```bash
git clone https://github.com/almondelf2/pretzel-day-bakery.git
cd pretzel-day-bakery
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start local development server

```bash
pnpm --filter @workspace/pretzel-day-bakery run dev
```

Open your browser to **`http://localhost:5000/pretzel-day-bakery/`** to preview the bakery!

The app is served under `/pretzel-day-bakery/` to match GitHub Pages. Set `BASE_PATH=/` to serve it from the root, and `PORT` to use another port.

### 4. Build for production

```bash
pnpm --filter @workspace/pretzel-day-bakery run build
pnpm --filter @workspace/pretzel-day-bakery run serve   # optional: preview the build
```

The static site is written to `artifacts/pretzel-day-bakery/dist/public/`.

### 5. Run the smoke tests

```bash
pnpm --filter @workspace/pretzel-day-bakery exec playwright install chromium   # first time only
pnpm --filter @workspace/pretzel-day-bakery run test:e2e
```

The tests run against the production build from step 4, served the way GitHub Pages serves it (including the `404.html` fallback). They cover:

- every route
- cart persistence
- French/Arabic translations and RTL
- keyboard and mobile behaviour
- the footer badge

### Type-check

```bash
pnpm run typecheck
```

---

## 🌐 Translations

- **UI text** lives in `src/i18n/locales/{en,fr,ar}.ts`. Every key in `en.ts` should exist in the other two.
- **Menu text:** English is the source in `src/data/menu.ts`. French and Arabic are in `src/i18n/menu/{fr,ar}.ts`, keyed by item and category id. Anything missing falls back to English.
- **Adding a menu item:** add it to `menu.ts` with a new id and an image in `public/images/menu/` (800×800 WebP works well). Then add its `name` and `description` under the same id in both menu translation files.
- **Plurals:** Arabic plurals need `_zero`, `_one`, `_two`, `_few`, `_many` and `_other` forms. English and French need `_one` and `_other`.

---

## 🔁 Running on Replit

The project was built on Replit and still runs there:

- `.replit` and `artifacts/pretzel-day-bakery/.replit-artifact/artifact.toml` define the dev server and static deployment.
- On Replit the site is served from `/` (`BASE_PATH=/`).
- The footer shows Replit's official "Built with Replit" badge. The image is loaded from `replit.com/badge`.

---

## 🚢 Deployment

Deployments are automated by `.github/workflows/deploy.yml`:

- **Pull requests into `prod`:** install, type-check, build and run the Playwright smoke tests (no deploy). If tests fail, traces are uploaded as a workflow artifact.
- **Pushes to `prod`:**
  1. Installs dependencies with the pinned `pnpm` version.
  2. Type-checks and builds the Vite app for the subpath `/pretzel-day-bakery/`.
  3. Runs the smoke tests against that build.
  4. Uploads and deploys the static bundle to **GitHub Pages**.

- **Manual:** the workflow can also be run from the Actions tab (`workflow_dispatch`).

> **One-time setup:** in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

GitHub Pages has no SPA rewrites, so the build also writes `dist/public/404.html` (a copy of `index.html`). That lets deep links such as `/pretzel-day-bakery/menu/56` load the app instead of GitHub's 404 page.

**Known limitation:** GitHub still returns HTTP 404 for those deep links, even though the page renders correctly, so search engines mostly index the home page. Prerendering each route, or hosting somewhere with rewrite rules (e.g. Cloudflare Pages or Netlify), would fix that.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

*Pretzel Day Bakery is a fan project inspired by* The Office. *It is not affiliated with or endorsed by NBCUniversal.*
