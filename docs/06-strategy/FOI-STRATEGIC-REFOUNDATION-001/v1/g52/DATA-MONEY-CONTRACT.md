# G52 — Contrato de datos, dinero e integridad transaccional

**ID:** FOI-DATA-MONEY-CONTRACT-002 · **Versión:** DM52-3 CANDIDATE, correcciones DOM52-01…05 y G52-INT-01.  
**TASK_ID:** SR001-G52-PE03-DATA-MONEY · **AGENT_ID:** PE-03 · **PARENT:** PE-00.  
**Fecha:** 2026-12-07 · **Modo:** DOCUMENTARY_LOCAL_ONLY · **Aplicación/PostgreSQL:** NOT_RUN.  
**Autoridad:** [G51 aceptado y despacho G52](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875).  
**Producto aceptado:** commit `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82`; [contrato financiero](https://github.com/dante59/Financial/blob/624f9ac8e4c53f1cf018d25900c1b41ec3e78c82/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g51/02-FINANCIAL-WORKFLOW-CONTRACT.md).

## 1. Decisión técnica y límites de la entrega

DM52-3 especifica cómo representar y conservar el recorrido B1/B2 aceptado. El primer perfil desembolsable continúa siendo CLP, 30 días y retención cero; MC1 esperado no negativo, dos firmas sintéticas B1 y controles humanos separados. B2 usa el programa y la obligación aprobada del mismo caso, después de B1. Las condiciones distintas siguen siendo comparación, sin ampliar el perfil ejecutable. La [revisión financiera DREV52-1](DOMAIN-REVIEW.md) pide cinco precisiones, incorporadas aquí y pendientes de lectura posterior del revisor; el productor no cierra sus propios hallazgos.

El candidato LOCAL-D6 usa una API supervisada y PostgreSQL local aislado; Cloudflare Worker → Supabase PostgreSQL conserva su condición de destino posterior. El contrato de [arquitectura y autoridad](ARCHITECTURE-AUTHORITY.md) es dueño de admisión, sesiones, permisos, cese y errores públicos. Aquí se fijan tipos, relaciones, transacciones y oráculos de datos. No se escribió SQL ejecutable, seed, aplicación ni configuración; no se instaló o inició PostgreSQL. G52 incluye autorización de programación local, todavía ausente.

Se reutilizan PE03/SA07/SA08/SA09, PE02/SA06 y SA15 mediante sus commits exactos, relacionados en [PE03-SOURCES](evidence/PE03-SOURCES.json). Continúan identidad contextual, granos separados, linaje, precisión exacta, falta de datos explícita, autoridad vigente y revisión de todas las superficies. La prohibición histórica de persistir todo DRAFT se sustituye únicamente por las acciones sintéticas aceptadas en G51; sus contratos originales permanecen intactos. CORE, R13, PL, A1/A2 y los laboratorios mantienen sus propias escalas y poblaciones: sus importes no son filas de la cartera nueva.

## 2. Identidad, revisiones y tiempo

**K52** es `(institution_id, scenario_id, generation_id, run_id, entity_id)`. `institution_id` es el único nombre de transporte y esquema; corresponde conceptualmente al `tenant_id` histórico, sin aceptar ambos como alias de entrada. Una empresa conserva identidad aunque sea cedente, proveedor o pagador en relaciones diferentes. Empresa, derecho, expediente, cotización, operación, movimiento, recibo y aplicación tienen identidades propias.

Todas las FK entre hechos incluyen el contexto completo de ambos extremos. Un identificador local igual en otra institución, escenario o run no es una referencia válida. Los IDs son ASCII de 1–96 caracteres dentro de letras, dígitos, guion y guion bajo; el formato preciso del request/command UUID pertenece a API52. No se normalizan identificadores diferentes para deduplicarlos. Las relaciones con instituciones o plantillas superiores usan la parte de clave expresamente declarada; ninguna FK global sustituye el control de ámbito.

`entity_revision` y `run_revision` son enteros no negativos, transportados como strings canónicos y limitados a 9.223.372.036.854.775.807; se almacenan como bigint. Una mutación empresarial válida incrementa una vez `run_revision` y las revisiones modificadas; replay y rechazo no los incrementan. Las versiones documentales inmutables conservan su ID, revisión, hash de contenido y predecesora. El comando exige `expected_run_revision` y las revisiones pertinentes de objetos; el conflicto se rechaza, sin última escritura ganadora.

Cada hecho conserva, según corresponda: instante simulado de ocurrencia, instante real de registro, fecha valor, vencimiento, vigencia, autor y versión de fuente/política. Los instantes se transportan en UTC ISO 8601 con exactamente milisegundos y sufijo Z, se guardan con zona horaria y se validan antes de persistir; no se redondean fechas de entrada con precisión extra. Fechas económicas usan YYYY-MM-DD y tipo date. El reloj operativo real de autenticación/admisión **no** se toma del reloj financiero D6.

CAL-FW-001 mantiene D0=2027-01-04, UTC−03 fijo, servicio lunes–viernes 09:00–17:00 y corte de confirmación 16:00; son reglas ficticias. El reloj D6 sólo avanza mediante CLOCK_ADVANCE autorizado, nunca retrocede ni cambia al refrescar la UI. El parser admite fechas 2000-01-01…2100-12-31; el reloj de un run se limita a D0…D0+3.650 días, sin convertir ese techo técnico en nuevos escenarios aceptados. Vigencias usan `[desde,hasta)`; vencimiento por fecha y días ACT/360 no se deducen de horas de servicio. El corte de calendario y la vigencia exacta se revalidan al confirmar.

## 3. Contrato numérico DEC52-1

### 3.1 Transporte y almacenamiento

| Tipo | Contrato canónico | Límite o regla |
| --- | --- | --- |
| DEC52-MONEY | `value:string|null`, `unit:"CLP"`, `scale:2`, `status:VALUE|NOT_AVAILABLE|BLOCKED`, `reason_code:string|null` | VALUE exige decimal exactamente a dos posiciones, cero `0.00`, sin `-0.00`; reason null. Los otros estados exigen value null y motivo |
| DEC52-RATIO | Mismos campos de medida, `unit:"ratio"`, `scale:12`, más `exact:{numerator,denominator}|null` | VALUE conserva fracción reducida con denominador positivo y salida half-up a 12 decimales; la presentación no sustituye la fracción |
| DEC52-RATE | `numerator` y `denominator` strings enteros; `basis`; `period_days` sólo cuando la base lo requiera | Ambos coeficientes hasta 10^12, denominador mayor que cero, reducción por máximo común divisor; tasa en dominio de su fórmula |
| Importe de comando | String decimal conocido a escala 2; moneda del contrato CLP | No se acepta objeto N/D, null, moneda alternativa, coma local, exponentes, float binario, NaN, infinito o coerción de texto |
| Contadores/revisiones | Enteros exactos canónicos | No usar IDs secuenciales como prueba de orden causal o ausencia de fallos |

`NOT_AVAILABLE` distingue faltante, denominador cero y `NOT_APPLICABLE`; este último sólo existe si una regla versionada declara que la medida no aplica. `BLOCKED` expresa incompatibilidad o integridad insuficiente del ámbito autorizado. Errores de permiso, servicio, conflicto y estado financiero `UNKNOWN` pertenecen a sus contratos respectivos, no se disfrazan de cero ni N/D.

El almacenamiento monetario candidato es `numeric(22,2)` con controles explícitos de finitud y dominio. La validación se hace sobre el string y la magnitud exacta **antes** de la conversión: PostgreSQL puede redondear una entrada que exceda la escala de la columna; por ello el tipo físico no sustituye el validador. No se usa `money`, real o double precision para dinero. La documentación PostgreSQL 18 respalda estas propiedades de tipos; no prueba una instalación o su configuración [PG18-NUM].

Presupuestos técnicos de DM52-3: nominal, recibo, aplicación y costo individual hasta 10^10 CLP; total o proyección en valor absoluto hasta 10^18 CLP; máximo 100 derechos por operación, 1.000 filas de negocio por run y 100 operaciones por run. Los límites API52 de tamaño/filas pueden ser más restrictivos. Los datos demostrativos siguen siendo los tres derechos aceptados: estos techos no autorizan nuevos productos, datasets ni límites crediticios.

El motor candidato usa enteros de unidad menor y fracciones reducidas de enteros arbitrarios. Numerador o denominador intermedio de más de 96 dígitos produce `NUMERIC_LIMIT`, sin recortar precisión. Ratios de datos calculados pueden tener denominadores mayores que 10^12 dentro de ese presupuesto; el límite 10^12 corresponde a tasas de entrada. Una entrada decimal de tasa tiene como máximo 12 posiciones y se convierte exactamente a fracción. Las bases admitidas son TOTAL_TERM, SIMPLE_PERIOD y ANNUAL_SIMPLE_ACT360; una base ausente impide calcular. Sólo las modalidades expresas de G51 pueden convertirse en operaciones.

### 3.2 Fronteras financieras, redondeo y reparto

R2 es half-up a 0,01 CLP: el empate de magnitud se aleja de cero. Se conserva `exact`, importe contractual y residuo firmado `exacto − contractual`, con referencia de fórmula. Las entradas ya contractuales deben tener dos decimales; no se redondean para aceptar un dato inválido.

| Componente | Frontera elegida sin cambiar FW-POL-001 |
| --- | --- |
| Descuento | `discount=R2(F×q)`; comisión C ya contractual; `I=discount+C` |
| Líquido | `D=F−I−H`, sin otro redondeo; B1 confirma sólo H=0, D>0 y tenor 30 |
| Fondeo | `B=R2(D×0,80)`; propios `D−B`, sin otro redondeo |
| Costo financiero | Sumar tramos racionales de deuda contractual viva × tasa × días/360; R2 una vez al costo total del período contractual |
| Pérdida esperada | `EL=R2(F×PD_quote×LGD_quote)`; horizonte y versión conocidos; no pago ni provisión contable |
| Contribución | `MC1=I−CF−EL−CV`, diferencia exacta entre componentes contractuales; un resultado negativo puede mostrarse pero bloquea confirmación del perfil |
| Ratios | Numerador/denominador exactos; denominador cero o dato faltante produce NOT_AVAILABLE; capital de trabajo puede ser negativo |

La prórroga explícita de diez días de WF09 calcula CF sobre 40 días una vez: 104.533,33. El importe incremental contractual es 104.533,33−78.400,00=26.133,33. No se redondea cada día ni se factura interés antes de existir deuda. El evento de prórroga crea una versión de términos y una nueva proyección de contribución; no reescribe la expectativa histórica de la cotización.

**ALLOC52-1** concreta el reparto histórico propuesto por SA15: total no negativo a escala 2, hojas contextuales únicas, pesos no negativos y suma positiva. Las cuotas exactas se expresan en centavos; se toma la parte entera inferior y se distribuyen los centavos restantes por mayor parte fraccionaria, con desempate por clave contextual ASCII ascendente. Guardar universo, pesos, cuota, asignación y residuo; suma de asignaciones igual al total con tolerancia cero. Para un cobro, los pesos son saldos pendientes de los derechos seleccionados; el importe no puede exceder esos saldos ni el dinero no aplicado. Un reparto explícito conserva sus importes, sin ejecutar un algoritmo para corregirlos.

C15 exige `allocation_mode=EXPLICIT|PRO_RATA` y payloads excluyentes. EXPLICIT exige `allocations` con right_id únicos e importes positivos; prohíbe `economic_right_ids` y `total_amount`. Conserva cada importe válido y deriva el total. PRO_RATA exige `economic_right_ids` únicos y `total_amount>0`; prohíbe `allocations`. Bajo el mismo candado toma saldos actuales elegibles, fija pesos y ejecuta ALLOC52-1; no confía en pesos o hojas del cliente. No admite null como sustituto de un campo prohibido. Un derecho saldado no aporta peso elegible; las hojas cero resultantes del reparto de centavos sí permanecen como prueba. Rechaza duplicados, total mayor que no aplicado/saldos o cualquier hoja explícita excesiva; nunca redistribuye silenciosamente una hoja inválida.

Un reverso parcial refiere la aplicación original y usa sus remanentes por hoja; el modo API `REMAINDER` niega exactamente el remanente de cada hoja, sin recalcular el ranking original. Los ceros se conservan en la prueba del reparto, aunque no produzcan un efecto monetario. Una nueva aplicación/reverso de total cero o un reverso de original agotado no genera hechos monetarios; un replay válido sigue devolviendo su recibo anterior. Reaplicar genera otra identidad y no rehabilita el remanente del original. Un importe negativo sólo es válido como flujo/proyección/resultado o reverso enlazado; no vuelve válido un costo bruto negativo. Esto es distinto del residual de recursos: **exactamente cero después de reserva, buffer y protecciones es válido**, si todos los demás controles cumplen; se rechaza déficit o desconocido, sin reserva mínima oculta.

## 4. Modelo relacional y granos

[MODEL-CATALOG](evidence/MODEL-CATALOG.json) contiene campos, claves, FK, restricciones y dueños. Los siguientes son grupos lógicos de relaciones; no implican servicios separados ni un almacén analítico adicional.

| Grupo | Relaciones principales y grano | Integridad material |
| --- | --- | --- |
| Plantilla y ejecución | institution, fixture_manifest, scenario_state, generation, simulation_run | Manifiesto inmutable; una generación activa por escenario; runs alternativos separados; raíz de run con revisión/reloj |
| Contrapartes | party, party_relationship, financial_statement, background_fact | Una empresa por identidad; roles contextuales; balance/corte/perímetro; comercial y tributario separados con fuente y calidad |
| Comercial y expediente | opportunity, finance_application, application_right, economic_right | Necesidad y señal distintas; derecho natural único; un derecho vinculado una sola vez en el run; nominal se suma desde derechos, no desde eventos |
| Cotización y formalización | quote_version, document_requirement, evidence_version, signature_record | Versiones inmutables y referencias exactas; recibido/revisado distintos; dos perfiles requeridos B1, requisitos propios B2 |
| Riesgo y decisión | risk_assessment, human_decision | Autor/alcance/versiones/vigencia; recomendación no es decisión; estado derivado de política y evidencia |
| Tesorería | financial_reservation, movement_instruction, funding_line, funding_loan, loan_terms_version | Reserva financiera separada de ticket técnico; derechos, caja y línea; deuda y vencimiento no inferidos de recibos |
| Cartera | cash_movement, payment_receipt, payment_application, application_leaf, application_reversal | Movimiento único; dinero recibido y aplicado distintos; remanente reversible por hoja; nunca borrar original |
| Confirming | confirming_program_version, program_obligation, supplier_election | Programa/ancla/proveedor/obligación y elección separados; mismo derecho canónico, sin nueva factura al anticipar |
| Evidencia | business_event, event_object_link, command_receipt, reconciliation_observation | Evento durable y enlaces sin multiplicar dinero; receipt atómico con efectos; comparación por partida y cobertura |

Los catálogos de política, fórmula, documento y calendario son versiones de sólo lectura ligadas al manifiesto. Campos como `READY_TO_SCHEDULE`, `READY_TO_DISBURSE_SIMULATED`, `reservation_valid`, saldos, contribución y exposición son proyecciones derivadas: ningún comando puede asignarlos libremente. Puede existir una proyección cacheada dentro de la transacción, pero debe reconciliar con hechos y llevar la revisión exacta; no es una segunda fuente de verdad.

Una clave natural del derecho incorpora fuente ficticia, emisor, obligado, identificador de obligación y tramo. Cambiar producto, application_id o command_id no crea otro derecho. La primera financiación confirmada marca su consumo económico permanente dentro del run, aunque se cobre después. Las cotizaciones alternativas comparten la misma solicitud y derechos; no duplican reservas ni posiciones. B2 R3 conserva su identidad al comparar con factoring.

FK y unicidad protegen referencias; no autorizan lecturas. Las restricciones entre filas —suma de aplicaciones, recursos reservados, exposición y reversos— se comprueban bajo el bloqueo transaccional de §5; un CHECK aislado no garantiza esas sumas [PG18-CONSTRAINTS]. No hay cascada que borre historia financiera, recibos, decisiones o evidencia.

## 5. Unidad transaccional, autorización y concurrencia

### 5.1 Orden único

La propuesta acordada con PE-05 usa **READ COMMITTED con serialización explícita por run**, no una afirmación de que ese nivel por sí solo sea suficiente. PostgreSQL permite snapshots distintos por sentencia a ese nivel; el contrato evita modificaciones concurrentes del conjunto financiero exigiendo el mismo candado raíz para todas ellas [PG18-ISO].

Orden obligatorio: admisión/owner epoch técnico válido → `authority_guard(environment_id)` → escenario compartido → run exclusivo para mutación → hijos por clave contextual. Existe una única fila estable de guardia por entorno LOCAL-D6, creada con admisión CLOSED antes de READY; nunca se elimina, reemplaza o recicla durante runtime. Guardia ausente, entorno o epoch incompatibles fallan cerrado. Toda decisión adquiere guardia compartida **antes** de leer principal/sesión/grants/ACL/publicación; conserva el candado durante la unidad. Todas las altas, modificaciones, bajas, suspensiones, revocaciones y publicaciones de esos registros toman guardia exclusiva desde el inicio: incluyen filas ausentes, inserciones y A01/A03/A04. No basta bloquear grants encontrados; la guardia estable protege también la aparición de nuevas filas.

No se eleva compartido a exclusivo después de tomar escenario/run. Escritores de autoridad usan rutinas privadas auditadas; mantenimiento exige admisión CLOSED y el mismo protocolo, sin DML libre. Todos los mutadores de hechos o reloj usan el puerto y candado raíz. Si una revocación confirmó antes de adquirir autoridad, se deniega; si comenzó después, espera al cierre de la unidad autorizada. La autorización de mutación se fija antes del commit bajo esos candados. Versionar una oferta/ledger no es modificar la publicación de autoridad.

Una lectura de negocio toma guardia/escenario/run compartidos y materializa una respuesta acotada antes de liberar locks. Antes de entregar bytes, una transacción nueva en la misma conexión dedicada readquiere guardia compartida y revalida autoridad/publicación; no reutiliza el snapshot anterior ni abre otra conexión de datos. No mantiene locks mientras el cliente consume la respuesta. Una revocación posterior al commit no deshace efectos confirmados. La versión del dato identifica el snapshot, sin conceder permiso duradero ni prometer recuperar bytes ya entregados.

Reset toma autoridad compartida, escenario exclusivo y runs en orden; ningún cambio de generación puede competir con una escritura que ya posee escenario compartido. La desaparición de un lock de una fila no prueba por sí sola cese del proceso técnico; B04 conserva su propia evidencia. Los candados de fila se mantienen hasta el cierre de transacción y no se liberan para hacer tareas externas en medio de la unidad [PG18-LOCK].

### 5.2 Secuencia de un comando

1. Validar admisión, sesión, contexto, tipo y tamaño sin recuperar hechos ajenos; derivar actor/grants en el servidor.
2. Resolver la intención idempotente y su huella; el registro de control de PE-05 conserva una intención aunque todavía no exista commit de negocio.
3. Abrir transacción, adquirir autoridad y candados en orden, revalidar contexto activo. Una intención incierta incompatible bloquea nuevos efectos sobre la misma operación/derechos.
4. Buscar `command_receipt` por contexto y command_id **antes** de rechazar revisión obsoleta. Mismo contenido confirmado devuelve su recibo histórico, sin ejecutar ni incrementar revisiones; autoridad y generación actuales siguen obligatorias. Payload distinto bajo misma identidad se rechaza.
5. Para un intento nuevo, comparar revisiones, vigencias, campos, permisos y condiciones. Calcular desde hechos actuales, sin aceptar saldos o resultados derivados del navegador.
6. Persistir en una sola transacción las versiones/cambios, todos los movimientos, consumos/aplicaciones, exposición, auditoría y recibo. Incrementar una revisión de run. Cualquier fallo revierte esa unidad completa.
7. Reconciliar el resultado con el controlador; revalidar autoridad antes de responder. No identificar éxito con un HTTP 200 sin recibo ni con una captura de pantalla.

`command_id` identifica intención; `request_id` identifica cada intercambio. CAN52-001 fija JSON UTF-8 sin BOM, esquema cerrado con nombres de propiedades ASCII ordenados, strings Unicode válidos preservados sin normalización NFC y escapes JSON mínimos. Se rechazan claves duplicadas antes del parser normal, NUL, surrogate aislado, números de control inseguros, no finitos, −0 y notación científica; dinero, racionales y revisiones son strings canónicos. Sólo `economic_right_ids`, `condition_ids` y `financial_snapshot_ids` se ordenan por ID, y `allocations`/`partial_allocations` por right_id, después de rechazar duplicados; las demás matrices preservan su orden significativo. Nuevos campos de colección requieren una regla de esquema versionada, sin ordenar por heurística. La huella incluye principal efectivo derivado del servidor, tipo, contexto, versiones esperadas, contrato/política y payload; excluye request_id, tiempos de red, session_id, epoch, grants, tokens y secretos. Un principal diferente no puede reutilizar esa intención. El hash prueba contenido, no permisos.

Una desconexión durante commit, timeout o pérdida de ACK produce resultado operativo `UNKNOWN`; no prueba rollback. El recibo confirmado visible en una lectura primaria nueva acredita el efecto atómico. Ausencia de recibo sólo acredita cero cuando el ejecutor/backend anterior ya no puede confirmar y el control lo demuestra; mientras tanto se mantiene bloqueo. La proyección puede superponer UNKNOWN sobre una instrucción programada mientras se determina el resultado, sin autorizar al navegador a escribir ese estado. El ticket técnico sigue retenido hasta las pruebas de cese exigidas por PE-05, aunque el efecto financiero ya sea conocido. La resolución ZERO_EFFECT_CONFIRMED es terminal para la intención original: reintentar ese command_id devuelve su resultado cero, sin reejecutarlo. Una nueva intención explícita sólo se permite después de esa prueba, con autoridad, revisiones y condiciones actuales. La consulta por actor/contexto/objeto permite recuperar IDs pendientes tras recargar o reautenticar sin crear otra intención; nunca lista payloads de otro actor.

Se permite como máximo **un reintento interno completo** por deadlock/fallo de serialización sólo si el rollback está confirmado, dentro del presupuesto original y con la misma intención. Revisiones, autoridad y condiciones se reevalúan; si cambiaron, se devuelve conflicto. Cancelación/timeout no se presume rollback; no se repite sólo la última sentencia ni se crea otro command_id para evadir UNKNOWN. La unidad puede fallar de forma segura cuando no quede presupuesto. Estos comportamientos requieren pruebas reales posteriores con dos conexiones.

## 6. Efectos atómicos del ciclo financiero

| Comando API52 | Efectos y controles que pertenecen a la misma unidad |
| --- | --- |
| APPLICATION_CREATE | Vincula derechos válidos únicos al expediente; no mueve dinero ni otorga aprobación; duplicado natural/contextual bloquea |
| QUOTE_VERSION_CREATE | Calcula versión de cotización y prueba numérica; invalida controles dependientes para el nuevo contenido, conservando historia y reservas anteriores ocupadas |
| SIGNATURE_RECORD / SIGNATURE_VOID | Registra o anula declaración ficticia con registrador, perfil, representación y versión; no altera una firma jurídica ni reescribe un desembolso previo |
| RISK_ASSESSMENT_RECORD / DECISION_RECORD | Versiona antecedentes, interpretación, condiciones y autoridad; no financia ni cambia límites seed |
| RESERVE_RESOURCES | Comprueba derechos/decisión, límites, caja/buffer/U protegido y línea utilizable; crea reserva exacta; residual cero válido, negativo/desconocido bloquea; puede faltar firma pero no condición financiera requerida |
| RELEASE_REQUEST / RELEASE_CONFIRM | Pedido no libera. Checker distinto confirma identidad exacta y evidencia de cero/cancelación; libera una vez y sólo esa reserva; UNKNOWN y reserva consumida no son liberables |
| DISBURSEMENT_SCHEDULE | Exige predicado completo vigente y ventana; vincula instrucción/maker/reserva sin crear dinero |
| DISBURSEMENT_CONFIRM | Checker distinto revalida todo, incluido reloj/versión. Crea préstamo, ingreso de fondeo, salida líquida, costo externo, derechos financiados y consumo de reserva, con recibo/auditoría. No hay subconjunto exitoso |
| MOVEMENT_CANCEL | Sólo instrucción no ejecutada con prueba de efecto cero; no reversa caja. Cancelación no libera por sí sola la reserva financiera |
| PAYMENT_RECEIVE | Crea recibo sintético y movimiento positivo único; todo queda inicialmente no aplicado. Sobrepago legítimo permitido dentro de rango, sin forzarlo a una factura |
| PAYMENT_APPLY | EXPLICIT conserva hojas válidas; PRO_RATA deriva hojas bajo lock. Disminuye U, sin nuevo movimiento ni amortización automática |
| APPLICATION_REVERSE | Reversa **aplicación de pago**: aumenta U/saldo, conserva caja/deuda servida; corrección válida puede revelar déficit sin impedirse por ese déficit |
| FUNDING_EXTENSION_RECORD | Sólo prórroga original F01 D30→D40, una vez y con evidencia FW09-EXT10, sin préstamo servido; no fondeo nuevo, vencimiento del derecho o cotización histórica reescritos |
| FUNDING_SERVICE_RECORD | Servicio íntegro único del préstamo vivo al vencimiento vigente D30/D40/D61; checker deriva principal/interés, revalida U/compromisos y registra ambas salidas/deuda/recibo atómicamente |
| PROGRAM_OBLIGATION_REVIEW / SUPPLIER_ELECTION_RECORD | B2: elección exacta de oferta/programa/obligación/proveedor/versiones; no anticipo automático, elección de última versión implícita o reutilización de firmas B1 |
| CLOCK_ADVANCE / SCENARIO_RESET | Capacidad de control de demo separada del rol financiero; reloj o generación bajo el candado correspondiente, sin escritura libre de estados |

C07 conserva `condition_ids` (0…100 referencias tipadas únicas) y la `policy_version` exacta con sus definiciones; R05 devuelve esas referencias/versiones y estado, sin deducir condiciones del texto del analista ni resolverlas contra «latest». Antecedentes faltantes no satisfacen condiciones. Los comandos NEED_RECORD y EVIDENCE_RECORD/EVIDENCE_REVIEW conservan señal/necesidad y recepción/revisión separadas, con eventos y revisiones. No pueden fabricar decisiones o saldos. Los 24 tipos de API52 tienen huella e idempotencia; la única tabla de permisos y errores públicos es la de arquitectura.

### 6.0 Fronteras API → modelo: MAP52-INT01 v1

La corrección documental G52-INT-01 alinea cuatro representaciones con API52, sin alterar G51. Los valores se conservan; sólo se mapean nombres de campo cuando difieren.

| Comando y entrada | Persistencia exacta y condición |
| --- | --- |
| C01 `need_status` | `opportunity.need_status=SIGNAL|CONFIRMED_NEED`; no alias SIGNAL_ONLY/NEED_RECORDED. Necesidad confirmada no es aprobación crediticia |
| C05 `review_result` | `evidence_version.review_status=VERIFIED|REJECTED|NEEDS_INFORMATION`; RECEIVED es el estado inicial de recepción, no un resultado de revisión |
| C21 `review_result` | `program_obligation.buyer_approval=APPROVED|REJECTED|NEEDS_INFORMATION`; PENDING es el estado inicial sin revisión |
| C08 `approved_ceiling` | Mapea exactamente a `human_decision.max_nominal`: conocido positivo dentro del monto revisado para APPROVED/CONDITIONAL; API omite el campo y modelo conserva null para REJECTED |

NEEDS_INFORMATION conserva un pendiente explícito y su evento/versión. No se transforma en verificación, aprobación ni rechazo tácito; no satisface controles que requieren VERIFIED o APPROVED. La recepción y la necesidad comercial tampoco sustituyen esos controles.

Para REJECTED, `approved_ceiling` está prohibido incluso como null en el comando; el null persistido expresa que **no existe monto aprobado**, sin fabricar cero, heredar un techo anterior, usar el monto solicitado o tomar un límite del seed. Vigencia/plazo de la decisión rechazada son contexto, no habilitación financiera. Si el monto se expone mediante DEC52-MONEY, la regla explícita es value=null, NOT_AVAILABLE, NOT_APPLICABLE. APPROVED/CONDITIONAL exigen importe positivo y CONDITIONAL exige al menos una condición publicada. Estos registros administrativos no mueven caja.

### 6.1 Saldos y proyecciones sin doble conteo

Caja real D6 = apertura + movimientos confirmados únicos por fecha valor. Los tipos de movimiento determinan signo: disposición de fondeo y recibo positivos; anticipo, costo, principal pagado e interés pagado negativos. Las magnitudes persistidas son no negativas; no se permite cambiar tipo para ocultar un importe negativo. La contribución y EL son observaciones, nunca cash_movement.

Caja menos reservas y buffer = caja − reservas de caja aún RESERVED − buffer; esa lectura informativa no acredita por sí sola fondos asignables si U u otros compromisos siguen pendientes. Línea disponible = capacidad utilizable − principal vivo − reservas de línea aún RESERVED. Exposición por cedente/pagador/grupo = saldo nominal financiado + nominal de derechos reservados únicos. Un derecho reservado ya financiado no se suma en ambas categorías; sumar los roles no crea otra cartera.

Una reserva vencida sigue RESERVED y ocupada, con `reservation_valid=false` y `release_status=REQUIRED`. La confirmación la convierte en CONSUMED dentro de la transacción que registra los movimientos: no restar su importe nuevamente. Cambiar cotización o invalidar firma no la libera. Un pedido antiguo de liberación nunca opera sobre una reserva nueva.

La proyección por fecha utiliza movimientos realizados, compromisos identificados y recuperaciones **esperadas** en componentes distintos. Reserva e instrucción asociada representan el mismo compromiso, no dos salidas. La capacidad proyectada con cobros esperados no se convierte en caja confirmada utilizable. Reservar requiere caja actual suficiente después de los compromisos protegidos y línea utilizable para la fecha; no se basa en una recuperación incierta. La falta de caja para el servicio de deuda permanece obligación y brecha proyectada: no produce caja negativa realizada, renovación o préstamo automático. Los compromisos se muestran aunque impidan otra colocación.

**CASH52-UNAPPLIED — precisión conservadora candidata, pendiente de aceptación explícita del propietario en G52.** PE-02 la recomienda por B1-R11/B-KPI07; no exige reabrir íntegramente G51; tampoco determina propiedad legal de fondos institucionales ni está ya aceptada. `U` es la suma no aplicada de recibos confirmados del contexto, derivada de aplicaciones netas; no es saldo editable. `asignable_inmediato = caja_confirmada − reservas_caja_ocupadas − buffer − U`, antes de otros compromisos por fecha que se deducen exactamente una vez. Caja, reservas, buffer, U, compromisos y asignable firmado se exponen separados en R06/R07. U no es capital propio, utilidad, exposición nominal ni retención H.

Recibir aumenta caja y U por igual; aplicar reduce U sin caja nueva ni amortización de deuda; reversar aumenta U/cartera sin cambiar caja o deuda ya servida. Exceso legítimo queda protegido: no hay clasificación libre, RELEASE_UNAPPLIED, devolución o reverso de caja. C09/C13/C18 revalidan fondos protegidos y compromisos dentro de su unidad. Confirmación sustituye su propia reserva por flujos efectivos sin doble resta; servicio ya incluido en proyección tampoco se resta dos veces. Residual exactamente cero es válido; déficit o información incompleta no habilitan salida ni override comercial. Asignable inmediato positivo tampoco demuestra suficiencia futura.

Con reserva0/buffer500.000: WF06 antes de aplicar da caja3.528.000/U3M/asignable28.000; aplicar3M deja U0/asignable3.028.000. Reverso parcial1M deja asignable2.028.000; agotar el original restaura U3M/asignable28.000. En una rama de exceso11M con10M aplicados, caja11.528.000/U1M/asignable10.028.000; tras servicio7.918.400, caja3.609.600/U1M/asignable2.109.600. Son lecturas inmediatas antes de otros compromisos fechados, sin nuevas colocaciones incorporadas al caso aceptado.

Una **corrección válida posterior al servicio** puede revelar asignable negativo: tras WF08, reversar la aplicación vigente P1=3M conserva caja2.609.600/deuda0, restaura cartera3M/U3M y expone asignable−890.400. Se registra la corrección, muestra brecha890.400 y bloquean nuevas reservas/salidas insuficientes. No se fabrica caja, deshace servicio, libera reserva ajena ni se impide una reaplicación correctiva válida. Esta última requiere intención nueva, reduce U y conserva la caja; el original agotado no recupera remanente reversible. Ninguna de estas precisiones cambia los totales aceptados del happy path G51.

Dinero no aplicado = suma de recibos − aplicaciones netas; saldo de derecho = nominal − aplicaciones netas válidas. Ambas identidades tienen tolerancia cero. La deuda sólo cambia por disposición/servicio explícitos, no por recibir/aplicar dinero. Revertir aplicación conserva caja. Cobro 10M no es ingreso de 10M; excedente realizado sin default y MC1 esperado son medidas diferentes.

La conciliación relaciona observaciones D6 del mismo movimiento por ID/signo/fecha/moneda/cobertura. Neto cero con diferencias compensadas no cierra partidas. Sin cobertura requerida se conserva NOT_AVAILABLE; no se crea una fuente bancaria real ni se cambian importes para obtener MATCH.

### 6.2 Servicio de fondeo y versiones B2

C17 admite únicamente el préstamo F01 original pendiente con vencimiento D30, política/evidencia FW09-EXT10, sin servicio ni prórroga anterior. La transición soportada es D30→D40, no una suma repetible de diez días; no se extiende el préstamo B2 ni se inventa otra fecha. Se conserva la versión original y se crea como máximo una sucesora. C18 exige préstamo pendiente, `settlement_basis_version` igual a términos vigentes, `value_date` igual a su vencimiento contractual y fecha simulada actual igual a ese vencimiento: D30 original, D40 prorrogado o D61 B2. No se admite prepago, backdating, pago parcial, tratamiento tardío inferido o importe impuesto por el cliente. El servicio no hereda por error el corte de desembolso: D40 es sábado en el caso y sigue siendo vencimiento contractual soportado.

El préstamo sólo tiene un evento de servicio completo durante su vida en el run, con unicidad por contexto/loan_id; cada tipo DEBT_PRINCIPAL_OUT e INTEREST_OUT es único por préstamo. Una revisión de términos o command_id nuevo no habilita un segundo servicio. El mismo command_id/huella consulta primero el recibo y devuelve replay; una intención distinta contra deuda ya servida produce rechazo sin movimiento. Insuficiencia de caja protegida, fecha o versión incompatible conserva obligación y brecha, sin refinanciamiento automático. Intereses y principal se concilian con ese único evento; no basta deduplicar por importe/fecha.

En B2, `program_id` identifica una versión inmutable exacta del programa; `program_key` conserva la identidad lógica y `program_revision` su revisión. La cotización incorpora programa/revisión, obligación/revisión, evento inmutable de revisión del comprador, proveedor y derecho. C22 recibe `quote_version_id` exacta y contrasta sus program_id/obligation_id/supplier_id y revisiones esperadas con ese grafo, sin elegir «latest». La elección almacenada conserva esas referencias y `ACCEPT_ADVANCE|DECLINE_ADVANCE`. C06 conserva además documento, política de perfiles, representación y versión exactos; B1 sólo admite sus dos perfiles y B2 sólo los declarados por el programa publicado en su etapa. Ningún rol arbitrario o firma F01 satisface R3.

Cambio material de cotización, compromiso/programa u obligación invalida vigencia de elección/firmas/decisión para confirmar; no borra originales ni cambia dinero previamente confirmado. Una nueva elección o firma exige acción explícita sobre la nueva versión. Referencias ausentes, múltiples, cruzadas o incompatibles bloquean; el grafo capturado no se reconstruye después desde filas actuales. Esta especificación de enlace no afirma consentimiento real ni agrega actores externos.

## 7. Aislamiento, RLS y mantenimiento

Los esquemas de control privados contienen `authority_guard(environment_id)`, las entidades de autoridad y `admission_owner`/`admission_ticket` de PE-05; no se duplican sus estados en el ledger. Runtime no es propietario, superusuario ni BYPASSRLS. Migrador/cargador y administrador de identidad son vías separadas, sin credenciales en cliente/seed. Las proyecciones no exponen sesiones, grants, tickets, secretos o filas ajenas.

RLS exige contexto derivado del servidor, institución/escenario/generación/run autorizados, acción y pertenencia vigente. INSERT/UPDATE comprueban fila anterior y resultante; las claves contextuales no son editables. La conexión establece contexto sólo para la transacción y lo limpia también tras error/cancelación. Vistas, funciones y cualquier helper tienen permisos y rol efectivo inventariados; no hay función privilegiada genérica que acepte SQL, roles o sujetos arbitrarios.

La documentación oficial advierte que propietarios, superusuarios y BYPASSRLS pueden eludir RLS; FORCE no elimina todos esos privilegios. Integridad referencial y operaciones de tabla requieren controles adicionales [PG18-RLS]. Por ello se exige prueba con rol efectivo mínimo, consultas directas autorizadas de QA y conexiones reutilizadas. No se afirma protección contra compromiso total del servidor de confianza. Data API, GraphQL, Realtime, Storage y SQL de usuario no son rutas alternativas de este perfil.

Rechazos de autorización producen respuesta opaca sin existencia, totales o errores de FK ajenos. Puede conservarse auditoría técnica segura; no se copia material privado en cuarentena pública. La demo no incluye ingesta libre de archivos ni datos reales: el cargador sólo admite el manifiesto D6 especificado. Un error de fixture bloquea su publicación íntegra; no publica un subconjunto favorable. No se declara privacidad perfecta por ocultar botones.

## 8. Fixture, reset y migraciones candidatas

FW-LEDGER-001 es una especificación, no un seed ejecutado. El futuro manifiesto materializado fijará bytes/hashes reales de archivos, schema/rule/formula/calendar versions, fuente G51 por SHA, conteos por entidad, expectativas independientes y el comando de carga. El hash del documento no se reutiliza como hash del dataset todavía inexistente. La fuente se valida separadamente de los resultados producidos por la aplicación.

Primera publicación: validar sintaxis/dominios, claves y referencias; verificar balance y tres ratios; comprobar nominales R1=6M/R2=4M/R3=3M, fondeo/caja/límites y roles; establecer controles de cobertura; publicar manifiesto y contexto de forma indivisible. Variantes negativas permanecen identificadas y separadas del happy path; sus fallos no modifican la semilla positiva. Se mantiene D6 para hechos y D5_FROM_D6 para derivados, sin datos reales ni promesas causales.

Reset archiva la generación anterior y crea la nueva desde baseline, con enlace de linaje y semilla inmutable. Requiere resolver operaciones financieras/técnicas anteriores que todavía pudieran confirmar; no limpia UNKNOWN ni libera tickets/reservas por decreto. La generación nueva tiene su propia apertura 2,5M y exposición cero: no es una devolución de dinero de la anterior. Lecturas, comandos y exports ordinarios con contexto archivado se deniegan en el primer perfil; auditoría autorizada actual conserva referencias mínimas al reset, conteos y digests, sin un navegador general de archivo. Ningún borrado físico forma parte del reset.

| Etapa de migración futura | Objeto y criterio para avanzar; todavía NOT_RUN |
| --- | --- |
| M52-00 | Identidad del entorno, versión PG/driver, rol de mantenimiento y estado vacío o versión compatible. Si no coincide, detener; no reutilizar otra base por su nombre |
| M52-01 | Esquemas privados, guardia de autoridad estable y estructura PE-05, claves/política/fixture; admisión CLOSED y permisos cerrados hasta verificar publicación/guardia, antes de READY |
| M52-02 | Contexto/contrapartes/expedientes/versiones, FK compuestas y unicidad; tablas sin acceso abierto transitorio |
| M52-03 | Recursos, deuda, ledger, aplicaciones/reversos, recibos idempotentes y auditoría; invariantes de fila y puerto de mutación único |
| M52-04 | RLS/roles mínimos/funciones/vistas, bloqueo y contextos de conexión; inventario de superficies y pruebas negativas |
| M52-05 | Materializar D6 aislado, validar manifiesto, comparar oráculos y publicar baseline; fallo no promociona datos parciales |
| M52-06 | B2 agrega programa/obligación/elección preservando derechos y regresiones B1; no reescribe expectativas aceptadas |

Es una secuencia documental, no nombres de scripts existentes. Migraciones posteriores llevan identidad, checksum, aplicación y predecesora; no se reescribe una aplicada. La primera construcción debe ensayar actualización/reinicio en una base sintética desechable autorizada. La reversión de aplicación, de esquema y recuperación de datos son decisiones distintas; no se promete un down destructivo ni restore probado. Un respaldo que exista después no se considera válido sin recuperación comprobada en su gate.

## 9. Oráculos de ingeniería y cobertura

[TRANSACTION-ORACLES](evidence/TRANSACTION-ORACLES.json) especifica resultados de dinero y de intercalaciones, con observado NOT_RUN. No es código de pruebas ni una ejecución de base de datos.

| Familia | Expectativa crítica |
| --- | --- |
| Dinero y ratio | `0.005→0.01`, `−0.005→−0.01`; inputs monetarios de tres decimales rechazados; división por cero N/D; cero válido distinto; 0,03 repartido 1:1 da 0,02/0,01 |
| WF01–05 | Firma pendiente no financia; oferta nueva invalida dependencias; expiración no libera; F01 confirma caja528k/deuda7,84M/cartera10M/reserva consumida; precio menor no implica costo menor |
| WF06–09 | Recibo3M antes de aplicar deja caja3.528.000/no aplicado3M; reversos conservan caja; cierre deja2.609.600; atraso sin prórroga sólo proyecta brecha; prórroga explícita CF104.533,33 |
| WF10–12 | B2 sin programa/elección se bloquea; R3 financiado no vuelve a factoring; confirming deja caja2.622.960 tras cobro; reset conserva historia y rechaza contexto anterior |
| Dos comandos | Dos reservas/confirmaciones concurrentes de mismos derechos: uno como máximo produce efecto; el otro observa replay/conflicto según identidad. Dos aplicaciones o reversos no exceden fondos/remanentes |
| Fallos | Error antes de commit no deja subconjunto; ACK perdido no repite efecto; recibo ausente con backend vivo sigue UNKNOWN; revocación anterior deniega; posterior no borra commit |
| Aislamiento | Mismo ID en otro ámbito nunca cruza FK, lectura, cache, export o conexión; ID válido no concede permisos; negativo RLS con owner no sirve para acreditar runtime |

Cobertura explícita FW-INV: 01 identidad/snapshot; 02 derecho natural/consumo; 03 DEC52/ALLOC52; 04 comparación y cobertura; 05 firma/versiones; 06 invalidación sin liberar; 07 autoridad/roles; 08 predicados y revalidación; 09 dimensiones de límites/recursos; 10 caducidad/UNKNOWN; 11 consumo atómico; 12 intención/recibo; 13 tramos de fondeo; 14 recibo/aplicación; 15 magnitudes separadas; 16 conciliación; 17 remanentes; 18 generación/reset. Los requisitos B1-R01…24/B2-R01…04 se relacionan con modelos, comandos y pruebas futuras en los catálogos de PE-03/05/06; un ID mapeado no acredita un test aprobado.

## 10. Estado, fuentes y revisión requerida

**DOCUMENTED; DOM52-01…05 corregidos por productor, pendientes de lectura posterior PE-02 y revisión independiente PE-07.** CASH52 requiere aceptación expresa en G52. Prosa, modelo y oráculos incorporan U/reverso tardío, servicio íntegro único/fechas/prórroga acotada, modos C15 excluyentes, residual cero y enlaces B2 exactos. G52-INT-01 alinea cuatro fronteras API/modelo en MAP52-INT01 y queda pendiente de lectura posterior PE-07. Los hashes de entradas/revisión constan en fuentes. No se afirma integridad, concurrencia, desempeño, RLS, seguridad o recuperación observada en runtime. La ausencia de ejecutables PG en PATH reportada por PE-00 es una observación acotada, no prueba de imposibilidad de instalar posteriormente ni autorización de hacerlo.

Fuentes externas reabiertas el 2026-12-07: [PG18-NUM](https://www.postgresql.org/docs/18/datatype-numeric.html), [PG18-LOCK](https://www.postgresql.org/docs/18/explicit-locking.html), [PG18-ISO](https://www.postgresql.org/docs/18/transaction-iso.html), [PG18-RLS](https://www.postgresql.org/docs/18/ddl-rowsecurity.html), [PG18-CONSTRAINTS](https://www.postgresql.org/docs/18/ddl-constraints.html). PostgreSQL 18 es referencia técnica versionada, no versión instalada. El diseño de bloqueo/puerto/precisión es una decisión candidata de FOI cuya implementación debe demostrar los invariantes; no se atribuye esa solución específica al proveedor.

Se conservan reservas OLA1, R07-C, R11, R12 y R13. El próximo gate requiere el dictamen sobre el objeto exacto, aceptación técnica y autorización explícita de construcción; esta especificación no los emite.
