# CLANVYRE — The AI War Room

**Tagline:** Scout. Strategize. Conquer.  
**Problem Statement:** PS-AI-03 — Autonomous Team of AI Problem-Solvers.

## Frontend Foundation Architecture

This repository contains the **Foundation Phase** frontend architecture for CLANVYRE:

- **Framework:** React 19, TypeScript, Vite
- **Styling & UI:** Tailwind CSS v4, shadcn/ui patterns, Radix primitives, Lucide React, Motion
- **Routing:** React Router DOM (`/` -> `/dashboard`, `/battle`, `/village`, `/agents`, `/raid`, `/history`, `/settings`)
- **State & Data:** Zustand (`appStore`, `playerStore`, `uiStore`), TanStack Query, Axios (`apiClient`), SSE (`eventService`)
- **Visualization & Forms Prepared:** React Konva, Recharts, React Hook Form, Zod
- **Mock Data Isolation:** Development mock records under `src/mocks/` controlled by `VITE_USE_MOCK_DATA`

## Running Locally

```bash
npm install
npm run dev
```

## Verification

```bash
npx --yes tsx --test src/utils/formatters.test.ts src/utils/workflow.test.ts
npm run lint
npm run build
```
