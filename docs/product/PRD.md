# Product requirements — v0.1 proposed

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into scope, personas, targets and requirements sections. No change in substance.`
- Tipe: `referensi`

Independent platform for village administration and citizen service with privacy-preserving interoperability. See the [40-module catalog](modules.md).

## MVP

Registry, correspondence, service catalog, approval, public information, complaint and audit.

## Personas

Citizens including assisted/offline users, RT/RW/dusun officer, clerk, secretary/head, BPD reviewer, authorized district/regency supervisor, privacy/security reviewer, platform operator. Authority is bounded; no automatic cross-tenant access.

## Objectives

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

## Requirements

- Configurable services with versioned fields/requirements, approval and SLA.
- Assisted and digital entry use the same workflow.
- UUID internal IDs; never NIK as key or public identifier.
- Authorized documents, audited private storage; approved signature provider only.
- Public content and aggregates are approved.
- Local resilience for permitted operations with conflict review.
- District aggregate default.
- No automatic eligibility, clinical, finance or land decisions.
- No mandatory commercial hosting; open export and exit.

## MVP exclusions

Official accounting replacement, RME, cadastral title, unauthorized identity sync and AI decisions.

Release after quality gates.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
