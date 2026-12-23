# AI output quality and external concept adoption

## Metadata

- Version: `v1.0.1`
- Last updated: `2026-12-16`
- Changeset: `Moved to docs/compliance, corrected scope, repository gate wording and concept-only licence wording.`
- Tipe: `panduan`

## Scope and status

AWDesa is a planning-stage village administration, citizen services and development platform; no application or deployment exists yet. This profile applies to its specifications, ADRs, contracts and future implementation. It is a documentation proposal only: it adopts nothing and imports no upstream code, dependency or asset. Follow AGENTS.md and existing ADRs. This document is self-contained: it neither depends on nor grants any procedure or permission outside this repository.

## Applicable procedure

Review accessible citizen services, mobile layouts, verified official information, XSS-safe publication and role-aware workflows. Never copy competitor assets or protected designs; public sources only, on the family-approved stack (AGENTS.md rule 2).

1. Define task, user, acceptance criteria, approved stack and authority. For UI require design direction and real controls; check keyboard, accessibility, responsive layout, loading/empty/error/permission states and truthful claims. For comments preserve rationale, legal notices and invariants; no executable edits in comment-only review.
2. For API/cloud tasks use current contracts, input validation, authorization, isolation, retries/timeouts, secret handling and negative tests. Do not apply visual style rules to backend/data/infra/test-only work.
3. For learning/media/knowledge tasks verify facts, rights, data classification, provenance, reproducibility and human review. No copying protected expression, paid compute or external execution without authorization.
4. Record PASS / FAIL / NOT RUN / N/A per applicable check, evidence, environment, severity and remediation; justify N/A. Required FAIL/NOT RUN blocks readiness. Run native checks without weakening them; independent review and mandatory CI precede merge. No production or runtime change.

Future implementation remains subject to this repository's gate 9 (Definition of Ready) and gate 15 (tracker AWDS-F12) per [Quality and operations](../engineering/quality-operations.md). Merge is not UAT or legal authorization (AGENTS.md rule 7). This document approves no gate.

## Sources and licensing

Concept-only adoption; nothing imported. Concept-only reading does not create a derivative work; if any text or code is ever imported, it must go through the [provenance review](provenance-review.md) first (see also the [IP policy](ip-policy.md)).

- Anti-Slop (https://github.com/miqdadbadjuber/anti-slop), MIT, Copyright (c) 2026 Miqdad Badjuber, checked 2026-12-16: its seven skills were read as concepts only. No file, rule text, prompt or asset was copied or imported.
- Repositories of the public account davidalfasunarna (list: https://github.com/davidalfasunarna?tab=repositories, checked 2026-12-16) were read as concepts only; nothing was imported. 3d-engineering-video-claude-skills is GPL-3.0: no code, prompt or skill text may be copied here. Repositories with no declared licence grant no right to copy. social-media (MIT) is cited only as a concept reference. http-deep-linking is an empty repository and is not evidence of any implementation.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) are used as vocabulary and checklists. ISO/IEC references are kept in [Standards](standards.md); this document adds none and claims no mapping, conformance or certification.

## Changelog

### 2026-12-16 - v1.0.1

- Moved to `docs/compliance/`, corrected scope, gate wording and licence wording; linked from README.md and README.id.md.

### 2026-12-16 - v1.0.0

- Add task-specific evidence-first quality guidance.
