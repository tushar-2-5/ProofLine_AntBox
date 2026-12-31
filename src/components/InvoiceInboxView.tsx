import { useState } from 'react';
import { Search } from 'lucide-react';
import type { InvoiceRecord, InvoiceStatus } from '../types/invoice';
import { InvoiceStatusBadge } from './StatusBadge';

interface InvoiceInboxViewProps {
  invoices: InvoiceRecord[];
  title?: string;
  subtitle?: string;
  onlyExceptions?: boolean;
  onSelectInvoice: (id: string) => void;
}

export function InvoiceInboxView({
  invoices,
  title = 'Invoice inbox',
  subtitle = 'Review extracted fields, inspect source evidence, and route exceptions.',
  onlyExceptions = false,
  onSelectInvoice,
}: InvoiceInboxViewProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');

  const filtered = invoices.filter((inv) => {
    if (onlyExceptions && inv.status !== 'needs_review') return false;
    if (!onlyExceptions && statusFilter !== 'all' && inv.status !== statusFilter)
      return false;

    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      inv.supplier.toLowerCase().includes(q) ||
      inv.invoiceNumber.toLowerCase().includes(q) ||
      inv.riskReason.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search supplier, invoice number, or review reason..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500"
          />
        </div>

        {!onlyExceptions && (
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as InvoiceStatus | 'all')
            }
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500"
          >
            <option value="all">All statuses</option>
            <option value="needs_review">Needs review</option>
            <option value="ready_for_approval">Ready for approval</option>
            <option value="approval_requested">Approval requested</option>
            <option value="review_complete">Review complete</option>
          </select>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-slate-900">
              No matching invoices
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Supplier</th>
                  <th className="px-4 py-3">Invoice #</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Due date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Risk / review reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((inv) => (
                  <tr
                    key={inv.id}
                    onClick={() => onSelectInvoice(inv.id)}
                    className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                      {inv.supplier}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {inv.invoiceNumber}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                      $
                      {inv.amount.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      {inv.dueDate}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <InvoiceStatusBadge status={inv.status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {inv.riskReason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
