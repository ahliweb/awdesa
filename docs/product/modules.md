# Module catalog — 40 proposed modules

## Metadata

- Version: `v0.2.0`
- Last updated: `2026-12-04`
- Changeset: `Added a Sources column tracing each module to evidence-register IDs (R01–R16) or marking user research needed (#69). No change to scope, priority or acceptance.`
- Tipe: `referensi`

All modules are proposed, not implemented. Apply the [PRD](PRD.md), lawful authority, accessibility, minimization, audit and tests.

The Sources column lists evidence-register IDs from the [evidence register](../research/evidence.md), mapped only by each source's stated topic. `user research needed` means no listed source covers the requirement; the reverse index is in the evidence register.

## Catalog

| ID | Domain | Module | Priority | Scope | Acceptance | Sources |
|---|---|---|---|---|---|---|
| AWDS-M01 | Government | Village profile | P0 | Profile, history, service contacts and versioned public information | Only approved profile public; draft private | R01 |
| AWDS-M02 | Government | Organization | P0 | Offices, positions, appointments and term-based authority | Expired appointment cannot approve | R01 |
| AWDS-M03 | Government | Population registry | P0 | Residents, households, moves, births/deaths and history | Cross-tenant reads denied; duplicate staged for review | R02, R03 |
| AWDS-M04 | Government | Territory | P0 | Versioned region codes, dusun, RW/RT and assignments | Out-of-scope write denied; retired codes retained | user research needed |
| AWDS-M05 | Government | Administrative registers | P0 | Configurable statutory registers and exports | Report format validated by village officer | R01, R02 |
| AWDS-M06 | Government | Legal documents | P1 | Versioned regulations, decrees, approval and archive | Draft private; superseded version traceable | user research needed |
| AWDS-M07 | Government | Correspondence | P0 | Incoming/outgoing letters, disposition, numbering and archive | Concurrent numbering unique; cancellation audited | user research needed |
| AWDS-M08 | Government | Village meetings | P1 | Agenda, minutes, resolutions and tasks | Approved minutes locked; correction versioned | user research needed |
| AWDS-M09 | Citizen services | Citizen portal | P0 | Verified account, assisted channel, tracking and rights | Citizen reads only own authorized requests | R03, R09 |
| AWDS-M10 | Citizen services | Service center | P0 | Catalog, requirements, SLA, configurable workflow | Invalid transition denied; incomplete request returned | R08, R09 |
| AWDS-M11 | Citizen services | Document automation | P0 | Original versioned templates, PDF generation and validation | Exact template version and approval recorded | user research needed |
| AWDS-M12 | Citizen services | Electronic signature | P1 | Provider adapter, approval and verification | Offline cannot falsely issue signed document; integrity verified | user research needed |
| AWDS-M13 | Citizen services | Complaints | P0 | Ticket intake, assignment, escalation, confidentiality | Sensitive complaint only assigned authority | R09 |
| AWDS-M14 | Citizen services | Appointments and queue | P1 | Slots, check-in and assisted queue | Concurrent booking cannot overbook | user research needed |
| AWDS-M15 | Development | Development planning | P1 | RPJM Desa, RKP Desa, approved plans and versioning | Approved changes require authorization | user research needed |
| AWDS-M16 | Development | Projects | P1 | Milestones, budget reference, progress and evidence | Progress revisions audited; public data approved | user research needed |
| AWDS-M17 | Development | Participatory planning | P1 | Citizen proposals, deliberation and outcomes | Track proposal; decision reason recorded | R09 |
| AWDS-M18 | Development | Indicators | P1 | Versioned definitions and aggregate calculations | Reproducible; small-cell disclosure review | user research needed |
| AWDS-M19 | Development | Infrastructure | P1 | Facilities, condition, maintenance and location | Source/date recorded | user research needed |
| AWDS-M20 | Welfare | Social assistance | P1 | Programs, proposals, eligibility evidence, reconciliation | No automated eligibility; maker-checker and duplicate review | R03 |
| AWDS-M21 | Welfare | Welfare data | P1 | Purpose-limited vulnerability data and retention | Disabled until lawful basis and DPIA approved | R03 |
| AWDS-M22 | Welfare | Community institutions | P1 | Organization directory and verification | Private contacts not public without approval | user research needed |
| AWDS-M23 | Welfare | Welfare interoperability | P1 | Authorized minimal exchange and reconciliation | Contract/scope/revocation tests | R02, R03 |
| AWDS-M24 | Health | Community health | P1 | Authorized aggregate indicators | Small cells suppressed; no clinical replication | R03 |
| AWDS-M25 | Health | Posyandu coordination | P1 | Schedules, activities and aggregate reports | No child/health data until authorization | R03 |
| AWDS-M26 | Health | Environmental health | P1 | Water, sanitation and education reports | Source and validation state | user research needed |
| AWDS-M27 | Economy | BUMDes | P2 | Business units, oversight and separate accounting | Village/enterprise authority separated | user research needed |
| AWDS-M28 | Economy | MSME directory | P2 | Opt-in listings | Private contacts excluded; approval/removal | user research needed |
| AWDS-M29 | Economy | Marketplace | P2 | Catalog and optional transaction adapter | Provider approval and lawful transaction processing | user research needed |
| AWDS-M30 | Economy | Livelihood | P2 | Agriculture, fisheries and local indicators | Aggregate/source quality verified | user research needed |
| AWDS-M31 | Finance and assets | Budget transparency | P1 | Approved APBDes and realization publication | Unapproved figures private; reconciliation/source | R06 |
| AWDS-M32 | Finance and assets | Asset management | P1 | Register, QR, condition and maintenance | Transfer maker-checker; QR no sensitive data | user research needed |
| AWDS-M33 | Finance and assets | Procurement monitoring | P1 | Milestones, evidence and public summaries | No automated award; restricted bids private | user research needed |
| AWDS-M34 | Territory | Village GIS | P1 | Boundaries, layers, facilities and metadata | Versioned source/CRS/license; no public household coordinates | user research needed |
| AWDS-M35 | Territory | Land administration | P1 | Administrative records and document references | No claim of title/cadastral authority | user research needed |
| AWDS-M36 | Territory | Disaster management | P1 | Risk map, alerts and authorized coordination | Drill verifies contacts/offline/privacy | user research needed |
| AWDS-M37 | Public information | Village website | P0 | Astro public pages, news and approved services | SSG/SSR no private data, accessibility | R01, R13 |
| AWDS-M38 | Public information | Communication | P1 | Announcements, events and notification preferences | No bulk disclosure; preferences and audit | R09 |
| AWDS-M39 | Data and AI | Data intelligence | P1 | Dashboards, quality rules, aggregate export, lineage | Reproducible metrics; scope/small-cell tests | R02, R07 |
| AWDS-M40 | Data and AI | Interoperability and AI | P2 | Authorized API gateway, evidence assistant, human review | No external PII by default; injection/citation tests | R02; user research needed (AI evidence assistant) |

## Changelog

### 2026-12-04 - v0.2.0

- Added the Sources column (R-IDs or `user research needed`) to all 40 modules (#69). No change to scope, priority or acceptance.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
