# FOI-OLA05-DISPATCH-001 — coordinación G50/G51

> Corte vigente: segunda tanda y continuaciones completadas, 32/32 retornos subordinados, ocho síntesis y 24 especialistas. El [paquete de decisión G51](PE-00-CONTROL-002.md) y DISPATCH-REGISTER v1.5 incorporan PE07 final y PE08. G51 está pendiente del propietario; el contenido de lanzamiento siguiente es histórico y no describe entregas ausentes actuales.

> Continuidad: el mecanismo de despacho y la cola de abajo son el registro histórico DISPATCH-001. La [delegación DISPATCH-002](https://github.com/dante59/Financial/issues/1#issuecomment-7417696416) habilita subagentes de la sesión PE-00 y trabajo documental condicionado para la segunda tanda. Consultar [control y prompts vigentes](PE-00-CONTROL-002.md) y DISPATCH-REGISTER.json; las restricciones de G50 permanecen.

2026-12-04 · PE-00 · [decisión autorizada](https://github.com/dante59/Financial/issues/1#issuecomment-7415938881) · baseline main `187fcc4ea6dc274d2a9870cc0c02aff51816befd`.

G50 OWNER_ACCEPTED: M01 Exceptions to Margin sin ampliación, D6 y reservas reconocidas. R13 histórico no aceptado retrospectivamente. G51 IN_PREPARATION; G52–G55 y OLA6 BLOCKED. Sólo ingeniería documental en ramas aisladas, PR DRAFT, sin merge/main/código/Figma escritura/Codex/infraestructura. No datos privados, contactos, efectos financieros. Mantener veto de producción y todas las reservas. Este PR no reemplaza main hasta aceptación separada.

## Buzón de coordinación
El Issue #1 manda sobre autorización y cola; #2–#9 reciben estados de cada área; el registro original define rutas y ramas exclusivas. Leer HEAD real y decisión, comprobar PR/rama existentes, consultar comentarios de dependencias y leer sus documentos desde el SHA exacto de sus PR DRAFT (no esperar merge). No transportar resultados por chat. GitHub no inicia conversaciones; propietario abre/activa cada una. No crear cuentas ficticias ni marcar ejecutado sin evidencia. Si falta insumo, publicar bloqueo con ID, ruta/PR esperado y responsable; no inventar. Si baseline cambia, comparar rutas y declarar CONFLICT si afecta contrato; no force-push.

## Cola inicial
PE-00 coordina; PE-01, PE-02, PE-03, PE-07, SA-PE-01, SA-PE-02, SA-PE-04, SA-PE-05, SA-PE-07, SA-PE-08, SA-PE-19, SA-PE-20 elegibles para borradores independientes. SA-PE-03, SA-PE-06, SA-PE-09, SA-PE-21 siguen cuando haya insumos. PE-04/05/06/08 y sus SA quedan en espera de dependencias para trabajo formal; lectura preliminar permitida. PE-07 revisión temprana, dictamen final independiente tras integración. La autorización no implica ejecución ni congelación.

## Protocolo de cada rol
1. Leer issue maestro/área y este manifiesto; fijar SHA y comprobar rama/PR existente. Publicar CLAIM con AGENT_ID, baseline, unidad y dependencias si no hay otro trabajo activo del mismo rol.
2. Reutilizar OLA1–4 y TRACE-MAP; elaborar documento exclusivo (gap map, contrato candidato, criterios testables, fuentes, reservas, QA previsto). Para síntesis PE, leer los tres retornos SA y registrar faltantes; no editar archivos SA ni autoaprobar.
3. Commit en rama exacta del registro, PR DRAFT hacia main, readback del documento y SHA. Comentar en issue de área: AGENT_ID | STATUS | BASE_SHA | HEAD_SHA | PR | PATH | INPUT_PR_SHA | QA | BLOCKERS | NEXT. Estados CLAIMED, DRAFT_READY, BLOCKED, CONFLICT, REVIEW_REQUESTED; PE-00/PE superior revisa y registra observaciones. No marcar ACCEPTED salvo propietario.
4. Consultar issue al reactivar conversación, responder revisiones con nuevo commit en misma rama; evitar PR duplicados. PE-00 consolida matriz de trazabilidad y gate G51, no merge sin permiso.

## Criterio G51
PRD/JTBD, historias y aceptación, KPI/fórmulas/granos, UX flujos, fixture D6 y trazabilidad, threat model P0; consistencia entre requisitos→KPI→datos→API→UI→test; QA independiente PE-07; reservas registradas; decisión explícita propietario. No confundir documentación con pruebas ejecutadas. Baseline MC1 69600 CLP, PL 34.8M, TDABC 200/min, VAN A1/A2 intactos. Sin doble conteo, moneda/corte/tenant/escenario/versión obligatorios, N/D explícito, sin dinero float. G51 no autoriza código.

## Contratos individuales
| Rol | Superior | Issue | Rama | Ruta | Cola |
|---|---|---|---|---|---|
| PE-01 | PE-00 | #2 | `draft/ola5-pe-01-t0` | `docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md` | READY_MANUAL_ACTIVATION |
| SA-PE-01 | PE-01 | #2 | `draft/ola5-sa-pe-01-t0` | `docs/05-engineering/workstreams/PE-01/SA-PE-01/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-02 | PE-01 | #2 | `draft/ola5-sa-pe-02-t0` | `docs/05-engineering/workstreams/PE-01/SA-PE-02/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-03 | PE-01 | #2 | `draft/ola5-sa-pe-03-t0` | `docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md` | NEXT_AFTER_INITIAL_INPUTS |
| PE-02 | PE-00 | #3 | `draft/ola5-pe-02-t0` | `docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md` | READY_MANUAL_ACTIVATION |
| SA-PE-04 | PE-02 | #3 | `draft/ola5-sa-pe-04-t0` | `docs/05-engineering/workstreams/PE-02/SA-PE-04/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-05 | PE-02 | #3 | `draft/ola5-sa-pe-05-t0` | `docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-06 | PE-02 | #3 | `draft/ola5-sa-pe-06-t0` | `docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md` | NEXT_AFTER_INITIAL_INPUTS |
| PE-03 | PE-00 | #4 | `draft/ola5-pe-03-t0` | `docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md` | READY_MANUAL_ACTIVATION |
| SA-PE-07 | PE-03 | #4 | `draft/ola5-sa-pe-07-t0` | `docs/05-engineering/workstreams/PE-03/SA-PE-07/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-08 | PE-03 | #4 | `draft/ola5-sa-pe-08-t0` | `docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-09 | PE-03 | #4 | `draft/ola5-sa-pe-09-t0` | `docs/05-engineering/workstreams/PE-03/SA-PE-09/T0.md` | NEXT_AFTER_INITIAL_INPUTS |
| PE-04 | PE-00 | #5 | `draft/ola5-pe-04-t0` | `docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md` | WAITING_DEPENDENCIES |
| SA-PE-10 | PE-04 | #5 | `draft/ola5-sa-pe-10-t0` | `docs/05-engineering/workstreams/PE-04/SA-PE-10/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-11 | PE-04 | #5 | `draft/ola5-sa-pe-11-t0` | `docs/05-engineering/workstreams/PE-04/SA-PE-11/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-12 | PE-04 | #5 | `draft/ola5-sa-pe-12-t0` | `docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md` | WAITING_DEPENDENCIES |
| PE-05 | PE-00 | #6 | `draft/ola5-pe-05-t0` | `docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md` | WAITING_DEPENDENCIES |
| SA-PE-13 | PE-05 | #6 | `draft/ola5-sa-pe-13-t0` | `docs/05-engineering/workstreams/PE-05/SA-PE-13/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-14 | PE-05 | #6 | `draft/ola5-sa-pe-14-t0` | `docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-15 | PE-05 | #6 | `draft/ola5-sa-pe-15-t0` | `docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md` | WAITING_DEPENDENCIES |
| PE-06 | PE-00 | #7 | `draft/ola5-pe-06-t0` | `docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md` | WAITING_DEPENDENCIES |
| SA-PE-16 | PE-06 | #7 | `draft/ola5-sa-pe-16-t0` | `docs/05-engineering/workstreams/PE-06/SA-PE-16/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-17 | PE-06 | #7 | `draft/ola5-sa-pe-17-t0` | `docs/05-engineering/workstreams/PE-06/SA-PE-17/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-18 | PE-06 | #7 | `draft/ola5-sa-pe-18-t0` | `docs/05-engineering/workstreams/PE-06/SA-PE-18/T0.md` | WAITING_DEPENDENCIES |
| PE-07 | PE-00 | #8 | `draft/ola5-pe-07-t0` | `docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md` | READY_MANUAL_ACTIVATION |
| SA-PE-19 | PE-07 | #8 | `draft/ola5-sa-pe-19-t0` | `docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-20 | PE-07 | #8 | `draft/ola5-sa-pe-20-t0` | `docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md` | READY_MANUAL_ACTIVATION |
| SA-PE-21 | PE-07 | #8 | `draft/ola5-sa-pe-21-t0` | `docs/05-engineering/workstreams/PE-07/SA-PE-21/T0.md` | NEXT_AFTER_INITIAL_INPUTS |
| PE-08 | PE-00 | #9 | `draft/ola5-pe-08-t0` | `docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md` | WAITING_DEPENDENCIES |
| SA-PE-22 | PE-08 | #9 | `draft/ola5-sa-pe-22-t0` | `docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-23 | PE-08 | #9 | `draft/ola5-sa-pe-23-t0` | `docs/05-engineering/workstreams/PE-08/SA-PE-23/T0.md` | WAITING_DEPENDENCIES |
| SA-PE-24 | PE-08 | #9 | `draft/ola5-sa-pe-24-t0` | `docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md` | WAITING_DEPENDENCIES |

## Prompt único de activación
FOI PRODUCT ENGINEERING — FOI-OLA05-DISPATCH-001. AGENT_ID: [ID exacto]. Repositorio https://github.com/dante59/Financial. Lee issue maestro #1, decisión https://github.com/dante59/Financial/issues/1#issuecomment-7415938881, issue de área según registro, y el manifiesto de lanzamiento en rama draft/ola5-pe-00-g50. Consulta HEAD real, STATE, FOI V2.1, AGENT-REGISTER y dependencias. Si tu unidad es elegible, ejecuta contrato documental, publica exclusivamente en tu rama/ruta y PR DRAFT, comenta evidencia en tu issue y consulta retornos de tus dependencias por SHA. Si bloqueado, reporta bloqueo. No código, Figma escritura, main, merge, Codex, infraestructura, operaciones reales ni datos privados. No pedir al propietario transportar resultados. No autoaceptar.
