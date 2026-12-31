import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ApprovalConfirmModal } from './components/ApprovalConfirmModal';
import { AuditLogView } from './components/AuditLogView';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { GuidedDemoBar } from './components/GuidedDemoBar';
import { InvoiceDetailView } from './components/InvoiceDetailView';
import { InvoiceInboxView } from './components/InvoiceInboxView';
import { OnboardingView } from './components/OnboardingView';
import { OverviewView } from './components/OverviewView';
import { RolloutLabView } from './components/RolloutLabView';
import { ScenarioLabView } from './components/ScenarioLabView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { TrustCenterView } from './components/TrustCenterView';
import { useProoflineState } from './hooks/useProoflineState';
import type { InvoiceField, InvoiceRecord, SourceCitation } from './types/invoice';

export function App() {
  const {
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
  } = useProoflineState();

  const [drawerState, setDrawerState] = useState<{
    citation: SourceCitation | null;
    field?: InvoiceField | null;
  }>({ citation: null });

  const [pendingApprovalInvoice, setPendingApprovalInvoice] =
    useState<InvoiceRecord | null>(null);

  const [demoStep, setDemoStep] = useState<number | null>(null);

  const navigateForDemoStep = (stepIdx: number) => {
    setDemoStep(stepIdx);
    if (stepIdx === 0 || stepIdx === 1) {
      setSelectedInvoiceId('inv-0418');
    } else if (stepIdx === 2 || stepIdx === 3) {
      setSelectedInvoiceId('inv-0422');
    } else if (stepIdx === 4) {
      setSelectedInvoiceId(null);
      setActiveNav('audit');
    } else if (stepIdx === 5) {
      setSelectedInvoiceId(null);
      setActiveNav('trust_center');
    } else if (stepIdx === 6) {
      setSelectedInvoiceId('inv-0425');
    } else if (stepIdx === 7) {
      setSelectedInvoiceId(null);
      setActiveNav('rollout_lab');
    }
  };

  if (!settings.hasCompletedOnboarding) {
    return (
      <OnboardingView
        defaultRole={settings.role}
        defaultThreshold={settings.approvalThreshold}
        onComplete={completeOnboarding}
      />
    );
  }

  const selectedInvoice = selectedInvoiceId
    ? invoices.find((inv) => inv.id === selectedInvoiceId) || null
    : null;

  const exceptionCount = invoices.filter(
    (inv) => inv.status === 'needs_review'
  ).length;

  const handleSelectNav = (nav: typeof activeNav) => {
    setSelectedInvoiceId(null);
    setActiveNav(nav);
  };

  const handleOpenInvoice = (id: string) => {
    setSelectedInvoiceId(id);
    logInvoiceOpened(id);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        exceptionCount={exceptionCount}
        onStartDemo={() => navigateForDemoStep(0)}
        onResetDemo={resetDemo}
      />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
        {demoStep !== null && (
          <GuidedDemoBar
            currentStep={demoStep}
            onPrev={() => navigateForDemoStep(Math.max(0, demoStep - 1))}
            onNext={() => navigateForDemoStep(Math.min(7, demoStep + 1))}
            onExit={() => setDemoStep(null)}
          />
        )}
        {selectedInvoice ? (
          <InvoiceDetailView
            invoice={selectedInvoice}
            threshold={settings.approvalThreshold}
            auditEvents={auditLog.filter(
              (e) => e.invoiceId === selectedInvoice.id
            )}
            onBack={() => setSelectedInvoiceId(null)}
            onOpenEvidence={(citation, fieldLabel) => {
              const matchedField =
                selectedInvoice.fields.find((f) => f.label === fieldLabel) ||
                null;
              setDrawerState({ citation, field: matchedField });
              logEvidenceInspected(
                selectedInvoice.id,
                fieldLabel || citation.label,
                citation.label
              );
            }}
            onSaveCorrection={saveFieldCorrection}
            onKeepFlagged={keepFieldFlagged}
            onMarkReviewComplete={markReviewComplete}
            onRequestApproval={(inv) => setPendingApprovalInvoice(inv)}
          />
        ) : activeNav === 'overview' ? (
          <OverviewView
            invoices={invoices}
            auditLog={auditLog}
            threshold={settings.approvalThreshold}
            showFirstReviewBanner={showFirstReviewBanner}
            onDismissBanner={() => setShowFirstReviewBanner(false)}
            onOpenInvoice={handleOpenInvoice}
            onNavigate={handleSelectNav}
          />
        ) : activeNav === 'trust_center' ? (
          <TrustCenterView
            invoices={invoices}
            auditLog={auditLog}
            threshold={settings.approvalThreshold}
            onNavigate={handleSelectNav}
            onOpenInvoice={handleOpenInvoice}
          />
        ) : activeNav === 'inbox' ? (
          <InvoiceInboxView
            invoices={invoices}
            onSelectInvoice={handleOpenInvoice}
          />
        ) : activeNav === 'exceptions' ? (
          <InvoiceInboxView
            invoices={invoices}
            title="Exceptions"
            subtitle="Invoices with conflicting sources or unreadable fields requiring human review."
            onlyExceptions
            onSelectInvoice={handleOpenInvoice}
          />
        ) : activeNav === 'scenario_lab' ? (
          <ScenarioLabView
            onLoadScenario={loadScenario}
            onResetDemo={resetDemo}
          />
        ) : activeNav === 'rollout_lab' ? (
          <RolloutLabView />
        ) : activeNav === 'audit' ? (
          <AuditLogView
            events={auditLog}
            onSelectInvoice={handleOpenInvoice}
          />
        ) : (
          <SettingsView
            settings={settings}
            onUpdateSettings={updateSettings}
            onResetDemo={resetDemo}
          />
        )}
      </main>

      <EvidenceDrawer
        citation={drawerState.citation}
        field={drawerState.field}
        allSources={selectedInvoice?.sourceDocuments || []}
        onClose={() => setDrawerState({ citation: null })}
      />

      <ApprovalConfirmModal
        invoice={pendingApprovalInvoice}
        threshold={settings.approvalThreshold}
        onCancel={() => setPendingApprovalInvoice(null)}
        onConfirm={() => {
          if (pendingApprovalInvoice) {
            requestAuthorisedApproval(pendingApprovalInvoice.id);
            setPendingApprovalInvoice(null);
          }
        }}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
