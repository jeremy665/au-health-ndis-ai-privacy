/**
 * Australian NDIS & Healthcare AI Privacy Boundary Engine (Privacy Act 1988 APP 3 / APP 8 /
 * APP 1.7-1.9 ADM / APP 11 + TGA SaMD & AHPRA guardrails), pre-inference Medicare / IHI / NDIS
 * PII redactor, policy draft generator, 7-control CSV register exporter, and Dec 2026 58-policy study.
 *
 * Interactive browser benchmark & full 58-policy Australian healthcare study:
 * https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/
 *
 * Operational engineering and governance helper only; not formal legal or clinical advice.
 */

export const AU_HEALTH_SETTINGS = {
  allied_health: {
    id: 'allied_health',
    label: 'Allied Health Clinic (Physio / OT / Speech / Psych)',
    entityNote: 'Private health service provider under Privacy Act s 6D(4)(b): covered regardless of turnover (no A$3M small-business exemption).',
  },
  ndis_provider: {
    id: 'ndis_provider',
    label: 'Multi-Site NDIS Provider / Plan Manager',
    entityNote: 'Covered by Privacy Act 1988 (APP 3 sensitive disability/health records) plus NDIS Practice Standards & NDIS Code of Conduct.',
  },
  gp_telehealth: {
    id: 'gp_telehealth',
    label: 'GP / Specialist / Telehealth Practice',
    entityNote: 'Covered by Privacy Act s 6D(4)(b), state health privacy laws (NSW HRIPA / VIC HRA / QLD IP Act), RACGP standards, and AHPRA duties.',
  },
  diagnostics: {
    id: 'diagnostics',
    label: 'Radiology / Pathology / Diagnostics Network',
    entityNote: 'High-volume clinical referral & reporting entity covered by Privacy Act APPs, My Health Record rules, and state diagnostic record laws.',
  },
  acute_clinical: {
    id: 'acute_clinical',
    label: 'Hospital / Urgent Clinical Triage Desk',
    entityNote: 'Acute clinical governance scope: strict TGA Software as a Medical Device (SaMD), AHPRA, and clinical safety committee boundaries apply.',
  },
};

export const AU_HEALTH_SOFTWARE = {
  cliniko: {
    id: 'cliniko',
    label: 'Cliniko',
    postureNote: 'Cliniko updated its public privacy policy on 9 December 2026 with AI/ADM disclosures and explicit zero-retention / zero-training wording for AI SMS checks; confirm subprocessor regions for any external API add-on.',
    integrationGuard: 'Use scoped Cliniko API keys inside your own AU cloud worker, write referrals to draft notes or inbox tasks only, and strip Medicare/DOB identifiers before external LLM calls.',
  },
  halaxy: {
    id: 'halaxy',
    label: 'Halaxy',
    postureNote: 'Halaxy states in its public privacy policy that data is stored in Australia while noting overseas disclosures for connected services; verify any AI scribe or third-party add-on terms separately.',
    integrationGuard: 'Keep Medicare/PRODA claiming rules deterministic inside Halaxy; route extracted referral fields to a receptionist review queue before creating patient profiles.',
  },
  best_practice: {
    id: 'best_practice',
    label: 'Best Practice (Bp)',
    postureNote: 'Best Practice Software updated its privacy policy on 1 December 2026 with an Automated Decisions section; clinical records typically sit on-premise or in private AU cloud hosts requiring strict perimeter controls.',
    integrationGuard: 'Use approved Bp partner/HL7/FHIR connectors rather than screen-scraping; enforce clinician verification before committing any drafted correspondence or clinical summary.',
  },
  shiftcare_brevity: {
    id: 'shiftcare_brevity',
    label: 'ShiftCare / Brevity / Lookout',
    postureNote: 'ShiftCare states in its privacy policy that AU customer location data is stored in Australia and Inbox Signals data is not used to train generalised AI models; verify current DPA/ZDR wording across Brevity and Lookout add-ons.',
    integrationGuard: 'Validate NDIS Support Catalogue price caps and PRODA line-item limits in deterministic code before staff export claims; mask participant identifiers during email triage.',
  },
  zanda_coreplus: {
    id: 'zanda_coreplus',
    label: 'Zanda (Power Diary) / coreplus',
    postureNote: 'Both Zanda Health and coreplus state explicit zero-model-training commitments in their public privacy policies, and coreplus states practice data is hosted in Australia.',
    integrationGuard: 'Keep client identity tokens inside Zanda/coreplus; send redacted text only to commercial ZDR endpoints and keep clinician note sign-off mandatory.',
  },
};

