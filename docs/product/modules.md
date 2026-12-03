# Module catalog — 40 proposed modules

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; table unchanged. No change in substance.`
- Tipe: `referensi`

All modules are proposed, not implemented. Apply the [PRD](PRD.md), lawful authority, accessibility, minimization, audit and tests.

## Catalog

| ID | Domain | Module | Priority | Scope | Acceptance |
|---|---|---|---|---|---|
| AWDS-M01 | Government | Village profile | P0 | Profile, history, service contacts and versioned public information | Only approved profile public; draft private |
| AWDS-M02 | Government | Organization | P0 | Offices, positions, appointments and term-based authority | Expired appointment cannot approve |
| AWDS-M03 | Government | Population registry | P0 | Residents, households, moves, births/deaths and history | Cross-tenant reads denied; duplicate staged for review |
| AWDS-M04 | Government | Territory | P0 | Versioned region codes, dusun, RW/RT and assignments | Out-of-scope write denied; retired codes retained |
| AWDS-M05 | Government | Administrative registers | P0 | Configurable statutory registers and exports | Report format validated by village officer |
| AWDS-M06 | Government | Legal documents | P1 | Versioned regulations, decrees, approval and archive | Draft private; superseded version traceable |
| AWDS-M07 | Government | Correspondence | P0 | Incoming/outgoing letters, disposition, numbering and archive | Concurrent numbering unique; cancellation audited |
| AWDS-M08 | Government | Village meetings | P1 | Agenda, minutes, resolutions and tasks | Approved minutes locked; correction versioned |
| AWDS-M09 | Citizen services | Citizen portal | P0 | Verified account, assisted channel, tracking and rights | Citizen reads only own authorized requests |
| AWDS-M10 | Citizen services | Service center | P0 | Catalog, requirements, SLA, configurable workflow | Invalid transition denied; incomplete request returned |
| AWDS-M11 | Citizen services | Document automation | P0 | Original versioned templates, PDF generation and validation | Exact template version and approval recorded |
| AWDS-M12 | Citizen services | Electronic signature | P1 | Provider adapter, approval and verification | Offline cannot falsely issue signed document; integrity verified |
| AWDS-M13 | Citizen services | Complaints | P0 | Ticket intake, assignment, escalation, confidentiality | Sensitive complaint only assigned authority |
| AWDS-M14 | Citizen services | Appointments and queue | P1 | Slots, check-in and assisted queue | Concurrent booking cannot overbook |
| AWDS-M15 | Development | Development planning | P1 | RPJM Desa, RKP Desa, approved plans and versioning | Approved changes require authorization |
| AWDS-M16 | Development | Projects | P1 | Milestones, budget reference, progress and evidence | Progress revisions audited; public data approved |
| AWDS-M17 | Development | Participatory planning | P1 | Citizen proposals, deliberation and outcomes | Track proposal; decision reason recorded |
| AWDS-M18 | Development | Indicators | P1 | Versioned definitions and aggregate calculations | Reproducible; small-cell disclosure review |
| AWDS-M19 | Development | Infrastructure | P1 | Facilities, condition, maintenance and location | Source/date recorded |
| AWDS-M20 | Welfare | Social assistance | P1 | Programs, proposals, eligibility evidence, reconciliation | No automated eligibility; maker-checker and duplicate review |
| AWDS-M21 | Welfare | Welfare data | P1 | Purpose-limited vulnerability data and retention | Disabled until lawful basis and DPIA approved |
| AWDS-M22 | Welfare | Community institutions | P1 | Organization directory and verification | Private contacts not public without approval |
| AWDS-M23 | Welfare | Welfare interoperability | P1 | Authorized minimal exchange and reconciliation | Contract/scope/revocation tests |
| AWDS-M24 | Health | Community health | P1 | Authorized aggregate indicators | Small cells suppressed; no clinical replication |
| AWDS-M25 | Health | Posyandu coordination | P1 | Schedules, activities and aggregate reports | No child/health data until authorization |
| AWDS-M26 | Health | Environmental health | P1 | Water, sanitation and education reports | Source and validation state |
| AWDS-M27 | Economy | BUMDes | P2 | Business units, oversight and separate accounting | Village/enterprise authority separated |
| AWDS-M28 | Economy | MSME directory | P2 | Opt-in listings | Private contacts excluded; approval/removal |
| AWDS-M29 | Economy | Marketplace | P2 | Catalog and optional transaction adapter | Provider approval and lawful transaction processing |
| AWDS-M30 | Economy | Livelihood | P2 | Agriculture, fisheries and local indicators | Aggregate/source quality verified |
| AWDS-M31 | Finance and assets | Budget transparency | P1 | Approved APBDes and realization publication | Unapproved figures private; reconciliation/source |
| AWDS-M32 | Finance and assets | Asset management | P1 | Register, QR, condition and maintenance | Transfer maker-checker; QR no sensitive data |
| AWDS-M33 | Finance and assets | Procurement monitoring | P1 | Milestones, evidence and public summaries | No automated award; restricted bids private |
| AWDS-M34 | Territory | Village GIS | P1 | Boundaries, layers, facilities and metadata | Versioned source/CRS/license; no public household coordinates |
| AWDS-M35 | Territory | Land administration | P1 | Administrative records and document references | No claim of title/cadastral authority |
| AWDS-M36 | Territory | Disaster management | P1 | Risk map, alerts and authorized coordination | Drill verifies contacts/offline/privacy |
| AWDS-M37 | Public information | Village website | P0 | Astro public pages, news and approved services | SSG/SSR no private data, accessibility |
| AWDS-M38 | Public information | Communication | P1 | Announcements, events and notification preferences | No bulk disclosure; preferences and audit |
| AWDS-M39 | Data and AI | Data intelligence | P1 | Dashboards, quality rules, aggregate export, lineage | Reproducible metrics; scope/small-cell tests |
| AWDS-M40 | Data and AI | Interoperability and AI | P2 | Authorized API gateway, evidence assistant, human review | No external PII by default; injection/citation tests |

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
