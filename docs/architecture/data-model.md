# Independent conceptual ERD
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
Tenant-owned rows carry tenant_id and scoped keys; composite FKs prevent cross-tenant linkage. UUIDs, restricted encrypted national identifiers and keyed lookup only if justified. Temporal region/membership, provenance, effective dates, verified status/version, legal retention. Sensitive attributes separated, approved aggregate views and redaction. Document hash/private object/template version/approval/signature status. Event tenant/event ID/schema version/idempotency/correlation/minimal payload. No raw PII in events/logs. Physical schema, migrations, constraints, query plans and RLS tests pending.
