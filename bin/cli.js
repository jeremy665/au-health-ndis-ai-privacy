#!/usr/bin/env node
import {
  AU_HEALTH_SETTINGS,
  AU_HEALTH_SOFTWARE,
  AU_HEALTH_WORKFLOWS,
  AU_HEALTH_DATA_CLASSES,
  AU_HEALTH_AI_VENDORS,
  AU_HEALTH_PRESETS,
  AU_HEALTH_STUDY_DEC_2026,
  evaluateAuHealthNdisPrivacy,
  getPresetById,
  redactAuHealthPii,
} from '../src/index.js';

const args = process.argv.slice(2);

function getFlag(name, fallback = undefined) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = args[idx + 1];
  if (!next || next.startsWith('--')) return true;
  return next;
}

const hasFlag = (name) => args.includes(`--${name}`);

if (hasFlag('help') || hasFlag('h') || args.length === 0) {
  console.log(`au-health-ndis-ai-privacy v1.0.0
Zero-dependency Australian NDIS & Healthcare AI Privacy Act 1988 (APP 3 / APP 8 /
APP 1.7-1.9 ADM / APP 11) + TGA SaMD & AHPRA boundary checker, pre-inference
Medicare/IHI/NDIS PII redactor, acceptable-use policy generator, CSV register exporter,
and 14 December 2026 58-policy Australian study.
Interactive browser version: https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/

Usage:
  au-health-ndis-ai-privacy --preset allied_cliniko
  au-health-ndis-ai-privacy --setting ndis_provider --software shiftcare_brevity --workflow ndis_proda --data medicare_ihi_ndis --vendor commercial_zdr_offshore
  au-health-ndis-ai-privacy --preset ndis_shiftcare --policy > health-ai-policy.txt
  au-health-ndis-ai-privacy --preset gp_bp_halaxy --csv > health-ai-controls.csv
  au-health-ndis-ai-privacy --redact "Medicare 2123 45670 1, IHI 8003601234567890, NDIS 430123456"
  au-health-ndis-ai-privacy --study [--json]

Options:
  --preset <id>          Load a preset: ${AU_HEALTH_PRESETS.map((p) => p.id).join(' | ')}
  --setting <id>         ${Object.keys(AU_HEALTH_SETTINGS).join(' | ')}
  --software <id>        ${Object.keys(AU_HEALTH_SOFTWARE).join(' | ')}
  --workflow <id>        ${Object.keys(AU_HEALTH_WORKFLOWS).join(' | ')}
  --data <id>            ${Object.keys(AU_HEALTH_DATA_CLASSES).join(' | ')}
  --vendor <id>          ${Object.keys(AU_HEALTH_AI_VENDORS).join(' | ')}
  --app3-consent         Mark APP 3 express patient/participant consent as confirmed
  --pii-redaction        Mark pre-inference Medicare/IHI/NDIS PII redaction as confirmed
  --app8-check           Mark APP 8 cross-border check & zero-training DPA as confirmed
  --app17-adm            Mark APP 1.7-1.9 ADM policy check & AI register as confirmed
  --clinician-signoff    Mark named clinician/NDIS coordinator approval gate as confirmed
  --all-controls         Mark all 5 governance controls as confirmed
  --policy               Print the acceptable-use policy template text
  --csv                  Export the 7-control compliance register as CSV
  --redact <text>        Redact Medicare, IHI, and NDIS participant numbers from text
  --study                Print the 14 Dec 2026 58-policy Australian healthcare benchmark
  --json                 Output structured JSON for CI or governance pipelines
  --version              Print package version
  --help                 Show this help text
`);
  process.exit(0);
}

if (hasFlag('version') || hasFlag('v')) {
  console.log('1.0.0');
  process.exit(0);
}

const asJson = hasFlag('json');

if (hasFlag('redact')) {
  const input = typeof getFlag('redact') === 'string' ? getFlag('redact') : '';
  const out = redactAuHealthPii(input);
  if (asJson) {
    console.log(JSON.stringify(out, null, 2));
  } else {
    console.log(out.redacted);
  }
  process.exit(0);
}

