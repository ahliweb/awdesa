# Provenance review worksheet

## Metadata

- Version: `v0.4.1`
- Last updated: `2026-12-04`
- Changeset: `Checklist items 1, 5 and 10 marked met after #76 and #75; item 17 partly met (R04 fixed, SBOM pending #8).`
- Tipe: `referensi`

This worksheet is the review instrument for [issue #1](https://github.com/ahliweb/awdesa/issues/1) (AWDS-F01). It is a draft prepared for the product owner. It is not a review and records no approval.

## How to use

- Specification under review: [IP policy](ip-policy.md). Source lists under review: [evidence register](../research/evidence.md) and [standards](standards.md).
- Source names and links in the table are copied as written in those two documents. No source has been added.
- The Type column follows what the registers state; where they do not state a type, it says "to confirm". Licence or terms of use was prefilled and then re-verified on 2026-12-04; each cell starts with its verification status (see the note under the table).
- Out of scope here: regulatory mapping ([issue #2](https://github.com/ahliweb/awdesa/issues/2), see the [legal review worksheet](legal-review-worksheet.md)), template initialization and any code or real data.
- Never put personal data, secrets, private repository references or restricted material in this document or in the review comment.

## Source review table

| Source | Type | Used for | Licence or terms of use | Restricted material copied? | Reviewer decision |
|---|---|---|---|---|---|
| R01 [UU 3/2024](https://peraturan.bpk.go.id/Details/283617/uu-no-3-tahun-2024) | law | evidence.md R01 (village authority and information); regulatory.md baseline sources | verified: no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed | No (verified 2026-12-04) | Accept (by reference) |
| R02 [Permendesa PDT 13/2025](https://peraturan.bpk.go.id/Details/342744/permendesa-pdt-kemendesa-pdt-no-13-tahun-2025) | law | evidence.md R02 (SID interoperability/data governance); regulatory.md baseline sources | verified (with caveat): no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed; classification of this regulation as peraturan perundang-undangan assumed, to confirm | No (verified 2026-12-04) | Accept |
| R03 [UU PDP](https://jdih.dpr.go.id/setjen/detail-dokumen/tipe/uu/id/1814) | law | evidence.md R03 (lawful basis, minimization, rights); regulatory.md baseline sources | verified: no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed | No (verified 2026-12-04) | Accept; condition: cite the law, never copy host-authored abstracts or layout |
| R04 [PP 71/2019](https://peraturan.bpk.go.id/Details/122030/pp-no-71-tahun-2019) | law | evidence.md R04 (public data location/continuity); regulatory.md baseline sources | verified: no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed | No (verified 2026-12-04) | Accept; recommend replacing the link with `https://peraturan.bpk.go.id/Details/122030/pp-no-71-tahun-2019` because the `www.jdih.kemenkeu.go.id` link fails TLS (item 17 outbound-link audit). Link change is a separate edit |
| R05 [UU Hak Cipta](https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014) | law | evidence.md R05 (provenance and independent work); regulatory.md baseline sources | verified: no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed | No (verified 2026-12-04) | Accept |
| R06 [Permendagri 20/2018](https://peraturan.bpk.go.id/Details/139714/permendagri-no-20-tahun-2018) | law | evidence.md R06 (financial transparency); regulatory.md baseline sources | verified: no copyright in legislation per UU 28/2014 Art. 42(b) (Art. 42 text checked in the official BPK PDF); host-site terms not reviewed; classification of this regulation as peraturan perundang-undangan assumed, to confirm | No (verified 2026-12-04) | Accept |
| R07 [OECD Digital Government Framework 2020](https://www.oecd.org/en/publications/the-oecd-digital-government-policy-framework_f64fed2a-en.html) | other (policy framework publication) | evidence.md R07 (user-driven, data-driven, digital by design) | unverified: OECD terms for content before 1 July 2024, described as similar to CC BY 4.0; exact terms to confirm on the publication copyright page (note 2) | No (verified 2026-12-04) | Accept with condition: reference only; do not reproduce text, figures or tables until the owner reads the publication copyright page in a browser |
| R08 [OECD Digital Government Outlook 2026](https://www.oecd.org/en/publications/digital-government-outlook_0496b2bc-en.html) | other (policy report) | evidence.md R08 (service governance) | verified (indirect): OECD default licence CC BY 4.0 per its open access policy; exact licence to confirm on the publication copyright page (note 2) | No (verified 2026-12-04) | Accept; condition: attribute if anything is ever quoted; exclude logos, covers and third-party figures |
| R09 [World Bank GTMI 2025](https://www.worldbank.org/en/programs/govtech/gtmi-2025-update) | other (index report and data) | evidence.md R09 (systems, services, citizen engagement) | verified (with caveat): World Bank site terms allow non-commercial use only, no derivative works or commercial use without consent; separate dataset terms not confirmed, to confirm | No (verified 2026-12-04) | Accept with condition: reference only, never copy text, charts, maps or data. Non-commercial or no-derivative terms are in the "Not admitted" class of the approved admission policy |
| R10 [GNU AGPL](https://www.gnu.org/licenses/agpl-3.0.html) | other (licence text) | evidence.md R10 (source offer and notices); ip-policy.md licensing and source offer | verified: licence text is copyrighted by FSF; verbatim copying allowed, changing it is not (text of agpl-3.0.txt) | No (verified 2026-12-04) | Accept; condition: keep LICENSE unmodified; owner may replace it with a byte-exact copy of the official text to remove the doubt |
| R11 [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) | public standard | evidence.md R11 (secure SDLC); standards.md control map | verified: NIST site notice: information is public and may be copied unless marked copyrighted; no licence statement specific to SP 800-218 found, to confirm | No (verified 2026-12-04) | Accept; reference only |
| R12 [OWASP ASVS](https://asvs.owasp.org/) | public standard | evidence.md R12 (application verification); standards.md control map | verified: CC BY-SA 4.0 (licence badge on asvs.owasp.org) | No (verified 2026-12-04) | Accept; if text is ever reused, attribute and keep share-alike (compatible with the repo's CC BY-SA 4.0 docs) |
| R13 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | public standard | evidence.md R13 (accessibility); standards.md control map and references | verified: W3C Document License (copyright statement in the document) | No (verified 2026-12-04) | Accept |
| R14 [ISO/IEC 27701](https://www.iso.org/standard/27701) | public standard | evidence.md R14 (privacy management); standards.md control map and references | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition: reference only; do not reproduce clause text; verify with an authorised copy before any conformity claim (already in standards.md:45) |
| R15 [OpenChain](https://openchainproject.org/get-started) | public standard | evidence.md R15 (OSS assurance); standards.md references | verified (corrected): OpenChain site footer: CC-BY-4.0 for specifications, CC-0 for reference material | No (verified 2026-12-04) | Accept; condition: attribute if reused; for the ISO edition apply ISO rule |
| R16 [AWCMS](https://github.com/ahliweb/awcms) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | verified: MIT (repository LICENSE file) | No (verified 2026-12-04) | Accept with condition: pin SHA, preserve notices, audit assets and dependencies before any import (AWDS-F03) |
| R16 [AWCMS-ONE](https://github.com/ahliweb/awcms-one) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | verified: MIT (repository LICENSE file) | No (verified 2026-12-04) | Accept with same condition |
| R16 [AWCMS-Astro](https://github.com/ahliweb/awcms-astro) | other (public MIT code foundation, as stated in evidence.md) | evidence.md R16 (pin and audit before import); ip-policy.md upstream MIT notices | verified (with caveat): MIT (repository LICENSE file) | No (verified 2026-12-04) | Accept with condition: import code only; articles, datasets, images need separate rights |
| https://design-system.service.gov.uk/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | verified: content under Open Government Licence v3.0 except where stated, Crown copyright (site statement); code licence not on the page | No (verified 2026-12-04) | Accept (compare patterns only) |
| https://designsystem.digital.gov/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | verified: no licence stated on the site pages checked; USWDS repository LICENSE.md states GSA modifications under CC0 and third-party fonts and icons under Apache 2.0 and SIL OFL; site content to confirm | No (verified 2026-12-04) | Accept (patterns only); site content terms remain unstated |
| https://egramswaraj.gov.in/ | public design reference | evidence.md public service design references (compare patterns without copying implementation) | terms not found - to confirm (site unreachable from the research host on 2026-12-04) | No (verified 2026-12-04) | Accept with condition: owner opens it in own browser; treat as all-rights-reserved, reference only; if it cannot be opened, drop the link (replace/remove) |
| https://www.ria.ee/en | public design reference | evidence.md public service design references (compare patterns without copying implementation) | terms not found - to confirm (no content licence on the page or in searches) | No (verified 2026-12-04) | Accept with condition: reference only; default all-rights-reserved |
| https://www.worldbank.org/en/programs/govtech | public design reference | evidence.md public service design references (compare patterns without copying implementation) | verified: World Bank site terms allow non-commercial use only, no derivative works or commercial use without consent; separate dataset terms not confirmed, to confirm | No (verified 2026-12-04) | Accept with condition: as row 9 |
| ISO/IEC 15408 | public standard | standards.md control map (security evaluation scope) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition: reference only, no text |
| ISO/IEC 20000-1 | public standard | standards.md control map (service management) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO 22301 | public standard | standards.md control map (continuity) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 27001, 27002 | public standard | standards.md control map (ISMS/controls) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 27005 | public standard | standards.md control map (risk treatment) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 27017, 27018 | public standard | standards.md control map (cloud/PII) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 27034 | public standard | standards.md control map (application security) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 27701:2025 | public standard | standards.md control map (privacy) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 14) |
| ISO/IEC 25010 | public standard | standards.md control map (quality) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO 9241-210 | public standard | standards.md control map (human-centred design) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| WCAG 2.2 AA / ISO/IEC 40500:2025 | public standard | standards.md control map (accessibility) | verified: WCAG part W3C Document License; ISO/IEC 40500:2025 part ISO copyrighted, referenced only, not copied (note 1) | No (verified 2026-12-04) | Accept (reference only for ISO part) |
| ISO/IEC 5230, 18974 | public standard | standards.md control map (open source compliance/security) | verified (corrected): OpenChain specifications CC-BY-4.0 (site footer); ISO/IEC editions under ISO copyright, reference only | No (verified 2026-12-04) | Accept with condition: reference only for the ISO text |
| ISO/IEC 5962 (SPDX) | public standard | standards.md control map (inventory) | verified: ISO copyrighted standard (note 1); SPDX specification repository LICENSE: Community Specification License 1.0, some parts CC-BY-3.0 | No (verified 2026-12-04) | Accept; attribution needed if spec text is reused (CSL 1.2) |
| ISO 19115 | public standard | standards.md control map (GIS) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| ISO/IEC 42001, 23894 | public standard | standards.md control map (AI management/risk) | verified (indirect): ISO copyrighted standard; referenced only, not copied; reproduction needs ISO written permission (note 1) | No (verified 2026-12-04) | Accept with condition (as 24) |
| NIST SSDF 1.1 / OWASP ASVS 5.0.0 | public standard | standards.md control map (secure SDLC) | verified: SSDF: NIST site notice as in R11, specific statement to confirm; ASVS: CC BY-SA 4.0 as in R12 | No (verified 2026-12-04) | Accept |
| https://www.iso.org/standards.html | other (publisher catalogue page) | standards.md references | verified (indirect): ISO copyright applies to ISO publications (note 1); licence of the catalogue page itself to confirm | No (verified 2026-12-04) | Accept with condition: link only |
| https://spdx.dev/ | other (project site for an ISO/IEC standard) | standards.md references | verified (corrected): site footer: Copyright The Linux Foundation, all rights reserved; spdx-spec repository LICENSE: Community Specification License 1.0, some parts CC-BY-3.0 | No (verified 2026-12-04) | Accept; link only |
| https://slsa.dev/ | other (open specification project site) | standards.md references | verified: Linux Foundation copyright under Community Specification License 1.0 (site footer) | No (verified 2026-12-04) | Accept |
| https://scorecard.dev/ | other (open source tool project site) | standards.md references | verified: site footer: copyright OpenSSF Scorecard, a Series of LF Projects; no licence on the site; scorecard repository licence Apache-2.0 (GitHub licence API) | No (verified 2026-12-04) | Accept |

The standards.md references to WCAG 2.2, ISO/IEC 27701 and OpenChain use the same links as R13, R14 and R15 and are covered by those rows. The evidence register states that reference identity and relevance were reviewed for planning and that full legal and technical conformance remains pending; standards.md asks that exact editions and applicable clauses be verified using authorized copies before formal conformity assessment.

Type and licence cells were prefilled from the official publisher pages on 2026-12-04 and then independently re-verified the same day: `verified:` (confirmed on the publisher page), `verified (indirect):` (publisher page blocked; confirmed through search extracts of that page), `verified (with caveat):`, `verified (corrected):` and `unverified:`. The product owner accepted these results under the F01 decision of 2026-12-04; they are not legal advice.

Notes on uncertain cells:

1. ISO pages were not retrievable from the research host; the ISO terms come from an extract of the official ISO copyright page returned by a search engine.
2. The OECD terms page was not retrievable; the OECD wording comes from search extracts of OECD pages. The licence depends on the publication date and its own copyright page.
3. OpenChain: corrected on verification — the site footer states CC-BY-4.0 for specifications and CC-0 for reference material.
4. R02 and R06 are ministerial regulations; only the text of UU 28/2014 Art. 42 was checked, and both are listed by the official BPK database as Peraturan Perundang-undangan (verified 2026-12-04); the owner accepted them under the F01 decision.
5. egramswaraj.gov.in was unreachable and ria.ee and the USWDS site state no content licence on the pages checked; those cells keep "to confirm" or say what was not found.

Sources consulted (publisher URLs only):

- https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014
- https://www.gnu.org/licenses/agpl-3.0.txt
- https://www.nist.gov/oism/copyrights
- https://asvs.owasp.org/
- https://www.w3.org/TR/WCAG22/
- https://www.worldbank.org/en/about/legal/terms-and-conditions
- https://www.oecd.org/en/about/oecd-open-by-default-policy.html
- https://www.iso.org/copyright.html
- https://openchainproject.org/get-started
- https://spdx.dev/
- https://slsa.dev/
- https://scorecard.dev/
- https://design-system.service.gov.uk/
- https://designsystem.digital.gov/about/website-policies-notices/
- https://github.com/ahliweb/awcms, https://github.com/ahliweb/awcms-one, https://github.com/ahliweb/awcms-astro (LICENSE files)
- https://github.com/spdx/spdx-spec, https://github.com/uswds/uswds, https://github.com/ossf/scorecard (LICENSE files)

## Review checklist

Derived from [IP policy](ip-policy.md) and the acceptance criteria of [issue #1](https://github.com/ahliweb/awdesa/issues/1). Decision, Reviewer and Date are filled by the reviewer only.

| # | Requirement | Where it comes from | Decision | Reviewer | Date |
|---|---|---|---|---|---|
| 1 | Each requirement links to a lawful public source or signed user research, and its provenance review is recorded | Issue #1 acceptance criterion 1; evidence register traceability method | Condition met: requirement-to-source trace added in #76 (closes #69) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 2 | The evidence register is complete for the requirements it supports | Issue #1 scope | Accepted for current scope; gaps marked 'user research needed' via #69 | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 3 | The confidentiality and provenance check finds no restricted material and no private repository reference | Issue #1 acceptance criterion 2 | Met (verified 2026-12-04) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 4 | No copying of third-party implementation, restricted assets, database designs or documentation | IP policy, independent development | Met for the 43 listed sources; unlisted third-party designs re-checked at template initialization (#3) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 5 | A sanitized source register and provenance are kept per requirement and contribution | IP policy, independent development | Condition met: per-requirement sources and reverse index in #76 (closes #69) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 6 | Research and implementation are separated: implementers get neutral specs and audited AWCMS code only | IP policy, independent development | Accepted as policy; separation verified once implementation starts (#3) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 7 | Human review happens before merge; uncertain components are quarantined and then approved or replaced | IP policy, independent development and pre-publication audit | Accepted: ruleset requires PR and checks, no approving review (single maintainer, owner decision 2026-12-03); quarantine rule documented | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 8 | Copyright ownership and asset rights are documented; no guarantee of non-infringement without review | IP policy, independent development | Met (documentation); contribution-rights verification per COPYRIGHT.md before first external contribution | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 9 | Dependency and asset admission policy is approved, with the decision date and option recorded on issue #1 | Issue #1 acceptance criterion 3; policy in [IP policy, Dependency and asset admission](ip-policy.md#dependency-and-asset-admission) | Approved as written (policy now in force) | Product owner (standard choice dialog) | 2026-12-04 |
| 10 | DCO contributor rights policy is approved; a CLA or dual licensing needs a separate decision and rights | IP policy, licensing; issue #1 scope | Condition met: `dco` CI check added in #75 (closes #70); not a required check yet | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 11 | AGPL-3.0-only for original product code; MIT notices preserved on upstream code | IP policy, licensing | Met (state); SPDX headers checked once product code exists | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 12 | Original documentation is CC BY-SA 4.0; trademarks are kept separate | IP policy, licensing | Met | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 13 | Upstream AWCMS family code is pinned and audited before import | Evidence register R16 | Met as policy; re-check at template initialization (#3) | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 14 | Corresponding source and licence notices are provided on distribution | IP policy, distribution and source offer | Met as policy; testable at first distribution | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 15 | AGPL section 13 source offer to network users of a modified covered program; the offer matches the deployed version and includes build and install scripts as required, never secrets or real data | IP policy, distribution and source offer | Met as policy; testable at first deployment | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 16 | Independent API clients are assessed case by case | IP policy, distribution and source offer | Met as policy | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 17 | Before publication: SPDX/SBOM, transitive dependency licences, assets, history, source provenance and outbound links are audited | IP policy, pre-publication audit | Condition partly met: R04 link fixed in #72; SBOM and dependency audit still via #8; eGramSwaraj to be opened by the owner | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |
| 18 | No raw benchmark materials are imported | IP policy, pre-publication audit | Met | Product owner (F01 decision, standard choice dialog) | 2026-12-04 |

## Decision record

Only the product owner fills this section; it records the overall F01 decision, made on 2026-12-04. Decisions on individual checklist rows are recorded in the checklist (item 9 decided 2026-12-04). Evidence is a signed, sanitized review comment on [issue #1](https://github.com/ahliweb/awdesa/issues/1); the merge of this worksheet is not an approval.

| Field | Entry |
|---|---|
| Decision | Approved with conditions: sources lawful and used by reference only; conditions tracked in #69 (items 1, 5), #70 (item 10), #8 and #72 (item 17) |
| Option chosen | Approve with conditions (Disarankan) |
| Reviewer | Product owner, via standard choice dialog; verification evidence prepared by the orchestrator |
| Date | 2026-12-04 |
| Evidence link | [Issue #1 decision comment](https://github.com/ahliweb/awdesa/issues/1) |

## Review flow

```mermaid
flowchart LR
 P[Prepare worksheet] --> R[Review each source\nand checklist item]
 R --> D[Decision recorded\non issue 1]
 D --> S[Status update\nin docs/status.md]
```

The diagram shows the review flow from preparing this worksheet to reviewing each source, recording the decision on issue #1 and then updating the repository status.

## Changelog

### 2026-12-04 - v0.4.1

- Follow-up status: items 1 and 5 met (#76, closes #69), item 10 met (#75, closes #70), item 17 partly met (#72; SBOM and dependency audit pending #8).

### 2026-12-04 - v0.4.0

- Recorded the product owner's F01 decision (approve with conditions, standard choice dialog, 2026-12-04) in the decision record.
- Filled "Restricted material copied?" (No, 43/43) and "Reviewer decision" from the independent verification; replaced `prefilled:` with the verification status; corrected OpenChain (2 rows) and spdx.dev licence cells and note 3; R04 link points to the BPK page.
- Checklist decided: conditions tracked in #69 (items 1, 5), #70 (item 10), #8 and #72 (item 17).

### 2026-12-04 - v0.3.0

- Type and licence cells prefilled from official publisher pages for owner verification, marked `prefilled:`. Notes and sources consulted added. No decision recorded and no other column changed.

### 2026-12-04 - v0.2.0

- Checklist item 9 decided by the product owner on 2026-12-04: dependency and asset admission policy approved as written. The overall F01 decision record remains empty.

### 2026-12-04 - v0.1.1

- Checklist item 9 links the proposed Dependency and asset admission policy. Still records no decision.

### 2026-12-04 - v0.1.0

- Initial draft of the provenance review worksheet for AWDS-F01 (issue #1). No review performed and no decision recorded.
