# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Frontend**: React + Vite + TailwindCSS + Framer Motion
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── travel-companion/   # React + Vite travel companion app (dark theme, mobile-first)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/travel-companion` (`@workspace/travel-companion`)

React + Vite frontend for the PocketPassport app. Mobile-first light theme design (375px base).
Tagline: "We automate the boring. You bring the fun."

**Design tokens (light mode):**
- Background: `#f5f6f8`, Cards: `#ffffff`, Muted: `#e9eaee`, Border: `#e0e2e7`
- Foreground: `#1e2230`, Muted foreground: `#6b7085`
- Primary accent: `#ff4f38` (coral-red), Secondary: `#ff8a78` (salmon)
- Success: `#2ba86a` (green), Warning: `#f59e0b` (amber)
- Fonts: Outfit (display) + DM Sans (body)

**8 Screens (trip-aware routing):**
1. **Landing** (`/`) — Trip planning wizard: destination search, popular destinations grid, date/travelers selection, travel style picker (6 styles, pick up to 3), budget selector, trip summary. Also shows "Your Trips" list with existing trip cards and progress bars.
2. **Dashboard** (`/trip/:id`) — Trip hero card with share button, progress bar, weather + clothing recommendations, 5 quick actions (Currency, Documents, Safety, AI Expert, Neighborhoods), Top Attractions carousel, upcoming activities timeline
3. **AI Chat** (`/trip/:id/chat`) — Conversational Local Expert with rich keyword-matching responses for restaurants, dietary needs (vegetarian/vegan/halal/gluten-free), accommodations, safety, attractions, weather/clothing, customs/etiquette, currency, and transportation
4. **Documents** (`/trip/:id/documents`) — Pre-trip checklist fetched from DB, toggleable checkboxes via PATCH API
5. **Currency** (`/trip/:id/currency`) — Currency converter using GET `/api/currency/convert`, swap direction, quick favorites
6. **Magazine** (`/trip/:id/magazine`) — Auto-generated travel magazine preview with AI-generated cover images
7. **Safety** (`/trip/:id/safety`) — Neighborhood safety guide with ratings, accommodation recommendations by area/budget, cautionary areas, and emergency contacts
8. **Neighborhoods** (`/trip/:id/neighborhoods`) — Expandable neighborhood cards fetched from DB via API, showing safety rating, vibe tags, walk/transit scores, nightly budget range, nearby attractions, best-for tags, stay recommendations with price

**Key dependencies:** React Query (via `@workspace/api-client-react`), Framer Motion, Wouter, Lucide icons, clsx, tailwind-merge, date-fns

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers
  - `trips.ts` — GET `/api/trips`, GET `/api/trips/:id`
  - `activities.ts` — GET `/api/trips/:tripId/activities`
  - `documents.ts` — GET/POST `/api/trips/:tripId/documents`, PATCH `/api/trips/:tripId/documents/:documentId`
  - `currency.ts` — GET `/api/currency/convert`, GET `/api/currency/rates` (hardcoded exchange rates)
  - `neighborhoods.ts` — GET `/api/trips/:tripId/neighborhoods` (neighborhood recommendations)
  - `chat.ts` — POST `/api/chat` (keyword-matching AI responses)
  - `health.ts` — GET `/api/health`
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- Tables: `trips`, `activities`, `documents`, `neighborhoods` (with enums for status, category, etc.)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec. Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec. Used by `travel-companion` frontend.

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.

- `seed` — Seeds the database with demo data (Tokyo Adventure trip, activities, documents)

## Demo Data

The database is seeded with two trips:
1. **Tokyo Adventure** (Mar 15-22, 2025) — 7 activities, 12 documents, 5 neighborhoods (Shibuya/Harajuku, Shinjuku, Asakusa, Odaiba, Ginza) with walk/transit scores, stay picks, and vibe tags
2. **Bali Adventure** (May 1-10, 2025) — 6 activities, 11 documents, 5 neighborhoods (Ubud, Seminyak, Canggu, Uluwatu/Bukit, Nusa Dua) with walk/transit scores, stay picks, and vibe tags
