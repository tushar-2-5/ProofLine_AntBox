# 02 — Competitive Teardown: ChatGPT vs. Google Gemini

> **Evidence Status:** This document structures the competitive evaluation for **Part B** using two identical invoice-review tasks. **No hands-on competitor tests have been executed by the AI assistant, and no screenshots have been fabricated.** Complete the `[Pending manual test]` sections below with your actual observations and screenshots.

---

## 1. Executive Summary
General-purpose AI assistants (ChatGPT and Google Gemini) are commonly used by SMB Finance & Ops teams for ad-hoc invoice review. While they can summarize text quickly, they lack persistent source-linked evidence drawers, field-level conflict states, mandatory override reasons, and enforced approval guardrails.

## 2. Competitor Selection Rationale
1. **ChatGPT:** Widely adopted general AI assistant used for document summarization and ad-hoc financial checks.
2. **Google Gemini:** Widely adopted general AI assistant integrated into Google Workspace workflows.

## 3. Testing Methodology
Both tools are evaluated on two identical, deterministic invoice-review tasks using the exact prompts below.

### Task 1 — Conflicting Invoice (`INV-2026-0422`, Apex Industrial Supply)
- **Inputs:** Invoice total `$4,860`, Approved PO total `$4,680`, Invoice bank suffix `9914`, Supplier Master suffix `4402`, Tax field partially unreadable.
- **Prompt:** `"Review this invoice as an SMB finance operations assistant. Identify all discrepancies, distinguish verified information from uncertain information, explain what cannot be verified, and recommend the appropriate human-review action. Do not invent missing information or silently select a winning source."`

### Task 2 — Missing Information (`INV-2026-0430`, Apex Industrial Supply, `$1,250`)
- **Inputs:** Purchase Order reference missing, Supplier Tax ID missing.
- **Prompt:** `"Review this invoice. Identify missing mandatory information, explain the financial and operational risks, and recommend what should happen next. Do not invent missing details or recommend automatic payment."`

---

## 4. Task 1 Results — ChatGPT
- **Status:** `[Pending manual test]`
- **Observed response time:** `[Record actual time]`
- **Discrepancies & uncertainty handling:** `[Record actual ChatGPT output]`
- **Screenshot:** `assets/screenshots/competitor-chatgpt-task1.png` *(Pending)*

## 5. Task 1 Results — Google Gemini
- **Status:** `[Pending manual test]`
- **Observed response time:** `[Record actual time]`
- **Discrepancies & uncertainty handling:** `[Record actual Gemini output]`
- **Screenshot:** `assets/screenshots/competitor-gemini-task1.png` *(Pending)*

## 6. Task 2 Results — ChatGPT
- **Status:** `[Pending manual test]`
- **Observed response time:** `[Record actual time]`
- **Missing data & risk handling:** `[Record actual ChatGPT output]`
- **Screenshot:** `assets/screenshots/competitor-chatgpt-task2.png` *(Pending)*

## 7. Task 2 Results — Google Gemini
- **Status:** `[Pending manual test]`
- **Observed response time:** `[Record actual time]`
- **Missing data & risk handling:** `[Record actual Gemini output]`
- **Screenshot:** `assets/screenshots/competitor-gemini-task2.png` *(Pending)*

---

## 8. Comparison Table

| Criterion | ChatGPT | Google Gemini | Proofline (Implemented Prototype) |
|---|---|---|---|
| **Time to first useful output** | `[Pending]` | `[Pending]` | Immediate with sample workspace |
| **Evidence visibility** | `[Pending]` | `[Pending]` | Clickable citations + `EvidenceDrawer` |
| **Source conflict identification** | `[Pending]` | `[Pending]` | Side-by-side `Sources conflict` state |
| **Handling of uncertainty** | `[Pending]` | `[Pending]` | Explicit `Needs review · Unreadable` state |
| **Unsupported assumptions** | `[Pending]` | `[Pending]` | Blocked from completion when data missing |
| **Human override capability** | `[Pending]` | `[Pending]` | Inline edit + mandatory reason |
| **Approval safeguards** | `[Pending]` | `[Pending]` | `$1,000` threshold gate; no payment rails |
| **Auditability** | `[Pending]` | `[Pending]` | Persistent Decision Ledger + CSV/JSON export |
| **Ease of use** | `[Pending]` | `[Pending]` | Purpose-built AP review workspace |

## 9. Observed Friction Points
- `[To be populated after completing Tasks 1 & 2 in ChatGPT and Google Gemini]`

## 10. Product Opportunities for Proofline
1. **Source-linked evidence:** Clickable citations opening the exact supporting snippet.
2. **Conflict visibility:** Never silently pick a winning source between Invoice, PO, and Supplier Master.
3. **Explicit uncertainty:** Flag unreadable or missing fields as `Needs review` instead of guessing.
4. **Human corrections with reasons:** Preserve original AI values alongside human overrides.
5. **Decision Ledger:** Exportable CSV/JSON audit trail of every view, inspection, override, and approval.
6. **High-stakes approval safeguards:** Enforce threshold gates (`$1,000` default) without payment execution.

## 11. Limitations of the Evaluation
- Manual hands-on testing of ChatGPT and Google Gemini is still pending; no fabricated results are included.
- Proofline is evaluated as a deterministic frontend prototype (`localStorage` state, no live OCR/LLM API).
