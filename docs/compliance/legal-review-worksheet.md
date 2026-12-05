# Legal review worksheet

## Metadata

- Version: `v0.2.3`
- Last updated: `2026-12-05`
- Changeset: `Linked the legal review pack (maintainer pre-review with an evidence map per checklist item and a signing template). No change to the purposes, checklist or decision record; legal columns stay empty.`
- Tipe: `referensi`

This worksheet is the review instrument for [issue #2](https://github.com/ahliweb/awdesa/issues/2) (AWDS-F02), which depends on [issue #1](https://github.com/ahliweb/awdesa/issues/1). It is a draft prepared for the legal officer. It is not a legal review, gives no legal interpretation and records no approval.

## Fail-closed statement

No real data is processed before a signed legal approval is recorded on issue #2. Until then, any request to process real data is refused. Merge of this worksheet or of any change to the [regulatory register](regulatory.md) is not legal authorization.

## How to use

- The Purpose, Data categories and Module IDs columns are drawn only from the [PRD](../product/PRD.md), the [module catalog](../product/modules.md) and the [privacy and threat model](../security/privacy-threat-model.md). Data subjects is the maintainer's reading of each module scope and is to be confirmed by the legal officer.
- The columns from Lawful basis to Legal officer notes are intentionally empty. They are filled by the legal officer only. This worksheet does not state which article applies to which purpose.
- Gaps found during review become follow-up issues; they are not resolved inside this document.
- The [legal desk research](legal-desk-research.md) is non-binding maintainer input with sources for the legal officer to verify; it fills none of the legal officer's columns and records no decision.
- The [legal review pack](legal-review-pack.md) maps each checklist item to its evidence and gives a template for the approval comment. It is a pre-review and fills none of the legal officer's columns.
- Never put personal data, secrets or private repository references in this document or in the approval comment.

## Registered sources to check

Copied verbatim from the [regulatory register](regulatory.md). Baseline sources R01–R06 are listed in the [evidence register](../research/evidence.md). No law, article or interpretation has been added here.

Obligations as written in the register:

- UU Desa 6/2014 as amended by UU 6/2023 and UU 3/2024 (Art 86); PP 16/2026 (Art 164); Permendesa PDT 13/2025 SID
- UU PDP Arts 20, 34, 46, 53 as applicable; Art 53(1)(b) as read by decision 151/PUU-XXII/2024
- PP 71/2019 Art 20; Permenkomdigi 5/2025 (Arts 4, 64, 87–90, 94–97)
- UU 24/2013 Adminduk (Arts 79, 84, 86); Permendagri 102/2019 as amended by 17/2023
- PP 17/2025 child protection in electronic systems
- UU Hak Cipta Arts 40–41
- Kepmendagri 300.2.2-2138/2025 as amended by 300.2.2-2430/2025 (region codes)
- Permendagri 20/2018
- Permendagri 47/2016 village administration

Additional candidates as written in the register:

> UU 14/2008 KIP; UU 25/2009 services; UU 43/2009 archives; UU ITE as amended (latest UU 1/2024); Perpres 95/2018 SPBE; Perpres 39/2019 Satu Data; PP 11/2021 BUMDes; Permenkominfo 5/2020 as amended by 10/2021 (private-scope PSE, for marketplace and transaction adapters). Verify operative texts and applicability.

The register also states that controls are proposed, pending article-by-article legal sign-off, amendments, local Perdes/Perkada and controller authorization. Its section "Pending legal reading" lists the rules issued under the revoked PP 43/2014, the unverified PP 33/2026 and the PDP agency.

## Processing purposes and data categories

Module IDs refer to the [module catalog](../product/modules.md). Data subjects are a draft reading, to be confirmed.

| Purpose | Data categories | Data subjects | Module IDs | Lawful basis (legal officer) | Article/authority reference (legal officer) | Controller/processor | Residency & retention | Rights exceptions | DPIA needed? | Legal officer notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Population registry and statutory registers | Residents, households, moves, births/deaths and history; configurable statutory registers and exports | Residents; household members | AWDS-M03, AWDS-M05 |  |  |  |  |  |  |  |
| Organization, appointments and territorial assignments | Offices, positions, appointments and term-based authority; region codes, dusun, RW/RT and assignments | Officials and officers | AWDS-M02, AWDS-M04 |  |  |  |  |  |  |  |
| Citizen portal account and assisted channel | Verified account, assisted channel, request tracking and rights | Citizens, including assisted and offline users | AWDS-M09 |  |  |  |  |  |  |  |
| Service requests and approval | Catalog, requirements, SLA, workflow; versioned templates and generated PDF documents; authorized documents in audited private storage | Citizens; officers who approve | AWDS-M10, AWDS-M11 |  |  |  |  |  |  |  |
| Electronic signature | Provider adapter, approval and verification of signed documents | Citizens; signing officers | AWDS-M12 |  |  |  |  |  |  |  |
| Correspondence | Incoming and outgoing letters, disposition, numbering and archive | Senders, recipients and officers (to confirm) | AWDS-M07 |  |  |  |  |  |  |  |
| Complaints | Ticket intake, assignment, escalation and confidential complaints | Complainants; assigned authority | AWDS-M13 |  |  |  |  |  |  |  |
| Appointments and queue | Slots, check-in and assisted queue | Citizens; officers | AWDS-M14 |  |  |  |  |  |  |  |
| Participatory planning | Citizen proposals, deliberation and outcomes | Citizens | AWDS-M17 |  |  |  |  |  |  |  |
| Social assistance | Programs, proposals, eligibility evidence and reconciliation | Applicants and beneficiaries (to confirm) | AWDS-M20 |  |  |  |  |  |  |  |
| Welfare data | Purpose-limited vulnerability data and retention; module disabled until lawful basis and DPIA are approved | Residents (to confirm) | AWDS-M21 |  |  |  |  |  |  |  |
| Welfare interoperability | Authorized minimal exchange and reconciliation | Residents (to confirm) | AWDS-M23 |  |  |  |  |  |  |  |
| Community health aggregates and coordination | Authorized aggregate indicators with small cells suppressed; Posyandu schedules, activities and aggregate reports; environmental health reports; no child or health data until authorization | Residents, in aggregate (to confirm) | AWDS-M24, AWDS-M25, AWDS-M26 |  |  |  |  |  |  |  |
| Community institutions, MSME and local economy | Organization directory and verification; opt-in MSME listings; BUMDes units; marketplace catalog and optional transaction adapter; livelihood indicators; private contacts excluded unless approved | Institution contacts; business owners; marketplace users (to confirm) | AWDS-M22, AWDS-M27, AWDS-M28, AWDS-M29, AWDS-M30 |  |  |  |  |  |  |  |
| Village GIS | Boundaries, layers, facilities and metadata; no public household coordinates | Residents, if location data is linked (to confirm) | AWDS-M34 |  |  |  |  |  |  |  |
| Land administration | Administrative records and document references; no claim of title or cadastral authority | Residents and landholders (to confirm) | AWDS-M35 |  |  |  |  |  |  |  |
| Disaster management | Risk map, alerts and authorized coordination contacts | Residents; response contacts (to confirm) | AWDS-M36 |  |  |  |  |  |  |  |
| Communication and notification preferences | Announcements, events and notification preferences; no bulk disclosure | Subscribers and residents | AWDS-M38 |  |  |  |  |  |  |  |
| Public information and village website | Approved village profile and public information; approved services and news; no private data | Public visitors | AWDS-M01, AWDS-M37 |  |  |  |  |  |  |  |
| Governance records | Versioned regulations and decrees, meeting agenda and minutes, development plans | Officials; participants (to confirm) | AWDS-M06, AWDS-M08, AWDS-M15 |  |  |  |  |  |  |  |
| Projects, budget, assets and procurement | Milestones, budget reference and evidence; approved APBDes publication; asset register; procurement milestones and public summaries; restricted bids private | Officials; suppliers (to confirm) | AWDS-M16, AWDS-M31, AWDS-M32, AWDS-M33 |  |  |  |  |  |  |  |
| Infrastructure and environmental records | Facilities, condition, maintenance and location | To confirm | AWDS-M19 |  |  |  |  |  |  |  |
| Indicators and data intelligence | Versioned indicator definitions, aggregate calculations, dashboards, quality rules and aggregate export; small-cell and reidentification review | Residents, in aggregate (to confirm) | AWDS-M18, AWDS-M39 |  |  |  |  |  |  |  |
| Interoperability, external providers and AI | Authorized API gateway, evidence assistant with human review; no external personal data by default | To confirm | AWDS-M40 |  |  |  |  |  |  |  |
| Audit and security logging | Audit records and read audit; no secrets or identifiers in logs | Platform users and officers (to confirm) | None in catalog (PRD MVP: audit; threat model) |  |  |  |  |  |  |  |
| Backup and restore | Encrypted backups of platform data; restore drill | Data subjects of the backed-up data | None in catalog (threat model: backup) |  |  |  |  |  |  |  |

Each of the 40 catalog modules appears in at least one row. The grouping into purposes is the maintainer's draft; the legal officer may split, merge or add rows. The two rows without a module ID come from the PRD MVP and the threat model assets.

## Review checklist

Derived from the acceptance criteria and scope of [issue #2](https://github.com/ahliweb/awdesa/issues/2) and from the [regulatory register](regulatory.md). Decision, Reviewer and Date are filled by the legal officer only.

| # | Requirement | Where it comes from | Decision | Reviewer | Date |
|---|---|---|---|---|---|
| 1 | Each processing purpose has an identified lawful basis, rights exceptions and integration authority | Issue #2 acceptance criterion 1 |  |  |  |
| 2 | Controller and processor roles, residency and retention are traceable to articles | Issue #2 acceptance criterion 2 |  |  |  |
| 3 | When no legal sign-off is recorded and anyone proposes real data, the request is refused (fail closed) | Issue #2 acceptance criterion 3 |  |  |  |
| 4 | Articles and local authority are mapped, including local Perdes/Perkada and amendments | Issue #2 scope; regulatory register intro |  |  |  |
| 5 | PSE classification is mapped | Issue #2 scope; regulatory register |  |  |  |
| 6 | DPIA scope is defined | Issue #2 scope; privacy and threat model |  |  |  |
| 7 | Residency and retention requirements are defined | Issue #2 scope; regulatory register |  |  |  |
| 8 | Procurement requirements are defined | Issue #2 scope; regulatory register cross-cutting rules |  |  |  |
| 9 | Data-subject rights exceptions are defined | Issue #2 scope; regulatory register cross-cutting rules |  |  |  |
| 10 | Each obligation in the regulatory register has its control and gate owner confirmed | Regulatory register, obligations, controls and gates |  |  |  |
| 11 | Additional candidates are verified for operative text and applicability | Regulatory register, additional candidates |  |  |  |
| 12 | Consent is not assumed as the default statutory basis | Regulatory register, cross-cutting rules |  |  |  |
| 13 | Controller and processor roles are contractual; no automatic higher-level individual access | Regulatory register, cross-cutting rules |  |  |  |
| 14 | No health, welfare, child or identity data before a lawful purpose and controls | Regulatory register, cross-cutting rules |  |  |  |
| 15 | Reidentification and KIP are reviewed before publication | Regulatory register, cross-cutting rules |  |  |  |
| 16 | Authoritative systems remain authoritative; integrations require agreements and an approved API | Regulatory register, cross-cutting rules |  |  |  |
| 17 | Statutory retention and rights exceptions, procurement, registration, transfers and subcontractors are reviewed before production | Regulatory register, cross-cutting rules |  |  |  |
| 18 | Gaps found are recorded as follow-up issues | Issue #2 steps |  |  |  |
| 19 | Licence: MIT-licensed template code (AWCMS-ONE, AWCMS) combined into the AGPL-3.0-only product, with MIT notices preserved, satisfies the licence policy (template audit Q1) | [Template audit](../architecture/template-audit.md) section 7 Q1; [ADR-0005](../adr/0005-template-initialization.md) open items; issue #3 |  |  |  |
| 20 | Reference data: the MIT community copy of Indonesian region codes (not an official Kemendagri publication) is acceptable as a reference source, or an official source is required (template audit Q5) | [Template audit](../architecture/template-audit.md) section 7 Q5; issue #3 |  |  |  |

## Decision record

Only the legal officer fills this section. This document records no approval as of its version. Evidence is a signed, sanitized approval comment on [issue #2](https://github.com/ahliweb/awdesa/issues/2); the merge of this worksheet is not an approval.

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
 D[Draft map\nof purposes and data] --> L[Legal review\nand annotation]
 L --> G[Gaps opened\nas issues]
 L --> A[Signed approval\nrecorded on issue 2]
 G --> L
 A -.->|until signed| X[No real data]
```

The diagram shows the draft map going to legal review, gaps being opened as issues and returned to review, and a signed approval being recorded on issue #2, with no real data allowed until that approval exists.

## Changelog

### 2026-12-05 - v0.2.3

- Linked the legal review pack in "How to use". No change to the purposes, checklist or decision record.

### 2026-12-05 - v0.2.2

- Refreshed the verbatim copy of the regulatory register obligations and additional candidates to register v0.2.0 (#86). No change to the purposes, checklist or decision record; legal columns stay empty.

### 2026-12-05 - v0.2.1

- Added a sentence to "How to use" pointing to the legal desk research as non-binding input for the legal officer. No change to the purposes, checklist or decision record.

### 2026-12-05 - v0.2.0

- Added two review items from the template audit for #3: MIT code inside the AGPL-3.0-only product (Q1) and the region-code reference dataset (Q5). Records no decision.

### 2026-12-04 - v0.1.0

- Initial draft of the legal review worksheet for AWDS-F02 (issue #2). No legal review performed and no decision recorded.
