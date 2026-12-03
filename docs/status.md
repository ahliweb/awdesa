# Current status — 2026-12-04

## Metadata

- Version: `v0.3.0`
- Last updated: `2026-12-04`
- Changeset: `Recorded owner decisions of 2026-12-04: dependency and asset admission policy approved (#1); conduct handling and appeal process approved, role-email contact pending (#13).`
- Tipe: `referensi`

## Baseline

- Planning baseline published to main; AGPL v3 license present.
- 54 issues registered (14 foundation, 40 product modules); see the [actual issue index](engineering/backlog.md).

## Governance and tracking (verified 2026-12-04)

- Every open issue has a phase milestone (F0–F5) and the standard labels; 48 module and foundation issues are epics, AWDS-F12 is the gate 15 tracker. See [roadmap](roadmap.md) and [backlog](engineering/backlog.md).
- Issue forms (task, bug, research, epic) and the PR template are active; blank issues are disabled.
- Issues are also tracked in the maintainers' GitHub Project (owner-only). Issues remain the source of truth; a project card never replaces gate 9 or gate 15.

## Repository settings (verified 2026-12-04)

- GitHub private vulnerability reporting is enabled; see [SECURITY](../SECURITY.md).
- CI on every pull request and push to `main`: `docs-lint` and `secret-scan`; see [CI checks](engineering/ci.md).
- Ruleset on `main`: pull request required, `docs-lint` and `secret-scan` must pass, no force-push, no deletion. No approving review is required (single maintainer); human approval of legal, UAT and production gates stays separate from merge.

## Not yet present

No application or template initialization, deployment, real data, live integration, product CI (tests, SAST, dependency audit, SBOM, provenance; tracked in [#8](https://github.com/ahliweb/awdesa/issues/8)), UAT or production approval.

## Open items

- Provenance and IP policy sign-off by the product owner ([#1](https://github.com/ahliweb/awdesa/issues/1)); every other workstream depends on it. The dependency and asset admission policy was approved on 2026-12-04; the 43-source provenance review is still open.
- Legal review and regulatory mapping ([#2](https://github.com/ahliweb/awdesa/issues/2)), trademark clearance, source/asset audit, residency decision and pilot agreements.
- Gate 9 (cross-spec review / Definition of Ready) has not been run for any slice, so no implementation sub-issue exists yet.

## Community conduct (verified 2026-12-04)

- The conduct handling and appeal process is approved and published in [CODE_OF_CONDUCT](../CODE_OF_CONDUCT.md).
- The permanent conduct contact is decided as a role email, but no address has been provided yet; interim GitHub channels apply ([#13](https://github.com/ahliweb/awdesa/issues/13)).

## Maintaining this page

Update from actual issues/PR evidence and signed decisions, not assumptions.

## Changelog

### 2026-12-04 - v0.3.0

- Recorded the approved dependency and asset admission policy (#1) and the approved conduct handling and appeal process with the pending role-email contact (#13).

### 2026-12-04 - v0.2.0

- Recorded the governance baseline: labels, milestones, epics, issue forms, roadmap, docs CI and secret scan, `main` ruleset and project tracking; "runtime CI" narrowed to product CI tracked in #8.
- Open items reordered by dependency; GitHub Project configuration is no longer open.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
- Accuracy update: recorded that GitHub private vulnerability reporting is enabled (verified 2026-12-03).
