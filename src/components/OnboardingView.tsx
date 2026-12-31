import { useState } from 'react';
import { ArrowRight, Briefcase, FileCheck2, ShieldCheck, UserCheck } from 'lucide-react';

interface OnboardingViewProps {
  defaultRole: string;
  defaultThreshold: number;
  onComplete: (role: string, threshold: number, openInvoiceId?: string) => void;
}

const ROLES = [
  { id: 'Finance & Ops', label: 'Finance & Ops', desc: 'Daily AP review & exceptions' },
  { id: 'Controller / Approver', label: 'Controller / Approver', desc: 'Threshold sign-off & audit' },
  { id: 'Operations Lead', label: 'Operations Lead', desc: 'Vendor & delivery matching' },
];

export function OnboardingView({
  defaultRole,
  defaultThreshold,
  onComplete,
}: OnboardingViewProps) {
  const [role, setRole] = useState(defaultRole);
  const [threshold, setThreshold] = useState(String(defaultThreshold));
  const parsedThreshold = Math.max(0, Number(threshold) || 1000);

  return (
    <div className="min-h-screen bg-[#F3F6FC] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E3E9F2] bg-white shadow-lg grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-[#101A35] text-white p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5146F5] text-white">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Proofline
              </span>
            </div>

            <h1 className="mt-8 text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
              Smarter Invoice Review. Greater Financial Trust.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Evidence-first AI verification with source-linked citations,
              visible conflicts, and human-controlled approval gates.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#16A085] shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-slate-300">
              Deterministic sample workspace. No bank connection, API key, or
              payment execution required.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <h2 className="text-lg font-semibold text-[#152238]">
            Choose your role
          </h2>
          <p className="mt-1 text-xs text-[#69778C]">
            Configure your review workspace in under two minutes.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {ROLES.map((r) => {
              const selected = role === r.id;
              const Icon = r.id === 'Finance & Ops' ? Briefcase : UserCheck;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#5146F5] bg-[#5146F5]/5 ring-1 ring-[#5146F5]'
                      : 'border-[#E3E9F2] bg-white hover:bg-[#F3F6FC]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${selected ? 'text-[#5146F5]' : 'text-[#69778C]'}`}
                  />
                  <p className="mt-2 text-xs font-semibold text-[#152238]">
                    {r.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#69778C]">{r.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <label
              htmlFor="onboarding-threshold"
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#69778C]"
            >
              Demo approval threshold (USD)
            </label>
            <div className="mt-1.5 relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-[#69778C]">
                $
              </span>
              <input
                id="onboarding-threshold"
                type="number"
                min={0}
                step={100}
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="block w-full rounded-lg border border-[#E3E9F2] bg-white pl-7 pr-3 py-2 text-sm text-[#152238] tabular-nums focus:border-[#5146F5]"
              />
            </div>
            <p className="mt-1.5 text-xs text-[#69778C]">
              Invoices above{' '}
              <span className="font-semibold text-[#152238] tabular-nums">
                ${parsedThreshold.toLocaleString()}
              </span>{' '}
              require routing to an authorised approver.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onComplete(role, parsedThreshold, 'inv-0418')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5146F5] px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#4338ca] transition-colors cursor-pointer"
          >
            Explore with sample invoices
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
