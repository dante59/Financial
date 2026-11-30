# XEP-RESEARCH-015 — R05-C | Business Intelligence, Financial Control Towers y reporting gerencial
**Versión:** 1.0 · **Fecha:** 2026-11-30 · **OLA:** 02 · **Estado:** entregado para revisión, aceptación pendiente.
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1. **Baseline:** main @ 041a7726b722a78345e043eb1d24770057d70f29. 
**Configuración recomendada:** GPT-6.2 razonamiento muy alto; reservar Pro para gates críticos y R13, cuota exacta desconocida. Exclusivamente investigación R05-C. No R06-A, diseño físico, Figma, app, implementación, DB, infraestructura, servicios contratados, piloto ni contacto.

## 1. Resumen ejecutivo
FOI necesita pasar de métricas aisladas a un sistema de gestión basado en definiciones, evidencia, calidad, responsabilidad y seguimiento. Esta unidad desarrolla BI, reporting, visualización, Financial Control Tower como concepto FOI, jerarquía de indicadores, alertas y Single Source of Truth (SSOT). Integra las 184 fichas FOI-KPI-MASTER-001 mediante FOI-BI-CROSSWALK-001, ocho vistas primarias candidatas, 22 candidatos L1, 83 L2 y 79 L3; 50 guardrails transversales (no categoría excluyente). No se aprueba MVP, arquitectura de navegación ni todas las vistas. FOI-BI-LAB-001 ejecuta un reporte de margen esperado con 1.000 operaciones D6, puente presupuesto–escenario, drill-through conceptual y pruebas de contexto, conciliación movimiento por movimiento con diferencias compensadas, estados de calidad, alertas persistentes y controles de seguridad conceptuales. 94/94 aserciones selectivas satisfactorias. El saldo total conciliado por sí solo no garantiza exactitud: diferencia neta 0, discrepancia absoluta por movimiento 2.020.000 CLP y 4 excepciones. No hay datos reales, implantación ni validación de usuarios.

## 2. Continuidad, método y evidencia
Se consultó HEAD y árbol, documentos canónicos README, AGENTS, STATE, contrato V2.1, RESUME, AUDIT, contrato V1 reconstruido, CONTINUITY, índices, BASELINE, SOURCES, PRODUCT-VISION; catálogo de 184 KPI, QA228, informes 013/014, cuatro BPMN (índice), resultados PM/colas y estadística V1.1. Sin PR abierto reportado. Se conservan reservas: OLA1 8 fichas parciales y cero originales íntegros verificados; DATA-001–049 incompletos; BPI microdatos/licencias y PM4Py no ejecutado; BPMN/OCEL sin validación formal. No repetir OLA1. D1 no nuevo hecho Xepelin; D2 no nuevos datos gubernamentales; D3 sin microdatos operativos reales; D4 literatura, normas/referencias académicas e institucionales; D5 cálculo; D6 fixtures; D7 datos, frecuencia, controles, roles, metas y efectos reales desconocidos. Sin publicar datos de clientes, información de compensación o empresas. Literatura consultada por HTML, fichas y resúmenes, no revisión sistemática ni lectura completa de todos los textos. BCBS, GAO y WCAG se usan como referentes, no afirmaciones de aplicabilidad o cumplimiento. Se mantiene stack GitHub + Cloudflare + Supabase PostgreSQL; ninguna elección de herramienta BI como dependencia de producto.

## 3. Business Intelligence: de datos a decisiones
BI&A estudia cómo la información y el análisis apoyan decisiones de negocio (185). Un reporte describe y documenta un período/corte; dashboard monitorea una selección de medidas; scorecard compara objetivos y resultados; análisis diagnóstico explora hipótesis; control tower añade detección, priorización, responsables, decisión y cierre. No confundir visualización con proceso, ni un dashboard de software específico con concepto universal. Descriptiva qué ocurrió; diagnóstica qué está asociado; predictiva qué podría pasar; prescriptiva qué alternativa considerar con restricciones, sin decisiones autónomas. Los cuatro tipos no constituyen pruebas causales ni autorización.
Cadena conceptual: origen autorizado → control de calidad/conciliación → definiciones versionadas → cálculo determinístico → observación con contexto → visual/reporte → excepción y asignación → revisión humana → evidencia de resolución/beneficio. No es arquitectura física ni ETL diseñado. Roles de negocio fijan pregunta y política; Finance valida cifras, Risk/Compliance validan restricciones, Data garantiza trazabilidad, Tecnología entrega disponibilidad, Control revisa de forma independiente. No confluir maker/checker por conveniencia. La capa de BI debe señalar información que no puede confirmar. 
IBM (198) describe control tower para supply chain como visibilidad y resolución de problemas; FOI adapta la idea al financiamiento B2B, no afirma estándar regulatorio denominado Financial Control Tower. La meta es observar comercial, operaciones, riesgo, tesorería y rentabilidad sin que un KPI de crecimiento anule controles. Confirming: comprador/proveedor/programa, facturas y aceptación separados, liquidez y vencimientos; factoring: cedente, deudor, derecho, financiamiento, cesión y cobro; no asumir transferencia de riesgo idéntica.

