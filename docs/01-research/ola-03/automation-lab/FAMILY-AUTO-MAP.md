# FOI-AUTO-FAMILY-MAP-001 — V1.0
21 familias candidatas, no arquitectura/MVP. Conservar grano, scope, evidencia, moneda, fuente y control R06-C.
| ID | Familia | Candidato | Frontera | Referencia |
|---|---|---|---|---|
| F01 | Originación y margen esperado | Validar expediente, unicidad de derechos y cálculo contractual determinístico | No aprobar originación, cesión ni desembolso; humano competente | L1; R06-C |
| F02 | Movimientos monetarios | Ingerir confirmaciones autorizadas; deduplicar y conciliar movimiento | No ordenar pagos ni convertir evento en caja sin evidencia | L3/L4; DQ01/06 |
| F03 | Registro contable | Verificar balance y preparar propuestas de registro contable | Revisar asientos y reversos autorizados; no contabilización autónoma | DQ05/06; diseño |
| F04 | Costos/capacidad | Medir tiempo activo, revisión y retrabajo; TDABC | Capacidad no ahorro salarial; validar recurso y período | L6 |
| F05 | Resultados financieros y escenarios | Calcular P&L por escenario y gate de calidad | No publicar corte bloqueado ni atribuir beneficio no observado | R06-C; L6 |
| F06 | Innovación | Simular VAN/TIR/ROI y sensibilidad | Responsable aprueba inversión y supuestos; no sumar alternativas | L6 |
| F07 | Comercial/cohortes | Preclasificar leads y tareas administrativas | Sin contacto automático ni cambio de comisiones | L1; diseño |
| F08 | Decisiones y ofertas | Versionar expediente/decisión/oferta y preparar revisión | Riesgo, oferta y autorización a cargo de personas competentes | L2 |
| F09 | Pipeline, programa y elegibilidad | Controlar unicidad, elegibilidad y aceptación vigente confirming | No anticipo automático; obligación y financiación separadas | L1 R07 |
| F10 | Proceso y eventos | Registrar eventos, correlación, precedencia y excepción | Log no equivale autorización; validar semántica BPMN | L5 |
| F11 | Cola y backlog | Organizar colas, tareas y alertas SLA | No capacidad=ventas; no priorización sin política | R04-D; diseño |
| F12 | Calidad y controles | Validar CTQ, reglas y evidencias maker/checker | No cerrar excepción crítica por timeout ni saltar gate | L1/L2 |
| F13 | Exposición y riesgo al corte | Verificar vigencia y entradas de exposición | No scoring, aprobación crediticia ni cambio de límite autónomo | R06-A/C; diseño |
| F14 | Default, vintage y cobranza | Clasificar vencimiento y preparar seguimiento | No enviar comunicaciones ni alterar default; no modelo nuevo | R06-B; diseño |
| F15 | Aplicaciones y conciliación | Deduplicar, conciliar y preparar aplicación a derechos | Bloquear diferencias, revisión de aplicaciones y reversos | L1 R08/L5 |
| F16 | Caja, deuda y límites al corte | Verificar estado observado y alertar liquidez | No reservar/liberar/mover dinero automáticamente; incertidumbre en hold | L4; diseño |
| F17 | Calendario y pronósticos | Calendarizar reportes y versionar previsiones | No modificar historia ni financiación autónoma | DQ07; diseño |
| F18 | Telemetría y entregas | Registrar run/attempt/error/costo/tiempo | No secretos; separar éxito técnico de negocio | L3/L4 |
| F19 | Calidad y auditoría de datos | Aplicar cobertura/calidad/lineage de R06-C | No saltar cuarentena o conciliación por automatización | L1/L5; R06-C |
| F20 | Automatización e IA | Orquestar reglas, revisión y métricas de tareas | Sin ML/LLM, sólo efectos administrativos ficticios | L1–L6 |
| F21 | Evaluación IA/ML | Conservar rúbricas/etiquetas y futura evaluación | R07-B/C no iniciadas; no entrenar ni certificar modelos | diseño |
184 KPI, 7 ejemplos D6 y 177 diseños/evidencia anterior. Cobertura SQL y DQ previas preservadas.