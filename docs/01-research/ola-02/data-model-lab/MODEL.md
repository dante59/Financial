# FOI-DATA-CONCEPT-001 — catálogo lógico de investigación V1.0
No esquema aprobado, migración, DDL ni aplicación. Entidades/familias candidatas; las familias que agrupan subhechos NO son una sola tabla. Toda identidad y referencia incluye el perímetro lógico E01 (tenant/escenario según corresponda), moneda y corte cuando relevantes. Los IDs E/F son etiquetas documentales, no nombres físicos. Las claves propuestas son mínimas del concepto y requieren validación contextual.
## Entidades candidatas (48)
| ID | Entidad | Grano | Identidad candidata | Regla |
|---|---|---|---|---|
| E01 | Perímetro | entidad financiera/tenant y escenario | tenant_id + scenario_id | Aísla contexto; no representa autorización real |
| E02 | Parte | persona jurídica o contraparte | party_id | Identidad durable; identificador legal separado, roles contextuales |
| E03 | Identificador de parte | parte × jurisdicción × tipo × identificador | identifier_id | Unicidad válida según régimen/tiempo; sin RUT real |
| E04 | Rol de parte | parte × contexto × rol × vigencia | role_id | Cedente, deudor, proveedor, comprador, fondeador; no duplicar identidad |
| E05 | Grupo económico histórico | grupo × miembro × vigencia | membership_id | HHI al corte; reglas de grupo y evidencia versionadas |
| E06 | Prospecto/oportunidad | lead comercial | lead_id | Cohorte captación, no solicitud ni cliente financiado |
| E07 | Solicitud | caso durable | request_id | Una oportunidad puede generar varias solicitudes |
| E08 | Versión de expediente | solicitud × versión | request_id + version | Reingreso, documentos y huella de evidencia |
| E09 | Documento y revisión | documento × versión; revisión separada | document_version_id | Integridad/validación, tipo, origen y resultado |
| E10 | Factura/obligación | documento tributario u obligación identificable | invoice_id | Clave de negocio candidata: jurisdicción, emisor, tipo, folio; estado no es titularidad |
| E11 | Derecho de cobro | derecho económico identificable | right_id | Valor nominal y condiciones, relación factura no implica propiedad actual |
| E12 | Cesión/transferencia del derecho | derecho × acto/versión | assignment_id | Evidencia, titular, vigencia y fracción; legalidad D7 |
| E13 | Programa confirming | programa × comprador × versión | program_version_id | Condiciones del programa y límite; no confundir aceptación de factura con anticipo |
| E14 | Elegibilidad de proveedor | programa × proveedor × vigencia | eligibility_id | Participación y cobertura |
| E15 | Evaluación y decisión de riesgo | decisión × versión/política | decision_id | Datos conocidos al decidir, resultado y responsable |
| E16 | Límite y reserva | límite × reserva/movimiento | reservation_id | Límite vigente, exposición y reservas no duplicadas |
| E17 | Oferta | oferta × versión | offer_id + version | Precio, plazo, vigencia; aceptación referencia versión exacta |
| E18 | Respuesta a oferta | evento de respuesta a versión | response_id | Aceptación, rechazo, expiración y actor |
| E19 | Contrato | contrato × versión | contract_version_id | Condiciones y evidencia formal; no mutar historia |
| E20 | Operación financiada | operación/originación | operation_id | Una operación puede agrupar derechos, no igual a desembolso |
| E21 | Asignación operación-derecho | operación × derecho × tramo | allocation_id | Nominal/importe atribuible y conservación por unidad |
| E22 | Instrucción de desembolso | instrucción única | instruction_id | Idempotency key contextual, maker/checker y referencia externa |
| E23 | Autorización/control | control × objeto × versión | control_id | Actor, evidencia, vigencia; separación de funciones |
| E24 | Movimiento monetario | movimiento confirmado único | movement_id | Importe firmado, moneda, fecha valor, fuente y referencia; intentos separados |
| E25 | Aplicación monetaria | movimiento × derecho × aplicación | application_id | Parcialidades/reversos, no repetir importe bruto del movimiento |
| E26 | Exposición | posición crediticia/instrumento | exposure_id | EAD y saldo distintos; snapshot separado, política y horizonte |
| E27 | Estado cartera al corte | derecho/exposición × corte × versión | snapshot_id | Saldo, DPD, aging, cobertura y versión |
| E28 | Default y recuperación | episodio de default × hecho de recuperación | default_episode_id / recovery_id | Evento y flujo; madurez y pérdida neta |
| E29 | Línea de fondeo | línea × versión | facility_version_id | Límite comprometido y condiciones, disponibilidad condicionada |
| E30 | Deuda/tramo y calendario | draw_id × vencimiento/tramo | debt_id / installment_id | Principal, intereses, base días, moneda |
| E31 | Registro contable | asiento × línea | journal_id + line_no | Debe/haber y período; reverso explícito, contabilidad separada |
| E32 | Conciliación y excepción | corte × partida × revisión | recon_case_id | Neto, residual, evidencia, responsable y resolución |
| E33 | Instancia de proceso | instancia × modelo/versión | instance_id | No equivale al caso durable ni al derecho |
| E34 | Evento operacional | evento único | event_id | Actividad, ocurrencia, registro, lifecycle, fuente y secuencia |
| E35 | Relación evento-objeto | evento × objeto × calificador | event_id + object_id + qualifier | OCEL E2O; no duplicar monto |
| E36 | Relación objeto-objeto | objeto origen × destino × rol × vigencia | relationship_id | OCEL O2O, evidencia y temporalidad |
| E37 | Recursos/capacidad | pool × período × versión | capacity_id | Minutos prácticos suministrados, costo y calendario |
| E38 | Trabajo y defecto | actividad × registro activo; defecto por oportunidad | work_id / defect_id | Tiempo activo y espera, CTQ versionado |
| E39 | Costos y presupuesto | centro/partida × período × versión | cost_id / budget_id | Fijo/variable, real/plan y asignación explícita |
| E40 | Iniciativa y escenarios | iniciativa × alternativa × horizonte/versión | scenario_version_id | FC incremental, beneficios, supuestos y TCO |
| E41 | Pronóstico/plan congelado | serie × emisión × objetivo × versión | forecast_id | Fecha de origen y horizonte; evitar leakage |
| E42 | Telemetría y entrega | evento técnico/deployment/ventana | telemetry_id / deployment_id | SLI, incidentes y SLO versionados |
| E43 | Evaluación de calidad de datos | lote/registro/campo × regla × versión | quality_check_id | Cobertura, cuarentena, conciliación y lineage |
| E44 | Ejecución de automatización/IA | tarea × ejecución × modelo/workflow versión | run_id | Entradas autorizadas, costo, tiempo, salida, excepción |
| E45 | Evaluación y revisión humana IA | ejemplo/tarea/campo/afirmación × criterio × versión | evaluation_id | Etiqueta, holdout, umbral, revisión, evidencia |
| E46 | Incidente y alerta | regla × objeto × episodio | incident_id / alert_id | Apertura, ACK, investigación, recuperación, cierre |
| E47 | Observación de KPI | métrica versión × contexto × corte × ejecución | observation_id | Valor, componentes, estado, procedencia y definición |
| E48 | Bitácora de evidencia | registro/actividad/agente × versión | audit_id | Quién/cuándo/qué/por qué, sin datos privados públicos |

