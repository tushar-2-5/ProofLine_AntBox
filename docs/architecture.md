# Proofline Architecture

Proofline is a client-side React + TypeScript + Vite application designed around deterministic, evidence-first invoice review.

```mermaid
flowchart LR
    A[OnboardingView] --> B[useProoflineState]
    B <--> C[(localStorage)]
    B --> D[OverviewView & TrustCenterView]
    B --> E[InvoiceInboxView]
    E --> F[InvoiceDetailView]
    F --> G[EvidenceDrawer]
    F --> H[ApprovalConfirmModal]
    B --> I[ScenarioLabView]
    B --> J[RolloutLabView]
    B --> K[AuditLogView / Decision Ledger]
```

## Key Modules
- `src/types/invoice.ts`: Strict TypeScript models for invoices, fields, citations, conflicts, and audit events.
- `src/data/fixtures.ts`: Deterministic demo fixtures (clean, conflicting, duplicate, missing data, delayed AI).
- `src/hooks/useProoflineState.ts`: State management, `localStorage` persistence, and audit event recording.
- `src/components/`: Modular UI views for onboarding, inbox, evidence inspection, Trust Center, Scenario Lab, Rollout Lab, and Decision Ledger.
