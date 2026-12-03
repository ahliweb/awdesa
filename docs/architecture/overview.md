# Architecture — proposed
Public AWCMS-ONE template after audit, apps/cms embeds AWCMS via normal subtree sync; Astro public layer. Pin upstream; preserve MIT. Product owns backend, PostgreSQL, secrets, storage, deployment, API/events, migrations and operations. No upstream runtime dependency. Generic reusable capability upstream only after admission ADR. Family-approved stack: Bun, Astro SSR/SSG, PostgreSQL, RBAC/ABAC/RLS.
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
Public SSG never contains private data; authenticated SSR/BFF declared. Separate persona clients after LynxJS PoC; never DB access. All jobs explicit tenant and scoped identities. Online-first, local LAN permitted operations only, domain writing authority. No assumption cloud providers satisfy residency; approved Indonesian deployment profile or lawful exception. Separate prod/staging; synthetic fixtures; managed secrets. API/events, no shared DB or unapproved scraping.
