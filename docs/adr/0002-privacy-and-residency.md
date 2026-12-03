# ADR-0002 — Privacy and residency

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; restructured into Status, Context, Decision, Consequences and Trade-off analysis (not yet recorded). No change in substance.`
- Tipe: `penjelasan`

## Status

Proposed; legal and controller approval required.

## Context

AWDesa will process resident data for village administration and citizen services. Processing, storage and backup location, lawful basis and access control must be decided before any real data is handled (see the [regulatory register](../compliance/regulatory.md) and the [threat model](../security/privacy-threat-model.md)).

## Decision

- Default deny, with purpose and geographic scope on every access.
- FORCE RLS with non-bypass application roles.
- Encrypted data, and audit of reads and exports.
- Indonesian public-sector processing, storage and backup profile, unless a documented lawful exception applies.
- Verify provider contracts, data flows, DPIA and PSE classification.
- No real data until approved.

```mermaid
flowchart TD
    A[Proposed deployment\nand provider] --> B{Indonesian profile\nfor processing, storage, backup?}
    B -->|Yes| C[Verify contracts,\ndata flows, DPIA, PSE]
    B -->|No| D{Documented lawful\nexception?}
    D -->|Yes| C
    D -->|No| E[Not permitted]
    C --> F{Legal and controller\napproval?}
    F -->|Approved| G[Real data allowed]
    F -->|Pending| H[Synthetic data only]
```

The diagram shows that real data is allowed only after the Indonesian profile or a documented lawful exception is verified and legal and controller approval is given, otherwise only synthetic data is used.

## Consequences

- Legal and controller approval is a precondition for real data.
- Provider choice is constrained by the residency profile; cloud providers are not assumed to satisfy it.
- Synthetic fixtures only until approval.

## Trade-off analysis

Not recorded yet. A trade-off analysis is required before gate 9 of the AWSES lifecycle and must cover these 11 criteria:

1. Pros and cons
2. Security
3. Performance
4. Maintainability
5. Scalability
6. Accessibility
7. SEO
8. UI/UX
9. Compatibility
10. Operational complexity
11. Long-term implications

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
