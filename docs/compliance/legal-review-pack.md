# Legal review pack — pre-review for the legal officer (AWDS-F02)

## Metadata

- Version: `v0.1.2`
- Last updated: `2026-12-05`
- Changeset: `Item 18 evidence lists the follow-up issues #95–#103 created for desk research gaps 2–12 (2026-12-05). Not a legal sign-off; legal columns stay empty.`
- Tipe: `referensi`

## What this is

The product owner asked on 2026-12-05 that the legal review of [issue #2](https://github.com/ahliweb/awdesa/issues/2) be carried as far as possible. This pack is the maintainer's pre-review, prepared with AI assistance. It gathers the evidence for each item of the [legal review worksheet](legal-review-worksheet.md) so that the legal officer can verify and sign in one pass.

It is not legal advice, fills none of the legal officer's columns and records no approval. The signature on #2 can only be given by a qualified legal officer; neither the maintainer, an AI agent nor a merge can give it. Until it is recorded, no real data is processed (fail closed).

## Inputs checked

- [Legal desk research](legal-desk-research.md) v0.3.0 (rounds 1 to 3) and its source table (DR rows).
- [Regulatory register](regulatory.md) v0.2.0.
- [ADR-0002](../adr/0002-privacy-and-residency.md) v0.3.1, conditions C1–C5.
- [Template audit](../architecture/template-audit.md) Q1 and Q5, [ADR-0005](../adr/0005-template-initialization.md).
- Official texts re-read by the maintainer on 2026-12-05 in the BPK copy: Permenkomdigi 5/2025 Arts 3, 87, 96 and 97.

## Evidence map for the worksheet checklist

"Ready" means the evidence exists in the repository with official sources. "Partial" means a source is missing or was read only in part. The last column is what only the legal officer can decide.

| # | Item (short) | Evidence | Pre-check | Legal officer decides |
|---|---|---|---|---|
| 1 | Lawful basis, rights exceptions and integration authority per purpose | Desk research, candidate lawful bases (10 groups); UU PDP Arts 15, 20 | Partial: candidates only; sector statutes not researched (DR gap 9) | The basis for each worksheet row, and which rows wait |
| 2 | Roles, residency and retention traceable to articles | Desk research PSE section; ADR-0002; Permenkomdigi Arts 87, 94(3), 96 | Partial: no fixed retention period found; district role open | Controller per purpose; retention source per data category |
| 3 | Fail closed without sign-off | Worksheet fail-closed statement; register; AGENTS rule 7 | Ready | Confirm the statement |
| 4 | Articles and local authority, Perdes/Perkada, amendments | Register v0.2.0 with 2024–2026 instruments | Partial: no Perdes or Perkada collected; Permendagri 20/2018 and 47/2016 status open | Whether the two rules still apply; which local acts are needed |
| 5 | PSE classification | Desk research PSE section; Permenkomdigi Arts 1(28), 3, 4 | Ready as candidate: each Pemerintah Desa is a public-scope PSE | Confirm; Institusi route (DR gap 12) |
| 6 | DPIA scope | UU PDP Art 34; privacy and threat model | Partial: PP 33/2026 rules not read (see round 3) | DPIA triggers per module |
| 7 | Residency and retention | ADR-0002 v0.3.0, C1–C5; Permenkomdigi Arts 87, 90, 96 | Ready as candidate; C1 and C3 not met | Confirm the reading and the conditions |
| 8 | Procurement | Register cross-cutting rules | Not researched (DR gap 9) | Which procurement rules apply to a village buying the service |
| 9 | Rights exceptions | UU PDP Art 15 | Partial: listed, not mapped per purpose | Exceptions per purpose |
| 10 | Control and gate owner per obligation | Register obligations table (9 rows) | Ready: each row has a control and a gate owner | Confirm each owner |
| 11 | Additional candidates verified | Desk research rows 11, 12, 15–18, 20, 22 | Partial: UU ITE and Permenkominfo 10/2021 read only in part | Applicability of each |
| 12 | Consent not the default basis | Register cross-cutting rule; UU PDP Art 20(2) | Ready | Confirm |
| 13 | Roles contractual; no automatic higher-level access | Register cross-cutting rule; UU PDP Art 51 | Ready | Confirm |
| 14 | No health, welfare, child or identity data before purpose and controls | Register; UU PDP Art 4(2); PP 17/2025 Art 2 | Ready | Confirm |
| 15 | Reidentification and KIP before publication | UU 14/2008 Arts 2, 17(h) | Partial: whether a Pemerintah Desa is a public body is open | Public-body status |
| 16 | Authoritative systems stay authoritative | Register; Permendagri 102/2019 Art 4(2) | Partial: villages are not listed users; 17/2023 read only in part | NIK verification channel (DR gap 7) |
| 17 | Retention, rights, procurement, registration, transfers and subcontractors before production | Register cross-cutting rules | Partial: depends on items 2, 8, 9 | Confirm as a production precondition |
| 18 | Gaps become follow-up issues | Desk research gaps 1–12; #86, #87 closed; #95–#103 open for gaps 2–12 | Ready | Whether the follow-ups are complete; add any new gap |
| 19 | Q1: MIT template code in the AGPL-3.0-only product | Desk research Q1 section; FSF list (DR 25); template audit Q1 | Ready as candidate: compatible if MIT notices are kept | Confirm or require changes |
| 20 | Q5: region-code source | Desk research Q5 section; owner chose the official annex only (2026-12-05) | Ready on the product side; no official dataset or API found | Whether the official annex with checksum is sufficient |

Of the 20 items, 6 are ready for confirmation (3, 10, 12, 13, 14, 18), 4 are ready as candidates that need a legal reading (5, 7, 19, 20), 9 are partial and 1 is not researched (8). Items 19 and 20 are the ones that unblock gate 9 for [#3](https://github.com/ahliweb/awdesa/issues/3).

## Check of conditions C1–C5 (ADR-0002)

Each condition was compared with the official text in the BPK copy of Permenkomdigi 5/2025 on 2026-12-05.

| # | Condition | Article text found | Pre-check |
|---|---|---|---|
| C1 | AhliWeb registered as a third-party cloud provider before it holds open or restricted data | Art 87(4): PDN service includes third-party services involved in the PDN. Art 96(4): third-party cloud must be registered with the ministry. Art 97(1): the minister publishes the list | Consistent with the text. Not met: no Art 97 list or requirements published (round 3); candidate route in desk research round 3 |
| C2 | Closed data never on AhliWeb servers | Art 87(5): closed data in government data-centre facilities or the Instansi's own computing centre | Consistent with the text. Design constraint |
| C3 | Institusi only by designating regulation | Art 3(3): Institusi holds a private-scope PSE registration, is an Indonesian legal entity, has a data centre in Indonesia. Art 3(4): appointment is an assignment by regulation | Consistent with the text. Not met |
| C4 | Each village registers as public-scope PSE and classifies data | Art 4 (registration); Art 64 (classification); Art 96(7) (classification before using a third party) | Consistent with the text. Per deployment |
| C5 | Legal officer confirms | Not an article: AGENTS rule 7 and issue #2 | Open: only the legal officer can close it |

No condition was found to be wider or narrower than the article it cites.

## Register and desk research consistency

Every DR row cited by the register was checked against the desk research source table.

| Register obligation | DR rows | Verification level in DR | Finding |
|---|---|---|---|
| UU Desa, PP 16/2026, Permendesa 13/2025 | 1–3 | Yes | Consistent |
| UU PDP Arts 20, 34, 46, 53 and decision 151/PUU-XXII/2024 | 4–6 | Yes | Consistent |
| PP 71/2019, Permenkomdigi 5/2025 (Arts 4, 64, 87–90, 94–97) | 8, 21 | Yes | Arts 94–95 are cited by the register; the desk research reads Art 94(3) only. Art 95 is not read |
| Adminduk, Permendagri 102/2019 with 17/2023 | 13–14 | Yes; Partial | 17/2023 read only in title and heading |
| PP 17/2025 | 23 | Partial | Only Art 2 read |
| UU Hak Cipta Arts 40–41 | 9 | Yes | Consistent |
| Region-code decrees | 24 | Yes | Consistent |
| Permendagri 20/2018 | 10 | Yes | Status after PP 16/2026 for the legal officer |
| Permendagri 47/2016 | 19 | Partial | Current status not checked on BPK |

One wording issue is listed for the legal officer: the register cites Permenkomdigi Arts 94–95, of which Art 95 has not been read.

## Open uncertainties the pre-review cannot close

- Sector statutes (health, disability, poverty assistance, disaster, geospatial, land, procurement) were not researched.
- No Perdes or Perkada was collected; they differ per village and district.
- Retention periods per data category: no fixed period was found; the data-owning institution and the archive retention schedule set them.
- The status of Permendagri 20/2018 and 47/2016 after PP 16/2026 needs a legal reading.
- PP 33/2026: reported by a DPR news item but absent from official databases; its articles cannot be cited. The PDP agency is not formed, so the interim recipient of breach notices (UU PDP Art 46) needs a legal reading.

## Owner endorsement

On 2026-12-05 the product owner endorsed this pre-review and conditions C1–C5 in the standard choice dialog (option "owner endorsement", recorded on issue #2). The endorsement is not a legal sign-off. The worksheet columns, items 19 and 20, and the decision record stay empty until the legal officer signs.

## How to sign

1. The legal officer reads the worksheet, this pack and the desk research, and checks the cited official texts.
2. The legal officer fills the worksheet columns from "Lawful basis" to "Legal officer notes", the Decision, Reviewer and Date of each checklist item, and the decision record. This is done in a pull request reviewed by the legal officer, or in the approval comment itself.
3. The legal officer posts a sanitized approval comment on issue #2 using the template below. No personal data, no private documents.
4. After the comment, the maintainer opens follow-up issues for the gaps, updates the status page and removes `status:diblokir` from #2. Items 19 and 20 then let gate 9 for #3 run.

Template for the approval comment (the legal officer fills the brackets):

```text
Legal review of AWDS-F02 — [approved | approved with conditions | not approved]
Reviewer: [name and role, or role only if the name must stay private]
Date: [YYYY-MM-DD]
Scope reviewed: worksheet v[x], register v[x], desk research v[x], ADR-0002 v[x]
Items 1–20: [decided as in the worksheet PR #___ | listed below]
Item 19 (Q1, MIT in AGPL-3.0-only): [decision]
Item 20 (Q5, region-code source): [decision]
ADR-0002 conditions C1–C5: [confirmed | changed as follows]
Conditions and gaps: [list]
Real data allowed: [no | only for: ...]
```

## Changelog

### 2026-12-05 - v0.1.2

- Item 18 evidence now lists follow-up issues #95–#103 (gaps 2–12). Not a legal sign-off.

### 2026-12-05 - v0.1.1

- Recorded the owner's endorsement of this pre-review and of C1–C5 (2026-12-05). Not a legal sign-off.

### 2026-12-05 - v0.1.0

- New pre-review pack for issue #2: evidence map for the 20 worksheet items, C1–C5 check against the official text, register-to-research consistency check, open uncertainties and a signing template. Records no approval.
