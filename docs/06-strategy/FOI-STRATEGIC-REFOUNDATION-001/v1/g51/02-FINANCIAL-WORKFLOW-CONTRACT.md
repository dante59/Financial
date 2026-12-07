# G51 — Contrato financiero y de preparación del desembolso simulado

**TASK_ID:** SR001-G51-PE02-DOMAIN · **MESSAGE_ID:** SR001-G51-PE02-M01 · **AGENT_ID:** PE-02 · **PARENT:** PE-00.  
**Versión:** 0.1 CANDIDATE · **Fecha:** 2026-12-07 · **Fase:** B, ingeniería de producto.  
**Estado:** DOCUMENTED / OWNER_DECISION_PENDING G51. Construcción y pruebas de aplicación NOT_RUN.

## 1. Autoridad, evidencia y alcance

El [registro de decisión del propietario](https://github.com/dante59/Financial/issues/1#issuecomment-7486740618) acepta SR-D01–05 del PR43 en `a6b1a42fc9509c6b274706ade7c70fbaabb7270a`: B1 factoring completo, B2 confirming compacto, persistencia D6 como requisito y preparación del nuevo contrato. **No acepta G51 ni permite programar.** Codex es la herramienta elegida para construcción futura; no se despacha implementación. Main permanece como baseline `187fcc4ea6dc274d2a9870cc0c02aff51816befd`.

Se reutilizan [modelo financiero estratégico, §§5–10](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/03-FINANCIAL-OPERATING-MODEL.md), [visión B1/B2](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/01-VISION-AND-SCOPE.md), [arquitectura](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/04-ARCHITECTURE-UX-AI-GOVERNANCE.md) y [revisión independiente](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/07-INDEPENDENT-REVIEW.md). También UE/RC/EX/SLA de SA04–06 y corrección REV19-02, identificados por SHA en ese paquete. No se repiten investigaciones ni laboratorios.

**H-CREDYT-03:** «conseguir firma y desembolsar» es observación informal de demora; «recursos de la financiera» motiva caja/fondeo por fecha. La expresión original «tasa de otros clientes es más bajo» quedó primero con comparador UNIDENTIFIED. La [aclaración posterior H-CREDYT-03b.1](https://github.com/dante59/Financial/issues/1#issuecomment-7487101772) identifica a **Xepelin como referencia percibida**, pero tasa, contrato, fechas, cliente y equivalencia continúan UNKNOWN. La percepción sobre clientes/antecedentes de Xepelin y Tanner no acredita sus políticas. Menor tasa no demuestra mayor riesgo asumido. No se infieren tarifas vigentes, trato discriminatorio o pérdidas comerciales.

Este contrato concreta producto D6: importes CLP, firmas ficticias, controles, decisiones humanas simuladas y movimientos sintéticos. No emite cotizaciones comerciales, facturas tributarias, cesiones, firmas electrónicas legales ni comprobantes bancarios. B1 muestra costo, MC1 esperado, caja, exposición y esperas; VAN/TIR y pools TDABC permanecen documentación de referencia, fuera de la aplicación inicial.

## 2. Contexto, reloj y contrato monetario

Todo hecho pertenece a `scenario_id`, `generation_id`, `run_id`, `economic_right_id` cuando corresponda y versiones de producto, política, oferta y expediente. La misma empresa puede tener varios roles; cedente, deudor, comprador y fuente de fondeo no se duplican como empresas por ese motivo. Tres derechos componen un ledger documental común, definido en §8.

**Política D6 FW-POL-001:** moneda CLP; importes contractuales con escala2; tasas como fracciones exactas; redondeo half-up al componente final. Totales derivan de componentes contractuales, sin segundo redondeo; residuos se conservan. Dinero presentado no alimenta cálculos. Esta versión no reescribe escalas históricas CORE/R13. Identidades de saldo y caja tienen tolerancia0; faltantes no se sustituyen por cero.

**CAL-FW-001:** fecha D0=2027-01-04; reloj de demostración UTC−03:00 fijo, sin afirmar calendario legal; ventanas de servicio lunes–viernes09:00–17:00, corte sintético de confirmación16:00. No hay feriados en esta política ficticia. D30=2027-02-03 y D40=2027-02-13. Interés usa días calendario reales ACT/360, independientemente de ventanas de atención. Fechas valor, vencimiento, hecho y conocimiento son campos distintos.

Los tiempos de atención son condiciones de demo, no SLA de Credyt. El reloj avanza explícitamente y registra ese avance; recargar una página no modifica el tiempo financiero. La prioridad o la urgencia no cambia fechas ni elimina requisitos. Hasta conocer firmas/condiciones pendientes, la fecha prometida es N/D; se muestran responsable, edad y siguiente acción. Una programación para13:00 es un hito propuesto sujeto a revalidación, no promesa de pago.

### B1: fórmula del caso aceptado como referencia

Para nominal `F`, descuento total `q` sobre F y comisión inicial `C`, ingreso contractual esperado `I=Fq+C`; retención reembolsable `H` separada; líquido inicial `D=F−I−H`. La variante construible inicial tiene H=0; H distinto se utiliza únicamente en comparación documental de ofertas, sin habilitar su desembolso en B1. Impuestos y otros cargos no definidos no se asumen cero en una oferta externa.

El contrato exige F>0, 0≤q<1, C≥0, H≥0 y D>0; moneda, base y horizonte son obligatorios. Un importe inválido se rechaza; uno necesario desconocido mantiene el cálculo N/D y bloquea su uso financiero. Fondeo80%, PD y LGD son parámetros versionados del seed, no controles para calibrar riesgo real. Límites técnicos de transporte y capacidad se concretan en G52.

El perfil B1 construible usa deuda `B=0,80D`, propios `D−B`, costo externo CV=12.000 y fondeo anual simple12% sobre deuda viva durante30 días. `CF=B×0,12×30/360`; `EL_quote=F×0,01×0,40`; `MC1_quote=I−CF−EL_quote−CV`. El ingreso/EL es expectativa del contrato, no reconocimiento contable ni transferencia. El mínimo MC1 D6 para este flujo es0; no se anuncia como precio que cubre fijos, capital o rentabilidad institucional. No se permiten excepciones manuales a este mínimo dentro del primer perfil.

## 3. Firmas y decisiones: evidencias diferentes

### 3.1 Registro de firma ficticia

El expediente B1 exige dos perfiles de firmante sintético: `SIG-CLIENT-REP` y `SIG-FINANCE-REP`. Los personajes y su representación están definidos en el seed. Formalización registra cada declaración ficticia con `signature_record_id`, perfil/entidad representada, registrador autorizado, versión exacta de documento/oferta, importe, moneda, plazo, condiciones identificadas, instante de solicitud/registro, vigencia y marca `SIMULATION_DECLARATION`.

El registro no autentica una firma externa: acredita que un usuario autorizado de la demo introdujo un hecho sintético. No necesita identidad de un cliente real, carga de documentos ni proveedor de firma. La representación ficticia debe ser válida para la entidad y documento del escenario. La misma declaración no cubre otro firmante o entidad.

Estados de formalización: **PENDING**, **SIMULATED_COMPLETE**, **STALE**. `SIMULATED_COMPLETE` exige los dos registros requeridos, actuales y compatibles; no basta que existan dos filas. La firma pendiente indica quién falta. Cambiar monto, plazo, tasa, comisión, beneficiario, moneda o condición material crea versión nueva y deja firmas anteriores STALE para ella. La historia conserva su validez respecto de la versión antigua, sin transferirla a la nueva.

### 3.2 Evaluación y decisión humana simulada

Riesgo documenta evaluación y hallazgos; el aprobador registra decisión con contexto, versiones, importe máximo, plazo, condiciones, vigencia y motivo. Firma, evaluación y aprobación no se sustituyen. La decisión es APPROVED, CONDITIONAL, REJECTED o INVALIDATED/EXPIRED; una condición no satisfecha impide el control dependiente. Comercial no concede aprobación ni cambia cupos desde una cotización.

Una nueva versión material obliga a revisar decisión, firmas, programación y reserva afectadas. La reserva anterior continúa ocupando recursos hasta liberación o reconciliación confirmada; invalidar una oferta no crea disponibilidad. Conservar autoridades independientes: comercial prepara, riesgo evalúa, aprobador decide, formalización registra, tesorería preparadora reserva/programa y tesorería verificadora confirma la instrucción simulada. El maker no puede ser su propio checker. Repriorizar casos no autoriza a saltar ninguna condición.

### 3.3 Análisis financiero demostrable

Se incluyen tres cálculos sobre antecedentes agregados D6, todos del mismo corte D0−1, moneda CLP, entidad y perímetro. No constituyen estados financieros reales ni scoring.

| Entidad | Activo corriente | Pasivo corriente | Activo total | Pasivo total | Patrimonio |
|---|---:|---:|---:|---:|---:|
| A | 18.000.000 | 12.000.000 | 40.000.000 | 24.000.000 | 16.000.000 |
| B | 8.000.000 | 4.000.000 | 15.000.000 | 9.000.000 | 6.000.000 |
| N | 45.000.000 | 30.000.000 | 100.000.000 | 55.000.000 | 45.000.000 |

**FW-RISK01:** liquidez corriente=activo corriente/pasivo corriente; A1,5; B2; N1,5. Denominador0 o campo faltante=N/D, sin convertirlo en liquidez infinita. **FW-RISK02:** capital de trabajo=activo corriente−pasivo corriente; A6M, B4M, N15M; puede ser negativo sin ser error aritmético. **FW-RISK03:** endeudamiento=pasivo total/activo total; A60%, B60%, N55%; activo0 o campo faltante=N/D. Se preserva razón exacta y porcentaje de presentación separado.

Todos tienen grano entidad/corte/versión. Activo=pasivo+patrimonio, corrientes no superiores a totales y unidades coincidentes son controles de coherencia; una contradicción impide declarar completa la evaluación. No se mezcla un balance consolidado con una deuda individual. Los ratios no asignan PD ni aprueban crédito automáticamente: el evaluador deja interpretación/limitaciones y el aprobador toma una decisión D6 documentada.

Antecedentes comerciales y obligaciones tributarias son dimensiones separadas: fuente autorizada, corte, tipo de obligación, saldo si existe, estado y calidad, posibles disputa/convenio y evidencia. No existe booleano universal «sin DICOM/sin TGR». UNKNOWN no equivale a limpio ni a incumplidor; un dato reportado no acredita que esté vigente o vencido. Su consulta externa no forma parte de B1. Los perfiles ficticios declaran su información D6 y las limitaciones; una condición que el perfil requiera verificar no se cierra con UNKNOWN. La demo no deduce políticas de Xepelin/Tanner ni construye una integración o score real con esos antecedentes.

## 4. Recursos, reservas y confirmación simulada

### 4.1 Disponibilidad financiera

Se distinguen límite del cedente, deudor y grupo; límite de programa B2; nominal elegible; capacidad utilizable de la línea de fondeo; caja propia y buffer por fecha. Un límite comercial alto no origina dinero. Las dimensiones de exposición del mismo derecho no se suman como carteras diferentes.

Para el caso base: caja propia2.500.000, buffer500.000, capacidad externa utilizable8.000.000; F=10M, D=9,8M, B=7,84M, CV=12.000. La reserva necesaria ocupa **7.840.000 de línea y1.972.000 de caja propia** —propios de desembolso1.960.000 más costo externo12.000—. Antes de pagar, caja contable sigue2.500.000, pero quedan28.000 libres sobre reserva y buffer. Después de confirmar, el préstamo/disembolso/CV producen caja528.000; reserva consumida0 y disponible sobre buffer28.000. Restar otra vez1.972.000 sería doble consumo.

La proyección fecha por fecha incluye compromisos anteriores una vez; una reserva y el movimiento planificado correspondiente no se cuentan ambos como salidas adicionales. Cobros esperados se rotulan proyecciones y se estresan; nunca aparecen como caja ya recibida. Fuente no disponible o condición desconocida bloquea su disposición. No existe refinanciación implícita cuando un cobro se retrasa.

### 4.2 Ciclo de reserva financiera

Estados: **NOT_RESERVED → RESERVED → CONSUMED** o **RESERVED → RELEASED**. Su identidad contiene operación/versión, titularidad, importe de caja/línea, fecha objetivo, caducidad y evidencia. `reservation_valid` es verdadero solo mientras coincidan condiciones y vigencia. `release_status` distingue NOT_REQUIRED, REQUIRED, REQUESTED y CONFIRMED.

Tesorería puede reservar con evaluación y decisión compatibles aunque falte alguna firma, para una fecha objetivo y plazo explícitos. La firma pendiente sigue bloqueando confirmación; la reserva tiene coste de oportunidad visible. Una reserva vencida permanece RESERVED, `reservation_valid=false`, `release_status=REQUIRED`: **la caducidad impide consumirla, pero no la libera automáticamente**.

Liberar exige identidad exacta, autoridad de tesorería, motivo y evidencia de ausencia de movimiento o cancelación/fallo confirmado sin efecto. Se registra RELEASE_REQUESTED y luego RELEASE_CONFIRMED; solo el segundo devuelve sus importes. Una solicitud en estado UNKNOWN conserva indisponibilidad. Una liberación antigua no afecta la nueva reserva de la misma operación. Cambiar reserva exige liberar/reconciliar la anterior y crear otra identidad; no editar saldos para cuadrar.

Esta reserva financiera es distinta del límite técnico LIMIT14/SEC20-B04. Se reutiliza el principio de no liberar por incertidumbre, pero este contrato no demuestra cese de ejecución ni cierra B04. Atomicidad, recuperación y autoridad técnica se especifican/probarán en G52–54.

### 4.3 Preparación, programación y movimiento

Movimiento: **NOT_SCHEDULED**, **SCHEDULED**, **CONFIRMED_SIMULATED**, **FAILED**, **UNKNOWN**, **CANCELLED**. FAILED significa efecto cero confirmado; UNKNOWN significa resultado aún no reconciliado y prohíbe un nuevo intento como otra intención. CANCELLED requiere evidencia de que la instrucción no consumió fondos. Un timeout no decide entre estos estados.

`READY_TO_SCHEDULE` es una evaluación derivada de contexto, oferta, expediente, decisión, firmas, límites, reserva válida y recursos suficientes en la fecha prevista. `READY_TO_DISBURSE_SIMULATED` agrega movimiento SCHEDULED, instante dentro de su ventana y autoridad vigente del checker. Ninguno es editable. La confirmación reevalúa **todas** las condiciones sobre la versión actual, aunque antes se mostrara verde.

La confirmación sintética registra como unidad coherente disposición de fondeo, desembolso, CV, consumo de reserva, exposición y evidencia. Un resultado parcial o incierto no se presenta como éxito. Reintentar la misma intención devuelve su resultado identificado; no genera otro préstamo o pago. Si cambia la intención, debe tener nueva identidad y superar nuevamente controles, sin eludir la protección de derecho ya financiado.

## 5. Comparación de precios sin inventar el comparador

Cada alternativa informa actor que paga, nominal y moneda, fecha/efectivo inicial, pagos o devoluciones posteriores, plazo, base de tasa, comisiones con momento de cobro, retención, impuestos, recurso/garantías, condición de elegibilidad y vigencia. **La referencia reportada es Xepelin; sus términos concretos siguen UNKNOWN y no permiten una comparación de precios verificada.** UNIDENTIFIED se conserva como estado histórico y como caso negativo genérico. No se pide documentación privada para completar la demo ni se atribuyen Q-A…Q-U a ninguna compañía.

El comparador produce COMPARABLE, CONDITIONS_DIFFER o NOT_COMPARABLE. COMPARABLE requiere mismo derecho/necesidad, fechas, moneda, obligación final y condiciones económicas relevantes; se muestran líquido y costo monetario total. Diferente plazo, retención o recurso produce CONDITIONS_DIFFER y comparación explicada de flujos, sin ganador automático. Campo necesario desconocido produce NOT_COMPARABLE con lista de faltantes; nunca se completa desde una tasa publicitaria.

Para un derecho10M, alternativas exclusivamente D6:

| ID | Condiciones | Flujos recibidos por proveedor | Costo monetario total | Resultado |
|---|---|---|---:|---|
| Q-A | q2% total,30d, sin comisión/retención | D0 +9.800.000; D30 sin devolución | 200.000 | Referencia |
| Q-B | q1,5% total +80.000 de comisión inicial,30d | D0 +9.770.000 | 230.000 | COMPARABLE con Q-A: tasa menor, costo30.000 mayor |
| Q-C | 1,2% por30d simple, duración60d, sin comisión | D0 +9.760.000 | 240.000 | CONDITIONS_DIFFER: vencimiento60d; no ranking como si fueran30d |
| Q-D | q1,5% total,30d; retención500.000 reembolsable | D0 +9.350.000; D30 +500.000 si cobro íntegro conforme al supuesto | 150.000 | CONDITIONS_DIFFER: menor costo nominal, menor liquidez inicial y devolución condicionada |
| Q-U | «1,0%» sin base, comisiones ni vencimiento conocidos | N/D | N/D | NOT_COMPARABLE |

Costo nominal del descuento del derecho=`F−líquido inicial−devoluciones previstas+pagos adicionales del proveedor`, sin duplicar un cargo ya deducido. H es dinero retenido recuperable bajo condiciones, no ingreso de la financiera ni costo consumido. La comparación conserva esa contingencia; si se desconoce cuánto/cuándo se devuelve H, costo total=N/D y NOT_COMPARABLE. Q-C/Q-D son alternativas de comparación, fuera del perfil desembolsable B1 de30 días y H0. No se inventa un cambio de vencimiento sobre una factura existente.

No se denomina CAE legal a una anualización ilustrativa. B1 no necesita una tasa anual equivalente para cumplir esta comparación; fechas, dinero recibido y costos bastan. El precio no se reduce automáticamente para igualar otra oferta. Las decisiones de precio/condición son humanas y deben respetar controles y una versión nueva.

## 6. Cartera, pagos y resultados

`PAYMENT_SIMULATED_RECEIVED` registra dinero ficticio con fuente `D6_SCENARIO`; no acredita una transferencia bancaria. El recibo y su aplicación son hechos distintos: caja puede aumentar mientras el dinero queda no aplicado. Saldo del derecho=`nominal−aplicaciones netas válidas`, sin sumar snapshots. Una aplicación que exceda el saldo, use moneda ajena o tenga identidad conflictiva se rechaza. Un recibo legítimo puede exceder el saldo: el excedente permanece no aplicado, nunca se fuerza contra una factura inexistente.

Reversar una aplicación libera su remanente hacia dinero no aplicado; **no revierte la caja recibida**. Reversar un movimiento de caja sería otra operación con otro contrato, fuera del primer perfil. Original, parciales y final se conservan; el final cancela solo remanente de cada hoja. Reaplicar crea nueva identidad y no rehabilita el remanente del original. Conciliación exige cobertura y diferencias por partida; neto0 con bruto positivo no significa conciliado.

MC1_quote sigue siendo la expectativa identificada al cotizar. Caja realizada en D6 depende de pagos y fondeo efectivos del escenario. Al cobrar, no se paga EL nuevamente. Un saldo vigente/EL restante calculado a otro corte no reescribe la cotización histórica. La presentación separa margen esperado, saldo, caja y eventual excedente realizado; no llama utilidad contable a ninguno sin contrato contable.

## 7. Invariantes del producto y actores

Todos son requisitos candidatos para G51; pruebas futuras NOT_RUN.

En los oráculos, **sin efecto** significa sin nueva disposición, desembolso, exposición, consumo/liberación de reserva ni alteración de una decisión o versión empresarial. Sí se permite y exige cuando corresponda registrar de forma segura el rechazo y su auditoría. Denegar un comando no exige borrar su evidencia ni omitir todo evento técnico.

| ID | Invariante verificable |
|---|---|
| FW-INV01 | Lecturas, comandos y evidencia conservan escenario/generación/run, moneda y versiones; no mezclan contextos. |
| FW-INV02 | Un derecho económico no puede financiarse dos veces, aunque cambien producto, cedente presentado, intención o identidad técnica. |
| FW-INV03 | Importes contractuales y repartos conservan total a escala definida; N/D, rechazo y cero son distintos. |
| FW-INV04 | Comparación incompleta devuelve NOT_COMPARABLE; diferencias materiales se explican sin recomendar un ganador universal. |
| FW-INV05 | Firma sintética exige registrador autorizado, perfil/representación, entidad y documento/oferta exactos. |
| FW-INV06 | Cambio material invalida controles dependientes y preserva sus versiones anteriores; no libera reservas por efecto lateral. |
| FW-INV07 | Evaluador, aprobador, formalización, tesorería y maker/checker actúan dentro de permisos; urgencia no crea privilegio. |
| FW-INV08 | Preparación es predicado derivado; la confirmación revalida condiciones, ventana y autoridad actuales. |
| FW-INV09 | Límite cliente/deudor/grupo, fondeo utilizable y caja/buffer por fecha se satisfacen por separado. |
| FW-INV10 | Reserva vencida/incierta ocupa recursos hasta liberación confirmada de esa identidad; caducidad no equivale a disponibilidad. |
| FW-INV11 | Consumir reserva y crear flujos/exposición no duplica importes; reserva sustituida no recibe liberación de la anterior. |
| FW-INV12 | Reintento de misma intención no duplica efecto; UNKNOWN bloquea nuevo intento financiero hasta reconciliar. |
| FW-INV13 | Plazo de cobro y vencimiento de fondeo son independientes; prórroga exige evidencia nueva. Espera sin deuda no genera interés. |
| FW-INV14 | Recibo sintético, movimiento, aplicación y estado del expediente no se sustituyen entre sí. |
| FW-INV15 | Principal, ingreso, MC1 esperado, EL, caja y costo se separan; no se paga EL ni se deduce CV/CF dos veces. |
| FW-INV16 | Aplicaciones netas, saldo y no aplicado reconcilian con movimientos únicos; neto y bruto se muestran con cobertura. |
| FW-INV17 | Reversos acumulados no exceden el original por hoja; el final usa remanente, reaplicación es identidad nueva. |
| FW-INV18 | Reset produce generación nueva, conserva trazabilidad de anterior y rechaza comandos, firmas y reservas antiguos; alternativas no se suman. |

Comercial puede crear/cambiar propuesta y prioridad, no editar límites o saldos. Riesgo evalúa y aprobador decide; formalización registra declaraciones D6. Tesorería preparadora, maker, reserva, solicita liberación, registra prórroga sintética y programa; tesorería verificadora, checker distinto, confirma. Cartera registra recibos/aplicaciones y solicita reversos con motivo. El revisor de conciliación verifica partidas. Todos los privilegios se limitan al escenario. Cambiar la etiqueta del rol bajo el mismo principal no satisface maker/checker: se exigen principales D6 autorizados y distintos. Un presentador puede alternar esos personajes ficticios de forma explícita; ello demuestra el control sobre identidades D6, no la segregación institucional entre personas reales. G52 fijará la autenticación y evidencias técnicas de este resultado.

## 8. Ledger documental común y doce episodios

### 8.1 Semilla única FW-LEDGER-001

Empresa ficticia A=`D6-Proveedor-Sur-A`, B=`D6-Proveedor-Sur-B`, comprador/pagador N=`D6-Ancla-Norte`. Derechos R1=6M y R2=4M de A contra N, vencimiento D30; R3=3M de B contra N para B2, originación D31 y vencimiento D61. R1+R2 forman operación F01 nominal10M; R3 no integra F01. No hay RUT, factura real ni datos institucionales.

Cash opening2,5M; buffer0,5M; línea externa utilizable8M; límite A15M, B5M, deudor N12M y grupo N15M. Límites de crédito se expresan en nominal pendiente más nominal reservado de derechos únicos. Reserva de caja/línea se calcula sobre líquido y CV. Políticas y límites son D6; las dimensiones no son intercambiables.

F01: Q-A vigente hasta D0 15:00, decisión D6 hasta D0 16:00, dos firmantes requeridos cuya validez de uso termina con su oferta, préstamo7,84M pagadero D30, interés78.400, CV12.000 a D0. La reserva positiva se crea12:20 para13:00 y caduca13:30; ningún plazo es corporativo. Una aplicación pro rata sobre R1/R2 usa hojas60/40. Los episodios comparten estas entidades y libro de hechos. `RUN-HAPPY` enlaza WF01→WF04→WF06→WF07→WF08; `RUN-STALE`, `RUN-RELEASE` y `RUN-LATE` son bifurcaciones documentales identificadas; `RUN-B2` continúa el cierre de WF08; WF05 no mueve fondos. No se suman ramas ni se reutilizan eventos entre runs. Son especificación de fixture, **no seed materializado**.

### 8.2 Oráculos positivos y negativos

| ID / punto de partida | Acción y resultado positivo esperado | Negativo que debe observarse |
|---|---|---|
| **WF01 — firma pendiente**, RUN-HAPPY inicial | Solicitud de firmas09:20; solo cliente registrado09:35; corte12:00: PENDING, falta firma financiera, espera160 minutos, caja2,5M, deuda0. Análisis A: liquidez1,5, capital de trabajo6M, endeudamiento60%, sin aprobación automática. | Intentar confirmar no crea movimiento ni exposición; urgencia o ratios favorables no eliminan el pendiente. |
| **WF02 — versión sustituida**, bifurca WF01 | Completar firma12:05 y crear oferta v2 q1,8%12:10: D9.820.000, B7.856.000, CF78.560, MC1 49.440. Firmas/decisión v1 quedan ineficaces para v2. | Reutilizar firmas/decisión/reserva v1 para v2 es rechazado. Variante con pasivo corriente faltante: FW-RISK01/02 N/D y evaluación incompleta; no se inventa solvencia. |
| **WF03 — reserva vence**, bifurca preparación válida | Reservar F01: línea ocupada7,84M; caja reservada1,972M; libres28k. Caduca: reserva sigue ocupada. Release confirmado tras demostrar ausencia/cancelación sin efecto devuelve exactamente esos importes. | RELEASE_REQUESTED, timeout o caducidad solos no devuelven fondos. Si movimiento UNKNOWN, liberación/segunda reserva que lo evada quedan bloqueadas. |
| **WF04 — confirmar F01**, continúa WF01 con firma financiera12:15 | Reserva válida12:20 hasta13:30; maker programa13:00, checker distinto confirma13:00 antes de corte16:00 y expiraciones. Flujos +7,84M−9,8M−12k; caja528k; deuda7,84M; cartera10M; reserva CONSUMED. | Firma/decisión vencida, ventana cerrada, maker=checker o doble intención sobre R1/R2: sin efecto. Retry idéntico conserva los mismos totales. |
| **WF05 — precios**, lectura sobre R1/R2 | Comparar Q-A/Q-B:230k frente200k, líquido9,77M frente9,8M; Q-C/Q-D muestran plazo/retención y CONDITIONS_DIFFER. | Q-U devuelve NOT_COMPARABLE; no se asigna menor precio por ver «1,0%». No hay reserva/desembolso de Q-C/Q-D en B1. |
| **WF06 — pago parcial**, RUN-HAPPY después WF04 | D20: recibo P1=3M; caja3.528.000. Antes de aplicar: no aplicado3M, saldo10M. Aplicar1,8M a R1 y1,2M a R2: no aplicado0, saldo R1=4,2M/R2=2,8M,total7M. | Reintentar P1 no suma caja; recibir no implica aplicar. Deuda permanece7,84M y no se recalcula interés como si se hubiera amortizado. |
| **WF07 — reversos**, continúa WF06 | Reverso parcial de aplicación original0,6M/0,4M: no aplicado1M, saldos4,8M/3,2M. Final reversa solo1,2M/0,8M: no aplicado3M,saldo10M. Reaplicar3M con nueva identidad restaura saldos4,2M/2,8M. Caja continúa3.528.000. | Reverso final por1,8M/1,2M tras parcial excede remanente y se rechaza; reaplicar no permite volver a reversar original agotado. |
| **WF08 — cierre puntual**, continúa WF07 | D30: P2=7M aplicado4,2M/2,8M; cartera0, no aplicado0,caja10.528.000. Servicio deuda7,84M+78.400 deja2.609.600; línea utilizable8M. Excedente realizado109.600; MC1_quote69.600. | No restar EL40k como salida ni llamar ingreso a recuperación10M; saldo pagado sin aplicaciones queda inválido. |
| **WF09 — atraso**, RUN-LATE bifurca WF04 sin P1/P2 | Sin cobro al D30: caja proyectada−7.390.400, necesidad7.890.400 para buffer. Otra rama con prórroga explícita10d: CF104.533,33, MC1_quote revisado43.466,67, caja final D40=2.583.466,67. | No renovar deuda ni crear caja automáticamente; la proyección negativa se presenta como brecha. Antes de cobro/prórroga reconciliada, nueva colocación no consume recursos inexistentes. |
| **WF10 — B2 no elegible**, RUN-B2 a partir WF08 | R3 existe, pero programa/compromiso comprador o elección proveedor ausentes: lista exacta de bloqueos, derecho no financiado. | Tener un comprador conocido, factura o tasa atractiva no habilita confirming; no usar firma de F01 para R3. |
| **WF11 — B2 compacto**, continúa WF10 con controles válidos | Programa P-N v1, cupo5M y R3 aprobado; proveedorB elige anticipo; q1,5%,D2.955.000,B2.364.000,CV8k,CF23.640,EL6k,MC1 7.360. Al D31 caja2.010.600, cartera3M; al D61 cobro/deuda/interés dejan2.622.960. | Antes de liquidar F01, F01+R3=13M excede límite deudor12M y recursos disponibles: bloquea. Después de financiar R3, intentar factoring del mismo derecho se rechaza aunque sea otro producto. |
| **WF12 — reset/aislamiento**, bifurca cualquier run | Reset crea generación siguiente desde semilla y conserva referencia a anterior; caja nueva2,5M y exposición0 pertenecen solo al nuevo contexto. | Comando/firma/reserva/export con generación anterior no modifica ni revela la nueva; cifras de runs alternativos no se suman en una misma cartera. |

### 8.3 Confirming B2: condición adicional completa

P-N v1 contiene ancla N, cupo5M, vigencia D31…D61, proveedorB elegible, obligación R3 por3M al D61 y compromiso de pago ficticio documentado. La elección del proveedor y sus términos se registran aparte de la aprobación del comprador. Firma/representación requerida se define por ese programa y oferta; no se copian los dos registros B1 como evidencia de otras partes.

Para B2, PD_quote0,5%, LGD40%, fondeo80% a12% ACT/360, CV8.000 son supuestos históricos escalados al nominal3M. El cobro al comprador liquida el derecho del financista y no crea otra factura o una segunda cuenta por pagar. El programa puede listar obligaciones sin que el proveedor elija anticipo; esa selección, por sí sola, no desembolsa. Expiración, cancelación o modificación del compromiso impide usarlo para una nueva confirmación y conserva el efecto de operaciones ya registradas; no borra obligaciones existentes.

## 9. Métricas: fórmula, grano y ausencia de datos

Son contratos locales FW-MET; no reenumeran el catálogo histórico de184 KPI. Cada cifra muestra contexto, corte, calendario y versión. Una denegación de autorización no se transforma en N/D financiero.

| ID / medida | Fórmula y grano | Tiempo, null y lectura |
|---|---|---|
| FW-MET01 Espera de firmas | Minutos transcurridos UTC entre solicitud para versión vigente y último firmante requerido válido; si pendiente, edad al corte por separado. Una duración por oferta, no suma de esperas solapadas. | Sin solicitud/timestamps compatibles=N/D; WF01=160min al12:00. Versión nueva abre su propia espera; tiempo total del caso no se reinicia. Corresponde a B-KPI01. Ventanas CAL-FW regulan atención/confirmación, no recortan esta duración. |
| FW-MET02 Preparación | Resultado de predicados READY_TO_SCHEDULE y READY_TO_DISBURSE_SIMULATED por operación/versión/corte, con lista de bloqueos. | YES/NO/UNKNOWN; política/cobertura faltante=UNKNOWN, noYES. NO identifica cada condición falsa; no porcentaje promedio de casillas. |
| FW-MET03 Espera por recursos | Minutos transcurridos UTC de la unión de intervalos en que requisitos no financieros están completos pero faltan reserva/recursos válidos; por episodio. | Tiempo activo/espera se separan; cobertura incompleta=N/D. No contar dos veces espera simultánea de dos líneas ni atribuir toda espera a tesorería. |
| FW-MET04 Condiciones no financieras→confirmado | Minutos transcurridos UTC desde primera completitud documental, de firmas y decisión de versión vigente hasta confirmación válida; origen excluye reserva/fondeo para capturar su espera. Mostrar interrupciones por pérdida de condición. | Pendiente se muestra edad censurada, no duración concluida; rechazo/cancelación no son desembolso exitoso. Corresponde a B-KPI02; no confundir con READY_TO_DISBURSE, que requiere recursos y programación. |
| FW-MET05 Costo y líquido | D e I/otros flujos según §5 por cotización, moneda y calendario; costo nominal sobre un derecho único. | Impuesto/comisión/retención desconocidos en comparación externa=N/D/NOT_COMPARABLE; cero solo si está explícitamente definido. |
| FW-MET06 MC1 esperado | I−CF−EL_quote−CV por operación/versiones y horizonte contractual. | Falta cualquiera de base/riesgo/costo requerido=N/D; no margen estimado por IA. En negativo puede calcularse, pero el perfil FW-POL-001 no permite desembolsar. |
| FW-MET07 Caja fechada | Inicial + movimientos sintéticos únicos y confirmados hasta t; proyección añade solo compromisos/escenarios identificados sin duplicarlos. | Cobertura completa y saldo0≠N/D. Proyección negativa=brecha, no fondeo. Mostrar actual D6 y proyectada por separado. |
| FW-MET08 Disponible y exposición | Línea utilizable−utilizado−reservado; caja propia−reserva de caja−buffer; nominal pendiente+nominal reservado por cedente/deudor/grupo. | Cada dimensión/unidad por corte; no sumar líneas con restricciones incompatibles ni stock de cortes distintos. Recurso UNKNOWN no se contabiliza como disponible. |

**Oráculo de calendario asociado a WF01:** viernes D4=2027-01-08 16:50 → lunes D7=2027-01-11 09:10, ambos UTC−03:00 fijo, son **3.860 minutos transcurridos**. La intersección con ventanas CAL-FW suma20 minutos de servicio (10+10); esa medida auxiliar se rotula aparte y nunca reemplaza FW-MET01/B-KPI01. Este ejemplo no programa un desembolso fuera del corte16:00 ni modifica la secuencia monetaria del run principal.

## 10. Evidencia, revisión y cierre

Se adjunta `SCENARIO-ORACLES.json`: políticas, entidades, estados,18 invariantes,12 escenarios, importes y fuente. Las validaciones de esta unidad son lectura de contratos, consistencia documental y aritmética necesaria de tablas; no pruebas de aplicación, PostgreSQL, firma, concurrencia, seguridad o Codex. El JSON es un contrato de datos documental; no se presenta como fixture ejecutado.

Para G51, PE-01 debe mapear B1-R01…24/B2-R01…04 a FW-INV/WF/FW-MET sin redefinir su dinero. PE-05 consume estos predicados y casos para preparar contratos G52. Se conserva como bloqueo técnico la atomicidad de reserva/consumo, autorización viva, idempotencia, resolución de UNKNOWN, precisión y aislamiento/reset. No impiden definir resultados de producto, pero sí impiden afirmar implementación aprobada o seguridad eficaz.

Cuatro decisiones quedan concretadas como propuestas para aprobación de producto: dos perfiles de firma ficticia por B1; perfil desembolsable30d/H0 con comparación explicada de otras condiciones; reservas sin liberación por mera expiración; y ledger compartido de tres derechos con doce episodios. Datos reales de Credyt, condiciones del precio referenciado, políticas legales y recursos institucionales continúan desconocidos y no son necesarios para demostrar estos casos sintéticos. Los tres ratios hacen observable el análisis financiero limitado de B1 sin convertirlo en evaluación institucional.

**Retorno:** DOCUMENTED, pendiente de PE-07 y de aceptación G51 del propietario sobre un SHA concreto. No nueva solicitud de autorización documental; no aceptación fabricada ni lanzamiento de Codex.
