# Regulatory traceability register

## Metadata

- Version: `v0.2.0`
- Last updated: `2026-12-05`
- Changeset: `Added instruments found by the legal desk research (UU 3/2024, PP 16/2026, Permenkomdigi 5/2025, decision 151/PUU-XXII/2024, Adminduk access, PP 17/2025, region codes), flagged rules issued under PP 43/2014 and an unverified PP 33/2026 (#86).`
- Tipe: `referensi`

Baseline sources R01–R06 are in [evidence](../research/evidence.md). Rows added on 2026-12-05 come from the [legal desk research](legal-desk-research.md), which gives the source link, status and verification level of each instrument. Controls are proposed, pending article-by-article legal sign-off, amendments, local Perdes/Perkada and controller authorization.

The [legal review worksheet](legal-review-worksheet.md) is the draft instrument for the legal officer's review of this register.

No real data is processed before a signed legal approval is recorded on [issue #2](https://github.com/ahliweb/awdesa/issues/2). Adding a row here is not an approval.

## Obligations, controls and gates

The Source column points to the desk research source table (DR row number) or to a baseline source (R01–R06).

| Obligation | Control/evidence | Gate | Source |
|---|---|---|---|
| UU Desa 6/2014 as amended by UU 6/2023 and UU 3/2024 (Art 86); PP 16/2026 (Art 164); Permendesa PDT 13/2025 SID | approved data dictionary, stewardship, interoperability with valid reference codes, SID access scoped to the local village community, statutory reporting | legal + product | R01, R02; DR 1–3 |
| UU PDP Arts 20, 34, 46, 53 as applicable; Art 53(1)(b) as read by decision 151/PUU-XXII/2024 | purpose/legal basis, DPIA, subject rights, retention, breach notification, DPO assessment | controller/privacy | R03; DR 4–6 |
| PP 71/2019 Art 20; Permenkomdigi 5/2025 (Arts 4, 64, 87–90, 94–97) | PSE registration before use, data classification, location in the national data centre and/or the institution, encryption at rest, registered cloud; residency profile in [ADR-0002](../adr/0002-privacy-and-residency.md) | legal/infrastructure | R04; DR 8, 21 |
| UU 24/2013 Adminduk (Arts 79, 84, 86); Permendagri 102/2019 as amended by 17/2023 | no direct civil-registry access without an agreed channel; villages are not listed users, so the NIK verification channel is decided by legal | controller/privacy | DR 13–14 |
| PP 17/2025 child protection in electronic systems | child-protection assessment for any feature used by or about children | controller/privacy | DR 23 |
| UU Hak Cipta Arts 40–41 | independent code/requirements, provenance and asset licenses | legal/maintainer | R05; DR 9 |
| Kepmendagri 300.2.2-2138/2025 as amended by 300.2.2-2430/2025 (region codes) | reference-data policy: official annex, pinned version and source, no community coordinates (template audit Q5) | legal + product | DR 24 |
| Permendagri 20/2018 | approved financial publication and maker-checker, no unauthorized ledger replacement; status after PP 16/2026 pending legal reading | finance authority | R06; DR 10 |
| Permendagri 47/2016 village administration | statutory register books and exports; status after PP 16/2026 pending legal reading | legal + product | DR 19 |

## Pending legal reading

- **Rules issued under PP 43/2014.** PP 16/2026 revokes PP 43/2014 and its amendments (Art 187). Permendagri 20/2018 and 47/2016 were issued under it. The desk research found no transitional clause in PP 16/2026 that keeps them in force. The legal officer decides whether they still apply.
- **PP 33/2026 (UU PDP implementing regulation).** Reported by secondary sources only, with different dates; no official text was reachable. Unverified: do not rely on it until the signed copy is read (DR 7).
- **PDP agency.** Reported as not yet formed. The interim recipient for breach notices under UU PDP Art 46 needs a legal reading.

## Approval flow

```mermaid
flowchart LR
 S[Sources R01–R06\nand desk research] --> C[Proposed controls\nin this register]
 C --> L{Article-by-article\nlegal sign-off}
 L -->|Pending| X[No production\nuse of real data]
 L -->|Signed| G
 subgraph G[Gate owners]
  G1[Legal + product]
  G2[Controller / privacy]
  G3[Legal / infrastructure]
  G4[Legal / maintainer]
  G5[Finance authority]
 end
 G --> P[Production approval]
```

The diagram shows proposed controls derived from sources R01–R06 and the desk research waiting for legal sign-off and then for each gate owner before production approval.

## Additional candidates

UU 14/2008 KIP; UU 25/2009 services; UU 43/2009 archives; UU ITE as amended (latest UU 1/2024); Perpres 95/2018 SPBE; Perpres 39/2019 Satu Data; PP 11/2021 BUMDes; Permenkominfo 5/2020 as amended by 10/2021 (private-scope PSE, for marketplace and transaction adapters). Verify operative texts and applicability.

Not researched yet: sector rules for health, disability, poverty assistance, disaster, geospatial, land and government procurement, plus PP 61/2010 (KIP) and PP 28/2012 (archives).

## Cross-cutting rules

- Consent is not the default statutory basis.
- Controller and processor roles are contractual; no automatic higher-level individual access.
- No health, welfare, child or identity data before a lawful purpose and controls.
- Review reidentification and KIP before publication.
- Authoritative systems remain authoritative; integrations require agreements and an approved API.
- Statutory retention and rights exceptions, procurement, registration, transfers and subcontractors are reviewed before production.

## Changelog

### 2026-12-05 - v0.2.0

- Added obligations from the legal desk research: UU Desa as amended by UU 3/2024, PP 16/2026 and Permendesa PDT 13/2025; decision 151/PUU-XXII/2024 on UU PDP Art 53; Permenkomdigi 5/2025; Adminduk access with Permendagri 102/2019 as amended by 17/2023; PP 17/2025; the region-code decree with its amendment.
- Moved Permendagri 47/2016 from the candidates to the obligations and flagged it and Permendagri 20/2018 as pending legal reading after PP 16/2026.
- Added a pending-legal-reading section (PP 43/2014 successors, unverified PP 33/2026, PDP agency), a Source column, and the private-scope PSE rule to the candidates.
- No gate owner added or removed; no approval recorded (#86).

### 2026-12-04 - v0.1.1

- Linked the legal review worksheet. No change to the obligations, controls or gates.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
