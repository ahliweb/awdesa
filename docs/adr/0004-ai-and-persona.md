# ADR-0004 — AI and persona

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; restructured into Status, Context, Decision, Consequences and Trade-off analysis (not yet recorded). No change in substance.`
- Tipe: `penjelasan`

## Status

Proposed.

## Context

AWDesa has an Astro admin and public layer, and may later need persona clients and AI assistance. Both touch resident data and the technology stack, so the boundaries are fixed in advance.

## Decision

- Astro for admin and public pages; a separate persona client only after a LynxJS PoC and an ADR.
- Persona clients are API-only with scoped credentials.
- AI retrieval from approved sources, with citations, human oversight and prompt-injection evaluation.
- No external PII by default and no automated official decisions.
- A failed PoC requires a decision, not an unapproved stack.

```mermaid
flowchart TD
    A[Persona client\nproposed] --> B{LynxJS PoC\npassed?}
    B -->|Yes| C[New ADR\nrequired]
    C --> D[API-only client,\nscoped credentials]
    B -->|No| E[Decision required\nno unapproved stack]
    E --> F[Stay on Astro\nor approved alternative]
```

The diagram shows that a persona client proceeds only through a passed LynxJS PoC and a new ADR, and a failed PoC leads to a recorded decision rather than an unapproved stack.

## Consequences

- Persona clients never access the database directly.
- AI features depend on approved sources and human review.
- Sending PII to external AI services needs an explicit decision.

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
