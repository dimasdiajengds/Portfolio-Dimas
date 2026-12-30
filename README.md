# Dimas Di Ajeng Duwi Saputra - Portfolio

Personal software engineering portfolio built with a minimalist editorial aesthetic, interactive canvas particle hero, 60fps 3D Vinyl LP showcase, interactive turntable audio player, and scroll-driven animations.

## Highlights

- **Live-Typing Hero & 3D Particle Field (`#hero`)** - Full-spectrum canvas particle field (`HeroParticleField`) with target formation morphing, zero-dependency `useTypewriter` headline, mask-slide reveals, and `prefers-reduced-motion` support.
- **Curved Slim 3D Vinyl LP Showcase (`#projects`)** - CSS `preserve-3d` shelf featuring 7 projects (`2024–2026`), dual-sided covers (`vinyl-backs-sheet.webp`), 1-step directional flip (`arcMath.ts`), pointer drag/horizontal wheel/keyboard/timeline controls, `ResizeObserver` mobile scaling, and natural vertical scroll pass-through.
- **Project Detail, Turntable & Mockup Carousel (`#project-detail`)** - Clicking a vinyl launches an LP eject-and-land flight overlay (`VinylFlightOverlay`) onto an interactive walnut-and-aluminum `VinylTurntable` with Web Audio scratch effects, cross-section per-project MP3 playback (initial `15%` volume), and a 2-slide bi-directional infinite loop `ProjectMockupCarousel`.
- **About, Wavy Experience Timeline & Capabilities (`#about`)** - Three-column editorial bio and `3:4` portrait (`dimas.webp`) framed with behind-layer brand accents (`Light-r2-hd.webp` and cobalt-to-ink SVG dot matrix), flowing into a scroll-driven sinusoidal `ExperienceTimeline` (desktop wave + 1:1 CSS pixel mobile S-curve) and `Capabilities & Stack`.
- **Contact & Minimalist Footer (`#contact`)** - Dark `#0A0A0A` footer featuring a `Dark-r2-hd.webp` watermark, scroll-triggered Antigravity-inspired drift and zero-gravity float on the `"together."` headline (`globals.css`), one-click email clipboard copy with toast confirmation, Linktree, and social links.
- **Design System** - Pure white paper (`#FFFFFF`), soft neutral sheet (`#F6F6F6`), deep ink (`#0A0A0A`), muted gray (`#666666`), minimal cobalt (`#1F3FB0`), `Inter Tight` typography loaded via `next/font/google`, and `PaperGrainOverlay`.

## Featured Projects

| Year | Code | Project | Summary |
| --- | --- | --- | --- |
| 2024 | `D! / 01` | **SEBATIK** | Android batik motif identification and Rumah Batik sales platform (Kotlin, Node.js, GCP) |
| 2024 | `D! / 02` | **SKYNET** | Customer experience and CRUD integration built on Genesys Cloud CX |
| 2025 | `D! / 03` | **PSYCHOBOT** | AI web platform analyzing social media patterns with Gemini LLM and LightGBM |
| 2025 | `D! / 04` | **NATASHA** | Desktop financial, tenant management, and maintenance risk recommendation app for Kost |
| 2025 | `D! / 05` | **ESC** | Desktop POS cashier integration and financial reporting app for Echo Space Coffee |
| 2026 | `D! / 06` | **LogHub** | Centralized MagangHub intern logbook, attendance, reminders, and report platform |
| 2026 | `D! / 07` | **GRACE** | Internal IT Risk and GRC platform with KRI metrics and local LLM support for XLSMART |

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript 5.8](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS Modules (`VinylShelf.module.css`, `VinylTurntable.module.css`)
- **Graphics & Audio:** Native CSS 3D transforms, HTML5 Canvas, SVG, and Web Audio API (`TurntableAudioEngine`)
- **Workspace:** [pnpm workspaces](https://pnpm.io/workspaces)

## Project Structure

```text
.
├── apps/
│   └── web/
│       ├── next.config.ts
│       ├── package.json
│       ├── public/
│       │   └── assets/
│       │       ├── audio/        # Per-project MP3 tracks (esc..skynet)
│       │       ├── logo/         # D! light/dark and HD watermark PNGs
│       │       ├── mockups/      # Slide 1 studio cards & Slide 2 WebP mockups
│       │       ├── profile/      # About portrait WebP (dimas.webp)
│       │       └── vinyl/        # 3D vinyl cover WebPs & 4x2 backs sprite sheet
│       └── src/
│           ├── app/              # layout.tsx, page.tsx, globals.css, icon.png
│           ├── components/       # hero/, layout/, sections/, ui/, vinyl/, PortfolioShell.tsx
│           ├── data/             # profile.ts, projects.ts
│           └── hooks/            # useInViewport.ts, useTypewriter.ts
├── package.json                  # Root workspace scripts
└── pnpm-workspace.yaml           # Workspace configuration (apps/*)
```

## Getting Started

### Prerequisites

- **Node.js** >= 20
- **pnpm** 10.x (`corepack enable` or `npm install -g pnpm`)

### Installation & Development

```bash
# Install dependencies
pnpm install

# Start development server (Next.js + Turbopack)
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Run the web app in development mode |
| `pnpm build` | Build the web app for production |
| `pnpm start` | Start the production server |
| `pnpm typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
