# XEP-RESEARCH-011 — R04-C | Process Mining, Event Logs, Process Discovery y Conformance Checking
**Versión:** V1.0 · **Fecha:** 2026-11-30 · **OLA 2** · **Estado:** investigación documental y laboratorio independiente ejecutados; aceptación pendiente.  
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1. **Baseline:** main @ cdb7fa6566ca78205dff54c7c3e5be78348efbe7.  
**Configuración recomendada:** GPT-6.2 razonamiento muy alto; reservar Pro para decisiones críticas y auditoría integral; cuota desconocida. No se ejecuta R04-D, ni producto, infraestructura, ni operaciones reales.

## 1. Resumen ejecutivo y continuidad
Process Mining conecta evidencia registrada con ingeniería de procesos, auditoría y decisiones financieras. La investigación recuperó estado canónico, cuatro BPMN R04-B y baseline OLA1; mantiene 8 fichas de OLA1 sin originales íntegros y aceptaciones pendientes. Se auditaron metadatos institucionales de BPI 2017 y 2019, sin acceso efectivo a archivos: DOI y páginas 4TU devolvieron 403; consulta DataCite y términos no accesibles. La instalación aislada de PM4Py falló (No matching distribution found; Python 3.13.5; no paquete instalado). En consecuencia se ejecutó un laboratorio independiente en JavaScript, con datos sintéticos controlados, grafo directamente derivado, enumeración de rutas de los cuatro BPMN y distancias de edición de una proyección de procesos. No se atribuyen resultados de este laboratorio a PM4Py, BPI ni instituciones reales. La unidad establece un puente hacia futura minería real, sin anticipar R04-D. No se selecciona MVP.

## 2. Fundamentos y literatura
IEEE Task Force (DATA-120) y van der Aalst (2022, DATA-121) distinguen discovery: inferir modelo a partir de eventos; conformance: comparar registro y modelo; enhancement: incorporar tiempos, costos, recursos, análisis de desempeño o ajustar modelo mediante evidencia. Dumas et al. (DATA-081, R04-A) relacionan estos resultados con ciclo BPM; no confundir análisis con ejecución de workflow.
Discovery aprende comportamiento registrado, no toda realidad. Un evento puede faltar por fallos de instrumentación; una actividad no registrada no es automáticamente una infracción real. Conformance requiere modelo prescriptivo versionado y política aplicable a fecha de evento. Enhancement necesita medir antes de intervenir y validar contrafactual. El modelo descriptivo puede incluir errores y no debe convertirse sin revisión en proceso normativo. No inferir causalidad por proximidad temporal.
Dimensiones de calidad (DATA-121/123/124): fitness (cuánto comportamiento registrado admite el modelo), precision (cuánto comportamiento extra permite), generalización (validez sobre casos no vistos), simplicidad (complejidad adecuada). Modelo flower puede admitir todo y tener fitness alto/precision pobre; un modelo por cada traza puede sobreajustar. Usar separación temporal por casos/contrapartes, validar drift de política, y no ajustar modelo normativo para hacer desaparecer anomalías. El caso sintético de esta unidad no estima generalización.

## 3. Event Logs: contrato de medición
Un registro case-centric tiene caso, actividad y timestamp; XES normaliza intercambio de eventos y trazas; IEEE 1849-2023 sustituye edición 2016 (DATA-122). En XES son comunes concept:name, time:timestamp, org:resource y lifecycle:transition; no asumir atributos presentes sin inventario. Un log CSV puede mapear a XES. En un sistema real conservar evento original inmutable y datos corregidos versionados.
| Campo conceptual | Tipo/semántica | Control |
|---|---|---|
| event_id | identificador único del hecho | reenvío técnico con mismo ID; conflicto en cuarentena |
| case_id | instancia correlacionada, no siempre factura | definir unidad y cardinalidad |
| activity | acción normalizada | diccionario, versión y fuente |
| timestamp_occurred | instante del hecho | UTC, offset original y precisión |
| timestamp_ingested | instante de recepción | latencia y orden de llegada |
| lifecycle | START/COMPLETE/etc. | no contar ambos como dos ejecuciones |
| source/actor_role | origen, rol autorizado | pseudonimizar, mínimo privilegio |
| event_sequence | orden de sistema si confiable | no inferir causalidad de empates |
| outcome/decision_version | resultado y política | vigencia al momento de hecho |
| object links | solicitud, oferta, factura, pago, exposición | integridad referencial y grano |
| amount/currency | importe, moneda, tipo de importe | no sumar repeated events; movimientos únicos |
| evidence_ref | evidencia autorizada | sin documentos/secretos en log público |
Los tiempos de espera entre dos COMPLETE son intervalos transcurridos, no tiempo activo. Para trabajo activo usar START/COMPLETE emparejados con instancia de tarea y recurso; distinguir pausa, multitarea, intervalos solapados y calendario. Empates deben quedar marcados; si se ordena por secuencia, documentar autoridad. Si falta evento inicial o final, tratar censura izquierda/derecha, no eliminar silenciosamente. SLA: especificar inicio, calendario, deadline, casos exigibles y abiertos vencidos; en laboratorio todas las trazas están cerradas y se usa un SLA ilustrativo de financiadas ≤180 min corridos, no política real.

