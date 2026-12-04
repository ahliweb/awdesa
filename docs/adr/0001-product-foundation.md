# ADR-0001 — Product foundation

## Metadata

- Version: `v0.1.1`
- Last updated: `2026-12-05`
- Changeset: `Trade-off analysis section now points to ADR-0005 for the template initialization decisions. No change in the foundation decision.`
- Tipe: `penjelasan`

## Status

Accepted direction, implementation pending.

## Context

AWDesa is planned as an independent open-source product (see [PRD](../product/PRD.md)). Its technical foundation, licensing and independence from upstream projects have to be fixed before any implementation starts.

## Decision

- Use the audited public AWCMS-ONE template, with a product-owned backend and lifecycle.
- AWCMS upstream stays MIT and unchanged; AWDesa code is AGPL-3.0-only; original documentation is CC BY-SA 4.0.
- Design and code are independent.
- Pin the upstream revision, inspect the actual contracts, preserve notices and exclude restricted assets and history.
- No template runtime dependency.

## Consequences

- Copyleft obligations apply to AWDesa code.
- Upstream sync discipline is required.
- Restricted assets and history are excluded from the product.

## Trade-off analysis

The trade-off analysis for template initialization is recorded in [ADR-0005](0005-template-initialization.md). For the rest of this ADR it is not recorded yet. A trade-off analysis is required before gate 9 of the AWSES lifecycle and must cover these 11 criteria:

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

### 2026-12-05 - v0.1.1

- Trade-off analysis section points to ADR-0005 for template initialization; no change in the decision.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
