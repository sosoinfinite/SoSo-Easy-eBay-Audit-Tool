export interface CriticalFeedbackSection {
  area: string;
  score: number;
  critique: string;
  actionableRewrite: string;
}

export interface ProfitPathway {
  weakness: string;
  url: string;
  cta: string;
}

export interface AuditResult {
  overallAuditScore: number;
  topRecommendation: string;
  zeroApiFeatureReward: string;
  criticalFeedbackSections: CriticalFeedbackSection[];
  generatedVariants: string[];
  profitPathway: ProfitPathway;
}

export interface AuditFormData {
  listingContent: string;
  email: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}