## Relaciones y cardinalidades candidatas
| Origen | Destino | Cardinalidad y condición |
|---|---|---|
| Parte E02 | Identificador E03 / rol E04 | 1 a 0..N; identificador no nulo cuando requerido; rol contextual |
| Parte E02 | Grupo E05 | N:M histórico, vigencias y regla de agrupación sin solapamiento incompatible |
| Lead E06 | Solicitud E07 | 1 a 0..N; algunos canales sin lead; atribución explícita |
| Solicitud E07 | Expediente E08 / instancia E33 | 1 a 1..N versiones o instancias; reingreso no crea lead |
| Expediente E08 | Documento E09 | N:M conceptual según referencia a versión exacta; una asociación, no copia |
| Factura E10 | Derecho E11 | 1 a 0..N por tramo/acto según contrato; no duplicar nominal |
| Derecho E11 | Cesión E12 | 1 a 0..N en historial, titularidad/participación efectiva al corte |
| Programa E13 | Proveedor E14 | 1 a 0..N; proveedor puede participar en múltiples programas |
| Solicitud/programa E07/E13 | Decisión E15 / oferta E17 | 1 a 0..N revisiones, versión y política exactas |
| Oferta E17 | Respuesta E18 | 1 a 0..N hechos; aceptación vigente inequívoca según regla |
| Contrato E19 | Operación E20 | 1 a 0..N por condiciones; una operación vincula versión contractual |
| Operación E20 | Derecho E11 | N:M mediante E21, importes asignados y no solapamiento económico |
| Límite E16 | Reserva | 1 a 0..N hechos; reserva no exposición contabilizada dos veces |
| Operación E20 | Instrucción E22 | 1 a 0..N; tramos autorizados, unicidad idempotente |
| Instrucción E22 | Control E23 | 1 a 0..N, autorizaciones obligatorias antes de ejecución simulada |
| Instrucción E22 | Movimiento E24 | 1 a 0..N según tramos, confirmación y reversos; intento no flujo |
| Movimiento E24 | Derecho E11 | N:M por E25; importes parciales y reversos, saldo sin aplicar |
| Derecho E11 | Exposición E26 | 1 a 0..N según instrumento/tramo y política; evitar exposición doble |
| Exposición E26 | Corte E27 / default E28 | 1 a 0..N snapshots / episodios; cobertura y política |
| Línea E29 | Deuda E30 | 1 a 0..N tramos/vencimientos; costo y saldo al corte |
| Movimiento E24 | Asiento E31 | N:M conceptual vía referencias de imputación; no igualar caja y devengo |
| Movimiento E24 | Conciliación E32 | 1 a 0..N revisiones, corte y evidencia |
| Instancia E33 | Evento E34 | 1 a 0..N en proyección de caso; OCEL comparte eventos |
| Evento E34 | Objetos | N:M por E35 con calificador; E36 relaciones O2O |
| Pool E37 | Trabajo/defecto E38 | 1 a 0..N hechos; tiempos activos no espera |
| Iniciativa E40 | Escenario/flujo/forecast E41 | 1 a 0..N versiones, origen/horizonte |
| Ejecución E44 | Evaluación E45 | 1 a 0..N unidad/criterio; HITL y resultado versionados |
| KPI E47 | Bitácora E48 | 1 a 1..N evidencias lógicas por ejecución, no duplicar medida |
Las cardinalidades son hipótesis de dominio, no validación contractual. Relación opcional no equivale a dato faltante. No borrar registros financieros por cascada; revocar/rectificar con historial según política y normativa aplicable.
## Familias dimensionales (21)
| ID | Familia | Tipo | Grano o subgranos explícitos | Entidades | Medidas/precauciones |
|---|---|---|---|---|---|---|
| F01 | Originación y margen esperado | transacción | operación-derecho asignado × versión origen | E20, E21, E17, E26, E38 | nominal asignado, ingreso esperado, EL, costo variable; operación única para conteo |
| F02 | Movimientos monetarios | transacción | movimiento confirmado × fecha valor × moneda | E24 | importe firmado; clasificar flujo sin duplicar |
| F03 | Registro contable | transacción | línea contable × período × moneda | E31, E39 | debe/haber, categoría y devengo; no igual a caja |
| F04 | Costos/capacidad | snapshot periódico / subhechos | pool o centro costo × período × versión; trabajo por actividad separado | E37, E38, E39 | minutos, costo suministrado/consumido, gasto, presupuesto |
| F05 | Resultados financieros y escenarios | observación derivada | perímetro × período/cohorte × escenario × versión | E47, E40, E31, E39 | componentes reconciliados; ratios no aditivos |
| F06 | Innovación | transacción / proyección | iniciativa × escenario × período de flujo × versión | E40, E39 | FC, costos, beneficios realizados separados de supuestos |
| F07 | Comercial/cohortes | hecho sin medida / acumulativo | lead × cohorte; empresa × primera financiación; recurrencia cliente-ventana separada | E06, E07, E20, E02 | cobertura, hitos, flags; distinct count |
| F08 | Decisiones y ofertas | transacción / acumulativo | decisión; oferta × versión; respuesta; solicitud × hito (separados) | E15, E17, E18, E07 | elegibilidad y aceptación; no sumar versiones |
| F09 | Pipeline, programa y elegibilidad | snapshot / cobertura sin medida | oportunidad-corte; programa-proveedor-vigencia separados | E06, E13, E14, E17 | probabilidad supuesta, nominal potencial, cobertura |
| F10 | Proceso y eventos | transacción / acumulativo | evento; caso/instancia × versión de proyección; hitos separados | E07, E33, E34, E35, E36 | duraciones, SLA, variante, transiciones, precedencia |
| F11 | Cola y backlog | snapshot / intervalos | pool × corte; estado de cola × intervalo | E33, E34, E37 | WIP/cola, tiempo ponderado, cierres |
| F12 | Calidad y controles | transacción / cobertura | defecto-oportunidad; control-objeto; excepción (subhechos) | E23, E32, E38, E46 | numeradores, denominadores CTQ, costo y evidencia |
| F13 | Exposición y riesgo al corte | snapshot periódico | exposición × corte × política × horizonte × escenario | E26, E27, E15, E05, E16 | EAD/PD/LGD/EL; ECL contable aparte |
| F14 | Default, vintage y cobranza | transacción / cohortes | default/recuperación; derecho-vencimiento; cohorte-MOB derivados | E28, E25, E27 | evento maduro, recuperación, saldo elegible |
| F15 | Aplicaciones y conciliación | transacción | aplicación; caso reconciliación × partida × revisión separados | E25, E32, E24 | importe aplicado, residual, estado, no duplicar cobro |
| F16 | Caja, deuda y límites al corte | snapshot periódico | cuenta/contrato/línea/exposición × corte × moneda (hechos separados) | E24, E29, E30, E16, E31 | saldo, deuda, reservas, headroom; semiaditivo |
| F17 | Calendario y pronósticos | proyección | serie × emisión × bucket objetivo × escenario × versión | E30, E41, E40, E24 | cobros/egresos proyectados, brecha, error con real compatible |
| F18 | Telemetría y entregas | transacción / ventana | solicitud técnica; deployment; recurso-ventana (subhechos) | E42, E46 | éxitos, error, latencia, incidentes, restauración |
| F19 | Calidad y auditoría de datos | transacción / cobertura | regla × lote/registro/campo/control × versión | E43, E48, E32 | checks, faltantes, frescura, trazabilidad |
| F20 | Automatización e IA | transacción | tarea × run × modelo/workflow/versión | E44, E23, E46 | uso, costo, latencia, revisión, resultado |
| F21 | Evaluación IA/ML | transacción / holdout | unidad de evaluación (ejemplo/campo/afirmación/test) × criterio/versión | E45, E44, E41 | etiqueta y score, prueba, k/umbral, no mezclar unidades |

