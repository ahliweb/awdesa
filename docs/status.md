# Current status — 2026-12-05

## Metadata

- Version: `v0.7.3`
- Last updated: `2026-12-05`
- Changeset: `#2: follow-up sub-issues #95–#103 opened for desk research gaps 2–12 (owner instruction 2026-12-05). #2 stays blocked until a qualified legal officer signs.`
- Tipe: `referensi`

## Baseline

- Planning baseline published to main; AGPL v3 license present.
- 54 baseline issues registered (14 foundation, 40 product modules), plus sub-issues under #2: #86 and #87 (closed) and #95–#103 (open, desk research gaps 2–12); #1, #13 and #14 are closed; see the [actual issue index](engineering/backlog.md).

## Governance and tracking (verified 2026-12-04)

- Every open issue has a phase milestone (F0–F5) and the standard labels; 48 module and foundation issues are epics, AWDS-F12 is the gate 15 tracker. See [roadmap](roadmap.md) and [backlog](engineering/backlog.md).
- Issue forms (task, bug, research, epic) and the PR template are active; blank issues are disabled.
- Issues are also tracked in the maintainers' GitHub Project (owner-only). Issues remain the source of truth; a project card never replaces gate 9 or gate 15.

## Repository settings (verified 2026-12-04)

- GitHub private vulnerability reporting is enabled; see [SECURITY](../SECURITY.md).
- CI on every pull request and push to `main`: `docs-lint` and `secret-scan` (both required); `sast` (OpenGrep with pinned rules and a baseline gate) and the `dco` sign-off check (both not required); see [CI checks](engineering/ci.md).
- Ruleset on `main`: pull request required, `docs-lint` and `secret-scan` must pass, no force-push, no deletion. No approving review is required (single maintainer); human approval of legal, UAT and production gates stays separate from merge.

## Not yet present

