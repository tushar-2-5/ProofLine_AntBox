import { useEffect, useState } from 'react';
import {
  DELAYED_AI_FIXTURE,
  DUPLICATE_INVOICE_FIXTURE,
  INITIAL_AUDIT_LOG,
  INITIAL_INVOICES,
  MISSING_DATA_FIXTURE,
} from '../data/fixtures';
import type {
  AppSettings,
  AuditEvent,
  InvoiceRecord,
  NavSection,
} from '../types/invoice';

const STORAGE_KEYS = {
  invoices: 'proofline_demo_v1_invoices',
  audit: 'proofline_demo_v1_audit',
  settings: 'proofline_demo_v1_settings',
};

const DEFAULT_SETTINGS: AppSettings = {
  role: 'Finance & Ops',
  approvalThreshold: 1000,
  hasCompletedOnboarding: false,
};

function formatNow(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useProoflineState() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(() =>
    loadJson<InvoiceRecord[]>(STORAGE_KEYS.invoices, INITIAL_INVOICES)
  );
  const [auditLog, setAuditLog] = useState<AuditEvent[]>(() =>
    loadJson<AuditEvent[]>(STORAGE_KEYS.audit, INITIAL_AUDIT_LOG)
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    loadJson<AppSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );

  const [activeNav, setActiveNav] = useState<NavSection>('overview');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [showFirstReviewBanner, setShowFirstReviewBanner] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.invoices, JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditLog));
  }, [auditLog]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const appendAudit = (event: Omit<AuditEvent, 'id' | 'timestamp'>) => {
    const newEvent: AuditEvent = {
      ...event,
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatNow(),
    };
    setAuditLog((prev) => [newEvent, ...prev]);
  };

  const completeOnboarding = (
    role: string,
    approvalThreshold: number,
    openInvoiceId?: string
  ) => {
    setSettings({
      role,
      approvalThreshold,
      hasCompletedOnboarding: true,
    });
    setShowFirstReviewBanner(true);
    if (openInvoiceId) {
      setSelectedInvoiceId(openInvoiceId);
      setActiveNav('inbox');
    } else {
      setActiveNav('overview');
    }
    setToast('Sample workspace loaded. First review ready.');
  };

  const saveFieldCorrection = (
    invoiceId: string,
    fieldKey: string,
    newValue: string,
    reason: string,
    wasUnreadable: boolean
  ) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;
    const targetField = targetInv.fields.find((f) => f.key === fieldKey);
    if (!targetField) return;

    const previousValue = targetField.currentValue || targetField.aiValue;

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const updatedFields = inv.fields.map((f) => {
          if (f.key !== fieldKey) return f;
          return {
            ...f,
            currentValue: newValue,
            status: 'corrected' as const,
            correctionReason: reason,
            correctedBy: 'You',
            correctedAt: formatNow(),
            keptFlaggedReason: undefined,
          };
        });

        const remainingIssues = updatedFields.filter(
          (f) =>
            f.status === 'conflict' ||
            f.status === 'unreadable' ||
            f.status === 'needs_review'
        ).length;

        let updatedAmount = inv.amount;
        if (fieldKey === 'total') {
          const parsed = parseFloat(newValue.replace(/[^0-9.-]/g, ''));
          if (!Number.isNaN(parsed)) {
            updatedAmount = parsed;
          }
        }

        return {
          ...inv,
          amount: updatedAmount,
          fields: updatedFields,
          status:
            remainingIssues === 0 && inv.status === 'needs_review'
              ? 'ready_for_approval'
              : inv.status,
          riskReason:
            remainingIssues === 0
              ? updatedAmount > settings.approvalThreshold
                ? `Exceeds $${settings.approvalThreshold.toLocaleString()} approval threshold`
                : 'All exceptions resolved by reviewer'
              : `${remainingIssues} exception${remainingIssues > 1 ? 's' : ''} remaining`,
        };
      })
    );

    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Field corrected',
      detail: `${targetField.label} updated from "${previousValue}" to "${newValue}".${wasUnreadable ? ' (Source was unreadable)' : ''}`,
      fieldKey,
      previousValue,
      newValue,
      reason,
      category: 'correction',
    });

    setToast(`Saved correction for ${targetField.label}`);
  };

  const keepFieldFlagged = (
    invoiceId: string,
    fieldKey: string,
    reason: string
  ) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;
    const targetField = targetInv.fields.find((f) => f.key === fieldKey);
    if (!targetField) return;

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        return {
          ...inv,
          fields: inv.fields.map((f) =>
            f.key === fieldKey ? { ...f, keptFlaggedReason: reason } : f
          ),
        };
      })
    );

    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Exception kept flagged',
      detail: `${targetField.label} kept open for follow-up.`,
      fieldKey,
      reason,
      category: 'conflict',
    });

    setToast(`${targetField.label} kept flagged`);
  };

  const markReviewComplete = (invoiceId: string) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;

    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'review_complete',
              riskReason: 'Review completed',
            }
          : inv
      )
    );

    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Review completed',
      detail: `Marked ${targetInv.invoiceNumber} (${targetInv.supplier}) review complete. No payment initiated.`,
      category: 'review',
    });

    setToast(`Review completed for ${targetInv.invoiceNumber}`);
  };

  const requestAuthorisedApproval = (invoiceId: string) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;

    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'approval_requested',
              riskReason: 'Routed to authorised approver',
            }
          : inv
      )
    );

    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Approval requested',
      detail: `Routed ${targetInv.invoiceNumber} ($${targetInv.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}) to authorised approver. Threshold: $${settings.approvalThreshold.toLocaleString()}. No payment initiated.`,
      category: 'approval',
    });

    setToast(`Routed ${targetInv.invoiceNumber} for authorised approval`);
  };

  const updateSettings = (role: string, approvalThreshold: number) => {
    setSettings((prev) => ({ ...prev, role, approvalThreshold }));
    setToast('Workspace settings updated');
  };

  const logInvoiceOpened = (invoiceId: string) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;
    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Invoice opened',
      detail: `Opened ${targetInv.invoiceNumber} (${targetInv.supplier}) for review.`,
      category: 'view',
    });
  };

  const logEvidenceInspected = (
    invoiceId: string,
    fieldLabel: string,
    sourceLabel: string
  ) => {
    const targetInv = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInv) return;
    appendAudit({
      invoiceId,
      invoiceNumber: targetInv.invoiceNumber,
      actor: 'You',
      action: 'Evidence inspected',
      detail: `Inspected ${sourceLabel} for "${fieldLabel}".`,
      category: 'evidence',
    });
  };

  const loadScenario = (scenarioId: string) => {
    if (scenarioId === 'missing_data') {
      setInvoices((prev) => {
        const exists = prev.some((i) => i.id === MISSING_DATA_FIXTURE.id);
        return exists ? prev : [MISSING_DATA_FIXTURE, ...prev];
      });
      setSelectedInvoiceId(MISSING_DATA_FIXTURE.id);
      appendAudit({
        invoiceId: MISSING_DATA_FIXTURE.id,
        invoiceNumber: MISSING_DATA_FIXTURE.invoiceNumber,
        actor: 'Proofline demo system',
        action: 'Scenario loaded',
        detail: 'Loaded Missing Required Data scenario (PO & Tax ID missing).',
        category: 'system',
      });
      setToast('Loaded Missing Required Data scenario');
      return;
    }

    if (scenarioId === 'delayed_ai') {
      setInvoices((prev) => {
        const exists = prev.some((i) => i.id === DELAYED_AI_FIXTURE.id);
        return exists ? prev : [DELAYED_AI_FIXTURE, ...prev];
      });
      setSelectedInvoiceId(DELAYED_AI_FIXTURE.id);
      appendAudit({
        invoiceId: DELAYED_AI_FIXTURE.id,
        invoiceNumber: DELAYED_AI_FIXTURE.invoiceNumber,
        actor: 'Proofline demo system',
        action: 'Scenario loaded',
        detail: 'Loaded Delayed AI Response scenario (>8s simulated latency).',
        category: 'system',
      });
      setToast('Loaded Delayed AI Response scenario');
      return;
    }

    if (scenarioId === 'duplicate') {
      setInvoices((prev) => {
        const exists = prev.some((i) => i.id === DUPLICATE_INVOICE_FIXTURE.id);
        return exists ? prev : [DUPLICATE_INVOICE_FIXTURE, ...prev];
      });
      setSelectedInvoiceId(DUPLICATE_INVOICE_FIXTURE.id);
      appendAudit({
        invoiceId: DUPLICATE_INVOICE_FIXTURE.id,
        invoiceNumber: DUPLICATE_INVOICE_FIXTURE.invoiceNumber,
        actor: 'Proofline demo system',
        action: 'Scenario loaded',
        detail: 'Loaded Duplicate Invoice scenario (INV-2026-0418 duplicate check).',
        category: 'system',
      });
      setToast('Loaded Duplicate Invoice scenario');
      return;
    }

    const targetId =
      scenarioId === 'clean'
        ? 'inv-0418'
        : scenarioId === 'high_value'
          ? 'inv-0425'
          : 'inv-0422';

    setSelectedInvoiceId(targetId);
    const targetInv = invoices.find((i) => i.id === targetId);
    if (targetInv) {
      appendAudit({
        invoiceId: targetId,
        invoiceNumber: targetInv.invoiceNumber,
        actor: 'Proofline demo system',
        action: 'Scenario loaded',
        detail: `Loaded "${scenarioId}" scenario (${targetInv.invoiceNumber}).`,
        category: 'system',
      });
    }
    setToast('Scenario loaded');
  };

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEYS.invoices);
    localStorage.removeItem(STORAGE_KEYS.audit);
    localStorage.removeItem(STORAGE_KEYS.settings);
    setInvoices(INITIAL_INVOICES);
    setAuditLog(INITIAL_AUDIT_LOG);
    setSettings(DEFAULT_SETTINGS);
    setSelectedInvoiceId(null);
    setActiveNav('overview');
    setShowFirstReviewBanner(false);
    setToast('Demo reset to original sample fixtures');
  };

  return {
    invoices,
    auditLog,
    settings,
    activeNav,
    setActiveNav,
    selectedInvoiceId,
    setSelectedInvoiceId,
    showFirstReviewBanner,
    setShowFirstReviewBanner,
    toast,
    completeOnboarding,
    saveFieldCorrection,
    keepFieldFlagged,
    markReviewComplete,
    requestAuthorisedApproval,
    updateSettings,
    logInvoiceOpened,
    logEvidenceInspected,
    loadScenario,
    resetDemo,
  };
}
