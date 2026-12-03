# Privacy and threat model

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into sections and a trust-boundary diagram added from the existing risks and controls. No change in substance.`
- Tipe: `referensi`

## Assets and boundaries

- Assets: identity, households, documents, welfare/health aggregates, credentials, approvals, audit and backup.
- Boundaries: browser/LAN, API, DB, storage, jobs, providers.

## Risks and controls

| Risk | Control |
|---|---|
| Cross-tenant disclosure | FORCE RLS, ABAC negatives |
| Forged approval | step-up, maker-checker, version |
| Export/log exfiltration | scope, redaction, read audit |
| Malicious upload | quarantine |
| Replay/conflict | idempotency, authority |
| Supply chain | SBOM, pin, provenance |
| Reidentification | suppression, review |
| Loss | encrypted restore |
| AI prompt injection | untrusted retrieval, least privilege |

Assign risk owners, impact, likelihood, residual risk and test evidence.

## Where the controls sit

```mermaid
flowchart LR
 subgraph Client[Browser or LAN]
  U[User or local node]
 end
 subgraph Core[Backend]
  A[API]
  J[Jobs]
 end
 subgraph Data[Data stores]
  D[(Database)]
  S[Private storage]
  K[Backups]
 end
 subgraph Ext[Providers and supply chain]
  P[Providers, AI retrieval]
  C[Dependencies]
 end
 U -->|forged approval:\nstep-up, maker-checker| A
 U -->|replay, conflict:\nidempotency, authority| A
 U -->|malicious upload:\nquarantine| S
 A -->|cross-tenant:\nFORCE RLS, ABAC| D
 A -->|export, log exfiltration:\nscope, redaction, read audit| U
 J --> D
 D -->|loss:\nencrypted restore| K
 A -->|prompt injection:\nleast privilege| P
 C -->|supply chain:\nSBOM, pin, provenance| A
```

The diagram shows which risk crosses each trust boundary, such as browser to API, API to database and storage, backups, providers and dependencies, together with the control applied there.

## DPIA and subject rights

- DPIA: purpose, basis, data category, recipient/location/retention/access, risks/safeguards and controller sign-off.
- Verified subject-rights workflow, deadlines and statutory exceptions.

## Data handling rules

- No unapproved external AI or real-data training.
- No secrets or identifiers in logs.
- Private objects authorized and access audited; encryption/key rotation and least privilege.
- Incident notification and restore drill required.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
