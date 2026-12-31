# 03 — PRD & Strategy: Proofline

**Product:** Proofline — Evidence-First AI Invoice Review Copilot  
**Target Persona:** SMB Finance & Operations Managers reviewing vendor invoices  
**Status:** Prototype v1 (Deterministic Demo Data)

---

## A. Problem Definition

### The Week-3 AI Trust Cliff
Early adoption of AI workflow copilots is often followed by abandonment around week 3. When an AI system makes a confident mistake, conceals uncertainty behind a single opaque score, or requires lengthy setup before delivering value, finance and operations teams revert to manual checking.

### Why Users Abandon AI Workflows
1. **Opaque extractions:** Extracted totals or dates appear without showing where in the source PDF or Purchase Order they came from.
2. **Silent guessing:** Partially unreadable scans or conflicting records are converted into confident-looking answers.
3. **Unsafe automation:** Tools blur the line between preparing a review and executing an irreversible financial action.
4. **No correction memory:** Overrides overwrite the record without preserving the original suggestion or the reviewer's reason.

### Selected Persona & Core Job-to-Be-Done
- **Persona:** SMB Finance & Operations Manager reviewing vendor invoices.
- **Job-to-Be-Done:** *"When vendor invoices arrive, help me identify missing, inconsistent, duplicate, or risky details so I can prepare an accurate review and route exceptions to an authorised approver without losing traceability."*

---

## B. Product Positioning

- **Value Proposition:** *Review invoices faster without asking people to trust a black box.*
- **Differentiation from Generic AI Copilots:** Generic copilots optimize for speed and single-number confidence. Proofline optimizes for **verifiability**: every key field links to an in-app source snippet, conflicts are shown side-by-side without picking a winner, and high-stakes approvals are strictly gated behind human confirmation.
- **Evidence-First Approach:**
  1. Evidence before confidence (`Evidence matched: 8/8 fields` + clickable source drawer).
  2. Uncertainty must be visible (`Needs review · Unreadable`, `Sources conflict`).
  3. Human control for consequential actions (no payment rails; explicit approval gate above threshold).
  4. Corrections are learning signals (before/after values + required reason in the audit log).

---

## C. Sprint Scope (1 AI Engineer + 1 Full-Stack Engineer · 4 Weeks)

1. **Evidence-Linked Extraction & Source Drawer**
   - Extract key invoice fields (supplier, invoice #, dates, PO #, terms, subtotal, tax, total) and attach clickable citations (`Invoice PDF · p.1`, `Purchase Order · p.1`, `Goods Receipt · p.1`, `Supplier Master · p.1`) that open a right-side evidence drawer with exact supporting snippets.
2. **Field-Level Conflict & Unreadable Review + Override Flow**
   - Surface source disagreements side-by-side and flag unreadable fields without guessing. Provide inline editing with a required correction reason, **Save correction**, and **Keep flagged** actions.
3. **Threshold Approval Guardrail & Persistent Audit Log**
   - Enforce an explicit confirmation gate for invoices exceeding the configured approval threshold (default `$1,000`), never initiating payment, and record every import, extraction, conflict, correction, and approval decision in a persistent audit log.

---

## D. Anti-Roadmap (Deliberately Excluded)

| Excluded Feature | Reason for Exclusion |
|---|---|
| **Direct Payment Execution / ACH Rails** | High financial/compliance risk; violates the core boundary that Proofline prepares reviews and humans/existing ERP systems execute payments. |
| **Live ERP / Accounting Integrations (NetSuite, QuickBooks)** | High integration effort; blocks fast day-one onboarding (< 2 minutes) before value is proven. |
| **Automated Vendor Email Follow-ups** | Risk of sending unverified or hallucinated claims to external suppliers without human sign-off. |
| **Custom ML Model Fine-Tuning Pipeline** | Premature infrastructure; deterministic/prompted extraction with human-override logging must be validated first. |

---

## E. AI Failure Matrix (Matches Implemented Behaviour)

| Failure Situation | Trigger Condition | UX Pattern | Exact User-Facing Microcopy | Fallback Behaviour | Feedback Signal Captured |
|---|---|---|---|---|---|
| **1. Low-confidence or unclear input** | Field cannot be read clearly from scan (e.g., smudged tax digit on `INV-2026-0422`). | Field-level `Needs review · Unreadable` badge, amber callout, source citation button, manual input. | *"We couldn’t read this field clearly. Check the source image before accepting a value."* | Leave field unresolved (`""`); block review completion until resolved or kept flagged; never guess. | Corrected field key, original suggestion, reviewer reason, and `wasUnreadable` flag. |
| **2. Conflicting sources** | Invoice value disagrees with PO or Supplier Master (e.g., `$4,860.00` vs `$4,680.00`; `•••• 9914` vs `•••• 4402`). | `Sources conflict` badge, red callout with side-by-side clickable source cards, and conflict comparison in `EvidenceDrawer`. | *"These sources disagree. We haven't selected a winner. Review both records before continuing."* | Block approval/completion for the invoice until reviewer resolves or explicitly keeps flagged. | Conflict field, chosen value, source used, and reviewer reason. |
| **3. User overrides AI** | Reviewer edits any flagged/conflicting field and clicks **Save correction**. | Inline editor with required reason input and before/after preservation. | *"Your correction will be used for this review. The original extraction will remain in the audit log."* | Preserve original `aiValue` alongside `currentValue`; append separate `Field corrected` audit event. | Original value, corrected value, required reason, actor (`You`), timestamp. |
| **4. High-stakes irreversible action** | Invoice total exceeds configured approval threshold (default `$1,000`). | Prominent amber **Approval gate** banner + `ApprovalConfirmModal` before routing. | *"This invoice exceeds your $1,000 approval threshold. Proofline will not initiate payment. An authorised approver must complete the existing payment process."* | Do not execute payment; route to `approval_requested` status and keep payment external. | Attempted action, threshold (`$1,000`), approval route, and human confirmation. |