## 4. SSOT y gobierno de información
BCBS SRP36 (186) plantea exactitud, completitud, oportunidad, adaptabilidad, gobernanza, distribución y reconciliación de riesgo con fuentes contables cuando corresponde; BCBS newsletter 2026-01-06 (187) identifica dificultades de lineage y reporting ad hoc en estrés; es informativo y no nueva expectativa supervisora. BCBS 239 inicialmente enfocado en bancos sistémicos; usar como benchmark de ingeniería, R09 determinará obligaciones. GAO Green Book (199) es para sector público estadounidense, útil como referencia general de controles preventivos/detectivos, no norma aplicable a factoring. 
SSOT = una autoridad definida por cada hecho y métrica, no una sola base física ni verdad absoluta. Banco es fuente de movimiento confirmado, auxiliar de aplicaciones/saldos de derechos, mayor de devengo contable, contrato de condiciones, event log de eventos registrados, riesgo de decisión/política autorizada, CRM de prospecto, telemetría de sistema, registro de pruebas de IA. Contradicciones se investigan, no se sobrescribe una fuente para hacerla coincidir. Definición autorizada, versión efectiva, numerador, denominador, grano, moneda, reloj, período, snapshot, filtros y regla de calidad compartidos. Microsoft (195/196) ejemplifica semántica reutilizable, pero no se adopta Power BI como stack definitivo. W3C PROV (194) ofrece lenguaje conceptual entidad–actividad–agente; registrar fuente/versión, actividad de cálculo, responsable, resultado, revisión y corrección; no se implementa PROV ni esquema R06.
Contrato candidato de observación: metric_id, metric_version, dataset/scenario_id, entity_scope, currency/unit, event_time/as_of, period_start/end, calendar_id, cohort, filters, numerator/denominator, sample_size, value, status, missing_reason, evidence_class, source_ref, source_version, computation_version, reconciled_at, computed_at, owner, report_version. No tablas ni ER. Se conserva historia de cierres: preliminar, revisión, publicado, corregido con versión, motivo y aprobación; no reemplazar silenciosamente el snapshot. Refresh no equivale a corte ni a cierre certificado. Actualización diaria no implica dato de hoy. Controles de completitud, unicidad, consistencia temporal, integridad referencial, clasificación, signo/moneda, reconciliación y autorización; tolerancias documentadas por fuente/materialidad, no tolerancia universal. Reglas críticas pueden exigir exactitud por centavo/peso; no compensar diferencias.
Estados de presentación: VALID_D6 (cobertura, aplicabilidad, reconciliación y frescura en demo), PROVISIONAL (cierre pendiente), STALE (dato vencido; último valor marcado), BLOCKED (diferencia material de fuente), N/D (sin información suficiente), N/A (no aplica). Prioridad propuesta para fixture: falta cobertura→N/D; no aplica→N/A; falla conciliación→BLOCKED; stale→STALE; pendiente→PROVISIONAL; valor null→N/D. En negocio un estado principal no debe ocultar otros defectos/causas. Cero válido solo si universo observado. Datos sintéticos siempre etiquetados. No mostrar BLOCKED como resultado apto para decisión ni convertir N/D en 0; publicar partes independientes si impacto evaluado y segregado.
Aditividad: flujos sumables sobre hechos disjuntos; stock solo mismo corte y dimensión; ratios recomputar componentes; percentiles/HHI/ROI no promediar; diferentes monedas, escenarios, períodos y poblaciones no consolidar sin regla y reconciliación. Caso ratio 1/2 y 90/100: media simple 70%, correcto 91/102=89,2157%. OCEL y datos de facturas requieren movimiento único. No sumar un indicador ejecutivo que combina escenarios D6 independientes.

## 5. Jerarquía, catálogo de 184 KPI y ownership
FOI-BI-CROSSWALK-001 asigna cada ID a una vista primaria y nivel candidato, conservando fuente semántica 013. [Markdown](bi-lab/KPI-CROSSWALK.md), [CSV](bi-lab/KPI-CROSSWALK.csv), [JSON](bi-lab/KPI-CROSSWALK.json) desde el mismo registro. Ningún KPI nuevo aprobado. No se redefine su fórmula. L1 resultados/guardrails candidatos de dirección, L2 gestión de área, L3 diagnóstico; el guardrail es atributo transversal y no depende del nivel. La dirección debe elegir pocos por decisión, no desplegar 22 simultáneos. Frecuencia y dueño son los propuestos en 013, no estructura institucional observada.
| Vista conceptual | KPI asignados | Pregunta |
|---|---:|---|
| Finanzas gerenciales | 20 | ¿Es rentable el negocio por perímetro? |
| Innovación y retorno | 7 | ¿La iniciativa genera valor monetizable? |
| Inteligencia comercial | 22 | ¿Qué limita conversión y recurrencia? |
| Operaciones y calidad | 34 | ¿Dónde se congestiona o falla el proceso? |
| Riesgo y cartera | 24 | ¿Qué exposición y pérdida se asumen? |
| Tesorería y fondeo | 21 | ¿Puede financiarse la operación? |
| Tecnología y gobierno | 23 | ¿La información y el servicio son confiables? |
| IA y automatización | 33 | ¿La automatización es útil, segura y rentable? |
| Total | 184 | Catálogo, no alcance |
Niveles L1=22, L2=83, L3=79; 50 guardrails. Vista ejecutiva transversal, no noveno dueño primario ni nuevo conjunto de métricas. L1 candidatos: FOI-KPI-FIN-01, FOI-KPI-FIN-07, FOI-KPI-FIN-12, FOI-KPI-FIN-22, FOI-KPI-COM-08, FOI-KPI-COM-10, FOI-KPI-COM-12, FOI-KPI-OPS-04, FOI-KPI-OPS-11, FOI-KPI-OPS-16, FOI-KPI-OPS-23, FOI-KPI-RSK-07, FOI-KPI-RSK-12, FOI-KPI-RSK-16, FOI-KPI-TRY-01, FOI-KPI-TRY-06, FOI-KPI-TRY-12, FOI-KPI-TEC-01, FOI-KPI-TEC-20, FOI-KPI-AIM-20, FOI-KPI-AIM-24, FOI-KPI-AIM-28. El catálogo no equivale a KPIs que ya tengan datos; LCR/NSFR y NPE se muestran N/A si régimen no aplicable, D7 hasta comprobar. 
Árbol de decisiones (dependencia, no causalidad): resultado esperado=MC1−fijos; MC1=ingreso−fondeo−EL−variable; ingreso depende de operaciones y precio; conversión depende de elegibilidad, maduración y etapas; capacidad, restricciones y calidad condicionan throughput; riesgo y fondeo condicionan crecimiento. Caja depende de fechas valor, vencimientos y disponibilidad, no resultado devengado. Innovación VAN/ROI dependen de beneficios monetizables, costos incrementales, riesgo y horizonte; no sumar capacidad liberada con ahorro. Comité no debe fijar metas de aprobación comercial que incentiven elusión de controles. SLA/FPY, precedencia, reconciliación y revisión humana son guardrails; aprobación real siempre humana autorizada.
Vista conceptual por audiencia (no permisos implementados):
| Audiencia | Pregunta | Evidencia/acción |
|---|---|---|
| Gerencia | Resultado, caja, riesgo, variaciones | revisión ejecutiva; decidir recursos conforme política |
| Finance/Control | conciliación y margen por cohorte | reporte componentes y diferencias, validar cierre |
| Comercial | pipeline, completitud, aceptación, recurrencia | seguimiento autorizado de casos, no acceso a todo riesgo |
| Operaciones | backlog, SLA, variantes y retrabajo | priorizar colas según política |
| Risk | EAD, EL, PAR, concentración | revisión independiente de límites y alertas |
| Treasury | gaps, deuda, disponibilidad | proyectar/elevar alternativas, no ejecutar transferencia |
| Tecnología/Data | errores, frescura, integridad | investigar incidentes, bloquear publicaciones afectadas |
| IA/QA | exactitud, costo, HITL | evaluar y suspender herramienta según gobierno |
| Auditor | trazabilidad y excepciones | lectura autorizada, sin modificar originales |
No construir ranking de ejecutivos con muestras pequeñas ni inferir desempeño/compensación sin permisos y ajuste de mix (014).

