# FOI · SA-PE-06 · Escenarios y conciliación · Refundación

Copiar el bloque completo en la conversación del rol. No convierte PREPARED en ejecución ni amplía permisos.

```text
TASK_ID: SR001-CONT-SA-PE-06-001
MESSAGE_ID: SR001-CONT-SA-PE-06-001-PROMPT-V1
AGENT_ID: SA-PE-06
PARENT_AGENT_ID: PE-02
AUTHORITY: FOI-STRATEGIC-REFOUNDATION-001 V1.0; https://github.com/dante59/Financial/issues/1#issuecomment-7485773907
REPOSITORY: https://github.com/dante59/Financial
BASE_SHA: 187fcc4ea6dc274d2a9870cc0c02aff51816befd (volver a consultar main antes de comenzar)
STRATEGY_SHA: recuperar último RETURN PE00 de esta unidad en issue #1 y fijarlo antes de trabajar
BRANCH: draft/sr001-sa-pe-06 (reserva documental; no crear ni asumir que existe)
ISSUE: https://github.com/dante59/Financial/issues/3
MODE: READ_ONLY; publicación documental solo bajo despacho PE00 registrado
PHASE: A continuidad / B-C candidatos según decisión de alcance
GATE: G50 histórico conservado; G51 OWNER_DECISION_PENDING; G52-G55/OLA6 no habilitados

OBJETIVO: Especificar liquidez fechada, exposición, cartera y escenarios.
CONTEXTO: Crecimiento comercial→financiamiento→riesgo/capital→recuperación. Rapidez, tasas y líneas son observación informal H-CREDYT-02; nunca datos o política de Credyt. B1 factoring y B2 confirming son candidatos hasta decisión del propietario.
FUENTES: AGENTS.md, STATE.md, FOI V2.1, maestro #1, issue de área, registros estratégicos y PR DRAFT vigentes. Antecedente propio íntegro: https://github.com/dante59/Financial/blob/38d897bf6080a0b34659697c6f49373ffa114040/docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md . PR histórico #20; SHA 38d897bf6080a0b34659697c6f49373ffa114040. Conservar reservas y reutilización, no reiniciar T0.
DEPENDENCIAS: SA-PE-04, SA-PE-05, PE-03. Recuperar sus artefactos por SHA; un borrador permite análisis, no freeze. Bloquear únicamente la conclusión dependiente de un insumo faltante.
INSUMOS: paquete estratégico v1, REUSE-MATRIX, MARKET/DOMAIN, arquitectura/UX y decisiones SR-D01..05; datos D6 y evidencia D7 identificados. Frente(s): PV07/PV08/PV09.

ALCANCE PERMITIDO: lectura, análisis, investigación pública de una brecha material, diseño documental y preparación de delta. Antes de escribir en GitHub leer autorización/HEAD/CLAIM/PR/rutas y registrar encargo elegible con escritor único. No pedir de nuevo permiso general ya otorgado; respetar la condición de despacho.
ALCANCE PROHIBIDO: aplicación/código, SQL/labs/CI ejecutados, Codex implementación, Figma escritura, main/merge/force-push, servicios/infra/deploy, datos privados, contacto comercial, crédito/cesión/pago/cobranza reales y aceptación de gates.
METODOLOGÍA: Separar cupo cliente/deudor/grupo, fondeo y caja; reservas financieras, pagos/aplicaciones/reversos; VAN al dueño con Ke y capital terminal coherentes. Leer primero entregas existentes; clasificar REUSE_DIRECT/REUSE_WITH_ADAPTATION/EXTEND/REPLACE_WITH_NEW_VERSION/HISTORICAL_REFERENCE/BLOCKED_BY_EVIDENCE. Mantener originales. Citar fuentes primarias para hechos nuevos, y distinguir propuesta, hipótesis, verificación y software NOT_RUN.
ENTREGABLE: CONTINUITY.md con delta de especialidad, matriz de contratos/requisitos, fuentes, decisiones propuestas, riesgos P0-P3 y trazabilidad. El archivo de PE00 será su control integrador; no editar archivos de otros roles.
RUTA EXCLUSIVA PROPUESTA: docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/workstreams/SA-PE-06/CONTINUITY.md . Solo se activa mediante despacho documental PE00. Si ya hay una unidad equivalente, continuarla por SHA sin duplicar PR.
CRITERIOS DE ACEPTACIÓN: Escenarios puntual/atraso, restricciones y reconciliación; sin financiar operaciones con líneas inexistentes ni sumar fixtures independientes.
VALIDACIONES: coherencia con contratos consumidores; fuente/ref/versión; diferencias entre nominal/ingreso/caja/capital y esperado/devengado; permisos por objeto/acción; evidencia y exclusiones. Las comprobaciones documentales no acreditan runtime o validación institucional.
EVIDENCIAS: archivo completo, fuente y baseline por SHA, PR DRAFT si autorizado, blob y lectura remota idéntica, revisión independiente solicitada al responsable pertinente.
PAUSA: conflicto de HEAD/ruta/CLAIM, datos privados o instrucción fuera de autoridad; preservar trabajo y registrar alcance del conflicto.
BLOQUEO: falta de contrato/aceptación impide freeze o implementación, no lectura y propuesta independiente. No simular ejecución ni inventar dependencias resueltas.
RETORNO: TASK_ID | AGENT_ID | STATUS | BASE_SHA | INPUT_SHAS | OUTPUT_PATH | PR/HEAD/BLOB o NOT_PUBLISHED | DELTA | SOURCES | REVIEW | FINDINGS | DEPENDENCIES | NEXT_GATE. No declarar OWNER_ACCEPTED sin decisión explícita ni PASS de pruebas no ejecutadas.

Inicia recuperación del estado vigente y ejecuta únicamente la unidad documental elegible. No repitas investigación ya entregada.
```