## 4. Data quality y extracción
ETL conceptual: inventario de origen y permisos; extracción incremental con watermark y snapshot; conservar ID original; normalizar actividad y zona; validar campos; deduplicar reenvíos exactos; poner conflictos en cuarentena; reconstruir correlación con tablas autorizadas; preservar versiones y registrar pérdidas de cobertura; validar contra totales de origen; generar log analítico y checksum. No deduplicar por caso+actividad+timestamp sin evaluar si son ocurrencias legítimas. Un pago, una cesión o una oferta pueden generar más de un evento; monto debe sumarse al grano financiero (payment_id/operation_id) y no por fila. La publicación de información de una entidad exige autorización, licencia y controles de privacidad. No usar datos personales de clientes ni de empleados en repo público. Evaluar cobertura por fuente, tasa nulos, duplicados/conflictos, integridad referencial, timestamps fuera de rango, actividades desconocidas, trazas truncadas, sesgo de selección y representatividad. No asumir que ausencia de evento equivale a ausencia de autorización; investigar evidencia.

## 5. Process Discovery: DFG, variantes y algoritmos
Una traza es secuencia ordenada de actividades por caso; variante es clase de trazas con secuencia igual. Frecuencia variante=f/casos; cobertura top k=sum f/casos. Directly Follows Graph (DFG) contiene arco a→b si b sigue inmediatamente a a en una traza, peso f(a,b)=sum sobre trazas y posiciones de indicador del par. Tiempo arco Δ=t_b−t_a; media=sum Δ/f; mediana/p90 preferibles ante cola larga. Suma de intervalos por casos no es horas de trabajo ni capacidad monetizable. Casos con un solo evento no generan arcos. Identidad QA: suma de frecuencias de arcos = eventos − casos no vacíos.
| Método | Qué aporta | Limitación |
|---|---|---|
| DFG | frecuencia, rutas y tiempo entre eventos | no prueba concurrencia ni soundness; pierde contexto de traza |
| Alpha Miner | relaciones directas, secuencia/paralelismo, Petri net | sensible a ruido, bucles cortos y eventos incompletos |
| Heuristics Miner | umbrales y relaciones de dependencia | filtrado puede ocultar incidentes raros; no asumir soundness |
| Inductive Miner | cortes recursivos sequence, XOR, parallel, loop y process tree | ruido/umbral y granularidad alteran resultado; revisar fitness/precision |
| Declarative discovery | restricciones precedencia/respuesta/coexistencia | no produce necesariamente modelo procedural completo |
| Object-centric discovery | múltiples objetos y relaciones | complejidad y calidad de IDs |
Leemans et al. (2013, 2018; DATA-123/124) fundamentan modelos estructurados y escalabilidad bajo condiciones del algoritmo. DFG de laboratorio es cálculo directo, no ejecución de Alpha/Heuristics/Inductive Miner. En datos reales inspeccionar por producto y política, comparar umbrales, conservar excepciones en análisis de controles aunque se filtren para legibilidad.
Ejemplo de dependencia Heuristics Miner clásica d(a,b)=(f(a,b)−f(b,a))/(f(a,b)+f(b,a)+1) para a≠b; no es causalidad. Frecuencia de doc_verified→dd_verified vs inversa puede reflejar concurrencia o política distinta, no resolver por sí sola.

## 6. Petri Nets y conformance
Una red de Petri P,T,F con places, transitions y arcos bipartitos; marking M asigna tokens a places; transición habilitada si M(p)≥peso del arco de entrada para todo pre-place; disparo M'=M−Pre+Post. Workflow net incorpora inicio/final y condición de llegada correcta; soundness exige posibilidad de completar, terminación apropiada y ausencia de transiciones muertas (según definición), no basta alcanzabilidad de nodos. BPMN XOR se traduce conceptualmente a selección exclusiva; AND divide tokens y join espera todos; evento silencioso τ no corresponde a actividad registrada. Event-based gateway requiere semántica de competencia de eventos/timer, no mera bifurcación causal. Modelos R04-B no ejecutables; en este laboratorio se proyecta su control de flujo, ignorando guardas, mensajes, tiempos, recursos y estados de negocio. No validación XSD ni soundness formal.
**Ejemplo manual:** p0 token 1 → tarea completar → split τ crea token en p_doc y p_dd. Verificar doc y DDC en cualquier orden produce p_doc_ok y p_dd_ok; join τ solo habilitado cuando ambos tokens existen; luego riesgo, oferta, cesión, tesorería y autorización. Si falta DDC, no se habilita join. Si se confirma pago antes de autorización, control de precedencia falla. El registro puede estar incompleto; alerta exige investigar.
**Token-based replay:** producir p, consumir c, tokens faltantes m, restantes r; fitness clásico 1/2(1−m/c)+1/2(1−r/p), con denominadores no nulos y convenciones inicial/final del algoritmo. Ej. p=c=10, m=r=1, fitness=.90. No equivale a 90% de casos conformes. **Alignments:** alinear movimientos síncronos, solo-log y solo-model (τ usualmente sin costo; costos configurables); minimizar suma de costos; múltiples soluciones óptimas posibles. Ej. modelo A→B→C, log A→C: un movimiento modelo B. Si log A→C→B, dos movimientos de costo unitario en inserción/borrado para reordenar; no afirmar secuencia de alineamiento única. Precision y generalization requieren evaluación distinta. En esta unidad se usa distancia de inserción/borrado de costo unitario, sustitución costo 2, sobre cinco trazas explícitas permitidas; es alineamiento simplificado de lenguaje finito, NO fitness/alignments de PM4Py ni replay de Petri net completo.

