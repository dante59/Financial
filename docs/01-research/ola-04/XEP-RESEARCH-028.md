# XEP-RESEARCH-028 — R13 — Oportunidades de innovación y selección propuesta de MVP
FOI-RESEARCH-MASTER-002 V2.1 · 2026-12-04 · baseline main bd77f4037c72b64df3027d11cf80fbd82703b6a7. Autorización contextual «sigue», respuesta a solicitud de continuar con reservas R12; no aceptación R12/R11. Dictamen: propuesta apta con reservas para revisión humana, selección definitiva del propietario. Sin aplicación, Figma, infra, provisión, contactos ni operación real.
## 1. Objetivo y fuentes
Laboratorio independiente para factoring, confirming y SCF; demostrar vínculo de excepción operacional con margen/capacidad y decisión humana. No atribuir dolores, beneficios ni intención de compra a empresa concreta. IFC describe financiación de corto plazo, cuentas por cobrar y reverse factoring; OECD Chile 2026 contextualiza financiación MIPYME y factoring; no se utiliza stock OECD por escala/unidad por confirmar. Green Book 2026 distingue MCDA facilitada de simple ponderación, recomienda análisis de sensibilidad/valores de cambio. FOI aplica cribado subjetivo D6, no MCDA formal ni conformidad Green Book; comparación económica separada contra no cambio. Chile prioritario; México/Brasil transferibilidad conceptual, no asumir equivalencia jurídica.
## 2. Integración y vetos
OLA1: 8 fichas reconstruidas, originales íntegros 0; PL-MASTER, TDABC, cartera, estrés, LTV, XEP-FIN-INNOV-001 D6. Baseline recalculado MC1 69.600, PL mensual esperado 34,8M, TDABC 200/min, VAN A1/A2 6.865.138,675/6.418.861,369. No sumar beneficios independientes. OLA2: 10 informes, 184 KPI, 21 familias/48 conceptos, cuatro BPMN/109 nodos, BI, event log y colas D6; PG/RLS/CDC y BPI/PM4Py/BPMN/OCEL formal pendientes. Caso no equivale a factura o movimiento; SLA calendario explícito. OLA3: R07-A reglas, HITL/idempotencia; R07-B ML consultivo; R07-C original no recuperado, 12/13 reportado; R07-D compara tecnologías; R08 producción BLOCK; R09 revisión legal; R10 claims de beneficio sin doble conteo. No IA necesaria. OLA4: R11 metodología no evaluación personal; R12 parcial seis mirrors 73.405 observaciones no entidades, original/licencia/equivalencia no comprobados, BPI/ChileCompra no adquiridos, CMF extracto agregado externo no datos operacionales. DS01–DS13 restricciones vigentes. No microdatos externos, training, score de clientes, causalidad. D1 no evidencia nueva Xepelin; D2/D4 contexto, D3 mirrors investigación anterior, D5 cálculos, D6 escenarios, D7 costos/beneficios/demanda/permisos reales. No datos privados ni identidad institucional. Preservar todas las reservas.
## 3. Cribado de alternativas
9 casos + no cambio. Escala 1 desfavorable, 3 plausible con dependencia, 5 favorable para demo sintética. Criterios en orden valor, evidencia, datos, bajo costo, riesgo controlable, retorno hipotético, simplicidad, transferibilidad, demo; pesos 18/13/15/9/13/9/7/8/8, suma 100; score=20*sum(w*r)/sum(w). Costo bajo, riesgo controlable y simplicidad puntuados en sentido favorable. Valores subjetivos del investigador no preferencias elicitadas; valor amplitud de problema, evidencia artefactos FOI disponibles, datos cobertura D6, costo dependencias, riesgo efectos/privacidad, retorno hipótesis aislable, simplicidad acoplamiento, transferibilidad aplicabilidad conceptual, demo narrativa verificable. Veto independiente de score por privacidad/datos/evidencia/acciones reales. M04 PM formal, M08 score B2B y M09 LLM/agentes bloqueados; análisis descriptivo D6 sí elegible. M00 comparador incremental cero, no demo nueva.
| ID | Oportunidad | Score | Gate |
|---|---|---:|---|
| M01 | Control tower de excepciones a margen | 95.0 | ELIGIBLE |
| M02 | P&L gerencial y simulador ROI | 93.0 | ELIGIBLE |
| M03 | SLA, backlog y capacidad | 91.2 | ELIGIBLE |
| M06 | Tesorería y estrés de fondeo | 81.6 | ELIGIBLE |
| M07 | Validación documental por reglas | 81.6 | ELIGIBLE |
| M05 | Cartera y cobranza descriptiva | 81.4 | ELIGIBLE |
| M00 | No construir | 67.2 | BASELINE |
| M04 | Process mining formal | 65.0 | BLOCKED |
| M08 | Scoring ML de mora B2B | 56.0 | BLOCKED |
| M09 | Copiloto LLM/RAG y agentes | 55.2 | BLOCKED |
| ID | vector | Evidencia/límite |
|---|---|---|
| M01 | 5/5/5/4/5/4/4/5/5 | D6 eventos, MC1, TDABC, reglas/reconciliación |
| M02 | 4/5/5/5/5/4/5/5/4 | PL/TDABC/ROI D6; beneficio no observado |
| M03 | 4/5/5/5/5/3/5/5/4 | Colas/eventos D6; calendario explícito |
| M04 | 4/3/2/3/4/3/2/4/4 | BPI originales/licencias/PM4Py pendientes; DFG simple D6 permitido |
| M05 | 4/4/4/4/4/3/4/5/5 | Aging/HHI/EL D6; no decisión de cobranza |
| M06 | 4/4/4/4/4/4/4/5/4 | Stress D6; no API ni banca |
| M07 | 4/4/4/4/4/4/4/5/4 | Plantillas D6; no DTE/OCR/cesión real |
| M08 | 5/3/1/2/1/3/2/4/4 | UCI no representativa; sin temporal/entidad ni autorización |
| M09 | 4/2/2/2/2/2/2/4/5 | R07-C original y abstención pendientes; sin LLM/MCP real |
| M00 | 1/5/5/5/5/1/5/2/1 | Incremental cero; conservar investigación |
24 escenarios: seis perfiles y 18 variaciones de un peso ±50% normalizadas por suma. Ganadores elegibles {"M01":23,"M02":1}; no probabilidad ni robustez estadística, pesos deben discutirse. M01 combina dos módulos estrechos; M02 más simple, M03 mide tiempos/capacidad sin misma conexión a margen; M05/M06 candidatos secundarios, M07 sin OCR/API. No construir también válido si beneficio no demostrado.
## 4. MVP propuesto, no aprobado
**FOI Financial Operations Control Tower — Exceptions to Margin.** Usuarios hipotéticos BizOps/jefatura operaciones, finanzas, auditoría. Job: localizar excepción/retraso, verificar expediente simulado y procedencia, estimar impacto en costo/capacidad/margen con fórmula versionada, comparar escenarios y exportar evidencia sintética. Tres vistas conceptuales: resumen de solicitudes/backlog/SLA/margen esperado; drill-down caso/evento/control/conciliación; simulador MC1/TDABC/VAN con baseline y escenarios. Mostrar D6, moneda, corte, denominador, versión, fórmula, fuente y N/D. Foco factoring; confirming y cartera referencias de lectura, no cuatro flujos ejecutables. 32 KPI candidatos, 11 familias, 30 nodos observables; todos los 184/21/109 y 13 rutas trazados en TRACE-MAP, 0 KPI nuevos implementados. No unión de eventos/operaciones sin llave explícita; fixture integrado coherente sólo tras OLA5. Criterios candidatos: identidad financiera al redondeo definido, cero doble conteo/mezcla de moneda y cortes, cero movimiento real, N/D con motivo, evidencia versionada rastreable, separación MC1 esperado/contabilidad/caja, TDABC capacidad no salario, lectura sin aprobación/cesión/crédito/cobros/pagos, aislamiento probado antes de demo. Sin DTE/KYC/score real, ML/LLM/RAG/MCP/agentes, OCR/RPA, conectores, datos privados, ni proveedor configurado. GitHub+Cloudflare+Supabase PostgreSQL destino preservado; arquitectura, Figma, PRD y presupuesto de proveedor posteriores.
## 5. FOI-MVP-ECON-001: comparación independiente
24 meses, tasa efectiva anual 15% supuesta, k=1.15^(1/12)-1, elegibles 800/mes, adopción M01/M03 60% y M02 50%; ramp .5/.75/1. FC_t=beneficio por caso adoptado (gasto externo evitado hipotético, no salario) menos fijo, variable y pérdida residual esperada pL; CLP redondeado por componente mensual, I inicial; VAN=sum FC/(1+k)^t - I, ROI=neto/costo total, payback interpolado. No TIR en esta comparación. No cotizaciones ni beneficio causal; no sumar con A1/A2/COPQ/R10; hipótesis de pérdida separada de beneficio sin solapamiento. M00 incremental cero.
| ID | N | I | F mensual | beneficio/caso | variable/caso | p | L |
|---|---:|---:|---:|---:|---:|---:|---:|
| M01 | 480 | 2400000 | 180000 | 1000 | 100 | 0.001 | 100000 |
| M02 | 400 | 1600000 | 120000 | 650 | 70 | 0.0005 | 100000 |
| M03 | 480 | 1400000 | 100000 | 550 | 60 | 0.0005 | 100000 |
| ID | VAN base CLP | 50% beneficio | cero beneficio | atraso 3m | costo +25% | realización mínima | payback meses |
|---|---:|---:|---:|---:|---:|---:|---:|
| M01 | 1562874 | -3255709 | -8074292 | 447084 | -214770 | 83.78% | 13.18 |
| M02 | 158509 | -2451557 | -5061622 | -457500 | -1006510 | 96.96% | 19.12 |
| M03 | 758765 | -1891456 | -4541676 | 145080 | -256190 | 85.69% | 14.01 |
- M01: ROI 24.66%, neto 2208000, payback descontado 14.37; adopción mitad VAN -2291993, pérdida duplicada 599157, beneficio125% 3972165.
- M02: ROI 8.02%, neto 449000, payback descontado 21.74; adopción mitad VAN -1969699, pérdida duplicada -243040, beneficio125% 1463542.
- M03: ROI 22.09%, neto 1110400, payback descontado 15.37; adopción mitad VAN -1361412, pérdida duplicada 276906, beneficio125% 2083875.
Atraso mantiene fijo desde t1 y desplaza ramp dentro del horizonte; umbral bisección, escalones redondeados tolerancia 50 CLP. No monetizar capacidad ni aprendizaje. Antes de piloto medir gasto efectivamente evitado vs contrafactual, claim ID, población elegible, factura/gasto conciliado, intervalos, aprobación finanzas y diseño causal, revisión jurídica/privacidad/PG/RLS/seguridad/restore. Sin prueba usar cero beneficio, no defender inversión como validada.
## 6. QA, entregables, referencias
[Lab](mvp-lab/README.md), [fixtures](mvp-lab/FIXTURES.json), [resultados](mvp-lab/RESULTS.json), [traza](mvp-lab/TRACE-MAP.json), [QA](mvp-lab/QA.json), [manifest](mvp-lab/SHA256SUMS.txt). 73/73 checks modelo +10/10 de traza, dos ejecuciones V8 idénticas. Node CLI separado no probado; mapeo por IDs no prueba semántica ni KPI medidos. Ejercicio profesional privado: reproducir M01, defender vetos, cambiar pesos, recalcular escenario cero; no aprobar competencia.
DATA407 IFC (s.f.). Global Supply Chain Finance Program. https://www.ifc.org/en/what-we-do/sector-expertise/trade-and-supply-chain-finance/global-supply-chain-finance
DATA408 OECD (2026). Financing SMEs and Entrepreneurs 2026: Chile. https://www.oecd.org/en/publications/financing-smes-and-entrepreneurs-2026_bb7fc5c4-en/chile_4d29e136-en.html
DATA409 HM Treasury (2026). The Green Book. https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026
DATA410 HM Treasury/DESNZ (2024). Use of MCDA in options appraisal. https://www.gov.uk/government/publications/green-book-supplementary-guidance-use-of-multi-criteria-decision-analysis/use-of-multi-criteria-decision-analysis-in-options-appraisal-of-economic-cases
Consulta 2026-12-04 HTML. No PDFs analizados.
## 7. Dictamen
28/28 presencia documental al publicar; 25/28 consolidación según convención previa (incluye OLA1 fichas parciales, excluye R07-C/R11/R12 parciales). OLA4 3/3 documentada, 0 aceptación. Mantener OLA1 originales/DATA001–049, R07-C original/hash 12/13, R11 prueba privada, R12 originales/licencias/BPI, PG/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py, seguridad/restore/proveedores, revisión jurídica y causalidad. M01 propuesta, no selección final ni aptitud producción. Próximo gate: propietario acepta/modifica alcance y reservas y autoriza por separado discovery/PRD OLA5. OLA6 bloqueada; coordinación de subagentes no lanzada.
