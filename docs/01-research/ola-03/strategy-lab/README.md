# FOI-STRATEGY-LAB-001
R10 fictional strategy laboratory, V1.0 + V1.1, 2026-12-03. Offline synthetic data only; no real project schedule or MVP decision.
- Node >=18 without packages: node lab.mjs > reproduced.json; compare parsed fixtures, results (id/version + results) and qa with archived JSON. V8 executed twice, fetched code body reexecuted twice; no separate Node CLI execution.
- node audit-v1.1.mjs > audit-reproduced.json; compare to AUDIT-V1.1.json. Readback flags record the actual V8 readback, not a new GitHub fetch by CLI. Independent BFS checks shortest schedule for discrete fixtures; financial recalculation; conflicts and telemetry corrected, preserve V1.0.
- PORTFOLIO-REGISTER.json design only; objectives, KR, initiative and benefits hypotheses; TRACE-MAP.json crosswalk and checks. No real KPI calculation.
- sha256sum -c SHA256SUMS.txt verifies UTF-8 content, not signatures or approvals.
- 54+67+12=133 checks; no production, no R11, no implementation. See ../XEP-RESEARCH-025.md.