## 7. Auditoría BPI Challenge 2017 y 2019
Fuentes originales de descripción: catálogo TU/e DATA-125/126 y conferencia DATA-127, IEEE DATA-135. DOI 403 para ambos, URL de depósito 4TU identificada pero 403. DataCite/terms no accesibles. No se descargaron archivos; no bytes, checksum, licencia aplicable ni perfil de calidad de archivo verificados. DATA-136 tabla 1 corrobora tamaños y muestra que filtros pueden alterar población. Derechos de DATA-134 remiten a términos 4TU; no adoptar licencia CC0/CC BY basada en mirrors secundarios; exigir confirmación de derechos por versión y uso comercial/redistribución antes de demo. No reproducir microdatos.
| Campo | BPI 2017 | BPI 2019 |
|---|---|---|
| Propietario/origen | institución financiera neerlandesa no identificada | multinacional neerlandesa de recubrimientos/pinturas, subsidiarias; identidades anonimizadas |
| Creador/deposito | Boudewijn van Dongen; 4TU.ResearchData | Boudewijn van Dongen; 4TU.ResearchData |
| Fecha pública | 06-02-2017 | 2019 |
| Universo | solicitudes online 2016, eventos hasta 01-02-2017 15:11 según catálogo | gestión de compras/cuentas por pagar; período analítico 2018–enero 2019 referido en literatura, extremos a verificar en archivo |
| Grano | application; ofertas múltiples rastreables | partida de orden de compra; clave documento+ítem |
| Casos reportados | 31.509 (DATA-136) | 251.734 (DATA-126/127) |
| Eventos reportados | 1.202.267 (DATA-136) | 1.595.923 (DATA-126/127) |
| Eventos/caso D5 | 38.1563 | 6.3397 |
| Actividades | familia aplicación, oferta y work item; conteo efectivo pendiente | 42 reportadas |
| Otros | log de ofertas 2021 es subconjunto, IDs persistentes (DATA-128); no concatenar | 76.349 documentos, 627 usuarios (607 humanos/20 batch) reportados; hay NONE/vacíos |
| Formato | XES, según catálogo IEEE y estudios | IEEE-XES según organizador; otras conversiones no equivalen al original |
| Variables candidatas | identificador solicitud/oferta, actividad, timestamp, lifecycle, recurso, atributos de solicitud; inventario a validar | documento, ítem, categoría, compañía, proveedor, tipo, banderas GR y verificación, eventos de recepción/pago |
| Licencia y acceso | pendiente de confirmación directa; 403 | pendiente de confirmación directa; 403 |
| Archivo/version/bytes/SHA256 | no descargado; D7 | no descargado; D7 |
| Nulos/duplicados/fechas/moneda | no medidos | no medidos; fuente advierte recursos ausentes |
| Aplicación | originación, múltiples ofertas, conversión, tiempos y rework | controles factura/orden/recepción, match, bloqueo, conciliación |
| No transferible directamente | riesgo, rentabilidad o condiciones de factoring B2B | compras no son cesiones de facturas ni riesgo de crédito |
BPI 2019 distingue categorías 3-way match con verificación basada en recepción, sin ella, 2-way match y consignment. No asumir que toda orden necesita recepción previa; conformance segmentado por categoría y términos. El organizador presenta preguntas sobre patrones, cumplimiento y correspondencia entre documentos. BPI 2017: múltiples ofertas dentro de solicitud; tasas por oferta no son conversiones por solicitud, y sublog de ofertas puede seleccionar casos aceptados. Identificar lifecycle START/COMPLETE y casos abiertos; no comparar duración de muestras censuradas sin método.
**Gate de adquisición para R12:** confirmar DOI y versión persistente, licencia/propietario y autorización comercial, guardar URL de archivo y metadatos, descargar a zona privada, validar tamaño/formato y checksum SHA256 local, verificar firma/hash publicado si existe, perfil de registros y calidad, inventario de atributos y monedas, segregación por organización y propósito, publicar solo datos/derivados autorizados. No inventar checksums ni asumir que un mirror preserva licencia, completitud o versión. Se registran ambos como D3 candidato (metadata confirmada, microdatos no validados). Si no se puede usar en demo comercial, mantener aprendizaje con dataset autorizado o sintético.

