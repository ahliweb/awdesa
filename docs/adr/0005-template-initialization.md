# ADR-0005 — Template initialization

## Metadata

- Version: `v0.1.1`
- Last updated: `2026-12-05`
- Changeset: `Open items updated: Q5 product side decided by the owner on 2026-12-05 (official annex only), and the trusted CI host decided in ADR-0006. Q1 and the legal side of Q5 stay open.`
- Tipe: `penjelasan`

## Status

Accepted by the product owner on 2026-12-05 (standard choice dialog); implementation pending.

## Context

[ADR-0001](0001-product-foundation.md) fixes the direction: AWDesa starts from the audited public AWCMS-ONE template, owns its backend and lifecycle, and has no runtime dependency on the template. The [template audit](../architecture/template-audit.md) (pinned commit `73da2a40`) left six questions for gate 9 of issue [#3](https://github.com/ahliweb/awdesa/issues/3). This ADR records the four that the product owner decided on 2026-12-05 (Q2, Q3, Q4 and Q6). Q1 and Q5 are still open (see Open items). Nothing is initialized yet.

## Decision

### D1 — `apps/cms` source and sync (audit Q2)

- `apps/cms` is added with `git subtree add --prefix=apps/cms --squash` from the public `ahliweb/awcms` repository (MIT) at a pinned tag. The latest tag at decision time is `v10.12.0`.
- The upstream tag and commit SHA are recorded in the squash commit message for provenance.
- Every later update uses `git subtree pull --prefix=apps/cms --squash` at a pinned tag; a pull without `--squash` is not allowed.
- Upstream blame and history are read in the `awcms` repository, not in AWDesa.
- Reason: full upstream history is about 98 MB, and a small clone helps contributors with limited connectivity.

### D2 — CI model (audit Q3)

- Product CI follows the template's local-CI model (template ADR-0021): legs run on a trusted CI host and post exact-SHA commit statuses, instead of product legs on GitHub-hosted Actions.
- Per the internal cross-portfolio standard, CI legs estimated at 60 seconds or more must not run on the owner's work machine. A trusted CI host is therefore required before any product leg exists. Until it exists, product pull requests wait, which is relevant to [#8](https://github.com/ahliweb/awdesa/issues/8) (AWDS-F08, CI and supply chain).
- The existing GitHub Actions checks of this documentation repository (`docs-lint`, `secret-scan` required by the ruleset; `sast`, `dco` not required) stay unchanged until the owner changes the ruleset. Agents never change rulesets.
- External contributors cannot read local-CI logs. Status descriptions and summaries must therefore be published. This is a follow-up to design in #8, not a solved item.
- Rejected: GitHub Actions for product legs; both models at once.

### D3 — Scope: no commerce, no storefront (audit Q4)

- The template's commerce module and `apps/storefront` are not carried. `apps/cms` comes straight from `ahliweb/awcms`, which does not contain the template's commerce module.
- The village public site is original Astro work.
- Marketplace (AWDS-M29, P2) and BUMDes (AWDS-M27, P2) are designed later from user research.
- Rejected: keeping the code dormant behind build profiles.

### D4 — Selective adoption of template ADRs (audit Q6)

Adopted as principles, not as copied text:

| Template ADR | Principle adopted by AWDesa |
| --- | --- |
| ADR-0024 | The derived product owns backend, data, secrets, deployment and release; the template is never in the production path. |
| ADR-0004 | A type-only contract package with a one-way import direction. |
| ADR-0050 | Persona apps are separate repositories using LynxJS. For AWDesa this still needs a PoC and an AWDesa ADR first (AGENTS.md rule 6). |
| ADR-0060 | OpenGrep instead of CodeQL in the security leg. |
| ADR-0021 | Local CI, as decided in D2. |

- Template ADR-0001 is adopted only partially: the subtree embed is kept; the full-history and merge-commit rule is replaced by D1 (`--squash`).
- Commerce, storefront, payments, reference-deployment and production-topology ADRs of the template do not apply.
- Rejected: adopting none; adopting all 61.

## Consequences

- Contributors clone a smaller repository, but `git blame` inside `apps/cms` shows only squash commits; review of upstream changes needs the `awcms` repository.
- Subtree updates need discipline: always `--squash`, always a pinned tag, always provenance in the commit message. A guard (for example in the DCO or docs checks) is a candidate follow-up, not a decision here.
- Product CI cannot start until a trusted CI host exists; product pull requests wait until then.
- Public visibility of CI results needs a design; until then external contributors see only commit statuses.
- AWDesa needs its own CI recipes and its own public-site code; nothing is inherited from the commerce stack.
- The template ADR set is a reference, not binding text; AWDesa ADRs remain the source of truth.

## Trade-off analysis

Scope: the chosen options (D1 squashed subtree, D2 local CI, D3 no commerce or storefront, D4 selective adoption) against the rejected ones. In each cell the chosen option comes first.

| Criterion | D1 squash vs full-history subtree or vendored copy | D2 local CI vs GitHub Actions or both |
| --- | --- | --- |
| 1. Pros and cons | Small clone, provenance by tag. Cons: blame lost locally, strict discipline needed. | Matches template and internal standard, no Actions minutes. Cons: needs a host, less transparent. |
| 2. Security | Pinned tag and recorded SHA aid audit; squash hides individual upstream commits from local review. | Trusted host runs code with access and must be hardened. Hosted Actions are SHA-pinned but run PR code on shared runners. |
| 3. Performance | Fast clone and checkout; pull cost low. | Host can be sized freely with warm caches; no hosted-runner queue limits. |
| 4. Maintainability | Each pull is one reviewable commit; conflicts on a squash are harder to trace to a cause. | Own CI recipes to maintain; one model shared with the template family. |
| 5. Scalability | Repo size stays flat as upstream grows. | Capacity bounded by one host until more are added. |
| 6. Accessibility | Not affected. | Not affected directly; only the product's own tests cover it. |
| 7. SEO | Not affected. | Not affected. |
| 8. UI/UX | Not affected. | Contributor experience: statuses without readable logs are worse than Actions logs. |
| 9. Compatibility | Standard git feature; works with ordinary tooling. | Exact-SHA commit statuses work with branch protection; the docs repo checks keep working. |
| 10. Operational complexity | Low, but pulls need a documented routine. | Higher: host, runners, secrets, uptime and a public-results design. |
| 11. Long-term implications | Blame only upstream; full history could be restored only by a new decision. | Reversible per leg; the owner may move legs to Actions by a ruleset decision. |

| Criterion | D3 no commerce or storefront vs dormant behind profiles | D4 selective ADR adoption vs none or all 61 |
| --- | --- | --- |
| 1. Pros and cons | Smaller surface, no dead code. Cons: marketplace and BUMDes start from zero later. | Keeps the principles that bind a derived product. Cons: needs an AWDesa ADR to cite. |
| 2. Security | Less code, smaller attack surface, no payment paths. | Keeps ownership, OpenGrep and one-way contract rules; avoids inheriting unreviewed decisions. |
| 3. Performance | Smaller build and bundle. | No runtime effect. |
| 4. Maintainability | No sync burden for unused modules. | Principles restated in AWDesa ADRs, so drift from the template is visible. |
| 5. Scalability | New modules are added as needed. | Principles scale; template-specific topology is not imported. |
| 6. Accessibility | Village public site built to AWDesa civic design and accessibility rules. | No effect. |
| 7. SEO | Original Astro site gives full control of markup and metadata. | No effect. |
| 8. UI/UX | Original civic design instead of the store layout. | No effect. |
| 9. Compatibility | `ahliweb/awcms` has no commerce module, so the subtree stays compatible. | Family conformance kept for the adopted principles. |
| 10. Operational complexity | No commerce jobs, payments or build profiles to run. | Fewer rules to track than adopting all. |
| 11. Long-term implications | Marketplace and BUMDes need new research-based design. | Later divergence is possible by superseding an AWDesa ADR. |

Conclusions:

1. D1: a squashed subtree gives the smallest clone at the cost of local blame; acceptable if every pull is squashed, pinned and recorded.
2. D2: local CI fits the internal standard but makes a trusted CI host a hard prerequisite; product pull requests wait until it exists.
3. D2: transparency for external contributors is a real downside and a follow-up to design in #8, not solved here.
4. D3: dropping commerce and storefront lowers risk and size; marketplace and BUMDes cost is deferred, not removed.
5. D4: adopting five principles keeps conformance without importing the template's reference-deployment decisions.
6. The decisions are compatible; none changes the rule that the template is never in the production path.

## Open items

- Q1 (audit): whether MIT code inside the AGPL-3.0-only product satisfies the licence policy. Owner: qualified reviewer. Not decided here.
- Q5 (audit): product side decided by the owner on 2026-12-05 (only the official Kepmendagri annex, pinned, no community coordinates; see the [template audit](../architecture/template-audit.md)). Legal side open with the legal officer ([#2](https://github.com/ahliweb/awdesa/issues/2)).
- Trusted CI host: decided on 2026-12-05 in [ADR-0006](0006-trusted-ci-host.md) (family CI host, registered disabled until its enable conditions hold); status descriptions for external contributors stay a follow-up in #8.
- Squash discipline guard for subtree pulls: candidate follow-up in #8.

## References

- [ADR-0001](0001-product-foundation.md) — product foundation
- [Template audit](../architecture/template-audit.md) — sections 3, 5, 6 and 7
- [Continuous integration](../engineering/ci.md)
- [IP policy](../compliance/ip-policy.md)
- Issues [#3](https://github.com/ahliweb/awdesa/issues/3) and [#8](https://github.com/ahliweb/awdesa/issues/8)

## Changelog

### 2026-12-05 - v0.1.1

- Open items: Q5 product side decided (official annex only); trusted CI host decided in ADR-0006. Q1 and the legal side of Q5 stay open.

### 2026-12-05 - v0.1.0

- First version: four product-owner decisions (Q2, Q3, Q4, Q6) for #3 recorded with trade-off analysis; Q1 and Q5 left open. Refs #3.
