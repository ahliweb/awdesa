# API and event contract draft
Illustrative routes, not implemented. Align with actual family OpenAPI/AsyncAPI envelope/auth/version.
| Proposed route | Actor/control |
|---|---|
| GET /api/v1/village/services | public approved catalog |
| POST /api/v1/village/requests | citizen/clerk, scope and idempotency |
| GET /api/v1/village/requests/{id} | requester or authorized clerk; redaction |
| POST /api/v1/village/requests/{id}/transitions | authorized officer, version/maker-checker |
| GET /api/v1/village/documents/{id} | short-lived access and read audit |
| GET /api/v1/village/indicators | scoped or approved aggregates |

Request IDs/error codes without PII; 401,403/non-enumerating 404,409 conflict,422 validation per upstream contract. Key scoped actor+tenant+operation; same key different payload conflict. Atomic state/outbox, optimistic version, replay-safe consumers. Events village.request.submitted.v1, verified.v1, approved.v1, issued.v1; minimal IDs only. Retry/backoff/DLQ/dedup/retention. Contract parity and backwards compatibility. No live connector before authorization.
