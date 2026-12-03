# Roadmap

## Metadata

- Version: `v1.1.0`
- Last updated: `2026-12-04`
- Changeset: `Vision: added the mission of inviting every Indonesian citizen, especially each village's own people, to build village potential through integrated village software (owner statement 2026-12-04).`
- Tipe: `referensi`

## Vision

AWDesa is an independent open-source platform for village administration, citizen services and village development in Indonesia. It is built for village officers, citizens (including assisted and offline users), village councils and authorized supervising offices. The goal is privacy-preserving, auditable service delivery and open data exchange that a village can run, export from and leave without lock-in. All core functionality is intended to be open; commercial services cover implementation, training, hosting and support. See the [README](../README.md) and the [PRD](product/PRD.md).

**Mission.** One of AWDesa's missions is to invite every Indonesian citizen (WNI), especially the people of each village itself, to help build that village's potential in an integrated way, through integrated village software. This is a direction statement, not a feature or a date commitment; any work that follows from it still goes through the phases, gates and source traceability below.

## Principles

1. **The roadmap is not a date promise.** It states order, goals and exit criteria. There are no committed dates; phases depend on evidence, resources and approval. If a target date is ever added it is indicative, may move, and every move is recorded in the Changelog.
2. **Exit criteria decide "done"**, not an empty issue list. A milestone whose issues are closed but whose criteria are not met stays `berjalan` and produces new issues.
3. **Live status stays in GitHub.** Open-issue counts and milestone progress are read from GitHub; this document records decisions (goals, order, phase status). Per-issue labels, milestones and dependencies are in the [backlog](engineering/backlog.md).
4. **Merge is not UAT or legal authorization.** Human, legal and security approvals are recorded separately and are never replaced by automated tests or a merge.
5. **Phases F0-F5 are roadmap phases.** They are distinct from the stable foundation issue IDs `AWDS-F01` to `AWDS-F14`. Phase F0 contains `AWDS-F01`, `AWDS-F02` and `AWDS-F14`; the other foundation IDs sit in later phases as shown below.

Phase status uses only these five values:

| Status | Meaning |
| --- | --- |
| `rencana` (planned) | Agreed direction, not started; implementation issues are not yet required to exist |
| `berjalan` (running) | The milestone is open and issues in it are being worked |
| `selesai` (done) | Exit criteria are met and verified; the milestone is closed |
| `ditunda` (deferred) | Held with a reason and a condition to resume; kept in the table |
| `dibatalkan` (cancelled) | Will not be done; reason and date recorded; kept in the table |

## Phases

