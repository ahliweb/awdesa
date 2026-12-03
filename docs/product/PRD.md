# Product requirements — v0.1 proposed

## Metadata

- Version: `v0.2.0`
- Last updated: `2026-12-04`
- Changeset: `Added source traceability to evidence-register IDs (R01–R16) or user research needed for each section, objective and requirement (#69). No change to wording, targets or priorities.`
- Tipe: `referensi`

Independent platform for village administration and citizen service with privacy-preserving interoperability. See the [40-module catalog](modules.md).

Sources: R02, R03 (see the [evidence register](../research/evidence.md); IDs are mapped only by each source's stated topic, and `user research needed` means no listed source covers the item).

## MVP

Registry, correspondence, service catalog, approval, public information, complaint and audit.

Sources: user research needed.

## Personas

Citizens including assisted/offline users, RT/RW/dusun officer, clerk, secretary/head, BPD reviewer, authorized district/regency supervisor, privacy/security reviewer, platform operator. Authority is bounded; no automatic cross-tenant access.

Sources: user research needed.

## Objectives

| Objective | Pilot target (validate baseline) | Sources |
|---|---|---|
| Primary tasks | ≥95% completion | user research needed |
| Service handling | ≥50% reduction in median vs baseline | R08 |
| Accessibility | WCAG 2.2 AA | R13 |
| Usability | SUS ≥80; sample/subgroup report | R07 |
| Reliability | 99.9% monthly SLO with defined measurement | R04 |
| Performance | p95 ≤500 ms simple API at agreed load | user research needed |
| Recovery | RPO ≤60 min, RTO ≤4h critical services | R04 |
| Security | zero known critical defects and cross-tenant access in defined negative suite | R11, R12 |

## Requirements

- Configurable services with versioned fields/requirements, approval and SLA. Sources: R08, R09.
- Assisted and digital entry use the same workflow. Sources: R07, R09.
- UUID internal IDs; never NIK as key or public identifier. Sources: R03.
- Authorized documents, audited private storage; approved signature provider only. Sources: user research needed.
- Public content and aggregates are approved. Sources: R01, R03.
- Local resilience for permitted operations with conflict review. Sources: R04.
- District aggregate default. Sources: R02, R03.
- No automatic eligibility, clinical, finance or land decisions. Sources: R06 (finance only); user research needed (eligibility, clinical, land).
- No mandatory commercial hosting; open export and exit. Sources: R04.

## MVP exclusions

Official accounting replacement, RME, cadastral title, unauthorized identity sync and AI decisions.

Sources: R03 (unauthorized identity sync), R06 (official accounting replacement); user research needed (RME, cadastral title, AI decisions).

Release after quality gates. Sources: R11, R12.

## Changelog

### 2026-12-04 - v0.2.0

- Added Sources (R-IDs or `user research needed`) to each section, objective and requirement (#69). No change to wording, targets or priorities.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
