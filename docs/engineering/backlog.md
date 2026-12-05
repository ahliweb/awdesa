# Backlog and traceability

## Metadata

- Version: `v1.5.1`
- Last updated: `2026-12-05`
- Changeset: `Open-issue count corrected: 51 baseline plus nine sub-issues #95–#103, 60 open in total as of 2026-12-05.`
- Tipe: `referensi`

54 issues are registered: 14 foundation and governance issues and 40 product modules. As of 2026-12-05, #1, #13 and #14 are closed and 51 are open. Nine follow-up sub-issues of #2 (#95–#103) were added on 2026-12-05 and are open, so 60 issues are open in total; no implementation is inferred. GitHub Issues are the work tracker; the [module catalog](../product/modules.md) and the [PRD](../product/PRD.md) define scope, and the [roadmap](../roadmap.md) defines phases and exit criteria. Stable dependency IDs (`AWDS-xxx`) are resolved to actual issue links in the table below. Completion type is code and evidence, human review or approval, or project configuration; a merge does not satisfy legal approval or UAT. Project tracking is described in [GitHub Project tracking](#github-project-tracking); approval work is never closed automatically. Update status only from evidence.

## Label taxonomy applied

The issues follow the internal cross-portfolio issue and roadmap standard.

- **Tasks** carry exactly one `jenis:` label, exactly one `prioritas:` label and exactly one `ukuran:` label (S or M), plus zero or more `area:*` labels.
- **Epics** carry only `epik` and a `prioritas:` label, plus `area:*`. They have no `jenis:` and no `ukuran:`.
- **The gate issue** (`AWDS-F12`, gate 15) carries only `gerbang:15` and a `prioritas:` label, plus `area:*`. It is a tracking issue where the Go/No-Go record is attached, not a unit of work.
- **`area:*`** labels group by domain (for example `area:security`, `area:government`).
- **`status:diblokir`** (blocked) and **`status:perlu-keputusan`** (needs a decision) are temporary: they are set while they apply and removed when they do not.

The label values are Indonesian because they are shared across the owner's repositories; their meanings are listed above.

## Priority remapping

The first version of this backlog used its own P0 to P2 scale. It is remapped to the standard priority labels as follows.

| Old backlog priority | Meaning | Label now |
| --- | --- | --- |
| P0 | MVP and gate | `prioritas:P1` |
| P1 | Expansion | `prioritas:P2` |
| P2 | Ecosystem | `prioritas:P3` |

Nothing is `prioritas:P0`. P0 is reserved for active security incidents, data loss or release blockers, which interrupt other work and may skip phase order. None exist in this planning baseline.

## Why 48 issues are epics

Each module and foundation scope is size L, so it is an epic and not a work unit. The 48 epics are `AWDS-F03` to `F10` and `AWDS-M01` to `M40`. Five issues are tasks (`AWDS-F01`, `F02`, `F11`, `F13`, `F14`, each size M) and one is the gate issue (`AWDS-F12`).

Implementation sub-issues are created under an epic only after gate 9 (cross-spec review and Definition of Ready) passes for that slice. For product module slices (`AWDS-M01` to `M40`) they follow the order 11.1 Frontend, then 11.2 Backend, then 11.3 Integration. Foundation epics (`AWDS-F03` to `F10`) carry a sub-issue plan derived from their own scope and exit criteria (revised 2026-12-04), because that order does not fit work such as CI, template initialization or a sync protocol. Every sub-issue is size S or M with its own Context and Acceptance Criteria. Until a slice passes gate 9, its epic stays without implementation sub-issues; only research issues and spikes marked as spikes may be created earlier.

## Dependency backbone

```mermaid
flowchart LR
    F01["AWDS-F01<br/>provenance"] --> F02["AWDS-F02<br/>regulatory"]
    F01 --> F03["AWDS-F03<br/>template"]
    F01 --> F14["AWDS-F14<br/>planning"]
    F03 --> F04["AWDS-F04<br/>tenant and RLS"]
    F02 --> F04
    F03 --> F05["AWDS-F05<br/>design"]
    F03 --> F07["AWDS-F07<br/>contracts"]
    F03 --> F08["AWDS-F08<br/>CI/CD"]
    F04 --> F06["AWDS-F06<br/>privacy and audit"]
    F02 --> F06
    F04 --> F07
    F04 --> MVP["MVP modules<br/>M01-M05, M07, M09-M11, M13, M37"]
    F06 --> MVP
    F07 --> MVP
    F05 --> MVP
    MVP --> F12["AWDS-F12<br/>pilot, gate 15"]
    F05 --> F12
    F08 --> F12
    F04 --> EXP["Expansion and ecosystem modules<br/>F4 and F5"]
    F06 --> EXP
    F07 --> EXP
```

