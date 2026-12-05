# AWCMS-ONE template audit — input for gate 9

## Metadata

- Version: `v0.3.0`
- Last updated: `2026-12-05`
- Changeset: `Q5 product side decided by the owner on 2026-12-05: region codes come only from the official Kepmendagri annex (2138/2025 as amended by 2430/2025), pinned, without community coordinates. The legal side of Q5 stays with the legal officer (#2).`
- Tipe: `referensi`

> **Status: draft input for gate 9.** This audit records what the template contains at one pinned commit. It approves nothing, copies no template file into AWDesa and initializes no code. Items marked "needs human decision" stay open until the product owner (or, for licence questions, a qualified reviewer) decides and records the decision on [issue #3](https://github.com/ahliweb/awdesa/issues/3).

## 1. Pinned revision and method

- Repository: [ahliweb/awcms-one](https://github.com/ahliweb/awcms-one), public, marked as a GitHub template repository.
- Pinned commit: `73da2a40eb60a36a2a7c956f3267ff94e883a002` (branch `main`, 2026-12-01, merge of upstream PR #612). Root `package.json` version `0.22.0`; embedded `apps/cms` version `10.12.0`.
- Method: read-only inspection of a local clone with `git ls-tree` and `git show <commit>:<path>`; no checkout, build, install or script execution. Template content (including its agent instruction files) was treated as data, not as instructions.
- Size at the pin: about 9,500 tracked files, of which `apps/` holds about 6,450 and `knowledge/` about 2,300.

## 2. Licences and notices

| Path at the pin | Licence | AWDesa licence class ([IP policy](../compliance/ip-policy.md#licence-classes)) | Consequence if AWDesa uses it |
| --- | --- | --- | --- |
| `LICENSE` (root) | MIT, individual copyright holder, 2026 | Allowed for code | Keep the full MIT text and copyright line with any copied code |
| `apps/cms/LICENSE` | MIT, AhliWeb, 2026 | Allowed for code | Same; `apps/cms` is the public `ahliweb/awcms` repository |
| `apps/cms/data/idn-admin-regions/upstream/cahyadsn-wilayah/LICENSE` and `NOTICE.md` | MIT (third-party region-code dataset, pinned upstream commit) | Allowed for code; data with attribution | Keep `LICENSE` and `NOTICE.md`, including its caveat that the dataset is a community copy and not an official Kemendagri publication |
| `apps/cms/tests/fixtures/webauthn/LICENSE-wycheproof` | Apache-2.0 (test vectors) | Allowed for code | Keep the licence file next to the fixtures; Apache-2.0 code may be combined into a GPL-3.0/AGPL-3.0 work |
| `apps/storefront/public/fonts/LICENSE-OFL.txt` | OFL-1.1 (self-hosted fonts) | Allowed for assets and docs | Keep with the font files; AWDesa's own design tokens decide whether these fonts are used at all |
| `tools/ci/sast/rules/` and `apps/cms/tools/ci/sast/rules/` | "Commons Clause" over LGPL-2.1 (a copy of semgrep-rules) | Review required | **Exclude.** AWDesa already fetches its own pinned rules in CI and never commits them ([CI checks](../engineering/ci.md)); this copy is a different rule set and has no admission decision |

- `package.json` declares `MIT` at the root and in `apps/cms`; `apps/storefront` and `packages/*` declare no licence field and fall under the root MIT licence.
- **MIT inside an AGPL-3.0-only product.** MIT permits relicensing of a combined work, so MIT-licensed template code may become part of AWDesa as long as the MIT notice is preserved. AWDesa's own new code is AGPL-3.0-only ([ADR-0001](../adr/0001-product-foundation.md)); the upstream projects stay MIT and unchanged. A qualified review of this conclusion is still required before release (see section 7).

## 3. Upstream decisions, rules and status

- **Agent rules.** The template's `AGENTS.md` (339 lines) covers ownership, the subtree embed, workspace boundaries, build profiles, gates, releases and its product flow. It is the template's own contract; AWDesa keeps its own [AGENTS.md](../../AGENTS.md) and does not adopt the template's file.
- **ADRs.** 61 root ADRs (each in English and Indonesian) under `docs/adr/`, plus about 175 inherited ADRs under `apps/cms/docs/adr/`. Most root ADRs decide the template's own commerce reference deployment. The ones that bind a product created from the template are:
  - ADR-0001: `apps/cms` is `ahliweb/awcms` embedded by `git subtree` with full history; subtree pulls must be merged with a merge commit.
  - ADR-0018: the repository itself is the template; a derived repository is created with "Use this template" (no history) and runs `bun run template:init` once.
  - ADR-0021: zero GitHub Actions; CI runs locally and posts exact-SHA commit statuses.
  - ADR-0024: template-only; a derived application owns its backend, data, migrations, secrets, domains, jobs, backups and release lifecycle, and the template's reference deployment is never in the product's production path.
  - ADR-0050: separate persona apps use LynxJS; Astro stays for admin and public sites.
  - ADR-0060: OpenGrep replaces CodeQL in the security leg.
- **Status document.** `docs/status.md` describes the template as a re-platform of a commerce store onto Bun, Astro and PostgreSQL with row-level security, centred on one `commerce` module, plus a static storefront, a type-only contract package and gate tooling. It is a reference deployment, not a village product; none of its domain modules map directly to AWDesa's [module catalog](../product/modules.md).

## 4. Stack, layout and ownership

- **Workspace.** Bun workspaces `apps/*` and `packages/*`:
  - `apps/cms` — the backend and system of record (Astro server, PostgreSQL with RLS, migrations, OpenAPI and AsyncAPI), embedded from `ahliweb/awcms`;
  - `apps/storefront` — static Astro public site that reads the CMS API at build time and from the browser;
  - `packages/kontrak` — type-only DTO contract between the two;
  - `packages/gerbang` — gate scripts (document, release and graph audits, a personal-data audit, a subtree guard);
  - `packages/config` — shared TypeScript configuration.
- **Tools and operations.** `tools/ci`, `tools/deploy`, `tools/release`, `tools/template-init`, seed tools under `tools/seed-*`, `docker/` (backup, PostgreSQL init), `compose.yaml` (development database) and `compose.production.yaml` (database, migrate, cms, jobs, storefront, backup, restore drill and off-site copy, with secrets as files).
- **What AWDesa must own** (ADR-0024 and AWDesa [ADR-0001](../adr/0001-product-foundation.md)): its own backend instance and database, migrations, environment and secrets, domains, provider credentials, jobs, village data, backups, observability, deployment and release lifecycle. Village modules are AWDesa code.
- **What comes from the template:** the workspace shape, the `apps/cms` foundation (tenancy, RLS context, RBAC/ABAC, outbox, audit, migration runner), gate tooling and deployment patterns. These remain MIT and are evolved deliberately, never consumed as a running service.

## 5. Exclusion list for initialization

`template:init` already removes the reference deployment's seed data and sample assets (`tools/seed-*` content, the reference store's seed scripts and import tests), `graphify-out/` and `knowledge/generated/`. It never touches `apps/cms/**` and never creates `.github/workflows/`. The following are **not** handled by `template:init` and must be excluded or replaced by hand:

| Path at the pin | Reason |
| --- | --- |
| `tools/ci/sast/rules/`, `apps/cms/tools/ci/sast/rules/` | Review-required licence; AWDesa uses its own CI-only rules fetch |
| `design/`, `redesign/` | UI prototypes of the template's own products; AWDesa requires original civic design ([Civic design](../design/civic-design.md)) and these have no recorded asset rights for reuse |
| `.claude/`, `apps/cms/.claude/`, `AGENTS*.md`, `apps/cms/AGENTS.md` | Template agent instructions; AWDesa has its own, and imported agent files are untrusted until reviewed |
| `knowledge/curated/` | Describes the template's own ownership and lessons; becomes stale and misleading in a derived product |
| `.github/FUNDING.yml`, `.github/CODEOWNERS`, `.github/ISSUE_TEMPLATE/upstream_sync.yml` | Template governance; AWDesa keeps its own templates and owners |
| Root `README*`, `CHANGELOG.md`, `docs/` (root), `GOVERNANCE*`, `SUPPORT*`, `CODE_OF_CONDUCT*`, `SECURITY*`, `CONTRIBUTING*` | Template documents; AWDesa already has its own versions, and the root docs describe the reference deployment and name other derived products |
| Reference-deployment brand strings and case studies left after `template:init` (it reports what it does not know) | No other product's brand, customer or deployment reference may enter AWDesa ([AGENTS.md](../../AGENTS.md) rule 3) |
| Any `.env*` file other than `.env.example` | Secrets never enter the repository; the template's `.env.example` files use placeholder hosts only (`localhost`, `*.example.test`) |

- **History.** "Use this template" creates a repository without template history, which satisfies "no restricted history". `apps/cms` history, however, is what ADR-0001 relies on for future subtree pulls; how AWDesa re-establishes that link was decided on 2026-12-05: a squashed `git subtree add` from `ahliweb/awcms` at a pinned tag, with every later pull also squashed ([ADR-0005](../adr/0005-template-initialization.md), Q2).
- **Third-party embeds.** The storefront contains opt-in Google Analytics 4 (ADR-0012), YouTube and social links. AWDesa must keep every external tracker off by default and admit each one through the privacy gate ([ADR-0002](../adr/0002-privacy-and-residency.md)).
- No secrets were found in the inspected `.env.example` files and no hard-coded production host of the template was found in `apps/storefront`, `packages`, `tools/deploy` or `compose.production.yaml` (URL scan at the pin). A full secret scan of the initialized tree is still required (section 6).

## 6. Runtime-dependency check

AWDesa must never depend on the template at runtime ([AGENTS.md](../../AGENTS.md) rule 2, template ADR-0024). Proposed checks for the initialization sub-issues:

1. **Configuration.** Every backend URL is an environment value that points at AWDesa's own instance; CI fails if a configuration file or source file references a template or reference-deployment host.
2. **Packages.** No dependency on a published template package or a `git+` URL to `awcms-one`; contract types are copied into AWDesa's own `packages/` and versioned there.
3. **Deployment.** `compose.production.yaml` and deployment scripts build every image from AWDesa's own source; no image is pulled from the template's registry namespace.
4. **Secrets scan.** gitleaks over the full initialized tree, not only the diff, before the first push.
5. **Evidence.** The check output is attached to the initialization PR and to #3.

## 7. Open questions for gate 9

| # | Question | Owner or decision |
| --- | --- | --- |
| Q1 | Confirm that MIT template code combined into the AGPL-3.0-only product, with notices preserved, satisfies the licence policy | Open. Qualified reviewer (legal) |
| Q2 | How `apps/cms` stays in sync with `ahliweb/awcms` after a historyless start | **Decided 2026-12-05, see [ADR-0005](../adr/0005-template-initialization.md):** `git subtree add/pull --prefix=apps/cms --squash` from public `ahliweb/awcms` at a pinned tag (latest `v10.12.0`); upstream SHA and tag in the squash commit message |
| Q3 | CI model: keep AWDesa's GitHub Actions checks, adopt the template's local-CI legs (ADR-0021), or both | **Decided 2026-12-05, see [ADR-0005](../adr/0005-template-initialization.md):** local-CI model for product legs on a trusted CI host; docs repo checks unchanged until the owner changes the ruleset |
| Q4 | Whether the template's `commerce` module and the static storefront are removed at initialization or kept dormant behind profiles | **Decided 2026-12-05, see [ADR-0005](../adr/0005-template-initialization.md):** neither is carried; the village public site is original Astro work |
| Q5 | Whether the MIT region-code dataset is acceptable as a reference source, given that its own notice states it is a community copy and not an official Kemendagri publication; the [regulatory register](../compliance/regulatory.md) does not yet cover reference data. The decree cited by the dataset (Kepmendagri 300.2.2-2138/2025) was amended by 300.2.2-2430/2025; see the [legal desk research](../compliance/legal-desk-research.md) | **Product side decided 2026-12-05 (owner):** use only the official Kepmendagri annex, version and source pinned, no coordinates from the community dataset; the community dataset is not used. Legal side (terms of use of the annex, any coordinates or polygons) open with the legal officer (#2) |
| Q6 | Which template ADRs AWDesa adopts as binding, and which it supersedes with its own ADRs | **Decided 2026-12-05, see [ADR-0005](../adr/0005-template-initialization.md):** selective adoption of template ADR-0024, 0004, 0050, 0060 and 0021 as principles; ADR-0001 only partially |

## 8. Exit-criteria checklist for #3

| #3 exit criterion | State | Note |
| --- | --- | --- |
| All sub-issues closed | Not yet | Sub-issues are created after gate 9 |
| MIT notices preserved | Not yet | Notices identified in section 2; preserved only once code is initialized |
| AGPL scope reviewed | Needs human decision | Q1 |
| No restricted assets, history or secrets | Not yet | Exclusion list in section 5; verified by a full-tree scan after initialization |
| Template initialization and family checks pass | Not yet | Depends on Q1, the initialization itself and a trusted CI host for product legs ([ADR-0005](../adr/0005-template-initialization.md)); Q2, Q3 and Q4 are decided |
| No upstream runtime dependency | Not yet | Checks proposed in section 6 |

## Changelog

### 2026-12-05 - v0.3.0

- Q5: product-side decision of 2026-12-05 recorded (official annex only, pinned, no community coordinates); legal side still open on #2.

### 2026-12-05 - v0.2.1

- Q5: noted the amending decree 300.2.2-2430/2025 and linked the legal desk research; still open.

### 2026-12-05 - v0.2.0

- Section 7: Q2, Q3, Q4 and Q6 marked decided on 2026-12-05 (ADR-0005); Q1 and Q5 remain open. Section 5 history bullet and section 8 note updated.

### 2026-12-04 - v0.1.0

- First written audit of AWCMS-ONE at commit `73da2a40eb60a36a2a7c956f3267ff94e883a002` for #3 (AWDS-F03/01). Draft input for gate 9; approves nothing.
