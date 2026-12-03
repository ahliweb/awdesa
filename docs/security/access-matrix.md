# Proposed access matrix — default deny

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into sections and an enforcement-flow diagram added from existing rules. No change in substance.`
- Tipe: `referensi`

## Matrix

| Actor | Read | Write/approval | Exclusions |
|---|---|---|---|
| Public | approved info | none | individual records |
| Citizen | own authorized data | own submissions/correction | other households |
| RT/RW/dusun | assigned minimum | delegated proposal/verification | unrelated region |
| Clerk | assigned cases | verify/return | self-approval where separated |
| Secretary/head | scoped admin | authorized transitions | blanket export |
| BPD | authorized oversight | permitted comments | blanket individual data |
| District/regency | aggregate default | explicit lawful delegation | tenant bypass |
| Platform operator | telemetry | configuration | plaintext resident data by default |
| Auditor/privacy | scoped evidence | findings | business approval |

## Enforcement

Resource, action, tenant, region, assignment and purpose are enforced at both the API and the database.

```mermaid
flowchart TD
 R[Request:\nactor, resource, action] --> A{API check:\nresource, action, tenant,\nregion, assignment, purpose}
 A -->|Deny| X[Denied and audited]
 A -->|Allow| D{Database check:\nFORCE RLS, non-bypass role}
 D -->|Deny| X
 D -->|Allow| OK[Scoped result,\nredacted by default]
 R -.->|Exceptional need| B[Break-glass:\njustification, time limit,\nMFA, alerts]
 B --> I[Independent review]
```

The diagram shows each request passing an API check and then a database check, with denial at either layer and break-glass as a separate, time-limited path that ends in independent review.

## Tests

Test direct SQL, tenant switching, expired roles, export, object URL, job and privilege escalation.

## Break-glass

Justification, time limit, MFA, alerts and independent review.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
