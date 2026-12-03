# Workflow/SOP baseline
```mermaid
flowchart TD
 A[Citizen or clerk submits] --> B[Validate]
 B -->|Incomplete| C[Return for correction]
 C --> A
 B -->|Valid| D[Assigned verifier]
 D -->|Reject with reason| E[Close or appeal]
 D -->|Verified| F[Authorized approver]
 F -->|Approved| G[Immutable document draft]
 G --> H{Signature required}
 H -->|Yes| I[Approved PSrE]
 H -->|No| J[Issue]
 I -->|Verified| J
 J --> K[Notify and archive]
```
SOP: reference/SLA, verify requirements and authority, no invisible changes to applicant facts; maker-checker, atomic numbering, signature validation, versioned correction/cancellation, audit/retention/appeal. Offline provisional UUID draft only; pending sync; no final number/signature without authority. Encrypted local queue, bounded credentials, reconciliation, conflict review. Test partition, replay, time skew, revocation, stale records and restore. Full BPMN 2.0 per service and signed SOP pending.