## 8. Integración con cuatro BPMN de R04-B
Se leyeron efectivamente los cuatro XML del baseline. Se extrajeron nodos y arcos de secuencia del formato específico generado en R04-B; enumeración finita de rutas completas con un token inicial, XOR/event-based seleccionan una salida, AND produce todas y consume entradas conjuntas. Gateways silenciosos, nodos restantes visibles por ID. Se ignoran guardas y semántica temporal/mensajes; no es parser BPMN general, no model checker formal. Los resultados se conservan en lab/BPMN-CHECKS.json.
| Modelo | Nodos | Secuencias | Trazas completas estructurales distintas |
|---|---:|---:|---:|
| 001 | 29 | 28 | 8 |
| 002 | 34 | 34 | 17 |
| 003 | 27 | 26 | 7 |
| 004 | 19 | 18 | 5 |
Pruebas de rutas válidas e inválidas (15/15 coincidieron con expectativa): factoring AS-IS con/sin checker; TO-BE ambos órdenes de doc/DDC, omisión DDC, expiración, suspensión, pago antes de checker; confirming anticipo/declinado/sin checker; cartera liquidada/parcial/no identificado/sin conciliación. Se verifica conectividad de esta proyección, no que todas las rutas representen negocio válido ni ejecución. En modelo TO-BE, el final de instancia suspendida exige reingreso correlacionado; en log a nivel solicitud puede existir corrección/reingreso sin ser infracción. Mantener instancia y solicitud como nociones diferentes.
| BPMN | Objeto/case notion | Eventos y controles candidatos |
|---|---|---|
| 001 Factoring AS-IS REF | solicitud/instancia | recepción, completitud, riesgo, oferta, cesión, autorización, confirmación |
| 002 Factoring TO-BE REF | solicitud/instancia y versión | doc y DDC en cualquier orden, ambas antes riesgo; oferta vigente, checker antes pago |
| 003 Confirming REF | programa, factura, anticipo | comprador autorizado, obligación, proveedor opta, límite, autorización |
| 004 Cartera REF | exposición, pago, aplicación | recepción, aplicación parcial, saldo, conciliación antes cierre |
Mapeo de tareas/eventos requiere definición de observabilidad y lifecycle; no reemplaza RACI/controles de 010. No se afirma que un modelo BPMN hipotético sea política aprobada de empresa.

## 9. Laboratorio FOI-PM-LAB-001: datos sintéticos y ejecución
Conjunto determinístico D6 de 100 solicitudes cerradas, una operación máximo por caso, 7 variantes, UTC. Se generan eventos con secuencia y fecha artificial; outcome y variant son etiquetas de generación para evaluar, no variables disponibles prospectivamente. No usar outcome como predictor. 3 reenvíos idénticos y 2 filas inválidas (timestamp/ID caso) añadidos al log crudo. Script independiente ejecutado en JavaScript, reproducible con Node. CSV y resultados se publican como material de investigación, no app. No mezclar con BPI ni PL-MASTER-001. 
| Control | Resultado |
|---|---:|
| Filas crudas | 1135 |
| Reenvíos idénticos removidos | 3 |
| Cuarentena | 2 |
| Eventos limpios | 1130 |
| Casos | 100 |
| Actividades distintas | 16 |
| Variantes | 7 |
| Arcos DFG distintos | 22 |
| Transiciones totales | 1030 |
Identidades: raw=clean+duplicados+cuarentena; eventos−casos=transiciones. En caso real duplicado conflictivo requiere cuarentena de grupo y trazabilidad, no se descarta como reenvío. Archivo crudo incluye solo anomalías sintéticas; no se deben cargar filas inválidas al análisis.

