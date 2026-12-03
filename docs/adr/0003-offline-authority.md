# ADR-0003 — Offline authority

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; restructured into Status, Context, Decision, Consequences and Trade-off analysis (not yet recorded). No change in substance.`
- Tipe: `penjelasan`

## Status

Proposed.

## Context

Village offices may lose connectivity, so some operations must continue locally without breaking data integrity. The reconciliation flow is drawn in [workflows](../architecture/workflows.md).

## Decision

- Online-first; local LAN operation is explicitly permitted for drafts and operations.
- One authority per domain.
- UUIDs and version checks, a transactional outbox, encrypted queues, replay safety and conflict review.
- No multi-master by default.
- No offline final signature or number when the authority is unavailable.
- Test partition, revoke, duplicate, stale and restore cases.

## Consequences

- Offline work is provisional until the domain authority confirms it.
- Conflicts need explicit review rather than silent merge.
- Partition, revocation, duplicate, stale and restore behaviour must have tests.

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
