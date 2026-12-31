# Product Decisions & Trade-offs

1. **Evidence before confidence scores:** Instead of an opaque percentage, Proofline shows field-level source matches (`Evidence matched: 8/8 fields`) and clickable source snippets.
2. **Human-corrected vs. source-verified:** Manual overrides are labelled `Human-corrected (not source-verified)` and excluded from source-verified coverage metrics.
3. **Human-only payment boundary:** Proofline never initiates payments. Invoices above the configured threshold (`$1,000` default) require explicit confirmation to route to an authorised approver.
4. **Deterministic local state:** Using `localStorage` and deterministic fixtures enables < 2 minute onboarding without backend or API key setup.
