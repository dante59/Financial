# XEP-RESEARCH-013 — R05-A | Diccionario maestro de KPIs financieros y empresariales
**Versión:** 1.0 · **Fecha:** 2026-11-30 · **OLA 02** · **Estado:** entregado para revisión; aceptación pendiente.
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1. **Baseline:** main @ eef3503b8a209b4ab5f406dd484b7f66a397b49c.
**Configuración recomendada:** GPT-6.2 razonamiento muy alto; Pro reservado para decisiones/auditorías críticas, cuota desconocida. No R05-B, R05-C, ingeniería de producto, infraestructura, datos reales ni transacciones.

## 1. Resumen ejecutivo
FOI-KPI-MASTER-001 constituye un inventario semántico candidato de 184 métricas en siete dominios. Cada ficha tiene ID estable, versión, fórmula, entradas N/D (o parámetros no ratio), unidad, grano, fuente lógica, frecuencia, dueño propuesto, interpretación, limitaciones, reglas de agregación y faltantes, referencia y prueba numérica. El diccionario completo se conserva como [Markdown](kpi-catalog/KPI-MASTER.md), [JSON](kpi-catalog/KPI-MASTER.json) y [CSV](kpi-catalog/KPI-MASTER.csv). Los tres se generan del mismo registro canónico en la unidad para evitar definiciones divergentes. Se ejecutaron 184 pruebas de ejemplos, 24 de bordes y 20 conciliaciones selectivas, todas satisfactorias en el evaluador aritmético aislado; no certifican calidad de datos, producción, contabilidad, modelos ni implementación. Es insumo E05, no lista aprobada de MVP ni obligación de visualizar todo.

## 2. Evidencia y continuidad
Se consultó HEAD y los documentos canónicos requeridos, informes 006–012, resultados R04-C/D e índice BPMN. Se preserva OLA1 (8 fichas, 0 originales íntegros verificados, DATA-001–049 incompletos). R04-C: acceso BPI/licencias/bytes/PM4Py y validación formal BPMN/OCEL siguen pendientes. R04-D: simulación D6, no calibración empresarial. D1 sin nuevo hecho Xepelin; D2 sin microdatos gubernamentales nuevos; D3 sin registros operativos externos; D4 marcos y literatura; D5 cálculo; D6 fixtures; D7 disponibilidad, metas, fuentes, roles y valores institucionales reales. IFRS, Basilea y NIST son referencias institucionales/estándares (D4), no dictamen de aplicabilidad. Información corporativa externa Credyt solo referencia pública previa. No consultar datos personales ni publicar cifras comerciales reales. Se utilizaron páginas oficiales y resúmenes indexados, no revisión exhaustiva de cada norma ni lectura integral de PDFs. Sin nuevas afirmaciones de desempeño de empresa.

