import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
} from 'lucide-react';
import type { AuditEvent, InvoiceRecord, NavSection } from '../types/invoice';
import { InvoiceStatusBadge } from './StatusBadge';

interface OverviewViewProps {
  invoices: InvoiceRecord[];
  auditLog: AuditEvent[];
  threshold: number;
  showFirstReviewBanner: boolean;
  onDismissBanner: () => void;
  onOpenInvoice: (id: string) => void;
  onNavigate: (nav: NavSection) => void;
}

export function OverviewView({
  invoices,
  auditLog,
  threshold,
  showFirstReviewBanner,
  onDismissBanner,
  onOpenInvoice,
  onNavigate,
}: OverviewViewProps) {
  const needsReviewCount = invoices.filter(
    (i) => i.status === 'needs_review'
  ).length;
  const readyCount = invoices.filter(
    (i) => i.status === 'ready_for_approval'
  ).length;
  const approvedCount = invoices.filter(
    (i) =>
      i.status === 'approval_requested' || i.status === 'review_complete'
  ).length;

  const highConfCase = invoices.find((i) => i.isHighConfidenceDemo);
  const conflictCase = invoices.find((i) => i.isConflictDemo);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Overview</h1>
          <p className="text-sm text-slate-500">
            Sample workspace · Approval threshold: $
            {threshold.toLocaleString()}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('inbox')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer self-start"
        >
          Open full inbox
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {showFirstReviewBanner && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-sm font-medium text-emerald-900">
                First review ready
              </p>
              <p className="text-xs text-emerald-700">
                Sample invoices and source records are loaded. Start with the
                high-confidence case or inspect the conflicting scan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissBanner}
            className="text-xs font-medium text-emerald-800 hover:underline self-end sm:self-center cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Needs review
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {needsReviewCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Conflicts or unreadable fields
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Ready for approval
            </span>
            <Clock className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {readyCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Evidence matched, awaiting human sign-off
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Approved for review
            </span>
            <FileCheck2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {approvedCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Completed or routed to approver
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {highConfCase && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-indigo-600">
                  Demo Case A · High-confidence
                </span>
                <InvoiceStatusBadge status={highConfCase.status} />
              </div>
              <h2 className="mt-2 text-base font-semibold text-slate-900">
                {highConfCase.supplier} ({highConfCase.invoiceNumber})
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {highConfCase.evidenceSummary} · $
                {highConfCase.amount.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInvoice(highConfCase.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer self-start"
            >
              Inspect evidence &amp; complete review
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {conflictCase && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-amber-700">
                  Demo Case B · Conflicts &amp; unreadable scan
                </span>
                <InvoiceStatusBadge status={conflictCase.status} />
              </div>
              <h2 className="mt-2 text-base font-semibold text-slate-900">
                {conflictCase.supplier} ({conflictCase.invoiceNumber})
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {conflictCase.evidenceSummary} · $
                {conflictCase.amount.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInvoice(conflictCase.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer self-start"
            >
              Resolve conflicts &amp; test approval gate
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            Recent audit activity
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('audit')}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            View all ({auditLog.length})
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {auditLog.slice(0, 4).map((evt) => (
            <div
              key={evt.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 py-3 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium text-slate-900">{evt.action}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{evt.detail}</span>
              </div>
              <div className="text-slate-400 shrink-0">
                {evt.actor} · {evt.timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
