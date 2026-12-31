import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  History,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { AuditEvent, InvoiceRecord, NavSection } from '../types/invoice';

interface TrustCenterViewProps {
  invoices: InvoiceRecord[];
  auditLog: AuditEvent[];
  threshold: number;
  onNavigate: (nav: NavSection) => void;
  onOpenInvoice: (id: string) => void;
}

export function TrustCenterView({
  invoices,
  auditLog,
  threshold,
  onNavigate,
  onOpenInvoice,
}: TrustCenterViewProps) {
  const totalInvoices = invoices.length;
  const completedOrRouted = invoices.filter(
    (i) =>
      i.status === 'review_complete' || i.status === 'approval_requested'
  ).length;
  const unresolvedExceptions = invoices.filter(
    (i) => i.status === 'needs_review'
  ).length;

  const totalFields = invoices.reduce((acc, inv) => acc + inv.fields.length, 0);
  const verifiedFields = invoices.reduce(
    (acc, inv) =>
      acc + inv.fields.filter((f) => f.status === 'matched').length,
    0
  );
  const coveragePct =
    totalFields > 0 ? Math.round((verifiedFields / totalFields) * 100) : 0;

  const humanCorrections = auditLog.filter(
    (e) => e.category === 'correction'
  ).length;
  const approvalEvents = auditLog.filter(
    (e) => e.category === 'approval' || e.category === 'review'
  ).length;

  const openConflicts = invoices.reduce(
    (acc, inv) =>
      acc + inv.fields.filter((f) => f.status === 'conflict').length,
    0
  );
  const openUnreadable = invoices.reduce(
    (acc, inv) =>
      acc + inv.fields.filter((f) => f.status === 'unreadable').length,
    0
  );
  const highValueAwaiting = invoices.filter(
    (i) =>
      i.amount > threshold &&
      i.status !== 'approval_requested' &&
      i.status !== 'review_complete'
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-900">
              Trust Center
            </h1>
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              Local demo metrics
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Live evidence coverage, open risks, and human-control signals
            computed from your workspace.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('inbox')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Invoices reviewed
            </span>
            <FileCheck2 className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {completedOrRouted} / {totalInvoices}
          </p>
          <p className="mt-1 text-xs text-indigo-600 inline-flex items-center gap-1">
            View invoice inbox <ArrowRight className="h-3 w-3" />
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('inbox')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Evidence coverage
            </span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {verifiedFields} / {totalFields} fields
          </p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#16866A] transition-all"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Independently source-verified fields ({coveragePct}%)
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exceptions')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-amber-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Unresolved exceptions
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {unresolvedExceptions}
          </p>
          <p className="mt-1 text-xs text-amber-700 inline-flex items-center gap-1">
            Open exceptions queue <ArrowRight className="h-3 w-3" />
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('audit')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Human corrections
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {humanCorrections}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Overrides with preserved reasons
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('audit')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Approval activity
            </span>
            <ShieldAlert className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {approvalEvents}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Reviews completed or routed
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('audit')}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Decision ledger events
            </span>
            <History className="h-4 w-4 text-slate-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {auditLog.length}
          </p>
          <p className="mt-1 text-xs text-indigo-600 inline-flex items-center gap-1">
            Inspect full ledger <ArrowRight className="h-3 w-3" />
          </p>
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900">Trust Health</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 flex items-center justify-between">
            <span className="text-slate-600">Outstanding source conflicts</span>
            <span
              className={`font-semibold ${openConflicts > 0 ? 'text-red-700' : 'text-emerald-700'}`}
            >
              {openConflicts} open
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 flex items-center justify-between">
            <span className="text-slate-600">Unresolved unreadable fields</span>
            <span
              className={`font-semibold ${openUnreadable > 0 ? 'text-amber-800' : 'text-emerald-700'}`}
            >
              {openUnreadable} open
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 flex items-center justify-between">
            <span className="text-slate-600">
              High-value (&gt;${threshold.toLocaleString()}) awaiting approval
            </span>
            <span className="font-semibold text-slate-900">
              {highValueAwaiting.length}
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 flex items-center justify-between">
            <span className="text-slate-600">Payment execution</span>
            <span className="font-semibold text-emerald-700">
              Disabled (Human-only)
            </span>
          </div>
        </div>

        {highValueAwaiting.length > 0 && (
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500 mb-2">
              High-value invoices awaiting authorised approval:
            </p>
            <div className="flex flex-wrap gap-2">
              {highValueAwaiting.map((inv) => (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => onOpenInvoice(inv.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100 cursor-pointer"
                >
                  {inv.invoiceNumber} · $
                  {inv.amount.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}
                  <ArrowRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
