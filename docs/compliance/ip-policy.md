# Independent development and licensing

## Metadata

- Version: `v0.4.0`
- Last updated: `2026-12-04`
- Changeset: `Recorded admission decisions: OpenGrep engine (LGPL-2.1) and opengrep-rules (Commons Clause over LGPL-2.1, CI use only, owner decision 2026-12-04). No change to the criteria or licence classes.`
- Tipe: `referensi`

## Independent development

The [provenance review worksheet](provenance-review.md) is the draft instrument for the product owner's review of this policy and the evidence register.

Accepted direction: independent requirements from legislation, public standards and user research, with original code and design.

- No copying of third-party implementation, restricted assets, database designs or documentation.
- Keep a sanitized source register and provenance per requirement and contribution.
- Separate research and implementation: implementers get neutral specs and audited AWCMS code only.
- Human review before merge.
- Copyright ownership and asset rights documented; no guarantee of non-infringement without review.

```mermaid
flowchart LR
 S[Legislation, public standards,\nuser research] --> R[Research]
 R --> G[Source register\nand provenance]
 R --> N[Neutral specs]
 N --> I[Implementation]
 W[Audited AWCMS code] --> I
 I --> H{Human review\nbefore merge}
 H -->|Pass| M[Merge]
 H -->|Uncertain component| Q[Quarantine:\napprove or replace]
```

The diagram shows research kept separate from implementation, with implementers receiving only neutral specs and audited AWCMS code, and with human review and quarantine before anything is merged.

## Licensing

- AGPL-3.0-only for original product code; MIT notices preserved on upstream code.
- Original documentation CC BY-SA 4.0; trademarks separate.
- DCO initially; CLA or dual licensing requires a separate decision and rights.
- No obligation to contribute upstream beyond license terms.
- Commercial services cannot remove license rights.

## Distribution and source offer

- Corresponding source and license notices on distribution.
- AGPL section 13 source offer to network users of a modified covered program.
- The source offer matches the deployed version; include build and install scripts as required, never secrets or real data.
- Independent API clients are assessed case by case.

## Dependency and asset admission

> **Status: approved.** Approved as written by the product owner on 2026-12-04 (standard choice dialog), recorded on [issue #1](https://github.com/ahliweb/awdesa/issues/1) and in provenance worksheet checklist item 9. Amendments go through a pull request and a new owner decision. The licence classes are a project policy, not legal advice.

A dependency is any package, library, tool, CI action or container image used to build, test or run AWDesa. An asset is any image, icon, font, map layer, dataset, template, text or media file shipped with the product or its documentation. Nothing is admitted without a recorded admission decision in the pull request that introduces it.

### Admission criteria

1. **Need and stack.** It fits the family-approved stack (Bun, Astro, PostgreSQL) and no already-admitted dependency covers the need. A new runtime, framework or language needs an ADR.
2. **Licence.** The SPDX licence identifier is known, recorded, and compatible with AGPL-3.0-only for code, or with the target licence for documentation and assets.
3. **Provenance.** The source is the official registry or publisher; version and checksum are pinned (lockfile with frozen install; CI actions pinned to a full commit SHA; container images pinned by digest).
4. **Security.** No known critical or high vulnerability without a named risk owner and deadline; it is maintained, and its install scripts are reviewed.
5. **Privacy.** It sends no telemetry or resident data to third parties by default; any external service also passes integration admission (AWDS-F10).
6. **Assets.** Rights are documented: author, licence, source URL and retrieval date. No restricted, scraped or competitor material, no real personal data, no photographs of identifiable people without documented consent.

### Licence classes

| Class | Licences | Decision |
| --- | --- | --- |
| Allowed for code | MIT, BSD-2-Clause, BSD-3-Clause, ISC, Apache-2.0, MPL-2.0, LGPL-2.1-or-later, LGPL-3.0, GPL-3.0, AGPL-3.0 | Admit after the criteria above |
| Allowed for assets and docs | CC0-1.0, CC-BY-4.0, CC-BY-SA-4.0, OFL-1.1 (fonts), ODbL-1.0 (data, with attribution and database share-alike) | Admit with recorded attribution |
| Review required | Licences not listed, dual licences, custom terms, "public domain" claims without a licence file | Quarantine until a maintainer decides and records it |
| Not admitted | GPL-2.0-only, proprietary or no licence, SSPL, BUSL, non-commercial (CC-BY-NC) or no-derivatives (CC-BY-ND) terms | Replace |

### Recording and audit

- The pull request states each new dependency or asset with its SPDX identifier, source, pinned version or checksum, and admission criteria result.
- Notices are kept in `THIRD_PARTY_NOTICES.md`; an SPDX or CycloneDX SBOM is produced in CI once product code exists (epic AWDS-F08, issue #8).
- Transitive dependencies are checked by the same licence classes; an unknown or not-admitted transitive licence blocks the change.
- Uncertain components are quarantined: not merged to `main` until approved or replaced.

```mermaid
flowchart TD
 P[PR adds dependency\nor asset] --> L{Licence class}
 L -->|Not admitted| X[Replace]
 L -->|Review required| Q[Quarantine:\nmaintainer decision]
 L -->|Allowed| C{Provenance pinned,\nsecurity, privacy,\nasset rights?}
 Q -->|Approved| C
 Q -->|Rejected| X
 C -->|No| X
 C -->|Yes| R[Record in PR,\nnotices and SBOM]
 R --> M[Merge after\nrequired checks]
```

The diagram shows that every new dependency or asset passes a licence class check and then provenance, security, privacy and rights checks before it is recorded and merged; anything uncertain is quarantined and anything failing is replaced.

### Admission decisions

| Component | Use | Licence | Class | Decision |
| --- | --- | --- | --- | --- |
| gitleaks v8.30.1 | CI secret scan | MIT | Allowed for code | Admitted; binary pinned by SHA-256 |
| OpenGrep v2.1.0 | CI static analysis engine | LGPL-2.1 | Allowed for code | Admitted; binary pinned by SHA-256 |
| opengrep-rules at commit `f1d2b562` | CI static analysis rules (JavaScript and TypeScript only) | "Commons Clause" over LGPL-2.1 | Review required | Admitted for CI use only by owner decision 2026-12-04 (standard choice dialog): fetched during the CI job, never committed, vendored or shipped with AWDesa, and never sold or offered as a service. Any other use needs a new decision |

## Pre-publication audit

- Audit SPDX/SBOM, transitive dependency licenses, assets, history, source provenance and outbound links before publication.
- Quarantine uncertain components; approve or replace.
- Do not import raw benchmark materials.

## Changelog

### 2026-12-04 - v0.4.0

- Added "Admission decisions": gitleaks and OpenGrep admitted (allowed class); opengrep-rules ("Commons Clause" over LGPL-2.1, review-required class) admitted for CI use only by owner decision 2026-12-04.

### 2026-12-04 - v0.3.0

- Dependency and asset admission: status changed from proposed to approved (owner decision 2026-12-04, option "approve as written", recorded on #1). Criteria and licence classes unchanged.

### 2026-12-04 - v0.2.0

- Added the proposed Dependency and asset admission section: admission criteria, proposed licence classes, recording and audit, quarantine flow diagram. Status proposed; decision pending in #1.

### 2026-12-04 - v0.1.1

- Linked the provenance review worksheet. No change to the policy.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
