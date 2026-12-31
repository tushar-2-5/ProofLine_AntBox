import { useState } from 'react';
import { Download } from 'lucide-react';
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
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Decision Ledger
          </h1>
          <p className="text-sm text-slate-500">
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
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus:border-indigo-500"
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
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus:border-indigo-500"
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            No decision ledger events match your current filters.
          </div>
        ) : (
          filtered.map((evt) => (
            <div
              key={evt.id}
              className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2 hover:bg-slate-50/70"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                    {CATEGORY_LABELS[evt.category] || evt.category}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {evt.action}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectInvoice(evt.invoiceId)}
                    className="font-mono text-xs font-medium text-indigo-600 hover:underline cursor-pointer"
                  >
                    {evt.invoiceNumber}
                  </button>
                </div>
                <p className="text-xs text-slate-600">{evt.detail}</p>
                {evt.previousValue !== undefined && evt.newValue !== undefined && (
                  <p className="text-xs text-slate-500">
                    Original: <span className="line-through">{evt.previousValue}</span>{' '}
                    → Corrected: <span className="font-semibold text-slate-900">{evt.newValue}</span>
                  </p>
                )}
                {evt.reason && (
                  <p className="text-xs text-slate-500 italic">
                    Reason: {evt.reason}
                  </p>
                )}
              </div>

              <div className="text-right text-[11px] text-slate-400 shrink-0">
                <p className="font-medium text-slate-600">{evt.actor}</p>
                <p className="font-mono">{evt.timestamp}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
