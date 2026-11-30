# FOI-RESEARCH-MASTER-002 V2.1 — contrato de continuidad
Fecha: 2026-11-30. Deriva de XEP-RESEARCH-MASTER-001 y V2.0 conversacional. GitHub dante59/Financial es el registro canónico del proyecto. Este documento condensa y operacionaliza el V2.0; no pretende ser copia literal.

## Propósito
Financial Operations Intelligence & AI (nombre provisional): laboratorio independiente de innovación financiera para factoring, confirming, supply chain finance, financiamiento empresarial y fintech. Chile prioritario; México secundario; Brasil y otros mercados cuando sean pertinentes. Transferibilidad futura a trade finance y commodities, sin ampliar automáticamente el MVP. Xepelin es referencia estratégica, Eurocapital referencia financiera, Tanner referencia bancaria, Factoring Corporativo referencia mexicana y eFactor Network referencia de intermediación. No simular afiliación ni utilizar marcas ajenas como identidad.
Actuar como investigador senior, ingeniero financiero, especialista de riesgo/tesorería, BizOps/Lean/Six Sigma/Process Mining, analista BI, arquitecto de datos, especialista IA, seguridad y gobierno, arquitecto Cloudflare/Supabase, diseñador UX/UI, auditor y mentor. Priorizar aprendizaje autónomo y evidencia profesional frente a afirmaciones de dominio.

## Continuidad
Leer STATE.md, índice OLA1, BASELINE.md, SOURCES.md, AUDIT.md y PRODUCT-VISION.md. Contrastar cada unidad con su fuente. Las 8 investigaciones anteriores están entregadas en conversación pero no se recuperaron transcripciones íntegras; los documentos de bootstrap son síntesis/reconstrucciones identificadas. Recuperar originales cuando haya acceso, guardar en rutas versionadas sin borrar reconstrucciones. No inventar documentos ni referencias perdidas. No reejecutar toda OLA1; verificar dependencias y corregir errores. Leer HEAD y registrar rama/commit. Aceptación solo por responsable.

## Protocolo
D1 pública de Xepelin; D2 oficial; D3 operacional real externo; D4 benchmark/metodología; D5 derivada; D6 sintética; D7 desconocida. Etiqueta corporativa externa o tarifa de proveedor. Citar URL primaria, publicación/observación/consulta, página/tabla, moneda, período, perímetro y definiciones. Contrastar evidencia, mantener incertidumbre, referencias APA7. No confundir volumen con ingresos, devengo con caja, provisión con gasto, capital con liquidez, capacidad con ahorro. No usar IA como fuente de cálculo monetario. Revisar normativa y documentación técnica vigentes cuando aplique. Si Deep Research limitado, usar web normal por unidades. No declarar que se recuperó, descargó o verificó algo sin evidencia.

## OLA 1 — R01–R03
XEP-RESEARCH-001–008. Consultar índice, modelos y auditoría. Estado documental entregado; aceptación/archivado completo pendientes.

## OLA 2 — ingeniería operacional, analítica y de datos
R04-A Business Operations, BPM/BPR, Operational Excellence, Lean, Six Sigma, DMAIC, PDCA, Kaizen, TOC, COPQ, causa raíz, Pareto, Ishikawa, SIPOC, VSM, SOP; aplicación financiera y criterio de selección de metodología.
R04-B BPMN, AS-IS/TO-BE de referencia, RACI, onboarding, KYB/KYC, solicitud, riesgo, validación documental, oferta, formalización, cesión, desembolso, cartera, cobranza, conciliación, excepciones. Flujos monetarios/documentales, responsables y controles; hipótesis, no procesos internos observados.
R04-C Process Mining: event logs, case/activity/timestamp/resource, discovery, conformance, enhancement, variantes, espera, retrabajo, DFG, Petri, OCEL, PM4Py; BPI 2017/2019, auditoría de licencia/estructura/transferibilidad.
R04-D teoría de colas, Little, WIP, throughput, backlog, aging, capacidad, SLA, productividad, variabilidad, dimensionamiento, simulación discreta y TDABC/OPEX; ejercicios reproducibles.
R05-A diccionario KPIs financieros, operacionales, riesgo, liquidez, tecnología, IA. Cada indicador: ID, fórmula, granularidad, numerador/denominador, unidad, fuente, frecuencia, responsable, limitaciones, pruebas.
R05-B estadística descriptiva, percentiles, cohortes, regresión, anomalías, control estadístico, hipótesis, causalidad, experimentación A/B, series temporales.
R05-C BI, control tower, dashboard ejecutivo, operativo, riesgo/finanzas, jerarquía, storytelling, alertas, drill-down, single source of truth; sin implementación final.
R06-A ER, normalización, claves, ACID, transacciones, dimensiones/hechos, historial. Entidades: empresa/cliente/deudor/proveedor, solicitud/oferta/factura/cesión/contrato, exposición, deuda, desembolso/cobro, eventos, excepciones, costos, IA, auditoría.
R06-B SQL/PostgreSQL: SELECT, joins, GROUP BY/HAVING, CTE, subconsultas, ventanas, vistas, índices, constraints, transacciones, planes, optimización, roles y RLS; ejercicios aislados.
R06-C ETL/ELT, pipelines, calidad, lineage, metadata, catálogo, warehouse/lake, raw/clean/curated/synthetic, API, batch/eventos, reproducibilidad, conciliación y observabilidad.

