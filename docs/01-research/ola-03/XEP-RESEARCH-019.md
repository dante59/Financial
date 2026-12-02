# XEP-RESEARCH-019 — R07-A | Automatización determinística aplicada a factoring, confirming y fintech B2B
**Versión:** 1.0 · **Fecha:** 2026-12-02 · **OLA:** 03 · **Estado:** entregado para revisión, aceptación pendiente.  
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1 · **Baseline:** main @ 6ebd01c2ccde3793f6d47f67eae499497e749440. Evidencia de laboratorio reconstruida y publicada en e2dc586569f03f91a94603b3a011f83199de9d2b.  
Autorización expresa R07-A e inicio controlado OLA3. No R07-B/C/D, R08/R09/R10, software de producto, Figma, infraestructura, cuentas, conectores operativos, pagos, crédito, cesiones o contacto. Configuración recomendada GPT-6.2 razonamiento muy alto; reservar Pro para auditorías críticas R07-D/R13; cuota desconocida.

## 1. Resumen ejecutivo
Automatizar tareas repetitivas mediante reglas explícitas y datos autorizados antes de modelos probabilísticos. Separar preparación administrativa, decisión financiera, autorización, ejecución y confirmación. RPA asiste interfaces legadas, REST comunica recursos, webhooks notifican hechos, workflow coordina actividades, orquestación gestiona dependencias/estado/reintentos, HITL conserva juicio y permisos. Se compararon n8n, Zapier, Make, RPA y orquestador durable, sin seleccionar proveedor. FOI-AUTO-LAB-001: 139/139 aserciones JS aisladas (127 primera ejecución y 12 regresiones; reconstrucción posterior reejecutó 139/139 con resultados equivalentes tras pérdida de objetos temporales de GitHub). 11 reglas, 20 casos de tabla, revisión versionada, inbox/outbox, dedup por evento y efecto, respuesta ambigua sin retry, 100 casos R04-C auditados. 7 KPI (6 AIM, OPS30), 184/21/109 mapeados. A1/A2 VAN6,865/6,419M y C3-HITL VAN6,383M, 27,2h/mes; sin ahorro salarial. A1 sin gasto externo evitable VAN−7,591M, mitad adopción0,601M, error operacional1%−1,808M. No impacto observado ni rentabilidad garantizada. OLA3 1/7, total19/28=67,8571% documental.

## 2. Continuidad y protocolo de evidencia
Leídos HEAD/árbol y 14 documentos canónicos: README, AGENTS, STATE, V2.1, RESUME, AUDIT, V1 reconstruido, CONTINUITY, índices OLA1/2, cierre OLA2, BASELINE, SOURCES, PRODUCT-VISION. Dependencias: catálogo KPI, mapa pipeline, modelo conceptual, BPMN-DATA-MAP, CSV R04-C, resultados PM/colas/BI/SQL/pipeline. Cuatro BPMN integrados mediante 109 nodos del mapa canónico, no validación XML/XSD. OLA1 8 fichas parciales, 0 originales íntegros, DATA001–049 incompletos. R06-B 42 SQLite y R06-C 96 JS son históricas, no nuevas ejecuciones. No sustituir fuentes originales.
D1 sin nuevos hechos Xepelin; D2 sin microdatos oficiales; D3 sin datos operacionales externos; D4 literatura/documentación y capacidades/condiciones proveedor observadas; D5 cálculos; D6 expedientes, actores, tiempos, costos, errores sintéticos; D7 requisitos, licencias aplicables, tiempos, comisiones, datos/permiso/infra, SLA y demanda desconocidos. No publicar información privada. 
23 nuevas referencias DATA259–281 y fuentes heredadas DATA248/249 (HTTP/OpenAPI), 247 (Kafka), 239–258. Consulta 2026-12-02: documentación HTML, fichas académicas y resúmenes, no revisión sistemática ni lectura íntegra de todos los artículos. Syed: resumen indexado y ficha de autores, apertura editorial falló. FAQ n8n actualizado 2026-10-06; enlace antiguo de licencia redirigió a página inexistente, se contrastó FAQ actual, no derecho comercial adjudicado. No provisionar servicios, no realizar acciones externas.

