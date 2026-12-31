import { ArrowRight, FlaskConical, RotateCcw } from 'lucide-react';

interface ScenarioLabViewProps {
  onLoadScenario: (scenarioId: string) => void;
  onResetDemo: () => void;
}

const SCENARIOS = [
  {
    id: 'clean',
    title: '1. Clean invoice — all evidence matches',
    badge: 'High confidence',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    description:
      'Northstar Logistics Ltd (INV-2026-0418, $840.00). All 8 fields match PO-8819, Goods Receipt GR-4412, and Supplier Master.',
  },
  {
    id: 'unreadable',
    title: '2. Unreadable invoice — smudged tax field',
    badge: 'Needs review',
    badgeClass: 'bg-amber-50 text-amber-800',
    description:
      'Apex Industrial Supply (INV-2026-0422). Tax (Line-item VAT) is partially illegible on the scan and requires manual entry with a reason.',
  },
  {
    id: 'po_mismatch',
    title: '3. Purchase order mismatch — total differs',
    badge: 'Source conflict',
    badgeClass: 'bg-red-50 text-red-700',
    description:
      'Apex Industrial Supply (INV-2026-0422). Invoice PDF shows $4,860.00 while approved PO-8834 shows $4,680.00.',
  },
  {
    id: 'bank_conflict',
    title: '4. Supplier bank conflict — different suffix',
    badge: 'Blocking risk',
    badgeClass: 'bg-red-50 text-red-700',
    description:
      'Apex Industrial Supply (INV-2026-0422). Invoice remit-to suffix (•••• 9914) differs from Supplier Master (•••• 4402).',
  },
  {
    id: 'duplicate',
    title: '5. Duplicate invoice — same number twice',
    badge: 'Duplicate check',
    badgeClass: 'bg-red-50 text-red-700',
    description:
      'Loads a duplicate submission of INV-2026-0418 from Northstar Logistics Ltd so you can inspect duplicate-detection handling.',
  },
  {
    id: 'high_value',
    title: '6. High-value invoice — exceeds threshold',
    badge: 'Approval gate',
    badgeClass: 'bg-indigo-50 text-indigo-700',
    description:
      'CloudScale Hosting Inc. (INV-2026-0425, $1,250.00). Clean evidence, but exceeds the $1,000 threshold and requires authorised approval.',
  },
  {
    id: 'missing_data',
    title: '7. Missing required data — PO & Tax ID absent',
    badge: 'Blocked review',
    badgeClass: 'bg-amber-50 text-amber-800',
    description:
      'Meridian Freight Partners (INV-2026-0430, $920.00). PO reference and Supplier Tax ID are missing; review is blocked until provided.',
  },
  {
    id: 'delayed_ai',
    title: '8. Delayed AI response — >8s simulated latency',
    badge: 'Timeout / Retry',
    badgeClass: 'bg-slate-100 text-slate-700',
    description:
      'Cobalt Cloud Services (INV-2026-0431, $640.00). Deterministic simulated latency > 8 seconds with Retry and Manual Review fallback.',
  },
];

export function ScenarioLabView({
  onLoadScenario,
  onResetDemo,
}: ScenarioLabViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl font-semibold text-slate-900">
              Scenario Lab
            </h1>
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              Demonstration data
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Load deterministic invoice scenarios to test evidence inspection,
            conflict resolution, overrides, and approval guardrails.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemo}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer self-start"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset all scenarios
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SCENARIOS.map((sc, idx) => (
          <div
            key={sc.id}
            className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between shadow-2xs hover:border-[#465CF5]/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#68758A]">
                  SCENARIO {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${sc.badgeClass}`}
                >
                  {sc.badge}
                </span>
              </div>
              <h2 className="mt-2.5 text-sm font-semibold text-[#152238]">
                {sc.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#68758A]">
                {sc.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5EAF1] flex items-center justify-between">
              <button
                type="button"
                onClick={() => onLoadScenario(sc.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#465CF5] hover:text-[#384ce0] cursor-pointer"
              >
                Load scenario
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
