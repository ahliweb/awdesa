# Independent conceptual ERD

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; design notes split into sections and summary sentence added to the existing ERD. No change in substance.`
- Tipe: `referensi`

## Entity relationships

```mermaid
erDiagram
 TENANT ||--o{ REGION : contains
 TENANT ||--o{ PERSON : controls
 REGION ||--o{ HOUSEHOLD : locates
 HOUSEHOLD ||--o{ MEMBERSHIP : has
 PERSON ||--o{ MEMBERSHIP : belongs
 TENANT ||--o{ SERVICE_TYPE : defines
 PERSON ||--o{ REQUEST : submits
 SERVICE_TYPE ||--o{ REQUEST : categorizes
 REQUEST ||--o{ APPROVAL : requires
 REQUEST ||--o{ DOCUMENT : produces
 TENANT ||--o{ PROJECT : plans
 PROJECT ||--o{ PROGRESS : tracks
 TENANT ||--o{ AUDIT_EVENT : records
```

The diagram shows a tenant owning regions, people, service types, projects and audit events, with households, memberships, requests, approvals, documents and progress hanging off those entities.

## Tenancy and identifiers

- Tenant-owned rows carry `tenant_id` and scoped keys; composite FKs prevent cross-tenant linkage.
- UUIDs as identifiers; restricted encrypted national identifiers and keyed lookup only if justified.

## Temporal and sensitive data

- Temporal region and membership, provenance, effective dates, verified status and version, legal retention.
- Sensitive attributes separated; approved aggregate views and redaction.

## Documents and events

- Documents: hash, private object, template version, approval and signature status.
- Events: tenant, event ID, schema version, idempotency, correlation and minimal payload.
- No raw PII in events or logs.

## Pending

Physical schema, migrations, constraints, query plans and RLS tests are pending.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
