# Continuous integration

## Metadata

- Version: `v1.3.0`
- Last updated: `2026-12-05`
- Changeset: `Not covered yet: product legs will run on the family CI host chosen in ADR-0006 (registered disabled until its enable conditions hold); the documentation checks above are unchanged.`
- Tipe: `referensi`

## Purpose

This repository has no product code yet, so the first CI protects what exists: the document standard, the absence of committed secrets, static analysis of the repository's own scripts (SAST) and the contributor sign-off (DCO). All checks are cheap and fail closed. `docs-lint` and `secret-scan` are required status checks on `main` (ruleset, verified 2026-12-04); `sast` and `dco` report on every pull request but are not required yet. The broader CI target (lint, type, tests, SAST, SCA, SBOM, provenance) is described in [Engineering and operations](quality-operations.md) and is tracked in the [backlog](backlog.md).

## Checks

| Workflow | Job (required check name) | What it does | Fails when |
| --- | --- | --- | --- |
| [docs-quality.yml](../../.github/workflows/docs-quality.yml) | `docs-lint` | Runs `bun test scripts/` then `bun scripts/docs-lint.ts` on Bun 1.4.5. | A linter test fails, or any document rule below is violated. |
| [security.yml](../../.github/workflows/security.yml) | `secret-scan` | Downloads gitleaks v8.30.1, verifies its SHA-256, and scans the commit range with `--redact`. | gitleaks reports a finding or cannot run (for example a bad checksum). |
| [security.yml](../../.github/workflows/security.yml) | `sast` | Runs the gate's unit tests, downloads OpenGrep v2.1.0 and verifies its SHA-256, fetches the JavaScript and TypeScript rules of opengrep-rules at commit `f1d2b562` (checked before use), adds the local rules in `.github/opengrep/rules/`, scans the repository and applies `bun scripts/sast-gate.ts` with `.github/opengrep/baseline.json`. | The engine fails or reports an error, no file is scanned, or an ERROR-severity finding is not in the baseline. WARNING and INFO findings are printed as advisory. |
| [dco.yml](../../.github/workflows/dco.yml) | `dco` | Runs `bun scripts/dco-check.ts base..head` on Bun 1.4.5 over every non-merge commit of the pull request. | A commit has no `Signed-off-by: Name <email>` trailer whose email equals the commit author email, or the range cannot be read. |

Common properties of the workflows:

- Triggers are `pull_request` and, for `docs-quality` and `security`, `push` to `main`. `dco` runs on `pull_request` only, because GitHub-generated merge commits are not signed off and the commits were already checked on the pull request. No workflow has a `paths` filter, so the checks always report.
- `permissions` is `contents: read`; credentials are not persisted by checkout.
- One run per ref at a time (`concurrency` with cancel-in-progress) and a short `timeout-minutes`.
- Every third-party action is pinned to a full commit SHA with a version comment. The gitleaks and OpenGrep binaries are pinned by version and SHA-256; the upstream OpenGrep rules are pinned by commit and are never stored in the repository.
- CodeQL is not used (repository policy).

### Scan range of the secret scan

| Event | Range scanned |
| --- | --- |
| `pull_request` | `base.sha..head.sha` |
| `push` to `main` | `before..after` |
| `push` without a usable `before` (all zeros) | Full history |

### SAST rules and baseline (sast)

- Upstream rules: opengrep-rules at commit `f1d2b562b414783763fd02a6ed2736eaed622efa`, JavaScript and TypeScript rule files only, test fixtures excluded. Their licence ("Commons Clause" over LGPL-2.1) is admitted for CI use only (owner decision 2026-12-04, see [IP policy](../compliance/ip-policy.md)); they are fetched during the job and never committed or shipped.
- Local rules: `.github/opengrep/rules/` (written for this repository): `awdesa-child-process-shell` (shell-based `exec`/`execSync`) and `awdesa-spawn-shell-true` (`shell: true`), both ERROR.
- Baseline: `.github/opengrep/baseline.json` lists accepted ERROR findings by rule, path and a SHA-256 fingerprint of the matched lines. It starts empty. A pull request must never add a baseline entry to pass itself; an addition is a separate, reviewed decision.
- Rule ids are normalised (`javascript.…`, `typescript.…`, `awdesa-…`) so baseline entries do not depend on the temporary rules directory.
- Telemetry is off (`SEMGREP_SEND_METRICS=off`, `--disable-version-check`); no code leaves the runner.

### Sign-off rule (dco)

The rule comes from the DCO requirement in [CONTRIBUTING](../../CONTRIBUTING.md). For every non-merge commit in `base.sha..head.sha`, the message must contain a trailer line `Signed-off-by: Name <email>` (not on the subject line) whose email equals the commit author email, compared case-insensitively. The name may differ. A `Co-Authored-By` line is not a sign-off. The job prints one line per failing commit with the short SHA and the reason, never names, emails or message text, and exits `0` (pass), `1` (a commit fails) or `2` (usage or git error). Merge commits are skipped.

| Situation | How to fix |
| --- | --- |
| New commit | Commit with `git commit -s`; Git adds the trailer from `user.name` and `user.email`, which must match the author. |
| Last commit lacks the trailer | `git commit --amend -s --no-edit`, then `git push --force-with-lease` to your own branch. |
| Several commits lack it | `git rebase --signoff origin/main`, then `git push --force-with-lease` to your own branch. |
| Sign-off email differs from author email | Set the same email in `user.email`, then `git rebase --signoff` (use `git commit --amend --reset-author -s` for one commit). |

