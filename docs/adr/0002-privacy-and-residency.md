# ADR-0002 — Privacy and residency

## Metadata

- Version: `v0.3.2`
- Last updated: `2026-12-05`
- Changeset: `Recorded the owner's endorsement of conditions C1–C5 and the legal review pack (2026-12-05, standard choice dialog). Not a legal sign-off; C5 stays open. Still Proposed.`
- Tipe: `penjelasan`

## Status

Proposed; legal and controller approval required. The candidate residency requirements below were added on 2026-12-05 from the [legal desk research](../compliance/legal-desk-research.md) and await the legal officer's verification on [issue #2](https://github.com/ahliweb/awdesa/issues/2). On 2026-12-05 the product owner chose AhliWeb-operated servers as the hosting option, subject to the conditions in [Owner hosting choice](#owner-hosting-choice-2026-12-05). The legal officer has not confirmed it. No real data is processed before signed approval is recorded there.

## Context

AWDesa will process resident data for village administration and citizen services. Processing, storage and backup location, lawful basis and access control must be decided before any real data is handled (see the [regulatory register](../compliance/regulatory.md) and the [threat model](../security/privacy-threat-model.md)).

The desk research reads the sources as follows; every point is a candidate for the legal officer:

- A Pemerintah Desa that operates AWDesa, or an institution it appoints, is a public-scope electronic system operator (PSE) under PP 71/2019 Art 2(3) and Permenkomdigi 5/2025 Art 1(25), (28) and (29).
- PP 71/2019 Art 20(2) requires public-scope PSE to manage, process and store data in Indonesia. Permenkomdigi 5/2025 implements this and is more specific than a general "Indonesian cloud".
- Permendesa PDT 13/2025 Art 24(3)-(5) places village information system servers with the district or city and puts the ministry on the national data centre (PDN).
- The Permenkomdigi 5/2025 transition period for public-scope PSE (Art 101, one year from 2025-03-25) has ended.

## Decision

- Default deny, with purpose and geographic scope on every access.
- FORCE RLS with non-bypass application roles.
- Encrypted data, and audit of reads and exports.
- Indonesian public-sector processing, storage and backup profile, made specific by the candidate requirements below, unless a documented lawful exception applies.
- Verify provider contracts, data flows, DPIA and PSE classification.
- No real data until approved.
- The product stays portable: it must not depend on one hosting provider, and it must run on each hosting option that the legal officer confirms.

### Candidate residency requirements (Permenkomdigi 5/2025)

Pending legal confirmation. Article references are to Permenkomdigi 5/2025 unless stated otherwise.

| ID | Requirement | Source | Product consequence |
| --- | --- | --- | --- |
| R1 | Each operating Pemerintah Desa registers as a public-scope PSE before use | Art 4 | Registration is the village's act; the product supplies a system description for it |
| R2 | Data is classified as open, restricted or closed | Art 64 | Every data category carries a classification that drives location, encryption and export rules |
| R3 | Data stays in Indonesia; open and restricted data in PDN; closed data in PDN and/or at the institution | PP 71 Art 20(2); Art 87(3)-(5) | Storage is configurable per classification, so closed data can stay on an institution facility |
| R4 | Restricted and closed data are encrypted at rest | Art 90 | Encryption at rest is on by default for these classes; keys stay with the operator |
| R5 | Public-scope cloud is in PDN, which includes government cloud and registered third-party cloud; closed data only in a government data-centre facility or the Instansi's own computing centre | Arts 87(4)-(5), 96(1)-(4), 97(1); Art 102 for existing use | A third-party cloud holds open and restricted data only if it is on the ministry's registered list; never closed data |
| R6 | Retention and destruction are set by the data-owning institution and the archive schedule | Art 94(3); UU 43/2009 Art 1(22) | Retention is configuration owned by the village, not a product default |
| R7 | The public village site uses a `.desa.id` domain | Arts 32(4), 34 | Public website deployments (M37) expect a `.desa.id` name |

```mermaid
flowchart TD
    A[Proposed deployment\nand provider] --> R{Village registered as\npublic-scope PSE? R1}
    R -->|No| E[Not permitted]
    R -->|Yes| K[Classify each data category\nopen, restricted, closed R2]
    K --> L{Location per class\nin Indonesia, PDN or institution? R3, R5}
    L -->|No| D{Documented lawful\nexception?}
    D -->|No| E
    D -->|Yes| C
    L -->|Yes| C[Verify encryption R4, contracts,\ndata flows, DPIA]
    C --> F{Legal and controller\napproval?}
    F -->|Approved| G[Real data allowed]
    F -->|Pending| H[Synthetic data only]
```

