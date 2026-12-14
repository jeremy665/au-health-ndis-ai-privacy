import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AU_HEALTH_SETTINGS,
  AU_HEALTH_SOFTWARE,
  AU_HEALTH_WORKFLOWS,
  AU_HEALTH_DATA_CLASSES,
  AU_HEALTH_AI_VENDORS,
  AU_HEALTH_CONTROL_CHECKS,
  AU_HEALTH_PRESETS,
  AU_HEALTH_STUDY_DEC_2026,
  evaluateAuHealthNdisPrivacy,
  getPresetById,
  isValidMedicareChecksum,
  redactAuHealthPii,
  generateHealthAiPolicyTxt,
  buildHealthControlRegisterCsv,
} from '../src/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'cli.js');

test('evaluateAuHealthNdisPrivacy marks fully controlled AU-region allied health pilot as safe', () => {
  const preset = getPresetById('allied_cliniko');
  assert.ok(preset);
  const res = evaluateAuHealthNdisPrivacy(preset);
  assert.equal(res.severity, 'safe');
  assert.equal(res.verdict, 'SAFE ADMIN PILOT WITH GUARDRAILS');
  assert.equal(res.passedControls, 5);
  assert.equal(res.maxControls, 5);
  assert.equal(res.isRedLineBlock, false);
  assert.equal(res.criticalGaps.length, 0);
  assert.ok(res.policyTxt.includes('Allied Health Clinic'));
  assert.ok(res.controlRegisterCsv.includes('HN-01'));
  assert.ok(res.controlRegisterCsv.includes('READY FOR STAGING'));
});

test('evaluateAuHealthNdisPrivacy flags high risk for NDIS ShiftCare preset missing key controls', () => {
  const preset = getPresetById('ndis_shiftcare');
  const res = evaluateAuHealthNdisPrivacy(preset);
  assert.equal(res.severity, 'high');
  assert.equal(res.verdict, 'HIGH RISK - FIX CONTROLS FIRST');
  assert.equal(res.passedControls, 2);
  assert.ok(res.criticalGaps.some((g) => /APP 8/i.test(g)));
  assert.ok(res.criticalGaps.some((g) => /APP 1\.7/i.test(g)));
  assert.ok(res.criticalGaps.some((g) => /Medicare/i.test(g)));
  assert.ok(res.statutoryTriggers.some((t) => /NDIS Practice Standards/i.test(t)));
});

test('evaluateAuHealthNdisPrivacy enforces RED-LINE BLOCK on autonomous clinical triage and consumer chat PII', () => {
  const redline = evaluateAuHealthNdisPrivacy(getPresetById('clinical_redline'));
  assert.equal(redline.severity, 'block');
  assert.equal(redline.verdict, 'RED-LINE BLOCK');
  assert.equal(redline.isRedLineBlock, true);
  assert.match(redline.summary, /TGA SaMD/i);
  assert.match(redline.summary, /consumer browser chat/i);
  assert.ok(redline.controlRegisterCsv.includes('RED-LINE BLOCK'));

  const chatOnly = evaluateAuHealthNdisPrivacy({
    setting: 'allied_health',
    software: 'cliniko',
    workflow: 'referral_triage',
    dataClass: 'clinical_notes',
    vendor: 'consumer_chat',
    controls: { app3Consent: true, piiRedaction: true, app8Check: true, app17Adm: true, clinicianSignoff: true },
  });
  assert.equal(chatOnly.severity, 'block');
  assert.equal(chatOnly.verdict, 'RED-LINE BLOCK');

  const clinicalOnly = evaluateAuHealthNdisPrivacy({
    setting: 'acute_clinical',
    software: 'best_practice',
    workflow: 'autonomous_clinical',
    dataClass: 'deidentified_admin',
    vendor: 'au_region_zdr',
    controls: { app3Consent: true, piiRedaction: true, app8Check: true, app17Adm: true, clinicianSignoff: true },
  });
  assert.equal(clinicalOnly.severity, 'block');
  assert.match(clinicalOnly.summary, /TGA ARTG/i);
});

test('ambient_scribe requires all 5 controls and generates 0-day audio retention rule', () => {
  const res = evaluateAuHealthNdisPrivacy(getPresetById('gp_bp_halaxy'));
  assert.equal(res.severity, 'high');
  assert.ok(res.criticalGaps.some((g) => /Ambient clinical AI scribes/i.test(g)));
  assert.ok(res.redactionRules.some((r) => /0-day audio retention/i.test(r)));
  assert.ok(res.statutoryTriggers.some((t) => /TGA Software as a Medical Device/i.test(t)));
});