Bot commits (for example dependency updates) normally carry no sign-off and will fail this check until the owner decides how to handle them. Do not rewrite history on `main`.

### Document rules (docs-lint)

Checked for metadata and changelog (DOC-01 to DOC-08, DOC-12): `README.md`, `README.id.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `SECURITY.md`, `SUPPORT.md` and every Markdown file under `docs/`. The file list is a constant at the top of [docs-lint.ts](../../scripts/docs-lint.ts). The product `CHANGELOG.md`, `AGENTS.md`, `ROADMAP.md` and license or policy files are not checked for metadata.

| Rule | Requirement |
| --- | --- |
| DOC-01 | A `## Metadata` heading exists outside code fences. |
| DOC-02 | `` - Version: `vX.Y.Z` `` with three numeric parts. |
| DOC-03 | `` - Last updated: `YYYY-MM-DD` `` is a real calendar date. |
| DOC-04 | `` - Changeset: `...` `` is present and at most 300 characters. |
| DOC-05 | A real `## Changelog` heading exists outside code fences. |
| DOC-06 | Changelog entries are `### YYYY-MM-DD - vX.Y.Z` with valid dates. |
| DOC-07 | The first changelog entry has the same version as the Metadata Version. |
| DOC-08 | The optional `- Tipe:` value is one of `tutorial`, `panduan`, `referensi`, `penjelasan`. |
| DOC-09 | Every Markdown file under `docs/` is linked from `README.md`. |
| DOC-10 | Every relative Markdown link in the checked files, `ROADMAP.md`, `CHANGELOG.md` and `AGENTS.md` resolves to an existing file or directory. Anchors are not verified. |
| DOC-11 | No tracked text file contains a local absolute path or machine identifier: a Linux or macOS home directory path, a Windows user profile path, or a file URL. |
| DOC-12 | Every Mermaid block is followed by a prose line that is not a heading, list, table or code fence. |

Output is one line per violation in the form `path:line RULE message`, then a summary. Exit code `0` means pass, `1` means violations, `2` means a usage or internal error.

## Running locally

From the repository root, with Bun 1.4.5 installed:

```bash
bun test scripts/
bun scripts/docs-lint.ts
bun scripts/dco-check.ts origin/main..HEAD
```

To run the SAST gate locally, download the pinned OpenGrep binary and rules as in `security.yml`, run the scan with `--json --json-output report.json`, then `bun scripts/sast-gate.ts report.json .github/opengrep/baseline.json`.

The linter lists files with `git ls-files` (plus untracked files that are not ignored, so it works before `git add`). To scan for secrets locally, install gitleaks v8.30.1 and run `gitleaks git --redact --verbose .` for the full history.

## Merge gate

```mermaid
flowchart LR
  PR[Pull request] --> A[docs-lint]
  PR --> B[secret-scan]
  PR --> S[sast]
  PR --> C[dco]
  A --> G{Required checks green?}
  B --> G
  S --> G
  C --> G
  G -- yes --> M[Eligible to merge into main]
  G -- no --> X[Blocked until fixed]
```

A pull request is eligible to merge only when its required checks pass; merge is still not UAT or legal authorization. `docs-lint` and `secret-scan` are required by the `main` ruleset; `sast` and `dco` report on every pull request and become required only by owner decision.

## Not covered yet

These are deliberately deferred until product code exists, and are tracked in epic AWDS-F08 ([issue 8](https://github.com/ahliweb/awdesa/issues/8)). When product code exists, its legs run on the family CI host chosen in [ADR-0006](../adr/0006-trusted-ci-host.md) and post exact-SHA `local-ci/*` statuses; that host entry stays disabled until the enable conditions in ADR-0006 hold.

| Capability | Status |
| --- | --- |
| `bun audit` (dependency scan) | Deferred: no package manifest or lockfile yet. |
| Lint, type check, unit, integration and browser tests of product code | Deferred: no product code yet. Only the linter's own tests run. |
| SBOM and license report | Deferred. |
| Signed provenance of releases | Deferred. |
| Database and RLS tests, API and event schema parity, accessibility, DAST | Deferred, see [Engineering and operations](quality-operations.md). |

`docs-lint` and `secret-scan` are required by the `main` ruleset (applied 2026-12-03). Making `dco` required is an owner decision, to be taken after the handling of bot commits is settled; this change only provides the workflow.

## Changelog

### 2026-12-05 - v1.3.0

- Not covered yet: pointed to ADR-0006 (family CI host for product legs, disabled until its enable conditions hold). No change to the documentation checks.

### 2026-12-04 - v1.2.0

- Added the `sast` job (OpenGrep v2.1.0 pinned by SHA-256, opengrep-rules at a pinned commit for CI only, local rules, empty baseline, `scripts/sast-gate.ts` with tests). Not required until the owner decides. OpenGrep removed from "Not covered yet"; `bun audit` stays deferred.

### 2026-12-04 - v1.1.0

- Add the `dco` job and `scripts/dco-check.ts` (Signed-off-by check), the sign-off and fix guide, and the owner-decision note on making it required.

### 2026-12-03 - v1.0.0

- Initial version: docs-quality and security workflows, docs-lint rules DOC-01 to DOC-12, local run instructions and deferred checks.
