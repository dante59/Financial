# FOI-PE-03-T0 — Data & PostgreSQL — síntesis candidata v0.1
2026-12-04 | PE-03 → PE-00 | Issue #4 | BASE_SHA 187fcc4ea6dc274d2a9870cc0c02aff51816befd
G50 OWNER_ACCEPTED | G51 IN_PREPARATION | G52–G55/OLA6 BLOCKED. DRAFT independiente; congelación BLOCKED. No aprobación propia ni implementación.
CLAIM https://github.com/dante59/Financial/issues/4#issuecomment-7416331804.
## 1. Fuentes y dependencias
Fuentes históricas fijadas al BASE_SHA: docs/00-governance/FOI-RESEARCH-MASTER-002.md, STATE.md v0.21.0, docs/05-engineering/AGENT-REGISTER.json, FOI-OLA05-PLAN.md; docs/02-financial-models/BASELINE.md; docs/01-research/ola-02/XEP-RESEARCH-013.md, 015.md, 016.md, 017.md, 018.md (prefijo XEP-RESEARCH- para todos), data-model-lab/MODEL.md, sql-lab/FAMILY-SQL-MAP.md; docs/01-research/ola-04/XEP-RESEARCH-027.md, XEP-RESEARCH-028.md, mvp-lab/TRACE-MAP.json. Recuperación documental, sin reejecución histórica.
Autorización https://github.com/dante59/Financial/issues/1#issuecomment-7415938881. Protocolo PR #10 SHA 7ce7aab0b614d30c0b9920fb41319dfb4949b3fd (PE-00-G50-LAUNCH.md y DISPATCH-REGISTER.json).
| Insumo | Evidencia leída | Estado |
|---|---|---|
| SA-PE-01 | #11 ba27110735766f10b4275a851494bde2893200db | JTBD candidato, 3 vistas |
| SA-PE-02 | #12 c65250899df66831dae6681ac21f55c28141df0d | requisitos candidatos SA02-R01..14 |
| SA-PE-04 | #13 75110404fa2418f134d0a1042132b81e9f52c6eb | UE01..10, política redondeo propuesta |
| PE-02 | #14 be30fdaf027044c95d262f1f44c655d7c597d5c1 | 32 KPI y oráculos candidatos; freeze bloqueado |
| PE-01 | #2 CLAIM 7416170129 | falta T0-SYNTHESIS.md por SHA |
| SA-PE-07 | #4 CLAIM 7416329132 | falta SA-PE-07/T0.md por SHA |
| SA-PE-08 | #4 CLAIM 7416320167 | falta SA-PE-08/T0.md por SHA |
| SA-PE-09 | #4 NEXT_AFTER_INITIAL_INPUTS | falta SA-PE-09/T0.md por SHA |
No sustituir retornos por inferencias; esta síntesis independiente no representa consolidación de los tres SA. Reconciliar al reactivar mediante issues #2/#3/#4 y PR exactos. PE-02 aún requiere SA-PE-05/06, PE-01.
## 2. Límites y modelo ER lógico candidato
M01 factoring Chile sintético, V1 resumen, V2 caso/evidencia, V3 simulación. 48 conceptos/21 familias históricos no equivalen a tablas. Solo 11 familias candidatas. Confirming/cartera y nodos BPMN 003/004 referencia de lectura. D6 versionado, D5 derivado, D2/D4 contexto, D7 desconocido. Sin microdatos externos, KYC/DTE/OCR, IA, score, pagos, crédito, cesión, cobro, datos privados ni integración real.
Relaciones conceptuales (cardinalidad por perímetro):
| Origen | Destino | Cardinalidad/identidad |
|---|---|---|
| E01 perímetro | todos hechos | 1:N, tenant+scenario obligatorios en hechos y vínculos; dataset_version como contexto de publicación |
| E02 parte | E04 rol | 1:N; identidad ficticia durable, vigencia |
| E07 solicitud | E08 expediente; E33 instancia | 1:N versiones/instancias; caso durable no equivale a evento |
| E08 expediente | E09 documento | N:M vínculo a versión exacta, no copias |
| E07 solicitud | E10 factura | N:M asociación de solicitud con factura, importe solicitado propio; no sumar nominal por intento |
| E10 factura | E11 derecho | 1:N, tramos explícitos; no titularidad inferida |
| E07 solicitud | E15 decisión; E17 oferta | 1:N versiones; lectura solamente |
| E17 oferta | E18 respuesta | 1:N eventos a versión exacta |
| E20 operación | E11 derecho | N:M E21 asignación; nominal atribuible conservado |
| E20 operación | E22 instrucción | 1:N evidencia sintética, no comandos |
| E22 instrucción | E23 control; E24 movimiento | 1:N; autorización registrada no confirmación de caja |
| E24 movimiento | E11 derecho | N:M E25 aplicación; parcialidad, reverso y saldo |
| E24 movimiento | E32 conciliación | 1:N revisiones y partidas; no duplicar bruto |
| E33 instancia | E34 evento | proyección 1:N; E35/E36 vínculos calificados N:M separados |
| E37 pool | E38 trabajo | 1:N registro activo/defecto separados |
| E40 iniciativa | flujo por período | 1:N por alternativa/version; comparación no suma |
| E47 observación KPI | E48 evidencia | 1:N referencias; valor agregado único |
E26 exposición, E30 deuda, E39 costo y E46 alerta sirven como insumos mínimos para oráculos/controles, no módulos separados. F03 contabilidad no seleccionada: E31 asiento/línea puede requerirse como evidencia sintética de FIN-03/06, no ampliar alcance a libro mayor. Si falta política/fixture reconocido, N/D. E12 cesión solo evidencia ficticia si necesaria, sin flujo operativo. Claves físicas y cardinalidad legal no congeladas.
## 3. Diccionario de granos y cobertura KPI candidata
Prefijo KPI FOI-KPI-. Cada fila representa familia/subhechos, no tabla física. Dato fuente se conserva separado del agregado; cobertura por ID no prueba semántica.
| Familia | Grano/identidad lógica | Medida y regla de agregación | KPI primarios/soporte |
|---|---|---|---|
| F01 | operación-derecho-tramo × versión origen E20/E21 | nominal asignado, ingreso contractual, CF, EL, CV, MC1; sumar asignaciones disjuntas; operación única | FIN-01/07 |
| F02 | movimiento confirmado E24 × fecha valor × moneda | importe firmado único, referencia ficticia, estado; intentos no son dinero | soporte OPS-33/TEC-20 |
| F04 | pool × período × versión E37/E39; actividad E38 por registro | minutos activos y prácticos, costo suministrado/atribuido, no multiplicar pool al unir casos | FIN-17/18; OPS-16/18 |
| F05 | perímetro × cohorte/período × escenario × versión E47 | MC2/resultado esperado; FIN-03/06 separados por política devengo, no sustituir ingreso contractual | FIN-03/06/11/12 |
| F06 | iniciativa × alternativa × mes × versión E40 | FC, inversión, costos, pérdidas y beneficio supuesto; VAN/ROI/payback no aditivos | FIN-21/22/24/25 |
| F08 | decisión; oferta × versión; respuesta × evento (separados) E15/E17/E18 | estado y evidencia al corte, no permisos de acción | soporte OPS-30/TEC-21 |
| F10 | evento E34; instancia × versión de proyección E33 | llegadas/cierres únicos, lead time, secuencia/precedencia, no agregar montos | OPS-01/03/08/09/30 |
| F11 | pool × corte E33/E37; estado × intervalo | backlog semiaditivo, SLA exigible con calendario y cohorte; no sumar cortes | OPS-04/11/12 |
| F12 | defecto-oportunidad; control-objeto; excepción E23/E38/E46 | FPY/rework por caso elegible, COPQ disjunto, control con evidencia | OPS-23/24/27 |
| F15 | aplicación E25; partida conciliación × revisión E32 | aplicado firmado, no aplicado, diferencia por partida, neta y bruta como evidencia | OPS-33/TEC-20 |
| F19 | regla × lote/registro/campo/control × versión E43/E48 | completitud, duplicado, cuarentena, FK y trazabilidad; denominadores por regla | TEC-14/15/16/17/21 |
32 IDs únicos (12 FIN,14 OPS,6 TEC) en asignación primaria; soporte repetido no agrega KPI. Mantener 30 nodos candidatos identificados por (modelo BPMN, node_id), no por Node_s aislado, con referencia exacta al TRACE-MAP; 17 de factoring 001/002, 13 de referencias 003/004. Sin afirmar cobertura ejecutable. 10 familias y 152 KPI restantes diferidos; F03 evidencia auxiliar condicionada, no KPI adicional.
## 4. Contrato transversal de datos
| Campo conceptual | Dominio/regla |
|---|---|
| tenant_id, scenario_id | identificadores ficticios no nulos; autorización tenant previa a recuperación; escenario no reemplaza tenant |
| dataset_id, dataset_version, fixture_partition | versión inmutable y partición explícita; distinguir modelos de referencia independientes |
| entity_id, source_record_id, source_system | identidad durable dentro de contexto; vínculo a origen; no RUT/PII reales |
| occurred_at, recorded_at, effective_from/to, cutoff | hora de hecho y conocimiento separadas; UTC instante + calendario/timezone versionados; intervalos [inicio, fin) |
| currency, amount, scale, rounding_policy | CLP en M01; decimal exacto/entero escalado; no float; escala por fórmula; no mezcla |
| formula_id/version, policy_version, assumptions_id | reproducibilidad y control de revisiones; no sobrescribir baseline |
| source_class, evidence_id, payload_digest | D6 origen, D5 cálculo; D2/D4 referencia; checksum de bytes reales cuando exista, no inventar |
| coverage_status, nd_reason, denominator | válido/preliminar/bloqueado/N/D/N/A; cero solo con universo completo; denominador positivo cuando aplica |
PK/FK compuestas preservan tenant/escenario y versiones compatibles; no FK de negocio por importe o texto. Idempotencia por ámbito+clave+huella: retry idéntico dedup, mismo ID distinto contenido cuarentena y bloqueo afectado. Late arrival produce nueva versión de proyección; no reescribe decisión histórica. Dimensiones con vigencia no solapada; no unir futuro a corte anterior.
## 5. Contrato de fixture D6 candidato
No seed, archivos de filas ni generador creados. DS12 investigación sintética es referencia; DS01/02 investigación condicional, DS10 agregado referencia, DS03–09/11/13 bloqueados según R13. Ningún microdato externo.
Propuesta de manifiesto: fixture_id/version, seed o método determinista (pendiente SA08), source_sha, hash bytes, schema/rule/formula/calendar versions, row counts por grano, control totals, partición tenant/escenario, supuestos, expected outputs, defect cases, revisión y owner. Raw autorizado D6 → clean validado → curated D5 con lineage; cuarentena lateral con razón/ID y cobertura, no borrar silenciosamente. Publicación versionada con checks; mantener última versión válida claramente marcada si nueva bloquea.
Particiones independientes (no unir por coincidencia de ID):
- PL/TDABC: UNIT-FCT y cohorte 1000 operaciones; oráculos MC1 69.600, MC2 estándar 67.200/complejo 63.600; 34.800.000 resultado mensual; 200 CLP/min, capacidad 24.000, usada 15.600, ociosa 8.400 min, costo 3,12M+1,68M=4,8M. Caja/devengo/EL gerencial separados.
- Eventos/backlog: R04-C 180 min corridos y R04-D 60 prácticos son escenarios distintos, no combinar denominadores. R04-D 40+1000−960−20=60. Reapertura explícita; SLA abiertos vencidos elegibles y no vencidos no exigibles.
- Conciliación: recibos D6 10M+4M=14M, aplicación neta 13,5M, residual 0,5M; join incorrecto 24M prohibido. Diferencia bruta 2,02M puede coexistir con neto cero en fixture histórico distinto; no fusionarlos sin puente validado.
- Innovación: A1/A2 VAN 6.865.138,675488 y 6.418.861,368927; M01 R13 VAN 1.562.873,57 y cero beneficio −8.074.291,93 CLP. Alternativas/particiones no sumables; salario cero, causalidad D7.
- Negativos aislados: tenant B, escenario alternativo, duplicado idéntico, payload conflicto, FK huérfana, moneda incompatible, falta de calendario/autorización, aplicación excedente/reverso inválido, corte tardío, denominador vacío. No contaminar fixture limpio; expectativas de cuarentena y N/D.
Fixture integrado caso→derecho→operación→movimiento→aplicación→evento→costo pendiente SA07/08 y PE02. Requiere puente explícito de asignación y cohortes, no concatenar laboratorios independientes ni inventar datos reales.
## 6. PostgreSQL / RLS / migraciones (especificación, no SQL)
Destino Supabase PostgreSQL preservado, versión física/infra no decidida. Separar roles de lectura D6 y carga de fixture controlada futura; permisos mínimos, no rol de servicio expuesto ni BYPASSRLS para consumidores. RLS por tenant en cada tabla alcanzable y vistas/funciones/export con contexto confiable, negar ausencia o inconsistencia; escenario autorizado adicionalmente. No confiar en tenant de cliente. Pruebas con rol no propietario, evaluar FORCE RLS y comportamiento de vistas/funciones según versión; revisar grants y caminos alternos con PE07. No permitir DML de operaciones financieras por ningún rol de demo.
Futura secuencia bajo G52: perímetro y claves → entidades y asociaciones → hechos/temporalidad → constraints e índices → proyecciones/observaciones → políticas/grants → fixture D6 y verificación. Migraciones versionadas, transacción donde aplicable, preflight de huérfanos, rollback/restore probado en entorno autorizado, no borrar evidencia histórica. Índices candidatos por tenant/escenario/corte y claves de unión; medir planes posteriormente. Integridad cross-row (aplicaciones, asignaciones, capacidad) necesita mecanismo atómico; no solo CHECK fila. Dos sesiones: competencia por mismo derecho/aplicación, rollback de lote, conflicto versión, serialización/reintento completo idempotente. Sin ejecutar ni definir DDL físico ahora.
## 7. Matriz QA futura — no pruebas ejecutadas
| ID | Evidencia requerida | Criterio |
|---|---|---|
| DQ01 P0 | claves/contexto y FK | cero huérfanos publicados; cruce tenant/escenario rechazado |
| DQ02 P0 | dos roles, acceso directo, vistas, export | cero filas ajenas; denegación antes de retrieval |
| DQ03 P0 | replay y conflicto | idéntico no duplica; conflicto cuarentena sin efecto |
| DQ04 P0 | movimientos/aplicaciones | 14M=13,5M+0,5M; no 24M; reverso referenciado; bruto no oculto por neto |
| DQ05 P0 | dos sesiones PG local autorizado | no sobreaplicación ni doble financiación; fallo deja estado íntegro |
| DQ06 P0 | unidades monetarias/versiones | MC1, PL, TDABC, A1/A2 intactos; no float ni mezcla de escalas |
| DQ07 P0 | calendario/as-of | sin leakage, cortes no sumables, reingreso/dedup correctos |
| DQ08 P0 | faltantes/denominadores | N/D con razón; vacío no convertido a cero |
| DQ09 P0 | fuente y lineage | cada valor publicado rastreable a snapshot, regla, actor/evidencia cuando aplica |
| DQ10 P0 | alcance/fixture | solo D6/D5, sin microdatos ni acciones financieras |
| DQ11 P1 | reproducibilidad/versiones | misma entrada/versiones produce mismos controles y hashes de salida |
| DQ12 P0 | devengo/esperado/caja | FIN-03/06 no sustituidos por I/CF esperado, falta política produce N/D |
Histórico R06-A 86 aserciones selectivas, R06-B 42 SQLite, R06-C 96 JS; no certifican PostgreSQL/RLS/CDC/concurrencia. QA actual documental: fuentes y PR leídos, cobertura por IDs y familias contrastada, no runtime.
## 8. Gap map y handoffs
- P0 PE-01: síntesis PRD y reconciliación SA02-R01..14 con granos; #2, rama draft/ola5-pe-01-t0, T0-SYNTHESIS.md.
- P0 PE-02: versión de calendario/estados, reaperturas, reglas devengo/redondeo y conciliación; #14 candidato, requiere SA05/06. Divergencia de redondeo #13 por componente vs #14 por límite de posting/display: preservar por formula_version, no decisión unilateral. FIN-03/06 dependen de reconocimiento D6; F03 fuera selección, evidencia auxiliar pendiente aprobación de alcance semántico.
- P0 SA-PE-07/08: #4 ramas draft/ola5-sa-pe-07-t0 y draft/ola5-sa-pe-08-t0, rutas respectivas SA-PE-07/T0.md y SA-PE-08/T0.md. Entregar ER/granos y contrato fixture coherente. No sustituir su trabajo.
- P0 SA-PE-09: #4 draft/ola5-sa-pe-09-t0, SA-PE-09/T0.md; siguiente tras insumos, diseño de RLS/migraciones/pruebas dos sesiones. No autorizar ejecución.
- PE-05 consume solo candidato de contratos de lectura y cálculo; no congelar API ni diseñar acciones financieras. PE-04/06 reciben contexto y estados N/D, sin ampliar tres vistas. PE-07 revisa P0 aislamiento, identidad, trazabilidad, oráculos y discrepancias antes de decisión de propietario.
- Reservas íntegramente vigentes: OLA1 originales/DATA001–049, R07-C original y 12/13, R11 práctica privada, R12 licencias/equivalencia/BPI/ChileCompra, PG/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py formal, seguridad/restore/proveedores, revisión jurídica, demanda/causalidad/beneficio D7. Veto producción.
NEXT: publicar candidato aislado, reportar freeze BLOCKED, consumir retornos restantes por SHA y revisar conflictos; G51 requiere integración y aceptación humana, G52 permiso separado. No main, merge, código, Figma, Codex, infra ni operación real.
