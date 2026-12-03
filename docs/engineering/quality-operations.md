# Engineering and operations

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into Definition of Ready/Done, CI, production gates and operations sections, with a delivery gate diagram from existing rules. No change in substance.`
- Tipe: `referensi`

## Definition of Ready and Done

- DoR: user outcome, approved scope, glossary, dependency, legal/data classification, threat assessment, ADR/contract, testable acceptance.
- DoD: code/docs/tests, actual family conformance, OpenAPI/AsyncAPI parity, immutable migration, CI results, independent review, changelog and status.
- Human decisions are recorded separately.

## Delivery flow

```mermaid
flowchart TD
 R{Definition\nof Ready?} -->|Yes| B[Branch per issue\nand PR]
 B --> C[CI gates:\nfail closed]
 C --> V[Independent review]
 V --> D{Definition\nof Done?}
 D -->|Yes| M[Merge to\nprotected main]
 M --> H[Human approval, UAT,\nlegal: separate evidence]
 H --> P[Production gates]
 P --> G{Signed\nGo/No-Go}
```

The diagram shows an issue passing Definition of Ready, branch and PR, fail-closed CI, independent review and Definition of Done to merge, with human approval and production gates kept as separate steps ending in a signed Go/No-Go.

## CI

- Bun lint, type, unit, integration and browser tests.
- Real PostgreSQL RLS negatives, idempotency and race tests.
- API/event schema parity.
- Accessibility, automated and manual.
- License/SBOM, secret/SAST/SCA/DAST, pinned actions, signed provenance; fail closed.
- Test restore, offline conflict, security and load.
- No fabricated evidence.
- Branch per issue, PR, protected main, semantic release and rollback.

## Production gates

- Lawful basis, controller/processor agreement, DPIA, residency, legal and security approval.
- Operator and citizen UAT, pentest, incident contacts, restore drill, monitoring/alerts and signed Go/No-Go.
- Synthetic staging only; data access authorized.

## Operations

- RPO/RTO targets are tested, with no guarantee.
- Service management catalog, SLA, change and incident; BIA and BCP.
- Encrypted, geographically compliant backups; export and exit.
- GitHub Projects status tied to issue/PR evidence.
- Human approval issues remain open until actual approval.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