## 3. Investigación de fundamentos y criterios
**Finanzas.** IFRS 9 (DATA-149/150) distingue reconocimiento/medición de instrumentos y deterioro; pérdidas crediticias esperadas contables consideran déficits de flujo descontados, resultados ponderados por probabilidad e información razonable. EL=PD×LGD×EAD es proxy gerencial para horizonte explícito, no certificación NIIF9. NIC7 (151) separa flujo de efectivo de resultado devengado. NIIF18 (152/153) aplica para períodos anuales desde 1-1-2027, anticipación permitida; clasificación de actividades principales de financiación requiere análisis. Los subtotales internos de FOI no son automáticamente MPM en sentido de NIIF18 ni EBITDA. Comparaciones ROA/ROE, cost-to-income, MC1 y MC2 requieren definiciones, moneda, horizonte, perímetro y conciliación.
**Riesgo y liquidez.** FSI (154) explica que NPE prudencial incluye deterioro/default y materialidad/mora >90 o improbabilidad de pago, no solo DPD. PAR30/90 internos aquí usan >=30/90 y no sustituyen NPE. HHI (157) usa cuadrados de participaciones; se adapta a EAD por grupo sin importar umbrales de competencia. LCR (155) y NSFR (156) son estándares bancarios con HQLA, salidas netas, factores ASF/RSF, no ratios genéricos; se registran únicamente como referencia si régimen aplica. Cobertura interna 30d es KPI separado. R09 determinará obligaciones por entidad/actividad/jurisdicción.
**Operaciones.** TDABC (106) usa tasa por capacidad práctica y tiempo por actividad; ASQ (087/094) distingue defectos/oportunidades y costos de prevención, evaluación y fallas. Little (137) requiere promedios coherentes; R04-C (120/121) event logs y variantes; R04-D simulación de colas. Los resultados legítimos de rechazo y expiración no equivalen a fallas. BPMN (107) y RACI de 010 fijan límites y responsables candidatos; métrica nunca reemplaza control.
**Tecnología.** Google SRE (158/159/164) distingue indicador, objetivo, acuerdo y presupuesto de errores, con latencia, tráfico, errores y saturación. DORA (160) contempla cinco medidas de entrega de software; se definen para producción futura, no indicadores de actividad actual del repo. No adoptar benchmarking como metas.
**IA.** NIST AI RMF (161) y perfil generativo (162) promueven evaluación reproducible y gestión de riesgos; uso voluntario, no certificación. Scikit-learn (163) documenta precision, recall, F1, AUC, Brier y regresión. FOI formula métricas propias de extracción, grounding, tarea, seguridad, costo e intervención humana con rúbricas explícitas. No entrenar ni desplegar modelos en R05-A. Evaluar modelos con datos autorizados, versionado, etiquetas independientes, ventana madura, umbrales por segmento, abstención y revisión humana. No usar LLM para cálculos monetarios.

## 4. Contrato semántico y gobernanza de KPI
Un indicador se define como función de población, filtros, período/corte, regla de negocio, datos autorizados y versión. Medida = dato calculado; KPI = medida vinculada a objetivo y decisión; KRI = indicador de exposición/riesgo; control = condición verificable. KPI alto/bajo no concede autorización ni reemplaza juicio. Objetivo/umbral, dueños reales y SLA contractual son D7 hasta aprobación. Metas pedagógicas se etiquetan D6; cero incidentes confirmados es un objetivo de control, no estimación de riesgo cero.
| Campo | Regla |
|---|---|
| ID | FOI-KPI-{dominio}-{nn}; no reutilizar IDs al cambiar significado |
| Versión | cambios de fórmula/población/unidad generan revisión y vigencia; preservar histórico |
| Dimensiones | entidad, jurisdicción, moneda, producto, canal, grupo, cliente, rol autorizado, fecha, cohorte, versión |
| Grano | identificar clave del hecho (lead, solicitud, oferta, derecho, operación, pago, exposición, evento, pool, tarea, predicción, deployment) |
| Tiempo | distinguir fecha origen, devengo, valor, vencimiento, corte, timestamp ocurrido/ingestado; UTC y calendario local versionado |
| Aditividad | flujos disjuntos sumables; stocks solo por dimensiones al mismo corte; ratios recomputados; percentiles/HHI/ROI no promediar |
| N/D | denominador cero/no positivo si requiere positivo, faltante, cobertura incompleta, población inmadura o sin aplicabilidad → null y motivo; cero solo observado |
| Moneda | CLP fixtures; dinero con Decimal/NUMERIC futuro, FX y fecha de conversión; no sumar CLP/MXN sin conversión |
| Calidad | reconciliar totales, unicidad, joins, fechas, cobertura, nulls y reglas de dominio; no imputar sin evidencia |
| Seguridad | acceso mínimo, scopes por institución y rol, datos de clientes y compensación privada fuera del repo |
| Aceptación | responsable de negocio valida significado, Finance concilia importes, Data verifica lineage, Risk/Compliance aprueban controles, revisión humana |
Campos de observación candidatos: metric_id/version, value, unit, numerator, denominator, sample_size, period_start/end, as_of, cohort, timezone/calendar, filter_signature, entity/tenant_id, currency, evidence_class, source_ref/version, computation_version, quality_status, missing_reason, computed_at. No diseño físico ER/SQL (R06 reservado). No publicar datos D7 como cero ni mezclar sintéticos con producción. No emitir indicadores individuales de empleo o remuneración.
**Fuentes lógicas:** CRM, originación/contratos, decisiones, mayor, auxiliares, deuda, caja/banco, QA, event log, calendario, telemetría CI/CD, evaluación IA y gold sets. Son requerimientos de evidencia, no conexiones confirmadas. Toda extracción futura exige autorización y lineage. Control de cambios: solicitud de definición, revisión de dueño y consumidores, pruebas, aprobación, versión efectiva, publicación, reconciliación y retiro documentado. En organización pequeña una persona puede ejercer roles compatibles, no maker y checker en misma autorización.

