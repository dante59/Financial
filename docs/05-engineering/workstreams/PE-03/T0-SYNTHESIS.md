# FOI-PE-03-T0 — Data & PostgreSQL — síntesis reconciliada candidata v0.2

2026-12-04 | PE-03 → PE-00 | Issue #4 | PR #18 DRAFT  
BASE_SHA: 187fcc4ea6dc274d2a9870cc0c02aff51816befd. PREVIOUS_HEAD_SHA: a61c51ba77eb9b237eb1f3a7de1ac885851253af.  
G50 OWNER_ACCEPTED | G51 IN_PREPARATION | G52–G55/OLA6 BLOCKED. Estado documental: DRAFT_READY / REVIEW_REQUESTED; congelación BLOCKED. Dataset SPEC_ONLY / NOT_MATERIALIZED; PostgreSQL, RLS, concurrencia y runtime NOT_RUN. Sólo el propietario acepta entregables y gates.

## 1. Mandato, continuidad y fuentes exactas

Unidad de reconciliación autorizada por [G50](https://github.com/dante59/Financial/issues/1#issuecomment-7415938881), [DISPATCH-002](https://github.com/dante59/Financial/issues/1#issuecomment-7417696416), [asignación maestra](https://github.com/dante59/Financial/issues/1#issuecomment-7418331540) y [asignación PE-03](https://github.com/dante59/Financial/issues/4#issuecomment-7418336640). [CLAIM RECONCILIATION 7418452951](https://github.com/dante59/Financial/issues/4#issuecomment-7418452951). Se conserva el CLAIM inicial 7416331804 y la [v0.1 íntegra](https://github.com/dante59/Financial/blob/a61c51ba77eb9b237eb1f3a7de1ac885851253af/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md) en la historia. Misma rama draft/ola5-pe-03-t0, mismo PR y única ruta propia; ningún archivo SA se modifica.

Leídos HEAD, maestro/área, AGENTS.md, STATE.md v0.21.0, FOI-RESEARCH-MASTER-002 V2.1, AGENT-REGISTER, FOI-OLA05-PLAN y PE-00-G50-LAUNCH. Los estados históricos del registro no sustituyen las autorizaciones posteriores por comentario. Control vigente consultado: [PR #10 / PE-00-CONTROL-002](https://github.com/dante59/Financial/blob/a9c4a134a7646ab114b6b395e45d7a198abedf60/docs/05-engineering/PE-00-CONTROL-002.md).

| Insumo leído | PR y SHA exacto | Uso en esta revisión |
|---|---|---|
| SA-PE-07 | [#17](https://github.com/dante59/Financial/pull/17), dd2d6efc40bf20dd22d2b6786afdd4c8523f932f | ER, 48 conceptos, granos, familias y brechas GAP07 |
| SA-PE-08 nuevo | [#27](https://github.com/dante59/Financial/pull/27), fb417b48c9ebf3fb5231145c419905af300ee512 | Contrato CORE, manifiesto propuesto, controles CT08/DQ08, negativos Q08 e históricos separados |
| SA-PE-09 | [#21](https://github.com/dante59/Financial/pull/21), 4b57cf24e9d6701b44b812a624340ec7fd505853 | Integridad C01–10, autoridad/RLS y 26 casos PG09 futuros |
| SA-PE-05 | [#25](https://github.com/dante59/Financial/pull/25), 0c6e84350e9eadb0a86b7898de95fc441e8d9727 | Estados, episodios, GAP05-09, calendarios/cohortes y exigibilidad |
| SA-PE-06 | [#20](https://github.com/dante59/Financial/pull/20), 38d897bf6080a0b34659697c6f49373ffa114040 | SC06/RC06/EX06, costo mensual combinado R13 y puentes separados |
| SA-PE-20 | [#26](https://github.com/dante59/Financial/pull/26), ecfdbb88f29b381d01e27c0713517ca5be5cacd6 | AUTH20, REV20, autoridad privada y superficie directa |
| PE-02 inicial, histórico de esta revisión | [#14](https://github.com/dante59/Financial/pull/14), be30fdaf027044c95d262f1f44c655d7c597d5c1 | Lectura de partida; sustituida como recomendación vigente por la fila siguiente, sin borrar historia |
| PE-02 reconciliado, retorno consumido al cierre | [#14 / v0.3](https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md), 543f56ca3d5214436e39db636408c746151558c3 | DEC02-01–08: respaldo de dominio a grano, políticas D6, reconocimiento N/D, redondeo por versión y puentes CORE; revisión/decisión pendientes |
| PE-01 | [#28](https://github.com/dante59/Financial/pull/28), c9ed1788c33a2380c5b5e138da413b8d64af17ce | PRD01-D01–10, R01/AC03-01, tres vistas y políticas propuestas |
| SA-PE-13, secciones pertinentes | [#23](https://github.com/dante59/Financial/pull/23), c6ecc9b7228673d36d306c4b4104eaad1c21fad5 | ADR13, Data API directa y dependencias; recomendación condicionada, no arquitectura congelada |
| SA-PE-14, retorno consumido al cierre | [#29 / documento](https://github.com/dante59/Financial/blob/9eb9099654031bceacf83d302a08360a1104d799/docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md), 9eb9099654031bceacf83d302a08360a1104d799 | DEC14-01–05, AUTH14-ADMIT-v1, REV14, manifest/cursores/export y controles privados; 30 criterios NOT_RUN |

Fuentes históricas al BASE_SHA: [BASELINE](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/02-financial-models/BASELINE.md), [MODEL](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/data-model-lab/MODEL.md), DATA-CONTROLS del pipeline-lab, OLA04-CLOSE, XEP-RESEARCH-028/R13 y [TRACE-MAP](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/mvp-lab/TRACE-MAP.json); SOURCES/AUDIT en sus secciones R06/R12/R13. Recuperación documental, sin reejecución. Los pins #11/#12/#13 y protocolo #10 inicial de v0.1 permanecen en esa versión; este ledger identifica los insumos adicionales efectivamente consumidos.

## 2. Delta desde v0.1 y recomendaciones para decisión

| Tema | v0.1 | Reconciliación v0.2 y estado |
|---|---|---|
| Insumos PE-01/SA07/08/09 | Faltaban retornos; síntesis independiente | Documentos disponibles consumidos. Ya hay consolidación documental de los tres SA; falta revisión/ratificación, no su entrega |
| Puente caso–derecho–operación | Asociación genérica y atribución pendiente | E36 contextual para relación, E21 para asignación económica y puente de costos explícito; CORE concreta una cohorte sin universalizar sus cardinalidades |
| FIN03/06 | Posible evidencia E31 auxiliar | Recomendar N/D RECOGNITION_POLICY_OR_LEDGER_MISSING. F03 sigue diferida; no inventar asiento ni sustituir devengo por esperado/caja |
| Fixture | Integración pendiente, referencias históricas | FOI-M01-D6-CORE-08 como propuesta mínima SPEC_ONLY / NOT_MATERIALIZED; históricos H08 independientes, ningún checksum de datos creado |
| OPS03 y temporalidad | “Cierres únicos”; intervalo genérico | Proponer cierres de servicio por episodio; solicitud única auxiliar. Flujos (t0,t1], vigencias y duración [inicio,fin), cohortes explícitas |
| Costos y redondeo | Conflicto abierto general | CORE reconcilia costo atribuido/no atribuido/ocioso; R13 redondea costo mensual combinado. Cada contrato conserva su versión; residuos y precisión general pendientes |
| Autoridad y RLS | RLS tenant como esquema general | AUTH20/REV20 y fuentes autoritativas privadas; límites de RLS/metadatos. Proponer revisión a PostgreSQL directo, alineada con SA14 DEC14-01, porque no se acredita paridad de Data API |
| QA | Matriz futura e histórico | 27 cotejos aritméticos en memoria y conteo documental 32/11/30; no validación de dataset, aplicación, PostgreSQL ni seguridad |

Recomendaciones PE-03: adoptar como candidatos los granos/contexto de §3, CORE y sus expected de §5, las políticas D6 de §6 y la separación histórica de §8. Las propuestas de PE-01 PRD01-D01–04/D10 y la respuesta de dominio PE-02 DEC02-01–08 son compatibles con esta revisión; D06/D07/D09 delimitan memoria, export y autoridad en §9. D05 mantiene las 14 historias Must del M01 completo; D08 mantiene el objetivo de accesibilidad, sin evidencia de conformidad. Son RECOMMENDED_PENDING_REVIEW_AND_OWNER, no decisiones aceptadas ni cambios al catálogo histórico. PE02 #14 v0.3 y SA14 #29 se consumieron íntegros al cierre; sus retornos ya disponibles reemplazan ausencias, pero no equivalen a aceptación.

## 3. Modelo lógico: identidad, relaciones y publicación

M01 factoring Chile sintético, tres vistas V1 resumen, V2 caso/evidencia y V3 simulación. Las 48 entidades históricas son conceptos; las 21 familias no son 21 tablas. D6 propuesto, D5 derivado, D2/D4 contexto y D7 desconocido. Confirming/cartera y BPMN003/004 son referencias de lectura. Sin KYC/DTE/OCR, IA, scoring, pagos, cesiones o cobros operativos, microdatos privados ni integración real.

### 3.1 ER y contratos de grano

| Conceptos | Relación y grano candidato | Regla que evita pérdida o doble conteo |
|---|---|---|
| E01 perímetro; E02 parte/E04 rol | Contexto en todos los hechos; parte durable y rol por vigencia | Tenant y escenario en ambos extremos; rol histórico no inferido del rol actual |
| E07 solicitud → E08 expediente / E33 instancia | 1:N versiones de expediente y episodios de servicio | Solicitud durable, episodio y membresía de backlog son identidades distintas; un activo por solicitud/pool |
| E08 ↔ E09 documento | N:M mediante referencia a versión exacta | Un documento corregido crea versión; enlaces no crean documentos ni medidas |
| E10 factura → E11 derecho | 1:0..N derechos o tramos explícitos | No sumar nominal de factura, derecho y operación como tres activos |
| E07 ↔ E11/E20 | N:M mediante E36 tipado, rol y vigencia | Un enlace expresa relación, no atribución monetaria. No inferir por ID local, importe o tiempo próximo |
| E07 → E15/E17 → E18 | Decisión, oferta versionada y respuesta como hechos separados | Respuesta apunta a la oferta exacta; lectura de evidencia ficticia sin permiso de acción |
| E20 operación ↔ E11 | E21 asignación por operación/derecho/tramo y versión origen | Fracción/importe y vigencia explícitos; no financiar dos veces el mismo tramo |
| E20 → E22 → E23/E24 | Instrucciones, controles y movimientos confirmados 1:0..N | Intentos no son dinero; control registrado no prueba confirmación ni causalidad |
| E24 movimiento ↔ E11 | E25 aplicación identificada y firmada; reverso referencia aplicación original | Parcialidad, reverso y reaplicación conservan historia; no crean otro movimiento por sí mismos |
| E24 → E32 | Partida y revisión de conciliación; observaciones por fuente | Banco/libro pueden describir el mismo movimiento; no duplicarlo al unir observaciones |
| E34 evento ↔ objetos E35; E36 objeto–objeto | Evento durable, referencia y proyección de caso separados | Evento compartido se cuenta una vez; más proyecciones no multiplican flujo monetario |
| E37/E38/E39 | Pool/período, intervalo de trabajo, defecto/oportunidad y costo separados | Asignación económica a operación/cohorte explícita; COPQ incluido se etiqueta, no se descuenta otra vez |
| E40 flujos; E47 observación/E48 evidencia | Alternativa/mes/versión; observación con referencias N | No sumar alternativas, ratios, percentiles o snapshots; más evidencia no crea otra observación |

K durable = (tenant_id, scenario_id, id local). Revisión y versión de publicación son atributos distintos: dataset_version no reinventa la entidad. Las referencias incluyen tipo, contexto y revisión del extremo, con pertenencia compatible al manifiesto. La identidad natural por fuente y su canonicalization_version se fijan antes de deduplicar. Catálogos D4 globales sólo si son públicos/inmutables; nunca una FK global como atajo para hechos privados.

E26 EAD y E30 deuda se limitan a inputs de originación/versiones del cálculo esperado. EAD, PD, LGD, horizonte, fuente y supuestos deben acompañarse; ausencia o incompatibilidad produce N/D en el resultado dependiente. No ampliar F13 a cartera/riesgo, ECL regulatoria, score ni calibración; deuda residual no equivale automáticamente a EAD. E31/F03 no se materializa para rellenar FIN03/06.

### 3.2 Contexto reproducible y agregación

| Contexto | Contrato |
|---|---|
| Ámbito | Tenant, escenario, dataset/version, partición y manifiesto autorizados; selector del cliente no otorga permiso |
| Tiempo | occurred_at, available/known_at, recorded_at, ingested_at, fecha valor, fecha contable, vigencia y publicación conservan significado separado |
| Corte | Corte efectivo y de conocimiento, modo as-known/restated, cohorte y cobertura explícitos. Restatement crea versión y conserva la original; no autorización retroactiva |
| Dinero/unidad | CLP en CORE, entero escalado/decimal exacto, moneda/escala/fórmula/redondeo versionados; no float monetario ni compensar monedas |
| Dependencias | Schema, rule, formula, calendar, SLA y assumptions versions exactas; publicación requiere compatibilidad, no sólo nombres coincidentes |
| Observación | KPI/definition version, grano, numerador, denominador, unidad, dimensión, ventana/corte, estado y razón N/D |
| Lineage | Objeto/revisión → input/partición → regla/versión → observación → evidencia; hash de bytes sólo cuando existan |
| Agregación | Preagregar cada hecho en su grano y después comparar/agrupar contextos compatibles. Prohibido sumar dinero mediante join evento × movimiento × aplicación |

Los flujos de entrada/salida usan W=(t0,t1] y snapshots al corte incluyen lo conocido/efectivo según el modo declarado. Vigencias y tramos de duración usan [inicio,fin), sin doble cobro en el borde. No cambiar únicamente un filtro: el balance, apertura, cierre, cohorte y expected deben versionarse juntos. Una lectura/paginación/export fija manifiesto, pero revalida autoridad en cada petición; inmutabilidad de datos no congela permisos.

## 4. Cobertura 32 KPI / 11 familias / 30 nodos: conceptual, no implementada

Familias seleccionadas: F01, F02, F04, F05, F06, F08, F10, F11, F12, F15 y F19. Diez familias y 152 KPI adicionales permanecen diferidos. F08 aporta decisión/oferta/respuesta sin crear KPI. FIN03/06 conservan familia histórica F03 aunque sus IDs estén seleccionados; no reasignarlos a F05/F02 para eludir N/D.

Prefijo completo FOI-KPI-. E = expected de CORE, D5_FROM_D6_PROPOSED / NOT_RUN. H = oráculo histórico separado y no reejecutado. N = N/D propuesto. Todas las disponibilidades requieren ratificación semántica y cobertura.

| KPI | Familia histórica y grano | Disponibilidad propuesta |
|---|---|---|
| FIN-01 | F01; asignaciones de origen | E 1.500.000 CLP; 2 operaciones distintas |
| FIN-03 | F03; reconocimiento por período | N RECOGNITION_POLICY_OR_LEDGER_MISSING |
| FIN-06 | F03; fondeo reconocido por período | N mismo motivo; 11.760 esperado no es devengo |
| FIN-07 | F01 + inputs F13/F04 acotados; operación/cohorte | E MC1 10.440 CLP |
| FIN-11 | F01/F04; operación/cohorte | E MC2 4.440 CLP |
| FIN-12 | F05/F01/F04; miniperímetro mensual declarado | E −2.560 CLP esperado, no P&L NIIF |
| FIN-17 | F01/F04; misma cohorte de 2 operaciones | E 3.900 CLP/operación |
| FIN-18 | F04/F01; costo suministrado/cohorte | E 6.900 CLP/operación |
| FIN-21 | F06; iniciativa/mes/versión | H FC de H08-R13; no flujo de CORE |
| FIN-22 | F06; alternativa/horizonte | H VAN R13 y alternativas separadas |
| FIN-24 | F06; alternativa/horizonte | H ROI R13, ratio y porcentaje distinguidos |
| FIN-25 | F06; recuperación acumulada | H payback R13; cero beneficio N/D |
| OPS-01 | F10; primera recepción de solicitud/pool/ventana | E 5; C00 es apertura anterior |
| OPS-03 | F10; episodio/pool/período/días prácticos | E 2/21 cierres de servicio por día, pendiente GAP05-09 |
| OPS-04 | F11; snapshot pool/corte | E 3; no sumar snapshots |
| OPS-08 | F10; solicitudes cerradas/cohorte/calendario | E P50 [30,60] = 45 min prácticos |
| OPS-09 | F10; misma cohorte/percentil definido | E P90 = 57 min prácticos, método de interpolación explícito |
| OPS-11 | F10; recepción mensual/SLA/cohorte madura | E 2/4 = 50%; no usar seis casos como denominador |
| OPS-12 | F11; backlog activo/corte/SLA | E 100×2/3%; abierto al deadline exacto aún no vencido |
| OPS-16 | F04; recurso/pool/período | E 100×50/60% utilización; no denominador 8.400 de calendario |
| OPS-18 | F04; costo/capacidad suministrada | E 200 CLP/min |
| OPS-23 | F12; caso/etapa/CTQ/cohorte madura | E 1/2 primera pasada; cuatro casos sin evaluar |
| OPS-24 | F10; solicitud evaluada/cohorte | E 1/2 con rework por defecto; no número de tareas |
| OPS-27 | F04/F12; causa/centro/período | E COPQ 1.200 CLP, incluido en TDABC |
| OPS-30 | F10/F12; confirmación/control/precedencia | E 0/2 = 0% de flags bajo evidencia D6 supuesta; no seguridad probada |
| OPS-33 | F15; movimiento/cohorte fecha valor/política | E 4/4 exigibles MATCH = 100%; histórica sin fechas N/D |
| TEC-14 | F19; BUSINESS_EVENT/CORE10 | E 230/230 campos aplicables; no completitud universal |
| TEC-15 | F19; entregas del stream/lote | E 0/23 duplicados en CORE; adversarial separado §7 |
| TEC-16 | F19; entregas del stream/lote | E 0/23 cuarentena en CORE; observado NOT_RUN |
| TEC-17 | F19; universo de relaciones declarado | E 147/147; otros FK críticos siguen bloqueantes |
| TEC-20 | F15/F02/F19; fuente/destino/moneda/corte | E abs(−120.000−(−120.000))=0; bruto de diferencias 0, cuatro partidas MATCH |
| TEC-21 | F19/F12; evento/control con evidencia requerida | E 23/23 referencias compatibles; no autentica actores reales |

Los 30 nodos se identifican por (model_id, model_version, node_id), con event_id separado. BPMN001: Node_s,b,ret,ex,eb,eu,cl,ef (8); BPMN002: Node_s,b,ret,ex,ec,eb,eu,cl,ef (9); BPMN003: Node_e2,e4,e5,e6,c2,end (6); BPMN004: Node_c,e1,e2,e3,f,e4,end (7); el prefijo Node_ aplica a cada sufijo. Son 17 referencias factoring y 13 referencias 003/004. Un gateway no obliga a inventar evento. Los 23 eventos propuestos no acreditan cobertura ejecutable de 30 nodos; no BPMN/OCEL/PM4Py implementado.

## 5. CORE D6: manifiesto, puentes y expected

### 5.1 Estado del contrato

| Campo | Valor o exigencia |
|---|---|
| Dataset/versión/partición | FOI-M01-D6-CORE-08 / 0.1-PROPOSED / P08-CORE |
| Contexto | Tenant A, escenario A-BASE, CLP, factoring ficticio |
| Manifiesto lógico | MAN08-CORE-0.1, SPEC_ONLY / NOT_MATERIALIZED |
| Procedencia | Tablas D6-PROPOSED; resultados D5_FROM_D6_PROPOSED; no valores observados de software |
| Método | Especificación manual; seed=N/A, generator_commit=NOT_CREATED |
| Archivos físicos | Bytes, codificación física, byte_count y SHA256 de fixture = NOT_CREATED |
| Versiones propuestas | SCHEMA08-0.1, DQ08-0.1, UE08-0.1; versiones de dominio/calendario explícitas, aún candidatas |
| Ventana/cortes | (2026-11-01T00:00Z,2026-12-01T00:00Z]; corte efectivo y conocimiento 2026-12-01T00:00Z |
| Cobertura | Casos/originaciones del miniperímetro completos por hipótesis; movimientos de originación/cobro solamente, sin tesorería total ni ledger |
| Observación/QA | expected declarados por SA08; observed=NOT_RUN, qa_status=NOT_RUN; revisión independiente pendiente |

El hash Git de este Markdown acredita una versión documental, nunca los bytes de un dataset inexistente. No se ha creado seed, CSV, generador, archivo de filas, manifiesto físico o evidencia binaria. Antes de publicar datos en un gate posterior deberán existir serialización/canonicalización, escalas, conteos por capa/grano, hashes de archivos reales, input pins, lineage, expected independientes y disposiciones completas. No fabricar una semilla a posteriori.

### 5.2 Relaciones concretadas por la cohorte

CORE declara 6 solicitudes y 6 episodios iniciales, 7 versiones de expediente y 3 versiones de documento; 3 facturas/3 derechos; 2 operaciones/3 E21; 2 instrucciones; 2 controles de autorización y 2 evaluaciones CTQ; 2 decisiones/2 ofertas/2 respuestas. Esos subgranos no se suman como unidades económicas equivalentes.

AL01 vincula C01/O01/R01 por 600.000; AL02 C01/O01/R02 por 400.000; AL03 C02/O02/R03 por 500.000, cada fracción 1. Son 5 E36 (3 caso–derecho, 2 caso–operación). La correspondencia 1 factura:1 derecho y 1 caso:1 operación es propia de esta muestra, no restricción universal del ER.

Los 4 movimientos son M01 −980.000, M02 −490.000, M03 +900.000 y M04 +450.000. Las 8 observaciones BANK08/BOOK08 conforman 4 partidas, no 8 movimientos. CTRL01/02 autorizan las versiones de INS01/02 y su relación causal antecede a M01/02; timestamps iguales o roles ficticios por sí solos nunca acreditarían autorización.

| Aplicación | Movimiento/derecho | CLP firmados | Regla |
|---|---|---:|---|
| AP01 | M03/R01 | +600.000 | Aplicación inicial |
| AP02 | M03/R02 | +250.000 | Parcial |
| AP03 | M04/R02 | +100.000 | Completa parte del saldo |
| AP04 | M04/R03 | +350.000 | Aplicación inicial |
| AP05 | M04/R03 | −50.000 | Reverso parcial de AP04 |
| AP06 | M04/R03 | +50.000 | Reaplicación posterior; no nuevo movimiento |

M04 se proyecta a dos casos, pero sus 450.000 se distribuyen por E25; no son 450.000 por caso. Después del reverso, AP04 conserva capacidad reversible restante 300.000; AP06 no restaura la capacidad original de reverso de AP04.

BUSINESS_EVENT contiene 23 eventos, 22 dentro W y EV01 anterior para apertura. Los 59 E35 incluyen 24 proyecciones de caso porque EV17 es compartido; no se agrega una referencia para repetir el objeto primario. Hay 23 referencias lógicas EVID08, sin archivos creados. Siete intervalos E38 separados registran 50 minutos; materializarlos como lifecycle events exigiría otro stream/manifiesto, sin inflar silenciosamente los 23 eventos.

### 5.3 Controles aritméticos documentales

Los expected de SA08 CT08-01–16 conservan su estado NOT_RUN. PE-03 cotejó en memoria 27 igualdades y sumas extraídas de las tablas escritas; todas coinciden. Este cotejo no inspecciona filas materializadas, no ejecuta fórmulas de producto, no comprueba permisos y no valida el dataset. Los puentes siguientes permiten revisar las cifras sin asumir un resultado de aplicación.

| Magnitud/puente | Expected contractual | Interpretación y límite |
|---|---|---|
| Nominal | 600.000 + 400.000 + 500.000 = 1.500.000 | Suma E21 una vez |
| Cobros/aplicaciones | 1.350.000 = 1.300.000 neto aplicado + 50.000 no aplicado | M03: 850.000/50.000; M04: 450.000/0 |
| Derechos | 1.500.000 = 1.300.000 aplicado + 200.000 residual | R01 residual 0; R02 50.000; R03 150.000 |
| Signos de aplicación | Positivos 1.350.000 − reverso 50.000 = 1.300.000 | No se inventa quinto movimiento |
| Flujo monetario parcial | −1.470.000 + 1.350.000 = −120.000; absolutos 2.820.000 | No saldo de tesorería ni beneficio; absoluto del flujo no es diferencia bruta de conciliación |
| Conciliación | Fuente y destino −120.000; neta 0, diferencias absolutas por partida 0 | 4 MATCH, sólo con ambas coberturas completas declaradas |
| MC1 esperado | 30.000 − 11.760 − 6.000 − 1.800 = 10.440 | Ingreso contractual, fondeo esperado, EL gerencial y variable externo; no devengo |
| MC1 por operación | O01 6.960; O02 3.480 | Deuda 784.000/392.000; CF 7.840/3.920; EL 4.000/2.000 |
| Trabajo/capacidad | 50 = 30 atribuidos + 20 no atribuidos; 60 = 50 usados + 10 ociosos | Siete intervalos no solapados bajo la especificación; no prueba de carga |
| Costo suministrado | 12.000 = 6.000 atribuidos + 4.000 no atribuidos + 2.000 ociosos | Pool 60 min a 200 CLP/min; no salario ahorrado |
| MC2 | 10.440 − 6.000 = 4.440 | O01 4.560; O02 −120 permitido |
| Resultado, puente completo | 10.440 − 12.000 − 1.000 = −2.560 | Todo costo de capacidad y otros fijos |
| Resultado, puente desde MC2 | 4.440 − 4.000 − 2.000 − 1.000 = −2.560 | No perder trabajo de casos sin originación |
| COPQ | W02R 6 min × 200 = 1.200 | Incluido en los 6.000 atribuidos; no segunda deducción; externo 0 sólo por cobertura supuesta |
| Costos medios | FIN17 (1.800+6.000)/2=3.900; FIN18 (1.800+12.000)/2=6.900 | Misma cohorte de 2 operaciones |
| Backlog | B0 1 + A 5 + R 0 + T 0 − C 2 − X 1 = Bf 3 | Abiertos C00/C03/C04; cancelación C05 es X |
| Universo TEC14 | 23 × 10 = 230 | Sólo BUSINESS_EVENT/CORE10; otros required siguen críticos |
| Universo TEC17 | E21 3×2=6; E25 6×2+reverso1=13; E35 59×2=118; E36 5×2=10; total 147 | Extremos tipados/contextuales/versionados; no añadir otros FK sólo al numerador |
| Evidencia | 23 eventos / 23 referencias requeridas | Compatibilidad D6 supuesta, no verificación real de actores |

Los 10 campos TEC14 son tenant_id, scenario_id, dataset_version, partition_id, event_id, source_system, source_event_id, occurred_at, known_at y primary_object_id. Los controles de actor, autorización, versión, causalidad y cualquier otra FK crítica no se excusan por estar fuera de este denominador. Ratios y percentiles se recomputan desde población/numerador/denominador, no desde promedios de tarjetas.

## 6. Calendarios, estados, ventanas y GAP05-09

### 6.1 Políticas recomendadas, todavía candidatas

CAL08-UTC-001 concreta CAL05-400-v1 con offset UTC fijo +00:00, lunes–viernes sin feriados, ventanas 09:00–12:20 y 13:20–16:40. Noviembre 2026 abre 2–6, 9–13, 16–20, 23–27 y 30: 21 días × 400 = 8.400 minutos de calendario; además incluye 30 de octubre y 1 de diciembre para los bordes. No representa zona America/Santiago ni calendario legal/empresarial chileno. Los 60 minutos suministrados del recurso POOL08 son otra magnitud.

| Política/medida | Recomendación y cohorte | Borde o exclusión |
|---|---|---|
| SLA05-P60-v1 | Deadline a 60 min prácticos desde primera recepción; no pausa por estado ni reinicio por reapertura | Cierre válido a deadline cumple; cancelación madura no éxito |
| OPS11 | Cohorte C01–C05 recibida por primera vez en W; maduros C01/C02/C03/C05, éxitos C01/C02 | C00 fuera cohorte; C04 deadline 1 dic 09:30 inmaduro; 2/4 |
| OPS12 | Backlog al corte C00/C03/C04; vencidos C00/C03 | Vencido si deadline < corte. Abierto con deadline = corte es SLA exigible sin éxito, aún no backlog vencido |
| OPS08/09 | Cierres válidos de cohorte definida, [30,60] min prácticos | P50 45/P90 57 según método explícito; no mezclar espera, trabajo activo y tiempo corrido |
| Q05-400-v1 | Madurez de 400 min prácticos desde primera evaluación CTQ de etapa | QEV01/QEV02 maduras; 1 primera pasada, 1 caso con defecto/rework; 4 no evaluados |
| RECON05-T1-v1 | Cierre del primer día práctico estrictamente posterior a fecha valor | M01/M02 vencen 3 nov 16:40; M03/M04 30 nov 16:40; 4 exigibles al corte |
| OPS33 | Unión identificada de movimientos observados, cobertura de ambas fuentes y exigibilidad conocida | Resolución posterior al due pero antes del corte puede contar MATCH con resolved_late; no confundir con SLA de conciliación puntual |

Un caso CLOSED_VALID cierra el servicio de originación, no liquida automáticamente el derecho. CLOSED_VALID y REJECTED_VALID forman C; CANCELLED_VALID/EXPIRED_VALID son X, disjuntos. Cierre inválido no sale del backlog. Rework mientras sigue activo no es reapertura; corregir un cierre inválido exige proyección restated, no inventar un nuevo servicio. CTQ y controles de autorización son subtipos diferentes. Un defecto puede generar varias tareas; OPS24 cuenta casos elegibles, y FPY no es necesariamente 1−rework.

### 6.2 Resolución propuesta de la discrepancia

GAP05-09 tiene propuesta alineada entre SA05, SA07/08 y PE-01 PRD01-D01: **OPS03 = “Cierres de servicio por día” a grano episodio/instancia, pool y período**. Las solicitudes únicas con algún cierre son auxiliar distinto; las actualmente resueltas al corte son otro estado distinto. OPS01 conserva primeras recepciones únicas de solicitud. El balance usa entradas/reentradas y cierres de episodios, sin multiplicar membresías activas.

Ejemplo documental adversarial: una solicitud Q en dos días recibe y cierra E1, se reabre y cierra E2. A=1, R=1, C=2, B0=Bf=0; OPS03=2/2=1 cierre de servicio/día. Solicitudes únicas con cierre=1, tasa auxiliar=1/2; no sustituir C por 1, pues produciría backlog falso 1. CORE base tiene 2 episodios cerrados y 2 solicitudes únicas, por lo que no detecta esta diferencia; Q08-16 exige reabrir/cerrar C01 y observar C=3 frente a únicas=2, sin alterar Bf=3.

La reapertura válida conserva el deadline original y usa el último cierre válido para cumplimiento; no mejora artificialmente SLA por reinicio del reloj. Duplicar el terminal del mismo episodio no crea otro cierre. Las transferencias se tipan con extremos/pool y compensación, sin contar una solicitud dos veces dentro del pool.

Estado: RECOMMENDED_PENDING_REVIEW_AND_OWNER; GAP05-09 no se declara cerrado. PE-02 ya respalda definición/versionado y políticas mediante DEC02-01/02 de #14 v0.3; PE-01 propone R01/AC03-01 coherentes; PE-04/06 consumen etiquetas/poblaciones; PE-07/SA21 revisan independientemente y el propietario decide. No se modifica el catálogo ni el histórico desde esta ruta.

## 7. Integridad, lineage, cuarentena y variantes

Consolidación de C01–10 de SA09 y DQ08-01–12: claves/contexto/revisiones; identidad durable frente a dataset; reverso referenciado; idempotencia; causalidad; tiempo conocido/efectivo; dinero exacto; restricciones entre filas; observaciones; publicación reproducible. La integridad referencial tipada y el permiso son controles distintos: que un ID exista no autoriza leerlo.

Futuro flujo: envelope autorizado → raw D6 inmutable → clean con disposición explícita → integridad/cobertura entre filas → curated D5 → manifiesto revisado → publicación atómica autorizada. Mantener raw separado y trazable, sin borrar el conflicto ni publicar el subconjunto aparentemente bueno cuando cambia la cobertura. Cada entrega tiene disposición; cada medida conserva referencias a entrada/revisión/regla/output. No escribir un dato privado accidental en raw o cuarentena públicos: se rechaza sin copiar el contenido; sólo metadata mínima de incidencia admisible.

| Variante separada de CORE positivo | Expected de contrato / bloqueo |
|---|---|
| P08-ISO-B / P08-ISO-S | Tenant B con IDs locales iguales y nominal 3.000.000; A-ALT 4.500.000. No mezclar con A-BASE 1.500.000 ni mostrar total 9.000.000 |
| Replay idéntico de evento | Raw 24, clean 23, duplicado 1; mismo efecto lógico |
| Mismo event_id, payload incompatible | Raw 24, clean 22, cuarentena 2; ambas versiones conflictivas retiradas. Sin first/last-wins |
| Duplicado de EV17→C01 | No nuevo evento, nominal, aplicación o costo; referencia duplicada señalada |
| FK ajena/huérfana o revisión/manifest incompatible | Rechazo/bloqueo del ámbito; no reparar por ID desnudo ni filtrar después de recuperar datos ajenos |
| AP07 M03→R02 +100.000 | Excede disponible 50.000 y residual 50.000: bloqueo atómico. No tolerancia VAN para dinero descuadrado |
| Reverso excedente o sin original | Bloqueo; AP04 sólo tiene 300.000 reversible restante; reaplicar no reinicia ese límite |
| Autorización/causalidad faltante | Flag OPS30 1/2 bajo mutación; no validación ni cierre autorizado por ese porcentaje |
| Fechas, calendario, EAD/PD/LGD/horizonte/fuente o evidencia incompletos | N/D afectado y razón; cero requiere cobertura demostrada |
| Reapertura/cierre y terminal duplicado | Q08-16 distingue episodio de solicitud; un mismo terminal no suma dos veces |
| Ventana, late arrival o nueva publicación | As-known preservado, restated versionado; página/export fija manifest o aborta, nunca mezcla versiones |
| Intervalos de recurso solapados | Pesos/atribución válidos explícitos o bloqueo; no sumar capacidad físicamente imposible |
| Fuente de conciliación ausente | Cobertura incompleta → N/D; nueve partidas históricas sin fecha valor/política tampoco acreditan OPS33 |
| Diferencias compensadas +100/−100 | TEC20 neto 0, diferencia bruta 200 y dos excepciones visibles; no falso MATCH global |
| Revocación o autoridad no disponible | DENY/error seguro de autoridad; no confundir con N/D financiero ni servir última versión con permiso vencido |

Lote adversarial DQ distinto: 7 entregas = 2 aceptadas (V1,V3) + 1 replay + 3 cuarentena (ambas V2 conflictivas y BAD sin occurred_at) + 1 fuera del ámbito. Para A son 6 entregas: TEC15=1/6 y TEC16=3/6; faltan registros del universo esperado (2 únicos aceptados frente a 3), por lo que publicación bloqueada. Los 7 son conteo del envelope administrativo, no dato que se revela a A sobre B. No usar este lote para cambiar denominadores positivos de CORE.

Si una nueva publicación falla, sólo puede mostrarse la última válida con fecha/estado obsoleto explícitos mientras siga autorizada. Ante revocación se retira también la vista anterior; el fallback nunca recupera permiso. Sin versión válida, N/D/bloqueo de datos; sin autoridad, DENY. La disposición, los 16 CT08, 12 DQ08 y 28 casos Q08 son contratos futuros, todos NOT_RUN.

## 8. Particiones históricas y precisión preservadas

Los siguientes valores se recuperan de SA08 §11, SA06 y los archivos históricos al BASE_SHA. No fueron reejecutados ni se incorporan a CORE por coincidencia de IDs. V1→V2 puede seguir la cohorte CORE; V3 distingue el ejemplo H08-R13, sin fingir que las seis solicitudes prueban causalidad o VAN real.

| Partición | Oráculo/identidad histórica | Límite de uso |
|---|---|---|
| H08-PL / PL-MASTER | 1.000 operaciones (800 estándar/200 complejas), MC1 unitario 69.600; MC2 67.200/63.600; agregado MC2 66.480.000; resultado 34.800.000 CLP | Pool histórico 24.000 min, usados 15.600/ociosos 8.400; 3.120.000+1.680.000=4.800.000 a 200/min. Sus 8.400 ociosos no son el calendario CORE |
| H08-APP | Cobros 14.000.000 = aplicado neto 13.500.000 + no aplicado 500.000; derechos 15.000.000 = aplicado 13.500.000 + residual 1.500.000 | Join 24.000.000 inválido. A3/A4/A5 de reverso/reaplicación pertenecen a esta partición, no AP04/05/06 de CORE |
| H08-RECON | 9 IDs, 5 MATCH/4 excepciones; diferencia neta 0 y bruta 2.020.000; flujo neto 7.069.600, apertura 20.000.000 y saldo 27.069.600 | Distinto de H08-APP. Sin fecha valor/calendario/exigibilidad: OPS33 N/D, no 5/9 como cumplimiento |
| H08-R13 / SC06-R13-v1 | 480 adoptados/mes, 24 meses; FC0 −2.400.000, FC1 12.000, FC2 108.000, FC3–24 204.000; VAN 1.562.873,5724767093 | 800 elegibles × 60% ya produce 480; no volver a aplicar adopción. D6, salario/ahorro causal no demostrado |
| H08-R13 contraste | Beneficio cero VAN −8.074.291,928774276; ROI base ratio 0,24664879356568364 = 24,664879356568364%; payback base 13,17647 meses | Cero beneficio mantiene costos; payback sin recuperación N/D. Desconocimiento real D7 no se transforma en escenario observado |
| H08-A1A2 | VAN 6.865.138,675488416 y 6.418.861,368927108 | Alternativas independientes; no sumar beneficios con R13/CORE |
| R04-C / R04-D | R04-C 180 min corridos; R04-D 60 min prácticos; balance histórico 40+1.000−960−20=60 | Calendarios, poblaciones y expectativas distintos; no concatenar para completar CORE |

SC06-R13-v1 redondea inversión, beneficio mensual agregado y **costo mensual combinado** a CLP entero en sus respectivas fronteras; no redondear F, variable y pérdida por separado. FC deriva de esos importes. El desempate para importes no negativos se preserva como compatibilidad del oráculo, sin legitimar float monetario. UE-R09-v1.1 conserva su ejercicio half-up al centavo para fondeo: es otra versión, no una regla global aplicable a R13.

CORE eligió valores que producen importes enteros exactos; ello no decide escalas generales, asignación de residuo ni precisión del descuento. PE-02 DEC02-04 fija las fronteras propuestas por contrato; escala física, desempates/reparto y precisión técnica siguen a cargo de PE02/SA15 antes de G52, con revisión SA19. Un reparto futuro debe conservar agregado y residuo identificable; la propuesta de mayor residuo/desempate estable sigue pendiente. La tolerancia histórica VAN 0,01 CLP y ROI_ratio 1e−10 sirve al cotejo de esos oráculos, nunca a permitir descuadres de aplicación o nominal. No recomputar totales desde importes de presentación.

## 9. Autoridad viva, RLS y recomendación de camino de acceso

### 9.1 Fuentes de autoridad privadas y AUTH20

AUTH20/REV20 son contratos candidatos, no controles observados. Antes de recuperar hechos o calcular se requiere identidad verificada y decisión de autoridad vigente. Las consultas mínimas a metadata privada para decidir permiso son distintas de recuperar datos de negocio; no exponen ese catálogo al cliente.

| Fuente conceptual autoritativa | Información mínima y dueño del contrato | Frontera |
|---|---|---|
| Estado de cuenta/sesión Auth | Identidad canónica, sesión enlazada a sujeto y estado/límites vigentes; SA14/SA20 con SA09 | Verificar firma/algoritmo permitido, issuer, audience, expiry/nbf, sub y session_id. JWT firmado por sí solo no demuestra membresía ni sesión viva |
| Principal y sesión FOI privados | Sujeto canónico habilitado, vínculo a session_id, epoch/versión, not_after y revocación; SA14 define ciclo de vida, SA09 garantías de datos | No confundir existencia de fila con vigencia. Sincronización/mapeo con Auth y reloj deben quedar especificados; ausencia/conflicto/indisponibilidad deniega |
| Membresías y grants vigentes | Tenant, escenario y acción autorizados en autoridad primaria; SA14/PE05 con SA20 | Claims viejos, réplica retrasada o caché positiva no sustituyen la fuente. No consulta de sujeto arbitrario ni listado público |
| Publicación/ACL de manifiesto y objetos | Manifest publicado y permitido, revisiones/propiedades/evidencia accesibles; PE03/SA09 con SA14 | Selector explícito no es credencial; no unión de todos los ámbitos de un usuario ni default global |
| Administración de identidades/permisos/publicaciones | Alta, suspensión, revocación y publicación por vía administrativa separada y posteriormente autorizada | Consumidor runtime sin escritura de autoridad ni acceso administrativo; no bootstrap abierto por “primer usuario” |

Secuencia candidata: validar token → comprobar principal/sesión/membresía vivos → validar acción y selector tenant/escenario/manifest → autorizar objeto/propiedades → recuperar proyección mínima → calcular sólo con inputs ya autorizados → revalidar antes de liberar respuesta/export. Cada página inicia decisión nueva. La autoridad privada requiere lectura consistente y permisos mínimos; un helper privilegiado, si se justifica después, sólo podría devolver metadata/decisión mínima del sujeto verificado, sin privilegio sobre hechos, SQL dinámico ni selección arbitraria de sujetos. No se proporciona SQL, esquema físico, usuarios, tokens o credenciales.

SA14 #29 concreta AUTH14-ADMIT-v1: proponer sólo identidades D6 locales preaprovisionadas y autenticación por contraseña del proveedor; sin signup, invitaciones, correo/OTP, recuperación, OAuth/social, redirección ni callback PKCE en esta primera propuesta. Nada se crea ahora. El bootstrap de identidad Auth, el alta de principal FOI y la concesión de grants son actos administrativos separados; una cuenta Auth no obtiene membresía automáticamente.

La admisión FOI propuesta procede de un Custom Access Token Hook Postgres privado invocado exclusivamente por Auth. Para primera autenticación admitida registra una sesión ligada a issuer/sub/session_id, reloj primario y epoch; no concede grants. Refresh exige sesión FOI existente/activa y nunca crea, reabre o extiende first_admitted_at/not_after. El hook sólo registra admisión; administrador separado revoca, mantiene tombstone y modifica principal_epoch. Suspensión administrada deshabilita primero FOI; reactivar principal no revive sesiones antiguas. La lectura runtime no escribe principal, grant o sesión, ni modifica Auth.

Una fila FOI huérfana por fallo de Auth es inerte: debe existir sesión del mismo sujeto en el proveedor y estar vigente en ambos sistemas. G52-AUTH14-HOOK exige demostrar procedencia, orden de creación/commit/emisión, rollback, repetición y carreras de revocación. G52-AUTH14-ADAPTER exige fijar versiones/perfil del proveedor, cuenta actual habilitada y deadlines reales, incluidos límites temporales adicionales aplicables. SA14 propone consulta de usuario al servidor y lectura privada mínima del estado primario; ningún campo upstream mutable se toma como contrato estable. Incompatibilidad de esquema, permiso mínimo imposible, reloj o perfil desconocido bloquean; no se ofrece alta por cliente ni claims antiguos como reemplazo. SEC20-B02 sigue abierto.

SA14 también propone cuotas/slots coordinados en control privado PG, con operaciones técnicas mínimas de reserva/liberación de su propio ámbito derivado del sujeto verificado. Son una excepción técnica explícita a “runtime sólo lectura”, no DML de hechos, DRAFT guardado, cambio de grants/sesiones ni SIDE_EFFECT financiero. Separar permiso lector de hechos y permiso acotado de admisión de cuota; no conceder modificación genérica de tablas de control. Contadores, leases máximos 12s, reloj/limpieza y carreras entre réplicas requieren G52-LIMIT14, PE05/PE08 y revisión SA09/SA20. Nada implementado; SEC20-B04 abierto.

DRAFT sigue inputs numéricos/enums permitidos en memoria; sin persistir, compartir, importar, adjuntar archivos o aceptar URL libre. READ no habilita CALC/DRAFT automáticamente; export exige grant separado. JSON tipado mínimo, acotado, síncrono y del mismo manifest es la propuesta inicial PRD01-D07, con revalidación previa a emisión; no dump global, raw/cuarentena/metadata privada, enlaces públicos ni jobs que conserven permisos viejos. No se puede impedir que quien ya leyó datos los copie.

La sesión bearer propuesta en memoria y el DRAFT se pierden al recargar/cerrar; no localStorage/sessionStorage/IndexedDB, URL, SSR serializada o service worker para persistir tokens. Refresh, si se habilita posteriormente, no amplía el vencimiento absoluto FOI ni restaura permisos retirados. SA20 propone access ≤10 min y sesión FOI absoluta 60 min, aún candidatos; el mecanismo exacto corresponde a SA14/PE05. Un XSS activo sigue siendo riesgo. La alternativa BFF/cookie no queda simultáneamente seleccionada; requiere otra decisión/contrato.

### 9.2 REV20 y consistencia

t_rev es el commit confirmado de la revocación en la fuente primaria. La garantía propuesta es DENY para decisiones cuya lectura/snapshot de autoridad comienza después de ese commit, aunque el JWT todavía sea válido. No usar TTL como sustituto, ni afirmar “revocación instantánea”. Logout local/global, cuenta suspendida y membresía retirada tienen alcances distintos.

Una petición autorizada antes de t_rev puede conservar snapshot previo. Worker debe revalidar antes de liberar en una lectura/snapshot nuevo de autoridad, fuera del snapshot previo de datos, y descartar si observa revocación, con procesamiento acotado y cancelación cuando sea viable; aun así queda carrera entre último check y emisión. En la Data API directa no se ha acreditado revalidación final equivalente. Ningún camino recupera bytes/descargas ya entregados, capturas o buffers. La UI retira datos/caché accesible al conocer pérdida de autoridad, incluido contenido accesible, pero eso no prueba revocación remota. Fallo de logout remoto se informa; no se declara invalidado un token sólo porque desapareció de memoria.

No caché compartida de negocio; no-store es recomendación a verificar en todos los caminos. Manifiesto fijo significa datos reproducibles, no permiso duradero. Indisponibilidad de autoridad impide nuevas lecturas/cálculos/exports: sin fallback a invitado, JWT antiguo, service_role o última versión que ya no esté autorizada.

### 9.3 Secuencia ADR13 → SA14 → PE05: un camino candidato

SA13 ADR13-02 propuso Worker → Supabase Data API con publishable key + JWT de usuario y RLS, reconociendo acceso directo fuera de Worker. SA20 SEC20-F01/F02 exige equivalencia de AUTH20/REV20, metadata, acciones, límites y errores; la documentación de esa propuesta no acredita dicha equivalencia. SA14 DEC14-01 confirma ahora la recomendación de revisar el camino y DEC14-02 concreta la autoridad. Un proxy Worker no vuelve privada una API pública ni normaliza las respuestas de quien lo omite.

**Recomendación PE-03: revisar ADR13-02 hacia Worker → PostgreSQL directo mediante un rol dedicado de privilegio mínimo, con Data API de negocio y rutas alternativas no seleccionadas deshabilitadas/inaccesibles.** Es la única recomendación de camino en esta síntesis, no una segunda vía activa paralela. La modificación del ADR pertenece a PE-05 al consolidar SA13/14/15; no se edita SA13, no se congela arquitectura y ninguna conexión/infraestructura existe por este documento.

La secuencia de supersesión es explícita: ADR13-02/04/06 original permanece en #23 → SA14 DEC14-01 propone el delta en #29 → esta síntesis PE-03 lo respalda desde datos/autoridad → PE-05 consolida una versión de ADR y PE-07 revisa → PE-00 eleva decisión del propietario. Hoy no se da por sustituido formalmente el ADR original ni cerrado SEC20-B01. Si PE05 defendiera Data API, debe aportar un delta con equivalencia completa y revisión independiente; no se activa como fallback ni se mantienen ambos adaptadores.

El Worker forma parte de la base de confianza. La conexión directa no puebla identidad de usuario automáticamente; el adaptador deriva sub/session de credencial verificada y limita contexto a transacción. RLS vuelve a exigir autoridad/ámbito, pero no protege por sí sola frente a compromiso completo del Worker o su credencial. Exigir verificación criptográfica independiente dentro de DB sería un requisito adicional, con dueño y prueba, no una propiedad inventada. Ninguna variable de sesión DB autentica a una persona.

El camino directo tampoco acredita seguridad por su nombre: exige fuente de identidad confiable, contexto de transacción no manipulable por cliente, autorización viva consistente, pooling con limpieza tras error/cancelación, rol efectivo sin bypass y pruebas reales en dos sesiones. Driver/transporte/pooling, versiones, propagación de autoridad y deadline técnicos se fijan antes de G52; si no pueden cumplir AUTH20/REV20, sigue BLOCKED. No añadir credenciales secret/service_role al runtime como arreglo.

### 9.4 Límites explícitos de RLS y superficies restantes

| Superficie/propiedad | Límite y criterio candidato |
|---|---|
| Grants y RLS | Grants habilitan objetos; RLS restringe filas. Deben revisarse ambas capas y defaults/objetos nuevos. No policy no sirve si la vía evita RLS |
| Owner/superuser/BYPASSRLS | Runtime no propietario ni superusuario ni BYPASSRLS; evaluar FORCE RLS para propietario. FORCE no neutraliza todos los bypass |
| PK/FK/unique y operaciones de tabla | Comprobaciones de integridad pueden mirar filas fuera de RLS y filtrar información por errores. TRUNCATE/REFERENCES no quedan cubiertos como una lectura de filas; consumidores sin esos privilegios |
| Vistas/funciones/RPC | Revisar rol efectivo, invocador/definidor, ejecución y llamadas encadenadas. Una función llamada “read” no prueba ausencia de efectos ni alcance seguro |
| Sesiones/pool | Contexto de A no debe pasar a B/anónimo tras reutilización, error, timeout o cancelación. Reintento completo acotado, consistente e idempotente |
| Metadata/catálogos/errores | No asumir RLS para OpenAPI raíz, OPTIONS, HEAD/count, catálogos, hints o nombres en errores. Inventario público mínimo y respuestas seguras |
| REST/GraphQL/Realtime/Storage/SQL de usuario | No uso por la UI no prueba bloqueo. Inventario y evidencia futura de inaccesibilidad para vías no seleccionadas; el hook Data API no protege automáticamente otros productos |
| Assets/cache/export/logs | Fuera de la cobertura de RLS de las tablas. No datos de negocio embebidos en bundles públicos, logs con tokens, export sin control o caché transversal |
| Integridad entre filas | CHECK de una fila no garantiza sumas de aplicaciones/asignaciones/capacidad ni concurrencia. Mecanismo atómico y aislamiento pendientes de diseño/verificación |

Referencias técnicas oficiales revalidadas para estos límites: [PostgreSQL 17 — Row Security Policies](https://www.postgresql.org/docs/17/ddl-rowsecurity.html), [Supabase — User sessions](https://supabase.com/docs/guides/auth/sessions) y [Supabase — Securing your API](https://supabase.com/docs/guides/api/securing-your-api). PostgreSQL documenta bypass, restricciones de tabla e integridad referencial fuera de RLS; Supabase distingue sesión existente de vigencia y grants/RLS, y limita pre-request al producto Data API. Son fundamentos del diseño, no inspección del proyecto FOI. La versión PostgreSQL 17 es referencia documental, no versión de despliegue escogida.

## 10. QA actual, criterios futuros y bloqueos con dueño

QA efectuada en esta unidad: lectura de fuentes por SHA y deltas, separación de granos/contextos, cotejo de 32 IDs únicos (12 FIN/14 OPS/6 TEC), 11 familias y 30 nodos contra TRACE-MAP; 27 cotejos aritméticos documentales de CORE, referencias y disposición adversarial coherentes. No se creó programa o archivo de prueba, fixture ni lab; el cotejo fue aritmética documental en memoria. La publicación del documento se devuelve con SHA/blob, readback exacto, diff de ruta exclusiva y estado DRAFT en #4.

NOT_RUN: materialización de CORE, constraints reales, migraciones, PostgreSQL local/remoto, RLS, pooling, CDC, dos sesiones/concurrencia, integración/API/UI, seguridad, export, restauración y rendimiento. R06-A 86 aserciones selectivas, R06-B 42 SQLite y R06-C 96 JS son evidencias históricas con sus límites; no acreditan PostgreSQL o aplicación actual. Los 26 PG09, 28 Q08, 35 SEC20 y 30 API14 permanecen criterios futuros, sin transformar la aritmética documental en PASS runtime.

| Área futura / prioridad | Evidencia necesaria bajo gate autorizado | Dueño y cierre |
|---|---|---|
| Contexto, PK/FK, dedup y publicación P0 | Referencias tipadas/contextuales; conflicto cuarentena; no subset silencioso; manifest y lineage reproducibles | SA07/08/09, PE03; PE07/SA21 independientes |
| Dinero/asignación/reverso P0 | Identidades exactas; capacidad reversible; mismo derecho/aplicación concurrentes; rollback sin efecto parcial | PE02/SA09/SA15; SA19/21 independientes |
| Permisos pre-retrieval P0 | Dos usuarios/roles y sesiones reales no propietarios; contexto contrario, expirado/revocado, metadata/direct paths/vistas/export | SA09/14/20, PE05; PE07 evalúa evidencia |
| Temporalidad/cohortes P0 | Bordes inclusivos/exclusivos, reentrada, terminal duplicado, deadline exacto, late arrival, políticas por versión | PE02/SA05 y PE03; SA19/21 |
| Determinismo/precisión P0 | Escalas/reglas por contrato, residuo conciliado y expected independientes; histórico no sobreescrito | PE02/SA04/06/15; SA19 |
| Evolución/restore P0 | Orden de dependencias, preflight, publicación atómica, recuperación/rollback probados en entorno autorizado | SA09/PE05/PE08; no diseño físico ejecutado en T0 |

Secuencia conceptual posterior: perímetro/identidades → asociaciones y temporalidad → restricciones/índices → proyecciones/observaciones → permisos/contexto → materialización D6 → verificación/publicación. No decidir índices o rendimiento sin medición futura, ni sustituir concurrencia PG con SQLite. Fallos de serialización o versión requieren reintento completo acotado sin repetir efectos; sólo READ/CALC/DRAFT permitidos en la experiencia.

| ID de esta síntesis / vínculo | Estado y recomendación concreta | Dueño / evidencia de cierre |
|---|---|---|
| PE03-B01 / GAP05-09, PRD01-B01 | DEC02-01/PRD01-D01 y esta síntesis alinean episodio/auxiliar; GAP no cerrado | PE07/SA21 revisan definición/versionado y R01/AC03-01; propietario decide |
| PE03-B02 / GAP07-01/02/05, PRD01-B02 | FIN03/06 N/D; EAD/PD/LGD limitados; SC06 combinado y reglas distintas | PE02/SA04/06/15; SA19 ratifica precisión/residuos, sin ampliar F03/F13 |
| PE03-B03 / PRD01-B03 | TEC20 neto más bruto/partidas; OPS33 exige fechas/política y cobertura | PE02/SA05/06/PE03; SA19/21 revisan por partición |
| PE03-B04 / PRD01-B04 | SA07/08/09 entregados; contrato CORE consolidado por esta v0.2 | Falta revisión independiente y ratificación; materialización/bytes/hashes posteriores, no ausencia de SA |
| PE03-B05 / SEC20-B01/B02/B04 | Autoridad viva y revisión de vía directa siguen P0 de contrato | SA14 #29 disponible y consumido → PE05 consolida ADR/autoridad; SA09/20 revisan hook/adapter, fuentes y semántica; PE07 independiente |
| PE03-B06 / precisión/cobertura | DEC02-02 y PRD01-D02 respaldan CAL/SLA/Q/RECON D6 propuestas, no legales; denominadores explícitos | SA19/21 revisan bordes; propietario decide. Versionar cualquier modificación |
| PE03-B07 / QA y gobierno | No aceptación propia de esta síntesis ni de R13 | PE07 dictamen por SHA, PE00 integra paquete, propietario acepta o difiere |
| PE03-B08 / runtime | PG/RLS/CDC/concurrencia y seguridad NOT_RUN | G52 separado antes de ejecución; G53/G54 requieren evidencia real |

## 11. Handoff, reservas y siguiente paso

PE-02 recibe esta confirmación de compatibilidad con su reconciliación #14 v0.3 y los puentes de datos; PE-01 conserva decisión de producto y aceptación R01/AC03-01; PE-04/06 reciben poblaciones, estados N/D/DENY y manifiesto explícito; PE-05 consume ER/autoridad/contrato sin convertir la recomendación de camino en infraestructura. PE-07/SA19/20/21 revisan independientemente la versión concreta. Cambios posteriores de insumos se comparan por SHA; ningún retorno se presume aceptado.

Reservas intactas: OLA1 originales/DATA001–049; R07-C original/hashes y 12/13 reportado; R11 práctica privada; R12 adquisición, equivalencia y licencias BPI/ChileCompra; PostgreSQL/RLS/CDC/concurrencia; BPMN/OCEL/PM4Py formal; seguridad/restore/proveedores; revisión jurídica; demanda/adopción/causalidad/costos y beneficios D7. No afiliación, cumplimiento, rentabilidad, seguridad ni producción certificados. G50 acepta alcance/reservas, no las resuelve ni acepta retrospectivamente R13.

NEXT: publicar esta reconciliación mediante commit normal en PR #18 DRAFT, comprobar readback íntegro y diff exclusivo, devolver BASE/PREVIOUS_HEAD/HEAD/input SHAs/QA/bloqueos a #4 y PE-00. SA14 #29 y PE02 #14 v0.3 fueron consumidos por SHA al cierre; ambos aportan recomendaciones compatibles, sin cerrar revisión/aceptación. El siguiente retorno material será la consolidación PE05/SA15 y el dictamen independiente sobre los SHAs finales. Cambios materiales sólo en esta ruta y con control de concurrencia. No main/merge/force, código/SQL/CI, Figma, infra, Codex, datos privados, contactos u operaciones. G51 continúa IN_PREPARATION; G52–G55/OLA6 BLOCKED hasta decisiones y autorizaciones del propietario.
