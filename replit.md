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
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### PayBito Clone (`artifacts/paybito-clone`)
- **Type**: React + Vite
- **Preview Path**: `/`
- **Description**: Full clone of paybito.com with all major pages
- **Pages**:
  - `/` — Homepage (payment gateway hero, markets table, features)
  - `/markets` — Cryptocurrency markets with prices and volumes
  - `/exchange` — Exchange Affiliate program page
  - `/white-label` — White Label Asset Management page
  - `/white-label-cryptocurrency-exchange` — White Label Exchange page
  - `/crypto-payment-gateway` — Crypto Payment Gateway product page
  - `/about` — About PayBitoPro / Quarterly Futures Contract info
  - `/contact-us` — Contact form
  - `/view-exchange` — Interactive exchange order book UI

### API Server (`artifacts/api-server`)
- **Type**: Express API
- **Preview Path**: `/api`

### Canvas / Mockup Sandbox (`artifacts/mockup-sandbox`)
- **Type**: Design sandbox
- **Preview Path**: `/__mockup`