## 5. Inventario maestro y jerarquía candidata
| Dominio | Cantidad | Principales temas |
|---|---:|---|
| Finanzas e innovación | 27 | P&L, unit economics, costos, VAN/TIR/ROI |
| Comercial | 22 | funnel, adquisición, recurrencia, pipeline, comisión |
| Operaciones y Process Mining | 34 | flujo, colas, TDABC, calidad, conformidad |
| Riesgo y cartera | 24 | EAD, PD, LGD, EL, PAR, vintage, concentración |
| Tesorería y fondeo | 21 | caja, deuda, stress, vencimientos, liquidez |
| Tecnología, datos y control | 23 | SLI, SLO, DORA, calidad y auditoría |
| IA, ML y automatización | 33 | automatización, ML, LLM, HITL, seguridad y costos |
| Total | 184 | Definiciones candidatas |
Las fichas integrales forman parte del entregable y contienen la prueba por indicador, no se omiten en un resumen. Este inventario no obliga a construir todos los KPI. Para gerencia sugerimos un subconjunto conceptual de discusión (no alcance MVP): FIN-01/07/12, COM-08/10/12/21, OPS-04/11/16/23, RSK-07/12/16, TRY-01/06/12, TEC-01/20, AIM-20/24/28. Indicadores de resultado (MC1, conversión, caja) se contrastan con drivers (completitud, espera, capacidad) y guardrails (EL, límites, conciliación, revisión humana). No diseñar dashboard ni selección definitiva en R05-A.
**Matriz de uso:** CEO/CFO → volumen, margen, caja, concentración, retorno; Comercial → conversión, aceptación, CAC, LTV, recurrencia; Operaciones → backlog, SLA, FPY, capacidad; Risk → PD/LGD/EAD, PAR, límites; Treasury → flujos, gap, fondeo; Tecnología → disponibilidad, datos, entrega; IA/QA → exactitud, seguridad, abstención, revisión, costo. Permisos por función y mínimo privilegio; no revelar datos de un factoring a otro.

## 6. Integración OLA1: conciliaciones reproducidas
PL-MASTER-001: 1.000 operaciones ×10M nominal=10.000M (no ingreso); ingreso contractual esperado 200M, fondeo78,4M, EL40M, variable12M → MC1 69,6M o 69.600/caso. Equipo4,8M + otros fijos30M → resultado gerencial34,8M y equilibrio500. TDABC: 24.000 min, usados15.600, tasa200, usado3,12M, ocioso1,68M; MC2 agregado66,48M menos ocioso1,68M y otros30M =34,8M. No deducir equipo dos veces. Cartera independiente 1.000M EAD, EL9,5125M, tasa0,95125%, HHI2250, top1 30%. No asociar el 1.000M de cartera snapshot con 10.000M originados en el mes sin reconciliación. PD media ponderada no reproduce EL salvo LGD compatible y pesos adecuados. 
LTV m50k, r=.9, k=.01, T12 =340.617,33; CAC120k, neto220.617,33. No usar LTV como ingreso devengado. Stress R02-B base caja mínima−43M y reserva20M → brecha63M; adverso−105M→125M. Flujos A1/A2 VAN6.865.138,68 /6.418.861,37; ROI A1 96,20%, A2 36,41% según base. No sustituir escenario anterior. Se ejecutó prueba de VAN de ambos y C1; las pruebas no reauditan integralmente fuentes OLA1.

