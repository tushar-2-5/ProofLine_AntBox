export type FieldStatus =
  | 'matched'
  | 'needs_review'
  | 'conflict'
  | 'unreadable'
  | 'corrected';

export type SourceType =
  | 'invoice_pdf'
  | 'purchase_order'
  | 'goods_receipt'
  | 'supplier_master';

export interface SourceCitation {
  id: string;
  sourceType: SourceType;
  label: string;
  page: string;
  documentTitle: string;
  snippet: string;
  highlightValue?: string;
}

export interface ConflictOption {
  sourceLabel: string;
  value: string;
  citationId: string;
}

export interface InvoiceField {
  key: string;
  label: string;
  aiValue: string;
  currentValue: string;
  status: FieldStatus;
  isCurrency?: boolean;
  isEditable?: boolean;
  citations: SourceCitation[];
  conflictOptions?: ConflictOption[];
  unreadableReason?: string;
  correctionReason?: string;
  correctedBy?: string;
  correctedAt?: string;
  keptFlaggedReason?: string;
}

export type InvoiceStatus =
  | 'needs_review'
  | 'ready_for_approval'
  | 'approval_requested'
  | 'review_complete';

export interface InvoiceRecord {
  id: string;
  supplier: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  riskReason: string;
  evidenceSummary: string;
  explanation: string;
  isHighConfidenceDemo?: boolean;
  isConflictDemo?: boolean;
  fields: InvoiceField[];
  sourceDocuments: SourceCitation[];
}

export type AuditCategory =
  | 'import'
  | 'extraction'
  | 'view'
  | 'evidence'
  | 'conflict'
  | 'correction'
  | 'approval'
  | 'review'
  | 'system';

export interface AuditEvent {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  timestamp: string;
  actor: 'You' | 'Proofline demo system';
  action: string;
  detail: string;
  fieldKey?: string;
  previousValue?: string;
  newValue?: string;
  reason?: string;
  category: AuditCategory;
}

export type NavSection =
  | 'overview'
  | 'trust_center'
  | 'inbox'
  | 'exceptions'
  | 'scenario_lab'
  | 'rollout_lab'
  | 'audit'
  | 'settings';

export interface AppSettings {
  role: string;
  approvalThreshold: number;
  hasCompletedOnboarding: boolean;
}
