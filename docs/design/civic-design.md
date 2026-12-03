# Original Civic Design System

## Metadata

- Version: `v0.1.0`
- Last updated: `2026-12-03`
- Changeset: `Initial baseline with metadata and changelog; text split into headings, bullets and a colour token table. No change in substance.`
- Tipe: `referensi`

Original tokens and components; no third-party visual copying. Neutral accessible typography, mobile-first public portal and consistent task-oriented admin.

## Colour tokens (proposed)

| Token | Value |
|---|---|
| Forest | `#123F38` |
| Jade | `#268677` |
| Gold | `#D9A441` |
| Mist | `#F2F6F4` |
| Ink | `#24332F` |

Verify contrast before use.

## Surfaces

- Admin: service queue, pending approvals, verified aggregate metrics, scoped search, data quality, status and audit.
- Public: plain-language search, service cards, track request, complaints, approved news/metrics; assisted pathway.

## Interaction and accessibility

- Progressive disclosure, clear errors and keyboard/focus support.
- Semantic labels, reflow, screen-reader and high-contrast/dark mode testing.
- Never use color alone; redact PII by default.
- Show connection and sync state, pending drafts, conflicts and last update.
- Low-bandwidth text fallback, optimized assets, no automatic heavy maps.

## Journeys and testing

- Five representative journeys: submit/track, clerk verification, approval, complaint, offline/reconnect.
- Test with residents, operators, older users and disabled users; WCAG 2.2 AA, SUS target ≥80, record subgroup results.
- No public real-data mockups.

## Changelog

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
