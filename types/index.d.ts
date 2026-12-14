export type AuHealthSettingId =
  | 'allied_health'
  | 'ndis_provider'
  | 'gp_telehealth'
  | 'diagnostics'
  | 'acute_clinical';

export type AuHealthSoftwareId =
  | 'cliniko'
  | 'halaxy'
  | 'best_practice'
  | 'shiftcare_brevity'
  | 'zanda_coreplus';

export type AuHealthWorkflowId =
  | 'referral_triage'
  | 'ndis_proda'
  | 'ambient_scribe'
  | 'recall_roster'
  | 'autonomous_clinical';

export type AuHealthDataClassId =
  | 'medicare_ihi_ndis'
  | 'clinical_notes'
  | 'deidentified_admin';

export type AuHealthAiVendorId =
  | 'consumer_chat'
  | 'commercial_zdr_offshore'
  | 'au_region_zdr';

export type AuHealthSeverity = 'safe' | 'high' | 'block';

export interface AuHealthControlState {
  app3Consent?: boolean;
  piiRedaction?: boolean;
  app8Check?: boolean;
  app17Adm?: boolean;
  clinicianSignoff?: boolean;
}

export interface AuHealthSetting {
  id: AuHealthSettingId;
  label: string;
  entityNote: string;
}

export interface AuHealthSoftware {
  id: AuHealthSoftwareId;
  label: string;
  postureNote: string;
  integrationGuard: string;
}

export interface AuHealthWorkflow {
  id: AuHealthWorkflowId;
  label: string;
  clinicalRisk: 'admin' | 'assisted_clinical' | 'red_line_clinical';
  triggersAdm: boolean;
  safeBoundary: string;
}

export interface AuHealthDataClass {
  id: AuHealthDataClassId;
  label: string;
  sensitivity: 'highest' | 'high' | 'low';
}

export interface AuHealthAiVendor {
  id: AuHealthAiVendorId;
  label: string;
  isRedLineForPii: boolean;
  isOffshore: boolean;
}

export interface AuHealthControlCheck {
  id: keyof Required<AuHealthControlState>;
  label: string;
}

export interface AuHealthPreset {
  id: string;
  label: string;
  setting: AuHealthSettingId;
  software: AuHealthSoftwareId;
  workflow: AuHealthWorkflowId;
  dataClass: AuHealthDataClassId;
  vendor: AuHealthAiVendorId;
  controls: Required<AuHealthControlState>;
}

export interface AuHealthStudySegment {
  segment: string;
  checked: number;
  readable: number;
  privacyActPct: number;
  app8Pct: number;
  namedCountriesPct: number;
  aiOrAdmPct: number;
  admPct: number;
  app17Pct: number;
  zeroTrainPct: number;
  auHostingPct: number;
  deidentPct: number;
  note: string;
}

export interface AuHealthZeroTrainingVendor {
  name: string;
  updated: string;
  note: string;
}

export interface AuHealthStudySummary {
  checkedDate: string;
  source: string;
  urlsChecked: number;
  readablePolicies: number;
  excludedPolicies: number;
  totals: {
    citesPrivacyActOrApp3: number;
    citesPrivacyActOrApp3Pct: number;
    citesApp3Explicit: number;
    citesApp3ExplicitPct: number;
    citesSensitiveHealth: number;
    citesSensitiveHealthPct: number;
    citesApp8Overseas: number;
    citesApp8OverseasPct: number;
    namesOverseasCountries: number;
    namesOverseasCountriesPct: number;
    mentionsAiOrAdm: number;
    mentionsAiOrAdmPct: number;
    mentionsAiOrMl: number;
    mentionsAiOrMlPct: number;
    mentionsAdm: number;
    mentionsAdmPct: number;
    citesApp17_19: number;
    citesApp17_19Pct: number;
    commitsZeroTraining: number;
    commitsZeroTrainingPct: number;
    commitsAuOnshoreHosting: number;
    commitsAuOnshoreHostingPct: number;
    commitsDeidentification: number;
    commitsDeidentificationPct: number;
    commitsZeroTrainOrOnshore: number;
    commitsZeroTrainOrOnshorePct: number;
  };
  segments: AuHealthStudySegment[];
  verifiedZeroTrainingVendors: AuHealthZeroTrainingVendor[];
}

export interface AuHealthAssessmentInput {
  setting?: AuHealthSettingId;
  software?: AuHealthSoftwareId;
  workflow?: AuHealthWorkflowId;
  dataClass?: AuHealthDataClassId;
  vendor?: AuHealthAiVendorId;
  controls?: AuHealthControlState;
}

export interface AuHealthAssessmentResult {
  verdict: string;
  severity: AuHealthSeverity;
  summary: string;
  setting: AuHealthSetting;
  software: AuHealthSoftware;
  workflow: AuHealthWorkflow;
  dataClass: AuHealthDataClass;
  vendor: AuHealthAiVendor;
  controls: Required<AuHealthControlState>;
  passedControls: number;
  maxControls: number;
  missingControls: string[];
  criticalGaps: string[];
  statutoryTriggers: string[];
  redactionRules: string[];
  isRedLineBlock: boolean;
  policyTxt: string;
  controlRegisterCsv: string;
  studyDatasetJson: string;
}

export interface RedactAuHealthPiiResult {
  redacted: string;
  counts: {
    ihi: number;
    medicare: number;
    ndis: number;
    total: number;
  };
}

export const AU_HEALTH_SETTINGS: Record<AuHealthSettingId, AuHealthSetting>;
export const AU_HEALTH_SOFTWARE: Record<AuHealthSoftwareId, AuHealthSoftware>;
export const AU_HEALTH_WORKFLOWS: Record<AuHealthWorkflowId, AuHealthWorkflow>;
export const AU_HEALTH_DATA_CLASSES: Record<AuHealthDataClassId, AuHealthDataClass>;
export const AU_HEALTH_AI_VENDORS: Record<AuHealthAiVendorId, AuHealthAiVendor>;
export const AU_HEALTH_CONTROL_CHECKS: AuHealthControlCheck[];
export const AU_HEALTH_PRESETS: AuHealthPreset[];
export const AU_HEALTH_STUDY_DEC_2026: AuHealthStudySummary;

export function getPresetById(id: string): AuHealthPreset | null;
export function isValidMedicareChecksum(input: string): boolean;
export function redactAuHealthPii(text: string): RedactAuHealthPiiResult;
export function evaluateAuHealthNdisPrivacy(input?: AuHealthAssessmentInput): AuHealthAssessmentResult;
export function generateHealthAiPolicyTxt(input?: AuHealthAssessmentInput): string;
export function buildHealthControlRegisterCsv(input?: AuHealthAssessmentInput): string;