The diagram summarizes the backbone: `AWDS-F01` leads to the regulatory mapping, the template and the planning setup; the template and regulatory mapping lead to the tenant, design, contract and CI foundations; those foundations feed the MVP modules, which together with the foundations lead to the pilot gate `AWDS-F12`, while expansion and ecosystem modules build on the tenant, privacy and contract foundations. Some modules also depend on single modules (for example `AWDS-M03`) or on `AWDS-F09`, `AWDS-F10`; the table below is the complete list.

## GitHub Project tracking

All open issues are items in the maintainers' GitHub Project (owner-only, configured 2026-12-04 under [#14](https://github.com/ahliweb/awdesa/issues/14)). The project's fields are governed by the maintainers' project registry, and no repository-specific fields are added. Each tracking dimension lives here:

| Dimension | Where it lives |
| --- | --- |
| ID | Stable `AWDS-xxx` prefix in the issue title |
| Phase | Repository milestone (F0–F5), shown by the project's built-in Milestone field |
| Priority | `prioritas:` label |
| Status | Project field "Tahap" (planned, ready, running, waiting, done, cancelled); issues labelled `status:diblokir` or `status:perlu-keputusan` sit in "waiting" |
| Dependency | Dependencies section of the issue body and the table below |
| Risk | Risk and rollback section (tasks) or evidence and guardrails (epics) of the issue body |
| Evidence | Linked pull requests, gate records and audit comments on the issue |

Issue status rules:

- An issue is the source of truth; a project card is a view and never replaces gate 9 or gate 15.
- Pull requests close only work issues, with `Closes #n`. Epics, the gate tracker AWDS-F12 and human-approval issues are closed manually after their exit criteria or recorded decision have evidence.
- Issues not pursued are closed as `not planned` with a reason; duplicates as `duplicate` with a link.

## Issue table