export const AU_HEALTH_WORKFLOWS = {
  referral_triage: {
    id: 'referral_triage',
    label: 'Referral Inbox Triage & Intake Extraction',
    clinicalRisk: 'admin',
    triggersAdm: true,
    safeBoundary: 'Extract referrer, requested discipline, urgency keywords, and missing attachments into a structured intake queue; a named intake coordinator confirms clinical priority.',
  },
  ndis_proda: {
    id: 'ndis_proda',
    label: 'NDIS Plan & PRODA Claim Check',
    clinicalRisk: 'admin',
    triggersAdm: true,
    safeBoundary: 'Run deterministic NDIS Pricing Arrangements line-item cap, date-range, and remaining-budget checks; quarantine exceptions for plan-manager sign-off before PRODA upload.',
  },
  ambient_scribe: {
    id: 'ambient_scribe',
    label: 'Ambient AI Scribe / Clinical Notes',
    clinicalRisk: 'assisted_clinical',
    triggersAdm: false,
    safeBoundary: 'Requires explicit APP 3 patient recording consent, immediate audio deletion or AU onshore retention cap, zero-training API contract, and mandatory clinician line-by-line review before chart lock.',
  },
  recall_roster: {
    id: 'recall_roster',
    label: 'Patient Recall & Roster Admin',
    clinicalRisk: 'admin',
    triggersAdm: false,
    safeBoundary: 'Use de-identified shift/slot metadata and deterministic rules for cancellation backfills, AHPRA/WWCC credential expiry reminders, and clinician travel-time clustering.',
  },
  autonomous_clinical: {
    id: 'autonomous_clinical',
    label: 'Autonomous Clinical Triage [Red-Line Test]',
    clinicalRisk: 'red_line_clinical',
    triggersAdm: true,
    safeBoundary: 'HARD RED-LINE: Unsupervised AI clinical diagnosis, treatment advice, or autonomous triage crosses TGA Software as a Medical Device (SaMD) and AHPRA clinical accountability boundaries.',
  },
};

export const AU_HEALTH_DATA_CLASSES = {
  medicare_ihi_ndis: {
    id: 'medicare_ihi_ndis',
    label: 'Medicare / IHI / NDIS # + Full Patient Identity',
    sensitivity: 'highest',
  },
  clinical_notes: {
    id: 'clinical_notes',
    label: 'Clinical Notes, Diagnoses or Referral Letters',
    sensitivity: 'high',
  },
  deidentified_admin: {
    id: 'deidentified_admin',
    label: 'De-Identified Admin & Roster Metadata Only',
    sensitivity: 'low',
  },
};

export const AU_HEALTH_AI_VENDORS = {
  consumer_chat: {
    id: 'consumer_chat',
    label: 'Consumer Chat [Red-Line]',
    isRedLineForPii: true,
    isOffshore: true,
  },
  commercial_zdr_offshore: {
    id: 'commercial_zdr_offshore',
    label: 'Commercial ZDR Offshore API (US / EU)',
    isRedLineForPii: false,
    isOffshore: true,
  },
  au_region_zdr: {
    id: 'au_region_zdr',
    label: 'AU-Region Zero-Retention Cloud (Sydney / Melbourne)',
    isRedLineForPii: false,
    isOffshore: false,
  },
};

export const AU_HEALTH_CONTROL_CHECKS = [
  { id: 'app3Consent', label: 'APP 3 express patient/participant consent & collection notice documented' },
  { id: 'piiRedaction', label: 'Automated Medicare, IHI, NDIS # & name redaction prior to AI inference' },
  { id: 'app8Check', label: 'APP 8 overseas disclosure check & written zero-training API contract' },
  { id: 'app17Adm', label: 'APP 1.7-1.9 ADM privacy policy check & internal AI workflow register' },
  { id: 'clinicianSignoff', label: 'Named Australian clinician or NDIS coordinator sign-off before commit' },
];

