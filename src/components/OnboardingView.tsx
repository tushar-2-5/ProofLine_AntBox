import { useState } from 'react';
import { ArrowRight, FileCheck2, ShieldCheck } from 'lucide-react';

interface OnboardingViewProps {
  defaultRole: string;
  defaultThreshold: number;
  onComplete: (role: string, threshold: number, openInvoiceId?: string) => void;
}

export function OnboardingView({
  defaultRole,
  defaultThreshold,
  onComplete,
}: OnboardingViewProps) {
  const [role, setRole] = useState(defaultRole);
  const [threshold, setThreshold] = useState(String(defaultThreshold));

  const parsedThreshold = Math.max(0, Number(threshold) || 1000);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-lg">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Proofline
            </span>
            <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              Sample workspace
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Evidence-first invoice review
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Review vendor invoices faster without trusting a black box. Every
            extracted field links to its source, conflicts stay visible, and
            Proofline never initiates payments.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="onboarding-role"
                className="block text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                Your role
              </label>
              <select
                id="onboarding-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-xs focus:border-indigo-500"
              >
                <option value="Finance & Ops">Finance &amp; Ops</option>
                <option value="Controller / Approver">
                  Controller / Approver
                </option>
                <option value="Operations Lead">Operations Lead</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="onboarding-threshold"
                className="block text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                Demo approval threshold (USD)
              </label>
              <div className="mt-1.5 relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-slate-500">
                  $
                </span>
                <input
                  id="onboarding-threshold"
                  type="number"
                  min={0}
                  step={100}
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="block w-full rounded-lg border border-slate-300 bg-white pl-7 pr-3 py-2 text-sm text-slate-900 shadow-xs focus:border-indigo-500"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Invoices above ${parsedThreshold.toLocaleString()} require
                routing to an authorised approver.
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-slate-50 p-3 border border-slate-200/80">
            <ShieldCheck className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
            <p className="text-xs text-slate-600">
              No bank connection, API key, or ERP setup required. Deterministic
              sample invoices are ready to inspect immediately.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => onComplete(role, parsedThreshold, 'inv-0418')}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Explore with sample invoices
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
