# CS OKR Visibility Tracker

A lightweight OKR (Objectives and Key Results) tracking tool designed to improve continuous visibility and progress tracking for Customer Success employees and managers.

## Overview

Most companies assign OKRs at the start of a quarter and evaluate them at the end. This creates a visibility gap — employees track progress manually in spreadsheets or personal notes, and managers lack real-time insight. This application closes that gap with a clean, focused dashboard experience.

## Features

- **Objective Management** — Create and manage quarterly objectives with owner assignment and status tracking
- **Key Result Tracking** — Define measurable key results with numeric targets and current progress
- **Progress Updates** — Log timestamped updates with notes for each key result
- **Employee Dashboard** — Personal view of all OKRs with progress indicators and status badges
- **Manager Dashboard** — Team-wide visibility into all objectives and key results by employee
- **Status Calculation** — Automatic on-track / at-risk / off-track status based on progress percentage

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Deployment | Vercel |

## Project Structure

```
okr-tracker/
├── README.md
├── docs/
│   ├── USER_STORIES.md
│   ├── ACCEPTANCE_CRITERIA.md
│   ├── REJECTION_CRITERIA.md
│   ├── SUCCESS_METRICS.md
│   ├── ROADMAP.md
│   ├── WIREFRAMES.md
│   ├── TECH_SPEC.md
│   ├── DATABASE_SCHEMA.md
│   └── API_SPEC.md
├── .github/
│   └── ISSUES.md
└── app/
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts
    ├── next.config.ts
    └── src/
        ├── types/
        │   └── index.ts
        ├── lib/
        │   └── mockData.ts
        ├── app/
        │   ├── layout.tsx
        │   ├── page.tsx
        │   ├── dashboard/page.tsx
        │   ├── objectives/
        │   │   ├── page.tsx
        │   │   └── new/page.tsx
        │   └── manager/page.tsx
        └── components/
            ├── OKRCard.tsx
            ├── ProgressBar.tsx
            └── StatusBadge.tsx
```

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### Installation

```bash
cd app
npm install
```

### Environment Variables

Create `app/.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

```bash
cd app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

| Document | Description |
|---|---|
| [User Stories](docs/USER_STORIES.md) | Role-based user stories |
| [Acceptance Criteria](docs/ACCEPTANCE_CRITERIA.md) | Feature acceptance criteria |
| [Rejection Criteria](docs/REJECTION_CRITERIA.md) | Invalid input and error cases |
| [Success Metrics](docs/SUCCESS_METRICS.md) | KPIs and success benchmarks |
| [Roadmap](docs/ROADMAP.md) | MVP and post-MVP phases |
| [Wireframes](docs/WIREFRAMES.md) | Text-based UI wireframes |
| [Tech Spec](docs/TECH_SPEC.md) | Architecture and data flow |
| [Database Schema](docs/DATABASE_SCHEMA.md) | Relational schema with SQL |
| [API Spec](docs/API_SPEC.md) | REST API routes |

## Status

MVP in development. See [GitHub Issues](.github/ISSUES.md) for the current backlog.

---

Built as a portfolio project demonstrating full-stack product management and engineering skills.
