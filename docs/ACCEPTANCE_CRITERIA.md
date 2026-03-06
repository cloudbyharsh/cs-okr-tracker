# Acceptance Criteria

## Feature 1: Objective Creation

**AC-OBJ-01** — The employee must be able to create an objective by providing a title (required), description (optional), and quarter (required).

**AC-OBJ-02** — The objective title must be between 5 and 200 characters.

**AC-OBJ-03** — A newly created objective must default to a status of `Not Started`.

**AC-OBJ-04** — The objective must be associated with the authenticated user as the owner.

**AC-OBJ-05** — The objective must appear in the employee's dashboard immediately after creation.

**AC-OBJ-06** — The employee must be able to edit the title and description of an objective they own.

**AC-OBJ-07** — Only the objective owner or a manager may update the objective status.

---

## Feature 2: Key Result Creation

**AC-KR-01** — An employee must be able to add one or more key results to an existing objective.

**AC-KR-02** — Each key result must have a title (required), a numeric start value (required), a numeric target value (required), and a unit label (required, e.g. "deals", "%", "NPS score").

**AC-KR-03** — The target value must be greater than the start value.

**AC-KR-04** — A newly created key result must default to `current_value = start_value`.

**AC-KR-05** — The key result must be displayed under its parent objective in the dashboard.

**AC-KR-06** — An objective must support a minimum of 1 and a maximum of 5 key results.

---

## Feature 3: Progress Update

**AC-PU-01** — An employee must be able to submit a progress update by providing a new `current_value` for a key result.

**AC-PU-02** — The `current_value` must be a number within the range of `start_value` to `target_value` (inclusive).

**AC-PU-03** — An optional note of up to 500 characters may be submitted with each progress update.

**AC-PU-04** — Each progress update must be timestamped with the date and time of submission.

**AC-PU-05** — After a progress update is submitted, the key result's progress bar and percentage must update immediately.

**AC-PU-06** — The full history of progress updates must be accessible for each key result.

---

## Feature 4: Dashboard Visibility

**AC-DASH-01** — The employee dashboard must display all objectives owned by the authenticated user for the current quarter.

**AC-DASH-02** — Each objective card must display: title, status badge, overall progress percentage, and a list of key results.

**AC-DASH-03** — Each key result row must display: title, progress bar, current value, target value, and unit.

**AC-DASH-04** — The manager dashboard must display objectives and key results for all employees in the manager's team.

**AC-DASH-05** — The manager dashboard must include a summary row showing counts of on-track, at-risk, and off-track objectives across the team.

**AC-DASH-06** — Both dashboards must be responsive and functional on desktop and tablet screen sizes.

---

## Feature 5: Status Calculation

**AC-STAT-01** — Overall objective progress is calculated as the average progress percentage across all of its key results.

**AC-STAT-02** — Individual key result progress percentage is calculated as:
`((current_value - start_value) / (target_value - start_value)) * 100`

**AC-STAT-03** — Status thresholds:
- `On Track` — progress ≥ 70%
- `At Risk` — progress ≥ 40% and < 70%
- `Off Track` — progress < 40%

**AC-STAT-04** — Status must be recalculated and displayed immediately when a progress update is submitted.

**AC-STAT-05** — An objective with no key results must display status as `Not Started`.

**AC-STAT-06** — A completed objective (manually marked) must display status as `Complete` regardless of progress percentage.
