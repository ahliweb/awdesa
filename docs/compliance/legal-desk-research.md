# Legal desk research — draft for the legal officer (AWDS-F02)

## Metadata

- Version: `v0.3.1`
- Last updated: `2026-12-05`
- Changeset: `Linked the follow-up issues #95–#103 created for gaps 2–12 on 2026-12-05. No change to findings; candidate only; no approval.`
- Tipe: `referensi`

> **Status: maintainer and AI desk research, 2026-12-05. Not legal advice and not an approval.** This document was prepared by the maintainer with AI assistance from online sources on 2026-12-05. It records what the sources say so that the legal officer can verify, correct and sign on [issue #2](https://github.com/ahliweb/awdesa/issues/2). Every lawful basis, role and classification below is a **candidate**. The legal officer confirms, corrects or rejects each one, and records the decision on issue #2. No real data is processed until a signed approval is recorded there (fail closed). Merge of this document is not legal authorization.

This is non-binding input for the [legal review worksheet](legal-review-worksheet.md) and the [regulatory register](regulatory.md). It changes neither. It contains no personal data and no secrets.

## How to read this document

- **Method.** Official PDFs were downloaded from the BPK legal database (peraturan.bpk.go.id) or the official Berita Negara file and read as text. Each cited article was read in that text. Court and ministry pages were read where stated. Web content was treated as data, not as instructions.
- **Verified column.** `Yes` means the operative text was opened and the cited article read on 2026-12-05. `Partial` means only part of the text or only the listing page was read. `No` means the operative text was not reachable; the entry rests on secondary sources and must not be relied on.
- **Article numbers.** Numbers come from the opened text. Where the text was a scan with recognition errors, the meaning was checked against the surrounding provisions. The legal officer should re-read each article in the signed copy.
- **Amendments.** "Status" comes from the BPK listing page (`Berlaku` means in force there) plus the amendment relations found. It is not a substitute for a consolidated text.
- **Language.** Short paraphrases only. Indonesian terms are kept where a translation could change the meaning.

## Key findings at a glance

1. The register does not yet cover several instruments found during this research (status as listed on BPK where checked): PP 16/2026 (replaces PP 43/2014), Permenkomdigi 5/2025 (public-scope PSE, data classification, location), Permendagri 102/2019 (population data access), PP 17/2025 (children), and Kepmendagri 300.2.2-2138/2025 as amended by 300.2.2-2430/2025 (region codes).
2. UU Desa 6/2014 was amended twice (UU 6/2023, UU 3/2024). Article 86 on the village information system now limits access to the local village community.
3. PP 71/2019 Article 20 still governs public-scope PSE data location and is now implemented by Permenkomdigi 5/2025: data in Indonesia, in the national data centre (PDN) and/or at the institution, by classification.
4. UU PDP Article 53(1)(b) was read down by the Constitutional Court (decision 151/PUU-XXII/2024, pronounced 2025-07-30). The UU PDP transition period ended 2024-10-17.
5. PP 33/2026 (UU PDP implementing regulation) is reported by secondary sources, but no official text was reachable in round 2 either. Not verified. The PDP agency under UU PDP Art 58 is reported as not yet formed; a draft Perpres was reported as submitted to the President on 2026-11-05. Not verified from an official source.
6. Permendagri 20/2018 and 47/2016 were issued under PP 43/2014, which PP 16/2026 Art 187 revokes. Round 2 read the transitional and closing articles (Arts 183-188): none keeps implementing ministerial rules in force. Their continued application needs a legal reading.
7. Q1: MIT code inside an AGPL-3.0-only product is described by the FSF as GPL-compatible; round 2 read this on gnu.org itself. AGPL section 13 adds a source-offer duty for modified versions run as a network service.
8. Q5: The decree exists and is public (annex PDF). It was amended on 2025-06-23. Round 2 found an official lookup application behind a login and a lookup-only BPS relation tool, but no open dataset or API. The community dataset also takes coordinates from a commercial map service.
9. Round 2 (see the section "Verification pass 2026-12-05 (round 2)"): Permenkomdigi 5/2025 Art 3(3)-(4) limits an appointed "Institusi" to a body designated by a regulation. No published list of registered third-party cloud providers was found.
10. Round 3 (see the section "Verification pass 2026-12-05 (round 3)"): official databases still carry no PP 33/2026 text, and no PDP agency Perpres was found. The ministry's 2026 decree and regulation lists show no Art 97 provider list or requirements, so the Art 102(a) clock has, on this evidence, not started.

## Source verification

Rows 1 to 9 cover the sources registered in the [worksheet](legal-review-worksheet.md) and the [register](regulatory.md). Rows 10 to 20 are the additional candidates. Rows marked "added" are not in the register and were found during this research. Rows 25 to 29 were added in round 2. Round 3 updated rows 6, 7, 22 and 26 and added row 30.

| # | Instrument | Status and amendments found | What the cited article says (paraphrase) | URL | Verified |
|---|---|---|---|---|---|
| 1 | UU 6/2014 Desa (as amended by UU 6/2023 and UU 3/2024) | BPK: Berlaku. UU 3/2024 (2024-04-25) is the second amendment; it changed Art 86 and others. | Art 86 as amended: SID developed by government and regional government, managed by Pemerintah Desa, accessible to the local village community. Art 24 lists openness as a principle. | [UU 6/2014](https://peraturan.bpk.go.id/Details/38582/uu-no-6-tahun-2014); [UU 3/2024](https://peraturan.bpk.go.id/Details/283617/uu-no-3-tahun-2024) | Yes |
| 2 | PP 16/2026 on UU Desa implementation (added) | BPK: Berlaku. Set and promulgated 2026-03-27; revokes PP 43/2014 and its amendments (Art 187). Arts 183-188 read in round 2. | Art 164: interconnected SID; Pemerintah Desa manages SID. Arts 183-185 are transitional for officials, income and cooperation; none keeps old implementing rules. | [PP 16/2026](https://peraturan.bpk.go.id/Details/349409/pp-no-16-tahun-2026) | Yes |
| 3 | Permendesa PDT 13/2025 SID guidelines | BPK: Berlaku. Set 2025-11-28; BPK lists promulgation 2025-12-04. Revokes SID provisions of Permendesa PDTT 21/2020 (Art 185). | Art 24: servers provided by district/city; ministry uses PDN. Art 93: interoperable data with valid reference codes. Arts 103-105: personal data not openly spread; complaints. | [Permendesa 13/2025](https://peraturan.bpk.go.id/Details/342744/permendesa-pdt-kemendesa-pdt-no-13-tahun-2025) | Yes |
| 4 | UU PDP 27/2022, Arts 20, 34 | BPK: Berlaku (set 2022-10-17). Transition period of Art 74 ended 2024-10-17. Art 53(1)(b) read down (row 6). | Art 20(2): six bases (consent, contract, legal duty, vital interest, public-interest/public-service/authority task, legitimate interest). Art 34: DPIA for high risk, triggers listed in Art 34(2). | [UU PDP](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022) | Yes |
| 5 | UU PDP Arts 46, 15, 51, 56 | Same instrument. | Art 46: breach notice within 3x24 hours to subject and the agency. Art 15: listed rights exceptions. Art 51: processor acts on controller order. Art 56: transfer abroad tests. | [UU PDP](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022) | Yes |
| 6 | UU PDP Art 53 and Constitutional Court decision 151/PUU-XXII/2024 (added) | Decision decided 2025-07-16, pronounced 2025-07-30; ruling re-read in round 3. | Art 53(1): appoint a data-protection officer when processing for public service, or regular large-scale monitoring, or large-scale specific data. The Court granted the petition in full: "dan" in letter b is conditionally unconstitutional unless read as "dan/atau". | [Decision text](https://peraturan.bpk.go.id/DownloadUjiMateri/218/putusan_mkri_151_PUU-XXII_2024.pdf) | Yes |
| 7 | PP 33/2026 implementing UU PDP (added) | Round 3: a DPR news item (2026-11-04) reportedly names it; BPK lists 2026 PPs only up to No. 31. Dates (2026-07-16; in force 2027-01-16) are secondary only. | Not read. Reported to cover DPIA, officers, transfers and sanctions. Treat as unknown until the signed copy is read. | [Database listing](https://www.hukumonline.com/pusatdata/detail/lt6a9164bf1e96a/peraturan-pemerintah-nomor-33-tahun-2026/); [BPK 2026 PP list](https://peraturan.bpk.go.id/Search?jenis=10&tahun=2026) | No |
| 8 | PP 71/2019 Art 20 and related | BPK: Berlaku. Revokes PP 82/2012. No amendment listed. | Art 20(2): public-scope PSE manages, processes, stores in Indonesia. Art 20(3): abroad only if storage technology is unavailable at home. Art 20(6)-(7): classify data when using third parties. | [PP 71/2019](https://peraturan.bpk.go.id/Details/122030/pp-no-71-tahun-2019) | Yes |
| 9 | UU Hak Cipta 28/2014 Arts 40-42 | BPK: Berlaku. No amendment listed. | Art 40(1): computer programs, databases, data compilations and maps are protected works. Art 41(b): ideas, systems, methods and data are not. Art 42(b): no copyright in laws and regulations. | [UU 28/2014](https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014) | Yes |
| 10 | Permendagri 20/2018 village finance | BPK: Berlaku; amends Permendagri 113/2014. Issued under PP 43/2014 (now revoked by PP 16/2026); round 2 confirmed that PP 16/2026 Arts 183-188 keep no such rule. | Art 2(1): transparent, accountable, participatory. Art 39(1): APBDes information to the community through information media. Art 72(1): reports informed to the community. | [Permendagri 20/2018](https://peraturan.bpk.go.id/Details/139714/permendagri-no-20-tahun-2018) | Yes |
| 11 | UU 14/2008 KIP | BPK: Berlaku. | Art 1(3): public body includes executive bodies funded by state or regional budget. Art 2: open by default, strict exceptions, consequence test. Art 17(h): exception for personal secrets. | [UU 14/2008](https://peraturan.bpk.go.id/Details/39047/uu-no-14-tahun-2008) | Yes |
| 12 | UU 25/2009 public services | BPK: Berlaku. | Art 23(4): providers manage a service information system (profile, standard, notice, complaint handling, performance). Art 36: complaint facilities and follow-up duties. | [UU 25/2009](https://peraturan.bpk.go.id/Details/38748/uu-no-25-tahun-2009) | Yes |
| 13 | UU 24/2013 amending UU 23/2006 Adminduk | BPK: Berlaku. Read the amending text, not a consolidated one. | Art 79: individual data and documents kept confidential by the State; minister grants access. Art 84: protected data (disability, biometrics, signature, others). Art 86: access limited to listed officers. | [UU 24/2013](https://peraturan.bpk.go.id/Details/38985/uu-no-24-tahun-2013) | Yes |
| 14 | Permendagri 102/2019 as amended by 17/2023 (added) | 102/2019 implements Arts 79 and 86 of UU 24/2013. 17/2023 amends it; only its title and heading were read. | Art 4(2): users are state institutions, ministries and agencies, Indonesian legal entities, regional apparatus. Villages are not listed. Access follows a cooperation agreement (Arts 7-8). | [102/2019](https://peraturan.bpk.go.id/Download/129860/Permendagri%20102%20Tahun%202019.pdf); [17/2023](https://peraturan.bpk.go.id/Download/339460/Permendagri%20Nomor%2017%20Tahun%202023.pdf) | Partial |
| 15 | UU 43/2009 archives | BPK: Berlaku. | Art 1(22): retention schedule (JRA). Art 24(4)(b): district archive manages static archives from villages. Arts 40-41: dynamic archives need a reliable, systematic system. | [UU 43/2009](https://peraturan.bpk.go.id/Details/38788/uu-no-43-tahun-2009) | Yes |
| 16 | UU ITE 11/2008 as amended by UU 19/2016 and UU 1/2024 | UU 1/2024 (in force 2024-01-02) is the second amendment; BPK: Berlaku. Original and 2016 texts not opened. | UU 1/2024 Art 5: electronic documents are valid evidence. Art 13: certification providers must be Indonesian entities (with exception). Art 13A: e-signature and e-seal services. Art 16A: child protection. | [UU 1/2024](https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024) | Partial |
| 17 | Perpres 95/2018 SPBE | BPK: Berlaku. | Art 30: central and regional governments use the national data centre. Terms cover central agencies and regional governments; no mention of villages found. | [Perpres 95/2018](https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018) | Yes |
| 18 | Perpres 39/2019 Satu Data | BPK: Berlaku. | Art 10: data producers must use reference codes and master data agreed in the central forum and fixed by the data sponsor or steering council. Art 2: scope is central and regional agencies. | [Perpres 39/2019](https://peraturan.bpk.go.id/Details/108813/perpres-no-39-tahun-2019) | Yes |
| 19 | Permendagri 47/2016 village administration | Official Berita Negara 1100/2016 (set 2016-07-11). Current status not checked; parent PP 43/2014 is revoked and PP 16/2026 keeps no such rule. | Art 4: record keeping in village register books. Art 6: population registers (main book, movements, summary, temporary residents, ID and family card books). | [BN 1100/2016](https://peraturan.go.id/files/bn1100-2016.pdf) | Partial |
| 20 | PP 11/2021 BUM Desa | BPK: Berlaku. No amendment listed. | Arts 1-2: a BUM Desa is a legal entity; two types, BUM Desa and joint BUM Desa. | [PP 11/2021](https://peraturan.bpk.go.id/Details/161841/pp-no-11-tahun-2021) | Yes |
| 21 | Permenkomdigi 5/2025 public-scope PSE (added) | BPK: Berlaku. Set 2025-03-18, promulgated and in force 2025-03-25 (BN 225/2025); 92 pages; revokes Permenkominfo 5/2015 and 10/2015. Round 2 read the PDF. | Art 1(28), Art 3(3)-(4), Arts 87-90, 96-97 and 101-102 read in round 2; see the round 2 section. Art 4: register; Art 64: classify. | [Permenkomdigi 5/2025](https://peraturan.bpk.go.id/Details/317335) | Yes |
| 22 | Permenkominfo 5/2020 as amended by 10/2021 (added) | BPK: Berlaku; 10/2021 amends it. | Art 2: private-scope PSE must register. Art 1(10): a cloud provider (Penyelenggara Komputasi Awan) is a private-scope PSE. Round 3 opened 10/2021 for the route in the round 3 section. | [5/2020](https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020); [10/2021](https://peraturan.bpk.go.id/Details/203121/permenkominfo-no-10-tahun-2021) | Partial |
| 23 | PP 17/2025 children in electronic systems (added) | In force from 2025-03-27; implements UU ITE Arts 16A-16B. | Art 2: electronic system providers must protect children who use or access the system. Only Art 2 was read. | [PP 17/2025](https://peraturan.bpk.go.id/Details/316698/pp-no-17-tahun-2025) | Partial |
| 24 | Kepmendagri 300.2.2-2138/2025 and 300.2.2-2430/2025 (added) | BPK: Berlaku. 2138 set 2025-04-25; amended by 2430 (2025-06-23). | See the Q5 section. | [2138](https://peraturan.bpk.go.id/Details/322942/keputusan-mendagri-no-nomor-30022-2138-tahun); [2430](https://peraturan.bpk.go.id/Details/322912/keputusan-mendagri-no-30022-2430-tahun-2025) | Yes |
| 25 | FSF license list (added in round 2) | Page on gnu.org, fetched 2026-12-05. | Expat License: "a lax, permissive non-copyleft free software license, compatible with the GNU GPL". The page calls the name "MIT License" ambiguous and discourages it. | [FSF list](https://www.gnu.org/licenses/license-list.html) | Yes |
| 26 | PDP agency under UU PDP Art 58 (added in round 2) | No Perpres text found; round 3 checked the BPK 2026 Perpres list (Nos. 1–46, with gaps). Reports up to 2026-11-06: draft at the President, agency not formed. | Official sources were not reachable (the Constitutional Court news pages returned 403). See the round 2 section. | [Katadata, 2026-11-05](https://katadata.co.id/digital/teknologi/6aec368e80c97/komdigi-perpres-lembaga-pengawas-pdp-masuk-tahap-final) | No |
| 27 | Kemendagri region-code application (added in round 2) | Linked from the Bina Adwil site as "Kode Data Wilayah". Only a login page was visible. | No dataset, API, version or licence statement visible without logging in. No login was attempted. | [Kode Wilayah app](https://kodewilayah.kemendagri.go.id/) | Partial |
| 28 | BPS "Kode Relasi" tool (added in round 2) | Search tool linking BPS and Kemendagri (PUM) region codes by level and period. | Lookup only; no download or API option was visible. The periods offered were not shown. | [Kode Relasi](https://sig.bps.go.id/kode-relasi) | Partial |
| 29 | Satu Data Indonesia catalogue (added in round 2) | Searched "kode wilayah" on data.go.id, page 1 of 5. | Local and one national-agency dataset of codes; no Kemendagri national dataset for the 2025 decree on page 1. | [data.go.id search](https://data.go.id/dataset?q=kode+wilayah) | Partial |
| 30 | Komdigi legal database, 2026 decrees and regulations (added in round 3) | JDIH Komdigi lists read 2026-12-05: 14 ministerial decrees and regulations Nos. 1–14 for 2026. | None concerns the Art 97 list or provider requirements. The decree category may be incomplete, so this is "not found", not proof of absence. | [Kepmen 2026](https://jdih.komdigi.go.id/produk_hukum/kategori/21/2026); [Permen 2026](https://jdih.komdigi.go.id/produk_hukum/kategori/22/2026) | Partial |

## Candidate lawful bases by purpose group

All rows are **Candidate — legal officer to confirm**. The purposes are those of the worksheet table; module IDs refer to the [module catalog](../product/modules.md).

Common premises, each a candidate:

- **Controller.** UU PDP Art 19 lists a public body as a possible controller. Permendesa 13/2025 Art 104(1) gives the Pemerintah Desa authority to process personal data in SID under the PDP rules. So the Pemerintah Desa is the controller candidate for each village.
- **Processor.** The platform operator acts as processor on the controller's written instruction; the controller stays responsible, and a sub-processor needs the controller's written consent (UU PDP Art 51(1), (3), (5)). The roles must be set by contract.
- **Consent.** UU PDP Art 20(2) lists consent as one of six equal bases. The [register](regulatory.md) says consent is not the default. Consent is only a candidate where a person opts in freely.
- **DPIA triggers.** UU PDP Art 34(2) names specific data, large scale, data matching and rights-limiting processing. "Specific" data in Art 4(2) includes health, biometrics, genetic data, criminal records, children's data and personal financial data.
- **Rights exceptions.** UU PDP Art 15 allows exceptions for listed interests, including public interest in state administration and statistics, only to apply a statute (Art 15(2)).
- **Location and retention.** For public-scope PSE, see the PSE section. Retention is set by the data-owning institution (Permenkomdigi 5/2025 Art 94(3)) and by the archive retention schedule (UU 43/2009 Art 1(22)). No fixed retention period was found for any group.

| Group (modules) | Candidate Art 20(2) basis | Supporting instrument | Controller and processor | Residency, retention and notes | Open questions | Status |
|---|---|---|---|---|---|---|
| 1. Population registry and statutory registers (M03, M05) | (c) legal duty and (e) public task | UU Desa Art 86; Permendagri 47/2016 Art 6; PP 16/2026 Art 164; UU 24/2013 Arts 79, 84, 86 | Pemerintah Desa / operator | Authoritative civil data stays with Dukcapil. Disability, biometric and signature data are protected data (UU 24/2013 Art 84) and "specific" (UU PDP Art 4). | How does a village register relate to Dukcapil data? Villages are not listed users in Permendagri 102/2019 Art 4. | Candidate — legal officer to confirm |
| 2. Organization, officials, governance, projects, budget, assets (M02, M04, M06, M08, M15, M16, M31-M33) | (e) public task; (c) legal duty | UU Desa Arts 24, 82(4); Permendagri 20/2018 Arts 2, 39 | Pemerintah Desa / operator | Procurement and bids are outside this research. Officials are data subjects. | Status of Permendagri 20/2018 after PP 16/2026. Procurement rules not researched. | Candidate — legal officer to confirm |
| 3. Citizen services, requests, e-signature, correspondence (M07, M09-M12) | (e) public service; (c) legal duty; (b) where a person asks to start a service | UU 25/2009 Art 23(4); UU ITE (UU 1/2024) Arts 5, 13, 13A; Permendesa 13/2025 Arts 100-101 | Pemerintah Desa / operator; e-signature provider as sub-processor | Certified e-signature supports integrity and non-repudiation (Permendesa Arts 100-101). Letters are archives (UU 43/2009). | Is the e-signature provider an Indonesian certification entity (UU 1/2024 Art 13(3))? Retention per letter type. | Candidate — legal officer to confirm |
| 4. Complaints, queue, participation, notifications (M13, M14, M17, M38) | (e) public service; (a) consent for optional notifications | UU 25/2009 Art 36; Permendesa 13/2025 Art 105 | Pemerintah Desa / operator | Permendesa Art 105: personal-data complaints handled confidentially; report to the district within 14 working days. | Confidential complaints and retention. Is consent valid for subscriptions (UU PDP Art 22)? | Candidate — legal officer to confirm |
| 5. Social assistance and welfare (M20, M21, M23) | (e) public task, only with a statute or decree naming the programme | UU PDP Arts 4(2), 34; Permendesa 13/2025 Arts 103-104 | Pemerintah Desa, possibly with district/ministry as joint party / operator | Module M21 stays disabled until basis and DPIA are approved. Vulnerability data may be "specific". | Which statute or decree authorizes each programme? Joint controllership with the district. | Candidate — legal officer to confirm |
| 6. Health aggregates and indicators (M24-M26, M18, M39) | (e) public task for aggregates; none until authorized for individual data | UU PDP Arts 4(2)(a), 15(1)(e) | Pemerintah Desa, health service / operator | Small cells suppressed. Health-sector statutes were not researched. | Reidentification review; health-sector authority; whether aggregates are personal data. | Candidate — legal officer to confirm |
| 7. Public information, website, KIP, budget publication (M01, M37) | (e) public task; (c) legal duty to inform | UU 14/2008 Arts 1(3), 2, 17(h); UU Desa Art 82(4); Permendagri 20/2018 Art 39 | Pemerintah Desa / operator | Publish only approved content. Use the .desa.id domain (Permenkomdigi 5/2025 Arts 32(4), 34). | Is the Pemerintah Desa a "public body" under UU 14/2008? Personal secrets in published records. | Candidate — legal officer to confirm |
| 8. Economy, BUM Desa, MSME, marketplace (M22, M27-M30) | (a) consent for opt-in listings; (b) contract for transactions | PP 11/2021 Arts 1-2 | Each BUM Desa is its own legal entity, so a separate controller candidate / operator | Transaction adapters may create private-scope PSE duties (PSE section). Private contacts stay excluded. | Who is controller for marketplace users? Joint role of village and BUM Desa. | Candidate — legal officer to confirm |
| 9. GIS, land, disaster, infrastructure (M34-M36, M19) | (e) public task | PP 16/2026 Art 164(4); UU 4/2011 geospatial (cited in the recitals of Kepmendagri 300.2.2-2430, not opened) | Pemerintah Desa / operator | No household coordinates in public layers. Land records carry no title authority. Geospatial and disaster statutes not opened. | Authority for land and disaster data. Licence of base maps and boundaries (see Q5). | Candidate — legal officer to confirm |
| 10. Audit, backup, security, interoperability, AI (cross-cutting) | (c) legal duty for audit and security; (e) for exchange under an agreement | PP 71/2019 Art 22; Permendesa 13/2025 Arts 93-102; Permenkomdigi 5/2025 Arts 87-90 | Pemerintah Desa / operator | Audit trail is required (PP 71 Art 22). Data at rest stays encrypted (Permenkomdigi Art 90). Backups follow the same location rules. | Backup copies abroad? External AI with resident data stays off by default. Cooperation agreements for exchange. | Candidate — legal officer to confirm |

## PSE classification

Everything here is a candidate reading of the sources.

- **Public scope.** PP 71/2019 Art 2(3) and Art 1(5) make public-scope PSE the operation of an electronic system by a state institution at central or regional level, or by an institution that it appoints. Permenkomdigi 5/2025 Art 1(25), (28) and (29) repeat this and describe the Pemerintah Desa as an element of regional government administration. The same regulation gives villages a `.desa.id` domain duty (Arts 32(4), 34). **Candidate:** each Pemerintah Desa operating AWDesa is a public-scope PSE and must register (Art 4) before use.
- **Hosted provider.** An institution that runs the system on the village's behalf is an "Institusi" and so falls in public scope (Permenkomdigi Art 1(28)). Round 2 found that Art 3(3)-(4) adds criteria and says the appointment is an assignment fixed by a regulation, so a vendor chosen by contract is not automatically an Institusi. A vendor that only supplies hosting is a third-party service: the village stays accountable and must classify its data by risk (PP 71 Art 20(6); Permenkomdigi Art 96(7)).
- **Private scope.** A provider that offers its own service to the public, such as commerce or payment features, may fall under PP 71 Art 2(5) and must register under Permenkominfo 5/2020 Art 2. This could apply to the marketplace and transaction adapters (M29, M30). The legal officer decides.
- **Data location.** PP 71 Art 20(2): public-scope PSE manage, process and store in Indonesia; Art 20(3): abroad only if domestic storage technology is not available, with the criteria set by a committee (Art 20(4)-(5)). Permenkomdigi Art 87: classified data stays in Indonesia, in the national data centre and/or at the institution. Open and restricted data go to the national data centre; closed data to the national data centre and/or the institution (Art 87(3)-(5)). Restricted and closed data are encrypted at rest (Art 90). Public-scope PSE must use cloud in the national data centre; third-party providers must be registered with the ministry (Art 96). Private-scope PSE may use locations abroad if oversight stays effective (PP 71 Art 21).
- **Timing.** Permenkomdigi Art 101 gives public-scope PSE one year from 2025-03-25 to register and adapt, so that period had ended by 2026-03-25 (before 2026-12-05). A separate deadline applies to existing third-party cloud use (Art 102); see the round 2 section.

```mermaid
flowchart TD
 A["Village system run by or for a Pemerintah Desa"] --> B{"Operated by the village or by an institution it appoints?"}
 B -->|"Yes"| C["Candidate: public-scope PSE\nPP 71 Art 2(3); Permenkomdigi 5/2025 Art 4"]
 B -->|"Provider sells its own service to the public"| D["Candidate: private-scope PSE for that service\nPP 71 Art 2(5); Permenkominfo 5/2020 Art 2"]
 C --> E["Classify data as open, restricted or closed\nPermenkomdigi 5/2025 Art 64"]
 E --> F["Process and store in Indonesia, in the national data centre and/or at the institution\nArt 87"]
```

The diagram shows a village system classified as public scope when the village or its appointed institution operates it, with data classified and kept in Indonesia, and as private scope only for a provider's own public-facing service.

Consequences for the [ADR-0002](../adr/0002-privacy-and-residency.md) residency profile, as candidates:

- An "Indonesian cloud" is not enough for public-scope data. The rules name the national data centre and the institution's own facility, and require registered cloud providers.
- Permendesa 13/2025 Art 24(3)-(5) places SID servers with the district or city, and the ministry on the national data centre. How a village obtains such hosting, and how AWDesa fits the national SID platform defined in Art 1(4), is not settled by the sources read.
- SPBE (Perpres 95/2018) and Satu Data (Perpres 39/2019) speak of central agencies and regional governments. Whether they bind a village is not stated in what was read.

## Q1 — MIT template code inside the AGPL-3.0-only product

Worksheet item 19 and [template audit](../architecture/template-audit.md) Q1.

**Findings**

- **Compatibility.** The FSF licence list describes the Expat License as a lax, permissive, non-copyleft free-software licence that is compatible with the GNU GPL, and says "MIT license" is an ambiguous name. Round 1 had only a search excerpt; in round 2 the page was fetched from gnu.org on 2026-12-05 and the statement was read there (row 25). Source: [FSF licence list](https://www.gnu.org/licenses/license-list.html). The MIT text read at [SPDX MIT](https://spdx.org/licenses/MIT.html) matches the Expat terms.
- **What MIT requires.** The copyright notice and the permission notice must be included in all copies or substantial portions of the software, and the software comes with no warranty (text read at SPDX). So every copied MIT file or subtree keeps its licence file and copyright line, and the notices are listed in `THIRD_PARTY_NOTICES.md`.
- **Combining.** AGPL section 5 requires the whole work conveyed as a covered work to be licensed under the AGPL. Section 13 also lets a covered work be combined with GPLv3 code. Text read at [SPDX AGPL-3.0-only](https://spdx.org/licenses/AGPL-3.0-only.html). In practice, MIT code can be one component of an AGPL-3.0-only product; the MIT files keep their own terms and the upstream projects stay MIT, as [ADR-0001](../adr/0001-product-foundation.md) states.
- **Identifier.** `AGPL-3.0-only` is a listed SPDX identifier (page read).
- **Other licences in the template.** The template audit lists Apache-2.0 test vectors, OFL fonts, a community MIT dataset and a "Commons Clause" rule copy that it excludes. This research did not re-audit them. The Apache-2.0 compatibility claim was not checked against the FSF list.

**AGPL section 13 for a hosted village service**

- **Trigger.** The duty applies if the operator modifies the Program. A modified version must prominently offer all users interacting with it remotely through a computer network the Corresponding Source, from a network server, at no charge. The text is quoted from SPDX above.
- **Who is a user.** Citizens, officers and any other person using the web interface of a modified deployment count as remote users. The source offer therefore belongs in the public and admin interfaces of every modified deployment.
- **Who carries it.** The duty falls on whoever runs the modified version: the operator, a hosting provider or a village that forks the code. A village or district running an unmodified release is not triggered by section 13, though sections 4 to 6 apply when conveying copies.
- **Scope.** Corresponding Source means the source code needed to generate, install, run and modify the work, including scripts that control those activities, but not system libraries or general-purpose tools. It therefore covers build and deployment scripts and incorporated MIT code. Operational data and secrets are not source code, but the legal officer should confirm this reading and engineering must keep secrets out of the repository.
- **Fit with data location.** Offering source does not move resident data, so it does not by itself conflict with PP 71 Art 20 or Permenkomdigi Art 87. Security-sensitive configuration committed as code would be disclosed; keep it in environment values.
- **Add-ons.** Whether a private add-on or provider adapter is a separate work or part of the combined work (the "aggregate" wording of the licence) needs a case-by-case decision.

**Risks and gaps**

- Upstream authorship: the template audit records one MIT licence with an individual copyright holder and one with the company. Whether upstream accepted outside contributions, and under which terms, was not researched.
- `AGPL-3.0-only` has no automatic upgrade to later versions. This is a choice, not an error.
- UU Hak Cipta Art 40(1)(s) protects computer programs, which supports enforcing licence terms; how Indonesian courts treat AGPL network clauses was not researched.

**The legal officer must confirm**

1. MIT-licensed template code, with notices preserved, may be combined into the AGPL-3.0-only product (worksheet item 19).
2. The reading of section 13 for hosted deployments, including add-ons and operators other than the maintainer.
3. The notice set: which licence files, copyright lines and `THIRD_PARTY_NOTICES.md` entries are mandatory.
4. Apache-2.0, OFL and any other licence admitted later against the same policy.

## Q5 — region-code reference data

Worksheet item 20 and [template audit](../architecture/template-audit.md) Q5.

**Findings**

- **The decree is published.** Kepmendagri 300.2.2-2138/2025 on giving and updating region codes, administrative-region data and island data was set on 2025-04-25, is listed as Berlaku on BPK, and revokes Kepmendagri 100.1.1-6117/2022 (Dictum KETUJUH). Its Dictum KEDELAPAN says mistakes will be corrected later. Sources: [BPK listing](https://peraturan.bpk.go.id/Details/322942/keputusan-mendagri-no-nomor-30022-2138-tahun) and the ministry's [announcement](https://ditjenbinaadwil.kemendagri.go.id/berita/detail/perbarui-kode-wilayah-dirjen-bina-adwil-tegaskan-pentingnya-administrasi-pemerintahan-yang-tertib).
- **The annex is the authoritative list.** The annex is one PDF of 4,413 pages (about 55 MB). It carries about 83,700 rows with ten-digit village and kelurahan codes and names, with notes on changes. It was downloaded and counted on 2026-12-05.
- **It has been amended.** Kepmendagri 300.2.2-2430/2025, set 2025-06-23, changes the annex for Aceh and North Sumatra after four islands were agreed to belong to Aceh Singkil. So the effective list is 2138 as amended by 2430. The BPK listing of 2138 names only 2430 as an amendment. No later amendment was found; this was not searched exhaustively.
- **No official machine-readable source found.** Neither the ministry page nor BPK offers a dataset or API; the official form is the PDF. Round 2 found the ministry's "Kode Data Wilayah" application (login page only), a lookup-only BPS relation tool and a Satu Data catalogue with local datasets only (rows 27 to 29), so an official open table is **not verified**. The statistics bureau uses its own statistical work-area codes; their relation to the home-affairs codes was not verified.
- **The community copy.** The upstream README says its main dataset follows 2430, gives its licence as MIT, and lists its sources: latitude and longitude "from a commercial map service", polygons from the national geospatial agency, population from Dukcapil. Source: [upstream README](https://raw.githubusercontent.com/cahyadsn/wilayah/master/README.md). The template's own notice, as stated by the owner, cites decree 2138 and calls the data a community copy, so the pinned copy may predate the amendment. The template files themselves were not read in this research.
- **Why it matters for the register.** Permendesa 13/2025 Art 93(3)(d) requires "valid reference codes" under law, and Perpres 39/2019 Art 10 puts reference codes under a central agreement process. Both support using the official source. The register does not yet cover reference data.
- **Copyright.** UU Hak Cipta Art 42(b) says there is no copyright in laws and regulations, and Art 41(b) excludes data as such. Whether a ministerial decree annex counts as a regulation under Art 42(b) is for the legal officer. Compilations and databases are protected (Art 40(1)(n), (p)), so the MIT grant of a community compilation cannot cover third-party data it does not own.

**Recommendation (candidate, for the owner and the legal officer)**

1. Treat Kepmendagri 300.2.2-2138/2025 as amended by 2430/2025 as the authoritative source for codes and names, and cite both.
2. Prefer a table built from, and checked against, the official annex. A reproducible import script with the annex checksum is easier to defend than a copy of a community dataset.
3. Do not ship coordinates, polygons or population figures until their source terms are cleared. The community copy's coordinates come from a commercial map service and its polygons from a government geospatial portal whose terms were not read.
4. Keep the table updatable: the ministry says the data is not static.
5. Keep the MIT community dataset, if used at all, as a convenience cross-check with its licence and notice files preserved, not as the reference.

**The legal officer and owner must confirm**

- Whether an official source is required (worksheet item 20), and whether a community copy may serve as a non-authoritative cross-check.
- Whether the decree annex may be reproduced under UU Hak Cipta Art 42(b).
- The terms for coordinates and polygons before any geospatial layer is shipped.

## Verification pass 2026-12-05 (round 2)

Same day, second pass, by the maintainer with AI assistance. All outcomes are candidate readings for the legal officer. Official PDFs for rows 2 and 21 were downloaded from BPK and read as text; the text of PP 16/2026 has scan recognition errors in some numerals, so article numbers were checked against the surrounding text. Web content was treated as data. No page tried to instruct the researcher. One login page said "Enter any username and password"; it is a form placeholder and no login was attempted.

### 1. PP 33/2026 (UU PDP implementing regulation)

- **Outcome: not verified; stays "No".** No official text was reachable. The BPK search for "Nomor 33 Tahun 2026" returned regional regulations only, and the BPK personal-data results listed UU 27/2022 and Permenkominfo 20/2016 only. The JDIH of the State Secretariat home page did not show a search result for it.
- **What secondary sources agree on** (law-firm sites, business news and commercial databases; none official): title "Peraturan Pelaksanaan UU 27/2022 tentang Pelindungan Data Pribadi", set and promulgated 2026-07-16, in force 2027-01-16, LN 2026 No. 88, TLN 7190, 12 chapters and 225 articles. The one commercial database page read said the PDF link is a time-limited signed URL, which was not opened.
- **Topics reported, not read:** DPIA, data-protection officers (one law-firm note cites Arts 142 to 147), cross-border transfer, administrative fines (one note cites Art 185). The commercial page listed retention and breach notification as not mentioned. The article numbers are unconfirmed and must not be cited.
- **Effect on the repo.** Treat the rules as unknown until the signed copy is read. If the reported in-force date is right, it falls after 2026-12-05, so the Art 34 and Art 46 duties of UU PDP are the only verified rules today.

### 2. PDP agency (UU PDP Art 58)

- **Outcome: not found officially.** No Perpres number, name or date was found on an official site. The Constitutional Court news pages that matched (mkri.id) returned 403 and are recorded as blocked.
- **Reports.** A news item of 2026-11-05 quotes a ministry official that the draft Perpres was submitted to the President via the State Secretariat. A news item of September 2026 quotes an analyst who acknowledges information that a Perpres was signed, while saying the agency still has to be built. A search result lists a pending Constitutional Court case 236/PUU-XXIV/2026 on the delay; it was not read. The reports conflict and none is official.
- **Interim.** The sources say the ministry's directorate general for digital space supervision continues the personal-data function until the agency exists. This is a media statement, not an article.

### 3. Permenkomdigi 5/2025: article readings

Candidate readings only. Quotations are short paraphrases of the PDF from BPK.

- **Art 1(25) and (28)-(29).** "Instansi" means legislative, executive and judicial institutions at central and regional level and other institutions formed by statute. "Institusi" is an institution that runs a public-scope electronic system on behalf of the Instansi that appoints it. "Pemerintah Desa" is defined as the village head with village officers, as an element of regional government administration.
- **Art 3(1)-(4).** Public-scope PSE are Instansi and Institusi. An Institusi must at least hold a private-scope PSE registration, be an Indonesian legal entity and have a data centre in Indonesia. Its appointment is an assignment fixed by a regulation.
- **Art 87.** Classified data is managed, processed and stored in Indonesia, in the national data centre (PDN) and/or at the Instansi. Open and restricted data go to the PDN. Closed data goes to the PDN and/or the Instansi (Art 87(3)). PDN service for open and restricted data means government data-centre facilities, government cloud, or third-party services involved in the PDN (Art 87(4)). Closed data may sit in government data-centre facilities or in storage placed in the Instansi's own computing centre (Art 87(5)).
- **Art 96.** Public-scope PSE must use cloud services provided in the PDN (96(1)): government cloud from the ministry, or third-party cloud from a provider registered with the ministry (96(2)-(4)); registered providers must be auditable (96(6)); using a third party requires data classification by risk (96(7)); the minister sets PDN guidelines (96(8)).
- **Art 97.** The minister publishes the list of registered third-party cloud providers (97(1)); the providers must meet requirements set by the minister (97(2)-(3)).
- **Art 101.** Public-scope PSE that already operated must register, and adapt, within one year of the rule taking effect (2025-03-25), so by 2026-03-25.
- **Art 102.** Public-scope PSE that already used third-party cloud must use a registered provider at the latest: (a) one year after the minister publishes the list under Art 97(1); or (b) after the contract with the previous provider ends.

**ADR-0002 open questions, as candidate readings**

- **Q1: must open or restricted village data be in the PDN, given Permendesa PDT 13/2025 Art 24?** Candidate: yes, if the Pemerintah Desa (or an Institusi) is a public-scope PSE, because Art 87(3)(a) places open and restricted data in the PDN and a district or city server is not listed in Art 87(4). Permendesa Art 24(3)-(4) says the district or city provides the servers and villages use them, and Art 24(5) says the ministry uses PDN servers as main hosting. The two rules are not reconciled in the texts read. A district server could be an "Instansi" computing centre (Art 87(5)(b)), but that route is stated only for closed data. The legal officer decides whether a district server counts as part of the PDN and whether closed data classes can stay with the district.
- **Q2: how does a village or district obtain PDN hosting, and is a registered cloud list published?** Candidate: through the government cloud of the ministry (Art 96(3)) or a registered third-party provider (Art 96(4)). The articles do not describe an onboarding procedure for a village; the PDN guideline is left to the minister (Art 96(8)). No published list was found: a search found none, and the public-scope PSE portal reached (pse.komdigi.go.id) shows only private-scope registration. This is "not found", not proof that no list exists.
- **Q4: which Art 102 deadline applies to existing third-party cloud use, and has it passed by 2026-12-05?** Candidate: Art 102(a) runs from publication of the Art 97(1) list. No list was found, so on the evidence read that clock has not started. Art 102(b) runs from the end of the existing contract, so it depends on each contract. The word "atau" can be read as "whichever comes first" or as "either route". Art 101 (one year) is separate and has passed. The legal officer reads the signed text and decides.
- **Ownership by a district.** Whether a district or city that hosts village data becomes the controller, a processor or a joint party is not answered by these articles.

### 4. PP 16/2026 transitional and closing provisions

- **Art 183.** For up to two years, village officers who are civil servants may choose to stay as village officers; they keep serving until new officers are appointed; officers who are not civil servants serve to the end of their term.
- **Art 184.** The fixed income of the village head, village secretary and other officers stays for up to two years.
- **Art 185.** Inter-village cooperation or cooperation with third parties that is already running continues until it ends.
- **Art 186 (other provisions).** The first simultaneous village-head election follows this regulation.
- **Art 187.** PP 43/2014 as last amended by PP 11/2019 is revoked and no longer in force. BPK also lists PP 47/2015 among the revoked regulations.
- **Art 188.** In force on the date of promulgation (2026-03-27).
- **Reading.** None of these articles keeps implementing ministerial rules, such as Permendagri 20/2018 and 47/2016, in force until replaced. The text read has no clause for that. Whether those ministerial rules survive on other grounds (for example, as rules not contradicting the new PP) is a question for the legal officer; the general rules on legislation were not researched. The status of those two rules on BPK stays as listed in rows 10 and 19.

### 5. FSF licence list

- **Outcome: verified.** gnu.org served the page on 2026-12-05. It says the Expat License is "a lax, permissive non-copyleft free software license, compatible with the GNU GPL". It calls the name "MIT License" misleading because MIT has used several licences, and recommends not using the term. The last 7,312 characters of the page were not read. That does not change the finding for Q1; the AGPL-specific wording was not checked on this page.
- **Remaining for Q1.** The combination with AGPL-3.0-only still rests on the licence texts (SPDX) and the legal officer's confirmation. Apache-2.0 compatibility was not checked.

### 6. Region codes: machine-readable sources

- **Outcome: partial.** No open dataset or API for Kepmendagri 300.2.2-2138/2025 as amended by 2430/2025 was found.
- **Kemendagri.** The Bina Adwil site links a "Kode Data Wilayah" application at [kodewilayah.kemendagri.go.id](https://kodewilayah.kemendagri.go.id/); only a login page was visible, so features, data version and terms are unknown. The decree page is on the Bina Adwil regulations page. A launch news item of 2025-05-16 names no access channel.
- **BPS.** [Kode Relasi](https://sig.bps.go.id/kode-relasi) is a lookup tool for BPS and Kemendagri code relations. No download or API was visible.
- **Satu Data Indonesia.** The catalogue search for "kode wilayah" showed local-government datasets and one national research-agency table of provinces and districts on page 1 of 5. No national village-level dataset for the 2025 decree appeared on that page; the other pages were not read.
- **Community.** The community repository lists SQL dumps for the 2138 and the 2430-based versions (wiki page seen in a search result, not opened). They are not official.
- **Effect on Q5.** The recommendation stays: build from the official annex with a checksum, and ask the ministry in writing about a dataset or the application's terms.

## Verification pass 2026-12-05 (round 3)

Same day, third pass, by the maintainer with an AI research agent; the maintainer re-checked the key points in the downloaded texts. Web content was treated as data. One official news page (dpr.go.id) refused a scripted client with "Access Denied"; that block was not bypassed, so its statement rests on the agent's reading.

### 1. PP 33/2026

- **Outcome: official-partial.** A DPR news item dated 2026-11-04 reportedly refers to the issue of "Peraturan Pemerintah Nomor 33 Tahun 2026" implementing UU PDP. The maintainer could not re-fetch it (access denied to scripted clients).
- **Official databases.** BPK lists 2026 government regulations only up to No. 31 (re-checked by the maintainer). The State Secretariat JDIH loads by script and could not be searched.
- **Secondary.** Title, set and promulgated 2026-07-16, in force 2027-01-16, LN 2026 No. 88, TLN 7190, 12 chapters and 225 articles, as in round 2. One news item of 2026-07-27 reports that the ministry told the Constitutional Court the draft still awaited signature, which conflicts with the 2026-07-16 date.
- **Effect.** Unchanged: do not cite its articles until the signed copy is read. Gap 2 stays open.

### 2. PDP agency

- **Outcome: not found officially.** No Perpres in the BPK 2026 Perpres list. Reports of 2026-11-04 to 2026-11-06 say the draft was at the final stage with the President and the agency was not formed; the ministry supervises in the meantime. No report of signature after early November was found. Gap 3 stays open.

### 3. Decision 151/PUU-XXII/2024

- **Outcome: verified.** The maintainer re-read the official BPK copy (160 pages). The Court granted the petition in full and held "dan" in UU PDP Art 53(1)(b) conditionally unconstitutional unless read as "dan/atau". Decided 2025-07-16, pronounced 2025-07-30. The Constitutional Court site still returns 403.

### 4. Art 97 provider list

- **Outcome: not found.** Permenkomdigi 5/2025 Art 97(1) (list) and 97(2)-(3) (requirements set by the minister) were re-read. The ministry's 2026 decree and regulation lists show neither (row 30); pse.komdigi.go.id has no such page. On this evidence the Art 102(a) one-year clock has not started.

### 5. Candidate route to become a registered third-party cloud provider

Candidate reading for ADR-0002 condition C1 and open question 6. Steps marked "inferred" are not stated in an article.

1. **Private-scope PSE registration.** A cloud provider is a private-scope PSE (Permenkominfo 5/2020 Art 1(10)) and registers through OSS before operating (Arts 2-3, as amended by 10/2021). The form states where systems and data are processed and stored (Art 3(4)(h)). Art 12 sets cloud governance duties.
2. **Registration with the ministry under Permenkomdigi 5/2025 Art 96(4) and 97.** No procedure or requirements have been published. Registered providers must be auditable (Art 96(6)). Whether step 1 alone counts as "registered with the ministry" is inferred and unconfirmed.
3. **Location.** Open and restricted data go to the PDN, which may include third-party services (Art 87(4)(c)); that the provider's data centre must be in Indonesia is inferred from Art 87(1).
4. **Certification.** No article read requires ISO 27001 or an SNI; the future ministerial requirements may add such terms (unverified).

## Gaps and follow-ups

Gap 1 became #86 and gap 6 first became #87 (both closed). On 2026-12-05 the owner instructed that all remaining gaps be worked; they are tracked as sub-issues of #2: gaps 2–3 #95, gap 4 #96, gaps 5 and 12 #97, gap 6 #98, gap 7 #99, gap 8 #100, gap 9 #101, gap 10 #102, gap 11 #103.

1. **Register update.** Add PP 16/2026, Permenkomdigi 5/2025, Permendagri 102/2019 with 17/2023, PP 17/2025, Constitutional Court decision 151/PUU-XXII/2024, the region-code decree with its amendment, and the 2024 amendment of UU Desa. Add a reference-data row.
2. **PP 33/2026. Still open after round 3.** Reported dates now agree (2026-07-16; in force 2027-01-16), but only in secondary sources. Obtain the signed copy from an official source and read its provisions on DPIA, officers, transfers, retention and breach notice.
3. **PDP agency. Still open after round 3.** No official Perpres was found; reports conflict (submitted 2026-11-05 versus an unverified claim of signature). Define the interim recipient for breach notices (Art 46) once the position is checked on an official source.
4. **Older village rules. Partly resolved.** PP 16/2026 Arts 183-188 keep no implementing ministerial rules. The legal officer decides whether Permendagri 20/2018 and 47/2016 still apply on other grounds.
5. **Roles.** Confirm that a Pemerintah Desa is a controller, a public-scope PSE and a public body, and what local Perdes or district decisions are needed. Decide whether a district-level or shared data-protection officer is acceptable under UU PDP Art 53.
6. **Hosting. Partly resolved.** Round 2 read Permenkomdigi Arts 87, 96-97 and 101-102 and gave candidate readings for ADR-0002 Q1, Q2 and Q4. Still open: a published registered-provider list was not found, the village onboarding route is not in the articles, and the district-server question needs the legal officer or the ministry. Update ADR-0002 only by owner decision.
7. **Civil registry access.** Decide the channel for NIK verification and Dukcapil data, since villages are not listed users in Permendagri 102/2019 Art 4.
8. **National SID platform.** Check how AWDesa relates to the national platform in Permendesa 13/2025 and the transition in Arts 183-185.
9. **Sector instruments not researched.** Health, disability, poverty assistance, disaster, geospatial, land and government procurement rules, plus PP 61/2010 (KIP), PP 28/2012 (archives) and the original UU ITE articles on electronic signatures and system reliability.
10. **Q1 follow-up. Partly resolved.** The FSF statement was read on gnu.org. Still open: qualified review of the MIT/AGPL conclusion, upstream authorship, Apache-2.0 compatibility, and an engineering issue for the AGPL section 13 source link in the interfaces.
11. **Q5 follow-up. Partly resolved.** No official dataset or API was found; the ministry application is behind a login. Still open: ask the ministry about access and terms, decide the reference-data policy and clear the terms of coordinates and polygons.
12. **Institusi designation (new).** Permenkomdigi Art 3(4) ties an Institusi to a regulation. Decide whether the operator can be one, or whether the village stays the only public-scope PSE and the operator a hosting vendor.

## Changelog

### 2026-12-05 - v0.3.1

- Linked follow-up issues #95–#103 for gaps 2–12. No change to findings.

### 2026-12-05 - v0.3.0

- Round 3 verification: PP 33/2026 reported by DPR but not in official databases; no PDP agency Perpres; decision 151/PUU-XXII/2024 ruling re-read; no Art 97 list or requirements in the ministry's 2026 lists; candidate route to become a registered cloud provider. Rows 6, 7, 22, 26 updated and row 30 added. Candidate only; no approval.

### 2026-12-05 - v0.2.0

- Round 2 verification for #2: PP 33/2026 and the PDP agency (no official text found), Permenkomdigi 5/2025 article readings for ADR-0002 Q1, Q2 and Q4, PP 16/2026 transitional and closing articles, FSF licence list read on gnu.org, region-code machine-readable sources. Source table rows 25 to 29 added; gaps updated. Candidate only; records no approval and no decision.

### 2026-12-05 - v0.1.0

- Initial desk research for #2 from online official sources: source verification, candidate lawful bases by purpose group, PSE classification, Q1 (MIT code in the AGPL-3.0-only product), Q5 (region-code reference data) and follow-ups. Candidate only; records no approval and no decision.
