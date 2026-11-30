# FOI-DATA-CONTROLS-001 — controles y contrato candidatos
No política institucional ni especificación de aplicación. Requerir por dataset owner/steward, fuente autorizada, licencia, evidencia D1–D7, grano, claves scope, esquema/versión, unidad/moneda, calendario, cobertura, control totals independientes, timestamp/knowledge, lineage, retención, permisos, SLA, estado y versión publicación. No PII en metadata pública. Synthetic es eje transversal. 
| ID | Control | Regla | Acción | Owner candidato |
|---|---|---|---|---|
| DQ01 | Identidad/clave | unique en grano y scope; exact replay vs payload conflict | bloquear conflicto; duplicado idéntico trazado | Data Engineering |
| DQ02 | Contrato/esquema | tipo, required condicional, versión, rango, fecha real, moneda y evidencia | cuarentena; no coerción silenciosa | Data Owner |
| DQ03 | Cobertura | manifest independiente por partición, conteos/nominal, cierre/fuente disponible | bloquear publicación incompleta | Finanzas/Data |
| DQ04 | Integridad referencial | FK compuesta + semántica/temporalidad; actor/evidencia | bloquear registro/control relevante | Data/Control |
| DQ05 | Identidades financieras | cobro=aplicado+pendiente, saldo y signo, Debe=Haber, P&L, no doble conteo | bloquear corte crítico | Finanzas |
| DQ06 | Conciliación | neto, residual bruto por ID, excepciones, fuente y moneda | bloquear si incompleto o excepciones sin resolución autorizada | Tesorería/Control |
| DQ07 | Temporalidad | occurred/recorded/available/ingested/published/as_of; versiones, no leakage | N/D o nueva revisión; no sobrescribir cierre | Riesgo/Data |
| DQ08 | Frescura | P95 y edad fuente; cobertura, última publicación confiable | estado stale, alerta según política | Data Owner |
| DQ09 | Idempotencia | scope+logical run+input versions+rule+fingerprint; replay mismo contenido | no duplicar; conflicto explícito | Data Engineering |
| DQ10 | Lineage | fuente, lote, row ref, transformación, versión, run, output y responsable | no publicar sin evidencia requerida | Control |
| DQ11 | Gobierno y privacidad | clasificación D1-D7, licencia, acceso, retención; synthetic separado | rechazar dato no autorizado | Data Owner/Control |
| DQ12 | Publicación | atomicidad de manifiesto/puntero/estado, checkpoint solo tras commit; reconciliación | mantener última versión válida, señalar stale | Data Engineering/Finanzas |
## Ejemplo de manifiesto conceptual D6
- dataset PL-D6, tenant A, moneda CLP, snapshot SRC-V2, expected unique1000, expected nominal10.000M, regla FOI-ORIGIN-V1, evidencia D6. No fuente independiente real; en futura ingesta ligar snapshot/bytes a SHA256 y control totals de autoridad.
- publicación CURATED-PL-D6-V1, RUN-2, 1000 filas, lineage por ID, FIN01 valor10.000M, gate PASS de fixture. Primera versión bloqueada.
- status candidatos: raw landed, validated, blocked, staged, published, stale, restated; status de job separado de status de dataset.
## PostgreSQL y servicios pendientes
No ejecutar contra Supabase. En etapa autorizada: pruebas reales de transacción atomic checkpoint/output, retry concurrente, idempotencia scope+key+hash, crash recovery, CDC gap/LSN, RLS/API/cache/export, restore, exactitud decimal y fechas. Revisar 017 postgres-lab.sql y CONCURRENCY.md. No crear slots ni infraestructura ahora.
