# Database Schema

## Overview

The schema uses five relational tables hosted in Supabase (PostgreSQL). Row Level Security (RLS) is enabled on all tables. UUIDs are used as primary keys throughout.

---

## Entity Relationship Diagram

```
users ──< teams_members >── teams
  │
  └──< objectives
            │
            └──< key_results
                      │
                      └──< progress_updates
```

---

## Tables

### `users`

Managed by Supabase Auth. Extended with a profile table for application-specific fields.

```sql
CREATE TABLE users (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL UNIQUE,
  full_name     TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('employee', 'manager', 'admin')),
  team_id       UUID REFERENCES teams(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

### `teams`

```sql
CREATE TABLE teams (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  manager_id    UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

### `objectives`

```sql
CREATE TABLE objectives (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title         TEXT NOT NULL CHECK (char_length(title) BETWEEN 5 AND 200),
  description   TEXT,
  quarter       TEXT NOT NULL,            -- e.g. 'Q1 2026'
  status        TEXT NOT NULL DEFAULT 'not_started'
                  CHECK (status IN ('not_started', 'on_track', 'at_risk', 'off_track', 'complete')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

### `key_results`

```sql
CREATE TABLE key_results (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  objective_id    UUID NOT NULL REFERENCES objectives(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  start_value     NUMERIC NOT NULL,
  target_value    NUMERIC NOT NULL CHECK (target_value > start_value),
  current_value   NUMERIC NOT NULL,
  unit            TEXT NOT NULL,          -- e.g. '%', 'deals', 'NPS score'
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT krs_per_objective CHECK (
    (SELECT COUNT(*) FROM key_results kr WHERE kr.objective_id = objective_id) <= 5
  )
);
```

---

### `progress_updates`

```sql
CREATE TABLE progress_updates (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key_result_id   UUID NOT NULL REFERENCES key_results(id) ON DELETE CASCADE,
  submitted_by    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  new_value       NUMERIC NOT NULL,
  note            TEXT CHECK (char_length(note) <= 500),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## Indexes

```sql
-- Objectives by owner (most common dashboard query)
CREATE INDEX idx_objectives_owner_id ON objectives(owner_id);

-- Key results by objective
CREATE INDEX idx_key_results_objective_id ON key_results(objective_id);

-- Progress updates by key result (ordered for history view)
CREATE INDEX idx_progress_updates_kr_id ON progress_updates(key_result_id, created_at DESC);

-- Users by team (manager dashboard query)
CREATE INDEX idx_users_team_id ON users(team_id);
```

---

## Row Level Security Policies

```sql
-- Users can read their own profile
CREATE POLICY "users_select_own" ON users
  FOR SELECT USING (auth.uid() = id);

-- Managers can read team members' profiles
CREATE POLICY "managers_select_team" ON users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM teams t
      WHERE t.manager_id = auth.uid()
      AND t.id = users.team_id
    )
  );

-- Employees can CRUD their own objectives
CREATE POLICY "objectives_owner" ON objectives
  FOR ALL USING (auth.uid() = owner_id);

-- Managers can read team objectives
CREATE POLICY "managers_read_objectives" ON objectives
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users u
      JOIN teams t ON t.id = u.team_id
      WHERE u.id = objectives.owner_id
      AND t.manager_id = auth.uid()
    )
  );

-- Key results inherit access from objectives
CREATE POLICY "key_results_via_objective" ON key_results
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM objectives o
      WHERE o.id = key_results.objective_id
      AND (o.owner_id = auth.uid() OR EXISTS (
        SELECT 1 FROM users u JOIN teams t ON t.id = u.team_id
        WHERE u.id = o.owner_id AND t.manager_id = auth.uid()
      ))
    )
  );

-- Progress updates: owner can insert, manager can read
CREATE POLICY "progress_updates_insert_own" ON progress_updates
  FOR INSERT WITH CHECK (auth.uid() = submitted_by);

CREATE POLICY "progress_updates_select" ON progress_updates
  FOR SELECT USING (
    auth.uid() = submitted_by OR
    EXISTS (
      SELECT 1 FROM key_results kr
      JOIN objectives o ON o.id = kr.objective_id
      JOIN users u ON u.id = o.owner_id
      JOIN teams t ON t.id = u.team_id
      WHERE kr.id = progress_updates.key_result_id
      AND t.manager_id = auth.uid()
    )
  );
```

---

## Sample Seed Data

```sql
-- Insert sample team
INSERT INTO teams (id, name, manager_id) VALUES
  ('team-001', 'Customer Success - West', 'user-mgr-001');

-- Insert sample users (after auth.users records exist)
INSERT INTO users (id, email, full_name, role, team_id) VALUES
  ('user-mgr-001', 'sarah.kim@company.com', 'Sarah Kim', 'manager', 'team-001'),
  ('user-emp-001', 'harrison.smith@company.com', 'Harrison Smith', 'employee', 'team-001'),
  ('user-emp-002', 'jamie.lee@company.com', 'Jamie Lee', 'employee', 'team-001');

-- Insert sample objectives
INSERT INTO objectives (id, owner_id, title, quarter, status) VALUES
  ('obj-001', 'user-emp-001', 'Increase Customer Retention to 95%', 'Q1 2026', 'on_track'),
  ('obj-002', 'user-emp-001', 'Complete 20 Expansion Calls', 'Q1 2026', 'at_risk'),
  ('obj-003', 'user-emp-002', 'Onboard 10 New Accounts', 'Q1 2026', 'on_track');

-- Insert sample key results
INSERT INTO key_results (id, objective_id, title, start_value, target_value, current_value, unit) VALUES
  ('kr-001', 'obj-001', 'Reduce churn rate', 8, 5, 6.1, '%'),
  ('kr-002', 'obj-001', 'Achieve NPS score of 50', 35, 50, 42, 'NPS'),
  ('kr-003', 'obj-002', 'Complete expansion calls', 0, 20, 9, 'calls'),
  ('kr-004', 'obj-003', 'Accounts onboarded', 0, 10, 8, 'accounts');
```
