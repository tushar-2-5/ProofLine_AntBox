import { AlertTriangle, CheckCircle2, FileText, ShieldAlert, X } from 'lucide-react';
import type { ConflictOption, InvoiceField, SourceCitation } from '../types/invoice';

interface EvidenceDrawerProps {
  citation: SourceCitation | null;
  field?: InvoiceField | null;
  allSources?: SourceCitation[];
  onClose: () => void;
}

function getEvidenceVisualState(field?: InvoiceField | null) {
  if (!field) {
    return {
      label: 'Evidence verified',
      badgeClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
      reason: 'Deterministic demo source snippet matches extracted value.',
    };
  }
  switch (field.status) {
    case 'matched':
      return {
        label: 'Evidence verified',
        badgeClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
        reason: 'Extracted value matches all linked demo source records.',
      };
    case 'corrected':
      return {
        label: 'Human-corrected (not source-verified)',
        badgeClass: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
        reason:
          field.correctionReason ||
          'Reviewer provided a manual override; original AI value is preserved in the Decision Ledger.',
      };
    case 'conflict':
      return {
        label: 'Source conflict',
        badgeClass: 'bg-red-50 text-red-700 ring-red-600/20',
        reason:
          'These sources disagree. Proofline has not selected a winner; human review is required.',
      };
    case 'unreadable':
      return {
        label: 'Unreadable source',
        badgeClass: 'bg-amber-50 text-amber-800 ring-amber-600/20',
        reason:
          field.unreadableReason ||
          'Source scan is partially illegible. Human correction required.',
      };
    case 'needs_review':
      return {
        label: 'Human correction required',
        badgeClass: 'bg-amber-50 text-amber-800 ring-amber-600/20',
        reason: 'Field requires explicit reviewer verification before approval.',
      };
  }
}

function HighlightedSnippet({
  snippet,
  highlight,
}: {
  snippet: string;
  highlight?: string;
}) {
  if (!highlight) return <>{snippet}</>;
  const idx = snippet.indexOf(highlight);
  if (idx === -1) return <>{snippet}</>;
  return (
    <>
      {snippet.slice(0, idx)}
      <mark className="rounded bg-indigo-100 px-1 py-0.5 font-semibold text-indigo-900">
        {highlight}
      </mark>
      {snippet.slice(idx + highlight.length)}
    </>
  );
}

export function EvidenceDrawer({
  citation,
  field,
  allSources = [],
  onClose,
}: EvidenceDrawerProps) {
  if (!citation) return null;

  const visualState = getEvidenceVisualState(field);
  const conflictOptions: ConflictOption[] | undefined = field?.conflictOptions;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Source evidence drawer"
    >
      <div className="w-full max-w-md bg-white h-full shadow-xl border-l border-slate-200 flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-indigo-600">
              Evidence intelligence
            </p>
            <h2 className="text-base font-semibold text-slate-900">
              {field ? field.label : citation.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close evidence drawer"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Evidence status</span>
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ring-1 ring-inset ${visualState.badgeClass}`}
              >
                {field?.status === 'conflict' ? (
                  <ShieldAlert className="h-3 w-3" />
                ) : field?.status === 'unreadable' ? (
                  <AlertTriangle className="h-3 w-3" />
                ) : (
                  <CheckCircle2 className="h-3 w-3" />
                )}
                {visualState.label}
              </span>
            </div>
            {field && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Extracted / current value</span>
                <span className="font-semibold text-slate-900">
                  {field.currentValue || field.aiValue}
                </span>
              </div>
            )}
            <div>
              <span className="text-slate-500 block">Assessment</span>
              <p className="mt-0.5 text-slate-700">{visualState.reason}</p>
            </div>
          </div>

          {conflictOptions && conflictOptions.length > 0 && (
            <div className="rounded-lg border border-red-200 bg-red-50/60 p-4">
              <p className="text-xs font-semibold text-red-800">
                These sources disagree. We haven&apos;t selected a winner.
                Review both records before continuing.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5">
                {conflictOptions.map((opt) => {
                  const matchedSource = allSources.find(
                    (s) => s.id === opt.citationId
                  );
                  return (
                    <div
                      key={opt.citationId}
                      className="rounded-md border border-red-200/80 bg-white p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">
                          {opt.sourceLabel}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {opt.value}
                        </span>
                      </div>
                      {matchedSource && (
                        <p className="mt-1.5 text-xs text-slate-600 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                          <HighlightedSnippet
                            snippet={matchedSource.snippet}
                            highlight={opt.value}
                          />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {citation.documentTitle}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {citation.label} · {citation.page} · Deterministic demo source
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1.5">
                Supporting source text
              </p>
              <div className="rounded-md border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-800 font-mono">
                <HighlightedSnippet
                  snippet={citation.snippet}
                  highlight={citation.highlightValue}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
