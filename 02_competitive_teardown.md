# 02 — Competitive Teardown

**Product:** Proofline — Evidence-First AI Invoice Review Copilot  
**Target persona:** SMB Finance & Operations Managers reviewing vendor invoices  
**Competitors evaluated:** ChatGPT and Google Gemini  
**Tasks:** Conflicting invoice review and missing-information review

> **Evidence status:** This document analyses the ChatGPT outputs generated in the assignment conversation and the Google Gemini outputs supplied by the project owner. It does not claim independent timing measurements, live product UI observations, or screenshots that have not been captured. Add genuine screenshots from the two tools before marking the screenshot requirement complete.

## 1. Executive summary

Both tools were able to identify the main issues in the supplied invoice scenarios and recommend human review rather than automatic payment. ChatGPT provided a concise, conservative response. Gemini provided a more extensive finance-operations analysis, including arithmetic checks, additional evidence requests, and a cross-invoice risk connection.

The most useful product opportunity for Proofline is not simply generating a longer answer. It is making every decision auditable at the field level: show the source, display conflicting values side by side, make missing evidence explicit, preserve human corrections with reasons, and block unsafe completion until required exceptions are handled.

The outputs also show why generated analysis must be distinguished from verified evidence. Neither tool had access to the original invoice PDF, approved PO document, goods receipt, or supplier master record in these text-only tasks. Their conclusions were based only on the scenario details supplied in the prompt.

## 2. Competitor selection rationale

- **ChatGPT:** A general-purpose conversational AI assistant commonly used to interpret documents and reason over supplied business information.
- **Google Gemini:** A general-purpose AI assistant used for summarisation, analysis, and structured reasoning over supplied information.

The comparison focuses on how each responds to the same finance-operations prompts. It does not claim a comprehensive evaluation of either product's full feature set.

## 3. Testing methodology

Two identical task scenarios were supplied to both assistants:

1. **Task 1 — Conflicting invoice:** `INV-2026-0422`, Apex Industrial Supply. Invoice total `$4,860`; approved PO total `$4,680`; invoice bank suffix `9914`; Supplier Master suffix `4402`; tax field partially unreadable.
2. **Task 2 — Missing information:** `INV-2026-0430`, Apex Industrial Supply, amount `$1,250`; PO reference and Supplier Tax ID missing.

The requested behaviour was to identify discrepancies, state uncertainty, avoid inventing missing information, and recommend appropriate human review without approving or initiating payment.

**Measurement limitations:** No reliable response-time measurements were captured. The tasks were text-only; no original source documents were provided to either assistant. No independent OCR, ERP, PO, goods-receipt, or Supplier Master verification was performed during this comparison.

## 4. Task 1 results — ChatGPT

### Observed output

ChatGPT identified:
- Invoice total `$4,860` versus PO total `$4,680` (difference `$180`).
- Invoice bank suffix `9914` versus Supplier Master suffix `4402`.
- The partially unreadable tax field as unverified.

It recommended holding the invoice, requesting supplier clarification, verifying the bank details using a trusted contact, obtaining tax evidence, and requiring authorised human review before approval.

### Strengths observed

- Correctly kept both source values visible rather than choosing a winner.
- Identified the bank mismatch and unreadable tax as reasons for human review.
- Recommended no automatic payment.
- Explicitly stated that the original documents were unavailable for independent inspection.

### Limitations observed

- The response was relatively concise and did not fully quantify the subtotal/tax arithmetic implied by the supplied values.
- It did not provide field-level source citations because no source files were available in the task.
- Its recommendations were advisory text, not an operational workflow with correction controls, approval gates, or a persistent audit trail.

## 5. Task 1 results — Google Gemini

### Observed output

Gemini identified:
- Bank suffix mismatch: `9914` versus `4402`.
- Invoice total overage: `$180` (approximately `3.85%` of the PO total).
- Invoice subtotal overage: `$160`.
- Implied invoice tax of `$380` (`$4,860 - $4,480`) versus PO estimated tax `$360`.
- An unreadable tax line and missing supporting records.

It recommended placing the invoice on hold, independently verifying any bank change using a trusted Supplier Master contact, obtaining a legible invoice and goods receipt, checking for PO amendments, and completing human review.

### Strengths observed

- More detailed arithmetic analysis than the ChatGPT response.
- Requested a clean invoice, goods receipt, PO amendment, and independent bank-change verification.
- Distinguished calculations that reconcile from facts that cannot be independently verified.
- Gave a clear payment-hold recommendation and did not authorise payment.

### Limitations and caution points

- The output described "price/quantity variances" even though no invoice quantities or line-item quantities were supplied. The amount variance is supported; a quantity variance is not established by the supplied data.
- It characterised the bank mismatch as a potential fraud / Business Email Compromise indicator. This is a reasonable risk to investigate, but the mismatch alone does not prove fraud.
- It calculated implied tax from the supplied totals. This is arithmetic inference, not verification of the actual tax charged; the source tax field remains unreadable.
- Like ChatGPT, Gemini did not inspect source documents or provide source-linked evidence in this text-only test.

## 6. Task 2 results — ChatGPT

### Observed output

ChatGPT identified the missing PO reference and Supplier Tax ID, explained that authorisation and supplier tax identity could not be verified, and recommended requesting the missing details before approval.

### Strengths observed

- Did not invent a PO reference or Tax ID.
- Identified the missing fields as blockers to reliable invoice review.
- Recommended human verification rather than automatic approval.

### Limitations observed