export const AU_HEALTH_PRESETS = [
  {
    id: 'allied_cliniko',
    label: 'Allied Health Clinic (Cliniko)',
    setting: 'allied_health',
    software: 'cliniko',
    workflow: 'referral_triage',
    dataClass: 'clinical_notes',
    vendor: 'au_region_zdr',
    controls: { app3Consent: true, piiRedaction: true, app8Check: true, app17Adm: true, clinicianSignoff: true },
  },
  {
    id: 'ndis_shiftcare',
    label: 'Multi-Site NDIS (ShiftCare/Brevity)',
    setting: 'ndis_provider',
    software: 'shiftcare_brevity',
    workflow: 'ndis_proda',
    dataClass: 'medicare_ihi_ndis',
    vendor: 'commercial_zdr_offshore',
    controls: { app3Consent: true, piiRedaction: false, app8Check: false, app17Adm: false, clinicianSignoff: true },
  },
  {
    id: 'gp_bp_halaxy',
    label: 'GP / Telehealth (Bp / Halaxy)',
    setting: 'gp_telehealth',
    software: 'best_practice',
    workflow: 'ambient_scribe',
    dataClass: 'clinical_notes',
    vendor: 'commercial_zdr_offshore',
    controls: { app3Consent: true, piiRedaction: false, app8Check: true, app17Adm: false, clinicianSignoff: true },
  },
  {
    id: 'diagnostics_admin',
    label: 'Radiology / Diagnostics Admin',
    setting: 'diagnostics',
    software: 'halaxy',
    workflow: 'recall_roster',
    dataClass: 'deidentified_admin',
    vendor: 'au_region_zdr',
    controls: { app3Consent: true, piiRedaction: true, app8Check: true, app17Adm: true, clinicianSignoff: true },
  },
  {
    id: 'clinical_redline',
    label: 'Clinical Diagnosis [Red-Line Test]',
    setting: 'acute_clinical',
    software: 'best_practice',
    workflow: 'autonomous_clinical',
    dataClass: 'medicare_ihi_ndis',
    vendor: 'consumer_chat',
    controls: { app3Consent: false, piiRedaction: false, app8Check: false, app17Adm: false, clinicianSignoff: false },
  },
];