## 3. Determinismo, BPMN, DMN y reglas de negocio
Determinismo: con iguales entradas normalizadas, estado y contexto temporal explícitos y versión de política, igual resultado. No equivale a veracidad ni ausencia de error: dato incompleto, regla incorrecta, dependencia externa mutable o redondeo mal definido alteran calidad. Separar funciones puras de IO/side effects; evitar reloj implícito, aleatoriedad, estado oculto y orden no definido. Versionar reglas, contrato, vigencia, owner, evidencia y pruebas. 
BPMN define secuencia/roles/eventos/gateways; DMN complementa con lógica de decisiones (261), input data, Decision Requirements Diagram, business knowledge, decision tables y FEEL. Hit policies Unique (una regla), First (prioridad por orden), Any (coincidencias misma salida), Priority (prioridad explícita), Collect (agregación). El laboratorio usa first-match, fail-closed; no DMN ejecutable ni certificación. Evitar solapamiento y huecos; unknown distinto a false/0. Cada regla incluye ID, propósito, condición, tipo, precedencia, acción autorizada, reason code, versión, evidencia, control owner y tests. Revisar cambios por responsable independiente. 
Distinguir validación administrativa, cálculo determinístico, routing y decisión financiera. Expediente completo no equivale a crédito aprobado; factura aprobada por comprador no equivale a anticipo solicitado, aceptado o financiado. DDC, riesgo, oferta, reserva, cesión, pago y cierre requieren autoridad competente. No automatizar crédito ni pagos; sólo preparación/observación y cálculo en el laboratorio.
### L1 — FOI-RULE-V1
| ID | Gate | Resultado |
|---|---|---|
| R00 | Scope autenticado del fixture A, sólo D6 | DENY_SCOPE |
| R01 | Tipos/versión/esquema/moneda/importe válidos | HOLD_CONTRACT |
| R02 | Fuente completa y disponible | HOLD_SOURCE |
| R03 | Snapshot actual | HOLD_STALE |
| R04 | Sin conflicto de identidad | HOLD_CONFLICT |
| R05 | Documentos exigidos completos | HOLD_DOCUMENT |
| R06 | Referencia documental mock | HOLD_RIGHT |
| R07 | Consentimiento confirming de versión vigente | HOLD_CONSENT |
| R08 | Cartera conciliada | HOLD_RECON |
| R09 | Revisión administrativa prevista | REVIEW_REQUIRED |
| R10 | Todos controles técnicos satisfechos | READY_ADMIN |
Veinte casos positivos/negativos, prioridad de fallos simultáneos y replay determinístico. Ninguna salida aprueba crédito ni envía pago: ADMIN_ONLY. Booleanos requeridos no pueden ser null, importe entero CLP positivo seguro en fixture, esquema/versión conocidos. Referencia documental como flag D6, no validez jurídica real. No saltar bloqueo activando review. Revalidar política y fuente. RULES.json conserva casos/parches y resultados. 
### Método de selección
Inventariar AS-IS, frecuencia/variación, tiempo activo/espera, defectos/CTQ/COPQ y cuello (R04-A/D); simplificar antes de automatizar; estimar disponibilidad de datos/API, costo evitable, riesgo, excepciones y revisión. Candidatos: checklist, dedup, preparación de expediente, alertas internas, conciliación de lectura, cálculos. Alta criticidad: conservar autoridad humana y controles obligatorios. No acelerar tareas de bajo valor ni saltar cuello; no elegir MVP en R07-A.

## 4. RPA, APIs y selección de mecanismo
RPA opera interfaces de sistemas como usuario software (259–260); attended asiste persona, unattended ejecuta con identidad/entorno, hosted añade máquina gestionada (278). API autorizada y estable suele reducir fragilidad UI, no garantiza menor costo. RPA candidato si sistema legado carece de interfaz programática autorizada y tarea repetible. No eludir MFA/CAPTCHA/controles ni compartir credenciales. 
| Mecanismo | Ventaja | Riesgo/limitación | Uso candidato |
|---|---|---|---|
| Regla pura/SQL | exactitud y auditoría | política incorrecta | cálculo/validación |
| API autorizada | contrato estructurado | esquema, permisos y límites | lectura estado |
| Webhook | notificación oportuna | autenticidad, replay y orden | confirmación observada |
| RPA attended | asistencia a legado | fragilidad interfaz/sesión | borrador |
| RPA unattended | repetición/horario | licencia, máquina, permisos | extracción bajo autorización |
| Orquestador | coordinación y recuperación | costo y persistencia | tarea administrativa |
| Humano | juicio y responsabilidad | espera, costo y sesgo | excepción |
Diseño RPA: inventario y permiso; selectors semánticos, pre/postcondición, abortar UI inesperada, no inferir éxito por clic, versionar bot/app, evidencia sin secretos, identity/role, sandbox y pruebas de regresión. Ante respuesta incierta, detener/reconciliar, no repetir efecto. Costos de mantenimiento por cambio UI, licencias, máquinas, supervisión, indisponibilidad. No instalar ni probar RPA real. RPA/low-code no es necesariamente IA; ningún ML/LLM ejecutado.