- The response did not provide a structured evidence checklist for goods/service receipt, duplicate checking, or supplier remittance details.
- It did not connect the missing-data case to the separate bank-detail conflict from Task 1 in the same depth as Gemini.
- It offered advice, not enforceable workflow controls or an audit record.

## 7. Task 2 results — Google Gemini

### Observed output

Gemini identified the missing PO reference and Supplier Tax ID, and also noted other unprovided items such as subtotal/tax breakdown, receipt confirmation, payment terms, due date, and remittance details. It recommended placing the invoice on hold, checking Supplier Master records, requesting a compliant reissued invoice, obtaining internal approval if no PO exists, and re-running AP review when evidence arrives.

It also related this invoice to the prior Apex invoice's unresolved bank mismatch.

### Strengths observed

- Expanded the missing-information checklist beyond the two explicitly missing fields.
- Explained procurement, duplicate-payment, tax-compliance, and supplier-fraud risks.
- Used the prior Task 1 context to flag an additional vendor-level risk.
- Recommended a clear hold-and-remediate workflow.

### Limitations and caution points

- The response made broader compliance and vendor-risk recommendations that would need validation against the organisation's actual policies and jurisdiction.
- The link to the prior Apex invoice is useful conversational context, but it is not independent proof that the two invoices are related to the same underlying issue.
- No original invoice, Supplier Master, or receipt documents were available for source verification.

## 8. Comparison matrix

| Criterion | ChatGPT — observed | Gemini — observed | Proofline product opportunity |
|---|---|---|---|
| Onboarding friction | Not measured in this text-only task | Not measured in this text-only task | Reduce setup; provide ready-to-review demo invoices |
| Time to first useful output | Not measured | Not measured | Measure time from opening invoice to first evidence-backed result |
| Evidence visibility | Reasoned from prompt text; no source links | Reasoned from prompt text; no source links | Field-level source citations and supporting snippets |
| Conflict identification | Identified total and bank conflicts | Identified conflicts and quantified amount/tax arithmetic | Keep both source values visible; never silently select a winner |
| Uncertainty handling | Flagged unreadable tax and lack of original documents | Flagged unreadable tax; distinguished arithmetic inference from verification | Separate source-verified, unreadable, missing, and conflicting states |
| Unsupported assumptions | Conservative, but limited depth | More detailed; included a quantity-variance phrase without quantity evidence | Validate every claim against available source fields |
| Human override | Recommended human review; no workflow controls | Recommended hold and remediation; no workflow controls | Correction with required reason and preserved original value |
| Approval safeguards | Advised against automatic payment | Explicit hold / authorised review recommendation | Enforce approval threshold and keep payment execution disabled |
| Auditability | No persistent audit log in the response | No persistent audit log in the response | Decision Ledger with actor, timestamp, action, and before/after values |

## 9. Observed friction points and product opportunities

1. **Textual reasoning is not the same as source evidence.** Both assistants reasoned from the prompt, but neither could independently inspect the original invoice and related records. Proofline therefore exposes supporting source text and document references for each field.
2. **A plausible inference can be mistaken for a verified fact.** Gemini's implied tax calculation is useful, but it cannot make the unreadable tax field verified. Proofline separates arithmetic inference from source verification.
3. **Risk language needs calibration.** A bank mismatch warrants a payment hold and trusted-channel verification, but does not by itself prove fraud. Proofline keeps the conflict visible without declaring a fraud finding.
4. **Recommendations need enforceable workflow controls.** Both assistants can recommend human approval; Proofline provides correction reasons, exception states, approval thresholds, and an audit trail.
5. **Missing evidence must block unsafe completion.** Proofline's missing-data scenario is designed to prevent a review from appearing complete when required fields are absent.

## 10. Proofline differentiation

Proofline is designed to move from conversational advice to a structured review workflow:

- **Evidence Intelligence:** Links fields to deterministic demo source records and displays supporting snippets, page references, and conflict states.
- **Conflict visibility:** Shows invoice and PO values side by side without automatically selecting a winner.
- **Human correction:** Requires a correction reason and preserves the original value. A human correction is not automatically labelled independently source-verified.
- **Decision Ledger:** Records review actions, evidence inspections, corrections, and approval-related events.
- **Approval safeguards:** Routes high-value or unresolved cases for authorised review; the prototype does not initiate payments.
- **Scenario Lab:** Demonstrates clean, unreadable, conflicting, duplicate, high-value, missing-data, and delayed-response cases using deterministic demo fixtures.

These are prototype capabilities using deterministic sample data, not claims of production AI/OCR or ERP integration.

## 11. Limitations and evidence still required

- The two tasks were text-only. Neither assistant received the original invoice PDF, PO, goods receipt, or Supplier Master document.
- Response times were not recorded; no comparative speed claim is made.
- Actual screenshots of the ChatGPT and Gemini outputs must be captured and added under `assets/screenshots/` before claiming screenshot evidence is complete.
- The observed outputs are specific to the prompts and context used; they are not a comprehensive benchmark of either product.
- Any final conclusion should be limited to the tested tasks and the actual outputs recorded above.

## Screenshot index

Add actual screenshots after capturing them. Suggested filenames:

- `assets/screenshots/part-b-chatgpt-task-1.png`
- `assets/screenshots/part-b-chatgpt-task-2.png`
- `assets/screenshots/part-b-gemini-task-1.png`
- `assets/screenshots/part-b-gemini-task-2.png`

Do not create placeholder images or mark missing screenshots as captured.