if (hasFlag('study')) {
  if (asJson) {
    console.log(JSON.stringify(AU_HEALTH_STUDY_DEC_2026, null, 2));
  } else {
    const s = AU_HEALTH_STUDY_DEC_2026;
    const t = s.totals;
    console.log(`Australian NDIS & Healthcare AI Privacy Disclosure Benchmark (${s.checkedDate})`);
    console.log(`URLs Checked:                  ${s.urlsChecked} (${s.readablePolicies} readable policies, ${s.excludedPolicies} excluded)`);
    console.log(`Cites Privacy Act / APP 3:     ${t.citesPrivacyActOrApp3}/${s.readablePolicies} (${t.citesPrivacyActOrApp3Pct}%)`);
    console.log(`Cites APP 8 Overseas Transfer: ${t.citesApp8Overseas}/${s.readablePolicies} (${t.citesApp8OverseasPct}%) | Names Countries: ${t.namesOverseasCountries}/${s.readablePolicies} (${t.namesOverseasCountriesPct}%)`);
    console.log(`Mentions AI or ADM:            ${t.mentionsAiOrAdm}/${s.readablePolicies} (${t.mentionsAiOrAdmPct}%) | ADM Clause: ${t.mentionsAdm}/${s.readablePolicies} (${t.mentionsAdmPct}%)`);
    console.log(`Explicit APP 1.7-1.9 Citation: ${t.citesApp17_19}/${s.readablePolicies} (${t.citesApp17_19Pct}%)`);
    console.log(`Explicit Zero-Training Ban:    ${t.commitsZeroTraining}/${s.readablePolicies} (${t.commitsZeroTrainingPct}%)`);
    console.log(`States AU Onshore Hosting:     ${t.commitsAuOnshoreHosting}/${s.readablePolicies} (${t.commitsAuOnshoreHostingPct}%)`);
    console.log('');
    console.log('Segment Breakdown:');
    for (const seg of s.segments) {
      console.log(`  - ${seg.segment} (n=${seg.readable}): AI/ADM ${seg.aiOrAdmPct}% | ADM ${seg.admPct}% | Zero-Train ${seg.zeroTrainPct}% | AU Hosting ${seg.auHostingPct}%`);
    }
    console.log('');
    console.log('Observed Zero-Training Software Vendors (7/58):');
    for (const v of s.verifiedZeroTrainingVendors) {
      console.log(`  - ${v.name} (${v.updated}): ${v.note}`);
    }
    console.log('');
    console.log(`Full interactive study: ${s.source}`);
  }
  process.exit(0);
}

const presetId = typeof getFlag('preset') === 'string' ? getFlag('preset') : null;
const preset = presetId ? getPresetById(presetId) : null;
const baseControls = preset ? { ...preset.controls } : {};
const allControls = hasFlag('all-controls');

const controls = {
  app3Consent: allControls || hasFlag('app3-consent') || Boolean(baseControls.app3Consent),
  piiRedaction: allControls || hasFlag('pii-redaction') || Boolean(baseControls.piiRedaction),
  app8Check: allControls || hasFlag('app8-check') || Boolean(baseControls.app8Check),
  app17Adm: allControls || hasFlag('app17-adm') || Boolean(baseControls.app17Adm),
  clinicianSignoff: allControls || hasFlag('clinician-signoff') || Boolean(baseControls.clinicianSignoff),
};

const result = evaluateAuHealthNdisPrivacy({
  setting: hasFlag('setting') ? String(getFlag('setting')) : (preset?.setting ?? 'allied_health'),
  software: hasFlag('software') ? String(getFlag('software')) : (preset?.software ?? 'cliniko'),
  workflow: hasFlag('workflow') ? String(getFlag('workflow')) : (preset?.workflow ?? 'referral_triage'),
  dataClass: hasFlag('data') ? String(getFlag('data')) : (preset?.dataClass ?? 'clinical_notes'),
  vendor: hasFlag('vendor') ? String(getFlag('vendor')) : (preset?.vendor ?? 'au_region_zdr'),
  controls,
});

if (hasFlag('policy')) {
  console.log(result.policyTxt);
  process.exit(0);
}

if (hasFlag('csv')) {
  process.stdout.write(result.controlRegisterCsv);
  process.exit(0);
}

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Verdict:          ${result.verdict} (severity: ${result.severity})`);
  console.log(`Setting:          ${result.setting.label}`);
  console.log(`Software:         ${result.software.label}`);
  console.log(`Workflow:         ${result.workflow.label}`);
  console.log(`Data Class:       ${result.dataClass.label}`);
  console.log(`AI Vendor:        ${result.vendor.label}`);
  console.log(`Controls Passed:  ${result.passedControls}/${result.maxControls}`);
  console.log('');
  console.log(`Summary: ${result.summary}`);
  if (result.criticalGaps.length > 0) {
    console.log('');
    console.log('Critical Gaps:');
    result.criticalGaps.forEach((g, idx) => console.log(`  ${idx + 1}. ${g}`));
  }
  console.log('');
  console.log('Triggered Statutory & Regulatory Obligations:');
  result.statutoryTriggers.forEach((t, idx) => console.log(`  ${idx + 1}. ${t}`));
  console.log('');
  console.log('Pre-Inference PII Redaction Rules:');
  result.redactionRules.forEach((r, idx) => console.log(`  ${idx + 1}. ${r}`));
}

process.exit(result.severity === 'block' ? 2 : 0);