## 7. Integración R04-A: excelencia operacional
FOI-OPS-QA-001: 1.000 casos, 150 defectos, 120 casos afectados, 5.000 oportunidades → DPU .15, DPMO30.000, FPY88%. C1 COPQ708k→354k: capacidad84k (no ahorro salarial), costos externos evitables270k hipotéticos menos prevención150k →120k/mes, VAN1.897.905,89. No sumar reducción COPQ y cash saving. TDABC y productividad requieren minutos activos. VSM 312→128 min corridos subproceso, 12→8 activos, no trasladar tiempo total a costo laboral. TOC: restricción de riesgo 45/día vs demanda50; incrementar documental sin resolver Risk no crea throughput. Guardrails de calidad primero. 
Ejemplo de error de agregación: 1/2 y 90/100 tienen promedio simple 70%; ratio total 91/102=89,2157%; la prueba de ponderación recalcula componentes. No sumar tasas por ejecutivos ni promediar P90.

## 8. Integración R04-B: embudo, controles y objetos
FOI-COM-FUNNEL-001: 200 leads, 120 calificados, 90 completos, 72 aprobados, 60 aceptados, 54 financiados → conversión 27%; candidato 70/200=35%, +16 bajo supuesto de cohorte 1 lead→máximo 1 operación. Aumento hipotético nominal160M, deuda125,44M, propios31,36M si simultáneas, MC1 incremental1.113.600, comisión111.360, fijo150k y neto852.240. No afirmar plan real de comisiones. En datos reales funnel usa conteo distinto por lead y stages con cohortes y maduración; aprobación se calcula sobre decididas, cobertura sobre exigibles; las 90 completas del fixture son todas decididas. Ofertas por versión pueden multiplicarse, por eso COM-06 no intercambiable con COM-07/08. 
BPMN 001/002: integridad, decisión, autorización y confirmación con claves y timestamps. BPMN 003 confirming: participación voluntaria por comprador/programa/proveedor, no asegurar riesgo cero. BPMN 004 cobranza: conciliación de movimiento, aplicación y saldo; no cerrar por estado textual. Identidad OCEL ejemplo pago10M asignado a facturas6M+4M; sumar pago repetido por invoice produce 20M incorrectos. Doble financiación, disputa, cuenta cambiada, pago incierto y evidencia ausente requieren revisión independiente, no optimización comercial.

## 9. Integración R04-C: observabilidad y Process Mining
FOI-PM-LAB-001: 1.135 filas crudas=1.130 válidas+3 retransmisiones+2 cuarentena. 100 solicitudes, 7 variantes, 1.030 transiciones, 90 trazas exactas y 10 alertas en 85 financiadas registradas → 11,7647% de alertas sobre financiadas, distinto del 10% sobre solicitudes. SLA 70/85=82,3529% a 180 min corridos, cohorte cerrada financiada (no SLA integral exigible de institución). Los 15 reworks acumulan 1.800 minutos transcurridos; 90 min activos son hipótesis. No llamar 90% fitness PM4Py. El corpus real y licencia de BPI quedan pendientes; ningún KPI se calculó con microdatos externos. 
Lineage candidato: identificadores únicos de evento y caso, versión, registro ocurrido/ingestado, actor y evidencia, actividad y objeto. Las métricas de TEC-14–21 ayudan a auditar cobertura de datos; si el timestamp de autorización falta, alertar y revisar, no concluir que se ejecutó pago ilícito.

## 10. Integración R04-D: capacidad y servicio
FOI-QUEUE-LAB-001: 1.400 llegadas esperadas, tres analistas 24.000 min, mix E[S]=15,6, carga21.840 → 91% ofrecida; con A1-like E[S]=13,68, carga19.152 →79,8%; 672×4=2.688 min/44,8h. S1 SLA 71,69%, S2 92,26%, S3 98,30%, picos S4 63,02%, S5 70,00%, S7 86,44%, S8 96,34%; son medias por réplica, no proporción agrupada ni comparables directamente con SLA 180 min corridos 011. Mes vacío y drenaje: cierres a H son trabajo completado, no nuevas ventas permanentes. 
FOI-QUEUE-ROI-001: sensibilidad A1-like N672, I1,5M, costo fijo200k, s1500, costo y pérdida incremental200/caso, 24m ramp .5/.75/1. VAN11.876.464,74 con ahorro supuesto vs −8.361.582,82 sin ahorro; no doble contar capacidad liberada, C1/C2 ni A1 original. Riesgo y capital condicionan crecimiento. 
Definir SLA exigible = casos cerrados válidos dentro de deadline / todos los casos con deadline exigible (incluidos abiertos vencidos); últimos casos sin deadline cumplido no maduros se cuentan aparte. Por ejemplo 90 a tiempo, 5 tardíos, 5 abiertos vencidos →90%; no 90/95=94,74%. No usar el 95% pedagógico como meta empresarial. 

