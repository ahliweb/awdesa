# Architecture — proposed

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into sections and summary sentence added to the existing diagram. No change in substance.`
- Tipe: `penjelasan`

## Foundation

- Public AWCMS-ONE template after audit; `apps/cms` embeds AWCMS via normal subtree sync; Astro public layer.
- Pin upstream and preserve MIT notices.
- Family-approved stack: Bun, Astro SSR/SSG, PostgreSQL, RBAC/ABAC/RLS.

## Ownership

- The product owns its backend, PostgreSQL, secrets, storage, deployment, API/events, migrations and operations.
- No upstream runtime dependency.
- Generic reusable capability goes upstream only after an admission ADR.

## Proposed component view

```mermaid
flowchart TD
 W[Citizen or assisted service] --> P[Astro public portal]
 O[Village operator] --> A[Astro system admin]
 R[Authorized reviewer] --> A
 P --> B[AWDesa AWCMS backend Bun]
 A --> B
 B --> D[(PostgreSQL RLS)]
 B --> S[Approved private object storage]
 B --> E[Transactional outbox and jobs]
 E --> I[Authorized API adapters]
 L[Local LAN node] <-->|Versioned reconciliation| B
```

The diagram shows citizens, operators and reviewers reaching the Bun backend only through the Astro public portal and admin, with PostgreSQL, private storage, the outbox and a versioned local LAN node behind the backend.

## Boundaries and operations

- Public SSG never contains private data; authenticated SSR/BFF is declared.
- Separate persona clients may follow after the LynxJS PoC and never access the database.
- All jobs use an explicit tenant and scoped identities.
- Online-first; local LAN permitted operations only, with domain writing authority.
- No assumption that cloud providers satisfy residency: use an approved Indonesian deployment profile or a lawful exception.
- Separate production and staging; synthetic fixtures; managed secrets.
- Integration through API/events only: no shared database and no unapproved scraping.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
