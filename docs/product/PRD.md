# Product requirements — v0.1 proposed
Independent platform for village administration and citizen service with privacy-preserving interoperability. MVP: registry, correspondence, service catalog, approval, public information, complaint and audit. See [40-module catalog](modules.md).
Personas: citizens including assisted/offline users, RT/RW/dusun officer, clerk, secretary/head, BPD reviewer, authorized district/regency supervisor, privacy/security reviewer, platform operator. Bounded authority; no automatic cross-tenant access.
| Objective | Pilot target (validate baseline) |
|---|---|
| Primary tasks | ≥95% completion |
| Service handling | ≥50% reduction in median vs baseline |
| Accessibility | WCAG 2.2 AA |
| Usability | SUS ≥80; sample/subgroup report |
| Reliability | 99.9% monthly SLO with defined measurement |
| Performance | p95 ≤500 ms simple API at agreed load |
| Recovery | RPO ≤60 min, RTO ≤4h critical services |
| Security | zero known critical defects and cross-tenant access in defined negative suite |

Configurable services with versioned fields/requirements, approval and SLA. Assisted and digital entry same workflow. UUID internal IDs; never NIK as key/public identifier. Authorized documents, audited private storage; approved signature provider only. Public content/aggregates approved. Local resilience for permitted operations with conflict review. District aggregate default. No automatic eligibility, clinical, finance or land decisions. No mandatory commercial hosting; open export and exit. MVP excludes official accounting replacement, RME, cadastral title, unauthorized identity sync and AI decisions. Release after quality gates.
