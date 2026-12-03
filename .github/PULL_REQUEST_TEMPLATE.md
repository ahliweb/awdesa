<!--
PR template. Follows the internal cross-portfolio issue and roadmap standard (DL-041).
Delete this comment after copying. This repository is public: never write secrets,
personal or resident data, or private repository names or links in a PR.
-->

Closes #<issue number>

## Summary
One to three sentences: what changed and why.

## Change type
- [ ] Documentation
- [ ] Software
- [ ] Both

## Verification evidence
Commands and their results (paste the real output, not a summary), including exit status. Required repository checks must have status `SUCCESS`. Disclose any failing or skipped gate.

```text
$ <command>
<output>
exit status: <n>
```

## Risk and rollback
Impact if it fails, how to detect it, and how to roll back (for example `git revert`). If it touches no production system write `Does not touch production` and why.

## Security, privacy and accessibility impact
Result of the assessment for each of the three, or `not relevant: reason`.

## Documentation updated
- [ ] Affected documentation is updated in this PR (README, status, metadata, changelog, release notes), or `none: reason`
- [ ] Document `Version`, `Last updated` and `Changeset` metadata and the `Changelog` entry are updated for every changed document that has them
- [ ] `git diff --name-only` matches the scope of the issue; any difference is reported as a finding

## Secret and confidentiality check
- [ ] No secrets, tokens, API keys, `.env` content, or personal or resident data in files, commits or this description
- [ ] No private repository name, path or link, and no restricted material (use the neutral phrase "internal cross-portfolio standard" if the origin must be named)

## Provenance and licence
- [ ] Original work, or third-party material admitted with its licence (SPDX identifier) and notice recorded in `THIRD_PARTY_NOTICES.md`
- [ ] No restricted, private, internal-only or competitor-specific material; sources are public law or standards, or signed sanitized user research
- [ ] `not applicable: reason`

## Family conformance (where applicable)
- [ ] Family conformance checks were run and results are shown above, or `not applicable: reason`

## Agent instructions, hooks and configuration
- [ ] This PR changes none of: agent instruction files (`AGENTS.md`, `CLAUDE.md`), hooks, CI workflows, repository settings or other tool configuration
- [ ] OR it changes some of them, and they are listed here for explicit human review: <files>

## Human approvals
Merge is not UAT or legal authorization. List required approvals (legal, controller, security, operator, owner) and their evidence, or `none`. Approvals are never replaced by automated tests or merge.

## Executor
- [ ] Human
- [ ] AI agent (state role and model): ...