## 11. Diseño de pruebas y resultados
Cada fixture es deliberadamente pequeño con valores esperados explícitos, no predicciones ni datos reales. Se ejecutó evaluador JavaScript independiente con operadores cerrados (sin eval) sobre 184 fichas, 24 bordes y 20 comprobaciones heredadas. Tolerancia por ficha max(1e-8, |esperado|×1e-9) para aritmética binaria; futuros importes deberán usar decimal/NUMERIC y reglas de redondeo aprobadas. Se comprueba unicidad IDs y campos requeridos; se preservan resultados en [QA-RESULTS.json](kpi-catalog/QA-RESULTS.json). 
| Prueba | Ejecutadas | Resultado |
|---|---:|---|
| Ejemplo por KPI | 184 | 184/184 |
| Casos de borde | 24 | 24/24 |
| Conciliaciones selectivas | 20 | 20/20 |
| Total | 228 | todas las aserciones aritméticas satisfactorias |
Ejemplos de bordes: N/D denominador cero/negativo, inputs faltantes, cuantiles sin datos, exposición cero, HHI único 10.000, Brier inválido, AUC empates y clase ausente, WAPE todos reales cero, PSI bin cero, TIR no convencional, payback sin recuperación, sobrecarga válida >100%. Se comprobó que duplicar agrupación OCEL no debe duplicar pago (identidad de importes); no se ejecutó un pipeline de deduplicación ni una evaluación ML real. 
Código candidato [verify.mjs](kpi-catalog/verify.mjs) permite reproducir pruebas con Node >=18, mismas funciones ejecutadas en JS aislado; no se ejecutó CLI Node por separado. El evaluador opera sobre agregados de fixture: no valida filtros, SQL, joins, cohortes, permisos, unidad real, etiquetas, precisión decimal, calidad integral, XSD, seguridad ni validez empírica. Algunas entradas ya son numeradores/denominadores derivados; por ejemplo F1, PAR, tasa de aprobación; validar su construcción en R06 y pruebas de negocio antes de producción. SLO 100% puede dar presupuesto 0 y consumo N/D; no dividir por cero. Debe mantenerse estado de prueba por versión.
Pruebas futuras (no ejecutadas): unicidad en hechos, relación 1:N y reconciliación por movement_id; snapshots sin doble conteo temporal; eventos repetidos y fuera de orden; fecha valor, reversos, moneda/FX, timezone y feriados; universo censurado; permisos tenant/rol; pruebas de extrema demanda; fixtures aprobados de política NIIF/regulatoria; comparación contra mayor y revisión independiente. No anticipar implementación SQL/ETL, dashboards ni análisis inferencial R05-B.

## 12. Ejercicios profesionales (con solución)
1. ¿Nominal 10.000M es ingreso? No: ingreso esperado 200M bajo q2%, no devengo automáticamente. MC1 unitario 69.600 y resultado 34,8M.
2. TDABC costo capacidad 4,8M=3,12M usado+1,68M ocioso; evitar doble resta de equipo. A1 32h liberadas no son caja.
3. Conversión de 54/200=27%; 70/200=35%; delta8 pp, relativo29,63%. No convertir oferta múltiple en cliente.
4. EL 9,5125M/EAD1.000M=.95125%; HHI2250. PAR90 no NPE y EL no provisión.
5. Stress con reserva20M y caja mínima−105M: necesidad125M, no dinero efectivamente girado.
6. F1 con TP30, FP10, FN20: precision75%, recall60%, F1=66,6667%. No accuracy como única señal ni omitir falsos negativos.
7. AUC positivos [.8,.4], negativos [.6,.2] →3/4=.75; no calibración. Brier (.9−1)^2+(.2−0)^2 sobre 2=.025.
8. SLO99,9%, 100.000 eventos →100 permitidos, 80 malos consumen80%; no intercambiar con SLA financiero.
9. Explique por qué 98% JSON válido no implica cálculos correctos ni permiso; exigir motor financiero, evaluación exactitud y controles.
10. Preparar ficha de KPI nuevo sin duplicar ID, definir grano/denominador/nulo, caso límite y decisión. Evaluación profesional privada R11, no se asigna nivel aquí.

