import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  Layers,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

type RolloutStage = 1 | 2 | 3;

export function RolloutLabView() {
  const [selectedStage, setSelectedStage] = useState<RolloutStage>(2);

  const stages = [
    {
      id: 1 as RolloutStage,
      name: 'Stage 1: Shadow Mode',
      status: 'Completed (Simulated)',
      icon: Eye,
      summary:
        'AI analyses invoices silently in the background without influencing approval decisions.',
      hypothesis:
        'Extracting fields and flagging conflicts in shadow mode establishes baseline accuracy without risking financial errors.',
      metrics: [
        { label: 'Proposed evidence completeness', value: '≥ 95% fields' },
        { label: 'Proposed silent error ceiling', value: '< 1.0%' },
        { label: 'Minimum observation sample', value: '200 invoices / 2 weeks' },
      ],
      controls: [
        'Zero UI recommendations shown to reviewers',
        'Override comparison logged against human ERP entries',
      ],
      exitCriteria:
        'Promote to Stage 2 only when silent error rate < 1.0% and evidence completeness ≥ 95%.',
      killCriteria:
        'Halt if silent error rate exceeds 2.0% or latency exceeds 8s on > 5% of invoices.',
    },
    {
      id: 2 as RolloutStage,
      name: 'Stage 2: Assisted Review',
      status: 'Active Prototype Mode',
      icon: ShieldCheck,
      summary:
        'AI provides evidence-linked recommendations; humans approve every financial decision.',
      hypothesis:
        'Showing source snippets, conflicts, and explicit uncertainty reduces review time by ≥ 30% without causing Week-3 Trust Cliff.',
      metrics: [
        { label: 'Human review requirement', value: '100% of invoices' },
        { label: 'Proposed evidence coverage', value: '≥ 90% matched' },
        { label: 'Override-with-reason compliance', value: '100% enforced' },
      ],
      controls: [
        'Mandatory correction reason on every override',
        'Approval gate enforced above $1,000 threshold',
        'No payment initiation',
      ],
      exitCriteria:
        'Eligible for Stage 3 simulation only after 500+ assisted reviews with 0 unflagged bank/total mismatches.',
      killCriteria:
        'Revert to Shadow Mode if reviewers bypass conflict flags or post-approval reversals exceed 1.0%.',
    },
    {
      id: 3 as RolloutStage,
      name: 'Stage 3: Selective Auto-Approve (Simulation)',
      status: 'Proposed Future State',
      icon: Layers,
      summary:
        'Proposed future state for narrowly defined, low-risk invoices. Rollout simulation only—never initiates payments.',
      hypothesis:
        'Low-value, 3-way-matched invoices from verified suppliers can be auto-approved for review without human click-through.',
      metrics: [
        { label: 'Required evidence', value: '8/8 fields matched' },
        { label: 'Conflicts / duplicates', value: '0 allowed' },
        { label: 'Policy cap', value: 'Within configured threshold' },
      ],
      controls: [
        'Complete required evidence (Invoice + PO + GR + Supplier Master)',
        'Zero source conflicts and zero duplicate warnings',
        'Approved supplier record with unchanged bank suffix',
        'Never initiates actual payment',
      ],
      exitCriteria:
        'Continuous weekly audit sampling of 10% of auto-approved invoices.',
      killCriteria:
        'Immediate fallback to Stage 2 on any bank-suffix mismatch or duplicate slip.',
    },
  ];

  const active = stages.find((s) => s.id === selectedStage) || stages[1];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-900">
              Rollout Lab
            </h1>
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              Proposed thresholds · Simulation
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Three-stage AI deployment control centre. All thresholds are
            proposed targets, not measured production performance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {stages.map((st, idx) => {
          const Icon = st.icon;
          const isSelected = st.id === selectedStage;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setSelectedStage(st.id)}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/50 ring-1 ring-indigo-500'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`}
                />
                <span className="text-[11px] font-medium text-slate-500">
                  {st.status}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {st.name}
              </p>
              {idx < 2 && (
                <div className="mt-2 flex items-center gap-1 text-[11px] text-indigo-600">
                  <span>Gated promotion</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {active.name}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{active.summary}</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
          <span className="font-semibold text-slate-900">
            Stage hypothesis:{' '}
          </span>
          <span className="text-slate-700">{active.hypothesis}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {active.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-slate-200 p-3"
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                {m.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg border border-slate-200 p-4 space-y-2">
            <p className="font-semibold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Risk controls &amp; guardrails
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              {active.controls.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 space-y-2">
            <p className="font-semibold text-amber-950 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Promotion &amp; kill criteria
            </p>
            <p className="text-slate-700">
              <span className="font-medium">Promotion:</span>{' '}
              {active.exitCriteria}
            </p>
            <p className="text-red-800">
              <span className="font-medium">Kill criteria:</span>{' '}
              {active.killCriteria}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
          <ShieldAlert className="h-4 w-4 text-indigo-600 shrink-0" />
          Rollout simulation only. Proofline never initiates payments in any
          stage.
        </div>
      </div>
    </div>
  );
}
