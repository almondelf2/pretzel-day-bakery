# 🥨 Pretzel Day Bakery

[![Live Demo](https://img.shields.io/badge/Demo-Live%20on%20GitHub%20Pages-brightgreen?logo=github)](https://almondelf2.github.io/pretzel-day-bakery/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-purple?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![i18next](https://img.shields.io/badge/i18n-Multilingual%20%2B%20RTL-orange)](https://www.i18next.com/)

> *"I wake up every morning in a bed that's too small, drive my daughter to a school that's too expensive, and then I go to work to a job for which I get paid too little. But on Pretzel Day? Well, I like Pretzel Day."*  
> — **Stanley Hudson**, *The Office*

> 🏆 **Hackathon Project:** Built with **[Replit](https://replit.com/)** as part of the **[Kanz Hackathon](https://ka.nz/hack)**.

Welcome to **Pretzel Day Bakery**, an interactive, multilingual bakery website inspired by Dunder Mifflin's favorite annual Scranton celebration. Built as a modern, responsive single-page application featuring artisan hand-twisted pretzels, custom dips and toppings, live cart simulation, location finder, and complete internationalization with RTL support.

---

## 🌟 Live Demo
Experience the fresh pretzels in production:  
👉 **[https://almondelf2.github.io/pretzel-day-bakery/](https://almondelf2.github.io/pretzel-day-bakery/)**

---

## ✨ Features

- **🥨 Comprehensive Pretzel Catalog:** Explore Classic Pretzels, Sweet Glazed & Cinnamon Twists, Savory Cheese options, and Signature Dips (beer cheese, sweet caramel, spicy mustard).
- **🛒 Dynamic Cart Experience:** Demo cart with item counter, quantity controls and subtotal, saved in `localStorage` so it survives a refresh.
- **🌍 Full Multilingual Support (i18n):**
  - Languages: **English**, **French (Français)**, and **Arabic (العربية)**.
  - The whole menu (item names, descriptions, categories) is translated, and prices are formatted per locale.
  - Automatic bidirectional layout switching (**LTR & RTL**) synced with the document root.
- **🏆 Scranton Lore & Dundie Awards:** Themed branding, Dundie awards hero presentation, and Scranton team profiles featuring Stanley Hudson, Pam Beesly, Kevin Malone, and William Buttlicker.
- **📍 Interactive Bakery Locator:** Scranton store hours, contact details, and Leaflet map integration for directions.
- **⚡ Fast & Modern Architecture:** Instant page transitions powered by Vite and Wouter client-side routing.
- **🚀 Automated CI/CD:** Type-checked builds on every pull request and automatic GitHub Pages deploys on every push to `prod`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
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
│   └── deploy.yml                  # Type-check + build on PRs, deploy to GitHub Pages from prod
├── artifacts/
│   └── pretzel-day-bakery/         # React + Vite bakery storefront
│       ├── e2e/                    # Playwright smoke tests + GitHub Pages-like static server
│       ├── public/                 # Static assets (images, icons, robots.txt)
│       │   └── images/             # Menu photography, team bios, Dundie award
│       ├── src/
│       │   ├── components/         # Header, Footer, Logo, QuantityControl, shadcn/ui primitives
│       │   ├── contexts/           # CartContext (persisted to localStorage)
│       │   ├── data/               # Bundled pretzel catalog & categories (menu.ts)
│       │   ├── i18n/               # English, French and Arabic UI copy + menu translations
│       │   ├── pages/              # Home, Menu, Detail, Order, About, Find Us, 404
│       │   ├── App.tsx             # Routes (lazy-loaded) & router setup
│       │   └── main.tsx            # Application entry point
│       ├── package.json
│       └── vite.config.ts          # Base path handling + 404.html SPA fallback
├── scripts/post-merge.sh           # Replit post-merge hook
├── package.json                    # Root pnpm workspace configuration
├── pnpm-workspace.yaml             # Workspace packages and dependency catalog
└── README.md
```

---

## 🚀 Local Development Setup

### Prerequisites
* **Node.js:** v20+ or v22+
* **pnpm:** v10 — the exact version is pinned in `package.json` (`packageManager`), so `corepack enable` picks it up automatically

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
Open your browser to `http://localhost:5000` to preview the bakery!

### 4. Build for production
```bash
pnpm --filter @workspace/pretzel-day-bakery run build
```

### 5. Run the smoke tests
```bash
pnpm --filter @workspace/pretzel-day-bakery exec playwright install chromium   # first time only
pnpm --filter @workspace/pretzel-day-bakery run test:e2e
```
The tests run against the production build from step 4, served the way GitHub Pages serves it.

---

## 🚢 Deployment

Deployments are automated by `.github/workflows/deploy.yml`:

- **Pull requests into `prod`:** install, type-check, build and run the Playwright smoke tests (no deploy).
- **Pushes to `prod`:**
  1. Installs dependencies with the pinned `pnpm` version.
  2. Type-checks and builds the Vite app for the subpath `/pretzel-day-bakery/`.
  3. Runs the smoke tests against that build.
  4. Uploads and deploys the static bundle to **GitHub Pages**.

GitHub Pages has no SPA rewrites, so the build also writes `dist/public/404.html` (a copy of `index.html`). That lets deep links such as `/pretzel-day-bakery/menu/56` load the app instead of GitHub's 404 page.

---

## 📜 License
This project is open source and available under the [MIT License](LICENSE).

*Pretzel Day Bakery is a fan project inspired by* The Office. *It is not affiliated with or endorsed by NBCUniversal.*