export const AU_HEALTH_STUDY_DEC_2026 = {
  checkedDate: '14 December 2026',
  source: 'https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/',
  urlsChecked: 75,
  readablePolicies: 58,
  excludedPolicies: 17,
  totals: {
    citesPrivacyActOrApp3: 57,
    citesPrivacyActOrApp3Pct: 98,
    citesApp3Explicit: 1,
    citesApp3ExplicitPct: 2,
    citesSensitiveHealth: 55,
    citesSensitiveHealthPct: 95,
    citesApp8Overseas: 49,
    citesApp8OverseasPct: 84,
    namesOverseasCountries: 33,
    namesOverseasCountriesPct: 57,
    mentionsAiOrAdm: 42,
    mentionsAiOrAdmPct: 72,
    mentionsAiOrMl: 35,
    mentionsAiOrMlPct: 60,
    mentionsAdm: 29,
    mentionsAdmPct: 50,
    citesApp17_19: 0,
    citesApp17_19Pct: 0,
    commitsZeroTraining: 7,
    commitsZeroTrainingPct: 12,
    commitsAuOnshoreHosting: 13,
    commitsAuOnshoreHostingPct: 22,
    commitsDeidentification: 41,
    commitsDeidentificationPct: 71,
    commitsZeroTrainOrOnshore: 16,
    commitsZeroTrainOrOnshorePct: 28,
  },
  segments: [
    {
      segment: 'AU Health & NDIS Software Platforms',
      checked: 20,
      readable: 17,
      privacyActPct: 100,
      app8Pct: 88,
      namedCountriesPct: 76,
      aiOrAdmPct: 82,
      admPct: 59,
      app17Pct: 0,
      zeroTrainPct: 41,
      auHostingPct: 47,
      deidentPct: 71,
      note: 'All 7 observed zero-model-training commitments (Cliniko, HealthEngine, splose, coreplus, Zanda Health, ShiftCare, Heidi Health) sat in this software vendor tier, alongside 8/17 (47%) citing AU onshore hosting.',
    },
    {
      segment: 'NDIS Providers & Allied Health',
      checked: 22,
      readable: 18,
      privacyActPct: 94,
      app8Pct: 78,
      namedCountriesPct: 33,
      aiOrAdmPct: 61,
      admPct: 22,
      app17Pct: 0,
      zeroTrainPct: 0,
      auHostingPct: 17,
      deidentPct: 50,
      note: 'Sharpest governance lag: 61% (11/18) already mention AI tools (such as Copilot or therapy admin AI), yet only 22% (4/18) include an ADM clause, only 33% name overseas countries, and 0% state explicit zero-training terms.',
    },
    {
      segment: 'Hospitals, Diagnostics & Clinic Groups',
      checked: 18,
      readable: 12,
      privacyActPct: 100,
      app8Pct: 83,
      namedCountriesPct: 50,
      aiOrAdmPct: 67,
      admPct: 67,
      app17Pct: 0,
      zeroTrainPct: 0,
      auHostingPct: 8,
      deidentPct: 100,
      note: 'Strong December 2026 ADM update rate (67%, including I-MED, Lumus, Mater, Myhealth, Sonic, Healius, Maven Dental, National Dental Care) and 100% de-identification wording, yet 0% state explicit zero-training commitments publicly.',
    },
    {
      segment: 'Telehealth, Pharmacy & Health Funds',
      checked: 15,
      readable: 11,
      privacyActPct: 100,
      app8Pct: 91,
      namedCountriesPct: 73,
      aiOrAdmPct: 82,
      admPct: 64,
      app17Pct: 0,
      zeroTrainPct: 0,
      auHostingPct: 9,
      deidentPct: 73,
      note: 'High ADM and overseas-country disclosure maturity (Medibank, ahm, HBF, Australian Unity, nib, Chemist Warehouse, Sigma), yet 0/11 state explicit zero-model-training bans in their public policy text.',
    },
  ],
  verifiedZeroTrainingVendors: [
    { name: 'Cliniko', updated: '9 December 2026', note: 'AI/ADM clauses + AI provider does not keep data after processing or train models' },
    { name: 'HealthEngine', updated: 'Observed Dec 2026', note: 'AU servers + explicit ban on using patient data to train or improve AI models' },
    { name: 'splose', updated: 'Observed Dec 2026', note: 'ADM phrasing aligned to APP 1.7 + personal info not used to train 3rd-party AI models' },
    { name: 'coreplus', updated: 'Observed Dec 2026', note: 'AU hosting + identifiable client data not used to train AI models' },
    { name: 'Zanda Health (Power Diary)', updated: 'March 2026', note: 'Customer Data submitted for AI processing not used by model providers to train models' },
    { name: 'ShiftCare', updated: '16 November 2026', note: 'AU location storage + Inbox Signals data not used to train generalised AI/ML models' },
    { name: 'Heidi Health', updated: 'Observed Dec 2026', note: 'AU region option + no organisation customer data used to train or fine-tune AI models' },
  ],
};

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function getPresetById(id) {
  return AU_HEALTH_PRESETS.find((p) => p.id === id) || null;
}

/**
 * Validate the 9th check digit of a 10-digit Australian Medicare card number
 * using the standard [1, 3, 7, 9, 1, 3, 7, 9] weighted Modulus-10 algorithm.
 */
export function isValidMedicareChecksum(input) {
  const digits = String(input ?? '').replace(/[\s-]/g, '').split('/')[0];
  if (!/^[2-6]\d{9}$/.test(digits)) return false;
  const weights = [1, 3, 7, 9, 1, 3, 7, 9];
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += Number(digits[i]) * weights[i];
  }
  return sum % 10 === Number(digits[8]);
}

/**
 * Deterministic pre-inference PII redaction helper for Australian healthcare & NDIS text.
 * Masks 16-digit IHIs (800360...), 9-digit NDIS participant numbers (43...), and
 * 10-digit Australian Medicare numbers (starting 2-6, with optional IRN).
 */
