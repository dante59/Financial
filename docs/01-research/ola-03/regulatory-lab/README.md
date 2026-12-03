# FOI-REG-LAB-001 — R09 regulatory evidence laboratory
V1.0 + corrective audit V1.1 · 2026-12-03. Synthetic only; no legal opinions, API, registry, credentials, actual reporting, transfers, taxes, payments or personal data. Report ../XEP-RESEARCH-024.md.
- Node >=18 without dependencies: `node lab.mjs > reproduced.json`; compare parsed fixtures/results/qa with archived FIXTURES.json, RESULTS.json (id/version + results), QA.json. V8 code executed twice and fetched body reexecuted twice, Node CLI not separately executed.
- `node audit-v1.1.mjs > audit-reproduced.json`; compare parsed output to AUDIT-V1.1.json. It checks recorded readback flags and independent corrections, not independently reproducing the GitHub fetch. V1.1 preserves V1.0 defects; legal evidence, dates, AML, licit basis and rounding corrections are conservative fixture policies.
- REGULATORY-REGISTER.json: 25 legal review topics plus 2 FOI internal policies; not binding on every actor. TRACE-MAP.json: 184/21/109 design links and 10 checks; conditional associations by R08 control, no legal certification.
- `sha256sum -c SHA256SUMS.txt` where available; integrity only, not qualified signatures.
- 126+35+10=171 checks; no production. Calendar, contracts, authority and evidence simulated. R07-C originals/previous reservations remain. 