| Phase | Milestone | Goal | Exit criteria | Status | Issues |
| --- | --- | --- | --- | --- | --- |
| F0 | `F0 Discovery and legal` | Establish lawful, independent provenance and the regulatory and planning basis before any build work | `AWDS-F01`: every requirement is linked to a lawful public source or signed user research, no restricted material or repository references, and the dependency and asset admission policy is approved by human review. `AWDS-F02`: the legal officer approves article traceability and data flow, and no real data is used before that sign-off. `AWDS-F14`: all open work is mapped in the project with status taken from evidence and human approvals tracked separately | `berjalan` | [Milestone F0](https://github.com/ahliweb/awdesa/milestone/1): AWDS-F01, F02, F14 |
| F1 | `F1 Foundation` | Initialize the product from the audited template and build the security, design, workflow and CI foundations | `AWDS-F03`: template initialization and family checks pass, MIT notices are preserved, and there is no upstream runtime dependency. `AWDS-F04`: FORCE RLS with a non-bypass role is tested for every tenant table, and cross-tenant, cross-region, expired-role and privilege-escalation attempts are denied. `AWDS-F05`: keyboard, focus, contrast, screen-reader, reflow and validation tests pass and five representative user journeys are evaluated. `AWDS-F06`: step-up and key rotation are tested, no secrets or personal data appear in logs, read and export are audited, and the DPIA and incident plan are reviewed. `AWDS-F07`: contract parity, versioning, idempotency replay and conflicting-payload rejection are tested. `AWDS-F08`: CI fails on unsafe dependencies, secrets, prohibited references and tenant regression, and the source offer resolves the exact deployed version | `rencana` | [Milestone F1](https://github.com/ahliweb/awdesa/milestone/2): AWDS-F03 to F08 |
| F2 | `F2 MVP` | Deliver the minimum registries and services for a village to run administration and citizen service: registry, correspondence, service catalog, approval, public information, complaints and audit | For each MVP module (`AWDS-M01` to `M05`, `M07`, `M09` to `M11`, `M13`, `M37`): its acceptance criteria are verified, role and tenant scope are verified with negative API and database tests, an accessibility review is done, and the contract, data dictionary, SOP, audit and retention and migration evidence are updated. Only synthetic data is used; no real data before the legal gate | `rencana` | [Milestone F2](https://github.com/ahliweb/awdesa/milestone/3): AWDS-M01 to M05, M07, M09 to M11, M13, M37 |
| F3 | `F3 Pilot` | Run the pilot and decide Go or No-Go for production through gate 15 | `AWDS-F12`: baseline measured, pilot run first on synthetic and then on authorized data, signed legal, controller, security and operator UAT and production authorization recorded, penetration test and restore drill evidence recorded, critical controls tested, incident contacts and rollback exercised, and the Go/No-Go decision signed. Targets are those in the [PRD](product/PRD.md) and [quality gates](engineering/quality-operations.md); no approval is fabricated | `rencana` | [Milestone F3](https://github.com/ahliweb/awdesa/milestone/4): AWDS-F12 (gate 15) |
| F4 | `F4 Expansion` | Extend to development planning, GIS and assets, transparency, welfare, health coordination, offline resilience and authorized integration | Each module (`AWDS-M06`, `M08`, `M12`, `M14` to `M26`, `M31` to `M36`, `M38`) meets its own acceptance criteria and the same module evidence set as F2. `AWDS-F09`: partition, reconnect, duplicate, stale and revoked-operator tests pass, there is no double issuance or duplicate financial action, and a restore drill is recorded. `AWDS-F10`: mock contract, revocation and retry tests pass, no live API is claimed without evidence, and processing, storage and backup jurisdiction is approved before production | `rencana` | [Milestone F4](https://github.com/ahliweb/awdesa/milestone/5): AWDS-F09, F10, M06, M08, M12, M14 to M26, M31 to M36, M38 |
| F5 | `F5 Ecosystem` | Add economy, persona apps, data intelligence, AI and community governance | Each module (`AWDS-M27` to `M30`, `M39`, `M40`) meets its own acceptance criteria and module evidence set. `AWDS-F11`: persona app proof of concept evidence and ADR are signed, a failed proof of concept adds no unsupported stack, and a client cannot read the database or bypass authorization. `AWDS-F13`: no core paywall, licence compliance, support terms and data export are in place, and trademark review, contact and governance are approved. No external AI processes resident data by default | `rencana` | [Milestone F5](https://github.com/ahliweb/awdesa/milestone/6): AWDS-F11, F13, M27 to M30, M39, M40 |

```mermaid
flowchart LR
    F0["F0 Discovery and legal<br/>berjalan"] --> F1["F1 Foundation<br/>rencana"]
    F1 --> F2["F2 MVP<br/>rencana"]
    F2 --> F3["F3 Pilot<br/>rencana"]
    F3 --> F4["F4 Expansion<br/>rencana"]
    F1 --> F4
    F4 --> F5["F5 Ecosystem<br/>rencana"]
```

The diagram shows that phases run in sequence F0 to F3, that expansion in F4 starts after the pilot decision and also needs the F1 foundations, and that F5 follows F4.

## Deferred and cancelled

None yet. Any deferred or cancelled phase or item will be listed here with its reason, date and, for deferred items, the condition to resume.

## Gates

- **Gate 9 (cross-spec review and Definition of Ready)** must pass for a slice before any implementation sub-issue is created for it. Until then only research issues and spikes marked as spikes may exist; module and foundation issues stay epics. See the [backlog](engineering/backlog.md).
- **Gate 15 (release readiness, Go/No-Go)** is tracked in `AWDS-F12` ([#12](https://github.com/ahliweb/awdesa/issues/12)) and closes only after the decision is recorded with evidence.
- **Human approvals are not replaced by a merge.** Legal, controller, security, operator and owner approvals stay open until actually given. The detailed quality and production gates are in [quality and operations](engineering/quality-operations.md).

## Changelog

### 2026-12-04 - v1.1.0

- Vision: added the mission statement (owner statement 2026-12-04) of inviting every Indonesian citizen, especially each village's own people, to build village potential through integrated village software. Phases, exit criteria and status unchanged.

### 2026-12-03 - v1.0.0

- Added `docs/roadmap.md` with phases F0 to F5 mapped to the six GitHub milestones, exit criteria derived from the previous `ROADMAP.md`, the quality gates and the issue acceptance criteria, a phase dependency diagram, gates and status meanings.
- Reduced the root `ROADMAP.md` to a pointer to this document.