## 6. Ingeniería de dashboards y visualización
Fundamentos de percepción gráfica (191/192) apoyan la evaluación de codificaciones; posición sobre escala común y longitud suelen facilitar comparaciones precisas. No convertir preferencias perceptuales en regla infalible. Microsoft/Tableau (188/189) destacan audiencia, jerarquía, contexto y exploración. IBCS 1.2 (190) propone mensaje, notación consistente, densidad útil, integridad visual, codificación apropiada, simplificación y estructura; aplicamos principios propios inspirados en la síntesis pública, no reproducción del libro ni certificación IBCS. 
| Pregunta | Visual preferente | Control de integridad |
|---|---|---|
| ¿Cuánto, frente a qué? | tarjeta contextual, bullet/barra + meta | unidad, período, cobertura, variación, fuente |
| ¿Cómo evoluciona? | línea temporal | períodos contiguos, no conectar N/D; explicar cambio de definición |
| ¿Qué grupo aporta más? | barras ordenadas | eje cero para longitud; denominador si tasa |
| ¿Por qué cambió margen? | waterfall con base, contribuciones y final | suma exacta, signos, orden de descomposición |
| ¿Cómo se distribuyen montos/tiempos? | histograma, ECDF, boxplot | n, bins, Q1/Q3 tipo7, outliers legítimos |
| ¿Dónde está el cuello? | tabla/DFG de variantes, barras, WIP por etapa | duración activa vs espera; no sumar tiempos paralelos |
| ¿Cuánto vence? | barras por bucket + curva acumulada | stock/flujo separado, cortes y moneda |
| ¿Cómo madura cartera? | matriz MOB/vintage | n elegible por celda, N/D inmaduro |
| ¿Existe asociación? | scatter con línea/IC apropiado | no causalidad, n y segmento |
| ¿Se excede límite? | carta p/EWMA/CUSUM | límites estadísticos no SLA |
| ¿Cuál es la evidencia? | tabla transaccional con ID/estado | no exponer PII, exportación y permisos |
| ¿Hay incertidumbre? | intervalo/banda y valor puntual | distinguir IC, predicción y escenario |
Evitar 3D, dobles ejes engañosos, gauge sin meta, truncamiento de barras, unidades ambiguas, colores semánticamente cambiantes y exceso de precisión. Escalas log solo si justificadas, claras y válidas. Waterfall exige componentes mutuamente exclusivos, puente exacto; no confundir asociación con driver causal. Un número sin comparador/periodo no es historia. Diseño conceptual responsive: orden de lectura, resumen primero, filtros visibles, detalle a demanda, tabla alternativa accesible, teclado y foco, no depender de hover, no comunicar estado solo por color. WCAG 2.2 (193) 1.4.1 color no único medio, 1.4.3 AA 4,5:1 texto normal/3:1 texto grande, 1.4.11 contraste no textual 3:1 cuando corresponda. No se ejecutaron pruebas de accesibilidad ni UX; no design system ni Figma. 
Notación propuesta: REAL (solo si fuente real autorizada), PLAN (presupuesto aprobado, o D6 simulado), FORECAST (snapshot congelado), SCENARIO (supuesto), D6 (simulado). Favorabilidad: mayor ingreso/margen suele favorable; mayor gasto/EL no necesariamente favorable; mostrar signo y significado según política. Diferencia absoluta A−P, relativa (A−P)/|P| cuando P≠0 y comparación significativa; tasas diferencia en pp, no confundir porcentaje relativo. Si P=0 N/D relativo. Evitar sumar M CLP con CLP o USD. Mostrar exactitud en detalle y redondeo en presentación, reconciliar antes de redondear.
 
