# API and event contract draft

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into sections, and a request submission and event sequence diagram added from existing rules. No change in substance.`
- Tipe: `referensi`

Illustrative routes, not implemented. Align with the actual family OpenAPI/AsyncAPI envelope, auth and version.

## Proposed routes

| Proposed route | Actor/control |
|---|---|
| GET /api/v1/village/services | public approved catalog |
| POST /api/v1/village/requests | citizen/clerk, scope and idempotency |
| GET /api/v1/village/requests/{id} | requester or authorized clerk; redaction |
| POST /api/v1/village/requests/{id}/transitions | authorized officer, version/maker-checker |
| GET /api/v1/village/documents/{id} | short-lived access and read audit |
| GET /api/v1/village/indicators | scoped or approved aggregates |

## Errors and idempotency

- Request IDs and error codes carry no PII.
- 401, 403 / non-enumerating 404, 409 conflict and 422 validation, per the upstream contract.
- Idempotency key scoped to actor, tenant and operation; the same key with a different payload is a conflict.

## Consistency and events

- Atomic state and outbox write, optimistic version, replay-safe consumers.
- Events: `village.request.submitted.v1`, `verified.v1`, `approved.v1`, `issued.v1`; minimal IDs only.
- Retry, backoff, DLQ, dedup and retention.
- Contract parity and backwards compatibility.
- No live connector before authorization.

## Submission and event flow

```mermaid
sequenceDiagram
 participant C as Citizen or clerk
 participant A as API
 participant D as PostgreSQL
 participant Q as Outbox consumer
 C->>A: POST requests with idempotency key
 A->>D: Check key scoped to actor, tenant, operation
 alt Same key, different payload
  A-->>C: 409 conflict
 else Otherwise
  A->>D: Atomic state + outbox row
  A-->>C: Response with request ID, no PII
 end
 D->>Q: village.request.submitted.v1
 Q->>Q: Dedup, retry, backoff, DLQ
```

The diagram shows that a submission is checked against its scoped idempotency key, written atomically with an outbox row, and then published as a minimal-payload event to replay-safe consumers.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