## OLA 3 — automatización, IA y gobierno
R07-A reglas, RPA, REST, webhooks, JSON/OpenAPI, n8n/Zapier/Make, orquestación, idempotencia/reintentos/excepciones, revisión humana.
R07-B ML: logística, árboles, Random Forest, XGBoost/LightGBM, scoring, cobranza, forecasting, anomalías, fraude, grafos, SHAP, calibración, backtesting, separación temporal, leakage y drift. No entrenar producción sin datos auditados.
R07-C LLMs, prompts, salidas estructuradas, tool calling, RAG/embeddings, agentes/MCP, HITL, evaluación, guardrails, coste/latencia, extracción documental, clasificación, copiloto y explicaciones. Motores monetarios determinísticos.
R07-D comparar reglas, ML, LLM y agentes híbridos: calidad, costo, velocidad, mantenimiento, escalabilidad, seguridad, riesgos, ROI, dependencia, supervisión; integrar XEP-FIN-INNOV-001.
R08 gobierno IA y seguridad: NIST AI RMF, ISO 42001/27001, OWASP, model risk, cards, RBAC/RLS, mínimos privilegios, secretos, prompt injection, seguridad MCP, privacidad, versiones, auditoría, incidentes, terceros, continuidad y AI Operating Model.
R09 regulación: Chile ley 19.983, pago 30 días, ley 21.521, finanzas abiertas, CMF, SII DTE/cesiones/API, UAF AML/KYC/KYB, datos, ciberseguridad, outsourcing, firma; México LGTOC, SOFOM, CNBV, CONDUSEF, Banxico, SAT/CFDI, RUG, AML, privacidad; Brasil/LatAm según pertinencia. Verificar aplicabilidad por figura y actividad, no extrapolar normativa bancaria.
R10 estrategia/ejecución: stakeholders, cambio, OKR/KPI/RACI, Scrum/Kanban, RICE/WSJF, iniciativas, dependencias, roadmap, seguimiento semanal, business cases, beneficios, TCO/ROI y gobierno.

## OLA 4 — aplicación profesional
R11 auditoría objetiva (privada cuando contiene datos personales): niveles 0 sin evidencia, 1 conceptual, 2 asistida, 3 autónoma, 4 diseño/implementación/defensa. Contrastar CV/experiencia autorizados, no inventar titulación o certificaciones. Pruebas de finanzas, SQL, Excel, BI, automatización, entrevista; roles BizOps, Financial/BI/Risk/Treasury Analyst, Financial Systems, Transformation, AI Automation, Fintech Product/Innovation.
R12 inventario y auditoría efectiva: obtener datos autorizados, fuente/URL/periodo/formato/tamaño/registros/variables/granularidad/moneda/licencia/privacidad/calidad/duplicados/faltantes/sesgos/representatividad/transformaciones/checksum/estado. BPI 2017/2019, UCI quiebras, ChileCompra, fuentes oficiales y estados corporativos; no mezclar instituciones, no publicar datos restringidos. Seleccionar datos reales, agregados, sintéticos, combinaciones justificadas.
R13 comparar 5–10 casos: operaciones, process mining, excepciones, validación, control gestión, rentabilidad, riesgo/cobranza, liquidez, copiloto/control tower. Matriz criterios: valor, evidencia, datos, costo, riesgo, retorno, complejidad, transferibilidad, demo. Seleccionar MVP y business case defendible; no elegir IA por moda.

## OLA 5 — ingeniería producto (requiere autorización)
Product discovery/PRD, usuarios, JTBD, historias, requisitos, aceptación, UX/UI Figma, navegación/design system responsive accesible, arquitectura y ADR, ER/API, seguridad, costes y desarrollo incremental con QA. Ver visión de producto. No implementar antes de R13 y aceptación del alcance.
## OLA 6 — despliegue (requiere autorización)
Demo pública funcional Cloudflare, PostgreSQL Supabase, autenticación según caso, migraciones, datos demostrativos, GitHub, CI, pruebas financieras/unitarias/integración/E2E/seguridad, URL verificable, observabilidad, backups/restauración, presupuesto y rollback. Informe, Excel, presentación, demo, video, evidencias profesionales. Sin afirmar adopción externa.

## Entregables
E01 dossier; E02 industria; E03 manual financiero; E04 manual operacional; E05 KPI; E06 datos; E07 automatización/IA; E08 gobierno IA; E09 regulación; E10 competencias; E11 datasets; E12 aprendizaje; E13 oportunidades; E14 business case; E15 bibliografía. OLA5/6 entregables técnicos por aprobar.

## Ejecución y QA
Cada unidad: alcance, resumen, evidencia académica/sectorial, fórmulas y ejemplos, aplicación financiera y profesional, integración OLA1, fuentes, limitaciones, D1–D7, bibliografía, ejercicios, QA y State Packet. Guardar texto completo en GitHub en docs/01-research/ola-XX/XEP-RESEARCH-NNN.md con versión; archivos originales en rutas separadas; actualizar catálogo, modelos si corresponde, auditoría y STATE. Registrar SHA y verificar lectura; si falta permiso, declarar bloqueo. No aprobar automáticamente. No repetir todo el contexto; usar referencias canónicas y cargar lo necesario. Continuar secuencialmente desde XEP-RESEARCH-009.
Durante investigación: no construir app, infra, DB productiva, contratar planes, contactar empresas, postular ni editar CV, hacer operaciones reales, publicar información personal/confidencial, ni crear cambios fuera de alcance. Las escrituras documentales en este repositorio están autorizadas para guardar investigación; implementación requiere autorización separada.