## 7. Financial Control Tower y reporting
FOI define torre como función de coordinación, no producto aprobado. Tres horizontes: estratégico mensual (rentabilidad, capital, escenarios); táctico semanal (tendencias, cartera, capacidad, iniciativas); operacional intradía/diario (pendientes, alertas, vencimientos, conciliación). Frecuencias son hipótesis a validar con negocio y fuente. Informe ejecutivo: portada período/perímetro, estado calidad, KPIs con objetivo/variación, puente financiero, caja y riesgo, excepciones materiales, acciones/responsables, notas y anexos. Reporte diario: pendientes exigibles, casos vencidos, pagos/cobros confirmados, diferencias, alertas y decisiones pendientes. Reporte de riesgo: EAD por corte, EL proxy/ECL contable diferenciadas, aging, vintage, concentración, límites y revisión. Reporte tesorería: caja disponible, flujos por fecha valor, saldo, reserva, deuda, vencimientos, headroom condicionado y stress. IA/tecnología: costo, servicio, cobertura, errores y revisión humana; no KPI de producción sin producción. NIIF9/NIC7/NIIF18 (DATA149–153) se mantienen referencias; los subtotales gerenciales de FOI no son estados financieros auditados ni MPM automáticamente. 
Cadencia sugerida: operaciones revisa cola y excepciones diariamente; comercial seguimiento semanal por cohorte; treasury anticipa vencimientos; Finance cierre mensual con revisión, Risk/Control revisa límites y casos críticos, Dirección revisa decisiones y beneficios. No prometer actualización en tiempo real; latencia según fuente y costo. Excepciones de seguridad no esperan comité periódico. Cada acción tiene ID, evidencia, prioridad, dueño, plazo, estado, control de cierre, resultado y métricas afectadas. 
Storytelling estructura: mensaje → evidencia cuantitativa → interpretación y alternativas → limitaciones/causas por verificar → decisión solicitada → dueño y siguiente revisión. Ejemplo R04-D S1→S2 mejora SLA de 71,69 a 92,26%, no alcanza 95% pedagógico y no demuestra ahorro; investigar peaks, funding y calidad. Ejemplo R05-B conversión 27→35% es escenario no ensayo, p=.0837 solo ilustrativo, sensibilidad económica puede ser negativa; solicitar piloto autorizado, no afirmar incremento. Ejemplo R02-B reserva 20M y caja mínima −105M → 125M contingente, no efectivo ni giro aprobado. Mensaje de dirección debe poder leerse sin gráfico y rastrearse a evidencia. Evitar atribuir causas por narrativa atractiva.

## 8. Laboratorio L1 — reporting P&L y puente de variaciones
FOI-BI-LAB-001 crea 1.000 operaciones de origen artificial en una cohorte mensual (2026-11 solo etiqueta D6), no estado contable observado. Reutiliza PL-MASTER-001: nominal10M, descuento2%, desembolso9,8M, fondeo80%=7,84M, costo 30/360 al12%=78.400, EL10M×1%×40%=40.000, CV12.000, MC1=69.600. 800 estándar×12 min y 200 complejas×30 min; TDABC200/min. Dos canales arbitrarios, Digital600 estándar+100 complejas, Directo200 estándar+100 complejas. No atribuir causalidad a canales. 
| Partida gerencial | Escenario D6 CLP M |
|---|---:|
| Nominal financiado (no ingreso) | 10.000,000 |
| Ingreso contractual esperado (no devengo observado) | 200,000 |
| Fondeo | -78,400 |
| EL gerencial | -40,000 |
| Variables externos | -12,000 |
| MC1 | 69,600 |
| Equipo suministrado | -4,800 |
| Otros fijos | -30,000 |
| Resultado esperado | 34,800 |
MC2=66,48M, menos ociosidad1,68M y otros30M =34,8M, idéntico al método MC1 menos equipo4,8M y otros30M. No restar dos veces TDABC. Horas liberadas no son caja.
Presupuesto comparativo D6 NUEVO (no aprobado): 900 casos, nominal10M, descuento2,1%, desembolso9,79M, deuda7,832M, fondeo78.320, PD0,9%, LGD40%, EAD10M→EL36.000, CV11.000, fijos34M. MC1=84.680, resultado 42,212M. Orden secuencial del puente: efecto volumen al margen presupuesto; luego cada componente por operación a cantidad escenario; último fijos. Es una atribución aritmética según orden explícito, no causalidad, ni P&L NIIF; interacción volumen/precio asignada por orden. 
| Driver | Δ CLP M | Resultado acumulado CLP M |
|---|---:|---:|
| Presupuesto | — | 42,212 |
| Volumen | 8,468 | 50,680 |
| Precio contractual | -10,000 | 40,680 |
| Costo fondeo | -0,080 | 40,600 |
| Pérdida esperada | -4,000 | 36,600 |
| Costo variable | -1,000 | 35,600 |
| Costos fijos | -0,800 | 34,800 |
| Escenario | -7,412 | 34,800 |
Crecimiento de volumen compensa parcialmente el menor precio, mayor fondeo, EL y costos. Variación resultado -17,56% vs presupuesto. En entidad real separar precio, mix, volumen, riesgo y devengo por producto y política; no usar el modelo de cohorte como cash flow. 
| Canal | Casos | MC1 M | TDABC M | MC2 M | Cost to Serve atribuible CLP/op |
|---|---:|---:|---:|---:|---:|
| Digital | 700 | 48,720 | 2,040 | 46,680 | 14.914,29 |
| Directo | 300 | 20,880 | 1,080 | 19,800 | 15.600,00 |
| Total | 1000 | 69,600 | 3,120 | 66,480 | 15.120,00 |
MC2 no distribuye ociosidad ni otros fijos; no usar como resultado completo por canal. El costo por caso complejo 6.000 vs estándar2.400, diferencia de mix; no concluir un canal es peor sin ajuste.
 
## 9. Laboratorio L2 — drill-down, drill-through, contexto y acceso
Drill-down = nivel de jerarquía dentro de visual; drill-through = navegación a detalle filtrado; drill-up = volver; slice/dice = filtrar; cross-filter = interacción; no equiparar filtrado visual con autorización. Microsoft (197/201/202) describe comportamiento de referencia. Diseño conceptual: preservar entity_scope, moneda, escenario, período, métrica/versión, filtros, población y autorización. Mostrar filtros activos y acción de volver/restablecer. Detalle puede estar restringido: marcar total de perímetro accesible, no exponer agregados ajenos mediante exportación, tooltip, cache, error, conteo o drill. Revalidar permisos en backend futuro; nunca pasar claves administrativas a cliente. En R05-C no se implementa RLS/RBAC real.
En fixture de 1.000 operaciones, usuario DEMO-A con alcance todos →1000; Digital→700; Directo→300; usuario limitado a Digital→700 y acceso Directo→0; otro tenant→0; contexto de moneda, período o escenario incorrecto→0. Pruebas son funciones aisladas, no seguridad real, no autorización aprobada. Al mostrar 0 filas por acceso, no inferir inexistencia de operaciones fuera del scope. Se preserva suma MC1/MC2 de canales y se recomputa ratio. 
Caso incompatibilidad: 011 70/85 SLA180 corridos solo financiadas; 012 S1 media100 réplicas SLA60 min prácticos exigibles; no agregar ni comparar como KPI institucional único. Otras observaciones separadas: PL, RSK cartera snapshot 1.000M, stress 3 meses, C2 cohorte lead y forecast 18 meses test. Función de compatibilidad exige escenario, período, unidad/moneda, grano y metric_id iguales; en producción además entidad, versión, filtros y conjuntos disjuntos. Mostrar side by side como ejercicios etiquetados, no consolidado.
Estados de datos probados: cero observado VALID_D6; faltante N/D; dato antiguo STALE; diferencia BLOCKED; cierre pendiente PROVISIONAL; no aplica N/A. Si detalle no existe por permiso, no devolver valores de otras entidades. 
Pruebas futuras: doble acceso, URL manipulada, exportación, filtros cruzados, cache por usuario, inferencia a partir de pequeños grupos, cancelación, RLS, y conciliación por corte/moneda; no afirmar PASS de seguridad.