The diagram shows that real data is allowed only after the village is registered, every data category is classified and placed in Indonesia per its class (or a documented lawful exception applies), encryption, contracts, data flows and DPIA are verified, and legal and controller approval is given; otherwise only synthetic data is used.

## Consequences

- Legal and controller approval is a precondition for real data.
- Provider choice is constrained by the residency profile; cloud providers are not assumed to satisfy it, and an "Indonesian cloud" alone is not enough for public-scope data.
- The data model needs a classification attribute per data category (R2) and storage that can be placed per class (R3).
- Deployment documentation must cover PDN and an institution facility as first-class targets.
- Synthetic fixtures only until approval.

## Trade-off analysis

Scope: hosting options for a village deployment. H1 is PDN for all data. H2 is an institution facility for all data, such as a district or city server under Permendesa 13/2025 Art 24. H3 is a registered third-party cloud in Indonesia. P is the recommended portable profile: PDN for open and restricted data, closed data in PDN or at the institution, H3 only after legal confirmation.

| Criterion | H1 PDN for all data | H2 Institution facility for all data |
| --- | --- | --- |
| 1. Pros and cons | Matches the default reading of Art 87 and 96. Cons: access route for villages unknown. | Matches Permendesa Art 24 and keeps closed data local. Cons: may not satisfy Art 87 for open and restricted data. |
| 2. Security | National baseline and central monitoring; one shared facility is a concentrated target. | Operator controls the stack; security depends on district capacity and patching. |
| 3. Performance | Depends on the network path from the village to PDN. | Local or regional network; can be close to users. |
| 4. Maintainability | Platform managed nationally; the product adapts to its services. | District maintains hardware and OS; more local skills needed. |
| 5. Scalability | Elastic capacity if PDN offers it. | Bounded by district hardware. |
| 6. Accessibility | Not affected; accessibility comes from the product. | Not affected; accessibility comes from the product. |
| 7. SEO | Public site reachable on `.desa.id` either way. | Public site reachable on `.desa.id` either way. |
| 8. UI/UX | No user-visible difference if latency is acceptable. | No user-visible difference; offline mode (ADR-0003) covers outages. |
| 9. Compatibility | Product must fit PDN services and images. | Runs on ordinary servers; widest compatibility. |
| 10. Operational complexity | Low for the village, but onboarding to PDN is unclear. | High for the district: backup, continuity, incident handling. |
| 11. Long-term implications | Follows the national direction (SPBE); dependency on one national facility. | Local control; may need migration if PDN becomes mandatory for all classes. |

| Criterion | H3 Registered third-party cloud | P Portable profile (recommended) |
| --- | --- | --- |
| 1. Pros and cons | Available now, mature tooling. Cons: Art 96 allowance for villages unconfirmed; vendor lock-in risk. | Follows Art 87 per class and allows Permendesa Art 24 servers for closed data. Cons: two targets to support. |
| 2. Security | Provider controls plus contract; registration status must be checked and kept. | Closed data can stay with the institution; encryption at rest for restricted and closed classes everywhere. |
| 3. Performance | Good regional performance in Indonesia. | Same as the chosen target per class; no extra hop for local closed data. |
| 4. Maintainability | Provider manages the platform; contract and registration need tracking. | More deployment recipes; one portable product keeps the code the same. |
| 5. Scalability | Elastic. | Scales with the chosen target per class. |
| 6. Accessibility | Not affected; accessibility comes from the product. | Not affected; accessibility comes from the product. |
| 7. SEO | Public site reachable on `.desa.id` either way. | Public site reachable on `.desa.id` either way. |
| 8. UI/UX | No user-visible difference. | No user-visible difference. |
| 9. Compatibility | Standard cloud APIs; avoid provider-specific services to stay portable. | Requires no provider-specific services; works on PDN, institution servers and, if allowed, H3. |
| 10. Operational complexity | Low for the village; contract, registration and Art 102 deadline to manage. | Medium: classification-aware placement and two documented targets. |
| 11. Long-term implications | Exit and export terms are critical (service model). | Lowest lock-in; adapts if the legal reading or PDN access changes. |

**Recommendation (not a decision):** adopt the portable profile P, with PDN as the default target for open and restricted data, closed data in PDN or at the institution, and H3 only after the legal officer confirms Art 96 and the provider's registration. The owner and the legal officer choose; the choice is recorded here and on #2 before any real data.

## Owner hosting choice (2026-12-05)

