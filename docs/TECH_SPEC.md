# Technical Specification

## Overview

The CS OKR Visibility Tracker is a full-stack web application built on the Next.js App Router with Supabase as the backend. The architecture prioritizes simplicity, fast iteration, and low operational overhead suitable for a solo developer MVP.

---

## Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 14 (App Router) | File-based routing, server components, API routes in one repo |
| Language | TypeScript | Type safety, better DX, industry standard |
| Styling | Tailwind CSS | Utility-first, rapid prototyping, no CSS file sprawl |
| Database | PostgreSQL (via Supabase) | Relational, well-understood, Supabase provides managed hosting |
| Auth | Supabase Auth | Built-in email/password, JWT, easy role management |
| ORM / DB Client | Supabase JS Client | Typed queries, RLS support, realtime subscriptions available |
| Deployment | Vercel | Zero-config Next.js deployment, automatic preview deployments |
| Version Control | GitHub | Standard, PR workflow, issue tracking |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Browser (Client)                    │
│                                                         │
│   Next.js App Router — React Server + Client Components │
│   Tailwind CSS for styling                              │
└────────────────────────┬────────────────────────────────┘
                         │ HTTPS
┌────────────────────────▼────────────────────────────────┐
│                     Vercel (Edge)                       │
│                                                         │
│   Next.js API Routes — /api/objectives, /api/kr, etc.   │
│   Server Components fetch directly from Supabase        │
└────────────────────────┬────────────────────────────────┘
                         │ Supabase JS Client
┌────────────────────────▼────────────────────────────────┐
│                     Supabase                            │
│                                                         │
│   PostgreSQL — users, teams, objectives, key_results    │
│   Supabase Auth — JWT-based sessions                    │
│   Row Level Security — enforced at database layer       │
└─────────────────────────────────────────────────────────┘
```

---

## Data Flow

### Read Flow (Dashboard Load)

1. User navigates to `/dashboard`
2. Next.js Server Component renders on the server
3. Server Component calls Supabase with the authenticated user's session token
4. Supabase applies Row Level Security — returns only the user's own data
5. Data is passed as props to Client Components for rendering
6. Progress percentages and status labels are calculated client-side

### Write Flow (Progress Update)

1. User submits a progress update form in the client
2. Client calls `POST /api/progress-updates` with the new value and note
3. API route validates the input against business rules
4. API route calls Supabase to insert the progress update record
5. API route updates the `current_value` on the key result record
6. Client receives success response and refreshes the objective card via `router.refresh()`

### Auth Flow

1. User submits email/password on `/login`
2. Supabase Auth validates credentials and returns a JWT session
3. Session is stored in an HTTP-only cookie via Supabase's `createServerClient`
4. All subsequent server-side Supabase calls include the session cookie
5. Supabase RLS policies check `auth.uid()` against record ownership

---

## Key Architectural Decisions

### Row Level Security (RLS)

All tables have RLS enabled. Users can only read/write their own records. Managers can read team members' records via a `teams` join. This prevents data leakage without requiring complex application-level permission checks.

### Server Components for Data Fetching

Dashboard pages use React Server Components to fetch data directly from Supabase without an intermediate API call. This reduces latency and avoids waterfall requests.

### API Routes for Mutations

All write operations (create, update, delete) go through Next.js API Routes at `/api/*`. This centralizes validation logic and makes the API surface explicit and testable.

### No ORM

The Supabase JS client provides typed query builders that are sufficient for this schema. Introducing Prisma or Drizzle would add complexity without meaningful benefit at MVP scale.

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...  # Server-side only

# App
NEXT_PUBLIC_APP_URL=https://okr-tracker.vercel.app
```

---

## Folder Structure

```
app/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout (nav, auth provider)
│   │   ├── page.tsx                  # Landing / redirect
│   │   ├── login/page.tsx            # Login page
│   │   ├── dashboard/page.tsx        # Employee OKR dashboard
│   │   ├── objectives/
│   │   │   ├── page.tsx              # Objectives list
│   │   │   └── new/page.tsx          # Create objective
│   │   ├── manager/page.tsx          # Manager team dashboard
│   │   └── api/
│   │       ├── objectives/route.ts
│   │       ├── key-results/route.ts
│   │       └── progress-updates/route.ts
│   ├── components/
│   │   ├── OKRCard.tsx               # Objective card with KR list
│   │   ├── ProgressBar.tsx           # Reusable progress bar
│   │   ├── StatusBadge.tsx           # On Track / At Risk / Off Track
│   │   └── UpdateModal.tsx           # Progress update modal
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts             # Browser Supabase client
│   │   │   └── server.ts             # Server Supabase client
│   │   ├── mockData.ts               # Sample data for development
│   │   └── utils.ts                  # calculateProgress, getStatus
│   └── types/
│       └── index.ts                  # TypeScript interfaces
```
