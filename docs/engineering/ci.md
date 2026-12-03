# Continuous integration

## Metadata

- Version: `v1.0.0`
- Last updated: `2026-12-03`
- Changeset: `Add the first CI: docs-quality (docs-lint, DOC-01 to DOC-12) and security (gitleaks secret scan) workflows, with local run instructions and the list of deferred checks.`
- Tipe: `referensi`

## Purpose

This repository has no product code yet, so the first CI protects what exists: the document standard and the absence of committed secrets. Both checks are cheap, fail closed, and are designed to be required status checks on `main`. The broader CI target (lint, type, tests, SAST, SCA, SBOM, provenance) is described in [Engineering and operations](quality-operations.md) and is tracked in the [backlog](backlog.md).

## Checks

| Workflow | Job (required check name) | What it does | Fails when |
| --- | --- | --- | --- |
| [docs-quality.yml](../../.github/workflows/docs-quality.yml) | `docs-lint` | Runs `bun test scripts/` then `bun scripts/docs-lint.ts` on Bun 1.4.5. | A linter test fails, or any document rule below is violated. |
| [security.yml](../../.github/workflows/security.yml) | `secret-scan` | Downloads gitleaks v8.30.1, verifies its SHA-256, and scans the commit range with `--redact`. | gitleaks reports a finding or cannot run (for example a bad checksum). |

Common properties of both workflows:

- Triggers are `pull_request` and `push` to `main`, with no `paths` filter, so the required checks always report.
- `permissions` is `contents: read`; credentials are not persisted by checkout.
- One run per ref at a time (`concurrency` with cancel-in-progress) and a short `timeout-minutes`.
- Every third-party action is pinned to a full commit SHA with a version comment. The gitleaks binary is pinned by version and SHA-256.
- CodeQL is not used (repository policy).

### Scan range of the secret scan

| Event | Range scanned |
| --- | --- |
| `pull_request` | `base.sha..head.sha` |
| `push` to `main` | `before..after` |
| `push` without a usable `before` (all zeros) | Full history |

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
```

The linter lists files with `git ls-files` (plus untracked files that are not ignored, so it works before `git add`). To scan for secrets locally, install gitleaks v8.30.1 and run `gitleaks git --redact --verbose .` for the full history.

## Merge gate

```mermaid
flowchart LR
  PR[Pull request] --> A[docs-lint]
  PR --> B[secret-scan]
  A --> G{Both required checks green?}
  B --> G
  G -- yes --> M[Eligible to merge into main]
  G -- no --> X[Blocked until fixed]
```

A pull request is eligible to merge only when both required checks pass; merge is still not UAT or legal authorization.

## Not covered yet

These are deliberately deferred until product code exists, and are tracked in epic AWDS-F08 ([issue 8](https://github.com/ahliweb/awdesa/issues/8)).

| Capability | Status |
| --- | --- |
| OpenGrep SAST | Deferred: nothing to analyse yet. |
| `bun audit` (dependency scan) | Deferred: no package manifest or lockfile yet. |
| Lint, type check, unit, integration and browser tests of product code | Deferred: no product code yet. Only the linter's own tests run. |
| SBOM and license report | Deferred. |
| Signed provenance of releases | Deferred. |
| Database and RLS tests, API and event schema parity, accessibility, DAST | Deferred, see [Engineering and operations](quality-operations.md). |

Making `docs-lint` and `secret-scan` required status checks is a repository setting applied by a maintainer; this change only provides the workflows.

## Changelog

### 2026-12-03 - v1.0.0

- Initial version: docs-quality and security workflows, docs-lint rules DOC-01 to DOC-12, local run instructions and deferred checks.
