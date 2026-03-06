# GitHub Issues — CS OKR Tracker MVP

This file documents the planned GitHub issues and epics for the MVP build. Each issue maps to a specific user story or technical task.

---

## Epic 1: Project Setup

**Label:** `epic`, `setup`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 1 | Initialize Next.js 14 project with TypeScript and Tailwind CSS | `setup` | P0 |
| 2 | Configure Supabase project and apply database schema | `setup`, `database` | P0 |
| 3 | Configure Supabase Auth (email/password) | `setup`, `auth` | P0 |
| 4 | Deploy skeleton app to Vercel | `setup`, `devops` | P0 |
| 5 | Add `.env.example` and document environment variables | `setup`, `docs` | P1 |

---

## Epic 2: Authentication

**Label:** `epic`, `auth`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 6 | Build login page (`/login`) with Supabase email/password auth | `auth`, `frontend` | P0 |
| 7 | Implement auth middleware to protect all routes | `auth`, `backend` | P0 |
| 8 | Implement role-based redirect on login (employee → /dashboard, manager → /manager) | `auth`, `frontend` | P1 |
| 9 | Build logout functionality | `auth`, `frontend` | P1 |

---

## Epic 3: Objective Management

**Label:** `epic`, `objectives`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 10 | Implement `POST /api/objectives` with validation | `backend`, `objectives` | P0 |
| 11 | Implement `GET /api/objectives` filtered by authenticated user | `backend`, `objectives` | P0 |
| 12 | Implement `PATCH /api/objectives/:id` (edit title, description, status) | `backend`, `objectives` | P0 |
| 13 | Implement `DELETE /api/objectives/:id` with cascading delete | `backend`, `objectives` | P1 |
| 14 | Build objective creation form (`/objectives/new`) | `frontend`, `objectives` | P0 |

---

## Epic 4: Key Result Management

**Label:** `epic`, `key-results`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 15 | Implement `POST /api/key-results` with validation (max 5 per objective) | `backend`, `key-results` | P0 |
| 16 | Implement `GET /api/key-results?objective_id=:id` | `backend`, `key-results` | P0 |
| 17 | Implement `PATCH /api/key-results/:id` | `backend`, `key-results` | P1 |
| 18 | Implement `DELETE /api/key-results/:id` | `backend`, `key-results` | P1 |
| 19 | Build inline key result form on objective creation page | `frontend`, `key-results` | P0 |

---

## Epic 5: Progress Updates

**Label:** `epic`, `progress`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 20 | Implement `POST /api/progress-updates` with validation | `backend`, `progress` | P0 |
| 21 | Implement `GET /api/progress-updates?key_result_id=:id` | `backend`, `progress` | P0 |
| 22 | Build progress update modal (triggered from KR row) | `frontend`, `progress` | P0 |
| 23 | Display progress update history in update modal | `frontend`, `progress` | P1 |

---

## Epic 6: Status Calculation

**Label:** `epic`, `status`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 24 | Implement `calculateProgress` and `getStatus` utility functions | `backend`, `status` | P0 |
| 25 | Auto-recalculate objective status on progress update submission | `backend`, `status` | P0 |
| 26 | Display status badges (`On Track`, `At Risk`, `Off Track`) on dashboard | `frontend`, `status` | P0 |

---

## Epic 7: Employee Dashboard

**Label:** `epic`, `dashboard`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 27 | Build employee OKR dashboard (`/dashboard`) with objective cards | `frontend`, `dashboard` | P0 |
| 28 | Add progress bar component to objective cards and KR rows | `frontend`, `dashboard` | P0 |
| 29 | Add empty state for dashboard with no objectives | `frontend`, `dashboard` | P1 |
| 30 | Add quarter filter to dashboard | `frontend`, `dashboard` | P2 |

---

## Epic 8: Manager Dashboard

**Label:** `epic`, `manager`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 31 | Implement `GET /api/manager/team` — return all team OKRs | `backend`, `manager` | P0 |
| 32 | Build manager team dashboard (`/manager`) with employee grouping | `frontend`, `manager` | P0 |
| 33 | Add team summary row (counts by status) | `frontend`, `manager` | P0 |
| 34 | Add employee filter dropdown on manager dashboard | `frontend`, `manager` | P1 |

---

## Epic 9: Polish and Launch

**Label:** `epic`, `polish`

| # | Issue | Labels | Priority |
|---|---|---|---|
| 35 | Add loading states to all data-fetching pages | `frontend`, `polish` | P1 |
| 36 | Add error boundary and user-facing error messages | `frontend`, `polish` | P1 |
| 37 | Responsive design review — desktop and tablet | `frontend`, `polish` | P1 |
| 38 | Seed Supabase database with sample data for demo | `database`, `polish` | P1 |
| 39 | Write end-to-end test for employee OKR creation flow | `testing` | P2 |
| 40 | Final accessibility review (ARIA labels, keyboard nav) | `a11y`, `polish` | P2 |

---

## Priority Key

| Label | Description |
|---|---|
| P0 | Blocker — required for MVP launch |
| P1 | Important — required before launch but not blocking |
| P2 | Nice-to-have — can ship post-launch |
