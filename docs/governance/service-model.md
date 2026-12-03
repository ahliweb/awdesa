# Service model

## Metadata

- Version: `v1.0.0`
- Last updated: `2026-12-04`
- Changeset: `Approved by the product owner on 2026-12-04 (#13): principles, catalogue, minimum contract terms and partner criteria in force; SLA, price and format values still set by owner before the first offer.`
- Tipe: `referensi`

> **Status: approved.** Principles, service catalogue, minimum contract terms and partner criteria approved by the product owner on 2026-12-04 (standard choice dialog), recorded on [issue #13](https://github.com/ahliweb/awdesa/issues/13). SLA values, prices, notice periods and export formats remain `(set by owner)` and must be set before the first commercial service is offered.

This document states how community support and commercial or managed services around AWDesa are meant to work. It draws only on existing repository documents ([GOVERNANCE.md](../../GOVERNANCE.md), [SUPPORT.md](../../SUPPORT.md), [TRADEMARK.md](../../TRADEMARK.md), [SECURITY.md](../../SECURITY.md), the [PRD](../product/PRD.md), the [IP policy](../compliance/ip-policy.md), the [regulatory register](../compliance/regulatory.md), the [threat model](../security/privacy-threat-model.md) and [quality and operations](../engineering/quality-operations.md)). It is not legal advice, sets no prices and promises no response times.

## Principles

- All core features are open. There is no core paywall ([GOVERNANCE.md](../../GOVERNANCE.md)).
- Self-hosting is allowed ([SUPPORT.md](../../SUPPORT.md)). There is no mandatory commercial hosting ([PRD](../product/PRD.md)).
- Commercial services cannot remove licence rights ([IP policy](../compliance/ip-policy.md)). Code stays AGPL-3.0-only.
- Open export and exit are required for every service ([PRD](../product/PRD.md), [quality and operations](../engineering/quality-operations.md)).
- No claim of government endorsement is made by AWDesa, the steward or any partner ([GOVERNANCE.md](../../GOVERNANCE.md)).
- Names and logos follow [TRADEMARK.md](../../TRADEMARK.md), which is itself proposed and separate from the code licence.

## Community support

Channels that exist today:

- Sanitized public issues on the public repository. Discussions only when enabled ([SUPPORT.md](../../SUPPORT.md)).
- Private vulnerability reporting through GitHub, as described in [SECURITY.md](../../SECURITY.md).

No response time is promised for community support. The acknowledgement target in [SECURITY.md](../../SECURITY.md) is a target, not an SLA. Never post resident data, secrets or exploit details in public issues.

## Commercial service catalogue

None of these services is offered yet ([SUPPORT.md](../../SUPPORT.md)). The list shows what could be offered once the owner decides.

| Service | Status | Scope notes |
|---|---|---|
| Migration | none offered yet | Import of existing village data under a signed agreement |
| Installation | none offered yet | Setup of a self-hosted instance |
| Hosting | none offered yet | Managed operation under an approved deployment profile |
| Training | none offered yet | Operators and village staff |
| Backup | none offered yet | Encrypted, geographically compliant backups with tested restore |
| Integration | none offered yet | Only integrations admitted through the integration admission process |
| Support / SLA | none offered yet | Terms set by the owner; see the SLA placeholders below |

## Minimum contract terms

Every commercial or managed-service contract must contain at least the following. Missing terms block signature.

1. **Roles and agreement.** Controller and processor roles are contractual ([regulatory register](../compliance/regulatory.md)). A controller/processor agreement is signed before any real data is handled ([quality and operations](../engineering/quality-operations.md)).
2. **Data location.** Processing, storage and backup follow the deployment profile approved under [ADR-0002](../adr/0002-privacy-and-residency.md), unless a documented lawful exception applies. Cloud providers are not assumed to satisfy it.
3. **Security and incident notification.** The provider follows the controls in the [threat model](../security/privacy-threat-model.md) and notifies the controller of incidents. The controller fulfills statutory notifications, including UU PDP Art 46 within 3 x 24 hours, as applicable ([SECURITY.md](../../SECURITY.md)). Notice period to the controller: `(set by owner)`.
4. **Data export.** The customer can export its data in open formats at any time and at exit. Formats: `(set by owner)`.
5. **Deletion and return on exit.** Data is returned and then deleted on exit, with written confirmation. Retention period after exit: `(set by owner)`.
6. **Continuity and exit plan.** A continuity and exit plan is agreed before go-live ([quality and operations](../engineering/quality-operations.md)). Restore objectives are tested and carry no guarantee.
7. **Source offer.** Network users of a modified covered program receive the AGPL section 13 source offer, matching the deployed version, without secrets or real data ([IP policy](../compliance/ip-policy.md)).
8. **Subcontractors.** Subcontractors and external services need the controller's prior approval and must pass integration admission. No resident data goes to external AI by default.
9. **No lock-in.** No term may restrict self-hosting, export, or moving to another provider, and none may remove AGPL rights.

## SLA terms

All values are placeholders. They are set by the owner and never invented in this document.

| Term | Value |
|---|---|
| Support hours | `(set by owner)` |
| Initial response time | `(set by owner)` |
| Resolution target | `(set by owner)` |
| Availability target | `(set by owner)` |
| Recovery point and time objectives | `(set by owner)` |
| Price and billing | `(set by owner)` |
| Remedies for missed targets | `(set by owner)` |

## Partners

A partner delivers services around AWDesa without owning it. Criteria derived from existing documents:

- **Licence compliance.** Honors AGPL-3.0-only, preserves notices, provides the source offer and does not remove licence rights ([IP policy](../compliance/ip-policy.md)).
- **Privacy.** Accepts the controller/processor terms above, the residency profile, and the default of no telemetry or resident data to third parties ([IP policy](../compliance/ip-policy.md), [ADR-0002](../adr/0002-privacy-and-residency.md)).
- **Trademark.** Uses names and logos only as allowed by [TRADEMARK.md](../../TRADEMARK.md): truthful compatibility or origin statements, no implied endorsement, distinct branding for forks where confusion is possible, and authorization for official logos and emblems.
- **No endorsement claim.** Makes no statement of government endorsement.
- **Contract minimums.** Signs the minimum contract terms above for its own customers.

The approval process, any partner register and any partner fees are not defined here and are for the owner to decide.

## Service flow

```mermaid
flowchart LR
  A[Service request] --> B[Scope and lawful basis]
  B --> C[Contract with export and exit terms]
  C --> D[Service delivery]
  D --> E[Exit and data export]
```

The flow shows that every request is scoped and given a lawful basis first, is covered by a contract that already contains export and exit terms, and ends with the customer's data exported in open formats.

## Decision record

Completed from the product owner's decision on 2026-12-04.

| Field | Value |
|---|---|
| Decision date | 2026-12-04 |
| Option chosen | Approve principles and terms (Disarankan) |
| SLA and price values set | No — remain `(set by owner)` until before the first commercial offer |
| Recorded on issue | [#13](https://github.com/ahliweb/awdesa/issues/13) |

## Changelog

### 2026-12-04 - v1.0.0

- Approved by the product owner (standard choice dialog, 2026-12-04, #13): status changed from proposed to approved; decision record filled. SLA, price, notice and format values remain `(set by owner)`.

### 2026-12-04 - v0.1.0

- New proposed service model document for issue #13 (AWDS-F13). Records no decision.