## 5. REST, HTTP, contratos y seguridad básica
Fielding (262) define REST como estilo con client/server, stateless, cache explícita, interfaz uniforme, sistema en capas y code-on-demand opcional; HTTP+JSON no basta. Recursos/representaciones, mensajes autodescriptivos, semántica HTTP y versionado. OpenAPI3.1.1 DATA249 describe interfaz/schema/security/webhooks; JSON Schema no prueba autorización ni veracidad. 
GET/HEAD son safe según semántica; PUT/DELETE idempotentes en intención (RFC9110 DATA248), no garantía de efectos externos, logs o servidor real. POST crea/procesa según recurso, PATCH modificación parcial no necesariamente idempotente. Ejemplos conceptuales: GET estado autorizado; POST ticket administrativo con idempotency key contractual; If-Match/ETag para versión; 409/412 requieren revisión. Nunca borrar evidencia financiera mediante DELETE automático. 
Contrato candidato: request_id, scope derivado de identidad autenticada, resource_id/version, evidence, schema_version, timestamps/timezone, correlation_id, idempotency key y typed body, response outcome/reason/version/reference. Autorización por objeto, propiedad y función (280), no confiar en tenant/ID de usuario; mínimo privilegio/TLS, tamaños/límites, timeout, rate limit, backpressure/circuit breaker, validar responses no confiadas, evitar SSRF/egreso arbitrario, redactar logs, no PII/secretos. R06-C paginación, cobertura y control totals. No endpoints ni autenticación real; RLS/API y R08 pendientes.
### L4 — HTTP mock y ambigüedad
| Respuesta | Tratamiento de fixture |
|---|---|
| 2xx | OK técnico, no autorización financiera |
| 401/403 | detener, revisar permiso |
| 400/404 | error o no dato, no cero |
| 409 | revisión conflicto |
| 429/503/timeout GET/HEAD | retry acotado máximo3, backoff y Retry-After |
| POST sin garantía, timeout/429/500/503 | UNKNOWN_NO_RETRY |
GET simulado 429(Retry-After3),503,200 →3 intentos, esperas3/2s representadas sin dormir. 503 persistente agota3. POST ambiguo 1 intento; no red. Política real debe clasificar transporte y contrato, parsear Retry-After fecha/segundos, jitter, cap y deadline; no reintentar método no idempotente por defecto. 
Ticket administrativo externo de resultado incierto: fuente no completa → UNKNOWN_HOLD; cero/múltiples coincidencias o payload diferente → MANUAL_EXCEPTION; una coincidencia de identidad/carga → OBSERVED_ADMIN_TICKET. No recrear automáticamente. Para pago incierto sólo observar y conciliar mediante autoridad, nunca enviar/repetir pago ni compensación monetaria en esta investigación.

## 6. Webhooks, event-driven, idempotencia, inbox/outbox y saga
Polling consulta; webhook notifica; evento representa hecho y comando intención. ACK no significa efecto final. CloudEvents (263, borrador main 1.0.3-wip observado) define source/id/type/specversion, subject/time/schema; source+id identifica evento, no operationId. Separar scope, eventId, objeto/versión y efecto. Validar firma sobre bytes originales según contrato (ej. HMAC SHA256 GitHub264, comparación constant-time, secretos seguros/rotación), timestamp de entrega y protección replay, autenticación y autorización de fuente/tenant/tipo. No tratar vieja fecha económica como replay: tiempo de ocurrencia distinto de firma/entrega/conocimiento. Conservar historia y backfill versionado conforme R06-C. 
Idempotencia: clave transporte tenant/source/id y huella versionada de payload; clave negocio tenant/object/version/action y carga. Igual clave+igual carga: replay sin duplicar; igual clave+carga distinta: conflicto. Eventos distintos pueden producir mismo efecto, requiere segundo control. No dedup por importe ni asumir exactly-once distribuido. Fingerprint canónico del lab no hash criptográfico.
Inbox/outbox (265): una transacción local registra aceptación/estado y mensaje pendiente; relay posterior, pérdida de ACK puede repetir, sink idempotente. Persistir dedup y retención suficiente, checkpoint sólo tras commit, orden por partición/objeto, concurrencia, DLQ/lease/timeout, retries, observabilidad y reconciliación. Saga (266) coordina transacciones locales y compensaciones autorizadas, no rollback global; reverso de aplicación no es devolución bancaria. 
### L3 — entrega simulada
EV1 document.ready (A, D6, X1 v1, ref). Fallo antes de commit → estado unchanged; retry ACK_COMMITTED; replay ACK_DUPLICATE; mismo ID distinto payload EVENT_CONFLICT. EV2 ID diferente mismo efecto →2 inbox/1 outbox, una tarea administrativa. EV3 mismo efecto distinta ref → BUSINESS_KEY_CONFLICT; sink replay DUPLICATE_EFFECT y distinto payload EFFECT_CONFLICT. $0 efecto financiero. Firma inválida, otro tenant, schema desconocido, tipo payment.execute, ref faltante y firma vieja rechazados. Ocurrencia histórica0 con firma49/recepción50 aceptada y preservada. Veredicto firma/clock son mocks, no HMAC real; copy-on-write no transacción durable. No relay ni mark-sent reales, persistencia, broker, autenticación, concurrencia o red. Scope A único; la integración real requiere prueba multi-tenant.
### Orquestación
Workflow de negocio puede incluir ciclos, espera humana, señales y expiración; DAG adecuado a datos finitos. Orquestación central coordina dependencias, estados/retry y subflujos; coreografía distribuye eventos, mayor complejidad de trazabilidad. Estados RECEIVED→VALIDATED/HOLD→PENDING_REVIEW→REVIEWED_ADMIN→REGISTERED. Estado terminal técnico no terminal financiero. Run lógico vs attempt, correlación, versionado, deadlines, lease y revalidación; no sostener locks durante revisión. Motor durable como Temporal (279) documenta historial/replay, no garantiza efecto externo exactamente una vez. No adoptar ni instalar motor. DLQ con ID/reason/owner, no perder caso; distinguir fallo transitorio/permanente/ambiguo y escalamiento.

