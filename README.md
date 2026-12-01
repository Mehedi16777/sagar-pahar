# Sagar–Pahar AI Travel Agent

An agentic AI-powered trip planning and booking platform for Cox's Bazar,
Saint Martin's Island, Sajek Valley, Bandarban, Sylhet and Rangamati.

> SE331 Capstone Project — Daffodil International University, Group 3.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router) + TypeScript + Tailwind v4, Ant Design (admin) |
| Backend | NestJS 10 + Prisma 5, JWT auth, helmet, rate limiting, Swagger |
| Database | PostgreSQL 16 + pgvector |
| AI agent | Rule-based planner + optional Claude (`@anthropic-ai/sdk`) for parsing and summaries |

## Structure

```
sagar-pahar/
├── frontend/   Next.js app — public site (src/app/(site)) + admin panel (src/app/admin)
├── backend/    NestJS API + Prisma
│   ├── src/rules/      deterministic rule engine (seasons, overnight windows, escorts, closures)
│   ├── src/planner/    trip planner (origin → destination, stays, transport, costs, day plan)
│   ├── src/agent/      free-text → plan (Bangla/English), Claude optional
│   ├── src/bookings/   server-side quotes, approval-gated booking, inventory, sandbox payments
│   ├── src/admin/      dashboard + config-driven CRUD (resources.ts)
│   └── src/database/   demo seed (seed-data.ts)
├── data-export/   the demo dataset as CSV files
└── docker-compose.yml   local PostgreSQL + pgvector
```

## Run locally

```bash
docker compose up -d                       # database on :5433
cd backend && cp ../.env.example .env && npm install
npx prisma migrate deploy && npx nest build && npm run seed
npm run start:dev                          # http://localhost:4000/api  (docs: /api/docs)
cd ../frontend && npm install && npm run dev   # http://localhost:3000
```

`npm run seed:reset` wipes content and bookings and reloads the demo data.

> **Still seeing old destinations, stays or rules?** All content lives in the database, and `npm run seed`
> skips a database that already has data (it prints a warning when that data is older than the code).
> Run `npm run seed:reset` in `backend/`, restart `npm run start:dev`, and hard-refresh the browser.

## Core principles

- The AI **suggests**; the deterministic backend **decides** (prices, rules, availability, booking state).
- No booking or payment **without explicit traveller approval** (`approved: true` is enforced by the API).
- Every rule and advisory stores its **source** and **last-verified date**, and is editable from the admin panel.
- New destinations, origin cities, routes and rules are **data**, not code.
- Payments are **simulated (sandbox)** in this prototype.