In the standard choice dialog the product owner did not pick one of the offered options (P, H1, H2) and answered in free text: "server di ahliweb.com", meaning servers operated by AhliWeb. This is recorded as the owner's instruction, not as acceptance of the recommendation. It is a variant of H3 in which the provider is the project's maintainer.

Under the candidate reading of the official text (desk research round 2, re-read by the maintainer in the BPK copy on 2026-12-05), it holds only under these conditions:

| # | Condition | Source | State on 2026-12-05 |
| --- | --- | --- | --- |
| C1 | For open and restricted data, AhliWeb must be a third-party cloud provider registered with the ministry, which makes it part of PDN cloud | Arts 87(4)(c), 96(2)(b), 96(4), 97(1) | Not met: no registration; no published provider list or requirements found (round 3) |
| C2 | Closed data never sits on AhliWeb servers; it stays in a government data-centre facility or the village's or district's own computing centre | Art 87(3)(b), 87(5) | Design constraint; the portability rule keeps this possible |
| C3 | AhliWeb runs the system as an appointed Institusi only if a regulation designates it, it holds a private-scope PSE registration, is an Indonesian legal entity and has a data centre in Indonesia | Art 3(3)-(4) | Not met: no designating regulation |
| C4 | Every village using the service still registers as a public-scope PSE and classifies its data | Arts 4, 64, 96(7) | Per deployment |
| C5 | The legal officer confirms this reading and the choice on #2 | AGENTS rule 7 | Open |

Until C1, C3 (if used) and C5 are met, AhliWeb servers may host only development, demonstration and test deployments with synthetic data. The product stays portable so that a village can run on PDN or its own facility without code changes.

On 2026-12-05 the product owner endorsed these conditions and the [legal review pack](../compliance/legal-review-pack.md) in the standard choice dialog (option "owner endorsement"). This is not a legal sign-off: C5 stays open until a qualified legal officer signs on #2.

## Open questions for the legal officer and owner

1. Does Art 87 require open and restricted village data to sit in PDN, given that Permendesa 13/2025 Art 24 places servers with the district or city?
2. How does a village or district obtain PDN hosting, and is the list of registered cloud providers published (Arts 96-97)? Desk research round 2: no onboarding procedure in the articles (left to the minister, Art 96(8)) and no published list found.
3. May a managed-service provider run AWDesa as an appointed "Institusi" for the village (Art 1(28)), and what does that change for registration and contracts?
4. Which deadline in Art 102 applies to existing third-party cloud use, and has it passed? Desk research round 2: Art 102(a) runs from publication of the list, which was not found; Art 102(b) depends on each contract.
5. Who sets the classification of each data category: the village, the district or the data-owning ministry?
6. Can AhliWeb become a registered third-party cloud provider (C1) or a designated Institusi (C3), and what would each take? Desk research round 3, candidate: private-scope PSE registration through OSS as a cloud provider (Permenkominfo 5/2020 Art 1(10), Arts 2-3), then registration with the ministry under Arts 96(4) and 97, whose procedure and requirements are not yet published. Owner note (2026-12-05): the steward considers this registration before AhliWeb servers hold real data.

## Changelog

### 2026-12-05 - v0.3.2

- Recorded the owner's endorsement of C1–C5 and the legal review pack (2026-12-05). Not a legal sign-off; C5 open; still Proposed.

### 2026-12-05 - v0.3.1

- C1 state and open question 6 annotated from desk research round 3 (no Art 97 list or requirements published; candidate registration route) and the owner's note of 2026-12-05. No decision changed; still Proposed.

### 2026-12-05 - v0.3.0

- Recorded the owner's free-text hosting choice of 2026-12-05 (AhliWeb-operated servers) with conditions C1–C5 from Permenkomdigi 5/2025 Arts 3, 4, 64, 87, 96 and 97; synthetic data only on those servers until the conditions are met.
- R5 refined with Arts 87(4)-(5) and 96-97; open questions 2 and 4 annotated from desk research round 2; question 6 added. Status stays Proposed.

### 2026-12-05 - v0.2.0

- Added candidate residency requirements R1–R7 from Permenkomdigi 5/2025 and PP 71/2019 Art 20, with product consequences (#87).
- Added the portability rule, an updated decision diagram, the 11-criteria trade-off analysis of hosting options H1–H3 and the portable profile P, a recommendation that records no choice, and open questions for the legal officer and owner.
- Status stays Proposed; no real data before signed approval on #2.

### 2026-12-03 - v0.1.0

- Initial planning baseline, first published in commit `8f0d09d`.
- Metadata, changelog and structure added per the internal cross-portfolio document standard; no change in substance.
