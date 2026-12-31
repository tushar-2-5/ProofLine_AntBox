# Proofline — Final Release Checklist

**Product:** Proofline — Evidence-First AI Invoice Review Copilot  
**Phase:** Final Product Freeze

## 1. Completed Features
- Day-one onboarding (`Finance & Ops`, `$1,000` threshold, 1-click sample workspace)
- Overview, Invoice Inbox, and Exceptions queue
- High-confidence invoice review (`INV-2026-0418`, `Evidence matched: 8/8 fields`)
- Low-confidence & conflicting invoice review (`INV-2026-0422`, PO mismatch, bank suffix conflict, unreadable tax field)
- Evidence Intelligence drawer with highlighted source snippets and human-corrected vs. source-verified distinction
- Decision Ledger with event-type/invoice filters and CSV/JSON exports
- Trust Center with live workspace metrics and Trust Health breakdown
- Scenario Lab (8 deterministic scenarios including Duplicate, Missing Required Data, and Delayed AI Response)
- Rollout Lab (3-stage simulation: Shadow Mode, Assisted Review, Selective Auto-Approve)
- Guided Product Demo (8-step walkthrough)
- Approval guardrail (`$1,000` threshold confirmation modal; zero payment execution)
- `localStorage` persistence and **Reset demo**

## 2. Static Validation Status
- **Build (`npm run build` / `tsc -b && vite build`):** PASS
- **Lint (`npm run lint` / `oxlint`):** PASS (0 warnings, 0 errors across 21 files)

## 3. Pending Manual & Submission Items
- **Browser QA:** Pending manual pass at `http://localhost:5173/` (automated Chrome DevTools unavailable without `DevToolsActivePort`).
- **Screenshots:** 6 screenshots pending under `assets/screenshots/`.
- **Competitor Evidence:** Hands-on testing of 2 comparator tools pending in `02_competitive_teardown.md`.
- **Deployment:** Not yet deployed to Vercel (`vercel --prod` pending authentication).
- **Research Limitations:** `01_user_research.md` contains 10 participant records (`P01`–`P10`); 5 additional survey responses (or documented interview metadata) are needed to satisfy the assignment's 15-response threshold.