## 10. Laboratorio L3 — conciliación de banco, auxiliar y reporting
Conciliación compara registros por identidad, fecha valor, moneda, entidad, dirección, importe, referencia y versión. Tres niveles: fuente vs recepción (conteo/importe, duplicados), banco vs auxiliar/mayor (movimiento único, timing, reversos, parcialidades), reporte vs componentes autorizados (saldo, subtotales, filtros). No emparejar por importe únicamente. Claves y matching real se diseñarán en R06; fixture usa ID sintético inequívoco dentro de tenant/moneda/período y montos enteros CLP. Reversos conservan IDs y signos, no borran historia. Faltantes separados de cero. Diferencia firmada Δ_i=B_i−L_i, diferencia neta ΣΔ_i, discrepancia absoluta Σ|Δ_i|; no confundir con TEC-20 (diferencia absoluta del total) ni crear KPI aprobado: es diagnóstico de conciliación. Unmatched se trata como 0 SOLO para calcular residual de presencia/ausencia en este ejercicio, conservando null y estado; fuente faltante completa → N/D, no reconciliación. Duplicados idénticos se deduplican por ID, conflictos se aíslan y bloquean. 
Entrada banco 11 filas: 8 únicas del scope, una repetición idéntica, dos ajenas a tenant/moneda; auxiliar 8 filas. B06/B07 representan reverso de +500k/−500k. Se obtuvo:
| Movimiento | Banco CLP | Auxiliar CLP | Diferencia CLP | Estado |
|---|---:|---:|---:|---|
| B01 | 10.000.000 | 10.000.000 | 0 | MATCH |
| B02 | 4.000.000 | 4.000.000 | 0 | MATCH |
| B03 | -7.840.000 | -7.840.000 | 0 | MATCH |
| B04 | -78.400 | -68.400 | -10.000 | AMOUNT_MISMATCH |
| B05 | -12.000 | -22.000 | 10.000 | AMOUNT_MISMATCH |
| B06 | 500.000 | 500.000 | 0 | MATCH |
| B07 | -500.000 | -500.000 | 0 | MATCH |
| B08 | 1.000.000 | N/D | 1.000.000 | BANK_ONLY |
| B09 | N/D | 1.000.000 | -1.000.000 | BOOK_ONLY |
| Total | 7.069.600 | 7.069.600 | 0 | FAIL |
Coinciden 5 de 9 IDs de unión; 4 excepciones, gross residual 2.020.000 CLP. Saldo apertura20M, ambos cierres 27.069.600 CLP; NO autoriza publicar caja conciliada. Revisar B04/B05 compensación de 10k, B08/B09 faltantes compensados 1M; corregir contra evidencia, revisión independiente, sin alterar origen bancario. Ejercicio de resolución corrige copia auxiliar: ocho matches, residual0, PASS aritmético de fixture; no representa conciliación real. Conflicto de ID B01 con monto distinto → cuarentena y netDifference=null, FAIL; no se escoge fila arbitrariamente. La discrepancia absoluta no es pérdida económica.
Conciliación OCEL/aplicaciones: B01 10M repartido derechos R01 6M/R02 4M; B02 4M, aplica R03 3,5M. Cobros únicos14M; sumando monto de movimiento en join con aplicaciones se obtiene24M, error10M. Aplicaciones13,5M más saldo sin aplicar0,5M=14M. No deducir doble cobro ni pérdida; saldo requiere revisión. Se integra R04-B/C y OPS-33/TEC-20. Debe separarse estado de pago de aplicación y saldo del derecho. 
Runbook: registrar corte y extracto; controles previos de integridad; matching determinista por ID y criterios autorizados; reportar neto, gross, unmatched, conflictos y aging; asignar excepción; evidencia de corrección; aprobación independiente; reejecutar; versionar cierre; comunicar a consumidores afectados. Tolerancias y materialidad D7. Prohibido forzar saldos, ocultar ajustes o netear diferencias compensadas.