## Dimensiones conformadas propuestas
Fecha con roles origen, decisión, aceptación, valor, vencimiento, registro, corte y emisión; contraparte durable con roles (cedente/deudor/comprador/proveedor/fondeador) y versión histórica; producto/programa; contrato/política/modelo; canal; recurso/pool; moneda/unidad; entidad/escenario; estado/causa; fuente/versión/evidencia; horizonte/cohorte/calendario. Ninguna es dimensión física aprobada. Una dimensión fecha no autoriza mezclar fecha de valor con fecha contable. Dimensiones conformadas comparten significado, claves durables y vigencia. Matriz bus explícita por familia/uso en KPI-DATA-MAP; grano original KPI conservado.
## Diagrama simplificado (Mermaid conceptual)
```mermaid
erDiagram
 PARTY ||--o{ PARTY_ROLE : contextualiza
 LEAD ||--o{ REQUEST : origina
 REQUEST ||--|{ DOSSIER_VERSION : versiona
 REQUEST ||--o{ RISK_DECISION : evalua
 REQUEST ||--o{ OFFER_VERSION : propone
 OFFER_VERSION ||--o{ RESPONSE : registra
 INVOICE ||--o{ RIGHT : representa
 RIGHT ||--o{ ASSIGNMENT : transfiere
 CONTRACT_VERSION ||--o{ OPERATION : formaliza
 OPERATION ||--o{ OP_RIGHT : asigna
 RIGHT ||--o{ OP_RIGHT : vincula
 OPERATION ||--o{ INSTRUCTION : solicita
 INSTRUCTION ||--o{ CONTROL : verifica
 INSTRUCTION ||--o{ MOVEMENT : confirma
 MOVEMENT ||--o{ APPLICATION : distribuye
 RIGHT ||--o{ APPLICATION : recibe
 RIGHT ||--o{ EXPOSURE : origina
 EXPOSURE ||--o{ SNAPSHOT : mide
 MOVEMENT ||--o{ RECONCILIATION : revisa
 EVENT ||--|{ EVENT_OBJECT : relaciona
 OBJECT ||--o{ EVENT_OBJECT : participa
```
Diagrama parcial, cardinalidades de ejemplo, no cubre todas las restricciones, no renderizado ni validado por motor Mermaid. En particular LEAD->REQUEST es opcional desde solicitud si no existe lead; diagrama simplificado asume solicitudes atribuibles. Confirming agrega programa comprador/proveedor, elegibilidad y obligación; no todas las operaciones requieren cesión idéntica.
