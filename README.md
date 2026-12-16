# AWDesa — Integrated Village Digital Ecosystem

## Metadata

- Version: `v0.2.5`
- Last updated: `2026-12-05`
- Changeset: `Added the legal review pack (pre-review for the legal officer, AWDS-F02) to the documentation index.`
- Tipe: `referensi`

Open Technology, Empowered Villages. | Teknologi terbuka, desa berdaya.

**Planning baseline: 2026-12-03. No application, deployment or certification is claimed.** Independent open-source village administration, citizen services and development platform stewarded by PT Ahli Web Internasional. All core functionality is intended to be open; commercial services include implementation, training, hosting and support. The product owns its backend and lifecycle.

## Mission

One of AWDesa's missions is to invite every Indonesian citizen (WNI), especially the people of each village itself, to help build that village's potential in an integrated way, through integrated village software. See the [roadmap vision](docs/roadmap.md#vision).

Bahasa Indonesia: [README.id.md](README.id.md).

## Documentation index

| Document | Purpose |
|---|---|
| [PRD](docs/product/PRD.md) | Product requirements, personas, pilot targets and MVP scope |
| [Module catalog](docs/product/modules.md) | 40 proposed modules with priority, scope and acceptance |
| [Architecture overview](docs/architecture/overview.md) | Proposed foundation, ownership and component view |
| [Workflows](docs/architecture/workflows.md) | Service request SOP and offline reconciliation |
| [Template audit](docs/architecture/template-audit.md) | AWCMS-ONE audit at a pinned commit: licences, exclusions, open questions for gate 9 (AWDS-F03) |
| [Data model](docs/architecture/data-model.md) | Conceptual ERD and data design rules |
| [API and events](docs/architecture/api.md) | Illustrative routes, idempotency and event contract draft |
| [ADR-0001](docs/adr/0001-product-foundation.md) | Product foundation, template and licensing direction |
| [ADR-0002](docs/adr/0002-privacy-and-residency.md) | Privacy, residency and default-deny controls |
| [ADR-0003](docs/adr/0003-offline-authority.md) | Offline operation and write authority |
| [ADR-0004](docs/adr/0004-ai-and-persona.md) | AI use and persona client boundaries |
| [ADR-0005](docs/adr/0005-template-initialization.md) | Template initialization: cms sync, CI model, scope, ADR adoption |
| [ADR-0006](docs/adr/0006-trusted-ci-host.md) | Trusted CI host for product legs |
| [Evidence register](docs/research/evidence.md) | Primary sources R01-R16 and traceability method |
| [Regulatory register](docs/compliance/regulatory.md) | Obligations, controls and gate owners |
| [Standards](docs/compliance/standards.md) | Professional control map, not certification |
| [IP policy](docs/compliance/ip-policy.md) | Independent development, provenance and licensing |
| [AI quality adoption profile](docs/compliance/ai-quality-adoption.md) | Evidence-first quality checks and concept-only licence boundaries for external references; adopts nothing |
| [Provenance review worksheet](docs/compliance/provenance-review.md) | Draft instrument for the product owner's provenance and IP review (AWDS-F01) |
| [Legal review worksheet](docs/compliance/legal-review-worksheet.md) | Draft instrument for the legal officer's regulatory review (AWDS-F02) |
| [Legal desk research](docs/compliance/legal-desk-research.md) | Non-binding desk research with sources for the legal officer: candidate bases, PSE, MIT/AGPL, region codes (AWDS-F02) |
| [Legal review pack](docs/compliance/legal-review-pack.md) | Pre-review for the legal officer: evidence map, C1–C5 check and signing template; records no approval (AWDS-F02) |
| [Service model](docs/governance/service-model.md) | Proposed community support, commercial service and exit terms (AWDS-F13) |
| [Threat model](docs/security/privacy-threat-model.md) | Assets, risks, controls and DPIA requirements |
| [Access matrix](docs/security/access-matrix.md) | Default-deny actor access and enforcement |
| [Civic design](docs/design/civic-design.md) | Original design tokens, journeys and accessibility tests |
| [Quality and operations](docs/engineering/quality-operations.md) | Definition of Ready/Done, CI and production gates |
| [Backlog](docs/engineering/backlog.md) | 54 registered issues, dependencies and traceability |
| [CI checks](docs/engineering/ci.md) | docs-lint, secret-scan, sast and dco checks, local run, known gaps |
| [Roadmap](docs/roadmap.md) | Phased roadmap |
| [Status](docs/status.md) | Current repository state |

### Repository files

| Document | Purpose |
|---|---|
| [README.id.md](README.id.md) | Indonesian summary and documentation index |
| [ROADMAP.md](ROADMAP.md) | Indicative roadmap summary |
| [GOVERNANCE.md](GOVERNANCE.md) | Stewardship, decision rights and licensing governance |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [SECURITY.md](SECURITY.md) | Vulnerability reporting policy |
| [SUPPORT.md](SUPPORT.md) | Support channels and commercial services |
| [CHANGELOG.md](CHANGELOG.md) | Product changelog |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community conduct |
| [COPYRIGHT.md](COPYRIGHT.md) | Copyright and licensing notice |
| [TRADEMARK.md](TRADEMARK.md) | Trademark notice |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Third-party notices |
| [LICENSE](LICENSE) | Code license text |

## Licence and notices

Code AGPL-3.0-only; original documentation CC BY-SA 4.0 unless otherwise marked. Upstream MIT notices remain intact; third-party rights and trademarks remain separate. No government endorsement is claimed. Production requires legal, security and operational approval.

## Changelog

### 2026-12-05 - v0.2.5

- Added the legal review pack to the documentation index.

### 2026-12-05 - v0.2.4

- Added ADR-0006 (trusted CI host for product legs) to the documentation index.

### 2026-12-05 - v0.2.3

- Added the legal desk research (non-binding draft for the legal officer, AWDS-F02) to the documentation index.

### 2026-12-05 - v0.2.2

- Added ADR-0005 (template initialization: cms sync, CI model, scope, ADR adoption) to the documentation index.

### 2026-12-04 - v0.2.1

- Added the template audit to the documentation index; the CI checks row now lists docs-lint, secret-scan, sast and dco.

### 2026-12-04 - v0.2.0

- Added a Mission section (owner statement 2026-12-04): inviting every Indonesian citizen, especially each village's own people, to build village potential through integrated village software.

### 2026-12-04 - v0.1.3

- Added the proposed service model to the documentation index.

### 2026-12-04 - v0.1.2

- Added the provenance review worksheet and the legal review worksheet to the documentation index.

### 2026-12-03 - v0.1.1

- Added the CI checks document to the documentation index.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
