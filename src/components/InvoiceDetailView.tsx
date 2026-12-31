import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileWarning,
  History,
  ShieldAlert,
} from 'lucide-react';
import type {
  AuditEvent,
  ConflictOption,
  InvoiceField,
  InvoiceRecord,
  SourceCitation,
} from '../types/invoice';
import { FieldStatusBadge, InvoiceStatusBadge } from './StatusBadge';

interface InvoiceDetailViewProps {
  invoice: InvoiceRecord;
  threshold: number;
  auditEvents: AuditEvent[];
  onBack: () => void;
  onOpenEvidence: (
    citation: SourceCitation,
    fieldLabel?: string,
    conflictOptions?: ConflictOption[]
  ) => void;
  onSaveCorrection: (
    invoiceId: string,
    fieldKey: string,
    newValue: string,
    reason: string,
    wasUnreadable: boolean
  ) => void;
  onKeepFlagged: (invoiceId: string, fieldKey: string, reason: string) => void;
  onMarkReviewComplete: (invoiceId: string) => void;
  onRequestApproval: (invoice: InvoiceRecord) => void;
}

function FieldEditor({
  field,
  invoiceId,
  onSaveCorrection,
  onKeepFlagged,
  onOpenEvidence,
}: {
  field: InvoiceField;
  invoiceId: string;
  onSaveCorrection: InvoiceDetailViewProps['onSaveCorrection'];
  onKeepFlagged: InvoiceDetailViewProps['onKeepFlagged'];
  onOpenEvidence: InvoiceDetailViewProps['onOpenEvidence'];
}) {
  const [draftValue, setDraftValue] = useState(
    field.currentValue || (field.status === 'unreadable' ? '' : field.aiValue)
  );
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isIssue =
    field.status === 'conflict' ||
    field.status === 'unreadable' ||
    field.status === 'needs_review';

  const handleSave = () => {
    const trimmedVal = draftValue.trim();
    const trimmedReason = reason.trim();

    if (!trimmedVal) {
      setError('Enter a value before saving.');
      return;
    }
    if (field.isCurrency) {
      const numeric = parseFloat(trimmedVal.replace(/[^0-9.-]/g, ''));
      if (Number.isNaN(numeric) || numeric < 0) {
        setError('Enter a valid currency amount (e.g. $360.00).');
        return;
      }
    }
    if (!trimmedReason) {
      setError('A correction reason is required for the audit log.');
      return;
    }

    setError(null);
    onSaveCorrection(
      invoiceId,
      field.key,
      trimmedVal,
      trimmedReason,
      field.status === 'unreadable'
    );
    setReason('');
  };

  const handleKeepFlagged = () => {
    const trimmedReason = reason.trim() || 'Kept open for supplier follow-up';
    setError(null);
    onKeepFlagged(invoiceId, field.key, trimmedReason);
    setReason('');
  };

  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        field.status === 'conflict'
          ? 'border-red-200 bg-red-50/30'
          : field.status === 'unreadable'
            ? 'border-amber-200 bg-amber-50/40'
            : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-900">
              {field.label}
            </span>
            <FieldStatusBadge status={field.status} />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <div>
              <span className="text-xs text-slate-500">Current value: </span>
              <span className="font-semibold text-slate-900">
                {field.currentValue || 'Unresolved'}
              </span>
            </div>
            {field.status === 'corrected' && (
              <div className="text-xs text-slate-500">
                Original AI suggestion:{' '}
                <span className="line-through">{field.aiValue}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {field.citations.map((cit) => (
            <button
              key={cit.id}
              type="button"
              onClick={() =>
                onOpenEvidence(cit, field.label, field.conflictOptions)
              }
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-50 hover:border-indigo-200 transition-colors cursor-pointer"
            >
              {cit.label}
              <ExternalLink className="h-3 w-3" />
            </button>
          ))}
        </div>
      </div>

      {field.status === 'unreadable' && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <FileWarning className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">
              We couldn&apos;t read this field clearly. Check the source image
              before accepting a value.
            </p>
            {field.unreadableReason && (
              <p className="mt-0.5 text-amber-800">{field.unreadableReason}</p>
            )}
          </div>
        </div>
      )}

      {field.status === 'conflict' && field.conflictOptions && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50/70 p-3 text-xs">
          <p className="font-medium text-red-900">
            These sources disagree. We haven&apos;t selected a winner. Review
            both records before continuing.
          </p>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {field.conflictOptions.map((opt) => (
              <button
                key={opt.citationId}
                type="button"
                onClick={() => {
                  setDraftValue(opt.value);
                  const cit = field.citations.find(
                    (c) => c.id === opt.citationId
                  );
                  if (cit)
                    onOpenEvidence(cit, field.label, field.conflictOptions);
                }}
                className="flex items-center justify-between rounded-md border border-red-200 bg-white px-3 py-2 text-left hover:border-indigo-300 cursor-pointer"
              >
                <span className="text-slate-500">{opt.sourceLabel}</span>
                <span className="font-semibold text-slate-900">
                  {opt.value}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {field.status === 'corrected' && field.correctionReason && (
        <div className="mt-2.5 rounded-md bg-emerald-50/70 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
          <span className="font-medium">Correction reason:</span>{' '}
          {field.correctionReason}
        </div>
      )}

      {field.keptFlaggedReason && isIssue && (
        <div className="mt-2.5 rounded-md bg-slate-100 border border-slate-200 px-3 py-2 text-xs text-slate-700">
          <span className="font-medium">Kept flagged:</span>{' '}
          {field.keptFlaggedReason}
        </div>
      )}

      {isIssue && (
        <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-2.5">
          <p className="text-xs text-slate-600">
            Your correction will be used for this review. The original
            extraction will remain in the audit log.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor={`val-${field.key}`}
                className="block text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Corrected value
              </label>
              <input
                id={`val-${field.key}`}
                type="text"
                value={draftValue}
                onChange={(e) => setDraftValue(e.target.value)}
                placeholder={
                  field.isCurrency ? 'e.g. $360.00' : 'Enter verified value'
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor={`reason-${field.key}`}
                className="block text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Correction reason (required)
              </label>
              <input
                id={`reason-${field.key}`}
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Confirmed against PO-8834"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500"
              />
            </div>
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 cursor-pointer"
            >
              Save correction
            </button>
            <button
              type="button"
              onClick={handleKeepFlagged}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Keep flagged
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function InvoiceDetailView({
  invoice,
  threshold,
  auditEvents,
  onBack,
  onOpenEvidence,
  onSaveCorrection,
  onKeepFlagged,
  onMarkReviewComplete,
  onRequestApproval,
}: InvoiceDetailViewProps) {
  const [selectedDocIdx, setSelectedDocIdx] = useState(0);
  const activeDoc =
    invoice.sourceDocuments[selectedDocIdx] || invoice.sourceDocuments[0];

  const openIssues = invoice.fields.filter(
    (f) =>
      f.status === 'conflict' ||
      f.status === 'unreadable' ||
      f.status === 'needs_review'
  );
  const exceedsThreshold = invoice.amount > threshold;
  const isCompleted =
    invoice.status === 'review_complete' ||
    invoice.status === 'approval_requested';

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to inbox
      </button>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl font-semibold text-slate-900">
                {invoice.supplier}
              </h1>
              <InvoiceStatusBadge status={invoice.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {invoice.invoiceNumber} · Due {invoice.dueDate}
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Invoice total
            </p>
            <p className="text-2xl font-semibold text-slate-900">
              $
              {invoice.amount.toLocaleString('en-US', {
                minimumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-xs font-semibold text-slate-900">
            {invoice.evidenceSummary}
          </p>
          <p className="mt-1 text-xs text-slate-600">{invoice.explanation}</p>
        </div>

        {exceedsThreshold && (
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4">
            <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-950">
              <p className="font-semibold">Approval gate</p>
              <p className="mt-0.5">
                This invoice exceeds your ${threshold.toLocaleString()} approval
                threshold. Proofline will not initiate payment. An authorised
                approver must complete the existing payment process.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#68758A]">
                Document preview
              </h2>
              {activeDoc && (
                <span className="rounded bg-[#F5F7FB] border border-[#E5EAF1] px-2 py-0.5 text-[11px] font-medium text-[#152238]">
                  {activeDoc.page}
                </span>
              )}
            </div>

            {invoice.sourceDocuments.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {invoice.sourceDocuments.map((doc, idx) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedDocIdx(idx)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      idx === selectedDocIdx
                        ? 'bg-[#465CF5] text-white'
                        : 'bg-[#F5F7FB] text-[#68758A] hover:text-[#152238]'
                    }`}
                  >
                    {doc.label}
                  </button>
                ))}
              </div>
            )}

            {activeDoc ? (
              <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FB] p-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-[#152238]">
                  {activeDoc.documentTitle}
                </p>
                <div className="rounded-md border border-[#E5EAF1] bg-white p-3 font-mono text-xs leading-relaxed text-[#152238]">
                  {activeDoc.snippet}
                </div>
                {activeDoc.highlightValue && (
                  <p className="text-[11px] text-[#68758A]">
                    Anchor:{' '}
                    <span className="rounded bg-[#465CF5]/10 px-1.5 py-0.5 font-medium text-[#465CF5]">
                      {activeDoc.highlightValue}
                    </span>
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#68758A]">
                No source preview available for this fixture.
              </p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-[#68758A]" />
              <h2 className="text-sm font-semibold text-[#152238]">
                Invoice audit timeline
              </h2>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] bg-white divide-y divide-[#E5EAF1]/70">
              {auditEvents.map((evt) => (
                <div key={evt.id} className="p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#152238]">
                      {evt.action}
                    </span>
                    <span className="text-[#68758A]">{evt.actor}</span>
                  </div>
                  <p className="mt-1 text-[#68758A]">{evt.detail}</p>
                  {evt.reason && (
                    <p className="mt-1 text-[#68758A] italic">
                      Reason: {evt.reason}
                    </p>
                  )}
                  <p className="mt-1.5 text-[11px] text-[#68758A] tabular-nums">
                    {evt.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h2 className="text-sm font-semibold text-[#152238]">
            Extracted fields &amp; source evidence
          </h2>
          {invoice.fields.map((field) => (
            <FieldEditor
              key={field.key}
              field={field}
              invoiceId={invoice.id}
              onSaveCorrection={onSaveCorrection}
              onKeepFlagged={onKeepFlagged}
              onOpenEvidence={onOpenEvidence}
            />
          ))}

          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {isCompleted ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                {invoice.status === 'approval_requested'
                  ? 'Routed to authorised approver. No payment initiated.'
                  : 'Review marked complete. No payment initiated.'}
              </div>
            ) : (
              <>
                <div className="text-xs text-slate-600">
                  {openIssues.length > 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-amber-800 font-medium">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      Resolve {openIssues.length} open exception
                      {openIssues.length > 1 ? 's' : ''} before completing
                      review.
                    </span>
                  ) : exceedsThreshold ? (
                    'Ready to route to an authorised approver.'
                  ) : (
                    'All fields verified. Ready to mark review complete.'
                  )}
                </div>

                {exceedsThreshold ? (
                  <button
                    type="button"
                    disabled={openIssues.length > 0}
                    onClick={() => onRequestApproval(invoice)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Mark ready for authorised approval
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={openIssues.length > 0}
                    onClick={() => onMarkReviewComplete(invoice.id)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Mark review complete
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
