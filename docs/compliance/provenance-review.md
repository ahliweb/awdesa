# Provenance review worksheet

## Metadata

- Version: `v0.2.0`
- Last updated: `2026-12-04`
- Changeset: `Recorded the owner decision on checklist item 9 (dependency and asset admission policy approved as written, 2026-12-04). Overall F01 decision still open.`
- Tipe: `referensi`

This worksheet is the review instrument for [issue #1](https://github.com/ahliweb/awdesa/issues/1) (AWDS-F01). It is a draft prepared for the product owner. It is not a review and records no approval.

## How to use

- Specification under review: [IP policy](ip-policy.md). Source lists under review: [evidence register](../research/evidence.md) and [standards](standards.md).
- Source names and links in the table are copied as written in those two documents. No source has been added.
- The Type column follows what the registers state; where they do not state a type, it says "to confirm". Licence or terms of use is left as "to confirm" for every row and must be filled from the source itself by the reviewer, not assumed.
- Out of scope here: regulatory mapping ([issue #2](https://github.com/ahliweb/awdesa/issues/2), see the [legal review worksheet](legal-review-worksheet.md)), template initialization and any code or real data.
- Never put personal data, secrets, private repository references or restricted material in this document or in the review comment.

## Source review table

| Source | Type | Used for | Licence or terms of use | Restricted material copied? | Reviewer decision |
|---|---|---|---|---|---|
| R01 [UU 3/2024](https://peraturan.bpk.go.id/Details/283617/uu-no-3-tahun-2024) | law | evidence.md R01 (village authority and information); regulatory.md baseline sources | to confirm | ☐ |  |
| R02 [Permendesa PDT 13/2025](https://peraturan.bpk.go.id/Details/342744/permendesa-pdt-kemendesa-pdt-no-13-tahun-2025) | law | evidence.md R02 (SID interoperability/data governance); regulatory.md baseline sources | to confirm | ☐ |  |
| R03 [UU PDP](https://jdih.dpr.go.id/setjen/detail-dokumen/tipe/uu/id/1814) | law | evidence.md R03 (lawful basis, minimization, rights); regulatory.md baseline sources | to confirm | ☐ |  |
| R04 [PP 71/2019](https://www.jdih.kemenkeu.go.id/dok/pp-71-tahun-2019/view) | law | evidence.md R04 (public data location/continuity); regulatory.md baseline sources | to confirm | ☐ |  |
| R05 [UU Hak Cipta](https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014) | law | evidence.md R05 (provenance and independent work); regulatory.md baseline sources | to confirm | ☐ |  |
| R06 [Permendagri 20/2018](https://peraturan.bpk.go.id/Details/139714/permendagri-no-20-tahun-2018) | law | evidence.md R06 (financial transparency); regulatory.md baseline sources | to confirm | ☐ |  |
| R07 [OECD Digital Government Framework 2020](https://www.oecd.org/en/publications/the-oecd-digital-government-policy-framework_f64fed2a-en.html) | to confirm | evidence.md R07 (user-driven, data-driven, digital by design) | to confirm | ☐ |  |
| R08 [OECD Digital Government Outlook 2026](https://www.oecd.org/en/publications/digital-government-outlook_0496b2bc-en.html) | to confirm | evidence.md R08 (service governance) | to confirm | ☐ |  |
| R09 [World Bank GTMI 2025](https://www.worldbank.org/en/programs/govtech/gtmi-2025-update) | to confirm | evidence.md R09 (systems, services, citizen engagement) | to confirm | ☐ |  |
| R10 [GNU AGPL](https://www.gnu.org/licenses/agpl-3.0.html) | to confirm | evidence.md R10 (source offer and notices); ip-policy.md licensing and source offer | to confirm | ☐ |  |
| R11 [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) | to confirm | evidence.md R11 (secure SDLC); standards.md control map | to confirm | ☐ |  |
| R12 [OWASP ASVS](https://asvs.owasp.org/) | to confirm | evidence.md R12 (application verification); standards.md control map | to confirm | ☐ |  |
| R13 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | to confirm | evidence.md R13 (accessibility); standards.md control map and references | to confirm | ☐ |  |
| R14 [ISO/IEC 27701](https://www.iso.org/standard/27701) | to confirm | evidence.md R14 (privacy management); standards.md control map and references | to confirm | ☐ |  |
| R15 [OpenChain](https://openchainproject.org/get-started) | to confirm | evidence.md R15 (OSS assurance); standards.md references | to confirm | ☐ |  |
| R16 [AWCMS](https://github.com/ahliweb/awcms) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | to confirm | ☐ |  |
| R16 [AWCMS-ONE](https://github.com/ahliweb/awcms-one) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | to confirm | ☐ |  |
| R16 [AWCMS-Astro](https://github.com/ahliweb/awcms-astro) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | to confirm | ☐ |  |
| https://design-system.service.gov.uk/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | to confirm | ☐ |  |
| https://designsystem.digital.gov/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | to confirm | ☐ |  |
| https://egramswaraj.gov.in/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | to confirm | ☐ |  |
| https://www.ria.ee/en | public design reference | evidence.md public service design references (compare patterns without copying implementation) | to confirm | ☐ |  |
| https://www.worldbank.org/en/programs/govtech | public design reference | evidence.md public service design references (compare patterns without copying implementation) | to confirm | ☐ |  |
| ISO/IEC 15408 | to confirm | standards.md control map (security evaluation scope) | to confirm | ☐ |  |
| ISO/IEC 20000-1 | to confirm | standards.md control map (service management) | to confirm | ☐ |  |
| ISO 22301 | to confirm | standards.md control map (continuity) | to confirm | ☐ |  |
| ISO/IEC 27001, 27002 | to confirm | standards.md control map (ISMS/controls) | to confirm | ☐ |  |
| ISO/IEC 27005 | to confirm | standards.md control map (risk treatment) | to confirm | ☐ |  |
| ISO/IEC 27017, 27018 | to confirm | standards.md control map (cloud/PII) | to confirm | ☐ |  |
| ISO/IEC 27034 | to confirm | standards.md control map (application security) | to confirm | ☐ |  |
| ISO/IEC 27701:2025 | to confirm | standards.md control map (privacy) | to confirm | ☐ |  |
| ISO/IEC 25010 | to confirm | standards.md control map (quality) | to confirm | ☐ |  |
| ISO 9241-210 | to confirm | standards.md control map (human-centred design) | to confirm | ☐ |  |
| WCAG 2.2 AA / ISO/IEC 40500:2025 | to confirm | standards.md control map (accessibility) | to confirm | ☐ |  |
| ISO/IEC 5230, 18974 | to confirm | standards.md control map (open source compliance/security) | to confirm | ☐ |  |
| ISO/IEC 5962 (SPDX) | to confirm | standards.md control map (inventory) | to confirm | ☐ |  |
| ISO 19115 | to confirm | standards.md control map (GIS) | to confirm | ☐ |  |
| ISO/IEC 42001, 23894 | to confirm | standards.md control map (AI management/risk) | to confirm | ☐ |  |
| NIST SSDF 1.1 / OWASP ASVS 5.0.0 | to confirm | standards.md control map (secure SDLC) | to confirm | ☐ |  |
| https://www.iso.org/standards.html | to confirm | standards.md references | to confirm | ☐ |  |
| https://spdx.dev/ | to confirm | standards.md references | to confirm | ☐ |  |
| https://slsa.dev/ | to confirm | standards.md references | to confirm | ☐ |  |
| https://scorecard.dev/ | to confirm | standards.md references | to confirm | ☐ |  |

The standards.md references to WCAG 2.2, ISO/IEC 27701 and OpenChain use the same links as R13, R14 and R15 and are covered by those rows. The evidence register states that reference identity and relevance were reviewed for planning and that full legal and technical conformance remains pending; standards.md asks that exact editions and applicable clauses be verified using authorized copies before formal conformity assessment.

## Review checklist

Derived from [IP policy](ip-policy.md) and the acceptance criteria of [issue #1](https://github.com/ahliweb/awdesa/issues/1). Decision, Reviewer and Date are filled by the reviewer only.

| # | Requirement | Where it comes from | Decision | Reviewer | Date |
|---|---|---|---|---|---|
| 1 | Each requirement links to a lawful public source or signed user research, and its provenance review is recorded | Issue #1 acceptance criterion 1; evidence register traceability method |  |  |  |
| 2 | The evidence register is complete for the requirements it supports | Issue #1 scope |  |  |  |
| 3 | The confidentiality and provenance check finds no restricted material and no private repository reference | Issue #1 acceptance criterion 2 |  |  |  |
| 4 | No copying of third-party implementation, restricted assets, database designs or documentation | IP policy, independent development |  |  |  |
| 5 | A sanitized source register and provenance are kept per requirement and contribution | IP policy, independent development |  |  |  |
| 6 | Research and implementation are separated: implementers get neutral specs and audited AWCMS code only | IP policy, independent development |  |  |  |
| 7 | Human review happens before merge; uncertain components are quarantined and then approved or replaced | IP policy, independent development and pre-publication audit |  |  |  |
| 8 | Copyright ownership and asset rights are documented; no guarantee of non-infringement without review | IP policy, independent development |  |  |  |
| 9 | Dependency and asset admission policy is approved, with the decision date and option recorded on issue #1 | Issue #1 acceptance criterion 3; policy in [IP policy, Dependency and asset admission](ip-policy.md#dependency-and-asset-admission) | Approved as written (policy now in force) | Product owner (standard choice dialog) | 2026-12-04 |
| 10 | DCO contributor rights policy is approved; a CLA or dual licensing needs a separate decision and rights | IP policy, licensing; issue #1 scope |  |  |  |
| 11 | AGPL-3.0-only for original product code; MIT notices preserved on upstream code | IP policy, licensing |  |  |  |
| 12 | Original documentation is CC BY-SA 4.0; trademarks are kept separate | IP policy, licensing |  |  |  |
| 13 | Upstream AWCMS family code is pinned and audited before import | Evidence register R16 |  |  |  |
| 14 | Corresponding source and licence notices are provided on distribution | IP policy, distribution and source offer |  |  |  |
| 15 | AGPL section 13 source offer to network users of a modified covered program; the offer matches the deployed version and includes build and install scripts as required, never secrets or real data | IP policy, distribution and source offer |  |  |  |
| 16 | Independent API clients are assessed case by case | IP policy, distribution and source offer |  |  |  |
| 17 | Before publication: SPDX/SBOM, transitive dependency licences, assets, history, source provenance and outbound links are audited | IP policy, pre-publication audit |  |  |  |
| 18 | No raw benchmark materials are imported | IP policy, pre-publication audit |  |  |  |

## Decision record

Only the product owner fills this section; it records the overall F01 decision, which is still open. Decisions on individual checklist rows are recorded in the checklist (item 9 decided 2026-12-04). Evidence is a signed, sanitized review comment on [issue #1](https://github.com/ahliweb/awdesa/issues/1); the merge of this worksheet is not an approval.

| Field | Entry |
|---|---|
| Decision |  |
| Option chosen |  |
| Reviewer |  |
| Date |  |
| Evidence link |  |

## Review flow

```mermaid
flowchart LR
 P[Prepare worksheet] --> R[Review each source\nand checklist item]
 R --> D[Decision recorded\non issue 1]
 D --> S[Status update\nin docs/status.md]
```

The diagram shows the review flow from preparing this worksheet to reviewing each source, recording the decision on issue #1 and then updating the repository status.

## Changelog

### 2026-12-04 - v0.2.0

- Checklist item 9 decided by the product owner on 2026-12-04: dependency and asset admission policy approved as written. The overall F01 decision record remains empty.

### 2026-12-04 - v0.1.1

- Checklist item 9 links the proposed Dependency and asset admission policy. Still records no decision.

### 2026-12-04 - v0.1.0

- Initial draft of the provenance review worksheet for AWDS-F01 (issue #1). No review performed and no decision recorded.
