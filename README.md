# Proofline

**Evidence-first AI invoice review copilot for SMB Finance & Operations Managers.**

*Review invoices faster without asking people to trust a black box.*

- **Live Demo (Render):** https://proofline-antbox.onrender.com/
- **GitHub Repository:** https://github.com/tushar-2-5/ProofLine_AntBox

---

## Problem Statement

Finance and operations teams often abandon AI workflow tools around week 3 (the **Week-3 AI Trust Cliff**) when an AI makes a confident mistake, hides uncertainty behind an opaque score, or blurs the line between preparing a review and executing an irreversible financial action.

## Solution Overview

Proofline prepares vendor invoice reviews while keeping humans in control:
- **Evidence before confidence:** Every key extracted field links to its supporting source snippet (`Invoice PDF · p.1`, `Purchase Order · p.1`, `Goods Receipt · p.1`, `Supplier Master · p.1`).
- **Visible uncertainty:** Unreadable fields and conflicting sources are explicitly flagged (`Needs review · Unreadable`, `Sources conflict`)—never silently guessed.
- **Human override with memory:** Reviewers can edit any flagged field with a required reason; the original AI suggestion is preserved in the audit log.
- **Approval guardrail:** Invoices exceeding the configured threshold (default `$1,000`) require explicit confirmation to route to an authorised approver. Proofline **never** initiates payments.

---

## Key Features

- **Day-One Onboarding:** Select role (`Finance & Ops`) and approval threshold (`$1,000`), then click **Explore with sample invoices** to reach a first useful result in under 2 minutes.
- **Invoice Inbox & Exceptions Queue:** Searchable, filterable table with queue summary cards (`Needs review`, `Ready for approval`, `Approved for review`).
- **Evidence Intelligence Drawer:** Click any inline citation to inspect the source document title, page, highlighted supporting snippet, evidence status, and uncertainty reason.
- **Trust Center:** Live workspace metrics (invoices reviewed, independently source-verified evidence coverage, unresolved exceptions, human corrections, approval activity) and Trust Health breakdown.
- **Scenario Lab (8 Scenarios):** Clean invoice, Unreadable invoice, PO mismatch, Supplier bank conflict, Duplicate invoice, High-value invoice, Missing required data, and Delayed AI response (>8s simulated latency).
- **Rollout Lab:** Interactive 3-stage AI deployment control centre (Shadow Mode, Assisted Review, Selective Auto-Approve simulation).
- **Decision Ledger & Exports:** Chronological audit trail with event-type/invoice filters and browser-native CSV/JSON export, persisted in `localStorage` with a **Reset demo** option.
- **Guided Product Demo:** Non-obstructive 8-step walkthrough via **Start Product Demo**.

---

## Architecture & Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, `lucide-react`
- **State & Persistence:** `useProoflineState` hook backed by `localStorage` (`proofline_demo_v1_*`)
- **Demo Data:** Deterministic in-app fixtures (`src/data/fixtures.ts`)—no external AI API, database, authentication, or payment integration.

---

## Setup Instructions

```bash
npm install
npm run dev
```

Build & lint checks:

```bash
npm run build
npm run lint
```

---

## Screenshots

*(Manual browser screenshots to be added under `assets/screenshots/` after enabling Chrome remote debugging or opening `http://localhost:5173/`)*

1. Dashboard (`assets/screenshots/01-dashboard.png`)
2. High-confidence evidence view (`assets/screenshots/02-high-confidence-evidence.png`)
3. Low-confidence conflict view (`assets/screenshots/03-low-confidence-conflict.png`)
4. Correction interface (`assets/screenshots/04-correction-interface.png`)
5. Updated audit log (`assets/screenshots/05-updated-audit-log.png`)
6. Approval safeguard (`assets/screenshots/06-approval-safeguard.png`)

---

## Assignment Documentation

- [01_user_research.md](./01_user_research.md) 
- [02_competitive_teardown.md](./02_competitive_teardown.md)
- [03_prd_and_strategy.md](./03_prd_and_strategy.md)
- [05_metrics_and_experiment.md](./05_metrics_and_experiment.md)
