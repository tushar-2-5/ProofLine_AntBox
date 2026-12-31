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
    <div className="min-h-screen bg-[#F5F7FB] flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#465CF5] text-white shadow-xs">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-semibold tracking-tight text-[#152238]">
                Proofline
              </span>
              <span className="ml-2 rounded-md bg-white border border-[#E5EAF1] px-2 py-0.5 text-[11px] font-medium text-[#68758A]">
                Sample workspace
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight text-[#152238]">
            Trust the evidence, not just the AI.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#68758A]">
            Review vendor invoices faster without a black box. Every extracted
            field links to its source, conflicts stay visible, and Proofline
            never initiates payments.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
                Select your role
              </span>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ROLES.map((r) => {
                  const selected = role === r.id;
                  const Icon = r.id === 'Finance & Ops' ? Briefcase : UserCheck;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#465CF5] bg-[#465CF5]/5 ring-1 ring-[#465CF5]'
                          : 'border-[#E5EAF1] bg-white hover:bg-[#F5F7FB]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${selected ? 'text-[#465CF5]' : 'text-[#68758A]'}`}
                      />
                      <p className="mt-2 text-xs font-semibold text-[#152238]">
                        {r.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#68758A]">
                        {r.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="onboarding-threshold"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#68758A]"
              >
                Demo approval threshold (USD)
              </label>
              <div className="mt-1.5 relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-[#68758A]">
                  $
                </span>
                <input
                  id="onboarding-threshold"
                  type="number"
                  min={0}
                  step={100}
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="block w-full rounded-lg border border-[#E5EAF1] bg-white pl-7 pr-3 py-2 text-sm text-[#152238] tabular-nums shadow-xs focus:border-[#465CF5]"
                />
              </div>
              <p className="mt-1.5 text-xs text-[#68758A]">
                Invoices above{' '}
                <span className="font-semibold text-[#152238] tabular-nums">
                  ${parsedThreshold.toLocaleString()}
                </span>{' '}
                require routing to an authorised approver.
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] p-3.5 border border-[#E5EAF1]">
            <ShieldCheck className="h-4 w-4 text-[#465CF5] mt-0.5 shrink-0" />
            <p className="text-xs text-[#68758A]">
              No bank connection, API key, or ERP setup required. Deterministic
              sample invoices are ready to inspect immediately.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onComplete(role, parsedThreshold, 'inv-0418')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#465CF5] px-4 py-3 text-sm font-medium text-white shadow-xs hover:bg-[#384ce0] transition-colors cursor-pointer"
          >
            Explore with sample invoices
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
