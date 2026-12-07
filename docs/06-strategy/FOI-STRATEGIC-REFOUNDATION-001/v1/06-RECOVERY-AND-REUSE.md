# SR001-PE08-RECOVERY — Recuperación y matriz de reutilización

**Fecha:** 2026-12-07, referencia de usuario America/Santiago.  
**TASK_ID:** SR001-PE08-RECOVERY. **MESSAGE_ID:** SR001-PE08-RETURN-001.  
**AGENT_ID:** PE-08. **PARENT_AGENT_ID:** PE-00. **Ejecutor:** subagente temporal de esta sesión; no constituye una nueva conversación permanente verificada.  
**Autoridad:** [FOI-STRATEGIC-REFOUNDATION-001 registrada por PE-00](https://github.com/dante59/Financial/issues/1#issuecomment-7485773907).  
**Repositorio:** dante59/Financial. **Modo:** READ_ONLY en GitHub; entrega documental local para integración por PE-00.  
**Fase:** A — refundación estratégica. **Gate vigente para decisión:** G51 OWNER_DECISION_PENDING.  
**Ruta exclusiva de este encargo:** refoundation-work/PE-08/. No publicación directa por este ejecutor.  
**Estado de entrega:** DOCUMENTED, verificaciones de recuperación descritas abajo. Revisión independiente y aceptación del propietario pendientes.

## 1. Diagnóstico ejecutivo

FOI dispone de una base de conocimiento considerable que conviene ampliar: 28 informes/fichas, un catálogo de 184 KPI, un modelo conceptual de 48 entidades y 21 familias y 32 entregas documentales de ingeniería. El problema inmediato consiste en convertir ese patrimonio en una propuesta coherente de originación, crecimiento, capital, riesgo y recuperación; no volver a investigar de principio todos esos temas. La mayor parte de la ingeniería reciente fue escrita para M01 — Exceptions to Margin. Su calidad documental no prueba que ese alcance satisfaga la nueva intención del propietario.

La recuperación presenta tres resultados separados:

1. **Existencia y procedencia verificables:** 100 archivos recuperados íntegramente coinciden, byte a byte, con los blobs Git de sus SHA de origen. Incluyen los 28 informes/fichas, las 32 entregas T0 y tres documentos de PE-00.
2. **Reutilización propuesta:** 257 rutas clasificadas; 106 recibieron lectura documental focalizada, contando seis archivos recuperados por PE-00. Las otras 151 se inventariaron por árbol y familia. Esta clasificación es una recomendación de ingeniería, no una auditoría sustantiva individual de los 257 archivos.
3. **Estado de producto:** no se ejecutó software de aplicación, pruebas, SQL ni laboratorios durante esta misión. Ningún resultado histórico sintético se convirtió en PASS actual, validación institucional o aceptación del propietario.

La revisión histórica PE-07 concluyó **SUFICIENTE_DOCUMENTAL_PARA_DECISION_G51** para el paquete M01. Conserva expresamente G51 pendiente, B04 OPEN_G52 y ejecución técnica bloqueada. La refundación necesita una nueva decisión de alcance y una revisión propia, conservando ese dictamen como antecedente. [Dictamen PE-07 por SHA](https://github.com/dante59/Financial/blob/10c6a6697f9fb6dff75368a51625eeed071a9f93/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md).

## 2. Baseline y precedencia de la evidencia

| Referencia | SHA verificado / evidencia | Uso correcto |
| --- | --- | --- |
| main recuperado | `187fcc4ea6dc274d2a9870cc0c02aff51816befd` | Baseline histórico de 222 blobs; sus campos de estado no incorporan todos los retornos posteriores |
| PE-00, PR #10 | `ed23f47c7cdf6168d628296f195f2a91e1493250` | Despachos y cierre de 32 entregas documentales |
| PE-07, PR #15 | `10c6a6697f9fb6dff75368a51625eeed071a9f93` | Dictamen independiente final del alcance M01 |
| G50 histórico | [issue #1, 7415938881](https://github.com/dante59/Financial/issues/1#issuecomment-7415938881) | Conservar su alcance y reservas, sin extenderlo al nuevo producto |
| Delegación de coordinación | [issue #1, 7417696416](https://github.com/dante59/Financial/issues/1#issuecomment-7417696416) | Coordinación histórica verificable |
| Cierre documental histórico | [issue #1, 7420067884](https://github.com/dante59/Financial/issues/1#issuecomment-7420067884) | Entregado no equivale a aceptado |
| Refundación documental | [issue #1, 7485773907](https://github.com/dante59/Financial/issues/1#issuecomment-7485773907) | Permite documentación y coordinación según el mandato nuevo; G51 sigue pendiente |

Las instrucciones de AGENTS, FOI V2.1, STATE, OLA05 y LAUNCH fueron recuperadas antes de clasificar. El mandato nuevo autoriza la refundación documental aditiva y prevalece sobre restricciones históricas que dependían de una autorización entonces ausente. No autoriza programación, main, merge, Figma, infraestructura ni operaciones financieras. Las rutas históricas permanecen íntegramente conservadas.

README/STATE/AGENT-REGISTER en main aún describen momentos previos de G50 y despachos. La evidencia posterior del issue y las ramas no debe descartarse por esa antigüedad. En sentido inverso, una entrega posterior no cambia por sí misma el alcance de una autorización. El registro nuevo debe conservar ambas capas y distinguir estado histórico, estado efectivo y propuesta pendiente.

## 3. Cobertura exacta y límites de la recuperación

| Unidad | Cantidad | Verificación realizada |
| --- | ---: | --- |
| Blobs de main | 222 | Inventario completo del árbol a SHA fijo |
| Documentos adicionales de ramas | 35 | 32 T0 de roles + 3 archivos PE-00; contenido completo recuperado |
| Rutas de la matriz | 257 | Una entrada por ruta, commit, blob, familia, lectura y disposición |
| Informes/fichas de investigación | 28 | Contenido completo recuperado; revisión focalizada de alcance, reservas y conclusión |
| Índices OLA1–4 | 4 | Lectura de cobertura y limitaciones |
| Cierres OLA2–4 | 3 | Lectura del estado documental histórico |
| README de laboratorios | 18 | Lectura de método, entradas, resultados y reservas |
| Archivos recuperados con coincidencia de blob | 100 | 65 de main + 3 PE-00 + 32 T0 |
| Archivos adicionales del cache de PE-00 revisados | 6 | AGENTS, README, STATE, FOI V2.1, AGENT-REGISTER y OLA05 |
| Rutas sólo inventariadas | 151 | Disposición preliminar por familia; lectura requerida antes de usar su contenido material |
| Issues de área | 8 | Cuerpos y 109 comentarios recuperados |
| Retornos de T0 | 32 | Cada retorno contiene el SHA del rol; los 32 blobs coinciden con DISPATCH-REGISTER |
| Roles permanentes | 33 | PE-00 + PE-01–08 + SA-PE-01–24; no se crearon nuevas identidades |
| Pruebas/laboratorios ejecutados en esta misión | 0 | NOT_RUN |

**FULL_CONTENT_RETRIEVED_TARGETED_REVIEW** significa que el contenido está íntegro en el cache y se revisaron las partes necesarias para recuperar su propósito, reserva y relación con el nuevo alcance. No significa revisión independiente exhaustiva de cada fórmula, línea o caso. **TREE_INVENTORY_ONLY** impide inferir que se inspeccionó el contenido: las recomendaciones de esos archivos son provisionales y explícitamente derivadas de su familia.

Los 100 archivos fuente recuperados y los cuerpos/comentarios de área se conservaron en el cache local de esta sesión, bajo `PE-08/sources/` y `PE-08/issues/2.json` a `9.json`; esas carpetas temporales no se adjuntan a este PR. Sus originales canónicos permanecen en GitHub en las rutas y SHA referidos por [RETRIEVAL-MANIFEST](evidence/RETRIEVAL-MANIFEST.json), que registra commits, blobs y retornos. La [matriz de reutilización](REUSE-MATRIX.json) incluye las 257 entradas y sus reservas. Recuperar un archivo fuente del repositorio no transforma una ficha parcial OLA1 en un informe original íntegro.

### Distribución de las disposiciones propuestas

| Disposición | Rutas | Significado operativo |
| --- | ---: | --- |
| REUSE_DIRECT | 10 | Método o contrato reutilizable sin reiniciar investigación; su aplicación nueva todavía necesita validación |
| REUSE_WITH_ADAPTATION | 72 | Ajustar hipótesis, alcance, datos, experiencia o integración |
| EXTEND | 24 | Conservar núcleo y añadir capacidades/contratos |
| REPLACE_WITH_NEW_VERSION | 11 | Crear versión nueva aditiva; nunca borrar ni sobrescribir el original |
| HISTORICAL_REFERENCE | 136 | Evidencia, resultados y decisiones históricas conservadas; no equivalen a ejecución vigente |
| BLOCKED_BY_EVIDENCE | 4 | Reutilización material limitada por originales, datos, acceso o derechos pendientes |

El gran número de referencias históricas corresponde sobre todo a archivos derivados y resultados de laboratorios inventariados por familia. No significa que se haya descartado su valor.

## 4. Recuperación de las 28 investigaciones

La presencia **28/28** no equivale a 28 originales completos. OLA1 conserva ocho fichas parciales/reconstruidas y cero originales íntegros recuperados. La convención histórica de consolidación **25/28** tampoco significa 25 investigaciones aceptadas por el propietario. OLA2 registra 10/10 documentos entregados; OLA3 conserva siete informes con la reserva material R07-C; OLA4 mantiene las reservas R11, R12 y R13. [Índice OLA1](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/INDEX.md); [cierre OLA2](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/OLA02-CLOSE.md); [cierre OLA3](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/OLA03-CLOSE.md); [cierre OLA4](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/OLA04-CLOSE.md).

| Informe | Disposición | Frente destino | Trabajo útil que continúa |
| --- | --- | --- | --- |
| [001](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-001.md) · R01-A — benchmark corporativo | REUSE_WITH_ADAPTATION | PV01, PV02 | Actualizar el benchmark con Credyt como caso de referencia y verificar nuevamente cifras y hechos empresariales. |
| [002](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-002.md) · R01-B — modelo de negocio | REUSE_WITH_ADAPTATION | PV01, PV05 | Conservar participantes, propuesta económica y estructura de productos; ampliar catálogo y verificar oferta pública vigente. |
| [003](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-003.md) · R01-C — competencia | REUSE_WITH_ADAPTATION | PV02, PV12 | Reutilizar criterios comparativos; renovar competidores, evidencia y supuestos sin atribuir causalidad tecnológica al crecimiento. |
| [004](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-004.md) · R01-D — organización | EXTEND | PV01, PV06, PV11 | Extender roles/RACI hacia comercial, riesgo, tesorería, formalización y cartera con segregación de funciones. |
| [005](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-005.md) · R02-A — ingeniería financiera | EXTEND | PV01, PV05, PV09 | Extender contratos de factoring/confirming hacia ordering y capital de trabajo; preservar flujos, obligaciones y precisión. |
| [006](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-006.md) · R02-B — riesgos, fondeo y liquidez | EXTEND | PV07, PV08 | Extender límites, concentración y escenarios a exposición multiproducto y liquidez fechada. |
| [007](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-007.md) · R03-A — P&L y unit economics | REUSE_WITH_ADAPTATION | PV01, PV09, PV12 | Reutilizar estructura económica; adaptar dimensiones y separar caja, ingresos, margen, pérdidas y capital. |
| [008](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-008.md) · R03-B — escenarios y ROI | REUSE_DIRECT | PV12 | Reutilizar metodología de caso de negocio y beneficios incrementales; construir supuestos nuevos expresamente sintéticos. |
| [009](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-009.md) · R04-A — ingeniería operacional | REUSE_DIRECT | PV06, PV09, PV12 | Reutilizar Lean, TOC, COPQ y TDABC como métodos; los parámetros empresariales requieren discovery. |
| [010](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-010.md) · R04-B — procesos financieros | EXTEND | PV04, PV05, PV06, PV09 | Extender FOI-COM-FUNNEL-001, cuatro BPMN, RACI y flujos de confirming/cartera; no reiniciar investigación desde cero. |
| [011](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-011.md) · R04-C — process mining | REUSE_WITH_ADAPTATION | PV06, PV10, PV11 | Reutilizar semántica de eventos, episodios y calidad; formal mining/conformance necesita log y autorización adecuados. |
| [012](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-012.md) · R04-D — colas y capacidad | REUSE_WITH_ADAPTATION | PV06, PV08, PV12 | Reutilizar distinción espera/trabajo, WIP y simulación; recalibrar cualquier escenario nuevo y no inferir causalidad real. |
| [013](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-013.md) · R05-A — 184 KPI | EXTEND | PV04, PV06, PV07, PV08, PV09, PV10 | Seleccionar métricas comerciales, riesgo y tesorería además del subconjunto M01; conservar grano, fórmula, unidad y N/D. |
| [014](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-014.md) · R05-B — estadística y causalidad | REUSE_DIRECT | PV07, PV10, PV12 | Reutilizar metodología de validación temporal, experimentación, incertidumbre y control de sesgo. |
| [015](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-015.md) · R05-C — BI y control towers | REUSE_WITH_ADAPTATION | PV09, PV11 | Integrar lectura analítica dentro de espacios de trabajo y acciones con trazabilidad; conservar semántica de indicadores. |
| [016](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-016.md) · R06-A — modelo relacional y dimensional | EXTEND | PV04, PV05, PV07, PV08, PV09, PV11 | Extender Party, identificadores, roles contextuales, grupos, obligaciones y eventos para Customer 360 y supply chain. |
| [017](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-017.md) · R06-B — SQL/PostgreSQL | REUSE_WITH_ADAPTATION | PV11 | Conservar convenciones y consultas conceptuales; revalidar PostgreSQL, concurrencia y RLS en ingeniería técnica autorizada. |
| [018](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-018.md) · R06-C — ingeniería de datos | REUSE_WITH_ADAPTATION | PV03, PV04, PV11 | Reutilizar lineage, reconciliación y controles; añadir fuentes públicas, procedencia de señales y política de ingestión. |
| [019](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-019.md) · R07-A — automatización determinística | EXTEND | PV06, PV10, PV11 | Extender reglas, idempotencia, auditoría y HITL hacia expedientes y tareas persistentes; mantener veto financiero. |
| [020](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-020.md) · R07-B — ML financiero | REUSE_WITH_ADAPTATION | PV07, PV10 | Reutilizar método de validación; no trasladar modelos/umbrales sintéticos o datasets ajenos a scoring de factoring chileno. |
| [021](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-021.md) · R07-C — LLM/RAG/agentes | BLOCKED_BY_EVIDENCE | PV10 | Reutilización conceptual parcial permitida; original, corpus y trazabilidad de resultados no recuperados para dar por validado el laboratorio. |
| [022](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-022.md) · R07-D — decisión tecnológica | REUSE_DIRECT | PV10, PV12 | Reutilizar comparación de reglas, automatización, estadística e IA por valor, riesgo y costo incremental. |
| [023](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-023.md) · R08 — gobierno IA y seguridad | EXTEND | PV07, PV10, PV11 | Extender controles y modelos de amenazas para nuevas acciones, datos, herramientas y persistencia. |
| [024](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-024.md) · R09 — regulación | REUSE_WITH_ADAPTATION | PV03, PV04, PV05, PV07, PV11 | Reutilizar matriz temática y dependencia por actividad; verificar fuentes oficiales y aplicabilidad al corte actual. |
| [025](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-025.md) · R10 — estrategia y transformación | REUSE_DIRECT | PV12 | Reutilizar gestión del cambio, beneficios, priorización y gobierno; recalcular cartera de iniciativas de la refundación. |
| [026](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-026.md) · R11 — auditoría de competencias | REUSE_DIRECT | PV12 | Reutilizar rúbrica y banco de defensa; evaluación personal voluntaria y evidencias del propietario siguen pendientes. |
| [027](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-027.md) · R12 — datasets | BLOCKED_BY_EVIDENCE | PV03, PV04, PV07, PV10, PV11 | Catálogo y resultados históricos recuperados; acceso, licencia, representatividad y datos operativos siguen limitando reutilización institucional. |
| [028](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-028.md) · R13 — innovación/M01 | HISTORICAL_REFERENCE | PV01, PV09, PV12 | Preservar ranking, escenarios y decisión M01 como antecedente; extraer componentes financieros sin inferir aceptación del nuevo producto. |

### Reservas que deben viajar con las investigaciones

**OLA1:** los métodos y referencias reconstruidos pueden orientar análisis; no deben atribuirse a una lectura actual de originales que no existen en el repositorio. Una afirmación empresarial vigente requiere fuente primaria nueva.

**R07-C:** el repositorio conserva `ORIGINAL-MANIFEST.json`, no el paquete original recuperado y verificado. El informe reporta un ejercicio de 43 documentos y 30 consultas, con métricas de recuperación y reservas de abstención. No acredita conexión a un proveedor LLM, OCR, embeddings ni ejecución MCP; no trasladar esas métricas a una evaluación actual de copiloto. Reutilizar arquitectura y preguntas de evaluación mientras se mantiene bloqueada la afirmación de reproducibilidad del original. [R07-C](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-021.md); [manifiesto original](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/llm-lab/ORIGINAL-MANIFEST.json).

**R11:** una rúbrica y respuestas de referencia no acreditan por sí mismas competencias personales del propietario. El producto y una defensa individual reproducible son evidencias futuras distintas. [R11](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-026.md).

**R12:** catálogo recuperado no equivale a dataset operativo disponible. Sus bloqueos se detallan en la sección 7.

**R13:** preservar escenario económico, ranking y la propuesta M01; no presentarlos como aceptación del alcance anterior, validación comercial de la nueva visión o aprobación del gate. [R13](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-028.md); [auditoría R13](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/R13-AUDIT.md).

## 5. Recuperación de las 32 entregas de ingeniería

Cada documento se recuperó desde el SHA de su PR, se cotejó contra el blob registrado por PE-00 y se encontró su retorno en el issue del área. Todos siguen siendo entregas documentales; ninguno pasa a OWNER_ACCEPTED por esta recuperación. El SHA completo, blob, rama, issue y URL de retorno de cada fila están en la matriz y el manifiesto.

| Rol y contrato | PR y commit leído | Disposición | Continuidad recomendada |
| --- | --- | --- | --- |
| PE-01 · Product & Discovery | [#28](https://github.com/dante59/Financial/pull/28) · [c9ed1788c3](https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md) | REPLACE_WITH_NEW_VERSION | El PRD del alcance M01 necesita una nueva versión candidata para el recorrido comercial-financiero integral. |
| SA-PE-01 · Usuarios y JTBD | [#11](https://github.com/dante59/Financial/pull/11) · [ba27110735](https://github.com/dante59/Financial/blob/ba27110735766f10b4275a851494bde2893200db/docs/05-engineering/workstreams/PE-01/SA-PE-01/T0.md) | EXTEND | Extender usuarios/JTBD y discovery a comercial, riesgo, tesorería, cartera y gerencia. |
| SA-PE-02 · Alcance y requisitos | [#12](https://github.com/dante59/Financial/pull/12) · [c65250899d](https://github.com/dante59/Financial/blob/c65250899df66831dae6681ac21f55c28141df0d/docs/05-engineering/workstreams/PE-01/SA-PE-02/T0.md) | REPLACE_WITH_NEW_VERSION | Nueva priorización, historias y requisitos trazados; los 14 Must de M01 no delimitan por sí solos la refundación. |
| SA-PE-03 · Aceptación y demo | [#19](https://github.com/dante59/Financial/pull/19) · [8b02693eed](https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md) | REUSE_WITH_ADAPTATION | Adaptar guion de aceptación y demostración a un recorrido multiparte con evidencia financiera y de bloqueos. |
| PE-02 · Financial & Operations Domain | [#14](https://github.com/dante59/Financial/pull/14) · [543f56ca3d](https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md) | EXTEND | Extender contratos financieros y operacionales multiproducto conservando fórmulas y semántica robustas. |
| SA-PE-04 · Unit economics y costos | [#13](https://github.com/dante59/Financial/pull/13) · [75110404fa](https://github.com/dante59/Financial/blob/75110404fa2418f134d0a1042132b81e9f52c6eb/docs/05-engineering/workstreams/PE-02/SA-PE-04/T0.md) | REUSE_WITH_ADAPTATION | Adaptar unit economics y TDABC a dimensiones y fondeo del nuevo caso sintético. |
| SA-PE-05 · SLA y excepciones | [#25](https://github.com/dante59/Financial/pull/25) · [0c6e84350e](https://github.com/dante59/Financial/blob/0c6e84350e9eadb0a86b7898de95fc441e8d9727/docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md) | EXTEND | Extender SLA/episodios/excepciones a originación, formalización, firmas y coordinación. |
| SA-PE-06 · Escenarios y conciliación | [#20](https://github.com/dante59/Financial/pull/20) · [38d897bf60](https://github.com/dante59/Financial/blob/38d897bf6080a0b34659697c6f49373ffa114040/docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md) | EXTEND | Extender conciliación, pagos y escenarios a liquidez fechada, capital comprometido y recuperación. |
| PE-03 · Data & PostgreSQL | [#18](https://github.com/dante59/Financial/pull/18) · [b036587230](https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md) | EXTEND | Extender modelo, fronteras de datos y políticas de acceso para Customer 360 y expedientes persistentes. |
| SA-PE-07 · Modelo relacional y dimensional | [#17](https://github.com/dante59/Financial/pull/17) · [dd2d6efc40](https://github.com/dante59/Financial/blob/dd2d6efc40bf20dd22d2b6786afdd4c8523f932f/docs/05-engineering/workstreams/PE-03/SA-PE-07/T0.md) | EXTEND | Ampliar entidades/relaciones sin confundir Party con su rol contractual y sin sumar exposición duplicada. |
| SA-PE-08 · Synthetic Data & Data Quality | [#27](https://github.com/dante59/Financial/pull/27) · [fb417b48c9](https://github.com/dante59/Financial/blob/fb417b48c9ebf3fb5231145c419905af300ee512/docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md) | REPLACE_WITH_NEW_VERSION | Crear especificación versionada de un fixture sintético integral del nuevo recorrido; no mezclar laboratorios independientes. |
| SA-PE-09 · PostgreSQL y RLS | [#21](https://github.com/dante59/Financial/pull/21) · [4b57cf24e9](https://github.com/dante59/Financial/blob/4b57cf24e9d6701b44b812a624340ec7fd505853/docs/05-engineering/workstreams/PE-03/SA-PE-09/T0.md) | REUSE_WITH_ADAPTATION | Conservar mínimos privilegios y aislamiento; revisar RLS y permisos para comandos, estados y persistencia. |
| PE-04 · UX/UI & Design System | [#33](https://github.com/dante59/Financial/pull/33) · [959711844d](https://github.com/dante59/Financial/blob/959711844d7b8a24c20ac22acdd38eb014ea4bf4/docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md) | REPLACE_WITH_NEW_VERSION | Nueva arquitectura de experiencia con espacios de trabajo y recorrido; conservar patrones útiles de contexto y N/D. |
| SA-PE-10 · IA y navegación | [#22](https://github.com/dante59/Financial/pull/22) · [9ede3f5c4d](https://github.com/dante59/Financial/blob/9ede3f5c4dffb4664430015805dfcd050c30b64d/docs/05-engineering/workstreams/PE-04/SA-PE-10/T0.md) | REPLACE_WITH_NEW_VERSION | Nueva navegación y arquitectura de información más amplia que las tres vistas M01. |
| SA-PE-11 · Diseño visual y componentes | [#30](https://github.com/dante59/Financial/pull/30) · [af544dbc7c](https://github.com/dante59/Financial/blob/af544dbc7c40d13e8f2a95d19d6fa24370b40676/docs/05-engineering/workstreams/PE-04/SA-PE-11/T0.md) | REUSE_WITH_ADAPTATION | Adaptar componentes visuales y estados a bandejas, expedientes, capital, cartera y decisiones humanas. |
| SA-PE-12 · Prototipado y accesibilidad | [#24](https://github.com/dante59/Financial/pull/24) · [1995c20515](https://github.com/dante59/Financial/blob/1995c205155420a1b1faede323c1f89b09288d53/docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md) | REUSE_DIRECT | Reutilizar criterios de accesibilidad, teclado, foco y pruebas; aplicarlos a los nuevos flujos. |
| PE-05 · Architecture & Backend | [#34](https://github.com/dante59/Financial/pull/34) · [801aecd5c9](https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md) | EXTEND | Extender arquitectura modular con comandos y persistencia conservando fronteras determinísticas y de autorización. |
| SA-PE-13 · Arquitectura y decisiones | [#23](https://github.com/dante59/Financial/pull/23) · [c6ecc9b722](https://github.com/dante59/Financial/blob/c6ecc9b7228673d36d306c4b4104eaad1c21fad5/docs/05-engineering/workstreams/PE-05/SA-PE-13/T0.md) | HISTORICAL_REFERENCE | Preservar decisión inicial y alternativas; su preferencia Data API fue superada documentalmente y no debe reactivarse por copia. |
| SA-PE-14 · API y autorización | [#29](https://github.com/dante59/Financial/pull/29) · [9eb9099654](https://github.com/dante59/Financial/blob/9eb9099654031bceacf83d302a08360a1104d799/docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md) | EXTEND | Extender API y autorización hacia nuevos actos de negocio; la API histórica predominantemente de consulta no basta. |
| SA-PE-15 · Motor y servicios | [#31](https://github.com/dante59/Financial/pull/31) · [3c81d31ba2](https://github.com/dante59/Financial/blob/3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md) | EXTEND | Extender motor exacto y versionado; preservar NUM15/ALLOC15 y corrección de reversos parciales. |
| PE-06 · Frontend Engineering | [#39](https://github.com/dante59/Financial/pull/39) · [30b17e2f5e](https://github.com/dante59/Financial/blob/30b17e2f5ecdca9fd8d8d8d1adaf99874f224020/docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md) | REPLACE_WITH_NEW_VERSION | Nuevo plan de frontend por roles, estados y casos; conservar separación de cálculo y representación. |
| SA-PE-16 · Fundación frontend | [#35](https://github.com/dante59/Financial/pull/35) · [466095380b](https://github.com/dante59/Financial/blob/466095380bb067c5333bedaadef3e27684707697/docs/05-engineering/workstreams/PE-06/SA-PE-16/T0.md) | REUSE_WITH_ADAPTATION | Conservar fundamentos de sesión/contexto/contratos; adaptar a experiencia y persistencia nuevas. |
| SA-PE-17 · Control Tower y caso | [#36](https://github.com/dante59/Financial/pull/36) · [3c8451a46e](https://github.com/dante59/Financial/blob/3c8451a46eebd5ed123873276a403c0cb9c5c0f9/docs/05-engineering/workstreams/PE-06/SA-PE-17/T0.md) | EXTEND | Extender control de casos a espacios de trabajo, alertas y decisiones con responsables. |
| SA-PE-18 · Simulador y exportación | [#37](https://github.com/dante59/Financial/pull/37) · [db9820768c](https://github.com/dante59/Financial/blob/db9820768c3fc36e4eab241b35f94610b572eaae/docs/05-engineering/workstreams/PE-06/SA-PE-18/T0.md) | REUSE_WITH_ADAPTATION | Reutilizar reglas de invalidez contextual, simulación y exportación; revisar alcance y autorización nueva. |
| PE-07 · Independent Assurance & Security | [#15](https://github.com/dante59/Financial/pull/15) · [10c6a6697f](https://github.com/dante59/Financial/blob/10c6a6697f9fb6dff75368a51625eeed071a9f93/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md) | HISTORICAL_REFERENCE | Conservar dictamen suficiente documental del M01; la nueva visión y contratos requieren revisión independiente propia. |
| SA-PE-19 · Financial QA | [#16](https://github.com/dante59/Financial/pull/16) · [2bdc658a1c](https://github.com/dante59/Financial/blob/2bdc658a1c43a77405c6e576544c6d3064a32142/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md) | EXTEND | Extender casos positivos/negativos, exactitud, redondeo y reconciliación al nuevo catálogo financiero. |
| SA-PE-20 · Security & Privacy | [#26](https://github.com/dante59/Financial/pull/26) · [cf07086210](https://github.com/dante59/Financial/blob/cf07086210e9b76d088159343c4922bba18fd3a2/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md) | EXTEND | Ampliar amenazas por acciones persistentes, integración, privacidad y copilot; mantener B04 abierto en su gate. |
| SA-PE-21 · Integration QA | [#40](https://github.com/dante59/Financial/pull/40) · [ee658bb9ac](https://github.com/dante59/Financial/blob/ee658bb9ac67e7f67b3434ebd1f68497e538ca1b/docs/05-engineering/workstreams/PE-07/SA-PE-21/T0.md) | REPLACE_WITH_NEW_VERSION | Nueva cadena requisito-dato-cálculo-UI-prueba y prueba de extremo a extremo del incremento candidato. |
| PE-08 · DevEx, Integration & Release Readiness | [#42](https://github.com/dante59/Financial/pull/42) · [34b21fdee6](https://github.com/dante59/Financial/blob/34b21fdee6c038f5aaa43b3b0a7c3e9adb30ed72/docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md) | REUSE_WITH_ADAPTATION | Adaptar trazabilidad, integraciones y preparación de release al nuevo mapa de dependencias; separar doc de runtime. |
| SA-PE-22 · DevEx y CI | [#32](https://github.com/dante59/Financial/pull/32) · [9be3b3268d](https://github.com/dante59/Financial/blob/9be3b3268d1daa637284702ba60e30d90877d352/docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md) | REUSE_DIRECT | Reutilizar estructura de CI/reproducibilidad y controles de manifiestos cuando se autorice construcción. |
| SA-PE-23 · Integración y release | [#41](https://github.com/dante59/Financial/pull/41) · [daa34bee75](https://github.com/dante59/Financial/blob/daa34bee7546f4e2bc24df039f2a76f9fa98ecc6/docs/05-engineering/workstreams/PE-08/SA-PE-23/T0.md) | REUSE_WITH_ADAPTATION | Adaptar compatibilidad y release a nuevos contratos/versiones, manteniendo gates separados. |
| SA-PE-24 · Operación futura OLA6 | [#38](https://github.com/dante59/Financial/pull/38) · [46100a48a0](https://github.com/dante59/Financial/blob/46100a48a010dbea65ee1975efe58ef1b1e6d144/docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md) | REUSE_WITH_ADAPTATION | Adaptar dimensionamiento, continuidad y restauración; no tratar fixtures regenerados como restore. |

El registro histórico contiene 33 PR DRAFT de coordinación/área/subespecialidad, incluido #10, preservados sin merge en el corte recuperado. Las nuevas unidades de refundación deben registrarse sobre sus propios encargos y rutas. No conviene reabrir 32 tareas como si nunca hubieran entregado: corresponde despachar deltas de alcance y revisiones por dependencia.

## 6. Modelos, catálogos y laboratorios reutilizables

### Finanzas y semántica

[BASELINE](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/02-financial-models/BASELINE.md), PE-02 y sus subespecialidades constituyen la base para contratos multiproducto. Deben preservarse las distinciones entre:

- Nominal financiado, desembolso, exposición, ingreso, margen, utilidad y caja.
- Esperado, devengado/reconocido y cobrado.
- Pérdida esperada gerencial y provisión/tratamiento contable institucional.
- Capacidad liberada y ahorro efectivo de caja.
- Saldo conciliado y una compensación de diferencias con neto cero.

FIN03/FIN06 siguen N/D sin políticas de reconocimiento y ledger pertinentes. TEC20 necesita diferencias brutas y control por parte, no solamente una suma neta. OPS33 depende de fechas, calendario y cobertura. OPS03 necesita cierres por episodio y movimientos consistentes de backlog. CAL400, SLA60 y RECON-T1 son contratos sintéticos históricos, no calendarios normativos ni SLA institucionales.

La corrección ALLOC15 quedó cerrada documentalmente: original [6,4], reverso parcial −[2,1], remanente [4,3], reverso final −[4,3]. El nuevo motor no debe volver a negar el original completo ni recrear capacidad ya consumida. NUM15 conserva representación exacta, cuantización contractual y formato de visualización en etapas separadas. Las pruebas de implementación siguen NOT_RUN. [SA-PE-15 corregido](https://github.com/dante59/Financial/blob/3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md); [SA-PE-19](https://github.com/dante59/Financial/blob/2bdc658a1c43a77405c6e576544c6d3064a32142/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md).

### Catálogo KPI, datos y procesos

El catálogo candidato contiene **184 indicadores**: FIN 27, COM 22, OPS 34, RSK 24, TRY 21, TEC 23 y AIM 33. M01 seleccionó 32 KPI; la refundación puede ampliar la selección comercial/riesgo/tesorería sin imponer los 184 a la primera demo. Cada métrica debe conservar denominador, grano, período, fuente y criterio N/D. [KPI-MASTER](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/kpi-catalog/KPI-MASTER.json).

El modelo conceptual contiene **48 entidades y 21 familias**. Party, identificadores, roles contextuales y grupo económico histórico ya proporcionan un inicio de Customer 360 y relaciones empresariales. El nuevo modelo necesita explicitar además cadena de suministro, oportunidades, expedientes, autorizaciones, compromisos de fondeo y acciones persistentes; una relación comercial no acredita elegibilidad crediticia. [MODEL](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/data-model-lab/MODEL.json); [R06-A](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-016.md).

Existen cuatro BPMN de referencia, con **109 nodos** entre factoring AS-IS hipotético, factoring TO-BE, confirming y cartera/cobranza. R04-B también contiene **FOI-COM-FUNNEL-001**. La propuesta comercial no parte de cero. Su delta consiste en señales de prospección, coordinación de solicitudes urgentes, responsabilidades, tareas paralelizables, firmas y evidencia de los bloqueos; los diagramas existentes no son una descripción verificada de Credyt. [BPMN README](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/bpmn/README.md); [R04-B](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-010.md).

### Fixtures y conexión financiera

El CORE de M01 está especificado, no materializado: seis casos, dos operaciones, tres derechos, cuatro movimientos, seis aplicaciones, 23 eventos y 59 enlaces. La propuesta conserva reconciliaciones como nominal 1.500.000 = aplicado 1.300.000 + residual 200.000, y caja 1.350.000 = aplicado 1.300.000 + no aplicado 50.000. Son cifras de un contrato sintético, no operaciones reales ni datos ejecutados de la nueva demo.

No deben concatenarse todos los laboratorios antiguos para simular que describen una misma empresa. El primer recorrido nuevo necesita un fixture versionado coherente con sus propias partes, documentos, flujos, límites, fechas y recuperación. [SA-PE-08](https://github.com/dante59/Financial/blob/fb417b48c9ebf3fb5231145c419905af300ee512/docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md).

## 7. Fuentes y datasets: reservas concretas

El catálogo de fuentes debe extenderse mediante registros nuevos y fechados, preservando referencias y vacíos históricos. La presente misión recupera las condiciones que constan en R12; no declara haber repetido hoy sus accesos o descargas. [SOURCES](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/03-data-catalog/SOURCES.md); [R12](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-027.md); [DATASET-REGISTER](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/dataset-lab/DATASET-REGISTER.json).

| Conjunto histórico | Estado recuperado | Consecuencia para refundación |
| --- | --- | --- |
| DS01, UCI Polish Companies Bankruptcy | Mirror auditado históricamente; investigación condicionada | Útil para método de análisis, no PD representativa del factoring chileno |
| DS02, UCI Default of Credit Card Clients | Mirror auditado históricamente; personas/cuentas de otro mercado | No representa empresas, facturas ni cesiones; no reutilizar como scoring empresarial |
| DS03–06, BPI/event logs/conversión OCEL | Metadatos, originales/archivos/derechos pendientes | Process mining formal no verificado; conservar métodos y bloqueos |
| DS07, ChileCompra bulk | Catálogo solamente | No implica descarga operativa, cobertura contractual ni libre uso comercial |
| DS08, API ChileCompra | Credencial requerida; no solicitada | No inventar acceso; diseñar ingestión futura con autorización |
| DS09, Banco Central | Metadatos/reutilización de raw pendientes | Separar series macroeconómicas de información individual de empresas |
| DS10, CMF/Eurocapital | Extracto HTML de referencia | Contexto empresarial público, no cartera ni clientela privada |
| DS11, API CMF | Credencial requerida; no solicitada | Integración futura condicionada |
| DS12, datos sintéticos FOI | Investigación | Adecuados para una demo independiente bien etiquetada |
| DS13, logs reales de factoring | No disponibles | No prometer modelos de riesgo, conversión o demora calibrados institucionalmente |

Para PV03/PV04, las preguntas nuevas son disponibilidad real de señales y empresas, granularidad, actualización, licencia, condiciones de acceso y canales permitidos. No basta con que una web muestre estadísticas o publique un directorio. Señal comercial, necesidad confirmada, contraparte elegible y operación aprobada deben ser estados separados.

## 8. Dependencias técnicas que no pueden copiarse sin revisión

**Acceso a datos.** La preferencia Data API de SA-PE-13 fue superada por la integración documental posterior SA-PE-14 → PE-03 → PE-05 → SA-PE-20: vía única Worker → PostgreSQL con privilegio mínimo y sin fallback activo de Data API para datos del negocio. Preservar SA-PE-13 como antecedente evita reintroducir una alternativa descartada por lectura aislada. Esta selección es un contrato documental histórico, no infraestructura configurada.

**Autorización y revocación.** Las decisiones frescas de autoridad, validación tras revocación y emisión final son requisitos vigentes del diseño histórico. Un refresh de credenciales no extiende por sí mismo una sesión FOI. La ampliación hacia expedientes persistentes, decisiones, escritura de estados y tareas requiere nuevos permisos, efectos y auditoría; los controles de consulta/exportación de M01 no cubren automáticamente todo ese dominio.

**B04/LIMIT14.** Deadline 10 segundos y lease 12 segundos no prueban que un trabajo terminó. No se puede readmitir por mero vencimiento ni permitir que una liberación tardía del trabajo R1 libere la reserva R2. La admisión global antes del costo Auth continúa sin prueba. B04 permanece OPEN_G52; B01/B02 se resolvieron documentalmente para G51, sin validar controles runtime. [SA-PE-20](https://github.com/dante59/Financial/blob/cf07086210e9b76d088159343c4922bba18fd3a2/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md); [PE-07](https://github.com/dante59/Financial/blob/10c6a6697f9fb6dff75368a51625eeed071a9f93/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md).

**Experiencia y frontend.** Reutilizar presentación de N/D, contexto fresco y descarte de resultados obsoletos. La UI no calcula dinero con precisión perdida ni decide autoridad. Distinguir 200 N/D legítimo, 503 de precisión no resuelta, 422 por entrada, 409 por versión y 500 por invariante. La exportación histórica limita 1.000 filas y 1.048.576 bytes del UTF-8 completo, con autorización y recomputación del servidor; es especificación, no función existente.

**DevEx y operación.** No existen pruebas actuales de aplicación, CI, lockfile, restauración ni release. Los requisitos de respaldo deben impedir resucitar sesiones o permisos revocados. Regenerar un fixture no prueba restauración de backup. Los estados históricos de protección de ramas/rulesets y permisos administrativos no deben convertirse en garantías actuales de enforcement. [PE-08 histórico](https://github.com/dante59/Financial/blob/34b21fdee6c038f5aaa43b3b0a7c3e9adb30ed72/docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md); [SA-PE-24](https://github.com/dante59/Financial/blob/46100a48a010dbea65ee1975efe58ef1b1e6d144/docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md).

## 9. Coordinación real recuperada

| Issue / área | Comentarios | Último comentario observado | CLAIM competidor |
| --- | ---: | --- | --- |
| [#2](https://github.com/dante59/Financial/issues/2) · PE-01 | 12 | [7418483459](https://github.com/dante59/Financial/issues/2#issuecomment-7418483459) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#3](https://github.com/dante59/Financial/issues/3) · PE-02 | 15 | [7418756719](https://github.com/dante59/Financial/issues/3#issuecomment-7418756719) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#4](https://github.com/dante59/Financial/issues/4) · PE-03 | 16 | [7418814912](https://github.com/dante59/Financial/issues/4#issuecomment-7418814912) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#5](https://github.com/dante59/Financial/issues/5) · PE-04 | 10 | [7419054638](https://github.com/dante59/Financial/issues/5#issuecomment-7419054638) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#6](https://github.com/dante59/Financial/issues/6) · PE-05 | 13 | [7419247346](https://github.com/dante59/Financial/issues/6#issuecomment-7419247346) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#7](https://github.com/dante59/Financial/issues/7) · PE-06 | 10 | [7419678764](https://github.com/dante59/Financial/issues/7#issuecomment-7419678764) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#8](https://github.com/dante59/Financial/issues/8) · PE-07 | 23 | [7419950495](https://github.com/dante59/Financial/issues/8#issuecomment-7419950495) | Ningún CLAIM posterior identificado en el corte recuperado |
| [#9](https://github.com/dante59/Financial/issues/9) · PE-08 | 10 | [7419867848](https://github.com/dante59/Financial/issues/9#issuecomment-7419867848) | Ningún CLAIM posterior identificado en el corte recuperado |

Los 109 comentarios fueron conservados y los 32 retornos contrastados con sus SHA. Ningún CLAIM nuevo posterior a esos retornos apareció en el corte leído. PE-00 debe repetir la comprobación de concurrencia inmediatamente antes de sus escrituras, porque este inventario no reserva rutas ni acredita inactividad de conversaciones externas.

DISPATCH-REGISTER v1.5 conserva en el objeto PE-07 un `reviewInputsPending` con PE-06 y SA-PE-21, aunque el dictamen final sí los consume y el retorno final está registrado. Es un campo intermedio obsoleto dentro de un documento de historia evolutiva. La matriz de dependencias nueva debe registrar su resolución con evidencia; no bloquear trabajo por ese campo aislado ni borrar la historia. [DISPATCH-REGISTER](https://github.com/dante59/Financial/blob/ed23f47c7cdf6168d628296f195f2a91e1493250/docs/05-engineering/DISPATCH-REGISTER.json).

**Conversaciones:** el registro permite verificar 33 roles lógicos y 32 entregas T0 históricas. No hay una capacidad utilizada en esta misión que permita inventariar o crear conversaciones permanentes visibles del proyecto ChatGPT. Por ello su estado es **NOT_VERIFIED**. Los subagentes temporales de una sesión y los prompts preparados son categorías distintas, que PE-00 debe reportar separadamente. Esta limitación no impide continuar la coordinación por GitHub.

## 10. Doce hallazgos accionables y dependencias

Las prioridades siguientes son de esta recuperación y no sustituyen la severidad ni los gates del dictamen PE-07. No se identificó un nuevo P0 durante esta revisión focalizada; ello no es garantía de ausencia de defectos.

| ID / prioridad | Hallazgo y riesgo | Acción y responsable propuesto |
| --- | --- | --- |
| REC-01 · P1 | 28 fichas presentes no significan originales completos ni aceptación | PE-00 conservar reservas OLA1/R07-C/R11/R12/R13 en visión, roadmap y criterios de evidencia |
| REC-02 · P1 | M01 fue revisado documentalmente; G51 nuevo no está aceptado | PE-00/PE-01 preparar alternativa de alcance y revisión G50 aditiva; propietario decide |
| REC-03 · P1 | Workflow comercial-financiero persistente excede el contrato de consulta/escenario efímero M01 | PE-03/05 especificar estados, comandos, permisos, segregación, idempotencia y auditoría antes de implementación |
| REC-04 · P1 | No hay dataset operativo representativo ni validación de señales comerciales | PE-03/PV03–04 y PE-02 definir datos sintéticos, procedencia y barreras de elegibilidad; no scoring real |
| REC-05 · P1 | Reutilización de cifras/afirmaciones antiguas puede dar una visión errónea del mercado | PV01–02 y PV11 actualizar fuentes primarias empresariales/regulatorias, sin reabrir método general ya estudiado |
| REC-06 · P1 | B04 permanece abierto y no se resuelve con timeout/lease | PE-05/08/SA14/24 proponer cierre G52; SA20 revisar mecanismo y evidencia |
| REC-07 · P1 | Modelos de labs distintos no forman una cartera única | PE-02/03/SA08 definir un fixture integrado versionado con flujos fechados, límites y reconciliación |
| REC-08 · P1 | Más productos/capital/cobranza pueden romper semántica y doble contar beneficios/exposición | PE-02/SA04/06/15/19 preservar invariantes y ampliar contratos/casos negativos; revisión financiera |
| REC-09 · P2 | Hay material de crecimiento, confirming y Customer 360 ya investigado | PE-01/02/03 ampliar R04-B/R06-A; ahorrar trabajo reiniciado y centrar delta en señales/ejecución |
| REC-10 · P2 | Dependencias intermedias pendientes fueron resueltas en retornos finales | PE-00 registrar precedencia por SHA y estado efectivo; no volver a solicitar entregas existentes |
| REC-11 · P2 | 33 roles no prueban 33 chats visibles | PE-00 mantener estados separados, prompts individuales y evidencia real de subagentes usados |
| REC-12 · P2 | Documentación extensa puede ocultar ausencia de producto demostrable | PE-00/PE-01 definir incremento finito y demo; estado NOT_RUN para toda implementación pendiente |

### Organización recomendada de los frentes a partir de esta base

| Grupo documental | Insumos que ya existen | Delta y dependencia principal |
| --- | --- | --- |
| PV01–02: negocio/benchmark | R01, R02, R03 y R13 | Credyt verificado como referencia, mercado actual, fondeo y estrategia; no inferir causas de crecimiento sin evidencia |
| PV03–04: mercado/prospección | R12, SOURCES, R04-B funnel, R06-A Party | Fuentes autorizadas de señales, granularidad y ciclo comercial; depende de derechos y diseño de privacidad |
| PV05–06: productos/originación | R02, R04-A–D, R07-A, PE-02 | Ordering/capital/proveedores, estados, firmas, controles y paralelismo; input para datos/UX/riesgo/capital |
| PV07–09: riesgo/capital/cartera | R02-B/R03, KPI RSK/TRY/FIN, R04-B, SA04/06 | Exposición y liquidez por fecha, recuperación y rentabilidad; requiere contrato financiero y fixture coherente |
| PV10: IA/automatización | R07-A–D/R08, reservas R07-C | Copilotos verificables por etapas; fuentes/herramientas/evaluación; esperar contratos y permisos para actuar |
| PV11: arquitectura/datos/UX | R06, R08–09, 32 T0 | Diseño modular de acciones persistentes y workspaces; depende de límites funcionales y producto aprobado |
| PV12: visión/economía/roadmap | R03-B, R10–13, FOI, registro de gates | Consolidar alternativas, costo/valor supuestos y decisiones; revisión independiente y aceptación del propietario |

El trabajo metodológico y documental puede continuar en paralelo. Datos reales, integraciones institucionales y validación de procesos de Credyt no son dependencias para diseñar un primer caso sintético; sí lo serían para afirmar efectividad institucional.

## 11. Criterios de cierre de esta unidad y próximo gate

**Verificado en esta unidad:** inventario completo de 222 blobs main, recuperación exacta de los 100 archivos seleccionados, 28 informes/fichas, 32 entregas por SHA/blob/retorno, ocho issues y 109 comentarios; matriz única de 257 rutas con disposición y profundidad de lectura.

**Documentado:** reservas y discrepancias históricas; reutilización por PV01–12; brechas específicas; dependencia nueva de acciones persistentes; situación de conversaciones no verificadas. La clasificación no altera originales ni autoriza cambios en sus rutas.

**No ejecutado:** laboratorios, pruebas financieras de implementación, PostgreSQL/RLS, frontend/backend, CI, infraestructura y demos. Se conserva NOT_RUN para este estado actual.

**Pendiente:** integración por PE-00 en su paquete versionado y revisión independiente de la refundación; decisión del propietario sobre visión/primer incremento y propuesta de alcance. No aceptar R13, G51 ni gates posteriores como efecto de esta entrega.

**Siguiente paso recomendado:** PE-00 consolida el universo de capacidades y elige alternativas de primer recorrido utilizando esta matriz; PE-01/02 validan contrato de producto/finanzas, PE-03/05 el impacto de datos/acciones y PE-07 revisa independientemente. El propietario debe recibir alternativas concretas, riesgos y recomendación para la decisión de alcance. El trabajo autorizado concluye en documentación revisable; la construcción necesita su gate correspondiente.

## Archivos de retorno

- `REUSE-MATRIX.json`: matriz integral con 257 rutas, SHA y blobs completos.
- `RETRIEVAL-MANIFEST.json`: recuperación exacta de 100 archivos y contraste de retornos.
- `RECOVERY.md`: diagnóstico y decisiones de continuidad.
- `sources/`: copia exacta de 100 archivos de origen para lectura e integración por PE-00.
- `issues/2.json` a `issues/9.json`: cuerpos y comentarios de coordinación recuperados.

**Preservación:** ningún original del repositorio se editó, borró, fusionó o publicó por PE-08 durante esta misión.

