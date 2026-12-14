# au-health-ndis-ai-privacy

Zero-dependency MIT CLI and Node.js ES module for deterministic **Australian NDIS & Healthcare AI Privacy screening** under the *Privacy Act 1988 (Cth)* (**APP 3**, **APP 8**, **APP 1.7 to 1.9 ADM**, **APP 11**), **TGA Software as a Medical Device (SaMD)** and **AHPRA** clinical boundaries, pre-inference Medicare / IHI / NDIS PII redaction, acceptable-use policy drafting, 7-control CSV registers, and the **14 December 2026 58-policy Australian healthcare benchmark study**.

Built to accompany the interactive browser benchmark and full 58-policy Australian study at [theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/](https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/).

## Why this exists

Under **s 6D(4)(b) of the Privacy Act 1988 (Cth)**, private Australian health service providers (including allied health clinics, GPs, telehealth practices, diagnostics groups, and health-handling NDIS providers) are covered by the Australian Privacy Principles **regardless of annual turnover** (no A$3M small-business exemption).

In our **14 December 2026 observational scan of 75 Australian healthcare, NDIS, software, hospital, and health-fund privacy policies** (58 readable static-HTML policies):

- **98% (57 / 58)** cited the *Privacy Act 1988* or APPs and **84% (49 / 58)** addressed APP 8 overseas disclosure.
- **72% (42 / 58)** mentioned AI or automated decision-making, yet **0 / 58 (0%)** explicitly cited **APP 1.7 to 1.9** (commenced 10 December 2026) by section number.
- Only **12% (7 / 58)** published an explicit **zero-model-training** commitment, and all 7 sat inside the health/NDIS software vendor tier (Cliniko, HealthEngine, splose, coreplus, Zanda Health, ShiftCare, Heidi Health).
- Only **22% (13 / 58)** stated **Australian onshore hosting** in their public privacy policy.
- **NDIS Providers & Allied Health** showed the sharpest gap: **61% (11 / 18)** already mention AI tools, yet only **22% (4 / 18)** include an ADM clause, **33%** name overseas countries, and **0%** state explicit zero-training terms.

## Quick start (npx / CLI)

```bash
# 1. Screen an allied health Cliniko referral triage pilot on AU-region ZDR cloud
npx au-health-ndis-ai-privacy --preset allied_cliniko

# 2. Screen an NDIS provider workflow and export an acceptable-use policy template
npx au-health-ndis-ai-privacy --preset ndis_shiftcare --policy > health-ai-policy.txt

# 3. Export the 7-control compliance register CSV (HN-01 through HN-07)
npx au-health-ndis-ai-privacy --preset gp_bp_halaxy --csv > health-ai-controls.csv

# 4. Run a red-line test (returns exit code 2 on TGA SaMD or consumer chat PII block)
npx au-health-ndis-ai-privacy --preset clinical_redline --json

# 5. Deterministically mask Australian Medicare, 16-digit IHI, and 9-digit NDIS IDs
npx au-health-ndis-ai-privacy --redact "Medicare 2123 45670 1/2, IHI 8003601234567890, NDIS 430123456"

# 6. Print the 14 December 2026 58-policy Australian healthcare benchmark (supports --json)
npx au-health-ndis-ai-privacy --study
```

## ES Module API

