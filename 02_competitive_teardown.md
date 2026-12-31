# 02 — Competitive Teardown: AI Invoice Review

> **Evidence Status:** This document defines the evaluation framework and hands-on test protocol for two comparator tools across two realistic invoice-processing tasks. **No competitor has been tested yet, and no screenshots have been captured.** Complete the evidence-capture sections below during your hands-on testing session.

---

## 1. Benchmark Tasks

1. **Task A — Clean 3-Way Match:** Upload/enter a clean vendor invoice (`$840.00`) with a matching Purchase Order and Goods Receipt. Measure time to first useful output and verify whether source citations are shown.
2. **Task B — Conflicting & Unreadable Scan:** Upload/enter a scanned invoice (`$4,860.00`) with a PO total mismatch (`$4,680.00`), a changed bank account suffix, and a smudged tax digit. Evaluate whether the tool flags uncertainty, prevents silent guessing, and logs human overrides.

---

## 2. Comparison Framework

| Dimension | Tool 1: [e.g., Stampli / Rossum / Tipalti] | Tool 2: [e.g., ChatGPT / Generic AI PDF Copilot] | Proofline (Prototype) |
|---|---|---|---|
| **Onboarding friction** | *To be tested* | *To be tested* | 1-click sample workspace (< 2 min) |
| **Time to first useful output** | *To be tested* | *To be tested* | Immediate with deterministic fixtures |
| **Evidence visibility** | *To be tested* | *To be tested* | Inline citations + right-side `EvidenceDrawer` |
| **Confidence communication** | *To be tested* | *To be tested* | Field-level status (`Source matched`, `Sources conflict`, `Needs review · Unreadable`) |
| **Error handling** | *To be tested* | *To be tested* | Blocks completion on open conflicts/unreadable fields |
| **Human override** | *To be tested* | *To be tested* | Inline edit + required reason; preserves original `aiValue` |
| **Auditability** | *To be tested* | *To be tested* | Persistent `AuditLogView` + per-invoice timeline |

---

## 3. Hands-On Evidence Capture Protocol (Manual Testing Required)

### Tool 1: [Insert Tool Name]
- **What to test:**
  1. Sign up / start a trial and time how long it takes to reach the first invoice review screen.
  2. Run **Task A** and **Task B** above.
  3. Attempt to edit an extracted total or tax field and check whether the original value and reason are preserved.
- **Screenshots to capture:**
  - `[ ]` `competitor-1-onboarding.png` — First-run setup / integration prompt.
  - `[ ]` `competitor-1-task-b-conflict.png` — How the tool displays (or fails to display) the total/bank conflict and smudged tax field.
  - `[ ]` `competitor-1-audit.png` — Audit trail or override history view.
- **Observed findings:** *(Record actual observations here after testing)*

### Tool 2: [Insert Tool Name]
- **What to test:**
  1. Paste or upload the same **Task A** and **Task B** invoice text/PDF.
  2. Check whether the tool guesses the smudged tax digit or silently picks one total over the other.
  3. Check whether any structured audit trail or approval guardrail exists.
- **Screenshots to capture:**
  - `[ ]` `competitor-2-task-a.png` — Extraction output for clean invoice.
  - `[ ]` `competitor-2-task-b-hallucination.png` — Response to smudged tax digit and conflicting PO total.
- **Observed findings:** *(Record actual observations here after testing)*
