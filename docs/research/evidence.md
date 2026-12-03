# Evidence register — 2026-12-03

## Metadata

- Version: `v0.1.1`
- Last updated: `2026-12-04`
- Changeset: `R04 (PP 71/2019) now links the official BPK database page; the previous link failed TLS verification (#71).`
- Tipe: `referensi`

Independent research based on public regulations, open standards, official technical documentation and public-sector design principles. Reference identity and relevance were reviewed for planning; full legal and technical conformance remains pending.

## Source register

| ID | Primary source | Implication |
|---|---|---|
| R01 | [UU 3/2024](https://peraturan.bpk.go.id/Details/283617/uu-no-3-tahun-2024) | village authority and information |
| R02 | [Permendesa PDT 13/2025](https://peraturan.bpk.go.id/Details/342744/permendesa-pdt-kemendesa-pdt-no-13-tahun-2025) | SID interoperability/data governance |
| R03 | [UU PDP](https://jdih.dpr.go.id/setjen/detail-dokumen/tipe/uu/id/1814) | lawful basis, minimization, rights |
| R04 | [PP 71/2019](https://peraturan.bpk.go.id/Details/122030/pp-no-71-tahun-2019) | public data location/continuity |
| R05 | [UU Hak Cipta](https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014) | provenance and independent work |
| R06 | [Permendagri 20/2018](https://peraturan.bpk.go.id/Details/139714/permendagri-no-20-tahun-2018) | financial transparency |
| R07 | [OECD Digital Government Framework 2020](https://www.oecd.org/en/publications/the-oecd-digital-government-policy-framework_f64fed2a-en.html) | user-driven, data-driven, digital by design |
| R08 | [OECD Digital Government Outlook 2026](https://www.oecd.org/en/publications/digital-government-outlook_0496b2bc-en.html) | service governance |
| R09 | [World Bank GTMI 2025](https://www.worldbank.org/en/programs/govtech/gtmi-2025-update) | systems, services, citizen engagement |
| R10 | [GNU AGPL](https://www.gnu.org/licenses/agpl-3.0.html) | source offer and notices |
| R11 | [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) | secure SDLC |
| R12 | [OWASP ASVS](https://asvs.owasp.org/) | application verification |
| R13 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | accessibility |
| R14 | [ISO/IEC 27701](https://www.iso.org/standard/27701) | privacy management |
| R15 | [OpenChain](https://openchainproject.org/get-started) | OSS assurance |
| R16 | [AWCMS](https://github.com/ahliweb/awcms), [AWCMS-ONE](https://github.com/ahliweb/awcms-one), [AWCMS-Astro](https://github.com/ahliweb/awcms-astro) | public MIT code foundations; pin and audit before import |

## Traceability method

```mermaid
flowchart LR
 A[Requirement] --> B[Trace to source\nor sanitized user research]
 B --> C[Classify:\nmandatory or proposed]
 C --> D[Document tradeoffs]
 D --> E[Design independent tests]
 E --> F[Retain evidence]
```

The diagram shows the steps each requirement follows from tracing to a source through classification, tradeoff documentation and independent tests to retained evidence.

## Public service design references

Compare public service design patterns from these sources without copying implementation:

- https://design-system.service.gov.uk/
- https://designsystem.digital.gov/
- https://egramswaraj.gov.in/
- https://www.ria.ee/en
- https://www.worldbank.org/en/programs/govtech

User research and legal article mapping remain open.

## Changelog

### 2026-12-04 - v0.1.1

- R04 link replaced with the official BPK page for PP 71/2019; the previous host failed TLS verification (#71).

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