## 11. Laboratorio L4 — alertas, escalamiento y gestión de excepciones
Diferenciar evento (hecho), señal (regla), alerta (requiere atención), incidente (confirmado), caso (gestión) y resolución (evidencia). La regla debe contener ID, versión, objetivo, población, fuente, condiciones de calidad, comparación, umbral, ventana, persistencia, severidad, owner, evidencia, escalamiento, deduplicación, recuperación, caducidad, supresión y revisión. No todos los indicadores requieren alerta. Niveles candidatos: crítica = riesgo/control material inmediato; alta = intervención urgente; media = seguimiento; informativa = análisis; no asignar plazo contractual sin aprobación. Umbrales pedagógicos, no normativa ni políticas reales. 
| Regla candidata | Condición ilustrativa | Responsable | Respuesta permitida |
|---|---|---|---|
| REC-GATE | conciliación FAIL | Finance/Control | bloquear publicación afectada, investigar |
| LIQ-RESERVE | caja prefinanciación bajo reserva | Treasury | revisar escenarios/líneas/covenants, escalar |
| AUTH-EVIDENCE | precedencia ausente/invertida | Control independiente | verificar evidencia; alerta no fraude |
| SLA-WATCH | SLA<95% dos ventanas válidas | Operaciones | analizar cola, mix y demanda |
| SLA-RECOVERY | SLA>=97% dos ventanas válidas | Operaciones | recuperación documentada, cierre candidato |
| DQ-FRESH | fuente vencida/no cobertura | Data | marcar N/D/stale, investigar |
| AI-CONTROL | falta revisión obligatoria/acción fuera de alcance | Control/Seguridad | suspender flujo afectado y revisar |
| RSK-LIMIT | exposición supera límite vigente autorizado | Risk | revisión, nunca aprobación automática |
| SLO-BURN | tasa de consumo de error budget multiventana | Tecnología | incidente de servicio conforme runbook |
SPC de 014: carta p fase I 5,84% no conformes, semanas24–28 señal; límites de control no SLA ni tolerancias crediticias. No sumar p/EWMA/CUSUM como tres incidentes independientes; agrupar por problema y evidencia. Anomalía segmentada 12/12 inyectadas, no desempeño real.
Google SRE (200) burn rate=fracción de errores/(1−SLO). Para SLO99,9%, 2% errores 1h→20×; 1,7% 5min→17×, ambos>14,4: alerta pedagógica según ejemplo multiwindow. En bajo tráfico requiere volumen y evaluación de impacto; no extrapolar a alertas financieras. 
Máquina de estados aislada SLA: NORMAL, OPEN, ACKNOWLEDGED; dos ventanas frescas <95 abren, dos >=97 recuperan, 95–<97 banda de histéresis; dato stale o null reinicia contadores y NO cierra alerta activa. ACK no equivale a resolver; duplicate/old no repite evento. Este fixture simula autoestado de recuperación, en operación cierre definitivo exige revisión cuando control material. 
| Tick | SLA | Fresco | Estado | Acción |
|---|---:|---|---|---|
| T1 | 98% | Sí | NORMAL | none |
| T2 | 90% | Sí | NORMAL | none |
| T3 | 93% | Sí | OPEN | opened |
| T3 | 93% | Sí | OPEN | ignored_duplicate_or_old |
| T4 | 92% | Sí | ACKNOWLEDGED | ack |
| T5 | 99% | No | ACKNOWLEDGED | unknown_no_clear |
| T6 | 96% | Sí | ACKNOWLEDGED | none |
| T7 | 98% | Sí | ACKNOWLEDGED | none |
| T8 | 99% | Sí | NORMAL | resolved_after_recovery |
| T9 | 94% | Sí | NORMAL | none |
| T10 | 94% | Sí | OPEN | opened |
| T11 | N/D | Sí | OPEN | unknown_no_clear |
| T12 | 99% | Sí | OPEN | none |
| T13 | 99% | Sí | NORMAL | resolved_after_recovery |
Dos episodios, dos notificaciones de apertura, un duplicado ignorado, ACK en T4, no cierre con stale T5 ni dato faltante T11, recuperación T8 y T13. No envío real de notificaciones, no servicio ni scheduler. Reglas críticas evaluadas independientes: conciliación FAIL, necesidad contingente adversa125M y 10 flags de precedencia; tres triggers, no aprobar/girar fondos. Incidente confirmado requiere evidencia. 
Carga de alertas: dedup key conceptual regla+versión+scope+objeto+episodio, agrupar síntomas correlacionados, cooldown y suppress solo aprobados y auditados, nunca suprimir controles críticos por conveniencia. Medir precision/recall, tiempo de detección/reconocimiento/resolución, aging, recurrencia, fatiga, incidentes omitidos y costo de revisión con TDABC. Falsas alertas cuestan minutos activos×tasa, no tiempo total. Definir verdades y pruebas en 014/OLA3; no se crea nuevo KPI aprobado. Alertas D7 de institución no configuradas.

## 12. Laboratorio L5 — lectura integrada de R04 y R05-B
Se conservaron los datasets independientes; mapa de contexto en RESULTS. 
| Evidencia | Resultado | Lectura y decisión candidata |
|---|---|---|
| PL-MASTER | MC1 69.600/caso, resultado34,8M | revisar componentes, no utilidad contable |
| R04-A | TDABC4,8M=3,12+1,68; COPQ708k→354k | capacidad vs ahorro, comprobar gasto evitable |
| R04-B | C2 27→35%, +16, neto852.240 supuesto | no atribuir causalidad; verificar fondeo y controles |
| R04-C | 85 financiadas, SLA82,35% a180 corridos, 10 flags/85 | revisar evidencia, no fraude |
| R04-D | S1 71,69%, S2 92,26%, Δ pareada 20,56 pp ± 2,15 pp | media de réplicas, SLA60 prácticos, no comparar con 011 |
| R02-B | EL9,5125M/1.000M EAD, HHI2250 | concentración y riesgo snapshot independiente |
| R02-B stress | necesidad63/125M con reserva20M | revisar fondeo, no giro |
| R05-B C2 | p=.0837 pedagógico, IC−1,06 a16,89 pp | no significancia asegurada ni prueba de efecto |
| R05-B forecast | MAE 5,77M, WAPE 2,23% en 18 meses test | no forecast real ni garantía de liquidez |
| R05-B anomalía | 12/12 artificiales IQR segmentado | no selección detector ni garantía |
| XEP-FIN-INNOV | VAN A1/A2 6,865/6,419M | no sumar iniciativas ni monetizar horas sin evidencia |
R05-B C2 sensibilidad beneficio [−283.216;1.965.481] CLP bajo costos fijos, no IC VAN; ensayo separado 600/600 +7pp; guardrail 1 evento/600 cada brazo no equivalencia. Riesgo incremental PD .01pp ×1400×10M×.4=560k puede consumir beneficio. Backlog, ventas, fondeo y pérdidas requieren decisiones conjuntas, no un indicador agregado. Forecast 72 meses 36/18/18 rolling one-step, no presupuesto 13 semanas. 
La torre debe permitir distinguir datos de origen, derivación, pronóstico, escenarios y objetivos. Módulos de visión del producto permanecen candidatos; no construir todos. M01 finanzas, M02 operaciones, M03 riesgo, M04 treasury, M05 automatización, M06 copiloto futuro, M07 gobierno, M08 ROI; las ocho vistas primarias del crosswalk no son exactamente los ocho módulos y no fijan navegación ni alcance. Copiloto eventual consume métricas determinísticas autorizadas y evidencia; no inventa números, no aprueba operaciones.