## 10. Discovery y variantes: resultados ejecutados
| Variante | Casos | Resultado | Duración min | Movimientos mínimos de edición | Flag crítico |
|---|---:|---|---:|---:|---|
| V01 | 40 | funded | 140 | 0 | No |
| V02 | 20 | funded | 140 | 0 | No |
| V03 | 15 | funded | 270 | 0 | No |
| V04 | 10 | rejected | 55 | 0 | No |
| V05 | 5 | expired | 2945 | 0 | No |
| V06 | 5 | funded | 140 | 1 | Sí |
| V07 | 5 | funded | 140 | 2 | Sí |
V01 estándar doc antes de DDC; V02 orden inverso; V03 rework permitido a nivel solicitud (incomplete→correction_received→complete) y reingreso correlacionado; V04 rechazo legítimo; V05 oferta vencida 48h desde emisión; V06 falta evidencia funding_authorized; V07 confirmación antes de autorización. V03 no se presenta como traza de una única instancia BPMN; su expansión de negocio admite dos instancias. Se generan 5 trazas permitidas explícitas (V01–05), sin calibrar en datos reales. V06–07 desviaciones inyectadas. Top 3 variantes 40+20+15=75% de casos. Rechazos y expiraciones no son fallas de control. DFG bruto conserva todos los arcos; ejemplo received→complete ocurre 85 veces y received→incomplete 15; incomplete→correction_received 15 veces, 120 min cada una; funding_confirmed→funding_authorized aparece 5 veces y debe investigarse. No filtrar evento crítico por baja frecuencia.
| Indicador | Resultado D5 sobre D6 |
|---|---:|
| Financiadas según etiqueta de generación | 85/100 |
| Aprobadas en simulación | 90/100 |
| Rechazadas | 10 |
| Expiradas | 5 |
| Rework | 15% |
| Duración media financiadas (min) | 162,9412 |
| Mediana | 140 |
| P90 (interpolación lineal) | 270 |
| SLA financiadas ≤180 min | 82,3529% |
No es conversión lead-to-funding de FOI-COM-FUNNEL-001: denominador son solicitudes, no prospectos. 10 casos rechazados y 5 expirados cierran legítimamente; el SLA indicado excluye ambos por definición, pero un SLA general debe incluir cohorte exigible y estados abiertos.

## 11. Conformance y control operacional
Resultado del lenguaje finito: 90/100 trazas con distancia de edición cero; 10 casos contienen falta de autorización precedente, 11,7647% de las 85 financiadas registradas. Suma de movimientos mínimos=15 (5×1 + 5×2). No afirmar 90% fitness PM4Py, precision o cumplimiento jurídico. Es exact trace fit para proyección D6; los 15 reworks son conformes con política ilustrativa de reentrada; no confundir con conformidad de una sola instancia. Control crítico independiente: por cada confirmación se requiere una autorización previa con mismo instruction_id/version en implementación futura; laboratorio tiene a lo sumo una instrucción por caso y solo usa precedencia de actividad. En producción también verificar identidades maker/checker, importe, beneficiario, moneda, vigencia y evidencia externa. Timestamps ausentes o invertidos pueden reflejar defectos de registro, no prueba de fraude. El flag no autoriza castigo ni bloqueo automático de personas; revisión humana y trazabilidad.

## 12. OCEL 2.0 y object-centric process mining
Van der Aalst (2023, DATA-130) identifica convergence: evento relacionado con varios casos puede replicarse al aplanar; divergence: combinar ciclos de distintos objetos en una secuencia puede crear relación causal aparente. OCEL 2.0 (DATA-129) representa events, objects, eventTypes, objectTypes, relaciones E2O y O2O calificadas y atributos de objetos que cambian con tiempo; formatos JSON/XML/SQLite. No afirmar que un XES transformado recupera relaciones que nunca registró.
**FOI-OCEL-001 D6:** solicitud A1 contiene facturas I1 CLP6M e I2 CLP4M; movimiento único P1 CLP10M aplicado a ambas. Tres eventos E1 solicitud, E2 verificación de ambas, E3 recaudo. 4 objetos, 8 vínculos E2O, 2 vínculos O2O; comprobada unicidad/referencias en ejemplo, no validación schema OCEL. Si E3 se duplica por factura y se suma el importe del movimiento en cada fila, se obtiene CLP20M erróneos; total de movimiento único CLP10M. Para aplicación financiera usar registros de asignación por factura (6M+4M=10M) y reconciliar por payment_id; las relaciones OCEL no contienen por sí mismas importes de aplicación. Ejemplo JSON candidato en lab/FOI-OCEL-001.jsonocel; no importado en PM4Py. Posibles tipos FOI: cliente/cedente, deudor, grupo, solicitud, oferta, DTE, derecho, operación, instrucción, pago, aplicación, asiento, alerta. No diseño ER definitivo ni R06.

## 13. PM4Py: investigación técnica y ejercicio no ejecutado
PM4Py está documentado en Berti et al. (2023, DATA-131) y API (DATA-133). Permite leer XES, CSV vía pandas, BPMN/PNML, OCEL2, descubrir DFG/process tree/Petri net e inspeccionar alignments/token replay. PyPI consultado DATA-132 indica licencia AGPL-3.0-or-later y licencia comercial separada para entornos cerrados. Evaluar obligaciones por integración y distribución/red con asesoría/licencias antes de producto; no asumir que un repo público resuelve cumplimiento. No se selecciona herramienta de producción.
**Evidencia del bloqueo:** Python 3.13.5; importlib no encuentra pm4py. Intento pip install --target /tmp/foi_pm4py --no-deps --disable-pip-version-check --retries 0 --timeout 8 pm4py → ERROR No matching distribution found. No se ejecutaron algoritmos PM4Py, no se obtuvo versión instalada. No se modificó entorno productivo ni contrató servicios. Se conserva script candidato separado en lab/pm4py_example.py, sin afirmar que está probado. Usa los CSV limpios y compara modelo descubierto con muestras; evitar entrenar modelo con desviaciones y luego usarlo como control normativo. El ejemplo usa 90 casos sintéticos conformes como training pedagógico, 10 inyectados como contraste, no holdout estadísticamente válido; 5 variantes incluyen rework y desenlaces legítimos. Para evaluación real, segmentar temporalmente y comparar contra BPMN validado. Importación BPMN y convert_to_petri_net son pasos candidatos que requieren verificación semántica y de versión; no ejecutar operaciones.
Reproducción: entorno virtual local, elegir y fijar versión disponible, revisar licencia/dependencias, ejecutar script; guardar versión, output y excepciones, comparar resultados con lab independiente. OCEL2 read_ocel2_json requiere comprobar schema y soporte en versión. No confundir datos sintéticos con benchmarks.

