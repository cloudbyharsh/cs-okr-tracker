# API Specification

All API routes are implemented as Next.js Route Handlers at `/api/*`. Authentication is enforced via Supabase session cookies on every request. All responses use JSON.

---

## Base URL

```
/api
```

---

## Authentication

Every request requires a valid Supabase session cookie. Unauthenticated requests return:

```json
{ "error": "Unauthorized" }
```
HTTP `401`

---

## Objectives

### `GET /api/objectives`

Returns all objectives for the authenticated user.

**Query Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `quarter` | string | No | Filter by quarter (e.g. `Q1 2026`) |

**Response `200`**

```json
[
  {
    "id": "obj-001",
    "owner_id": "user-emp-001",
    "title": "Increase Customer Retention to 95%",
    "description": null,
    "quarter": "Q1 2026",
    "status": "on_track",
    "progress": 72,
    "key_results": [
      {
        "id": "kr-001",
        "title": "Reduce churn rate",
        "start_value": 8,
        "target_value": 5,
        "current_value": 6.1,
        "unit": "%",
        "progress": 63
      }
    ],
    "created_at": "2026-01-02T10:00:00Z",
    "updated_at": "2026-03-03T14:22:00Z"
  }
]
```

---

### `POST /api/objectives`

Creates a new objective for the authenticated user.

**Request Body**

```json
{
  "title": "Increase Customer Retention to 95%",
  "description": "Focus on at-risk accounts in Q1",
  "quarter": "Q1 2026"
}
```

**Validation**
- `title`: required, 5–200 characters
- `quarter`: required

**Response `201`**

```json
{
  "id": "obj-001",
  "title": "Increase Customer Retention to 95%",
  "quarter": "Q1 2026",
  "status": "not_started",
  "created_at": "2026-01-02T10:00:00Z"
}
```

**Error `400`**

```json
{ "error": "Title must be at least 5 characters." }
```

---

### `PATCH /api/objectives/:id`

Updates an existing objective.

**Request Body** (all fields optional)

```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "complete"
}
```

**Response `200`** — Returns the updated objective object.

**Error `403`** — If the user does not own the objective.

---

### `DELETE /api/objectives/:id`

Deletes an objective and all associated key results and progress updates.

**Response `204`** — No content.

**Error `403`** — If the user does not own the objective.

---

## Key Results

### `GET /api/key-results?objective_id=:id`

Returns all key results for a given objective.

**Response `200`** — Array of key result objects.

---

### `POST /api/key-results`

Creates a new key result.

**Request Body**

```json
{
  "objective_id": "obj-001",
  "title": "Reduce churn rate",
  "start_value": 8,
  "target_value": 5,
  "unit": "%"
}
```

**Validation**
- `title`: required
- `start_value`, `target_value`: required, numeric
- `target_value > start_value`
- `unit`: required
- Objective must have fewer than 5 existing key results

**Response `201`** — Returns the created key result with `current_value` set to `start_value`.

**Error `400`** — Validation error with message.

**Error `409`** — If the objective already has 5 key results.

---

### `PATCH /api/key-results/:id`

Updates a key result's title, target, or unit. Does not update `current_value` (use progress updates endpoint).

**Response `200`** — Returns updated key result.

---

### `DELETE /api/key-results/:id`

Deletes a key result and its progress history.

**Response `204`**

---

## Progress Updates

### `GET /api/progress-updates?key_result_id=:id`

Returns the progress update history for a key result, ordered newest first.

**Response `200`**

```json
[
  {
    "id": "pu-001",
    "key_result_id": "kr-001",
    "submitted_by": "user-emp-001",
    "new_value": 6.1,
    "note": "Closed 2 at-risk accounts this week",
    "created_at": "2026-03-03T14:22:00Z"
  }
]
```

---

### `POST /api/progress-updates`

Submits a progress update for a key result. Also updates `current_value` on the key result and recalculates the parent objective's status.

**Request Body**

```json
{
  "key_result_id": "kr-001",
  "new_value": 6.1,
  "note": "Closed 2 at-risk accounts this week"
}
```

**Validation**
- `key_result_id`: required
- `new_value`: required, numeric, `start_value ≤ new_value ≤ target_value`
- `note`: optional, max 500 characters
- Authenticated user must own the key result

**Response `201`** — Returns the new progress update and updated key result.

**Error `400`** — Validation error with message.

**Error `403`** — If the user does not own the key result.

---

## Manager Routes

### `GET /api/manager/team`

Returns all objectives and key results for the manager's team. Restricted to users with `role = 'manager'`.

**Query Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `quarter` | string | No | Filter by quarter |
| `employee_id` | string | No | Filter by specific team member |

**Response `200`**

```json
{
  "summary": {
    "on_track": 4,
    "at_risk": 2,
    "off_track": 1
  },
  "team": [
    {
      "user": { "id": "user-emp-001", "full_name": "Harrison Smith" },
      "objectives": [ ... ]
    }
  ]
}
```

**Error `403`** — If the user is not a manager.

---

## Error Response Format

All errors follow a consistent shape:

```json
{
  "error": "Human-readable error message."
}
```

| Status | Meaning |
|---|---|
| `400` | Bad request — validation error |
| `401` | Unauthorized — not authenticated |
| `403` | Forbidden — insufficient permissions |
| `404` | Not found |
| `409` | Conflict — e.g. max key results reached |
| `500` | Internal server error |