## 13. Evaluación de utilidad y calidad de BI
Criterios propuestos antes de construir: corrección numérica y semántica, trazabilidad, coherencia filtros, comprensión, accesibilidad, tiempos de carga, actualización, protección de datos, relevancia, tiempo de decisión, reducción de retrabajo, costo total y beneficio medible. Usabilidad futura: tareas predefinidas (encontrar variación, identificar brecha, localizar movimiento discrepante, explicar KPI, volver al contexto); medir éxito, error, tiempo y confianza calibrada; comparar baseline con alternativa, sin inferir causalidad sin diseño; participantes de roles autorizados, consentimiento y sin datos privados. Evaluación heurística no equivale a test de usuarios. 
Pruebas reproducibles ejecutadas: 94 aserciones de asignación/IDs, PL y puente, contextos y permisos de fixture, estados, reconciliación y aplicaciones, persistencia/histéresis/duplicados de alertas, integración de resultados previos. Las pruebas operan sobre datos D6 con aritmética JS de doble precisión; los CLP enteros aquí están dentro del rango exacto, no motor monetario productivo; futuro Decimal/NUMERIC y política redondeo. QA no prueba visual rendering, performance, accesibilidad, RLS, SQL, ETL, seguridad, cumplimiento ni aprobación humana. Node CLI no ejecutado por separado; se ejecutaron funciones en JS aislado. No se ejecutaron Power BI, Tableau, Looker Studio, Figma, Cloudflare ni Supabase. No elegir plataforma. 
Matriz de evaluación futura: validez aritmética obligatoria; reconciliación material sin resolver bloquea medida; violación de permisos bloquea publicación; errores de visualización material se corrigen; metas/frescura aprobadas; pruebas de usuarios antes de adopción. No puntuar como 100% el producto. E05 entregado documentalmente, no validado en empresa.

## 14. Ejercicios profesionales con respuesta
1. ¿Por qué nominal10.000M no es ingreso? Ingreso esperado200M, política contable determina devengo; no confundir caja.
2. Presupuesto42,212M vs escenario34,8M: Δ−7,412M; volumen+8,468M compensado por precio−10M, fondeo−.08M, EL−4M, CV−1M, fijos−.8M. Puente no causal.
3. MC2 66,48M−1,68M ocioso−30M=34,8M, no restar equipo completo.
4. Ratio agregado 1/2 y90/100: 91/102=89,22%, no promedio70%. Para percentil se requieren datos base.
5. ¿Saldo bancario y auxiliar iguales con diferencias compensadas? Sí; neto0, gross2,02M, cuatro excepciones. Bloquear medida afectada.
6. B01 10M aplicado6/4M, B02 4M aplicado3,5M: cobro14M, aplicación13,5M, pendiente.5M; join ingenuo24M.
7. ¿SLA de 011 y 012 comparables? No: reloj, denominador, réplica, población distintos.
8. ¿ACK y dato viejo 99% resuelven? No; conservar alerta activa, revalidar ventana y revisión.
9. 99,9% SLO, 2% fallas →20× burn; no usar como métrica de crédito.
10. ¿Puede una tarjeta mostrar 0 si fuente incompleta? No, N/D; exportación y detalle deben mantener autorización.
11. ¿Qué visual para Vintage y puente? Matriz MOB con n y N/D; waterfall reconciliado con orden y signos.
12. Diseñar relato: variación, componentes, incertidumbre, acción, responsable y evidencia; no confundir escenario con resultado real.
13. Comparar A1/A2 con capacidad/costo/EL, justificar beneficio sin doble conteo. No seleccionar MVP todavía.
14. Evaluar reporte con tarea de ubicar B04, preservar scope, comprobar causa documental; medir éxito/tiempo y error, sin contacto en esta etapa.

## 15. Research Quality Gate
| Criterio | Resultado |
|---|---|
| Fuentes académicas/institucionales y continuidad | 18 nuevas referencias, fuentes anteriores preservadas |
| 184 KPI mapeados sin modificación semántica | 184/184, ocho vistas primarias candidatas |
| Reporting y puente P&L | ejecutado, total reconciliado |
| Drill-through, contexto y datos faltantes | fixture ejecutado; no seguridad real |
| Conciliación de movimientos | diferencia neta0 y gross2,02M detectada; corrección hipotética; conflicto bloquea |
| Alertas y recuperación | fixture ejecutado; no notificaciones reales |
| Pruebas selectivas | 94/94 |
| Usabilidad, accesibilidad, performance, datos reales | pendientes |
| Publicación | verificar HEAD y lectura |
| Aceptación | pendiente responsable |
No R06-A, app, infraestructura, UX definitivo, esquema físico ni implementación. OLA2 7/10 unidades entregadas, R05 3/3, 15/28 agrupadas =53,57% avance documental, no desarrollo.

