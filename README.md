# Olympiad Atlas

![React](https://img.shields.io/badge/React-19-0F2342?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-1B3B6F?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-4B5B73?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0F2342?style=flat-square&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-9A7B3E?style=flat-square&logo=vitest&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-1B3B6F?style=flat-square&logo=github&logoColor=white)

A crisp, academic light-themed landing page uniting nine interactive **Mathematics**, **Physics** (including astronomy), and **Chemistry** Olympiad learning modules under one distraction-free index.

## Included Modules

| Plate | Module | Track | Target Exams | Link |
| :--- | :--- | :--- | :--- | :--- |
| 01 | **Inverse Geometry** | Mathematics | IMO · INMO · RMO | [Open Module](https://nirmalya-panigrahi.github.io/learn-inverse-geometry/) |
| 02 | **Conic Sections** | Mathematics | IMO · INMO · JEE Adv | [Open Module](https://nirmalya-panigrahi.github.io/learn-conic-section/) |
| 03 | **Lattice Topology** | Mathematics | IMO · INMO · RMO | [Open Module](https://nirmalya-panigrahi.github.io/learn-lattice-topology/) |
| 04 | **Wave Optics** | Physics | IPhO · INPhO · NSEP | [Open Module](https://nirmalya-panigrahi.github.io/learn-wave-optics/) |
| 05 | **Advanced Mechanics** | Physics | IPhO · INPhO · APhO | [Open Module](https://nirmalya-panigrahi.github.io/learn-advanced-mechanics/) |
| 06 | **Celestial Projection** | Physics | IOAA · INAO · NSEA | [Open Module](https://nirmalya-panigrahi.github.io/learn-celestial-projection/) |
| 07 | **Phase Chemistry** | Chemistry | IChO · INChO · NSEC | [Open Module](https://nirmalya-panigrahi.github.io/learn-phase-chemistry/) |
| 08 | **Spectroscopy** | Chemistry | IChO · INChO · NSEC | [Open Module](https://nirmalya-panigrahi.github.io/learn-spectroscopy/) |
| 09 | **Coordination Chemistry** | Chemistry | IChO · INChO · NSEC | [Open Module](https://nirmalya-panigrahi.github.io/learn-coordination-chem/) |

## Features

- **Crisp Academic Aesthetic**: Deep Prussian navy ink (`#0F2342`) and muted brass index accents (`#9A7B3E`) over alabaster paper (`#F8F9FC`) with custom engraving-style scientific plates and inline SVG fallbacks.
- **Same-Tab Navigation**: Semantic anchor links launch each interactive module directly in the same browser tab while preserving natural Back button history.
- **Track Filtering & Instant Search**: Filter by `All Tracks`, `Mathematics`, `Physics` (including astronomy & astrophysics), or `Chemistry` and search across titles, topics, formulas, and exam codes with zero-result recovery.
- **Curated Olympiad Roadmap**: Maps how each module connects national qualifiers to international competitions across Mathematics (`IMO`), Physics & Astronomy (`IPhO / IOAA`), and Chemistry (`IChO`).
- **Responsive & Accessible**: Fluid mobile-first layout, accessible touch targets (`>= 44px`), keyboard navigation, skip link, and `prefers-reduced-motion` support.
- **Static & Secret-Free**: Zero backend, zero runtime API keys, and automated GitHub Pages deployment.

## Architecture

```mermaid
flowchart TD
    A[index.html & public/favicon.svg] --> B[src/main.tsx]
    B --> C[src/App.tsx]
    C --> E[Hero + PlateArtwork]
    C --> F[ModulesSection]
    C --> G[RoadmapSection]
    C --> H[Footer]

    F --> I[useModuleFilter Hook]
    I --> J[filterModules Utilities]
    J --> K[src/data/modules.ts]
    F --> L[ModuleToolbar]
    F --> M[ModuleCard / PlateArtwork]
    F --> N[EmptyModuleState]

    G --> O[src/data/roadmap.ts]
    G --> K

    M --> P[Same-Tab External Navigation<br/>nirmalya-panigrahi.github.io/learn-*]
    G --> P
```

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle at root path (`/`) |
| `npm run build:pages` | Build the static bundle configured for GitHub Pages (`/olympiad-atlas/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm test` | Run the Vitest and React Testing Library test suite |
| `npm run test:watch` | Run tests in interactive watch mode |

## GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` automatically type-checks, runs the test suite, builds with `GITHUB_PAGES=true`, and deploys `./dist` on every push to `main`.

If hosting under a repository name other than `olympiad-atlas`, update the fallback subpath inside `vite.config.ts` or set `VITE_BASE_PATH` (for example, `VITE_BASE_PATH="/custom-repo/"` or `VITE_BASE_PATH="/"` for a user root site).

## Environment Hygiene

No API keys or secrets are required. `.env*` files are ignored by Git, and `.env.example` documents the optional `VITE_BASE_PATH` override.