test('redactAuHealthPii and isValidMedicareChecksum deterministically mask AU health identifiers', () => {
  assert.equal(isValidMedicareChecksum('2123 45670 1'), true);
  assert.equal(isValidMedicareChecksum('2123 45671 1'), false);
  assert.equal(isValidMedicareChecksum('0412 345 678'), false);

  const sample = 'Referral: Medicare 2123 45670 1/2, IHI 8003601234567890, NDIS 430123456, Phone 0412 345 678.';
  const out = redactAuHealthPii(sample);
  assert.equal(out.counts.medicare, 1);
  assert.equal(out.counts.ihi, 1);
  assert.equal(out.counts.ndis, 1);
  assert.equal(out.counts.total, 3);
  assert.ok(out.redacted.includes('[MEDICARE_REDACTED]'));
  assert.ok(out.redacted.includes('[IHI_REDACTED]'));
  assert.ok(out.redacted.includes('[NDIS_ID_REDACTED]'));
  assert.ok(out.redacted.includes('0412 345 678'));
});

test('helper exports and 58-policy Dec 2026 study totals are internally consistent', () => {
  assert.equal(Object.keys(AU_HEALTH_SETTINGS).length, 5);
  assert.equal(Object.keys(AU_HEALTH_SOFTWARE).length, 5);
  assert.equal(Object.keys(AU_HEALTH_WORKFLOWS).length, 5);
  assert.equal(Object.keys(AU_HEALTH_DATA_CLASSES).length, 3);
  assert.equal(Object.keys(AU_HEALTH_AI_VENDORS).length, 3);
  assert.equal(AU_HEALTH_CONTROL_CHECKS.length, 5);
  assert.equal(AU_HEALTH_PRESETS.length, 5);

  const study = AU_HEALTH_STUDY_DEC_2026;
  assert.equal(study.urlsChecked, 75);
  assert.equal(study.readablePolicies, 58);
  assert.equal(study.excludedPolicies, 17);
  assert.equal(study.totals.citesApp17_19, 0);
  assert.equal(study.totals.commitsZeroTraining, 7);
  assert.equal(study.verifiedZeroTrainingVendors.length, 7);

  const readableSum = study.segments.reduce((acc, s) => acc + s.readable, 0);
  const checkedSum = study.segments.reduce((acc, s) => acc + s.checked, 0);
  assert.equal(readableSum, study.readablePolicies);
  assert.equal(checkedSum, study.urlsChecked);

  const opts = getPresetById('diagnostics_admin');
  const full = evaluateAuHealthNdisPrivacy(opts);
  assert.equal(generateHealthAiPolicyTxt(opts), full.policyTxt);
  assert.equal(buildHealthControlRegisterCsv(opts), full.controlRegisterCsv);
  assert.equal(full.controlRegisterCsv.trim().split('\n').length, 8);
});

test('CLI supports --version, --study --json, --preset, --policy, --csv, --redact, and exit code 2 on red-line block', () => {
  const ver = execFileSync(process.execPath, [CLI, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, '1.0.0');

  const studyJson = JSON.parse(execFileSync(process.execPath, [CLI, '--study', '--json'], { encoding: 'utf8' }));
  assert.equal(studyJson.readablePolicies, 58);
  assert.equal(studyJson.totals.commitsZeroTrainingPct, 12);

  const safeJson = JSON.parse(execFileSync(process.execPath, [CLI, '--preset', 'allied_cliniko', '--json'], { encoding: 'utf8' }));
  assert.equal(safeJson.severity, 'safe');
  assert.equal(safeJson.passedControls, 5);

  const policyOut = execFileSync(process.execPath, [CLI, '--preset', 'ndis_shiftcare', '--policy'], { encoding: 'utf8' });
  assert.ok(policyOut.includes('AUSTRALIAN HEALTHCARE & NDIS AI ACCEPTABLE-USE POLICY TEMPLATE'));

  const csvOut = execFileSync(process.execPath, [CLI, '--preset', 'gp_bp_halaxy', '--csv'], { encoding: 'utf8' });
  assert.equal(csvOut.trim().split('\n').length, 8);
  assert.ok(csvOut.includes('HN-06'));

  const redactJson = JSON.parse(execFileSync(process.execPath, [CLI, '--redact', 'Medicare 2123 45670 1 NDIS 430123456', '--json'], { encoding: 'utf8' }));
  assert.equal(redactJson.counts.total, 2);

  const redlineRun = spawnSync(process.execPath, [CLI, '--preset', 'clinical_redline', '--json'], { encoding: 'utf8' });
  assert.equal(redlineRun.status, 2);
  const redlineParsed = JSON.parse(redlineRun.stdout);
  assert.equal(redlineParsed.severity, 'block');
});