## 16. Bibliografía APA 7
Consulta 2026-11-30. Referencias heredadas DATA-087/094 ASQ, DATA-106 TDABC, DATA-107 BPMN, DATA-120/121 PM, DATA-137–148 colas, DATA-149–164 contabilidad/IA/SRE, DATA-165–184 estadística. Nuevas fuentes D4 (no datasets), publicaciones/fichas HTML:
- **DATA-185.** Chen, H., Chiang, R. H. L., & Storey, V. C. (2012). Business intelligence and analytics: From big data to big impact. *MIS Quarterly, 36*(4), 1165–1188. https://doi.org/10.2307/41703503 — Marco académico BI&A; resumen editorial, no lectura íntegra.
- **DATA-186.** Basel Committee on Banking Supervision. (s. f.). *Risk data aggregation and risk reporting (SRP36).* Bank for International Settlements. https://www.bis.org/committees/bcbs/basel-framework/standard/srp/36/inforce/2019-12-15/published/2019-12-15 — Principios BCBS239; referencia bancaria, no obligación universal.
- **DATA-187.** Basel Committee on Banking Supervision. (2026, 6 de enero). *Implementation of the Principles for effective risk data aggregation and risk reporting (BCBS 239 Principles)* (Newsletter 36). Bank for International Settlements. https://www.bis.org/publications/implementation-principles-effective-risk-data-aggregation-and-risk-reporting-bcbs-239-principles — Desafíos de implementación, lineage, estrés; informativo, no guía nueva.
- **DATA-188.** Microsoft. (s. f.-a). *Tips for designing a great Power BI dashboard*. Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips — Audiencia, jerarquía y elección visual; no adopción de producto.
- **DATA-189.** Tableau. (s. f.). *Visual best practices*. Tableau Blueprint. https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm — Contexto, diseño e interacción.
- **DATA-190.** Hichert, R., & Faisst, J. (2022). *International Business Communication Standards* (Version 1.2). IBCS. https://www.ibcs.com/resource/ibcs-standards-book/ — Página editorial y síntesis SUCCESS; no certificación.
- **DATA-191.** Cleveland, W. S., & McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. *Journal of the American Statistical Association, 79*(387), 531–554. https://doi.org/10.1080/01621459.1984.10478080 — Percepción gráfica; ficha editorial.
- **DATA-192.** Heer, J., & Bostock, M. (2010). Crowdsourcing graphical perception: Using mechanical turk to assess visualization design. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*, 203–212. https://doi.org/10.1145/1753326.1753357 — Evaluación de codificaciones visuales; ficha ACM.
- **DATA-193.** World Wide Web Consortium. (2023, 5 de octubre). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/2023/REC-WCAG22-20231005/ — Criterios 1.4.1, 1.4.3; referencia de accesibilidad.
- **DATA-194.** World Wide Web Consortium. (2013, 30 de abril). *PROV-Overview: An overview of the PROV family of documents*. https://www.w3.org/TR/prov-overview/ — Provenance, entidades, actividad y agente; nota no normativa.
- **DATA-195.** Microsoft. (s. f.-b). *Semantic models and third-party compatibility*. Microsoft Learn. https://learn.microsoft.com/power-bi/connect-data/semantic-models-third-party — Capa semántica, integridad de resultados.
- **DATA-196.** Microsoft. (s. f.-c). *BI solution architecture in the Center of Excellence*. Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/center-of-excellence-business-intelligence-solution-architecture — Modelos y gobierno; sin diseñar modelo físico FOI.
- **DATA-197.** Microsoft. (s. f.-d). *Drillthrough in Power BI reports: Navigate to detailed insights*. Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough — Contexto y navegación a detalle.
- **DATA-198.** IBM. (s. f.). *What is a supply chain control tower?* https://www.ibm.com/think/topics/control-towers — Control tower de cadena de suministro como analogía empresarial, no definición regulatoria financiera.
- **DATA-199.** U.S. Government Accountability Office. (2025). *Standards for internal control in the federal government (Green Book)*. https://www.gao.gov/greenbook — Marco sector público estadounidense, referencia de controles preventivos/detectivos.
- **DATA-200.** Google. (s. f.). *Alerting on SLOs*. En *The site reliability workbook*. https://sre.google/workbook/alerting-on-slos/ — Burn rate y múltiples ventanas; no aplicar tasas de API a riesgo crediticio.
- **DATA-201.** Microsoft. (s. f.-e). *Use report page drillthrough*. Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/report-drillthrough — Continuidad de filtros, retorno y detalle.
- **DATA-202.** Microsoft. (s. f.-f). *Types of filters in Power BI reports*. Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter-types — Tipos de filtros y restricciones; referencia conceptual.

## 17. State Packet
- XEP-RESEARCH-015 · R05-C · OLA02 · V1.0 · fecha2026-11-30 · main baseline 041a7726b722a78345e043eb1d24770057d70f29; commit publicación en historial.
- Estado entregado para revisión; aceptación pendiente. OLA1 8 fichas parciales, 0 originales íntegros verificados. OLA2 7/10, R04 4/4, R05 3/3, total 15/28=53,5714% documental; 0/10 aceptadas explícitamente. OLA3/4 no iniciadas, OLA5/6 no autorizadas.
- FOI-BI-CROSSWALK-001 184 IDs, ocho vistas, L1 22, L2 83, L3 79, guardrails 50. FOI-BI-LAB-001 D6 1.000 operaciones, reporte34,8M vs plan42,212M, Δ−7,412M; conciliación neta0/gross2,02M, 4 excepciones, 2 episodios alertas; 94 aserciones selectivas satisfactorias. 
- Fuentes DATA-185–202 D4; D5/D6; D7 metas/fuentes/roles/efectos reales; no D3. Modelos anteriores preservados; nuevo presupuesto y conciliación son fixtures separados, no correcciones de OLA1 ni datos de empresa. AUD-071–079.
- Decisiones: niveles/vistas candidatos, dos canales arbitrarios, puente ordenado, reglas pedagógicas, contexto/SSOT, estados y guardrails. No modificación KPI original. No Figma, implementación ni plataforma BI elegida. 
- Limitaciones: JS aislado (CLI no separado), sin datos/usuarios reales, sin pruebas de software/acceso/UX, no certificación regulatoria, fuentes por fichas/páginas; BPI/PM4Py y validación BPMN/OCEL pendientes.
- Entregables: informe, mapa completo MD/JSON/CSV, lab.mjs, RESULTS/QA, datasets CSV, README, INDEX, STATE, AUDIT, BASELINE, SOURCES, RESUME. Dependencias posteriores R06-A grano/relaciones, R06-B consulta, R06-C calidad/lineage; no iniciar ninguna. R13 selección MVP, OLA5/6 autorización posterior. Stack preservado. Próxima XEP-RESEARCH-016 R06-A exclusivamente previa autorización.
