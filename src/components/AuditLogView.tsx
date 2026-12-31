import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  FileText,
  ShieldAlert,
} from 'lucide-react';
import type { AuditCategory, AuditEvent } from '../types/invoice';

interface AuditLogViewProps {
  events: AuditEvent[];
  onSelectInvoice: (invoiceId: string) => void;
}

const CATEGORY_LABELS: Record<AuditCategory, string> = {
  import: 'Import',
  extraction: 'Extraction',
  view: 'Invoice opened',
  evidence: 'Evidence inspected',
  conflict: 'Conflict',
  correction: 'Correction',
  approval: 'Approval',
  review: 'Review',
  system: 'System',
};

function CategoryIcon({ category }: { category: AuditCategory }) {
  switch (category) {
    case 'conflict':
      return <AlertTriangle className="h-3.5 w-3.5 text-[#D84A4A]" />;
    case 'correction':
      return <Edit3 className="h-3.5 w-3.5 text-[#465CF5]" />;
    case 'approval':
      return <ShieldAlert className="h-3.5 w-3.5 text-[#C58A28]" />;
    case 'review':
      return <CheckCircle2 className="h-3.5 w-3.5 text-[#16866A]" />;
    case 'view':
    case 'evidence':
      return <Eye className="h-3.5 w-3.5 text-[#68758A]" />;
    default:
      return <FileText className="h-3.5 w-3.5 text-[#68758A]" />;
  }
}

export function AuditLogView({ events, onSelectInvoice }: AuditLogViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<AuditCategory | 'all'>('all');
  const [invoiceFilter, setInvoiceFilter] = useState<string>('all');

  const uniqueInvoices = Array.from(
    new Set(events.map((e) => e.invoiceNumber))
  );

  const filtered = events.filter((e) => {
    if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
    if (invoiceFilter !== 'all' && e.invoiceNumber !== invoiceFilter)
      return false;
    return true;
  });

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const headers = [
      'Invoice ID',
      'Invoice Number',
      'Event Type',
      'Action',
      'Original Value',
      'Corrected Value',
      'Correction Reason',
      'Actor',
      'Timestamp',
    ];
    const escape = (v?: string) => `"${(v || '').replace(/"/g, '""')}"`;
    const rows = filtered.map((e) =>
      [
        escape(e.invoiceId),
        escape(e.invoiceNumber),
        escape(e.category),
        escape(e.action),
        escape(e.previousValue),
        escape(e.newValue),
        escape(e.reason),
        escape(e.actor),
        escape(e.timestamp),
      ].join(',')
    );
    downloadFile(
      [headers.join(','), ...rows].join('\n'),
      'proofline-decision-ledger.csv',
      'text/csv;charset=utf-8;'
    );
  };

  const handleExportJson = () => {
    const report = {
      exportedAt: new Date().toISOString(),
      source: 'Proofline local demo state',
      filters: { categoryFilter, invoiceFilter },
      eventCount: filtered.length,
      events: filtered,
    };
    downloadFile(
      JSON.stringify(report, null, 2),
      'proofline-decision-ledger.json',
      'application/json'
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5EAF1] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#465CF5]">
            Governance &amp; Traceability
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#152238]">
            Decision Ledger
          </h1>
          <p className="mt-0.5 text-sm text-[#68758A]">
            Chronological record of invoice views, evidence inspections,
            conflicts, human overrides, and approval decisions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter by event type"
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as AuditCategory | 'all')
            }
            className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs text-[#152238] focus:border-[#465CF5]"
          >
            <option value="all">All event types</option>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by invoice"
            value={invoiceFilter}
            onChange={(e) => setInvoiceFilter(e.target.value)}
            className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs text-[#152238] focus:border-[#465CF5]"
          >
            <option value="all">All invoices</option>
            {uniqueInvoices.map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#152238] hover:bg-[#F5F7FB] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#68758A]" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#152238] hover:bg-[#F5F7FB] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#68758A]" />
            Export JSON
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-2xs">
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#68758A]">
            No decision ledger events match your current filters.
          </div>
        ) : (
          <div className="relative space-y-5 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-[#E5EAF1]">
            {filtered.map((evt) => (
              <div
                key={evt.id}
                className="relative pl-10 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
              >
                <div className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#E5EAF1] bg-white shadow-2xs">
                  <CategoryIcon category={evt.category} />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded bg-[#F5F7FB] border border-[#E5EAF1] px-2 py-0.5 text-[11px] font-medium text-[#68758A]">
                      {CATEGORY_LABELS[evt.category] || evt.category}
                    </span>
                    <span className="text-sm font-semibold text-[#152238]">
                      {evt.action}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectInvoice(evt.invoiceId)}
                      className="font-mono text-xs font-medium text-[#465CF5] hover:underline cursor-pointer"
                    >
                      {evt.invoiceNumber}
                    </button>
                  </div>
                  <p className="text-xs text-[#68758A]">{evt.detail}</p>
                  {evt.previousValue !== undefined &&
                    evt.newValue !== undefined && (
                      <p className="text-xs text-[#68758A]">
                        Original:{' '}
                        <span className="line-through">
                          {evt.previousValue}
                        </span>{' '}
                        → Corrected:{' '}
                        <span className="font-semibold text-[#152238]">
                          {evt.newValue}
                        </span>
                      </p>
                    )}
                  {evt.reason && (
                    <p className="text-xs text-[#68758A] italic">
                      Reason: {evt.reason}
                    </p>
                  )}
                </div>

                <div className="sm:text-right text-[11px] text-[#68758A] shrink-0">
                  <p className="font-medium text-[#152238]">{evt.actor}</p>
                  <p className="font-mono tabular-nums">{evt.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