## 7. Human-in-the-loop y gestión de excepciones
HITL control explícito, human-on-the-loop supervisa y puede detener, human-in-command conserva autoridad sobre política. Maker prepara, checker independiente revisa, operador técnico no se convierte en decisor. Aprobación ligada a caso, versión, snapshot, regla, carga/importe/moneda, propósito, actor/rol/tenant, evidencia, motivo, expiración y acción permitida. PENDING, timeout, decline, permiso revocado, dato cambiado o evidencia inválida nunca autorizan. Revalidar en consumo, no prolongar plazo ni sustituir solicitud. No confundir reanudar workflow con permiso financiero. 
| Excepción | Owner candidato | Resultado |
|---|---|---|
| Documentación incompleta | Operaciones | HOLD_DOCUMENT |
| Conflicto de identidad | Datos/Control | HOLD_CONFLICT |
| Fuente ausente o retry agotado | Tecnología/Datos | HOLD_SOURCE |
| Aprobación vencida/cambio versión | Checker | HOLD_REVALIDATE |
| Consentimiento confirming no vigente | Comercial | HOLD_CONSENT |
| Conciliación incompleta | Tesorería/Control | HOLD_RECON |
| Resultado externo ambiguo | Operaciones/Control | UNKNOWN_HOLD |
Bitácora: exception_id, caso, origen, versión, timestamp, severidad, tipo retriable, dueño, plazo, intentos, evidencia, estado, resolución autorizada y revisión; dedup por episodio, no esconder backlog/censura. SLA sólo candidato. 
### L2 — revisión administrativa simulada
RV1/H01 v1, FOI-RULE-V1, maker-A y checker-A activos del mismo tenant, expiry20 unidades, decisión ACCEPT_ADMIN_PACKET con motivo. Una tarea administrativa, $0 efecto monetario. Rechazos: maker propio, rol incorrecto, revocado, otro tenant, expiry, versión o carga cambiada, política anterior, motivo vacío, APPROVE_CREDIT. Replay decisión exacta idempotente; misma ID carga diferente conflicto; otra decision ID sobre RV1 ya decidida rechazada; decline no registra ticket. Consumo por admin_service requiere request íntegro, decisión vigente y revalidación. 
QA inicial detectó posible reutilización de request reconstruido. Se enlazó fingerprint completo y revalidó expiración, tiempo posterior a decisión y checker vigente. Regresiones: expiry extendida, fingerprint cambiado, acción antes de decidir, revocación, expiry inválida, bloqueadas. También corregidos business key conflict y tiempo de entrega vs ocurrencia, y raíz positiva de TIR mitad adopción. 127 iniciales→139 finales. Después de perder árboles temporales de GitHub se reconstruyó el código y reejecutó 139/139; evidencia publicada en commit e2dc586569f03f91a94603b3a011f83199de9d2b. No autenticar personas reales; requiere request servidor inmutable, firma/roles, clock, persistencia y concurrencia reales. No se certifica segregación institucional.

## 8. n8n, Zapier, Make, RPA y alternativas code-first
Documentación consultada 2026-12-02. Sin suscripción, instalación, export workflows, prueba de vendor ni precio final. Comparar control de versiones, secretos, logs, export, permisos, residencia/retención, límites, SLA, portabilidad, mantenimiento y dependencia.
| Opción | Capacidades documentadas | Base de costo | Límite de control |
|---|---|---|---|
| n8n | Webhook test/prod (268), Wait (269), Error Trigger/workflow (267) | ejecuciones según plan (271); hosting/operación si self-host | Wait no acredita identidad ni revalidación; licencia |
| Zapier Classic | triggers/actions, Filter/Paths, replay (272), HITL (274/281) | tareas de acciones exitosas (273); plan/revisores | replay parcial no reejecuta ciertos Filter/Paths; decline/timeout puede continuar |
| Make | webhooks instant/scheduled, colas (275), incomplete executions (276) | créditos/operaciones (277) | incomplete deshabilitado por defecto; retry no garantiza idempotencia |
| Power Automate Desktop | attended/unattended/hosted (278) | licencias, máquinas, mantenimiento | sesión/UI/roles, no bot ejecutado |
| Código + motor opcional | reglas/SQL/API y workflow durable (279) | desarrollo, ejecución, observabilidad, soporte | control potencial, carga de operación; no garantía automática |
n8n FAQ (270, 6 oct2026): Community Edition SUL, distingue uso interno y ciertos servicios a clientes con condiciones; permitir que terceros creen/configuren workflows, hosting como servicio, white-label y features licenciadas puede exigir licencia comercial. No asumir self-host gratuito habilita SaaS/embedding; confirmar texto y caso con proveedor antes de OLA5/6; no interpretación jurídica final. Zapier artículos 1 dic2026 aplican Classic, no extrapolar a Next Gen; HITL premium, restricciones de plan/usuarios/loops, configuración fail-closed obligatoria en nuestro candidato; replay tiene límites. Make 1 operación no IA=1 crédito según docs, no precio ni equivalencia exacta por run. 
Ejemplo de consumo D6: 480 iniciales+24 replay completos=504 ejecuciones; si exactamente4 acciones exitosas facturables por ejecución, 2.016 tareas o 2.016 operaciones no IA si equivalentes a módulos. No factura; filtros/free steps/bundles/subflows/replay parcial cambian denominador. TCO=licencia+infra+API+observabilidad+seguridad+operación/revisión+soporte+incidentes+amortización/migración. No asumir cuota gratuita ni selección definitiva. 
Workflow conceptual n8n: Webhook→auth/contrato→precheck→switch→Wait/revisión autorizada→revalidación→ticket idempotente→registro, Error Trigger incidente. Zapier Classic: Trigger→Filter/Paths→lectura→HITL→comprobación de decisión/versión independiente→tarea; replay controlado. Make: Webhook→router→validación→excepción/incomplete→revisión→registro; secuencia por objeto si aplica. No configurar ninguna herramienta. No implementar R07-B/IA.