No application or template initialization, deployment, real data, live integration, product CI (tests, dependency audit, SBOM, provenance; tracked in [#8](https://github.com/ahliweb/awdesa/issues/8)), UAT or production approval.

## Open items

- F01 provenance review approved with conditions on 2026-12-04 ([#1](https://github.com/ahliweb/awdesa/issues/1), closed). Conditions met: requirement-to-source trace and DCO check; SBOM and dependency audit remain with [#8](https://github.com/ahliweb/awdesa/issues/8).
- Legal review and regulatory mapping ([#2](https://github.com/ahliweb/awdesa/issues/2)): the maintainer draft (worksheet and register) is ready; the next step is the legal officer's review. The worksheet also carries the template audit questions Q1 (licence) and Q5 (region-code dataset) as checklist items 19 and 20, so one review covers them. A non-binding [legal desk research](compliance/legal-desk-research.md) draft from official online sources (2026-12-05) gives candidate lawful bases, PSE classification and Q1/Q5 findings, and is not legal advice or an approval; its v0.2.0 round 2 adds article-level candidate readings for the ADR-0002 questions, while PP 33/2026 and the PDP agency are still unverified from official sources; round 3 (v0.3.0) found PP 33/2026 named in a DPR news item but in no official database, no PDP agency Perpres and no Art 97 cloud provider list. A [legal review pack](compliance/legal-review-pack.md) maps the 20 worksheet items to their evidence (6 ready, 4 ready as candidates, 9 partial, 1 not researched), checks C1–C5 against the official text and gives the approval-comment template; signing stays with a qualified legal officer. The owner endorsed the pack and conditions C1–C5 on 2026-12-05; this is not a legal sign-off, so #2 stays blocked. The remaining desk research gaps are tracked as sub-issues #95–#103. The [regulatory register](compliance/regulatory.md) v0.2.0 now lists the instruments it found (for example PP 16/2026 replacing PP 43/2014, Permenkomdigi 5/2025, and the amended region-code decree) and flags Permendagri 20/2018 and 47/2016 as pending legal reading ([#86](https://github.com/ahliweb/awdesa/issues/86)); [ADR-0002](adr/0002-privacy-and-residency.md) v0.2.0 carries the candidate Permenkomdigi 5/2025 residency requirements, an 11-criteria trade-off of hosting options and a recommended portable profile, still Proposed ([#87](https://github.com/ahliweb/awdesa/issues/87)). On 2026-12-05 the owner chose AhliWeb-operated servers; under the candidate reading this needs registration as a third-party cloud provider for open and restricted data, excludes closed data, and is limited to synthetic data until the legal officer confirms (conditions C1–C5 in ADR-0002 v0.3.0). Also open: source/asset audit, residency decision and pilot agreements. Owner note 2026-12-05: if AhliWeb servers are to hold real data, the steward considers registering AhliWeb with Komdigi as a third-party cloud provider (condition C1).
- Template initialization ([#3](https://github.com/ahliweb/awdesa/issues/3)): the written [template audit](architecture/template-audit.md) at commit `73da2a40` is in place as draft input for gate 9. Four of the six questions (`apps/cms` sync model, CI model, commerce and storefront scope, ADR adoption) were decided by the product owner on 2026-12-05 and are recorded in [ADR-0005](adr/0005-template-initialization.md). Q1 (MIT code inside the AGPL-3.0-only product, qualified reviewer) stays open. Q5 is decided on the product side (official Kepmendagri annex only, owner 2026-12-05); its legal side stays with the legal officer ([#2](https://github.com/ahliweb/awdesa/issues/2)). The trusted CI host is the family CI host ([ADR-0006](adr/0006-trusted-ci-host.md), owner 2026-12-05), registered disabled until AWDesa has `tools/ci` and the host's readiness review passes, so product pull requests still wait ([#8](https://github.com/ahliweb/awdesa/issues/8)); the owner extends the host token to this repository once the enable conditions are met (owner note on #8, 2026-12-05). No code is initialized.
- Trademark ([#13](https://github.com/ahliweb/awdesa/issues/13), closed 2026-12-05 by owner decision): preliminary searches on 2026-12-05 in the WIPO Global Brand Database, which carries the DGIP national collection, found no identical or close mark for "awdesa" in classes 9, 35 or 42 (fuzzy and phonetic; details on #13). A PDKI search on 2026-12-05 (normal and phonetic, all statuses) found no identical mark in any class; phonetic matches in classes 9 and 35 (one each) and none in class 42 (details on #13). The owner closed #13 on the basis of these searches; no qualified clearance was performed, and a qualified review is required before a trademark filing or the first commercial offer ([GOVERNANCE](../GOVERNANCE.md)). Trademark contact: the steward through GitHub issues.
- Gate 9 (cross-spec review / Definition of Ready) has not been run for any slice, so no implementation sub-issue exists yet.

## Community and governance (verified 2026-12-04)

- [GOVERNANCE](../GOVERNANCE.md) approved by the product owner.
- Conduct handling and appeal process approved, case records kept two years after closure ([CODE_OF_CONDUCT](../CODE_OF_CONDUCT.md)). Role mailboxes published on 2026-12-04: awdesa-conduct@ahlikoding.com for conduct reports and awdesa-security@ahlikoding.com as security maintainer contact; GitHub channels remain as fallback. End-to-end delivery to the responders has not yet been tested.
- Support and commercial service model approved ([service model](governance/service-model.md)); SLA, price and format values are still to be set before the first commercial offer.
- Trademark: WIPO and PDKI searches found no identical mark; #13 closed by owner decision on 2026-12-05 without qualified clearance (residual risk accepted by the owner; see [GOVERNANCE](../GOVERNANCE.md)).

## Maintaining this page

Update from actual issues/PR evidence and signed decisions, not assumptions.

## Changelog

### 2026-12-05 - v0.7.3

- #2: sub-issues #95–#103 opened for desk research gaps 2–12. No approval.

### 2026-12-05 - v0.7.2

- #2: owner endorsement of the legal review pack and C1–C5 recorded (ADR-0002 v0.3.2, pack v0.1.1). Not a legal sign-off.

### 2026-12-05 - v0.7.1

- #2: legal review pack and desk research v0.3.0 (round 3); ADR-0002 v0.3.1 annotations. No approval; the legal officer signs.

### 2026-12-05 - v0.7.0

- #13 closed by owner decision on the recorded WIPO and PDKI searches, without qualified trademark clearance; GOVERNANCE gains a name and trademark section. Owner notes: CI host token extended once enable conditions are met (#8); Komdigi third-party cloud registration considered before real data on AhliWeb servers. No legal approval.

### 2026-12-05 - v0.6.9

- Owner decisions 2026-12-05: hosting on AhliWeb servers under conditions C1–C5 (ADR-0002 v0.3.0), family CI host (ADR-0006), Q5 product side. #13: PDKI search recorded. No legal approval or clearance.

### 2026-12-05 - v0.6.8

- #2: legal desk research v0.2.0 (round 2 verification, candidate readings only); no approval.

### 2026-12-05 - v0.6.7

- #2: ADR-0002 v0.2.0 with candidate residency requirements, hosting trade-off analysis and recommendation; no option chosen (#87).

### 2026-12-05 - v0.6.6

- #2: regulatory register v0.2.0 with the desk-research instruments (#86); ADR-0002 residency alignment tracked in #87; backlog lists both sub-issues. No approval.

### 2026-12-05 - v0.6.5

- #2: legal desk research draft linked (non-binding). #13: second preliminary search recorded (WIPO copy of DGIP, classes 9/35/42, no close mark); not a clearance.

### 2026-12-05 - v0.6.4

- #2: legal worksheet items 19 and 20 (template audit Q1 and Q5). #13: preliminary WIPO search recorded (no match; PDKI not searched); not a clearance.

### 2026-12-05 - v0.6.3

- #3: Q2, Q3, Q4 and Q6 decided on 2026-12-05 and recorded in ADR-0005; Q1 and Q5 open; trusted CI host needed for product legs; nothing initialized.

### 2026-12-04 - v0.6.2

- Template audit for #3 written as draft input for gate 9; six open questions recorded; nothing initialized.

### 2026-12-04 - v0.6.1

- #13 unblocked (dependency on #8 removed by owner decision); foundation epics #3 to #10 now have sub-issue plans derived from their own scope.

### 2026-12-04 - v0.6.0

- CI: `sast` job added (not required); opengrep-rules admitted for CI only. #3 unblocked; #2 waits for the legal officer.

### 2026-12-04 - v0.5.0

- Conduct and security role mailboxes published (#13); delivery test still to be done. Trademark clearance pending.

### 2026-12-04 - v0.4.0

- F01 approved with conditions (#1 closed); conditions met except SBOM (#8). DCO check added. Governance, conduct retention and service model approved; conduct email address and trademark clearance pending (#13).

### 2026-12-04 - v0.3.0

- Recorded the approved dependency and asset admission policy (#1) and the approved conduct handling and appeal process with the pending role-email contact (#13).

### 2026-12-04 - v0.2.0

- Recorded the governance baseline: labels, milestones, epics, issue forms, roadmap, docs CI and secret scan, `main` ruleset and project tracking; "runtime CI" narrowed to product CI tracked in #8.
- Open items reordered by dependency; GitHub Project configuration is no longer open.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
- Accuracy update: recorded that GitHub private vulnerability reporting is enabled (verified 2026-12-03).