| ID | Issue | Kind | Labels | Milestone | Dependencies |
|---|---|---|---|---|---|
| AWDS-F01 | [#1](https://github.com/ahliweb/awdesa/issues/1) Independent research and provenance policy (closed 2026-12-04) | Task | `prioritas:P1`, `jenis:docs`, `ukuran:M`, `area:governance`, `area:compliance` | [F0 Discovery and legal](https://github.com/ahliweb/awdesa/milestone/1) | None |
| AWDS-F02 | [#2](https://github.com/ahliweb/awdesa/issues/2) Regulatory mapping and lawful data governance | Task | `prioritas:P1`, `jenis:docs`, `ukuran:M`, `area:compliance`, `status:diblokir` | [F0 Discovery and legal](https://github.com/ahliweb/awdesa/milestone/1) | [#1](https://github.com/ahliweb/awdesa/issues/1) |
| AWDS-F03 | [#3](https://github.com/ahliweb/awdesa/issues/3) Initialize from audited AWCMS-ONE template | Epic | `prioritas:P1`, `epik`, `area:platform` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#1](https://github.com/ahliweb/awdesa/issues/1) |
| AWDS-F04 | [#4](https://github.com/ahliweb/awdesa/issues/4) Tenant, territory authorization and RLS | Epic | `prioritas:P1`, `epik`, `area:security`, `area:platform`, `status:diblokir` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#3](https://github.com/ahliweb/awdesa/issues/3), [#2](https://github.com/ahliweb/awdesa/issues/2) |
| AWDS-F05 | [#5](https://github.com/ahliweb/awdesa/issues/5) Civic design system and user research | Epic | `prioritas:P1`, `epik`, `area:design`, `status:diblokir` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#1](https://github.com/ahliweb/awdesa/issues/1), [#3](https://github.com/ahliweb/awdesa/issues/3) |
| AWDS-F06 | [#6](https://github.com/ahliweb/awdesa/issues/6) Privacy, identity, audit and secure document foundation | Epic | `prioritas:P1`, `epik`, `area:security`, `status:diblokir` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#2](https://github.com/ahliweb/awdesa/issues/2), [#4](https://github.com/ahliweb/awdesa/issues/4) |
| AWDS-F07 | [#7](https://github.com/ahliweb/awdesa/issues/7) Contract-first workflow and event foundations | Epic | `prioritas:P1`, `epik`, `area:platform`, `status:diblokir` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#3](https://github.com/ahliweb/awdesa/issues/3), [#4](https://github.com/ahliweb/awdesa/issues/4) |
| AWDS-F08 | [#8](https://github.com/ahliweb/awdesa/issues/8) CI/CD, open source compliance and release gates | Epic | `prioritas:P1`, `epik`, `area:platform`, `area:security`, `status:diblokir` | [F1 Foundation](https://github.com/ahliweb/awdesa/milestone/2) | [#1](https://github.com/ahliweb/awdesa/issues/1), [#3](https://github.com/ahliweb/awdesa/issues/3) |
| AWDS-F09 | [#9](https://github.com/ahliweb/awdesa/issues/9) Hybrid resilience and sync protocol | Epic | `prioritas:P2`, `epik`, `area:platform`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-F10 | [#10](https://github.com/ahliweb/awdesa/issues/10) Public integration admission and data residency | Epic | `prioritas:P2`, `epik`, `area:compliance`, `area:platform`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#2](https://github.com/ahliweb/awdesa/issues/2), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-F11 | [#11](https://github.com/ahliweb/awdesa/issues/11) Persona app PoC and decision | Task | `prioritas:P3`, `jenis:riset`, `ukuran:M`, `area:platform`, `area:design`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#3](https://github.com/ahliweb/awdesa/issues/3), [#5](https://github.com/ahliweb/awdesa/issues/5), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-F12 | [#12](https://github.com/ahliweb/awdesa/issues/12) Pilot, UAT and production readiness | Gate | `prioritas:P1`, `gerbang:15`, `area:governance`, `status:diblokir` | [F3 Pilot](https://github.com/ahliweb/awdesa/milestone/4) | [#2](https://github.com/ahliweb/awdesa/issues/2), [#4](https://github.com/ahliweb/awdesa/issues/4), [#5](https://github.com/ahliweb/awdesa/issues/5), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#8](https://github.com/ahliweb/awdesa/issues/8), [#15](https://github.com/ahliweb/awdesa/issues/15), [#16](https://github.com/ahliweb/awdesa/issues/16), [#17](https://github.com/ahliweb/awdesa/issues/17), [#18](https://github.com/ahliweb/awdesa/issues/18), [#19](https://github.com/ahliweb/awdesa/issues/19), [#21](https://github.com/ahliweb/awdesa/issues/21), [#23](https://github.com/ahliweb/awdesa/issues/23), [#24](https://github.com/ahliweb/awdesa/issues/24), [#25](https://github.com/ahliweb/awdesa/issues/25), [#27](https://github.com/ahliweb/awdesa/issues/27), [#51](https://github.com/ahliweb/awdesa/issues/51) |
| AWDS-F13 | [#13](https://github.com/ahliweb/awdesa/issues/13) Community governance and managed service model | Task | `prioritas:P2`, `jenis:docs`, `ukuran:M`, `area:governance` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#1](https://github.com/ahliweb/awdesa/issues/1); #8 removed by owner decision 2026-12-04. Closed 2026-12-05 by owner decision without qualified trademark clearance |
| AWDS-F14 | [#14](https://github.com/ahliweb/awdesa/issues/14) Project planning and traceability (closed) | Task | `prioritas:P1`, `jenis:chore`, `ukuran:M`, `area:governance` | [F0 Discovery and legal](https://github.com/ahliweb/awdesa/milestone/1) | [#1](https://github.com/ahliweb/awdesa/issues/1) |
| AWDS-M01 | [#15](https://github.com/ahliweb/awdesa/issues/15) Village profile | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M02 | [#16](https://github.com/ahliweb/awdesa/issues/16) Organization | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M03 | [#17](https://github.com/ahliweb/awdesa/issues/17) Population registry | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5) |
| AWDS-M04 | [#18](https://github.com/ahliweb/awdesa/issues/18) Territory | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5) |
| AWDS-M05 | [#19](https://github.com/ahliweb/awdesa/issues/19) Administrative registers | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M06 | [#20](https://github.com/ahliweb/awdesa/issues/20) Legal documents | Epic | `prioritas:P2`, `epik`, `area:government`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M07 | [#21](https://github.com/ahliweb/awdesa/issues/21) Correspondence | Epic | `prioritas:P1`, `epik`, `area:government`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M08 | [#22](https://github.com/ahliweb/awdesa/issues/22) Village meetings | Epic | `prioritas:P2`, `epik`, `area:government`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M09 | [#23](https://github.com/ahliweb/awdesa/issues/23) Citizen portal | Epic | `prioritas:P1`, `epik`, `area:citizen-services`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M10 | [#24](https://github.com/ahliweb/awdesa/issues/24) Service center | Epic | `prioritas:P1`, `epik`, `area:citizen-services`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M11 | [#25](https://github.com/ahliweb/awdesa/issues/25) Document automation | Epic | `prioritas:P1`, `epik`, `area:citizen-services`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5), [#17](https://github.com/ahliweb/awdesa/issues/17), [#24](https://github.com/ahliweb/awdesa/issues/24) |
| AWDS-M12 | [#26](https://github.com/ahliweb/awdesa/issues/26) Electronic signature | Epic | `prioritas:P2`, `epik`, `area:citizen-services`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10), [#17](https://github.com/ahliweb/awdesa/issues/17), [#24](https://github.com/ahliweb/awdesa/issues/24) |
| AWDS-M13 | [#27](https://github.com/ahliweb/awdesa/issues/27) Complaints | Epic | `prioritas:P1`, `epik`, `area:citizen-services`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M14 | [#28](https://github.com/ahliweb/awdesa/issues/28) Appointments and queue | Epic | `prioritas:P2`, `epik`, `area:citizen-services`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#24](https://github.com/ahliweb/awdesa/issues/24) |
| AWDS-M15 | [#29](https://github.com/ahliweb/awdesa/issues/29) Development planning | Epic | `prioritas:P2`, `epik`, `area:development`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M16 | [#30](https://github.com/ahliweb/awdesa/issues/30) Projects | Epic | `prioritas:P2`, `epik`, `area:development`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#29](https://github.com/ahliweb/awdesa/issues/29) |
| AWDS-M17 | [#31](https://github.com/ahliweb/awdesa/issues/31) Participatory planning | Epic | `prioritas:P2`, `epik`, `area:development`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#29](https://github.com/ahliweb/awdesa/issues/29) |
| AWDS-M18 | [#32](https://github.com/ahliweb/awdesa/issues/32) Indicators | Epic | `prioritas:P2`, `epik`, `area:development`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#29](https://github.com/ahliweb/awdesa/issues/29) |
| AWDS-M19 | [#33](https://github.com/ahliweb/awdesa/issues/33) Infrastructure | Epic | `prioritas:P2`, `epik`, `area:development`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M20 | [#34](https://github.com/ahliweb/awdesa/issues/34) Social assistance | Epic | `prioritas:P2`, `epik`, `area:welfare`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M21 | [#35](https://github.com/ahliweb/awdesa/issues/35) Welfare data | Epic | `prioritas:P2`, `epik`, `area:welfare`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M22 | [#36](https://github.com/ahliweb/awdesa/issues/36) Community institutions | Epic | `prioritas:P2`, `epik`, `area:welfare`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M23 | [#37](https://github.com/ahliweb/awdesa/issues/37) Welfare interoperability | Epic | `prioritas:P2`, `epik`, `area:welfare`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10), [#17](https://github.com/ahliweb/awdesa/issues/17) |
| AWDS-M24 | [#38](https://github.com/ahliweb/awdesa/issues/38) Community health | Epic | `prioritas:P2`, `epik`, `area:health`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10) |
| AWDS-M25 | [#39](https://github.com/ahliweb/awdesa/issues/39) Posyandu coordination | Epic | `prioritas:P2`, `epik`, `area:health`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10) |
| AWDS-M26 | [#40](https://github.com/ahliweb/awdesa/issues/40) Environmental health | Epic | `prioritas:P2`, `epik`, `area:health`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M27 | [#41](https://github.com/ahliweb/awdesa/issues/41) BUMDes | Epic | `prioritas:P3`, `epik`, `area:economy`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M28 | [#42](https://github.com/ahliweb/awdesa/issues/42) MSME directory | Epic | `prioritas:P3`, `epik`, `area:economy`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M29 | [#43](https://github.com/ahliweb/awdesa/issues/43) Marketplace | Epic | `prioritas:P3`, `epik`, `area:economy`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10) |
| AWDS-M30 | [#44](https://github.com/ahliweb/awdesa/issues/44) Livelihood | Epic | `prioritas:P3`, `epik`, `area:economy`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M31 | [#45](https://github.com/ahliweb/awdesa/issues/45) Budget transparency | Epic | `prioritas:P2`, `epik`, `area:finance-assets`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M32 | [#46](https://github.com/ahliweb/awdesa/issues/46) Asset management | Epic | `prioritas:P2`, `epik`, `area:finance-assets`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M33 | [#47](https://github.com/ahliweb/awdesa/issues/47) Procurement monitoring | Epic | `prioritas:P2`, `epik`, `area:finance-assets`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M34 | [#48](https://github.com/ahliweb/awdesa/issues/48) Village GIS | Epic | `prioritas:P2`, `epik`, `area:territory`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M35 | [#49](https://github.com/ahliweb/awdesa/issues/49) Land administration | Epic | `prioritas:P2`, `epik`, `area:territory`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M36 | [#50](https://github.com/ahliweb/awdesa/issues/50) Disaster management | Epic | `prioritas:P2`, `epik`, `area:territory`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M37 | [#51](https://github.com/ahliweb/awdesa/issues/51) Village website | Epic | `prioritas:P1`, `epik`, `area:public-information`, `status:diblokir` | [F2 MVP](https://github.com/ahliweb/awdesa/milestone/3) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#5](https://github.com/ahliweb/awdesa/issues/5) |
| AWDS-M38 | [#52](https://github.com/ahliweb/awdesa/issues/52) Communication | Epic | `prioritas:P2`, `epik`, `area:public-information`, `status:diblokir` | [F4 Expansion](https://github.com/ahliweb/awdesa/milestone/5) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M39 | [#53](https://github.com/ahliweb/awdesa/issues/53) Data intelligence | Epic | `prioritas:P2`, `epik`, `area:data-ai`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7) |
| AWDS-M40 | [#54](https://github.com/ahliweb/awdesa/issues/54) Interoperability and AI | Epic | `prioritas:P3`, `epik`, `area:data-ai`, `status:diblokir` | [F5 Ecosystem](https://github.com/ahliweb/awdesa/milestone/6) | [#4](https://github.com/ahliweb/awdesa/issues/4), [#6](https://github.com/ahliweb/awdesa/issues/6), [#7](https://github.com/ahliweb/awdesa/issues/7), [#10](https://github.com/ahliweb/awdesa/issues/10) |

## Sub-issues

Sub-issues are tracked on GitHub under their parent and are not part of the 54 baseline issues above.

| ID | Issue | Parent | Labels | Origin |
|---|---|---|---|---|
| AWDS-F02/01 | [#86](https://github.com/ahliweb/awdesa/issues/86) Update regulatory register with 2024–2026 instruments | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:S`, `area:compliance` | Legal desk research gap 1; owner decision 2026-12-05 |
| AWDS-F02/02 | [#87](https://github.com/ahliweb/awdesa/issues/87) Align ADR-0002 residency with Permenkomdigi 5/2025 | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:M`, `area:compliance` | Legal desk research gap 6; owner decision 2026-12-05 |
| AWDS-F02/03 | [#95](https://github.com/ahliweb/awdesa/issues/95) Obtain and read the official PP 33/2026 text and PDP agency status | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:riset`, `prioritas:P1`, `ukuran:S`, `area:compliance`, `status:diblokir` | Desk research Gaps 2–3; owner instruction 2026-12-05 |
| AWDS-F02/04 | [#96](https://github.com/ahliweb/awdesa/issues/96) Legal reading on Permendagri 20/2018 and 47/2016 after PP 16/2026 | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:S`, `area:compliance` | Desk research Gap 4; owner instruction 2026-12-05 |
| AWDS-F02/05 | [#97](https://github.com/ahliweb/awdesa/issues/97) Confirm village roles: controller, public body, PSE, DPO and Institusi route | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:M`, `area:compliance` | Desk research Gaps 5, 12; owner instruction 2026-12-05 |
| AWDS-F02/06 | [#98](https://github.com/ahliweb/awdesa/issues/98) PDN hosting route, district servers and registered cloud provider list | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:riset`, `prioritas:P1`, `ukuran:M`, `area:compliance` | Desk research Gap 6; ADR-0002 C1; owner instruction 2026-12-05 |
| AWDS-F02/07 | [#99](https://github.com/ahliweb/awdesa/issues/99) Decide the civil-registry access channel for NIK verification | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:S`, `area:compliance` | Desk research Gap 7; owner instruction 2026-12-05 |
| AWDS-F02/08 | [#100](https://github.com/ahliweb/awdesa/issues/100) Relation of AWDesa to the national SID platform | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:riset`, `prioritas:P2`, `ukuran:S`, `area:compliance` | Desk research Gap 8; owner instruction 2026-12-05 |
| AWDS-F02/09 | [#101](https://github.com/ahliweb/awdesa/issues/101) Sector statutes, procurement and retention schedules | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:riset`, `prioritas:P2`, `ukuran:M`, `area:compliance` | Desk research Gap 9; owner instruction 2026-12-05 |
| AWDS-F02/10 | [#102](https://github.com/ahliweb/awdesa/issues/102) Q1 licence follow-up: authorship, Apache-2.0 and AGPL section 13 link | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:docs`, `prioritas:P1`, `ukuran:S`, `area:compliance` | Desk research Gap 10; owner instruction 2026-12-05 |
| AWDS-F02/11 | [#103](https://github.com/ahliweb/awdesa/issues/103) Q5 follow-up: official region-code access and terms | [#2](https://github.com/ahliweb/awdesa/issues/2) | `jenis:riset`, `prioritas:P2`, `ukuran:S`, `area:compliance` | Desk research Gap 11; owner instruction 2026-12-05 |

#86 and #87 are drafts for the legal officer and were closed on 2026-12-05 after their pull requests merged. #95–#103 were opened on 2026-12-05 for the remaining desk research gaps; several need the legal officer. Closing any sub-issue does not close #2 or record a legal approval.

## Verification

Verified on 2026-12-03 with a script over the table data: 54 unique IDs, all referenced dependencies exist, the directed dependency graph is acyclic, and the dependency data is identical to the previous version of this table. Specification path existence was verified when the backlog was first registered and was not re-run for this rewrite. This is planning validation only, not runtime, legal or security approval.

## Changelog

### 2026-12-05 - v1.5.1

- Corrected the open-issue count in the introduction to include sub-issues #95–#103 (60 open in total).

### 2026-12-05 - v1.5.0

- Added sub-issues #95–#103 under #2, one per remaining desk research gap group (gaps 2–12), on the owner's instruction of 2026-12-05. Baseline issues unchanged.

### 2026-12-05 - v1.4.0

- #13 closed by owner decision on 2026-12-05 on the basis of the recorded WIPO and PDKI searches; no qualified trademark clearance. Issue counts updated (#1, #13 and #14 closed; 51 open). #86 and #87 marked closed.

### 2026-12-05 - v1.3.0

- Added the Sub-issues section with #86 and #87, the documentation follow-ups of #2 from the legal desk research (owner decision 2026-12-05). The 54 baseline issues are unchanged.

### 2026-12-04 - v1.2.0

- Synced with the actual issues: #1 and #14 closed; `status:diblokir` removed from #3 (dependency #1 closed) and #13 (owner decision 2026-12-04 to drop the #8 dependency, since the remaining trademark review does not need product CI).
- Foundation epics #3 to #10: the generic frontend → backend → integration sub-issue plan was replaced with plans derived from each epic's scope and exit criteria; the order still applies to product module slices.

### 2026-12-04 - v1.1.0

- Added the GitHub Project tracking section (dimension mapping and issue status rules) after the project was configured.

### 2026-12-03 - v1.0.0

- Rewrote the backlog with a Metadata block, the applied label taxonomy, the priority remapping (old P0 to `prioritas:P1`, P1 to `prioritas:P2`, P2 to `prioritas:P3`), the rationale for 48 epics, a dependency backbone diagram, and a table with kind, labels and milestone per issue.
- Dependency data is unchanged from the previous table.