## 9. Integración BPMN y Process Mining (L5)
FOI-AUTO-BPMN-MAP-001: 109 nodos, 29/34/27/19, conserva modelo/nodo/tipo/nombre/entidades de R06-A; clasificación por IDs conocidos y tipo. No modificar XML ni convertir tareas humanas en tareas ejecutables.
| Modelo | Candidato determinístico | Frontera |
|---|---|---|
| 001 AS-IS factoring | captura, integridad, referencia y observación | DDC, riesgo, oferta, derecho, fondos, checker, cierre |
| 002 TO-BE factoring | precheck, enrutamiento, espera, gates | decisión, reserva y autorización; no pago |
| 003 confirming | unicidad, obligación, consentimiento vigente | programa/comprador/proveedor, anticipo voluntario, límite, checker |
| 004 cartera/cobranza | lectura saldo/vence, dedup, conciliación/alerta | aplicación, deterioro, disputa, cobranza y cierre autorizado |
Gateway consume resultado válido; fin de instancia no necesariamente cierre económico. 
Se releyó CSV limpio R04-C, parser restringido a fixture no entrecomillado. Por case y seq: 1.130 eventos,100 casos,85 funding_confirmed,75 con authorization registrada anterior y10 sin precedencia (ausente/invertida), OPS30 10/85=11,7647%. 15 sin confirmación fuera de denominador. No prueba fraude, pérdida ni validez de las otras75; no reejecutar PM4Py/OCEL. CASE-AUDIT.csv 100 filas. 
R06-C gate de originación bloqueado hasta snapshot corregido1000, publicación1; neto0 y bruto2,02M/4 excepciones BLOCKED_RECON. Movimientos7.069.600 +apertura20M=27.069.600 saldo. R06-A/B cobros14M=13,5M aplicado+0,5M pendiente, saldo1,5M, join24M erróneo. No aplicar dinero. R04-D DES SLA S1 71,694%, S2 92,257% de 60min prácticos; no comparar con 70/85=82,35% a180min corridos R04-C. TOC y C1/C2 independientes, capacidad ≠ ventas. No atribución causal de C2 (R05-B p=.0837, IC cruza0).

## 10. KPI, data governance y observabilidad
FOI-AUTO-KPI-MAP-001 preserva 184 IDs, fórmula, numerator/denominator, unit/grain, owners/frequency, familias, BI, SQL 20/24/140 y DQ8/176 previos; nuevo candidato workflow/frontera humana. 21 familias mapeadas, 7 ejemplos ejecutados, 177 diseño/evidencia previa. No implementar los 184. AIM incluye automatización sin IA. F21 diseño, no ML/LLM. No cambiar definiciones.
Cohorte D6 distinta de ROI:12 elegibles,10 tratados,4 directas,2 con revisión planificada,3 excepciones negocio pendientes y1 falla fuente escalada técnica;2 no tratados. 5 revisiones de negocio exigibles al corte,2 válidas,3 retenidas sin acción. 11 intentos; costo supuesto100/attempt +2.000 asignado +2×500 verificación =4.100.
| KPI | N/D | Resultado |
|---|---|---:|
| AIM01 adopción |10/12|83,33%|
| AIM02 straight-through técnico seguro |6/10 incluyendo revisiones previstas |60%|
| AIM03 excepciones |4/10, tres negocio y una técnica|40%|
| AIM24 revisión obligatoria |2/5 exigibles|40%|
| AIM30 costo por tarea válida |4.100/6|683,33 CLP/tarea|
| AIM33 éxito de tarea |6/10 exigibles tratadas|60%|
| OPS30 precedencia |10/85 confirmaciones del log anterior|11,76%|
AIM02 no autonomía financiera; separar directas4/10 y previstas2/10. AIM24 pendientes no equivale a violación de autorización, 3 bloqueadas. AIM03 excepción no defecto automáticamente. No declarar AIM28 cero institucional. Denominadores sin cobertura N/D; no promedio indebido. 
Observabilidad técnica y financiera: run lógico, attempt, version workflow/rule/contract, scope, case/event/source/correlation/trace, outcome técnico y negocio, excepción/review, tiempos ocurrido/conocido/procesado, retry, costo, cut/release. No PII/secretos, evitar cardinalidad de etiquetas. SLI/SLO/SLA distintos; p95, errores, backlog/edad, retry, costo/tarea, incidentes, calidad y conciliación. Alertas por episodio con owner, confirmación no cierre. Gate R06-C bloquea publicación si fuente inválida aun con run OK. R06-C capas raw/clean/curated y synthetic transversal; conservar evidencia, versionar y permitir restatement autorizado. DQ01–12, R06-B SQL y RLS pendientes; no desplegar.

