import { ShieldAlert, X } from 'lucide-react';
import type { InvoiceRecord } from '../types/invoice';

interface ApprovalConfirmModalProps {
  invoice: InvoiceRecord | null;
  threshold: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ApprovalConfirmModal({
  invoice,
  threshold,
  onConfirm,
  onCancel,
}: ApprovalConfirmModalProps) {
  if (!invoice) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Confirm authorised approval routing"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Confirm approval routing
              </h2>
              <p className="text-xs text-slate-500">
                {invoice.invoiceNumber} · {invoice.supplier}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-sm text-amber-900">
          This invoice exceeds your ${threshold.toLocaleString()} approval
          threshold. Proofline will not initiate payment. An authorised approver
          must complete the existing payment process.
        </div>

        <div className="mt-4 space-y-2 text-xs text-slate-600">
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span>Invoice amount</span>
            <span className="font-semibold text-slate-900">
              ${invoice.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span>Action recorded</span>
            <span className="font-medium text-slate-900">
              Mark ready for authorised approval
            </span>
          </div>
          <div className="flex justify-between py-1">
            <span>Payment execution</span>
            <span className="font-medium text-slate-900">
              None (human approver required)
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
          >
            Confirm &amp; route for approval
          </button>
        </div>
      </div>
    </div>
  );
}
