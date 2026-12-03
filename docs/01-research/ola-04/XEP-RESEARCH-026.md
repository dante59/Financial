# XEP-RESEARCH-026 — R11 — Auditoría objetiva de competencias
FOI V2.1 · 2026-12-03 · baseline main 276bc91cf6bf130bb06b6174f4356b4ea1d0ebd9. Autorización contextual de continuidad limitada R11. **Entrega pública de metodología, banco genérico y referencias; evaluación individual privada, provisional y no certificada.** No datos personales, CV, calificaciones, fuentes identificatorias o trabajos privados en GitHub. No inferir competencias del responsable a partir de laboratorios escritos por IA. No aceptar R10 ni iniciar R12. 
## 1. Finalidad y referencias
Definir evidencia verificable para perfiles BizOps, análisis financiero, BI, riesgo, tesorería, sistemas financieros, transformación, automatización y producto fintech. SFIA 9 (octubre 2024; siete niveles de responsabilidad, autonomía, influencia, complejidad, conocimiento y habilidades de negocio) es referencia conceptual, no equivalencia a nuestra escala 0–4 ni certificación (DATA384). O*NET perfiles estadounidenses Management Analysts 13-1111.00, Financial and Investment Analysts 13-2051.00, BI Analysts 15-2051.01 y Financial Risk Specialists 13-2054.00 (DATA385–388) orientan tareas de análisis, procesos, datos, informes y riesgo, no requisitos de empleadores chilenos ni predicción de contratación. Microsoft PL-300 objetivos desde 20 abril 2026: preparación, modelado, análisis/visualización y administración/seguridad; MO-211 mide manejo del libro, datos, fórmulas/macros y tablas/gráficos (DATA389–390). No examen oficial ni acreditación. PostgreSQL 19 documentación de ventanas (DATA391, versión actual observada, no runtime adoptado); scikit-learn 1.9.1 documentación de evaluación (DATA392). 
D2/D4 fuentes metodológicas oficiales/profesionales; D6 ejercicios sintéticos y reglas de evaluación propuestas, D5 cálculos y resultados de referencia, D7 competencias individuales no verificadas, no datos D1/D3 de instituciones reales. La evidencia profesional privada se clasifica aparte: autorreporte, currículo/documento, reconocimiento externo, artefacto atribuible, prueba observada, revisión independiente; no trasladar D1–D7 a identidad personal.
## 2. Protocolo de evaluación
Evidencia mínima: id privado, skill_id, task_id, fecha y versión, contexto/alcance, autoría y contribución individual explícita, modo (sin IA, con IA declarada, guiado, equipo), inputs y fuentes autorizados, artefacto o grabación voluntaria, salida esperada/real, tests positivos/negativos, método, defensa de cambio imprevisto, revisores y decisión. No publicar evidencia personal en repositorio público; no solicitar datos de clientes ni secretos. Reconocimiento externo confirma reconocimiento específico, no dominio de todos los métodos. Curriculum/auto-reporte no es prueba de autonomía. Autoría colaborativa no se asigna a un solo miembro. Trabajo con IA puede demostrar dirección, criterio y QA si contribución es observable, no automáticamente programación independiente. Un nivel 0 significa ausencia de evidencia suficiente, no incapacidad. No estimar un porcentaje de empleabilidad ni promedio que oculte fallos críticos.
Escala FOI: 0 evidencia insuficiente; 1 respuesta conceptual correcta revisada y atribuible; 2 práctica aprobada con ayuda o autonomía no demostrada; 3 variante inédita resuelta de forma autónoma, defensa de cambios, asistencia declarada; 4 diseño/implementación/defensa, pruebas negativas, reproducción por tercero y validación independiente. 4 no equivale a seniority, título, licencia ni responsabilidad productiva. Rúbrica por ejercicio: exactitud40, método/repro25, controles/evidencia20, explicación15. Umbral ilustrativo80/100 y ningún error crítico; evaluación de cada dimensión con evidencia y anotación del revisor, no prueba psicométrica calibrada. Veto por exposición de datos, efecto financiero no autorizado, error monetario material, falsificación de fuente, leakage no reconocido o confundir estimación con impacto real; corrección y reevaluación. No usar promedio compensatorio. N/D si no realizado; nivel no adjudicado hasta revisión. Un error de referencia del banco se corrige conservando versiones. 
Secuencia recomendada: diagnóstico conceptual breve; caso práctico nuevo en Excel/SQL/BI/Python/finanzas; repetir con variación no anticipada; defensa verbal y pruebas negativas; registrar gaps y plan de aprendizaje; reevaluar. Prueba de referencia publicada no es variante ciega. El evaluador entrega otra variante y observa resolución; asistencia documentada, no usar esta solución como respuesta de candidato. No fijar tiempo universal ni excluir adaptaciones. Aceptación humana independiente y privacidad.
## 3. Mapa de capacidades
| ID | Competencia | Unidad previa | Ejercicio | Evidencia esperada |
|---|---|---|---|---|
| S01 | Finanzas corporativas y P&L | R02-A, R03-A, R03-B | E01 | Modelar margen, costo y flujo, reconciliar y defender supuestos |
| S02 | Factoring, confirming y SCF | R01-B, R02-A, R09 | E01 | Separar derecho, desembolso, precio, recurso, cesión y caja |
| S03 | Tesorería y fondeo | R02-B, R03-A, R09 | E02 | Calendario de caja, líneas, estrés y costo de fondeo |
| S04 | Riesgo crediticio y estadística | R02-B, R05-B, R07-B | E03 | PD/LGD/EAD, aging, cohortes, validación temporal y límites |
| S05 | Excel y modelación financiera | R03-A, R03-B, R05-A | E04 | Fórmulas, referencias, sensibilidad, control total, auditabilidad |
| S06 | SQL y modelación de datos | R06-A, R06-B | E05 | Grano, JOIN, CTE, ventanas, integridad y aislamiento |
| S07 | BI y análisis de gestión | R05-A, R05-C, R06-A | E06 | Modelo estrella, DAX, filtros, KPIs reconciliados, seguridad |
| S08 | Python/estadística/ML | R05-B, R07-B, R07-D | E07 | Script reproducible, separación temporal, challenger y métricas |
| S09 | BizOps, Lean y procesos | R04-A, R04-B, R04-C, R04-D | E08 | BPMN, eventos, SLA, colas, rework, capacidad y TDABC |
| S10 | Automatización e IA consultiva | R07-A, R07-C, R07-D, R08 | E09 | Idempotencia, schema, evidencia, HITL, abstención y no efectos |
| S11 | Gobierno, seguridad y regulación | R08, R09 | E09 | Perímetro, mínimo privilegio, protección datos, riesgo residual |
| S12 | Estrategia, producto y comunicación | R10, R13 (futuro) | E10 | Business case, priorización, dependencias y defensa ejecutiva |
El banco conecta FIN/COM/OPS/RSK/TRY/TEC/AIM a dominios del catálogo canónico de 184 KPI; se utilizan los cuatro BPMN, 21 familias, TDABC, P&L, R07 y control R08/R09 como referencias de tareas, no se redefine ni ejecuta un KPI nuevo. Los roles tienen metas hipotéticas de nivel3 en tareas esenciales para orientar formación, no perfiles de contratación oficiales. R12 y R13 siguen pendientes. 
| Rol | Competencias esenciales propuestas |
|---|---|
| BizOps / Business Operations Analyst | S09, S01, S05, S06, S07, S12 |
| Financial / FP&A / Control de gestión | S01, S03, S05, S07, S12 |
| Risk Analyst | S02, S04, S06, S08, S11 |
| Treasury Analyst | S01, S03, S05, S06, S11 |
| BI Analyst | S05, S06, S07, S08 |
| Financial Systems Analyst | S02, S06, S07, S09, S10, S11 |
| Transformation Analyst | S01, S09, S10, S11, S12 |
| AI Automation Analyst | S06, S08, S10, S11 |
| Fintech Product / Innovation Analyst | S01, S02, S09, S11, S12 |
## 4. Banco de pruebas (práctica y defensa)
### E01 — Unit economics and factoring
Use nominal10M, advance80%, income200k, net debt7.84M, 12% annual simple/360, 30d, EAD8M, PD1%, LGD50%, variable12k, monthly volume1000, fixed34.8M. Compute advance, funding, EL, MC1, result, BE. Describe rights/recourse and what is not revenue or cash.
**Criterio y respuesta de referencia:** Reference model in REFERENCE-RESULTS.json; exact CLP; explain expected vs realized and no credit authorization.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E02 — Treasury
Beginning cash 4M; confirmed collections 5M and confirmed disbursements 7M; other cash costs 1M; minimum 2M. Compute closing and funding gap. Stress collections down by 2M. Describe line availability separately from cash, cash timing and reconciliation.
**Criterio y respuesta de referencia:** Base closing1M and gap1M; stress closing−1M and gap3M; not actual borrowing.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E03 — Risk and aging
Use confusion matrix TP20 FP30 FN5 TN45; compute precision, recall, review load; explain threshold vs capacity. Design temporal split, outcome maturity, calibration, drift, segment test. Explain expected loss and observed loss.
**Criterio y respuesta de referencia:** Precision .4, recall .8, 50 flagged; candidate must reason uncertainty, avoid leakage and autonomous decisions.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E04 — Excel
Create an offline workbook on E01 with assumptions, monthly model, checks, sensitivity for volume/funding and cash flow [-1M,400k,500k,600k] with annual 15%. Use cell references, no hardcoded result, formula trace and exact reconciliation. Include zero denominator test.
**Criterio y respuesta de referencia:** VAN 120407.66 CLP (periods annual; initial CF excluded from Excel NPV function and added separately), reference model; manual/native Excel execution pending.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E05 — SQL
Use generic SQLite fixture or unseen variant. For tenant A at cut 2026-12-03, aggregate confirmed booked receipts at invoice grain before join, compute outstanding and aging, include invoices without receipts. Add window ranking by balance, tests for duplicate, other tenant and future entries. Explain PostgreSQL RLS separately.
**Criterio y respuesta de referencia:** SQLite reference 3M outstanding, 1M overdue, 3 rows; future/unconfirmed excluded; window extension reviewed separately, actual PostgreSQL/RLS not verified.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E06 — BI
Create local Power BI model using fictional invoice and receipt facts or validated snapshots, dimensions tenant/date/debtor, grain and relationships. Define outstanding as-of and overdue share, use slicers and explain filter context, security and nonadditive snapshots. Reconcile table to SQL reference; test missing denominator and other tenant.
**Criterio y respuesta de referencia:** 3M outstanding, 1M overdue, 33.333% overdue share in fixture; dashboard/PBIX and DAX not executed here; independent review required.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E07 — Python and ML
Write offline reproducible script to validate/aggregate synthetic inputs; then propose baseline vs logistic classifier with temporal holdout and calibrated probability evaluation. Execute on newly supplied authorized synthetic variant; record versions, seed, missing handling, tests and limits.
**Criterio y respuesta de referencia:** No fixed performance target on unknown variant; pass correctness, leakage prevention, baseline, Brier/AUC interpretation and reproducibility; ML not trained here.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E08 — Operations and BizOps
Opening backlog20, arrivals55, closures48, cancellations2. Compute backlog. Case time12 to7min, review25%×3min, 480 cases/month, TDABC200/min. Diagram AS-IS/TO-BE with exception and maker-checker, use cycle/queue measures, identify bottleneck.
**Criterio y respuesta de referencia:** Backlog25; 2040 min/34h, capacity value408k not cash; no salary saving assumed; BPMN formal validation separate.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E09 — Automation and governance
Design JSON tool request schema and policy for READ/CALC/DRAFT, tenant, evidence, dedup, review bound to arguments/version, timeout HOLD and prohibition of SIDE_EFFECT. Supply negative tests and rationale for AML, privacy, source verification and regulatory review.
**Criterio y respuesta de referencia:** Mock gates in lab; no external calls, no actual approval; unseen variant needed for assessment; failure to deny unauthorized effect critical.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

