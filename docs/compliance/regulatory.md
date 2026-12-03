# Regulatory traceability register

## Metadata

- Version: `v0.1.1`
- Last updated: `2026-12-04`
- Changeset: `Linked the legal review worksheet used for the AWDS-F02 review (issue #2). No change to the obligations, controls or gates.`
- Tipe: `referensi`

Baseline sources R01–R06 are in [evidence](../research/evidence.md). Controls are proposed, pending article-by-article legal sign-off, amendments, local Perdes/Perkada and controller authorization.

The [legal review worksheet](legal-review-worksheet.md) is the draft instrument for the legal officer's review of this register.

## Obligations, controls and gates

| Obligation | Control/evidence | Gate |
|---|---|---|
| UU Desa / Permendesa SID | approved data dictionary, stewardship, interoperability and statutory reporting | legal + product |
| UU PDP Arts 20,34,46,53 as applicable | purpose/legal basis, DPIA, subject rights, retention, breach notification, DPO assessment | controller/privacy |
| PP 71/2019 Art 20 | PSE classification, Indonesian processing/storage/backup for public scope unless lawful exception; continuity and supplier inventory | legal/infrastructure |
| UU Hak Cipta Arts 40–41 | independent code/requirements, provenance and asset licenses | legal/maintainer |
| Permendagri 20/2018 | approved financial publication and maker-checker, no unauthorized ledger replacement | finance authority |

## Approval flow

```mermaid
flowchart LR
 S[Sources R01–R06] --> C[Proposed controls\nin this register]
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

The diagram shows proposed controls derived from sources R01–R06 waiting for legal sign-off and then for each gate owner before production approval.

## Additional candidates

UU 14/2008 KIP; UU 25/2009 services; UU 24/2013 Adminduk; UU 43/2009 archives; UU ITE as amended; Perpres 95/2018 SPBE; Perpres 39/2019 Satu Data; Permendagri 47/2016; PP 11/2021 BUMDes. Verify operative texts and applicability.

## Cross-cutting rules

- Consent is not the default statutory basis.
- Controller and processor roles are contractual; no automatic higher-level individual access.
- No health, welfare, child or identity data before a lawful purpose and controls.
- Review reidentification and KIP before publication.
- Authoritative systems remain authoritative; integrations require agreements and an approved API.
- Statutory retention and rights exceptions, procurement, registration, transfers and subcontractors are reviewed before production.

## Changelog

### 2026-12-04 - v0.1.1

- Linked the legal review worksheet. No change to the obligations, controls or gates.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
