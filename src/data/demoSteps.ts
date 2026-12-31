export interface DemoStep {
  title: string;
  description: string;
}

export const DEMO_STEPS: DemoStep[] = [
  {
    title: '1. Clean invoice',
    description: 'Inspect INV-2026-0418 where 8/8 fields match source records.',
  },
  {
    title: '2. Evidence inspection',
    description:
      'Click any citation (e.g. Invoice PDF · p.1) to open the Evidence Intelligence drawer.',
  },
  {
    title: '3. Conflicting invoice',
    description:
      'Review INV-2026-0422 with total mismatch ($4,860 vs $4,680) and bank suffix conflict.',
  },
  {
    title: '4. Human correction',
    description:
      'Enter a corrected value and required reason, then click Save correction.',
  },
  {
    title: '5. Decision Ledger',
    description:
      'Verify original and corrected values are preserved in the chronological ledger.',
  },
  {
    title: '6. Trust Center',
    description:
      'Inspect live evidence coverage, open exceptions, and Trust Health metrics.',
  },
  {
    title: '7. High-value approval',
    description:
      'Open INV-2026-0425 ($1,250.00) to test the $1,000 approval guardrail.',
  },
  {
    title: '8. Rollout Lab',
    description:
      'Explore Shadow Mode, Assisted Review, and Selective Auto-Approve simulation.',
  },
];
