# Contributing to ChouxCream Celebration

Thank you for your interest in contributing to **ChouxCream Celebration** (`chouxcream-celebration-nextjs`)—an open-source Next.js + TypeScript fan-made Anniversary & Year-in-Review Recap project for the VTuber **ChouxCream (シュークリーム)**.

---

## 1. Project Context

- **What this project is:** An interactive anniversary countdown and yearly recap web app (e.g., 2025 recap and 2026 3rd Anniversary recap under `src/app/recap/2026/`), built with Polaroid layouts, GSAP/scroll-driven animations, WebGL/3D galleries (`CircularGallery`, `DriftWall`, `HalftoneReveal`, `MorphSlider`), and data visualization charts.
- **Work-in-progress visibility:** Because this repository is open-source, we are not overly strict if people stumble across work-in-progress recap pages before the official launch or reveal—it is unlikely the streamer will find it on her own unless someone directly shows her.

---

## 2. How to Contribute

There are two paths depending on your background:

### A. Non-Developers / No Next.js Experience (Ideas & Feedback)

- **Do NOT use AI to "vibe code" pull requests** if you do not have hands-on Next.js and TypeScript experience. Unreviewed AI-generated code hurts maintainability, type safety, and runtime performance.
- Instead, if you want to share ideas, highlight memories, or suggest improvements for the upcoming anniversary recap:
  1. Visit **last year's (2025) recap page** (`/recap/2025`) or the latest published recap.
  2. Scroll to the **bottom of the page**.
  3. Click the **Feedback button** to send us your suggestions directly.

### B. Experienced Developers (3+ Years / Next.js & TypeScript Experts)

Developers with **3+ years of experience (or strong expertise) in Next.js App Router and strictly type-safe TypeScript** are warmly welcome to contribute.

#### Workflow

1. **Fork** the repository.
2. Create a dedicated feature or fix branch from `main` (e.g. `feat/recap-2027-hero` or `fix/webgl-texture-cleanup`).
3. Keep commits focused and well-scoped.
4. Run all verification checks locally (lint, typecheck, unit tests, production build).
5. Open a **Pull Request** against `main` with all required details below.

#### Standards & Expectations

- **Codebase structure:** Follow the existing architecture—keep constants, media URLs, recap datasets, and helpers centralized rather than duplicating them inside components.
- **Strict TypeScript:** `tsconfig.json` enforces `"strict": true`. Do not use `any` shortcuts, `@ts-ignore`, or suppressed type errors.
- **Unit tests:** Add or update unit tests (`bun:test`) for every logic/utility change.
- **Performance per resource:** This app renders heavy visual sections (WebGL canvases, 3D DOM walls, GSAP `ScrollTrigger`, videos, charts) on constrained Kubernetes pods (`512Mi` runtime memory). Keep bundle size lean, pause off-screen `requestAnimationFrame` loops, preload/decode media thoughtfully, avoid per-frame CSS `filter` thrashing, and avoid unnecessary re-renders or heavy new dependencies.

---

## 3. Repository Overview & Local Setup

### Stack & Package Manager

- **Package manager:** [Bun](https://bun.sh/) (`bun.lock`)
- **Framework:** Next.js 16 (App Router, Turbopack, `output: "standalone"`) + React 19 + TypeScript (`ES2022`)
- **Styling & UI:** Tailwind CSS v4, DaisyUI v5, HeroUI, Cojeev UI, Animate UI
- **Motion & WebGL:** GSAP (`ScrollTrigger`, `ScrollToPlugin`, `SplitText`), Framer Motion / `motion`, OGL

### Folder Structure

```text
src/
├── app/
│   ├── api/                  # Route handlers (countdown, feedback, recap/2026, contributors)
│   ├── debug/                # Development preview routes
│   ├── recap/
│   │   ├── 2025/             # 2025 anniversary recap
│   │   ├── 2026/             # 2026 3rd Anniversary recap & section components
│   │   └── [year]/           # Fallback/dynamic recap route
│   ├── countdown.tsx         # Countdown timer renderer
│   ├── layout.tsx            # Root layout, fonts, metadata
│   └── page.tsx              # Live server-synced countdown landing page
├── components/               # Shared & visual components (CircularGallery, DriftWall, HalftoneReveal, MorphSlider, lazy-section, footer, ui/)
├── config/                   # Centralized constants & datasets (date.ts, date.test.ts, media.ts, recap-2026.ts, site.ts, fonts.ts)
├── lib/                      # Shared utilities (utils.ts, gsap-parallax.ts, vendored cojeev/ & cojeev-motion/)
└── styles/                   # Global CSS, recap styles, and Cojeev theme tokens
```

### Commands

```bash
# Install dependencies (matches lockfile)
bun install --frozen-lockfile

# Start local dev server
bun run dev

# Lint & auto-fix
bun run lint

# Strict TypeScript check
bunx tsc --noEmit

# Run unit tests (e.g. src/config/date.test.ts)
bun test

# Full production build (Turbopack + TypeScript verification)
bun run build
```

---

## 4. Pull Request Requirements

Every PR **must** include a thorough description covering all 6 items below. Incomplete PRs may be closed or returned for revision.

1. **What you did:** Clear, concise summary of the changes.
2. **The problem & solution:** What problem or limitation existed and how your change resolves it.
3. **Diagnosis & how it works:** How you identified the root cause and a technical explanation of how your implementation works.
4. **Files/areas changed:** Specific breakdown of modified, added, or removed files/modules.
5. **Performance benchmarks:** Before-and-after metrics relevant to the change (e.g., Lighthouse score, JS bundle delta, FPS / frame time, memory usage, or build time).
6. **Screenshots / visual proof:** Before-and-after screenshots or screen recordings for any UI, layout, or animation change.

---

## 5. Content Ownership, Copyright & Legal / Privacy Notice

- **Streamer IP & Third-Party Assets:** Although this codebase is open-source, **the content featured in the recaps is NOT ours**. Artworks, schedules, stream/video clips, thumbnails, and branding belong to **ChouxCream (シュークリーム)** and their respective creators. We do not claim legal ownership or rights over any streamer or creator content.
- **Hosted Service & Traffic Policy:** The only legal and privacy policy enforced by us applies to the **hosted Next.js web service**. We collect basic internet traffic metadata solely for security and threat mitigation (detecting DDoS attacks, malicious bots, vulnerability scanners, and abuse), in accordance with the user agreement at **[https://law.ponlponl123.com](https://law.ponlponl123.com)** for anyone accessing or using `ponlponl123.com` domains and services.