## 11. Ingeniería financiera y TDABC/ROI (L6)
PL-MASTER-001: 1.000 operaciones/mes,800 estándar12min,200 complejas30min,24.000min prácticos,4,8M pool, tasa200/min,15.600 usados y8.400 ociosos, MC1 unitario69.600, resultado34,8M. Validado contra R06-C/R06-B, no NIIF ni ahorro salarial. 
XEP-FIN-INNOV-001 A1/A2: 800 elegibles estándar. A1 N480, I1,5M, activo8min, s1.500/caso (gasto externo evitable), v100, p=.001, L100k, F200k/mes. A2 N640, I3M, activo4min, s2.000,v200,p=.005,L100k,F350k. Ramp .5,.75,1...24. TEA15%; k=(1.15)^(1/12)-1=1,1714917% mensual. FC0=-I; FCt=N*a_t*(s-v-pL)-F; VAN=FC0+Σ FCt/(1+k)^t. ROI=(beneficio bruto-costos totales)/costos totales, incluye inversión, variables, fijos y pérdida esperada operacional. No confundir pL operacional con EL crédito. TIR positiva raíz con un cambio de signo y bracket [0,1], null si no existe positiva en bracket; no afirmar inexistencia general. Payback simple y descontado interpolados. Flujos fin mes; sin impuestos, inflación, rescate, capital trabajo ni costo contingente.
| Escenario | N | FC estable CLP | VAN24m CLP | ROI | Horas liberadas/mes |
|---|---:|---:|---:|---:|---:|
| A1 |480|424.000|6.865.138,68|96,20%|32|
| A2 |640|482.000|6.418.861,37|36,41%|85,33|
| C3-HITL |480|400.000|6.383.280,40|84,16%|27,2|
| A1 s=0 |480|−296.000|−7.590.609,58|−100%|32|
| A1 mitad N |240|112.000|600.981,10|12,86%|16|
| A1 p=1% |480|−8.000|−1.808.310,28|−9,88%|32|
A1/A2 TIR mensual22,6492/12,9073%, payback4,6415/7,5187m; C3 TIR21,4311%, payback4,875m; mitad N TIR3,9165%, payback15,4821m. A1 mínimo s para VAN0=787,639226/caso; C3=837,639226; A2=1.500,460376; mitad N=1.375,278452. Umbral p incremental A1 ≈.81236% manteniendo demás supuestos; 1% lo supera. ROI-FLOWS.csv contiene 6×25 flujos, resultados completos en JSON.
C3 hipotético, no mejora observada: A1 con 20%×480=96 verificaciones adicionales,3 min cada una en mismo pool, costo externo500 por revisión (distinto a mano de obra), v200 promedio, p baja supuestamente .001→.0005. Costo adicional48k/mes, disminución esperada pL24k, delta FC−24k, delta VAN−481.858,28. Horas liberadas=N(12−t−r*t_review)/60; A1 32h, C3 27,2h (1.632min), valor326.400 no caja. Pool uso13.680→13.968 min A1/C3,57%→58,2% utilización; costo fijo4,8M no cambia. Ahorro salarial0. Control obligatorio puede reducir VAN y no se elimina por ello. No probar eficacia de reducción de error con hipótesis. C1/C2/queue ROI independientes, no acumular. 
Sensibilidad demuestra sin s, aun con32h, VAN negativo; más adopción no implica ventas, requiere demanda, fondeo y control. Gasto externo evitable requiere evidencia real de contrato/precio y reducción efectiva. Costo proveedor real TCO por volumen/licencias, no tarifas simuladas. No predecir ingresos individuales.

## 12. Gobierno, evaluación de piloto y pruebas futuras
Inventario de automatización: ID, owner, propósito, proceso/versión, entradas/fuente/licencia/alcance, regla y permisos, criticidad, dependencia, costo, revisión, pruebas, release/log, incidentes, cambio, rollback y revalidación. Separar ambientes y roles, secretos, least privilege, stop/kill-switch, audit y recuperación. Antes de piloto: medir baseline activo/espera/costos/CTQ; revisar regla con dominio, casos negativos; sombra/read-only autorizada, comparar contra humano, discrepancias/beneficio, incertidumbre y riesgo; control independiente. No aprobar por promedio si un error crítico; no usar output automatizado como verdad. 
Pruebas futuras: auth/HMAC bytes/rotación/timestamp, BOLA/propiedad/función, multi-tenant, concurrencia/idempotencia/atomic outbox, crash/restore, deadlocks, RLS/API/cache/export, revocación, timeout, DLQ, backfill, logs/PII, proveedor sandbox, presupuesto/operación. PostgreSQL/CDC/RLS/concurrencia no ejecutados; BPI/licencias/PM4Py/BPMN/OCEL y originales OLA1 pendientes. R08/R09 normativa/seguridad integral no iniciadas.

