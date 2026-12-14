# au-health-ndis-ai-privacy (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and ES module for deterministic **Australian NDIS & Healthcare AI Privacy Act 1988 (Cth) (APP 3, s 6D(4)(b), APP 8, APP 1.7 to 1.9 ADM, APP 11) and TGA SaMD / AHPRA** boundary screening, pre-inference Medicare / IHI / NDIS PII redaction, acceptable-use policy drafting, and 7-control CSV registers.

- Interactive Browser Checker & 14 Dec 2026 58-Policy AU Study: [theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/](https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/)
- Australian Healthcare, Supply Chain & HR AI Operations Guide: [theaiconsultancy.com.au/ai-for-healthcare-supply-chain-hr-australia/](https://theaiconsultancy.com.au/ai-for-healthcare-supply-chain-hr-australia/)
- Australian AI Governance & Privacy Act Architecture: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- npm Package: [npmjs.com/package/au-health-ndis-ai-privacy](https://www.npmjs.com/package/au-health-ndis-ai-privacy)
- Live Browser Quick Checker (GitHub Pages): [jeremy665.github.io/au-health-ndis-ai-privacy/](https://jeremy665.github.io/au-health-ndis-ai-privacy/)

## 14 December 2026 Empirical Benchmark (58 Readable Policies)

Across 58 unique readable Australian healthcare, allied health, NDIS, telehealth, hospital, health fund, and practice software privacy policies (75 checked, four days after APP 1.7 to 1.9 commenced on 10 December 2026):

- **98% (57 / 58)** cite the *Privacy Act 1988* / APPs and **84% (49 / 58)** cite APP 8 overseas disclosure (**57%** name countries).
- **72% (42 / 58)** mention AI or ADM (**50% ADM**), yet **0% (0 / 58)** cite **APP 1.7 or APP 1.8** by clause number.
- Only **12% (7 / 58)**, all software vendors, state an explicit zero-model-training commitment.
- Only **22% (4 / 18)** of NDIS & allied health providers include an ADM clause despite **61%** mentioning AI tools.

## CLI Usage

```bash
npx au-health-ndis-ai-privacy --preset allied_cliniko
npx au-health-ndis-ai-privacy --preset ndis_shiftcare --policy > health-ai-policy.txt
npx au-health-ndis-ai-privacy --preset gp_bp_halaxy --csv > health-ai-controls.csv
npx au-health-ndis-ai-privacy --redact "Medicare 2123 45670 1, IHI 8003601234567890, NDIS 430123456"
npx au-health-ndis-ai-privacy --study --json
```