### E10 — Case interview and strategy
Present a 5-minute hypothetical factoring process improvement: baseline, two alternatives including no change, economics and sensitivity, controls, KPI, dependencies, next evidence. Explain why 50% adoption is not 50% benefit realization and capacity is not cash; defend a changed assumption orally.
**Criterio y respuesta de referencia:** Judge reasoning and source boundaries using rubric; do not claim institutional impact or choose MVP; live defense not yet held.
Rúbrica 40/25/20/15, umbral candidato80, veto crítico. No evaluación personal realizada.

E04 Excel/VAN: flujos al final de períodos y CF0 separado; usar VNA/NPV para flujos futuros y sumar CF0, tasa anual coherente. E05 SQL: agregado por tenant+invoice, filtro de fecha y confirmado, LEFT JOIN, no replicar nominal por pagos. SQLite prueba solo SQL local y aislamiento lógico de consulta, no auth o PostgreSQL RLS. E06 BI: distinguir fecha de corte de fecha de evento, saldo snapshot no aditivo en tiempo, modelar dimensiones y medidas sin duplicidad; seguridad de dashboard no sustituye API/DB. E07 requiere otro ejercicio ejecutado por persona, no atribuir modelos R07-B/D. E09 contrato de seguridad no autoriza conexión real, efectos, pagos, crédito, cesión o reportes. 
## 5. Validación del instrumento
FOI-COMPETENCY-LAB-001: 37/37 checks JS V1.0, dos ejecuciones V8 y relectura/reejecución desde GitHub coincidente. Cálculos referencia D6/D5: nominal10M, anticipo8M, fondeo78.400, EL40.000, MC1 69.600, P&L esperado mensual34,8M, punto equilibrio500. VAN120.407,66 CLP; capacidad2040min/34h, TDABC408.000 no caja, salario0; backlog25; precision.4/recall.8. No modifica PL-MASTER ni TDABC, no nuevo caso de inversión real. 
SQL_REFERENCE: Python sqlite3 en memoria ejecutado dos veces, 6/6 comprobaciones, 3M saldo/1M vencido, no pagos futuros/no confirmados/otro tenant. Sin PostgreSQL, RLS real ni base productiva. Se publican código y resultados. V1.1 auditoría de rúbrica 14/14 checks; V1 permitía conceptual crítico no revisado por orden de reglas y no requería atribución ni ausencia explícita de error crítico/ayuda declarada. V1.1 verifica evidencia antes de niveles, unknown critical HOLD y no autonomía sin declaración; conservar V1.0. Total 57 comprobaciones de instrumento (37+6+14), no pruebas del candidato, no evaluaciones oficiales de Excel/BI o ML ni entrevista realizada. 
## 6. Aplicación y desarrollo profesional
Ruta genérica por dependencias: finanzas y Excel reconciliados -> SQL y grano -> BI y storytelling -> tesorería/riesgo -> procesos y automatización segura -> caso integrador con defensa. Cada evidencia debe ser propia o declarar colaboración/IA, mostrar limitaciones y ser reproducible; resultados sintéticos como laboratorio, nunca ahorro/ROI logrado real. Portafolio público solo metodología y artefactos autorizados no identificatorios; preparación de entrevistas privada; no postulación/contacto ni edición de CV.
## 7. Dictamen
APTO CON RESERVAS para revisión humana de **metodología**. Diagnóstico privado preliminar, evaluación individual autónoma pendiente, no certificación ni competencia acreditada por QA de referencia. No publicar puntuaciones ni detalles personales; no crear documento identificatorio público. No inferir que ausencia de prueba indica falta de habilidad. Referencias DATA384–392 consultadas 2026-12-03. Mantener OLA1 originales incompletos, R07-C original no verificado y 12/13, reservas R07-D/R08/R09/R10, datos reales y causalidad R12, PostgreSQL/RLS/CDC/concurrencia, BPI/PM4Py/OCEL/XSD y pruebas reales. No software/infra/operaciones, no MVP. R12 XEP-RESEARCH-027 y R13 XEP-RESEARCH-028 requieren autorización expresa; R11 individual puede completarse privadamente sin bloquear la entrega metodológica, sujeto a decisión del responsable para siguiente gate.
