# FOI Product Contract V2 — B1 factoring y ampliación B2 confirming

**Contrato:** FOI-PRODUCT-CONTRACT-002 · V1.0-CANDIDATE · 2026-12-07, America/Santiago.  
**TASK_ID:** SR001-G51-PE01-PRODUCT · **AGENT_ID:** PE-01 · **Superior:** PE-00 · **Issue:** [#2](https://github.com/dante59/Financial/issues/2).  
**Autoridad:** [SR001-OWNER-DECISION-001 y despacho](https://github.com/dante59/Financial/issues/1#issuecomment-7486740618).  
**Baseline main:** 187fcc4ea6dc274d2a9870cc0c02aff51816befd. **Estrategia aceptada SR-D01–05:** a6b1a42fc9509c6b274706ade7c70fbaabb7270a, PR #43.  
**Estado:** DOCUMENTED / REVIEW_REQUESTED. **G51:** OWNER_DECISION_PENDING. **Aplicación, seguridad, accesibilidad y pruebas:** NOT_RUN. PE-00 conserva publicación exclusiva; este contrato no autoriza código ni despacha Codex.

## 1. Resultado que se propone congelar

FOI permitirá demostrar una operación financiera sintética que conecta una oportunidad comercial con cotización, expediente, análisis, decisión humana, recursos, desembolso simulado, cartera y recuperación. El usuario podrá responder **qué falta para financiar, cuánto recibiría la empresa, qué contribución se espera y cuándo existen recursos**, conservando evidencia de cada cambio.

El propietario aceptó la dirección estratégica B por etapas. **B1** es un recorrido completo de factoring; **B2** añade confirming compacto sobre contratos compartidos. Esta decisión no constituye aceptación de los requisitos detallados siguientes. G51 debe identificar el commit concreto que incorpore este contrato, su anexo financiero y el dictamen independiente. [A], [V]

H-CREDYT-03 precisa tres necesidades reportadas: espera por conseguir firma y desembolsar; percepción de tasas menores en otras referencias; y recursos de la financiera como restricción. Son observaciones informales, no mediciones institucionales. La frase inicial «tasa de otros clientes es mas bajo» tuvo comparador UNIDENTIFIED. En la [aclaración registrada H-CREDYT-03b.1](https://github.com/dante59/Financial/issues/1#issuecomment-7487101772) el propietario identifica posteriormente a Xepelin como referencia de menor precio percibido y comenta posibles diferencias crediticias con Tanner. **Proveedor de referencia identificado; comparabilidad contractual UNKNOWN.** No hay cotizaciones equivalentes ni políticas acreditadas; un precio menor no demuestra por sí solo mayor tolerancia al riesgo. El sistema se especifica con D6 y no usa nombres de financieras como parámetros de tasa o aprobación. [A], [addendum y observaciones](00-DECISIONS-G50-ADDENDUM.md)

### 1.1 Frontera de B1 y B2

| Etapa | Incluido en la aceptación de producto | Exclusión que conserva el alcance finito |
|---|---|---|
| B1 | Una institución ficticia; CLP; empresas, relaciones y oportunidades sembradas; cotizaciones versionadas; expediente y tareas; firma simulada; análisis y decisión humana; recursos fechados; reserva y desembolso simulados; cartera, pagos, reversos, evidencia y explicación determinística | Sin conectores, datos privados, firma jurídica, cesión, crédito o pagos reales; sin contabilidad legal ni modelo predictivo |
| B2 | Un programa comprador, proveedores ficticios, obligaciones elegibles, elección del anticipo, costo y exposición consolidados; cartera y revisión específica de confirming | No plataforma completa de pagos a proveedores, marketplaces, onboarding institucional ni programas financieros arbitrarios |

B1 no espera a que B2 esté construido para demostrar su propio recorrido y criterios. B2 conserva aceptación de entrega separada; completar B1 no acredita confirming. El perfil inicialmente desembolsable de B1 es el de 30 días sin retención FW-POL-001, con MC1 esperado no negativo y sin excepción manual a ese mínimo demostrativo; no representa una política de rentabilidad suficiente para una institución. Otras estructuras pueden compararse sin habilitar su desembolso ni modificar el vencimiento de un derecho existente. Ordering, leasing y crédito genérico permanecen en el catálogo estratégico, fuera de estos dos incrementos. La aplicación general de VAN/TIR, el optimizador de cartera y el costeo completo de pools TDABC se mantienen como documentación y evolución futura; B1 sí explica costo, contribución, caja, espera y sensibilidad de una operación. Esta modificación respecto del M01 histórico se hace explícita en §9 y forma parte de la decisión G51 propuesta. [V], [F], [H]

Se excluyen también portal externo del cliente, comunicaciones reales, importación/subida de archivos, CRM institucional, datos SII/ChileCompra en vivo, multimoneda, multiempresa productiva, administración de identidades desde la UI y agentes de IA con herramientas financieras. La denominación «simulado» debe aparecer en acciones, estados, evidencias y exportaciones. [V], [AR]

## 2. Usuarios, trabajos y segregación de funciones

Los perfiles siguientes son arquetipos D6. No representan cargos, políticas ni personas de Credyt. Se conservan los JTBD J01–J08 de M01 como antecedentes y se extienden en seis trabajos observables. [H], [S1]

| JTBD nuevo | Situación, trabajo y resultado | Requisitos principales |
|---|---|---|
| B-J01 | Una empresa necesita liquidez: comprender necesidad y relaciones para preparar una alternativa elegible | B1-R02–06 |
| B-J02 | El cliente espera: localizar pendiente de firma, responsable y versión para saber qué falta sin prometer desembolso | B1-R07–08, R13–15 |
| B-J03 | La cotización compite con otra referencia: comparar condiciones completas y explicar costo y contribución | B1-R05–06, R18 |
| B-J04 | Existe una operación potencial: evaluar, decidir y comprobar límites y recursos por fecha antes de mover la simulación | B1-R09–14 |
| B-J05 | El capital debe recuperarse: distinguir pago, aplicación, mora y reverso para conocer caja y capacidad futura | B1-R16–18 |
| B-J06 | Una gerencia o entrevistador pide fundamento: reconstruir cálculo, autorización, cambios y límites de evidencia | B1-R19–24 |

| Perfil funcional D6 | Acciones propuestas | Límite de autoridad |
|---|---|---|
| Comercial | Registrar necesidad, preparar cotización y seguimiento sintético | No aprobar su propia operación ni confirmar desembolso |
| Operaciones/formalización | Revisar requisitos, registrar evidencias y marcas de firma simuladas | No convertir un archivo presente en validación ni aprobar riesgo |
| Riesgo | Registrar evaluación, faltantes y recomendación | La recomendación no crea decisión de aprobación ni recursos |
| Aprobador | Registrar decisión humana simulada y condiciones | No autoriza un contrato distinto ni desembolsa por ese acto |
| Tesorería preparadora, maker | Consultar recursos, proponer reserva y programar movimiento | No confirmar su propio movimiento |
| Tesorería verificadora, checker | Revalidar condiciones y confirmar el desembolso simulado | Identidad distinta del maker; sin el permiso vigente no hay efecto |
| Cartera | Registrar pago sintético, aplicar y revertir según contrato y motivo | No inventar cobro por efectuar una aplicación o un reverso |
| Auditoría/gerencia | Consultar y exportar proyección autorizada | El nombre del perfil no confiere acceso global ni capacidad de escritura |

Un presentador podrá alternar **principales ficticios preautorizados** desde un mecanismo de demo controlado. Esto representa varias funciones en un ejercicio; no acredita segregación humana institucional. Cambiar una etiqueta, encabezado o parámetro del cliente no concede permisos. Las decisiones se autorizan en el servicio usando institución, escenario/ejecución, principal, acción y objeto. El contrato técnico del mecanismo y su aislamiento corresponde a G52. [AR]

## 3. Contrato de estados que debe comprender el usuario

La misma operación conserva ocho ejes: servicio, expediente, riesgo/decisión, oferta, formalización, recursos, movimiento y cartera. No se resume su salud en un «aprobado» universal. El [anexo financiero](02-FINANCIAL-WORKFLOW-CONTRACT.md) concreta eventos, invariantes y WF01–WF12.

| Distinción | Comportamiento obligatorio de producto |
|---|---|
| Evidencia presente / verificada | La presencia es un registro sintético; la revisión exige acción, responsable, resultado y versión |
| Firma PENDING / SIMULATED_COMPLETE / STALE | Una marca corresponde a partes, contrato y versión precisos; un cambio material impide reutilizarla como vigente |
| Decisión vigente / condicionada / invalidada | Cambios de monto, derecho, precio, plazo, contraparte o condición aplicable requieren evaluar el efecto; no se hereda aprobación automáticamente |
| NOT_RESERVED / RESERVED / RELEASED / CONSUMED | Reserva vence como autorización de uso, pero el hold permanece hasta liberación confirmada; expiración no repone recursos por sí sola |
| NOT_SCHEDULED / SCHEDULED | Programar registra fecha y versión; no es un movimiento pagado ni prueba futura de caja |
| CONFIRMED_SIMULATED / FAILED / UNKNOWN / CANCELLED | FAILED requiere efecto cero confirmado; UNKNOWN conserva bloqueo y recursos hasta reconciliar; cancelación exige evidencia de ausencia de confirmación incompatible |
| READY_TO_DISBURSE_SIMULATED | Predicado calculado, nunca editable: oferta, firma, decisión, contexto, límites, reserva y recursos vigentes, movimiento programado y checker autorizado |
| Cartera vigente / vencida / parcial / liquidada | Depende de derechos, fecha, cobros y aplicaciones; cerrar servicio no liquida cartera |

La disponibilidad puede analizarse en paralelo con tareas documentales. Toda acción consumidora revalida sus condiciones. Reintentar un comando incierto no equivale a recuperar su estado. Un cambio de versión puede inutilizar firma, decisión, reserva o programación según su vínculo; su historial sigue disponible como anterior, sin uso operativo. La nueva versión inicia su propio episodio de firma, conservando el tiempo total del caso. La liberación financiera y la recuperación de capacidad técnica SEC20-B04 son contratos diferentes. [F], [AR]

## 4. Requisitos y criterios verificables

**B1-R01–24 son Must para la entrega B1 completa; B2-R01–04 son Must de B2.** La secuencia de construcción podrá producir una slice anterior, sin declararla producto completo. Cada criterio tiene un caso positivo y uno negativo. Los identificadores de evidencia futura son E-B1-Rnn-P/N o E-B2-Rnn-P/N; todos están NOT_RUN.

### 4.1 Comercial, cotización y expediente

| ID / actor y resultado | Dado → cuando → entonces, caso positivo | Caso negativo y resultado exigido |
|---|---|---|
| B1-R01 · Todos: contexto y procedencia | Dado un escenario autorizado, al abrirlo se muestran institución ficticia, escenario, ejecución, fecha/corte, CLP, versiones y D6/D5; cada cifra tiene procedencia | Contexto ausente, fuente faltante o consulta fallida produce N/D/error con razón; nunca cero ni datos de otra ejecución |
| B1-R02 · Comercial: oportunidad y necesidad | Dada una oportunidad sembrada, al registrar una necesidad ficticia se conservan origen, fecha, motivo, responsable y siguiente acción; señal y necesidad confirmada se distinguen | Una señal sin confirmación no crea cliente aprobado ni solicitud de desembolso; no contacta al supuesto cliente |
| B1-R03 · Comercial/riesgo: relaciones y exposición | Dadas empresas con roles contextuales, al revisar empresa/ancla se muestran deudor, cedente, grupo, relaciones y exposición compatible con el corte | Un mismo actor con dos roles no duplica identidad ni exposición; dato incompleto permanece desconocido |
| B1-R04 · Operaciones: expediente y derechos | Dados derechos D6 elegibles no consumidos, al crear una solicitud se vinculan nominal, partes, vencimiento y regla de recurso del contrato | Derecho inválido, duplicado, de otro ámbito o ya financiado bloquea el vínculo; no se crea otra financiación por cambiar el ID de solicitud |
| B1-R05 · Comercial/finanzas: cotización versionada | Dados parámetros completos, al calcular se muestra líquido, descuento, comisiones, costos, plazo, base, vigencia y contribución; cambiar un input crea una versión distinguible | Tasa sin base o resultado de versión anterior no se presenta vigente; la respuesta tardía no reemplaza parámetros actuales |
| B1-R06 · Comercial: comparar costo total | Dadas dos alternativas sintéticas comparables, al contrastar aparecen monto, plazo, moneda, flujo, comisiones, recurso, condiciones y diferencia; cada referencia conserva origen | Comparador desconocido o condición material faltante da NOT_COMPARABLE con motivo; no declara «más barato» por tasa nominal ni inventa una oferta rival |
| B1-R07 · Operaciones: pendientes y evidencia | Dado requisito pendiente, al registrar y revisar un antecedente sintético se actualizan estado, responsable, dependencia y tiempo de espera | Marcar «recibido» no equivale a «verificado»; urgencia o reordenación no elimina requisitos ni genera firmas |
| B1-R08 · Formalización: firma simulada vigente | Dado contrato/versiones y partes requeridas, al registrar la última marca válida se completa la formalización simulada y queda su autor/fecha | Firma faltante, anulada o de otra versión mantiene bloqueo; una marca D6 no produce firma jurídica ni llamada a proveedor |

### 4.2 Decisión, recursos y desembolso

| ID / actor y resultado | Dado → cuando → entonces, caso positivo | Caso negativo y resultado exigido |
|---|---|---|
| B1-R09 · Riesgo: evaluación explicable | Dados antecedentes financieros sintéticos completos, al revisar se muestran liquidez corriente, capital de trabajo y endeudamiento FW-RISK01–03, exposición, alertas y recomendación humana por versión | Falta crítica impide evaluación completa; antecedentes comerciales y deuda tributaria conservan fuente/corte/estado desconocido, sin boolean de solvencia «sin DICOM/sin TGR», score ni consulta real |
| B1-R10 · Aprobador: decisión humana separada | Dada evaluación y autoridad vigentes, al decidir se registran resultado, motivos, límites, condiciones y actor; aprobación no mueve caja | Comercial, actor no autorizado o decisión sobre versión obsoleta reciben denegación sin alterar decisión, reserva ni movimiento |
| B1-R11 · Tesorería: recursos por fecha | Dados fondos, compromisos, recuperaciones clasificadas y buffer, al solicitar monto/fecha se muestran caja y fondeo utilizables, restricciones y diferencia frente a límites de crédito | Cobro esperado o línea no utilizable no se vuelve caja disponible; falta de datos bloquea la conclusión afectada en vez de conceder capacidad |
| B1-R12 · Tesorería: reserva y liberación | Dadas condiciones vigentes, al reservar se reduce una sola vez la capacidad correspondiente; liberación confirmada repone únicamente el hold propio no consumido | Dos solicitudes no usan el mismo recurso; repetición no duplica reserva; timeout o vencimiento deja la reserva pendiente de reconciliación, sin liberar automáticamente |
| B1-R13 · Maker/checker: programar con controles | Dado expediente/recursos válidos, al programar se vinculan fecha, importe, reserva y versiones; la vista explica preparación frente a confirmación | Firma pendiente, condición vencida, maker=checker o reserva inválida impiden confirmar; nunca se promete una fecha como desembolso efectuado |
| B1-R14 · Checker: desembolso simulado único | Dado READY_TO_DISBURSE_SIMULATED verdadero, al confirmar se consumen reserva, movimiento y exposición de forma coherente y auditable en D6 | Un reintento devuelve el resultado del mismo efecto; UNKNOWN obliga a reconciliar sin nuevo pago/liberación; FAILED exige efecto cero confirmado; ninguna llamada mueve dinero real |
| B1-R15 · Operaciones: espera y servicio | Dada cronología válida, al revisar firma/desembolso se separan tiempo transcurrido, activo, espera, responsables y episodios; SLA conserva población y calendario | No convierte duplicado en retrabajo ni espera en trabajo; abiertos no se ocultan para mejorar tasa, y falta de timestamps produce N/D |

### 4.3 Cartera, resultados y evidencia

| ID / actor y resultado | Dado → cuando → entonces, caso positivo | Caso negativo y resultado exigido |
|---|---|---|
| B1-R16 · Cartera/tesorería: vencimiento y atraso | Dado derecho financiado y reloj sintético, al avanzar fecha se actualizan aging, vencimientos y proyección de recursos | Atraso no elimina principal ni inventa refinanciación; deuda que vence antes del cobro deja el déficit visible |
| B1-R17 · Cartera: pago, aplicación y reverso | Dado pago sintético recibido, al aplicar parcial y revertir se conservan dinero recibido, aplicación neta y saldos; reverso cita aplicación y remanente | Reversar no genera cobro ni supera remanente; neto total cero no oculta partidas discrepantes o un pago no aplicado |
| B1-R18 · Finanzas: contribución y caja | Dado contrato versionado, al inspeccionar se separan nominal, ingreso contractual, costo de fondeo, costo externo, EL gerencial, contribución esperada y caja realizada | No suma escenarios alternativos ni descuenta EL nuevamente como pago; devengo sin política/evidencia muestra N/D, no ingreso contractual |
| B1-R19 · Presentador: escenario persistente y reset | Dada ejecución D6, al cerrar/reabrir se recupera el estado autorizado; un reset crea nueva ejecución desde baseline, conserva referencia del anterior y limpia contexto de UI | No reescribe semilla, historial ni evidencia anterior; comandos o exportaciones de ejecución vieja no actúan sobre la nueva |
| B1-R20 · Auditoría: evidencia mínima exportable | Dado permiso vigente, al exportar se obtiene JSON tipado con contexto, versiones, valores, motivos y trazas de la proyección autorizada, concordantes con pantalla | Exceso de límites, cambio de permiso/versión o resultado obsoleto falla completo; sin secretos, raw privado, otro ámbito ni reimportación automática |
| B1-R21 · Todos: autoridad e aislamiento | Dados principales y ámbitos distintos, las decisiones nuevas consultan autoridad vigente; revocación impide nuevas lecturas/comandos/export según contrato temporal | Manipular rol/URL/contexto no revela existencia o datos ajenos ni produce efectos; UI oculta no prueba seguridad; bytes ya entregados no se prometen recuperables |
| B1-R22 · Todos: recorrido accesible | Dado teclado, lectura asistida y estados comunes, se completan tareas con foco, nombres, mensajes, tablas y unidades comprensibles; objetivo WCAG2.2AA | Error, vacío, denegación, N/D, conflicto y obsolescencia se distinguen; información material no depende solo de color, hover o gráfico |
| B1-R23 · Todos: explicación determinística | Dado resultado y reglas verificables, al pedir explicación aparecen entradas, bloqueos, razón y fuente/versiones, sin decidir por la persona | Información ausente produce abstención y faltante concreto; no inventa tasa, firma, política, cliente solvente ni instrucciones financieras autónomas |
| B1-R24 · Propietario/QA: demo reproducible | Dado producto, contrato y fixture identificados, se completa el guion §10 y se reconstruyen manualmente un cálculo, bloqueo y decisión de diseño | Captura aislada, documentación o ayuda de IA no acredita software ejecutado ni competencia personal; falla crítica impide declarar demo lista |

### 4.4 Ampliación B2

| ID / actor y resultado | Dado → cuando → entonces, caso positivo | Caso negativo y resultado exigido |
|---|---|---|
| B2-R01 · Operaciones: programa comprador | Dado programa, comprador y obligación aprobada, al revisar se identifican proveedor, pagador, condiciones y elegibilidad | Obligación no aprobada o fuera del programa no habilita anticipo; programa de pagos no implica financiamiento automático |
| B2-R02 · Comercial/proveedor ficticio: elección | Dada obligación elegible, al simular la elección de anticipo se cotizan fechas, líquido, costo, recurso y condiciones del programa | No se atribuye consentimiento real; factoring solo se compara si también es elegible y las diferencias contractuales son visibles |
| B2-R03 · Riesgo/tesorería: exposición consolidada | Dada elección y controles vigentes, el recorrido reutiliza decisión, firma, reserva y desembolso con exposición al actor correcto | El mismo derecho no puede financiarse en factoring y confirming simultáneamente; comprador/grupo/fondeo no se duplican por producto |
| B2-R04 · Cartera/QA: ciclo y regresión | Dado anticipo simulado, al cobrar y conciliar se explica flujo comprador/proveedor/financiera y se conserva B1 | Un cambio de B2 que altera expected aprobados de B1 falla regresión; no se declara B2 completo por mostrar una cotización |

## 5. Métricas de producto y fórmulas

Estos IDs B-KPI son definiciones de la nueva versión, no sustituciones silenciosas del catálogo FOI-KPI. Cada observación necesita escenario/ejecución, versión de reglas, fecha/corte, población, fuente y responsable. Las métricas de negocio real siguen sin medir. No se fija una promesa de «mismo día», conversión o reducción de costos sin evidencia. [H], [F]

| ID / dueño | Fórmula, unidad y grano | Ventana, fuente y tratamiento de ausencia |
|---|---|---|
| B-KPI01 · Operaciones | Tiempo de firma = última marca requerida válida − solicitud de firma de esa versión; minutos TRANSCURRIDOS UTC por expediente/versión. Abierto: edad al corte por separado | Corresponde a FW-MET01. Timestamps compatibles y versiones obligatorios; faltantes dan N/D. Ventanas CAL-FW regulan servicio/programación, no recortan esta duración. Firma antigua no cierra episodio nuevo |
| B-KPI02 · Tesorería | Tiempo hasta desembolso = confirmación simulada − instante en que están completas condiciones documentales, firmas y decisión de esa versión; minutos transcurridos por operación | Incluye espera de recursos posterior; origen no exige reserva. Corresponde a FW-MET04. Componentes activos/espera requieren intervalos sin solapamiento. Abierta muestra edad, no duración completada |
| B-KPI03 · Operaciones | Backlog = casos con episodio activo al corte; solicitudes distintas por pool. Cierres = episodios terminales válidos; ambas cantidades se presentan separadas | Eventos en (t0,t1], entradas/salidas disjuntas. Reapertura agrega episodio, no una nueva oportunidad. No sumar stocks entre cortes |
| B-KPI04 · Operaciones | Cumplimiento SLA = casos exigibles al corte resueltos dentro del plazo / casos exigibles al corte ×100; porcentaje por la misma cohorte, política y casos únicos. Numerador es subconjunto del denominador | Exigible significa deadline≤corte. Cierres tempranos aún no exigibles quedan fuera de ambos; abierto exigible no es éxito; cierre al deadline cumple. Sin denominador/cobertura: N/D; ratio entre0–100%. P50/P90 usan vector completado, n y abiertos aparte |
| B-KPI05 · Comercial/finanzas | En el factoring sin retención del caso: costo económico = nominal cedido − líquido recibido + cargos pagados por separado; CLP por oferta/versión. Los cargos ya descontados del líquido no se suman otra vez | Cesión de un derecho no equivale a cuota pagada por el cedente. Otros esquemas requieren flujos contractuales propios. Sin equivalencia de monto/plazo/recurso: no ranking. Tasa conserva base y plazo; no anualizar automáticamente |
| B-KPI06 · Finanzas | MC1 esperado = ingreso contractual − costo de fondeo − costo externo atribuible − EL gerencial; CLP por operación/escenario | Fórmulas/precisión del anexo; no utilidad neta ni asiento. Datos faltantes: N/D. Agregación solo con contratos compatibles y derechos distintos |
| B-KPI07 · Tesorería | Caja disponible(t) = caja confirmada(t) − salidas comprometidas(t) − holds aplicables(t) − buffer(t), sin restar dos veces el mismo compromiso | Calendario de recursos y prioridad de contrato del anexo. Fondeo utilizable y cobros esperados se muestran separados; cobro esperado no es caja confirmada |
| B-KPI08 · Riesgo/tesorería | Headroom de límite = límite vigente − exposición definida − reservas imputables; CLP por cliente/deudor/grupo/programa/fuente y fecha | No sumar headrooms de dimensiones solapadas; monto factible requiere satisfacer todas las restricciones y la caja. Política o límite ausente: N/D/bloqueo correspondiente |
| B-KPI09 · Cartera | Saldo de derecho = importe reconocido para cobro − aplicaciones netas válidas; CLP por derecho/corte. Aging = corte − vencimiento para saldo vencido | Pago recibido y aplicado son granos distintos; reversos conservan referencia. Falta fuente: N/D; saldo cero requiere conciliación, no elimina evidencia |
| B-KPI10 · Auditoría | Diferencia neta = abs(total fuente − total destino); bruto diagnóstico = suma de abs(diferencia por ID), CLP por perímetro/corte | Mostrar también pendientes, ausencias y conflictos. Neto cero no acredita conciliación. No mezclar fuentes/cortes ni inventar cero por cobertura desconocida |
| B-KPI11 · Comercial | Conversión de cohorte = oportunidades calificadas únicas con primera financiación confirmada simulada / oportunidades calificadas únicas de la cohorte ×100 | Horizonte y madurez explícitos; B1 solo demuestra cálculo D6. Reapertura o segunda operación no incrementa conversiones; sin maduros/cobertura: N/D |

Los ejemplos de SLA históricos CAL05/SLA05, los 32 KPI de M01 y los pools TDABC siguen preservados; no se importan automáticamente como parámetros de la nueva institución ficticia. B1 utiliza las políticas sintéticas del anexo y un manifiesto de calendario propio. Si no hay un deadline/SLA explícito para la etapa, B-KPI04 es N/D y las duraciones/edades siguen disponibles; el corte de confirmación no se convierte por sí solo en un SLA de firma. B-KPI02 facilita investigar espera posterior a requisitos no financieros; no atribuye causalidad por sí sola.

**Oráculo temporal compartido con FW-MET01:** solicitud viernes D4=2027-01-08 16:50 y última firma lunes D7=2027-01-11 09:10, ambas UTC−03:00 fijo, producen **3.860 minutos transcurridos** para B-KPI01. La intersección con las ventanas CAL-FW produce20 minutos de servicio (10+10), una medida auxiliar con rótulo propio que nunca reemplaza ese ID. Una firma todavía pendiente muestra edad transcurrida al corte. Este contraste no autoriza confirmar un desembolso fuera de su ventana ni equivale a tiempo activo de trabajo.

La evaluación B1-R09 consume FW-RISK01 = activo corriente / pasivo corriente, FW-RISK02 = activo corriente − pasivo corriente y FW-RISK03 = pasivo total / activo total, del anexo. Sus unidades son veces, CLP y porcentaje respectivamente; mismo corte, moneda y perímetro por empresa. Denominador cero/faltante produce N/D, no infinito ni cero; capital de trabajo negativo puede ser válido. El caso A del anexo ofrece 1,50x, CLP6.000.000 y60% como expected D6, sin umbrales que aprueben crédito automáticamente. Los antecedentes comerciales y tributarios son dimensiones distintas: ausencia de información no acredita ausencia de deuda ni reemplaza la revisión humana.

## 6. Datos y evidencia mínima de demostración

El fixture integrado será **SPEC_ONLY / NOT_MATERIALIZED** hasta su construcción autorizada. PE-02 define WF01–WF12; PE-03 fijará schema, cardinalidades, canonicalización y hashes de archivos reales en G52. No se inventan checksums de semillas futuras.

La cohorte mínima contiene institución ficticia, ancla, dos proveedores, dos derechos de 6M y 4M que componen F10M, y un tercer derecho de 3M para la extensión B2. Incluye oportunidades/necesidades, solicitudes, cotizaciones, requisitos, marcas de firma, evaluación, decisiones, límites, fuentes, holds, movimientos y aplicaciones. Datos de tasas/PD/LGD/EL son parámetros gerenciales D6 explícitos; no estimaciones de clientes reales. [F]

WF01–WF12 deben cubrir camino puntual, firma faltante y obsoleta, comparación completa/incompleta, insuficiencia de recursos, concurrencia/reserva incierta, retraso con y sin prórroga, aplicación parcial/reverso y controles de acceso. Variantes son ejecuciones separadas con baseline común; sus saldos no se suman. F10M reutiliza el caso validado documentalmente: nominal10M, líquido9,8M, deuda7,84M, costo de fondeo78.400 y MC1 esperado69.600 bajo sus supuestos. El caso económico de 24 meses permanece independiente. [F], [Q]

Evidencia futura por criterio: requisito/variante, commit de producto y contratos, fixture/hash materializado, principal/grants/contexto, inputs/versiones, esperado independiente, observado, estado PASS/FAIL/BLOCKED/NOT_RUN, captura y log seguro, defecto y revisor. El oráculo independiente no puede invocar la misma función que intenta verificar. Una captura no acredita autorización de servidor, transacción o RLS. [S3]

## 7. Experiencia de usuario y estados transversales

| Espacio | Contenido y acción principal | Transición verificable |
|---|---|---|
| Comercial/empresas | Oportunidades, necesidad, relaciones, siguiente acción y cotización | Abrir solicitud conservando empresa, contexto y origen; comparación incompleta visible |
| Expediente | Lista de requisitos, partes/firmas simuladas, versiones, cronología y responsable | Resolver únicamente tarea permitida; volver a cola conserva filtros/foco |
| Riesgo/decisiones | Antecedentes, exposición, faltantes, recomendación y condiciones | Decisión explícita de principal autorizado; una recomendación no cambia recursos |
| Capital/desembolso | Caja/fondeo por fecha, compromisos, restricciones, reservas y programación | Separar análisis de disponibilidad, preparación y confirmación por checker |
| Cartera | Derechos, vencimiento, movimientos y aplicaciones | Pago/aplicación/reverso trazados; atraso explica efecto en recursos |
| Resultados/evidencia | Contribución, caja, tiempos y panel de fuentes | Abrir componentes y exportar proyección autorizada, manteniendo versiones |

Todas las pantallas deberán distinguir LOADING, READY, EMPTY, N/D, N/A, ERROR, DENIED-UNAVAILABLE, STALE y CONFLICT. Un error no se representa como tabla vacía; un resultado anterior no aparenta pertenecer al nuevo contexto. El usuario puede recuperar contexto permitido o volver a un punto seguro, sin perder silenciosamente un comando confirmado. D6 persistente conserva hechos de simulación; inputs no enviados se identifican aparte. Cambiar de ejecución, principal o permiso invalida selecciones incompatibles.

Las acciones con efecto sintético presentan importe, objeto, versión y consecuencia antes de confirmar; éxito se muestra solo después del resultado autoritativo. UNKNOWN comunica «resultado pendiente de reconciliación» y evita una segunda acción incompatible. Navegación por teclado, foco visible/restaurado, encabezados de tabla, mensajes de estado y alternativa textual de gráficos son parte del recorrido. El objetivo WCAG2.2AA se evalúa sobre procesos completos aplicables; no se declara conformidad en este documento. [H], [AR]

## 8. Amenazas materiales y aceptación de seguridad de producto

| Amenaza | Requisito preventivo verificable | Dueño técnico / evidencia posterior |
|---|---|---|
| Firma de contrato distinto usada como vigente | B1-R05/08/13: vínculo de versión y revalidación | PE-02/05; negativa WF y registro de invalidación |
| Comercial se autoaprueba o maker se autoconfirma | B1-R10/13/21: permisos por acción/objeto y principales distintos | PE-03/05/07; denegación en servicio y datos |
| Doble desembolso o exceso de recursos por reintento | B1-R12/14: efecto único, vínculo de reserva y atomicidad requerida | PE-05/07; concurrencia/idempotencia futuras |
| UNKNOWN/timeout libera capacidad sin certeza | B1-R12/14: reconciliar antes de liberar/readmitir | PE-05; reserva financiera y SEC20-B04 separadas |
| Fuga entre escenarios o exportación sin permiso | B1-R01/20/21: autoridad vigente y proyección mínima | PE-03/05/07; acceso directo/caché/export y revocación |
| Tasa nominal induce recomendación engañosa | B1-R06/18/23: comparabilidad y abstención | PE-01/02/07; costo total y caso incompleto |
| Datos sintéticos aparentan operación institucional | B1-R01/08/14/20/24: rotulado, ausencia de conectores y alcance explícito | PE-06/07; inspección de UI/salidas y límites de ejecución |

P0 crítico bloquea la aceptación del resultado afectado; P1 material exige corrección o decisión explícita aplicable, no silencio. G51 puede congelar estos comportamientos sin declarar resueltos los mecanismos: ADR, API, auth, admisión, concurrencia, transacción, números, límites y fixtures pertenecen a G52. SEC20-B04 sigue OPEN_G52; runtime, integración y aislamiento siguen NOT_RUN. [Q], [AR]

## 9. Reutilización y cambio respecto del contrato anterior

Las catorce historias SA02 y AC03 se conservan como historia de M01; la siguiente matriz registra su tratamiento en el nuevo producto. No declara aceptados ni editados esos archivos. [H], [S2], [S3]

| SA02-R / AC03 homónimo | Disposición y destino |
|---|---|
| 01 | REUSE_WITH_ADAPTATION → B1-R15 y B-KPI03; episodio y solicitud siguen distintos |
| 02 | REUSE_WITH_ADAPTATION → B1-R15/B-KPI01–04; firma/desembolso añaden hitos sin mezclar calendarios |
| 03 | REUSE_WITH_ADAPTATION → B1-R18; nominal/esperado/caja/devengo preservados; oráculo solo en su fixture |
| 04 | REUSE_WITH_ADAPTATION → B1-R15/18; rework y espera permanecen; pools completos COPQ/TDABC quedan HISTORICAL_REFERENCE documental |
| 05 | EXTEND → B1-R04/07/08/13; expediente pasa de lectura a comandos D6 versionados |
| 06 | EXTEND → B1-R17; conciliación se conecta con pagos simulados; viejos fixtures permanecen separados |
| 07 | REUSE_DIRECT de guardrail → B1-R01/04/09/20; desconocido y conflicto no se imputan como cero |
| 08 | REPLACE_WITH_NEW_VERSION → B1-R05/18/19; se sustituye efímero por simulación persistente autorizada como requisito estratégico |
| 09 | HISTORICAL_REFERENCE → dossier económico y B1-R18/24; aplicación general VAN/ROI/PB no es Must B1, modificación expresa sometida a G51 |
| 10 | REUSE_DIRECT de trazabilidad → B1-R01/20; contexto y fórmula por cifra |
| 11 | EXTEND → B1-R21 y controles de comandos; el contrato anterior de ausencia de todo efecto se limita ahora a efectos reales |
| 12 | REUSE_WITH_ADAPTATION → B1-R20; JSON mínimo incluye evidencia de simulación persistente |
| 13 | EXTEND → B1-R22; cobertura de seis espacios y acciones, no únicamente tres vistas de consulta |
| 14 | REUSE_DIRECT de invariantes → B1-R05/18/19; versión, moneda, no mezcla y precisión por contrato |

Traza de los 18 criterios estratégicos: SR-AC01→R02; 02→R03; 03→R05/06; 04→R11; 05→R07/08/15; 06→R09; 07→R10/21; 08→R12/14; 09→R08/13/14; 10→R17; 11→R16/11; 12→R18; 13→B2-R01–04; 14→R20; 15→R21; 16→R22; 17→R23; 18→R24. En esa traza, Rnn sin prefijo significa B1-Rnn. Así se conserva cada intención sin confundir la aceptación estratégica previa con el freeze de sus detalles. [V]

## 10. Guion de demostración y criterio de cierre

Guion candidato de 10–15 minutos, acompañado por una batería independiente que no se oculta detrás de la narración:

1. Abrir contexto D6 y una oportunidad; identificar ancla/proveedor/deudor y la necesidad.
2. Cotizar F10M; explicar líquido9,8M y MC1 esperado69.600, con los supuestos del contrato.
3. Comparar una alternativa completa y otra incompleta; explicar por qué una tasa aislada no permite ranking.
4. Mostrar firma pendiente, responsable y antigüedad; intentar avanzar y observar el bloqueo.
5. Registrar marcas y decisiones simuladas con principales distintos; cambiar una versión para demostrar invalidación.
6. Mostrar recursos por fecha, reservar y programar; el checker confirma únicamente cuando procede.
7. Contrastar cobro puntual con atraso en ejecuciones separadas; aplicar un pago parcial y un reverso elegible.
8. Reconstruir caja/contribución, mostrar evidencia/export y explicar una limitación institucional.

La evaluación del propietario debe incluir una variante no memorizada de cálculo y un bloqueo. Su defensa es evidencia personal, no una certificación producida por el agente. Si B1-R24 no se evalúa, se informa DEMO_SOFTWARE_VERIFIED pero PERSONAL_DEFENSE_NOT_RUN, si y solo si la evidencia de software efectivamente existe; hoy ambos están NOT_RUN. [V], [H]

### 10.1 Paquete que se somete a G51

La aceptación propuesta comprende: B1-R01–24; B2-R01–04 como contrato de ampliación separado; seis JTBD; perfiles/segregación; semántica de estados; once definiciones de métrica; flujo UX; fixture mínimo; requisitos negativos; exclusiones y disposiciones de M01. El anexo financiero y la revisión independiente deben ser consistentes y estar identificados por SHA. Una incompatibilidad material entre documentos impide recomendar el freeze hasta corregirla.

**Texto candidato para decisión del propietario:** «Acepto G51 del contrato FOI-PRODUCT-CONTRACT-002 y su anexo financiero, en el commit identificado por PE-00 y revisado por PE-07. Acepto B1 como primer producto demostrable y B2 como ampliación posterior con aceptación de entrega propia; los requisitos, métricas, exclusiones y disposiciones históricas aquí definidos. Autorizo continuar la ingeniería documental G52 y preparar los encargos de Codex. Esta aceptación no autoriza programación, Figma, merge, infraestructura ni operaciones reales». El texto es propuesta, no una aceptación ya emitida.

La elección de Codex ya está registrada para futura construcción. No cambia la naturaleza de G51: antes de un despacho de implementación deben existir contrato técnico, baseline, rutas, dependencias, pruebas y autorización correspondiente. El [plan de preparación](03-CODEX-READINESS-PLAN.md) identifica ese trabajo sin fingir que Codex fue lanzado.

### 10.2 Estado de revisión y reservas

PE-01 verificó composición y trazabilidad documental, reutilizando los insumos; no ejecutó pruebas de aplicación ni nueva investigación de mercado. La comprobación de 28 requisitos y sus casos positivos/negativos no acredita resultados. PE-07 debe revisar coherencia con el anexo de dominio y la propuesta técnica antes de recomendar G51. Publicación y lectura posterior corresponden a PE-00.

Conservar OLA1 originales incompletos, R07-C original/hashes y resultados históricos, R11 defensa privada, R12 acceso/licencia/representatividad, R13 sin aceptación retrospectiva, PostgreSQL/RLS/concurrencia, BPMN formal, seguridad/restore, revisión jurídica y validación institucional pendientes. Estas reservas no impiden especificar un ejercicio D6; sí impiden afirmar producción, solvencia, cumplimiento, adopción o beneficios medidos. [Q]

## Fuentes y alcance de lectura

- [A · Decisión y despacho vigentes](https://github.com/dante59/Financial/issues/1#issuecomment-7486740618): fuente de autoridad y H-CREDYT-03, lectura disponible en la sesión; no validación institucional.
- [V · Visión estratégica y SR-AC01–18](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/01-VISION-AND-SCOPE.md): lectura focalizada de alcance/criterios/demo/decisiones.
- [F · Modelo financiero y operativo](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/03-FINANCIAL-OPERATING-MODEL.md): estados, precio/capital, casos y criterios consumidos; no reejecución.
- [AR · Arquitectura/UX/IA](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/04-ARCHITECTURE-UX-AI-GOVERNANCE.md): contratos de comportamiento y límites, lectura focalizada.
- [Q · Dictamen estratégico](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/07-INDEPENDENT-REVIEW.md): alcance/reservas recuperados; no sustituye dictamen G51 nuevo.
- [H · PRD M01 histórico PE-01](https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md): leído íntegro, 14 Must/10 decisiones conservados como historial.
- [S1 · SA-PE-01 JTBD](https://github.com/dante59/Financial/blob/ba27110735766f10b4275a851494bde2893200db/docs/05-engineering/workstreams/PE-01/SA-PE-01/T0.md), [S2 · SA-PE-02 requisitos](https://github.com/dante59/Financial/blob/c65250899df66831dae6681ac21f55c28141df0d/docs/05-engineering/workstreams/PE-01/SA-PE-02/T0.md), [S3 · SA-PE-03 aceptación](https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md): JTBD/criterios/método de evidencia recuperados; no cambios a sus originales.
- AGENTS y FOI-RESEARCH-MASTER-002 V2.1 leídos desde el cache recuperado; último STATE y gates consumidos como historia, con precedencia de los permisos actuales. main se volvió a consultar en esta unidad y coincide con el baseline; issue #2 conserva el retorno estratégico previo, sin nuevo CLAIM incompatible observado.

[A]: https://github.com/dante59/Financial/issues/1#issuecomment-7486740618
[V]: https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/01-VISION-AND-SCOPE.md
[F]: https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/03-FINANCIAL-OPERATING-MODEL.md
[AR]: https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/04-ARCHITECTURE-UX-AI-GOVERNANCE.md
[Q]: https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/07-INDEPENDENT-REVIEW.md
[H]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[S1]: https://github.com/dante59/Financial/blob/ba27110735766f10b4275a851494bde2893200db/docs/05-engineering/workstreams/PE-01/SA-PE-01/T0.md
[S2]: https://github.com/dante59/Financial/blob/c65250899df66831dae6681ac21f55c28141df0d/docs/05-engineering/workstreams/PE-01/SA-PE-02/T0.md
[S3]: https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md
