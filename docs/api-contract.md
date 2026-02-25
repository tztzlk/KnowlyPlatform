# API Contract (MVP)

## Auth policy
- Protected endpoints require authenticated session.
- Unauthenticated response: `401 { "error": "UNAUTHENTICATED" }`.
- Validation failure response: `400 { "error": "VALIDATION_ERROR", "details": ... }`.

## Endpoints

### `GET /api/profile`
- Returns `UserProfile`, `UserSkill[]`, latest `OutcomeSnapshot`.

### `POST /api/profile`
- Body: `{ direction: string, interests?: string[] }`
- Updates user direction/interests.

### `GET /api/roadmap`
- Returns active roadmap with stages and tasks.

### `POST /api/tasks/complete`
- Body: `{ taskId: string, note?: string, confirmed: true }`
- Creates completion record, updates skills, progress and outcome snapshot.

### `GET /api/projects`
- Returns user projects with latest submission.

### `POST /api/projects/submit`
- Body: `{ projectId: string, link: string(url), notes?: string }`
- Persists submission and marks project as `reviewed` (mock).

### `GET /api/analytics`
- Returns deterministic time-series derived from completion and outcome data.

## Reserved AI endpoints
- `POST /api/ai/strength-analysis`
- `POST /api/ai/roadmap`
- `POST /api/ai/probability`
- Return `501` when `ENABLE_AI=false`.