## 14. Integración financiera: TDABC, riesgo, tesorería, ROI y comercial
Los casos D6 son independientes de PL-MASTER-001 (1000/mes), C1, A1/A2 y FOI-COM-FUNNEL-001. Reutilizamos convenciones de OLA1: F=10M, q=2%, desembolso 9,8M, deuda 7,84M, fondeo 12% 30/360, EL40k, externo12k, MC1 69.600, TDABC200 CLP/min. Recalcular: 200k−78.400−40k−12k=69.600. No sumar capacidad liberada y caja.
- **Rework:** 15 casos, demora registrada de 120 minutos cada uno → 1.800 minutos transcurridos acumulados (30 horas-caso, no horas-persona). Si se comprueba adicionalmente 6 min activos/caso, serían 90 min-recurso, valor TDABC18.000; sueldo ahorrado automático 0. No convertir la demora registrada en costo laboral de 360.000.
- **Controles:** 10 casos con flag de precedencia, nominal hipotético 100M y desembolsos 98M si efectivamente financiados; exposición no equivale a pérdida. EAD real requiere contrato/estado; no aplicar EL adicional sin cambio en PD/LGD/escenario. Por ejemplo PD sube 0,01 pp en esos 10, manteniendo EAD10M/LGD40% → EL incremental 4.000, no 100M de pérdida; no usar como tolerancia.
- **Margen:** 85 financiadas ×69.600 =5.916.000 de contribución esperada ilustrativa antes de costos comunes/comisiones adicionales, no ingreso, P&L real ni resultado cobrado. De ellas 75 sin flag, 10 con flag que requieren investigar. No tratar 10 flagged como aprobación correcta.
- **Liquidez:** 2 días de deuda outstanding adicional sobre deuda7,84M al12% →5.226,67/caso; 10 casos=52.266,67 solo si la demora prolonga deuda, no por espera preoriginación. Caso 010: si deuda vence y cobro se retrasa, brecha unitaria 7.930.400 con supuestos; no multiplicar sin fechas/recursos concurrentes.
- **Comercial:** funnel 010 200 leads, 54→70 operaciones, delta16, MC1 incremental1.113.600, comisión hipotética111.360 y neto852.240 después fijo150k; distinguir solicitud de lead y cliente. La minería puede identificar rework/abandono y tiempo por etapa, pero no probar que 16 operaciones adicionales provienen de eliminar espera. Probar demanda elegible, riesgo, fondos, capacidad restrictiva, costo de adquisición y causalidad. No usar datos de comisiones/empleo reales.
- **Innovación:** A1/A2 VAN recalculados en OLA1/009, no añadir ahorro de rework si mismo costo. Evaluar mejoras con ΔFC=ahorro evitable+contribución adicional−costo incremental−pérdidas incrementales, VAN descontado, control de calidad y contrafactual. En caso de liberar capacidad sin reducción presupuestaria o contribución adicional demostrada, flujo de caja de capacidad=0. No iniciar R04-D ni modelar colas.
| Hallazgo | Acción candidata | Evidencia para validar retorno |
|---|---|---|
| rework documental | mejorar completitud y seguimiento | tiempos activos medidos, errores, costo evitable |
| casos largos | separar espera cliente/área/fuente | trazas cerradas/abiertas, causa, cohorte |
| incumplimiento de precedencia | revisión de logs y control independiente | autorización, ID, evidencia y versión |
| múltiples ofertas | análisis por solicitud/oferta | persistencia, vencimiento, cliente, margen |
| pago no identificado | conciliación y aplicación por grano | movimiento único, importe, saldo |
Credyt es referencia corporativa externa previa (DATA-119), no entidad observada. No identificar problemas internos, no publicar información privada, no contactar empresas. Candidato Commercial Intelligence & Growth para R13, no módulo aprobado.