## 13. Reproducibilidad y ejercicios
FOI-AUTO-LAB-001: lab.mjs usa archivos baseline OLA2, Node>=18 sin red. La función run se ejecutó en JS aislado. Primera versión127→139 con regresiones; GitHub rechazó el árbol no publicado y dejó de servirlo; reconstrucción de código y reejecución139/139, commit e2dc586569f03f91a94603b3a011f83199de9d2b. No se afirma que los bytes del borrador fueran recuperados ni ejecución CLI Node separada. Comparación canónica, no criptografía; aritmética numérica suficiente para fixture, no política monetaria general. 20 reglas-casos,100 auditorías,7 métricas,150 filas de flujo. 
Ejercicios resueltos: 1 required fields→reglas tipadas. 2 BPMN vs DMN→proceso/lógica. 3 completo≠aprobado. 4 confirming sin aceptación vigente→hold. 5 obligación≠anticipo. 6 API/RPA según permiso y estabilidad. 7 stateless no impide recurso persistente. 8 401 detener; GET429/503 retry acotado. 9 POST incierto no retry. 10 ACK no efecto. 11 event key vs business key. 12 conflicto de carga bloqueado. 13 hecho histórico con firma fresca, preservar fecha. 14 outbox requiere sink dedup. 15 saga no rollback bancario. 16 maker=checker denegar. 17 request expirado/modificado requiere revisión. 18 timeout no autoriza. 19 neto0/gross2,02M bloquea. 20 OPS30 10/85 no fraude. 21 AIM02 6/10 incluye2 revisiones previstas. 22 AIM24 2/5,3 retenidos. 23 costo4.100/6. 24 TDABC32h no caja. 25 sin s VAN negativo. 26 C3 −24k/mes por supuestos, control puede ser obligatorio. 27 Zapier replay parcial no reevaluación universal. 28 n8n Community licencia no universal. 29 504 ejecuciones/2016 acciones unidades diferentes. 30 MVP sólo R13.

## 14. Research Quality Gate
| Criterio | Resultado |
|---|---|
| Investigación académica/técnica | 23 fuentes nuevas; revisión focalizada |
| Reglas | 11 / 20 casos |
| HITL, idempotencia y HTTP | 139/139 aserciones JS globales, reejecutadas |
| PM y BPMN | 100 casos reauditorizados; 109 nodos candidatos |
| KPI/familias | 184/21 mapa,7 ejemplos,177 diseños/evidencia previa |
| TDABC y ROI | 6 escenarios, A1/A2 reconciliados |
| Proveedores/licencias | documentados; sin elección/cotización |
| Pruebas reales | RPA, HTTP, HMAC, DB/PG, orquestador, persistencia, concurrencia pendientes |
| Publicación | commit lab verificado; consolidación requiere HEAD/archivos |
| Aceptación | pendiente responsable |
Decisiones: reglas/prioridad, scope/roles/tiempos/costos mock, C3 hipotético, tratamiento HTTP conservador, clasificación BPMN y cobertura KPI. Correcciones: binding de request, checker activo y tiempo, business key conflict, firma vs ocurrencia, TIR mitad adopción. Limitaciones: JS aislado, no CLI separado, no auth/HMAC real, no servicios/infra, no garantía de persistencia, ACID, RLS o entrega, outbox sin relay, scope A único, parser CSV acotado, evidencia D6, no revisión sistemática. Primera consolidación GitHub falló 422 por árbol inválido; recuperación de blob falló 404. Main previo quedó intacto; código reconstruido, reejecutado y publicado en commit e2dc586569f03f91a94603b3a011f83199de9d2b. No aceptación automática ni avance R07-B.

