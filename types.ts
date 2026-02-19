
export enum AppealStatus {
  DRAFT = 'draft',
  FAX_QUEUED = 'fax_queued',
  FAX_SENT = 'fax_sent',
  FAX_FAILED = 'fax_failed'
}

export type NotificationType = 'success' | 'error' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
}

export interface User {
  id: string;
  email: string;
  isAuthenticated: boolean;
  isOnboarded: boolean;
}

export interface ClinicProfile {
  name: string;
  npi: string;
  taxId: string;
  returnFax: string;
  address: string;
  logoData?: string; // Base64
  signatureData?: string; // Base64
  metadata: Record<string, string>; // Dynamic fields like Taxonomy, Group ID, etc.
  preferences: {
    appealTone: 'professional' | 'aggressive' | 'peer-to-peer';
    defaultEvidence: string[];
  };
}

export interface AppealRecord {
  id: string;
  user_id: string;
  claim_reference: string;
  insurance_payer: string;
  phaxio_id: string | null;
  status: AppealStatus;
  created_at: string;
  appeal_text?: string;
  recovered_amount?: number; 
  cited_urls?: string[]; 
  strategy_label?: string;
}

export interface AppealGenerationResult {
  payer_name: string;
  claim_ref: string;
  appeal_text: string;
  cited_urls?: string[];
  advocacy_strategy: {
    label: string;
    description: string;
    confidence_score: number;
    legal_theory: string;
  };
  expert_audit: {
    objections_found: string[];
    mitigations_applied: string[];
    regulatory_citations: string[];
    scores: {
      clinical_evidence: number;
      policy_alignment: number;
      regulatory_weight: number;
    }
  };
}

export interface RecoveryAnalytics {
  totalRecovered: number;
  activeDenials: number;
  successRate: number;
  monthlyTrend: { month: string; amount: number }[];
}