## 15. Evaluación profesional y ejercicios
1. ¿Por qué no se concatena BPI 2017 con BPI 2019? Distinta organización, grano, universo y contexto.  
2. ¿Por qué XES 1849-2023 no acredita que un archivo 2017 cumpla la revisión 2023? Norma vigente y versión histórica distintas.  
3. Calcular DFG total: 1130−100=1030. Si se eliminaran tres filas distintas por error, cambiaría cobertura; deduplicar por ID y contenido.  
4. Explicar exact-fit 90/100 y flag 10/85: denominadores y definición diferentes; no llamar fitness PM4Py ni fraude.  
5. ¿Puede un DFG demostrar concurrencia? No; necesita estructura de modelo y evidencia adicional. Dibujar places antes/después de join.  
6. Calcular costo TDABC de 15 reworks de 6 min =18.000; no sumar 30 horas-caso como costo de personal.  
7. Conciliar dos facturas 6M+4M con único pago10M; evitar 20M por aplanamiento.  
8. Caso de oferta expirada: registrar evento, liberar reserva según política, no desembolsar; no tratar rechazo válido como defecto.  
9. Diseñar estrategia de replay y holdout temporal para evaluar cambios de política y falsos flags; no ajustar reglas usando etiqueta futura.  
10. Defender caso B2B ante gerencia: separar evidencia de modelo, explicar limitaciones, proponer validación con autorización. R11 medirá competencia individual; no certificación aquí.

## 16. Research Quality Gate
| Gate | Resultado |
|---|---|
| Baseline y cuatro BPMN recuperados | comprobado |
| Fundamentos discovery/conformance/enhancement, XES, Petri, OCEL, PM4Py | desarrollado |
| Auditoría BPI metadatos | realizada; DOI/archivo/licencia bloqueados |
| Laboratorio D6 ejecutado | 100 casos, 1130 eventos limpios, 7 variantes, DFG, 90 trazas exactas, 10 flags |
| Integración BPMN | 15/15 pruebas estructurales; no XSD ni soundness formal |
| OCEL ejemplo | referencias comprobadas; schema/importación pendientes |
| Ejecución PM4Py | bloqueada por instalación; script candidato no probado |
| Modelos financieros | cálculos D5 sobre D6, límites explícitos |
| Validación empírica y datos D3 | pendiente |
| Publicación | comprobar commit y lectura |
| Aceptación | pendiente del responsable |
Gate **documental y laboratorio independiente entregado con reservas**: no PASS de minería empírica ni PM4Py. R04-C no demuestra aplicación desplegada, integración comercial, cumplimiento normativo, ahorro real ni adopción. R04-D no iniciada.