## 15. Bibliografía APA 7
Consulta 2026-12-02. Referencias heredadas DATA248 RFC9110 y DATA249 OpenAPI3.1.1, DATA247 Kafka y R06-C; no duplicar numeración. Fuentes D4 y condiciones proveedor observadas.
- **DATA-259.** van der Aalst, W. M. P., Bichler, M., & Heinzl, A. (2018). Robotic process automation. *Business & Information Systems Engineering, 60*(4), 269–272. https://portal.fis.tum.de/en/publications/robotic-process-automation/ — Ficha editorial institucional; DOI 10.1007/s12599-018-0542-4.
- **DATA-260.** Syed, R., Suriadi, S., Adams, M., Bandara, W., Leemans, S. J. J., Ouyang, C., ter Hofstede, A. H. M., van de Weerd, I., Wynn, M. T., & Reijers, H. A. (2020). Robotic process automation: Contemporary themes and challenges. *Computers in Industry, 115*, 103162. https://doi.org/10.1016/j.compind.2019.103162 — Resumen indexado y ficha de autores; apertura editorial falló, no lectura íntegra.
- **DATA-261.** Object Management Group. (2024). *Decision Model and Notation (DMN), version 1.5*. https://www.omg.org/spec/DMN/1.5 — Ficha y descripción; no certificación DMN.
- **DATA-262.** Fielding, R. T. (2000). *Architectural styles and the design of network-based software architectures* [Tesis doctoral, University of California, Irvine]. Cap. 5. https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm — HTML, restricciones REST.
- **DATA-263.** Cloud Native Computing Foundation, CloudEvents Working Group. (s. f.). *CloudEvents specification* (rama main, 1.0.3-wip observada). https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md — Borrador, source/id y envelope; no conformidad.
- **DATA-264.** GitHub. (s. f.). *Validating webhook deliveries*. GitHub Docs. https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries — Ejemplo de HMAC sobre cuerpo original; no prueba criptográfica.
- **DATA-265.** Amazon Web Services. (s. f.-a). *Transactional outbox pattern*. AWS Prescriptive Guidance. https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html — Atomicidad local, consumidor idempotente.
- **DATA-266.** Amazon Web Services. (s. f.-b). *Saga patterns*. AWS Prescriptive Guidance. https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html — Continuación y compensación, no rollback bancario.
- **DATA-267.** n8n. (s. f.-a). *Handle errors gracefully*. n8n Docs. https://docs.n8n.io/build/flow-logic/handle-errors-gracefully.md — Error workflows y Error Trigger.
- **DATA-268.** n8n. (s. f.-b). *Webhook*. n8n Docs. https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/ — Trigger, test y producción.
- **DATA-269.** n8n. (s. f.-c). *Wait*. n8n Docs. https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/ — Pausa/reanudación.
- **DATA-270.** n8n. (2026, 6 de octubre). *Which license do I need for my use case?* n8n Help Center. https://support.n8n.io/article/can-i-use-your-license-for-my-use-case — FAQ actual; uso comercial según condiciones, enlace antiguo no disponible.
- **DATA-271.** n8n. (s. f.-d). *Plans and pricing*. https://n8n.io/pricing/ — Modelo de ejecuciones; proveedor, no cotización.
- **DATA-272.** Zapier. (2026, 1 de diciembre-a). *What is replay?* Zapier Help Center. https://help.zapier.com/hc/en-us/articles/19220226086797-What-is-replay — Classic Zaps, restricciones de replay.
- **DATA-273.** Zapier. (2026, 1 de diciembre-b). *How is task usage measured in Zapier?* Zapier Help Center. https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier — Classic Zaps, acciones exitosas.
- **DATA-274.** Zapier. (2026, 1 de diciembre-c). *Request approval to keep your workflow running with Human in the Loop*. Zapier Help Center. https://help.zapier.com/hc/en-us/articles/38731463206029-Request-approval-to-keep-your-workflow-running-with-Human-in-the-Loop — Restricciones de plan, usuario, loops.
- **DATA-275.** Make. (s. f.-a). *Webhooks*. Make Help Center. https://help.make.com/webhooks — Colas y triggers instant/scheduled.
- **DATA-276.** Make. (s. f.-b). *Incomplete executions*. Make Help Center. https://help.make.com/incomplete-executions — Opt-in y resolución manual/retry.
- **DATA-277.** Make. (s. f.-c). *Credits*. Make Help Center. https://help.make.com/credits — Créditos y operaciones no IA.
- **DATA-278.** Microsoft. (s. f.). *Types of Power Automate licenses*. Microsoft Learn. https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types — Attended/unattended/hosted.
- **DATA-279.** Temporal Technologies. (s. f.). *Temporal Workflow Execution overview*. Temporal Documentation. https://docs.temporal.io/workflow-execution — Workflow durable y replay.
- **DATA-280.** OWASP Foundation. (2023). *OWASP Top 10 API Security Risks – 2023*. https://api-security.owasp.org/editions/2023/en/0x11-t10/ — Autorización de objetos, propiedades, funciones.
- **DATA-281.** Zapier. (s. f.). *Special step run statuses in Human in the Loop actions*. Zapier Help Center. https://help.zapier.com/hc/en-us/articles/38838306755981-Special-step-run-statuses-in-Human-in-the-Loop-actions — Decline/timeout configurable; no fail-closed automático.

## 16. State Packet
- XEP-RESEARCH-019 · R07-A · OLA03 · V1.0 · 2026-12-02 · baseline 6ebd01c2ccde3793f6d47f67eae499497e749440; evidencia lab e2dc586569f03f91a94603b3a011f83199de9d2b; commit cierre en historial. Aceptación pendiente.
- OLA1 8 fichas parciales/0 originales; OLA2 10/10 entregadas/0 aceptadas; OLA3 1/7 entregada/0 aceptada; 19/28=67,8571% documental, no software.
- 139/139 JS aislado revalidado, 11 reglas/20 casos, HITL/admin-only, inbox/outbox/HTTP mock, no efectos financieros, 100 casos PM/85 confirmados/10 flags, 7 KPI, 184/21/109 mapas; A1/A2 VAN6,865/6,419M, C3 6,383M/27,2h, A1 sin s −7,591M, ahorro salarial0. DATA259–281, AUD112–125.
- Sin HTTP/HMAC/auth/RPA/vendor/DB/PG/CDC/RLS/concurrencia/CLI real, BPI/PM4Py/BPMN/OCEL formal pendientes, OLA1 fuentes incompletas, D7 datos institucionales. No app/infra/contacto/pagos/crédito/cesión. GitHub+Cloudflare+Supabase PostgreSQL futuros, MVP tras R13. OLA4/5/6 no iniciadas. Próxima propuesta 020 R07-B sólo autorización expresa.