```js
import {
  evaluateAuHealthNdisPrivacy,
  redactAuHealthPii,
  isValidMedicareChecksum,
  getPresetById,
  AU_HEALTH_STUDY_DEC_2026,
} from 'au-health-ndis-ai-privacy';

const report = evaluateAuHealthNdisPrivacy({
  setting: 'ndis_provider',
  software: 'shiftcare_brevity',
  workflow: 'ndis_proda',
  dataClass: 'medicare_ihi_ndis',
  vendor: 'commercial_zdr_offshore',
  controls: {
    app3Consent: true,
    piiRedaction: false,
    app8Check: false,
    app17Adm: false,
    clinicianSignoff: true,
  },
});

console.log(report.severity);          // 'high' ('safe' | 'high' | 'block')
console.log(report.verdict);           // 'HIGH RISK - FIX CONTROLS FIRST'
console.log(report.statutoryTriggers); // APP 3, APP 8, APP 11.3, APP 1.7-1.9, NDIS Practice Standards, State Acts
console.log(report.redactionRules);    // Exact Medicare / IHI / NDIS masking rules

const clean = redactAuHealthPii('Referral: Medicare 2123 45670 1, IHI 8003601234567890, NDIS 430123456');
console.log(clean.redacted);           // 'Referral: Medicare [MEDICARE_REDACTED], IHI [IHI_REDACTED], NDIS [NDIS_ID_REDACTED]'
console.log(isValidMedicareChecksum('2123 45670 1')); // true
```

## December 2026 Australian healthcare & NDIS benchmark (58 readable policies)

| Sector Segment | Readable | Privacy Act | APP 8 Overseas | Names Countries | AI or ADM | ADM Clause | Explicit APP 1.7 | Zero-Training | AU Onshore |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **AU Health & NDIS Software Platforms** | 17 | 100% | 88% | 76% | 82% | 59% | 0% | 41% | 47% |
| **NDIS Providers & Allied Health** | 18 | 94% | 78% | 33% | 61% | 22% | 0% | 0% | 17% |
| **Hospitals, Diagnostics & Clinic Groups** | 12 | 100% | 83% | 50% | 67% | 67% | 0% | 0% | 8% |
| **Telehealth, Pharmacy & Health Funds** | 11 | 100% | 91% | 73% | 82% | 64% | 0% | 0% | 9% |
| **Combined Sample (14 Dec 2026, 75 checked)** | **58** | **98%** | **84%** | **57%** | **72%** | **50%** | **0%** | **12%** | **22%** |

*Observational static-HTML snapshot (14 December 2026); never alleges statutory non-compliance. Operational governance and engineering helper only, not legal or clinical advice.*

## Statutory and regulatory references

- *Privacy Act 1988 (Cth)*: **s 6D(4)(b)** (health service provider coverage), **APP 3** (sensitive health information), **APP 8** (cross-border disclosure), **APP 11** (security & NDB scheme), and **APP 1.7 to 1.9** (Automated Decision-Making disclosures, commenced 10 December 2026)
- Therapeutic Goods Administration (**TGA**), *Regulation of Software as a Medical Device (SaMD)*
- **AHPRA** & National Boards clinical accountability guidance for AI tools
- **NDIS Practice Standards** & NDIS Code of Conduct
- State health privacy statutes (**NSW HRIPA**, **VIC Health Records Act**, **QLD Information Privacy Act**)

## Links and resources

- Interactive Browser Checker & 14 Dec 2026 58-Policy AU Healthcare Study: [theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/](https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/)
- Australian Healthcare, Supply Chain & HR AI Operations Guide: [theaiconsultancy.com.au/ai-for-healthcare-supply-chain-hr-australia/](https://theaiconsultancy.com.au/ai-for-healthcare-supply-chain-hr-australia/)
- Australian AI Governance & Privacy Act Architecture Guide: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Documentation & Live Browser Checker (GitHub Pages): [jeremy665.github.io/au-health-ndis-ai-privacy/](https://jeremy665.github.io/au-health-ndis-ai-privacy/)
- Sibling MIT Packages: [au-app-adm-checker](https://jeremy665.github.io/au-app-adm-checker/) | [au-ai-agency-tco](https://jeremy665.github.io/au-ai-agency-tco/) | [au-gst-invoice-validator](https://jeremy665.github.io/au-gst-invoice-validator/) | [AU SMB AI Benchmark 2026](https://jeremy665.github.io/au-smb-ai-automation-benchmark-2026/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)

## License

MIT