## 17. Bibliografía y registro de fuentes
Consulta 2026-11-30. Se conservan IDs previos; DATA-125/126 asignan identificadores a candidatos antes registrados sin ID; DATA-128 subconjunto. Referencias reutilizadas DATA-081, DATA-107 y DATA-119. Nuevas:
- **DATA-120 [D4].** IEEE Task Force on Process Mining. (s. f.). *Process mining manifesto*. https://tf-pm.org/resources/manifesto — Página oficial; tres tipos de minería y principios.
- **DATA-121 [D4].** van der Aalst, W. M. P. (2022). Process mining: A 360 degree overview. En W. M. P. van der Aalst & J. Carmona (Eds.), *Process mining handbook* (pp. 3–34). Springer. https://doi.org/10.1007/978-3-031-08848-3_1 — Capítulo; discovery, conformance y dimensiones de calidad.
- **DATA-122 [D4 estándar].** IEEE. (2023). *IEEE standard for eXtensible Event Stream (XES) for achieving interoperability in event logs and event streams* (IEEE Std 1849-2023). https://standards.ieee.org/ieee/1849/10907/ — Ficha activa; reemplaza 1849-2016; texto íntegro no consultado.
- **DATA-123 [D4].** Leemans, S. J. J., Fahland, D., & van der Aalst, W. M. P. (2013). Discovering block-structured process models from event logs: A constructive approach. En J. M. Colom & J. Desel (Eds.), *Application and theory of Petri nets and concurrency* (pp. 311–329). Springer. https://doi.org/10.1007/978-3-642-38697-8_17 — Ficha TU/e y resumen: Inductive Miner.
- **DATA-124 [D4].** Leemans, S. J. J., Fahland, D., & van der Aalst, W. M. P. (2018). Scalable process discovery and conformance checking. *Software & Systems Modeling, 17*, 599–631. https://doi.org/10.1007/s10270-016-0545-x — Artículo abierto.
- **DATA-125 [D3 candidato].** van Dongen, B. F. (2017). *BPI Challenge 2017* [Conjunto de datos]. 4TU.ResearchData. https://doi.org/10.4121/uuid:5f3067df-f10b-45da-b98b-86ae4c7a310b — DOI 403; catálogo https://research.tue.nl/p/en/datasets/bpi-challenge-2017 accesible; no bytes.
- **DATA-126 [D3 candidato].** van Dongen, B. F. (2019). *BPI Challenge 2019* [Conjunto de datos]. 4TU.ResearchData. https://doi.org/10.4121/uuid:d06aff4b-79f0-45e6-8ec8-e19730c248f1 — DOI 403; catálogo https://research.tue.nl/p/en/datasets/bpi-challenge-2019 accesible; no bytes.
- **DATA-127 [D4 institucional].** International Conference on Process Mining. (2019). *BPI Challenge 2019*. https://icpmconference.org/2019/icpm-2019/contests-challenges/bpi-challenge-2019/ — Descripción, casos/eventos, atributos y preguntas del dueño.
- **DATA-128 [D3 candidato].** van Dongen, B. F. (2021). *BPI Challenge 2017 – Offer log* [Conjunto de datos]. Eindhoven University of Technology. https://research.tue.nl/en/datasets/bpi-challenge-2017-offer-log-2/ — Subconjunto de ofertas con IDs persistentes; no sumar al principal.
- **DATA-129 [D4].** Berti, A., Koren, I., Adams, J. N., Park, G., Knopp, B., Graves, N., Rafiei, M., Liß, L., Tacke Genannt Unterberg, L., Zhang, Y., Schwanen, C., Pegoraro, M., & van der Aalst, W. M. P. (2024). *OCEL (Object-Centric Event Log) 2.0 specification* [Preprint]. arXiv. https://arxiv.org/abs/2403.01975 — Especificación y sitio https://www.ocel-standard.org/; versión técnica 2.0 2023.
- **DATA-130 [D4].** van der Aalst, W. M. P. (2023). Object-centric process mining: Unraveling the fabric of real processes. *Mathematics, 11*(12), 2691. https://doi.org/10.3390/math11122691 — Convergencia, divergencia, relaciones entre objetos.
- **DATA-131 [D4].** Berti, A., van Zelst, S., & Schuster, D. (2023). PM4Py: A process mining library for Python. *Software Impacts, 17*, 100556. https://doi.org/10.1016/j.simpa.2023.100556 — Referencia académica de biblioteca.
- **DATA-132 [D4 técnica/proveedor].** Process Intelligence Solutions. (s. f.). *PM4Py* [Software]. Python Package Index. https://pypi.org/project/pm4py/ — Consulta 2026-11-30: AGPL-3.0-or-later y licencia comercial separada; no paquete instalado.
- **DATA-133 [D4 técnica].** Process Intelligence Solutions. (s. f.). *PM4Py API reference*. https://github.com/process-intelligence-solutions/pm4py/blob/release/docs/source/api.rst — Funciones de lectura, discovery, replay, alignments y OCEL2.
- **DATA-134 [D4 catálogo].** National Library of Medicine. (s. f.). *BPI Challenge 2017*. Dataset Catalog. https://datasetcatalog.nlm.nih.gov/dataset?q=0000608636 — Derechos remiten a términos 4TU; no licencia efectiva verificada.
- **DATA-135 [D4 institucional].** IEEE Task Force on Process Mining. (s. f.). *Real-world XES event logs*. https://www.tf-pm.org/resources/xes-standard/about-xes/event-logs — Contexto y procedencia de registros BPI.
- **DATA-136 [D4 artículo].** Robust bottleneck prioritization from event logs under temporal shift: A Wasserstein–CVaR diagnostic framework. (2026). *Mathematics, 14*(21), 3947. https://www.mdpi.com/2227-7390/14/21/3947 — Tabla 1: tamaños publicados y población filtrada; autoría no transcrita, completar metadatos antes de bibliografía externa.
DATA-136 pendiente de completar autoría APA; se usa como contraste de tamaños, no como validación de archivo.

## 18. State Packet
- Identificador XEP-RESEARCH-011 · OLA2 · R04-C · V1.0 · 2026-11-30; rama main; baseline cdb7fa6566ca78205dff54c7c3e5be78348efbe7; SHA publicación se obtiene de historial (no autorreferencia).
- Estado: investigación/laboratorio D6 entregados con reservas de acceso/ejecución; aceptación pendiente. R04-A/B no aceptadas automáticamente.
- Fuentes DATA-120–136, D3 candidatos BPI, D4 literatura, D5 cálculo, D6 sintético, D7 licencia/bytes/calidad y datos internos; sin nuevos datos D1, no nuevos microdatos D3.
- Modelos FOI-PM-LAB-001 (CSV raw/clean, DFG, variantes y pruebas), FOI-OCEL-001 (ejemplo), 4 BPMN preservados, UNIT-FCT/TDABC/C2/A1/A2 referenciados sin sustituir. Resultados 100 casos, 1130 eventos, 90 conformes a proyección, 10 flags; costo capacidad18k supuesto, nominal flagged100M, no pérdida.
- Decisiones: herramienta independiente por bloqueo PM4Py, no reutilizar datos BPI hasta licencia confirmada; modelo a nivel solicitud permite reentrada; no confundir con instancia BPMN. No infraestructura/código producto. Próxima unidad XEP-RESEARCH-012 R04-D requiere autorización; no iniciar. R12 adquisición/QA pendiente, R13 decide MVP.
- Entregables: informe, lab, raw/clean CSV, resultados JSON, BPMN-CHECKS, OCEL JSON, PM4Py script candidato, índice, estado, catálogo, auditoría, baseline y reanudación. Avance documental 11/28 (39,2857%), OLA2 3/10, no desarrollo.