## 13. Research Quality Gate
| Criterio | Resultado |
|---|---|
| HEAD, documentos canónicos, dependencias | comprobados |
| Siete dominios y ficha por métrica | 184 definiciones con campos y fixture |
| Fórmulas, pruebas de borde y reconciliación | 228 aserciones ejecutadas |
| D1–D7, roles, fuentes, frecuencia, agregación, N/D | incorporados |
| Fundamentos y referencias | DATA-149–164 nuevas; fuentes anteriores preservadas |
| Validación real de fuente, permisos, roles/targets, NIIF y regulación | pendiente |
| Pruebas integrales de datos y software | pendientes/no autorizadas |
| Publicación | verificar HEAD y lectura |
| Aceptación | solo responsable; pendiente |
Resultado documental y aritmético entregado para revisión. No certifica compliance, desempeño, producción o selección de MVP. No R05-B ni olas posteriores.

## 14. Bibliografía APA 7 y referencias heredadas
Consulta 2026-11-30. DATA-087/094 (ASQ Six Sigma y COQ), DATA-106 (Kaplan y Anderson TDABC), DATA-107 (OMG BPMN), DATA-109 (GSCFF), DATA-120/121 (Process Mining), DATA-137–148 (colas/simulación), OLA1 005–008, R04 009–012; ver referencias originales de cada investigación. Nuevas:
- **DATA-149 [D4 estándar contable].** IFRS Foundation. (s. f.-a). *IFRS 9 Financial Instruments*. https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/ — Clasificación y medición; ficha, no dictamen.
- **DATA-150 [D4 estándar contable].** IFRS Foundation. (2014). *IFRS 9 Financial Instruments: Project summary*. https://www.ifrs.org/content/dam/ifrs/project/fi-impairment/ifrs-standard/published-documents/project-summary-july-2014.pdf — Resumen indexado, p.19, cash shortfalls descontados/ponderados; no lectura integral.
- **DATA-151 [D4 estándar contable].** IFRS Foundation. (s. f.-b). *IAS 7 Statement of Cash Flows*. https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/ — Ficha oficial; separar efectivo y devengo.
- **DATA-152 [D4 estándar contable].** IFRS Foundation. (s. f.-c). *IFRS 18 Presentation and Disclosure in Financial Statements*. https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/ — Vigencia anual desde 2027-01-01, aplicación anticipada.
- **DATA-153 [D4 estándar contable].** IFRS Foundation. (s. f.-d). *IFRS 18: Key terms*. https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/key-terms/ — MPM y actividades principales de financiación.
- **DATA-154 [D4 prudencial].** Financial Stability Institute. (2017). *Prudential treatment of problem assets: Executive summary*. Bank for International Settlements. https://www.bis.org/publications/fsi-summary-prudential-treatment-problem-assets-executive-summary — NPE incluye criterios más allá de mora; referencia bancaria.
- **DATA-155 [D4 prudencial].** Basel Committee on Banking Supervision. (s. f.). *Liquidity Coverage Ratio*. Bank for International Settlements. https://www.bis.org/committees/bcbs/basel-framework/standard/lcr?allChapters=true — LCR20/30/40; no sustituir con ratio interno.
- **DATA-156 [D4 prudencial].** Basel Committee on Banking Supervision. (2024). *Available and required stable funding (NSF30)*. Bank for International Settlements. https://www.bis.org/committees/bcbs/basel-framework/standard/nsf/30/inforce/2019-12-15/published/2024-07-05 — ASF/RSF; factores normativos sujetos a aplicabilidad.
- **DATA-157 [D4 metodología].** U.S. Department of Justice, Antitrust Division. (2024, 17 de enero). *Herfindahl-Hirschman Index*. https://www.justice.gov/atr/herfindahl-hirschman-index — Fórmula HHI; no trasladar umbrales antitrust a cartera.
- **DATA-158 [D4 ingeniería].** Beyer, B., Murphy, N. R., Rensin, D. K., Kawahara, K., & Thorne, S. (Eds.). (2018). *The site reliability workbook: Implementing SLOs*. O'Reilly Media. https://sre.google/workbook/implementing-slos/ — SLI, SLO y ventana.
- **DATA-159 [D4 ingeniería].** Google. (s. f.). *Monitoring distributed systems*. En *Site reliability engineering*. https://sre.google/sre-book/monitoring-distributed-systems/ — Latencia, tráfico, errores, saturación.
- **DATA-160 [D4 ingeniería].** DORA. (s. f.). *DORA's software delivery performance metrics*. https://dora.dev/guides/dora-metrics/ — Cinco métricas actuales; metodología, no benchmarking de FOI.
- **DATA-161 [D4 gobierno IA].** Tabassi, E. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.AI.100-1 — Ficha oficial: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10; marco voluntario, no certificación.
- **DATA-162 [D4 gobierno IA].** Autio, C., Schwartz, R., Dunietz, J., Jain, S., Stanley, M., Tabassi, E., Hall, P., & Roberts, K. (2024). *Artificial intelligence risk management framework: Generative artificial intelligence profile* (NIST AI 600-1). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.AI.600-1 — Ficha oficial: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence; riesgos de confabulación, privacidad y evaluación.
- **DATA-163 [D4 técnica].** Scikit-learn developers. (s. f.). *Metrics and scoring: Quantifying the quality of predictions*. https://scikit-learn.org/stable/modules/model_evaluation.html — Definiciones clasificación, AUC, Brier, regresión; no entrenamiento.
- **DATA-164 [D4 técnica].** Google. (s. f.). *Error budget policy for service reliability*. En *The site reliability workbook*. https://sre.google/workbook/error-budget-policy/ — Presupuesto de error; ejemplo de política no obligatorio.

