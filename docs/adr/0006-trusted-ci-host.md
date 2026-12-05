# ADR-0006 — Trusted CI host for product legs

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-05`
- Changeset: `First version: records the owner decision of 2026-12-05 to run AWDesa product CI legs on the existing family CI host, with enable conditions, the 11-criteria trade-off analysis and the follow-ups for #8.`
- Tipe: `penjelasan`

## Status

Accepted by the product owner on 2026-12-05 (standard choice dialog, option "Host CI keluarga", recommended). Not yet active: the enable conditions below are open.

## Context

[ADR-0005](0005-template-initialization.md) D2 chose the template's local-CI model for product legs: legs run on a trusted CI host and post exact-SHA commit statuses (`local-ci/*`). Under the internal cross-portfolio standard, CI legs estimated at 60 seconds or more must not run on the owner's work machine, so a trusted host is a hard prerequisite before any product leg exists ([#8](https://github.com/ahliweb/awdesa/issues/8)).

The owner already operates a CI host for the template family. It serves repositories initialized from the same template, which carry the template's `tools/ci` legs, and follows the internal cross-portfolio standard for CI host isolation. Its configuration and security details are kept in the owner's private operations records and are deliberately not published in this public repository. Two properties matter to contributors: pull requests from forks are never run, and results come back as commit statuses posted with a token limited to reading code and pull requests and writing statuses.

## Decision

- AWDesa product CI legs run on the existing family CI host, in the mode that runs the repository's own `tools/ci` legs.
- The repository is registered there as **disabled** first. A registration request was filed with the host's maintainers on 2026-12-05.
- The entry is enabled only when all enable conditions hold:
  1. AWDesa has `tools/ci` with its legs after template initialization ([#3](https://github.com/ahliweb/awdesa/issues/3)).
  2. The host's maintainers confirm that its readiness review for that mode has passed.
  3. The owner extends the token scope to this repository (read contents and pull requests, write commit statuses only).
  4. One green trial run is recorded, then the entry is enabled in a reviewed change.
- The documentation checks of this repository (`docs-lint`, `secret-scan`, `sast`, `dco` on GitHub Actions) are unchanged. Which `local-ci/*` contexts become required is a later owner decision on the ruleset; agents never change rulesets.
- External contributors cannot read the host's logs, so each status must carry a meaningful description and the pull request gets a short result summary. Designing that summary is a follow-up in #8.

```mermaid
flowchart LR
    PR[Pull request on AWDesa\nnot from a fork] --> P[Family CI host poller]
    P --> C{Entry enabled?}
    C -->|No| W[No product legs run\nPR waits]
    C -->|Yes| L[Run tools/ci legs\nisolated, one job at a time]
    L --> S[Post local-ci/* status\nto the exact head SHA]
    S --> G[Merge gate reads statuses]
```

The diagram shows that the family host runs AWDesa's legs only for non-fork pull requests and only after the entry is enabled, and that results return as exact-SHA commit statuses read by the merge gate.

## Consequences

- No new server is needed; AWDesa shares capacity and queue with the template family, one job at a time.
- Product pull requests still wait until the enable conditions hold, as ADR-0005 already states.
- A host incident or a long queue in another repository delays AWDesa checks.
- The host runs pull request code, so its readiness review is a precondition, not an option.

## Trade-off analysis

Options: F is the family CI host (chosen). N is a new dedicated CI host. A is GitHub-hosted Actions for product legs, which would reverse ADR-0005 D2.

| Criterion | F Family CI host (chosen) | N New dedicated CI host |
| --- | --- | --- |
| 1. Pros and cons | Exists, proven with the same `tools/ci`. Cons: shared queue and capacity. | Own capacity and isolation. Cons: new server, setup and upkeep. |
| 2. Security | Isolation per the internal standard, fork PRs never run; must pass its readiness review before enabling. | Isolation built for AWDesa alone; the same controls must be built and kept. |
| 3. Performance | One job at a time across repositories; queue delays possible. | Dedicated capacity; no queue from other repositories. |
| 4. Maintainability | One runner for the family; fixes benefit all repositories. | A second runner to patch, monitor and document. |
| 5. Scalability | Bounded by one host until more are added. | Sized for AWDesa; still one host. |
| 6. Accessibility | Not affected; accessibility tests run either way. | Not affected. |
| 7. SEO | Not affected. | Not affected. |
| 8. UI/UX | Contributors see statuses, not logs. | Same. |
| 9. Compatibility | Same mode and legs as the template family. | Same model, more setup to match. |
| 10. Operational complexity | Low: add an entry and a token scope. | High: provisioning, hardening, secrets, uptime. |
| 11. Long-term implications | Can move to a dedicated host later without changing legs. | Independent from the family; higher fixed cost. |

| Criterion | A GitHub-hosted Actions | Note |
| --- | --- | --- |
| 1. Pros and cons | Available now, public logs. Cons: reverses ADR-0005 D2, differs from the family. | Rejected in ADR-0005 D2. |
| 2. Security | Pinned actions on shared runners; secrets handled by GitHub. | Fork policy must be configured carefully. |
| 3. Performance | Parallel jobs; queue depends on GitHub. | |
| 4. Maintainability | Workflow files to keep in step with `tools/ci`. | Two CI models in the family. |
| 5. Scalability | Elastic within plan limits. | |
| 6. Accessibility | Not affected. | |
| 7. SEO | Not affected. | |
| 8. UI/UX | Readable logs for contributors. | Best for external contributors. |
| 9. Compatibility | Check runs instead of `local-ci/*` statuses. | Ruleset contexts differ. |
| 10. Operational complexity | Low. | |
| 11. Long-term implications | Dependency on hosted runners and minutes. | |

The owner chose F, the recommended option.

## Follow-ups (#8)

- Status descriptions and a pull request result summary for external contributors.
- Squash discipline guard for subtree pulls (from ADR-0005).
- Which `local-ci/*` contexts become required (owner, ruleset).

## References

- [ADR-0005](0005-template-initialization.md) — D2, local-CI model
- [Continuous integration](../engineering/ci.md)
- Issues [#3](https://github.com/ahliweb/awdesa/issues/3) and [#8](https://github.com/ahliweb/awdesa/issues/8)

## Changelog

### 2026-12-05 - v0.1.0

- First version: owner decision 2026-12-05 for the family CI host, enable conditions, trade-off analysis over the 11 criteria, follow-ups for #8.
