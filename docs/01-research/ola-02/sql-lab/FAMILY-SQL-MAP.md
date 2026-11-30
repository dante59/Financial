# FOI-SQL-FAMILY-MAP-001 — V1.0
21 familias de R06-A, 184 KPI de R05-A/R05-C, sin alterar definiciones. EXECUTED_D6_EXAMPLE indica consulta ejecutada en SQLite para una instancia ilustrativa, no implementación canónica ni PostgreSQL. EXECUTED_COMPONENT_ONLY significa que existe una parte del cálculo, no indicador completo. DESIGN_ONLY no ejecutado como métrica. No aprobar MVP, fuente, versión ni acceso de producto.
| Familia | Referencia de laboratorio o diseño | Regla |
|---|---|---|
| F01 Originación y margen esperado | L1_pl; L1_group_having; L1_margin_ratio | Calcular por originación/asignación; importes no se repiten al vincular derecho; COUNT DISTINCT operación cuando grano N:M. |
| F02 Movimientos monetarios | L2_receipt | Movimiento confirmado único por tenant/moneda/fecha valor; en fixture recibos, no desembolsos reales. |
| F03 Registro contable | PG-DESIGN | Agrupar asiento-línea por período contable, débito/crédito y moneda; reconciliar mayor, separar caja/devengo. |
| F04 Costos/capacidad | L1_tdabc; L1_group_having | Minutos activos y capacidad suministrada se agregan por separado; costo fijo no se resta dos veces. |
| F05 Resultados financieros y escenarios | L1_pl; L1_be | Preagregar margen, gasto y presupuesto a cohorte/período/escenario; ratios después de agregar. |
| F06 Innovación | PG-DESIGN | Flujos por iniciativa/alternativa/mes; VAN SUM(fc/(1+k)^t); TIR y payback por motor y reglas versionadas, no sumar VAN alternativos. |
| F07 Comercial/cohortes | L5_conversion | Lead único por cohorte madura; distinguir prospecto de solicitud, recurrencia cliente-ventana. |
| F08 Decisiones y ofertas | PG-DESIGN | Última versión vigente de oferta/decisión mediante ROW_NUMBER y conocimiento as-of; aceptación se une a versión exacta. |
| F09 Pipeline, programa y elegibilidad | PG-DESIGN | Snapshot pipeline y elegibilidad por programa/proveedor, NOT EXISTS para ausencia; no sumar versiones. |
| F10 Proceso y eventos | PG-DESIGN | Eventos por instancia, LEAD/LAG con orden y reloj; SLA, duración y precedencia requieren proyección definida. |
| F11 Cola y backlog | PG-DESIGN | WIP ponderado por intervalos, backlog por corte; no sumar cortes ni extrapolar DES a empresa. |
| F12 Calidad y controles | PG-DESIGN | Defecto y oportunidad CTQ separados; COUNT FILTER con denominador elegible; controles/excepciones por ID. |
| F13 Exposición y riesgo al corte | L3_el; L3_hhi; L3_dpd; L3_par; L3_aging | EAD, PD y LGD por corte/horizonte/política; saldo Aging igual a EAD solo supuesto fixture; agrupar por grupo antes de HHI. |
| F14 Default, vintage y cobranza | L3_vintage | Cohorte/MOB madura; evento y recuperación no duplicados; no tratar inmadurez como cero. |
| F15 Aplicaciones y conciliación | L2_receipt; L2_recon; L2_residuals; L6_cross_row_gap | Preagregar aplicaciones y FULL JOIN banco/libro; bloquear diferencias por ID; no forzar neto. |
| F16 Caja, deuda y límites al corte | L4_debt; L4_cash (componentes) | Saldo por corte y moneda; intereses/principal separados, headroom condicionado; no confundir principal amortizado con deuda vigente. |
| F17 Calendario y pronósticos | L4_cash; L4_gap; L4_lag | Ventanas por escenario, orden temporal, base días; no mezclar forecast con cobros observados. |
| F18 Telemetría y entregas | PG-DESIGN | Telemetría por servicio/ventana/SLO; COUNT FILTER de errores y solicitudes; P95 sin promediar percentiles. |
| F19 Calidad y auditoría de datos | L6_foreign_key_check (componente) | Fallas de referencia, checks por lote/regla, cobertura y trazabilidad; FK aislada no valida datos de origen. |
| F20 Automatización e IA | PG-DESIGN | Ejecución por tarea/versión; costos por run, revisión obligatoria, no acciones autónomas. |
| F21 Evaluación IA/ML | PG-DESIGN | Holdout por unidad/clase/criterio; TP/FP/FN/TN mediante agregación condicional, sin entrenar IA. |
Conteo: {"EXECUTED_D6_EXAMPLE":20,"EXECUTED_COMPONENT_ONLY":24,"DESIGN_ONLY":140}. Consultar KPI-SQL-COVERAGE.csv para los 184 registros, preservar grano, fuente, agregación, ID y BI. Una familia con evidencia parcial no significa cobertura de todos sus KPI. Las familias son agrupaciones y no tablas físicas aprobadas.
