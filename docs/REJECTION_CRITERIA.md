# Rejection Criteria

This document defines conditions under which user actions must be rejected by the system. Each case includes the trigger, the rejection reason, and the expected user-facing error message.

---

## Objective Errors

**RC-OBJ-01 — Missing title**
- Trigger: User submits objective creation form with an empty title field.
- Reason: Title is required.
- Error: `"Objective title is required."`

**RC-OBJ-02 — Title too short**
- Trigger: Title is fewer than 5 characters.
- Reason: Title must be meaningful.
- Error: `"Title must be at least 5 characters."`

**RC-OBJ-03 — Title too long**
- Trigger: Title exceeds 200 characters.
- Reason: Exceeds maximum field length.
- Error: `"Title must be 200 characters or fewer."`

**RC-OBJ-04 — Missing quarter**
- Trigger: User submits without selecting a quarter.
- Reason: Quarter is required to scope the objective.
- Error: `"Please select a quarter for this objective."`

**RC-OBJ-05 — Unauthorized edit**
- Trigger: A user attempts to edit or delete an objective they do not own and are not a manager of.
- Reason: Permission denied.
- Error: `"You do not have permission to modify this objective."`

---

## Key Result Errors

**RC-KR-01 — Missing title**
- Trigger: Key result form submitted without a title.
- Reason: Title is required.
- Error: `"Key result title is required."`

**RC-KR-02 — Non-numeric target or start value**
- Trigger: User enters a non-numeric value in the start or target fields.
- Reason: Values must be numbers.
- Error: `"Start value and target value must be numbers."`

**RC-KR-03 — Target not greater than start**
- Trigger: `target_value <= start_value`.
- Reason: Target must represent an increase over the baseline.
- Error: `"Target value must be greater than the start value."`

**RC-KR-04 — Missing unit**
- Trigger: Unit label field is empty.
- Reason: Unit is required to give progress meaning.
- Error: `"Please provide a unit (e.g., %, deals, NPS score)."`

**RC-KR-05 — Too many key results**
- Trigger: User attempts to add a 6th key result to an objective.
- Reason: Maximum of 5 key results per objective.
- Error: `"An objective can have a maximum of 5 key results."`

---

## Progress Update Errors

**RC-PU-01 — Value out of range (below start)**
- Trigger: `current_value < start_value`.
- Reason: Progress cannot go below the baseline.
- Error: `"Value cannot be less than the start value of {start_value}."`

**RC-PU-02 — Value out of range (above target)**
- Trigger: `current_value > target_value`.
- Reason: Progress cannot exceed the target.
- Error: `"Value cannot exceed the target value of {target_value}."`

**RC-PU-03 — Non-numeric value**
- Trigger: User enters a non-numeric string in the current value field.
- Reason: Progress value must be a number.
- Error: `"Please enter a valid number."`

**RC-PU-04 — Note too long**
- Trigger: Note field exceeds 500 characters.
- Reason: Exceeds maximum note length.
- Error: `"Note must be 500 characters or fewer."`

**RC-PU-05 — Unauthorized update**
- Trigger: A user attempts to update a key result they do not own.
- Reason: Only the key result owner may submit progress updates.
- Error: `"You do not have permission to update this key result."`

---

## Authentication and Permission Errors

**RC-AUTH-01 — Unauthenticated access**
- Trigger: A user attempts to access any page without being logged in.
- Reason: Authentication required.
- Behavior: Redirect to `/login`.

**RC-AUTH-02 — Manager accessing another team**
- Trigger: A manager attempts to view objectives for a team they do not manage.
- Reason: Managers may only view their own team.
- Error: `"You do not have access to this team's data."`

**RC-AUTH-03 — Admin route accessed by non-admin**
- Trigger: A non-admin user navigates to an admin route.
- Reason: Route is restricted to admin role.
- Behavior: Redirect to `/dashboard` with error toast: `"Access denied."`
