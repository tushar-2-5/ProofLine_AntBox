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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5EAF1] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#465CF5]">
            Financial Operations Command
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#152238]">
            Overview
          </h1>
          <p className="mt-0.5 text-sm text-[#68758A]">
            Sample workspace · Approval threshold:{' '}
            <span className="font-medium text-[#152238] tabular-nums">
              ${threshold.toLocaleString()}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('inbox')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2 text-sm font-medium text-[#152238] hover:bg-[#F5F7FB] transition-colors cursor-pointer self-start shadow-2xs"
        >
          Open invoice inbox
          <ArrowRight className="h-4 w-4 text-[#68758A]" />
        </button>
      </div>

      {showFirstReviewBanner && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#16866A]/25 bg-[#16866A]/5 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-[#16866A] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#152238]">
                First review ready
              </p>
              <p className="text-xs text-[#68758A]">
                Sample invoices and source records are loaded. Start with the
                high-confidence case or inspect the conflicting scan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissBanner}
            className="text-xs font-medium text-[#16866A] hover:underline self-end sm:self-center cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
              Needs review
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C58A28]/10 text-[#C58A28]">
              <AlertTriangle className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold text-[#152238] tabular-nums">
            {needsReviewCount}
          </p>
          <p className="mt-1 text-xs text-[#68758A]">
            Conflicts or unreadable fields
          </p>
        </div>

        <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
              Ready for approval
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#465CF5]/10 text-[#465CF5]">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold text-[#152238] tabular-nums">
            {readyCount}
          </p>
          <p className="mt-1 text-xs text-[#68758A]">
            Evidence matched, awaiting human sign-off
          </p>
        </div>

        <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
              Approved for review
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16866A]/10 text-[#16866A]">
              <FileCheck2 className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold text-[#152238] tabular-nums">
            {approvedCount}
          </p>
          <p className="mt-1 text-xs text-[#68758A]">
            Completed or routed to approver
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {highConfCase && (
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between shadow-2xs hover:border-[#465CF5]/40 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#465CF5]">
                  Case A · High-confidence
                </span>
                <InvoiceStatusBadge status={highConfCase.status} />
              </div>
              <h2 className="mt-2.5 text-base font-semibold text-[#152238]">
                {highConfCase.supplier}{' '}
                <span className="font-mono text-xs text-[#68758A]">
                  ({highConfCase.invoiceNumber})
                </span>
              </h2>
              <p className="mt-1 text-sm text-[#68758A] tabular-nums">
                {highConfCase.evidenceSummary} · $
                {highConfCase.amount.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInvoice(highConfCase.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#465CF5] hover:text-[#384ce0] cursor-pointer self-start"
            >
              Inspect evidence &amp; complete review
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {conflictCase && (
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between shadow-2xs hover:border-[#C58A28]/50 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C58A28]">
                  Case B · Priority exception
                </span>
                <InvoiceStatusBadge status={conflictCase.status} />
              </div>
              <h2 className="mt-2.5 text-base font-semibold text-[#152238]">
                {conflictCase.supplier}{' '}
                <span className="font-mono text-xs text-[#68758A]">
                  ({conflictCase.invoiceNumber})
                </span>
              </h2>
              <p className="mt-1 text-sm text-[#68758A] tabular-nums">
                {conflictCase.evidenceSummary} · $
                {conflictCase.amount.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInvoice(conflictCase.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#465CF5] hover:text-[#384ce0] cursor-pointer self-start"
            >
              Resolve conflicts &amp; test approval gate
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-[#E5EAF1] bg-white shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E5EAF1] px-5 py-3.5">
          <h2 className="text-sm font-semibold text-[#152238]">
            Invoice review queue
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('inbox')}
            className="text-xs font-medium text-[#465CF5] hover:underline cursor-pointer"
          >
            Filter &amp; search ({invoices.length})
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5EAF1] text-left text-sm">
            <thead className="bg-[#F5F7FB] text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
              <tr>
                <th className="px-5 py-2.5">Supplier</th>
                <th className="px-5 py-2.5">Invoice #</th>
                <th className="px-5 py-2.5">Amount</th>
                <th className="px-5 py-2.5">Status</th>
                <th className="px-5 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1]/70">
              {invoices.map((inv) => (
                <tr
                  key={inv.id}
                  onClick={() => onOpenInvoice(inv.id)}
                  className="hover:bg-[#F5F7FB]/80 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3 font-medium text-[#152238] whitespace-nowrap">
                    {inv.supplier}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-[#68758A] whitespace-nowrap">
                    {inv.invoiceNumber}
                  </td>
                  <td className="px-5 py-3 font-semibold text-[#152238] tabular-nums whitespace-nowrap">
                    $
                    {inv.amount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <InvoiceStatusBadge status={inv.status} />
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <span className="text-xs font-medium text-[#465CF5]">
                      Review →
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-[#E5EAF1] bg-white shadow-2xs">
        <div className="flex items-center justify-between border-b border-[#E5EAF1] px-5 py-3.5">
          <h2 className="text-sm font-semibold text-[#152238]">
            Recent decision activity
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('audit')}
            className="text-xs font-medium text-[#465CF5] hover:underline cursor-pointer"
          >
            View Decision Ledger ({auditLog.length})
          </button>
        </div>
        <div className="divide-y divide-[#E5EAF1]/70">
          {auditLog.slice(0, 4).map((evt) => (
            <div
              key={evt.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 py-3 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#152238]">{evt.action}</span>
                <span className="text-[#68758A]">·</span>
                <span className="text-[#68758A]">{evt.detail}</span>
              </div>
              <div className="text-[#68758A] tabular-nums shrink-0">
                {evt.actor} · {evt.timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
