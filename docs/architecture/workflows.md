# Workflow/SOP baseline

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; SOP split into bullets, summary sentence added to the existing diagram, and an offline reconciliation diagram added from existing text. No change in substance.`
- Tipe: `referensi`

## Service request workflow

```mermaid
flowchart TD
 A[Citizen or clerk submits] --> B[Validate]
 B -->|Incomplete| C[Return for correction]
 C --> A
 B -->|Valid| D[Assigned verifier]
 D -->|Reject with reason| E[Close or appeal]
 D -->|Verified| F[Authorized approver]
 F -->|Approved| G[Immutable document draft]
 G --> H{Signature required}
 H -->|Yes| I[Approved PSrE]
 H -->|No| J[Issue]
 I -->|Verified| J
 J --> K[Notify and archive]
```

The diagram shows a request moving from submission through validation, verification and approval to an immutable draft, an optional approved-PSrE signature, issuance and archive, with return and reject paths.

## SOP rules

- Reference and SLA recorded; requirements and authority verified.
- No invisible changes to applicant facts.
- Maker-checker, atomic numbering and signature validation.
- Versioned correction and cancellation.
- Audit, retention and appeal.

## Offline operation

- Offline work is a provisional UUID draft only, pending sync.
- No final number or signature without authority.
- Encrypted local queue, bounded credentials, reconciliation and conflict review.

```mermaid
flowchart TD
 A[Local LAN node:\nprovisional UUID draft] --> B[Encrypted\nlocal queue]
 B --> C{Domain authority\nreachable?}
 C -->|No| D[Pending sync\nno final number or signature]
 D --> C
 C -->|Yes| E[Versioned\nreconciliation]
 E --> F{Conflict?}
 F -->|Yes| G[Conflict review]
 F -->|No| H[Authority issues\nnumber and signature]
 G --> H
```

The diagram shows that an offline draft stays pending in an encrypted queue until the domain authority is reachable, then is reconciled by version and sent to conflict review if needed before any final number or signature is issued.

## Tests and open items

- Test partition, replay, time skew, revocation, stale records and restore.
- Full BPMN 2.0 per service and a signed SOP are pending.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
