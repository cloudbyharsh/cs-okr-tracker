# Wireframes

Text-based wireframes for the four primary screens of the CS OKR Visibility Tracker MVP.

---

## Screen 1: Employee OKR Dashboard (`/dashboard`)

```
┌─────────────────────────────────────────────────────────────────────┐
│  CS OKR Tracker          Q1 2026     [Harrison Smith ▼]   [Log out] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  My OKRs — Q1 2026                          [+ New Objective]       │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Objective 1: Increase Customer Retention to 95%              │  │
│  │  [ON TRACK]                               Overall: 72%        │  │
│  │  ████████████████████░░░░░░░░░░                               │  │
│  │                                                               │  │
│  │  Key Results:                                                 │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │  Reduce churn rate from 8% to 5%                        │  │  │
│  │  │  Current: 6.1%  Target: 5%   [████████████░░░░]  78%    │  │  │
│  │  │  Last updated: Mar 3, 2026                  [Update]    │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │  Achieve NPS score of 50                                │  │  │
│  │  │  Current: 42    Target: 50   [██████████░░░░░]  65%     │  │  │
│  │  │  Last updated: Feb 28, 2026                 [Update]    │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Objective 2: Complete 20 Expansion Calls                     │  │
│  │  [AT RISK]                                Overall: 45%        │  │
│  │  ████████████░░░░░░░░░░░░░░░░░░░░░░                           │  │
│  │  ...                                      [+ Add Key Result]  │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**Key elements:**
- Global nav with quarter selector and user menu
- Objective cards with status badge and aggregate progress
- Key result rows with individual progress bars
- Inline "Update" button per key result
- "New Objective" CTA at top right

---

## Screen 2: Manager Dashboard (`/manager`)

```
┌─────────────────────────────────────────────────────────────────────┐
│  CS OKR Tracker          Q1 2026     [Sarah Kim ▼]        [Log out] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Team Dashboard — Q1 2026                                           │
│                                                                     │
│  ┌─────────────────┬──────────────────┬──────────────────────────┐  │
│  │  ✅ On Track: 4 │  ⚠️ At Risk: 2   │  🔴 Off Track: 1         │  │
│  └─────────────────┴──────────────────┴──────────────────────────┘  │
│                                                                     │
│  Filter by employee: [All employees ▼]                              │
│                                                                     │
│  ── Harrison Smith ─────────────────────────────────────────────    │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Increase Customer Retention to 95%     [ON TRACK]    72%     │  │
│  │  ████████████████████░░░░░░░░                                 │  │
│  └───────────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Complete 20 Expansion Calls            [AT RISK]     45%     │  │
│  │  ████████████░░░░░░░░░░░░░░░░░░░░                             │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ── Jamie Lee ──────────────────────────────────────────────────    │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Onboard 10 New Accounts                [ON TRACK]    80%     │  │
│  │  ████████████████████████░░░░░░                               │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**Key elements:**
- Summary row: count of objectives by status across team
- Employee filter dropdown
- Objectives grouped by employee with status and progress
- Read-only view (managers cannot update employee KRs in MVP)

---

## Screen 3: Objective Creation Page (`/objectives/new`)

```
┌─────────────────────────────────────────────────────────────────────┐
│  CS OKR Tracker          Q1 2026     [Harrison Smith ▼]   [Log out] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ← Back to Dashboard                                                │
│                                                                     │
│  New Objective                                                      │
│  ─────────────────────────────────────────────────────────────      │
│                                                                     │
│  Title *                                                            │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  e.g. Increase customer retention to 95%                    │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                     │
│  Description                                                        │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                                                             │    │
│  │                                                             │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                     │
│  Quarter *                                                          │
│  ┌─────────────────────────────┐                                    │
│  │  Q1 2026              ▼     │                                    │
│  └─────────────────────────────┘                                    │
│                                                                     │
│  Key Results (optional — add up to 5)                               │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  Title: ________________  Start: __  Target: __  Unit: ___  │    │
│  └─────────────────────────────────────────────────────────────┘    │
│  [+ Add another key result]                                         │
│                                                                     │
│                               [Cancel]  [Create Objective]         │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**Key elements:**
- Back navigation
- Title (required), description (optional), quarter (required)
- Inline key result builder (optional at creation, max 5)
- Cancel and submit CTAs

---

## Screen 4: Key Result Update Modal

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                              [  X  ]│
│                                                                     │
│  Update Key Result                                                  │
│  ─────────────────────────────────────────────────────────────      │
│                                                                     │
│  Reduce churn rate from 8% to 5%                                    │
│                                                                     │
│  Current progress: 6.1%   ████████████░░░░░░  Target: 5%           │
│                                                                     │
│  New Value *                                                        │
│  ┌───────────────────────────┐                                      │
│  │  6.1                      │  %                                   │
│  └───────────────────────────┘                                      │
│  Must be between 8 (start) and 5 (target)                           │
│                                                                     │
│  Note (optional)                                                    │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  e.g. Closed 3 at-risk accounts this week                   │    │
│  └─────────────────────────────────────────────────────────────┘    │
│  0 / 500 characters                                                 │
│                                                                     │
│  ── Update History ──────────────────────────────────────────────   │
│  Mar 3 — 6.1% — "Closed 2 at-risk accounts"                        │
│  Feb 24 — 6.5% — "Q1 retention program launched"                   │
│  Feb 10 — 7.2% — "Baseline check-in"                               │
│                                                                     │
│                               [Cancel]  [Save Update]              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**Key elements:**
- Key result title and current progress displayed at top
- Single input for new value with unit label
- Character-counted note field
- Inline update history (last 3 entries)
- Cancel and save CTAs