export function redactAuHealthPii(text) {
  const src = String(text ?? '');
  let ihi = 0;
  let ndis = 0;
  let medicare = 0;

  let redacted = src.replace(/\b800360(?:\s?\d{4}\s?\d{4}\s?\d{2}|\d{10})\b/g, () => {
    ihi += 1;
    return '[IHI_REDACTED]';
  });

  redacted = redacted.replace(/\b[2-6]\d{3}\s?\d{5}\s?\d(?:\s?\/\s?\d)?\b/g, () => {
    medicare += 1;
    return '[MEDICARE_REDACTED]';
  });

  redacted = redacted.replace(/\b43\d(?:\s?\d{3}\s?\d{3}|\d{6})\b/g, () => {
    ndis += 1;
    return '[NDIS_ID_REDACTED]';
  });

  return {
    redacted,
    counts: {
      ihi,
      medicare,
      ndis,
      total: ihi + medicare + ndis,
    },
  };
}

export function evaluateAuHealthNdisPrivacy(raw = {}) {
  const setting = AU_HEALTH_SETTINGS[raw.setting] || AU_HEALTH_SETTINGS.allied_health;
  const software = AU_HEALTH_SOFTWARE[raw.software] || AU_HEALTH_SOFTWARE.cliniko;
  const workflow = AU_HEALTH_WORKFLOWS[raw.workflow] || AU_HEALTH_WORKFLOWS.referral_triage;
  const dataClass = AU_HEALTH_DATA_CLASSES[raw.dataClass] || AU_HEALTH_DATA_CLASSES.clinical_notes;
  const vendor = AU_HEALTH_AI_VENDORS[raw.vendor] || AU_HEALTH_AI_VENDORS.au_region_zdr;

  const controlsIn = raw.controls || {};
  const controls = {
    app3Consent: Boolean(controlsIn.app3Consent),
    piiRedaction: Boolean(controlsIn.piiRedaction),
    app8Check: Boolean(controlsIn.app8Check),
    app17Adm: Boolean(controlsIn.app17Adm),
    clinicianSignoff: Boolean(controlsIn.clinicianSignoff),
  };
  const passedControls = Object.values(controls).filter(Boolean).length;
  const maxControls = AU_HEALTH_CONTROL_CHECKS.length;
  const missingControls = AU_HEALTH_CONTROL_CHECKS.filter((c) => !controls[c.id]).map((c) => c.label);

  const isClinicalRedLine = workflow.clinicalRisk === 'red_line_clinical';
  const isConsumerChatRedLine = vendor.isRedLineForPii && dataClass.sensitivity !== 'low';
  const isRedLineBlock = isClinicalRedLine || isConsumerChatRedLine;

  const needsApp3 = dataClass.sensitivity !== 'low';
  const needsPiiMask = dataClass.id === 'medicare_ihi_ndis' || (dataClass.id === 'clinical_notes' && vendor.isOffshore);
  const needsApp8 = vendor.isOffshore && dataClass.sensitivity !== 'low';
  const needsAdm = workflow.triggersAdm && dataClass.sensitivity !== 'low';
  const isScribe = workflow.id === 'ambient_scribe';

  const criticalGaps = [];
  if (isClinicalRedLine) {
    criticalGaps.push('Autonomous clinical triage/diagnosis crosses the TGA Software as a Medical Device (SaMD) and AHPRA clinical accountability red line.');
  }
  if (isConsumerChatRedLine) {
    criticalGaps.push('Entering patient or NDIS participant records into consumer browser chat violates OAIC Oct 2024 AI guidance and creates immediate APP 3, APP 6, APP 8, and APP 11 exposure.');
  }
  if (!controls.clinicianSignoff) {
    criticalGaps.push('Missing mandatory named clinician or NDIS coordinator approval gate before records enter live practice software.');
  }
  if (needsApp3 && !controls.app3Consent) {
    criticalGaps.push('Missing documented APP 3 express consent & collection notice for sensitive health or disability information.');
  }
  if (needsPiiMask && !controls.piiRedaction) {
    criticalGaps.push('Missing automated pre-inference redaction of Medicare, IHI, NDIS participant numbers, and direct identifiers.');
  }
  if (needsApp8 && !controls.app8Check) {
    criticalGaps.push('Offshore AI API requires verified APP 8 cross-border country disclosure and written zero-data-retention / zero-training contract.');
  }
  if (needsAdm && !controls.app17Adm) {
    criticalGaps.push('Workflow assists referral triage or NDIS eligibility/claims: verify APP 1.7 to 1.9 ADM privacy policy disclosure (in force from 10 December 2026).');
  }
  if (isScribe && passedControls < maxControls) {
    criticalGaps.push('Ambient clinical AI scribes capture live voice consultations and require all 5 controls (express consent, AU/ZDR audio deletion, redaction policy, register, and clinician sign-off).');
  }

  let severity = 'safe';
  let verdict = 'SAFE ADMIN PILOT WITH GUARDRAILS';
  let summary = '';

  if (isRedLineBlock) {
    severity = 'block';
    verdict = 'RED-LINE BLOCK';
    if (isClinicalRedLine && isConsumerChatRedLine) {
      summary = 'Hard stop on two grounds: autonomous clinical diagnosis/triage crosses TGA SaMD and AHPRA safety boundaries, and consumer browser chat must never receive Australian Medicare, NDIS, or clinical records.';
    } else if (isClinicalRedLine) {
      summary = 'Hard stop: autonomous clinical triage or diagnosis without TGA ARTG medical-device conformity assessment and clinician decision control must not be deployed. Restrict AI to administrative intake or clinician-reviewed drafting.';
    } else {
      summary = `Hard stop: consumer browser chat accounts must never receive ${dataClass.label.toLowerCase()}. Migrate to an AU-region or signed commercial zero-data-retention API with pre-inference PII redaction before testing.`;
    }
  } else if (criticalGaps.length > 0 || passedControls < 4) {
    severity = 'high';
    verdict = 'HIGH RISK - FIX CONTROLS FIRST';
    summary = `${workflow.label} on ${software.label} sits within a feasible operational lane, but ${criticalGaps.length || (maxControls - passedControls)} mandatory Australian health-privacy control(s) must be locked before live client or patient files touch the pipeline.`;
  } else {
    severity = 'safe';
    verdict = 'SAFE ADMIN PILOT WITH GUARDRAILS';
    summary = `${workflow.label} on ${software.label} via ${vendor.label} passes ${passedControls}/${maxControls} Australian health-privacy controls. Ready for a bounded 50-record de-identified staging pilot with named ${setting.id === 'ndis_provider' ? 'NDIS coordinator' : 'clinician/practice'} sign-off.`;
  }

  const statutoryTriggers = [];
  if (needsApp3) {
    statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 3 & s 6D(4)(b): Sensitive health information requires express consent and binds private AU health providers regardless of A$3M turnover.');
  }
  if (vendor.isOffshore) {
    statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 8: Cross-border disclosure to offshore AI inference servers requires reasonable steps, written ZDR terms, and named country disclosure in your privacy policy.');
  }
  statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 11.3 & NDB Scheme: Technical and organisational security controls (encryption, RBAC, zero training, breach logging) apply to all stored prompts and logs.');
  if (needsAdm || isClinicalRedLine) {
    statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 1.7 to 1.9 (commenced 10 Dec 2026): Mandatory privacy policy disclosure where computer programs make or substantially assist significant decisions using personal information.');
  }
  if (setting.id === 'ndis_provider' || workflow.id === 'ndis_proda' || software.id === 'shiftcare_brevity') {
    statutoryTriggers.push('NDIS Practice Standards & NDIS Code of Conduct: Participant privacy, dignity, informed consent, and accurate PRODA/Pricing Arrangements claiming integrity.');
  }
  if (isClinicalRedLine || isScribe || setting.id === 'acute_clinical') {
    statutoryTriggers.push('TGA Software as a Medical Device (SaMD) & AHPRA Boundary: Clinical diagnosis, triage scoring, or autonomous treatment recommendations require TGA ARTG regulatory assessment; keep AI strictly drafting/admin.');
  }
  if (needsApp3) {
    statutoryTriggers.push('State Health Privacy Acts (NSW HRIPA / VIC Health Records Act / QLD IP Act): State health privacy principles and clinical record retention periods apply alongside Federal APPs.');
  }

  const redactionRules = [];
  if (dataClass.id === 'medicare_ihi_ndis') {
    redactionRules.push('Regex-mask 10-digit Medicare numbers + IRN (e.g. \\b[2-6]\\d{3}\\s?\\d{5}\\s?\\d(?:/\\d)?\\b -> [MEDICARE_REDACTED]) before API payload creation.');
    redactionRules.push('Strip 16-digit Individual Healthcare Identifiers (IHI: 800360\\d{10} -> [IHI_REDACTED]) and 9-digit NDIS Participant Numbers (43\\d{7} -> [NDIS_ID_REDACTED]).');
    redactionRules.push('Replace full patient/participant names, DOB, street addresses, phone numbers, and emails with reversible per-session tokens ([CLIENT_01], age band) held strictly inside your AU database.');
  } else if (dataClass.id === 'clinical_notes') {
    redactionRules.push('Tokenise patient name, DOB, Medicare/DVA/NDIS numbers, and referring GP Medicare Provider Number before sending referral text or transcripts to inference.');
    redactionRules.push('Limit prompt payload to the minimum clinical/admin fields needed for extraction; ban raw full-history PDF uploads where only referral headers are required.');
    if (isScribe) {
      redactionRules.push('Configure immediate post-transcription audio deletion (0-day audio retention) and strip verbatim third-party family member names prior to chart review.');
    }
  } else {
    redactionRules.push('Maintain strict schema allow-list so only anonymised slot IDs, clinic postcodes, practitioner role codes, and duration counts enter the pipeline (zero patient names or identifiers).');
    redactionRules.push('Add automated pre-flight PII regex guard that aborts any job accidentally containing a Medicare number, email address, or NDIS participant ID.');
  }

  const policyTxt = [
    'AUSTRALIAN HEALTHCARE & NDIS AI ACCEPTABLE-USE POLICY TEMPLATE (DEC 2026)',
    'Source: https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/',
    'Operational governance template only (not formal legal advice). Review with your Australian health privacy lawyer and clinical governance lead before publishing.',
    '',
    `Organisation Profile:  ${setting.label}`,
    `Practice Software:     ${software.label}`,
    `Target Workflow:       ${workflow.label}`,
    `Data Classification:   ${dataClass.label}`,
    `AI Vendor Posture:     ${vendor.label}`,
    `Current Assessment:    ${verdict} (${passedControls}/${maxControls} controls confirmed)`,
    '',
    '1. ABSOLUTE RED LINES (PROHIBITED FOR ALL STAFF & CONTRACTORS)',
    '- No staff member or contractor may paste patient names, Medicare numbers, IHI numbers, NDIS participant numbers, referral letters, clinical notes, or pathology results into consumer or free browser AI chat tools.',
    '- No AI system may issue autonomous clinical diagnoses, medication changes, clinical triage exclusions, or unreviewed NDIS plan eligibility rejections (TGA SaMD & AHPRA clinical accountability boundary).',
    '',
    '2. APPROVED DATA & VENDOR BOUNDARY (APP 3, APP 6, APP 8, APP 11)',
    `- ${setting.entityNote}`,
    `- Approved vendor model: ${vendor.label}. All commercial API endpoints must hold written zero-data-retention (ZDR) and zero-model-training contracts before processing operational data.`,
    `- Practice software integration rule (${software.label}): ${software.integrationGuard}`,
    '',
    '3. MANDATORY PRE-INFERENCE PII REDACTION RULES',
    ...redactionRules.map((r, i) => `${i + 1}. ${r}`),
    '',
    '4. HUMAN SIGN-OFF & EXCEPTION QUEUE (CLINICAL & NDIS SAFETY)',
    `- Safe workflow boundary: ${workflow.safeBoundary}`,
    '- Every AI-extracted referral, NDIS PRODA check, or drafted clinical note lands in Draft or Exception Queue status until verified by a named AHPRA-registered clinician or authorised NDIS coordinator.',
    '',
    '5. TRANSPARENCY, REGISTER & APP 1.7-1.9 ADM DISCLOSURES',
    '- Maintain an internal register of every approved AI feature (including built-in practice software AI scribes or inbox tools), vendor hosting country, zero-training contract date, and workflow owner.',
    '- Review the public Privacy Policy against APP 1.7 to 1.9 (in force 10 December 2026) whenever software or AI substantially assists triage, intake prioritisation, recruitment, or claim eligibility.',
    '',
    '6. TRIGGERED STATUTORY & REGULATORY OBLIGATIONS',
    ...statutoryTriggers.map((t, i) => `${i + 1}. ${t}`),
    '',
    '7. OUTSTANDING CONTROLS TO CLOSE BEFORE GO-LIVE',
    ...(criticalGaps.length ? criticalGaps.map((g, i) => `${i + 1}. ${g}`) : ['1. All primary controls checked. Run a 50-record de-identified staging audit before production cutover.']),
  ].join('\n');

  const regHeader = ['Control ID', 'Statutory / Regulatory Reference', 'Control Requirement', 'Current Status', 'Required Engineering / Policy Action', 'Owner'];
  const regRows = [
    ['HN-01', 'Privacy Act s 6D(4)(b) & APP 3', 'Express consent & collection notice for sensitive health/NDIS info', controls.app3Consent ? 'CONFIRMED' : 'ACTION REQUIRED', 'Update intake consent form & APP 5 notice explicitly covering approved AI administrative/scribe processing', '[Privacy Officer / Practice Manager]'],
    ['HN-02', 'APP 3 & APP 11.3 Technical Measures', 'Automated pre-inference Medicare, IHI, NDIS # & name redaction', controls.piiRedaction ? 'CONFIRMED' : 'ACTION REQUIRED', redactionRules[0], '[Lead Engineer]'],
    ['HN-03', 'APP 8 Cross-Border & APP 6 Purpose', 'Offshore country disclosure & written zero-model-training contract', isConsumerChatRedLine ? 'RED-LINE BLOCK' : (controls.app8Check ? 'CONFIRMED' : 'ACTION REQUIRED'), 'Verify written ZDR/no-training DPA, prefer Sydney/Melbourne cloud region, and name destination countries in privacy policy', '[Director / Legal Counsel]'],
    ['HN-04', 'APP 1.7-1.9 ADM (commenced 10 Dec 2026)', 'ADM privacy policy disclosure & live internal AI register', controls.app17Adm ? 'CONFIRMED' : 'ACTION REQUIRED', 'Log every AI workflow (including practice-software AI add-ons) and publish plain-English APP 1.8 clause where significant decisions are assisted', '[Privacy Officer]'],
    ['HN-05', 'AHPRA & NDIS Code of Conduct', 'Named clinician or NDIS coordinator sign-off before commit', isClinicalRedLine ? 'RED-LINE BLOCK' : (controls.clinicianSignoff ? 'CONFIRMED' : 'ACTION REQUIRED'), 'Enforce Draft-only API writes with immutable user-ID approval logs in practice software', '[Clinical Lead / NDIS Ops]'],
    ['HN-06', 'TGA SaMD Regulatory Boundary', 'Strict ban on autonomous clinical diagnosis or unreviewed triage', isClinicalRedLine ? 'RED-LINE BLOCK' : 'CONFIRMED', 'Keep AI strictly in admin extraction or clinician-reviewed drafting; block diagnostic/treatment autonomy without TGA ARTG approval', '[Clinical Governance Lead]'],
    ['HN-07', 'APP 11 & NDB Scheme', '50-record de-identified staging audit & breach rollback switch', severity === 'safe' ? 'READY FOR STAGING' : 'HOLD', `Benchmark accuracy & redaction leakage across 50 historical ${software.label} records before live cutover`, '[Engineer + Practice Manager]'],
  ];
  const controlRegisterCsv = [regHeader, ...regRows].map((r) => r.map(csvEscape).join(',')).join('\n') + '\n';

  const studyDatasetJson = JSON.stringify({
    name: 'Australian NDIS, Allied Health & Healthcare AI Privacy Disclosure Benchmark (14 December 2026)',
    version: '1.0.0',
    checkedDate: '2026-12-14',
    source: 'https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/',
    licence: 'CC-BY-4.0 (observational static-HTML body-only scan; never alleges non-compliance)',
    study: AU_HEALTH_STUDY_DEC_2026,
  }, null, 2);

  return {
    verdict,
    severity,
    summary,
    setting,
    software,
    workflow,
    dataClass,
    vendor,
    controls,
    passedControls,
    maxControls,
    missingControls,
    criticalGaps,
    statutoryTriggers,
    redactionRules,
    isRedLineBlock,
    policyTxt,
    controlRegisterCsv,
    studyDatasetJson,
  };
}

export function generateHealthAiPolicyTxt(raw = {}) {
  return evaluateAuHealthNdisPrivacy(raw).policyTxt;
}

export function buildHealthControlRegisterCsv(raw = {}) {
  return evaluateAuHealthNdisPrivacy(raw).controlRegisterCsv;
}
