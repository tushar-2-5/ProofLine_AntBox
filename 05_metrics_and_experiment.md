# 05 — Metrics & Experiment Plan: Proofline

> **Note on Data Status:** All targets and thresholds below are **proposed targets** for pilot evaluation, not measured customer results. The current prototype uses deterministic demo data and `localStorage` state.

---

## 1. Core Metrics Framework

| Category | Metric Name | Definition & Formula | Measurement Window | Proposed Target | Instrumentation Status |
|---|---|---|---|---|---|
| **North Star** | **Verified Review Completion Rate** | `(Invoices reaching review_complete or approval_requested without post-approval reversal) / (Total invoices entered review)` | Weekly | **≥ 85%** | Partially instrumented (`status` + `auditLog` in `localStorage`; requires backend event sink for production) |
| **Activation** | **Time to First Useful Review** | Median elapsed time from onboarding start to first invoice reaching `review_complete` or `approval_requested` | First session (< 2 min target) | **≤ 120 seconds** | Requires timestamped onboarding-start & first-completion analytics events |
| **Retention** | **Week-3 Active Reviewer Retention** | `(Reviewers completing ≥ 3 invoice reviews in Week 3) / (Reviewers who completed ≥ 1 review in Week 1)` | Cohort Week 3 | **≥ 65%** | Requires user-level cohort tracking |
| **AI Guardrail 1** | **Silent Error / Unflagged Mismatch Rate** | `(Post-approval discrepancies discovered in ERP) / (Invoices marked ready_for_approval with 0 flagged fields)` | Monthly | **< 1.0%** | Requires downstream ERP reconciliation feedback |
| **AI Guardrail 2** | **Override-with-Reason Compliance** | `(Field corrections with non-empty reason) / (Total field corrections)` | Continuous | **100%** (enforced in UI) | Instrumented & enforced in `InvoiceDetailView.tsx` |

---

## 2. Baseline Measurement Method

1. **Pre-Proofline Baseline:** Time 10–15 manual invoice reviews (PDF + PO + Supplier Master cross-check) using a stopwatch or screen recording to establish baseline minutes-per-invoice and error-catch rate.
2. **Shadow Mode Baseline:** Run Proofline extraction in parallel with existing manual review for 2 weeks without surfacing recommendations to reviewers, measuring extraction accuracy against final human-entered ERP values.

---

## 3. Experiment: Shadow Mode → Assisted Review Ship-or-Kill Decision

- **Design:** 2-week Shadow Mode followed by 2-week Assisted Review (evidence citations + conflict flags + human approval gate).
- **Ship Criteria (all must pass):**
  1. Median review time decreases by **≥ 30%** vs. manual baseline.
  2. **0** unflagged bank-detail or total-amount mismatches reach payment.
  3. **≥ 80%** of reviewers rate evidence citations as "helpful" or "essential" in post-pilot check-in.
- **Kill / Pivot Criteria:**
  - If Silent Error Rate exceeds **2%** or reviewers bypass/ignore conflict flags, halt Assisted Review and tighten conflict-detection thresholds before retrying.
