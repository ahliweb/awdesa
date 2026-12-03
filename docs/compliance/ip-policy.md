# Independent development and licensing

## Metadata

- Version: `v0.1.1`
- Last updated: `2026-12-04`
- Changeset: `Linked the provenance review worksheet used for the AWDS-F01 review (issue #1). No change to the policy.`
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

## Pre-publication audit

- Audit SPDX/SBOM, transitive dependency licenses, assets, history, source provenance and outbound links before publication.
- Quarantine uncertain components; approve or replace.
- Do not import raw benchmark materials.

## Changelog

### 2026-12-04 - v0.1.1

- Linked the provenance review worksheet. No change to the policy.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