## 15. State Packet
- XEP-RESEARCH-013 · OLA02 · R05-A · V1.0 · fecha2026-11-30 · main baseline eef3503b8a209b4ab5f406dd484b7f66a397b49c. Commit publicación se obtiene en historial (no autorreferencia).
- Estado: entregado para revisión, no aceptado; aceptación previa pendiente. OLA2 5/10 y total agrupado 13/28=46,4286% documental. E05 diccionario entregado; E04 4/4 unidades entregadas, no aceptación. No desarrollo.
- Modelo FOI-KPI-MASTER-001: 184 métricas en 7 dominios; 184 ejemplos, 24 bordes, 20 conciliaciones. Fuentes DATA-149–164 D4; D5/D6, D7 fuentes internas. Conserva baseline; no sustituye modelos previos.
- Hallazgos: grano, moneda, horizonte, población, versión y evidencia son parte del indicador; stock/flujo, ratio/promedio, capacidad/caja, EL/ECL, PAR/NPE, SLA/SLI/SLO separados. IA no ejecuta decisiones ni cálculos monetarios.
- Decisiones: diccionario Markdown/JSON/CSV desde único registro, operadores aritméticos cerrados, no dashboards ni software; referencias bancarias condicionales, objetivos D7. Inteligencia comercial candidata.
- Limitaciones: sin datos reales, metas/roles/fuentes lógicas no aprobados, pruebas aritméticas no ETL ni software; Node CLI no ejecutado separadamente, fuentes por páginas/resúmenes, BPI/PM4Py y originales OLA1 pendientes.
- Entregables: informe, catálogo triple, QA resultados, script, README catálogo, INDEX, STATE, AUDIT, SOURCES, BASELINE, RESUME, README.
- Dependencias: R05-B necesita definiciones y cohortes; R05-C jerarquía/indicadores; R06 grano/lineage. Stack Cloudflare + Supabase PostgreSQL + GitHub preservado; selección MVP tras R13. Próxima XEP-RESEARCH-014 R05-B solo con autorización expresa, no iniciar.
