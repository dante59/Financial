# FOI dataset audit — R12
No raw datasets redistributed. Six files were retrieved as ASCII text through GitHub at pinned commits and fully profiled in memory. Official UCI original archives unavailable. 
- Acquire permitted files from source or pinned mirrors cited in the report; verify license and privacy first. Never commit raw third-party data or credentials. `node profile-arff.mjs path/to/1year.arff ...` outputs aggregate profiles, not rows. `node profile-credit.mjs path/to/UCI_Credit_Card.csv` outputs aggregate schema/profile. Compare with archived JSON (paths may differ). Node CLI not executed in this session; V8 functions executed twice. SHA256 in JSON identifies exact observed ASCII content, not original source.
- `node audit.mjs` checks stored profiles, mirror tree comparison and CMF limited factual extract; output should match AUDIT-RESULTS.json. No independent live source lookup by audit CLI. 
- DATASET-REGISTER.json: 13 candidate/source routes, explicit access/rights/quality/limitations. TRACE-MAP.json: 184/21/109 links, no real FOI KPI measurement.
- `sha256sum -c SHA256SUMS.txt` verifies artifacts, not source original signatures.
- 72+28+10=110 checks, QA is narrow. UCI original, BPI, ChileCompra, macro API and financial originals pending; no actual factoring data or production approval.
