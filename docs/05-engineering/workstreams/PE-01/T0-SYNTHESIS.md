# FOI-PE-01-T0 — PRD candidato M01 y propuesta de decisiones G51

**V1.0-CANDIDATE · 2026-12-04 · PE-01 Product & Discovery → PE-00 · [issue #2](https://github.com/dante59/Financial/issues/2)**

BASE_SHA: 187fcc4ea6dc274d2a9870cc0c02aff51816befd. Rama exclusiva: draft/ola5-pe-01-t0. Ruta exclusiva: docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md. [CLAIM CONTINUATION 7418277377][claim] bajo [CTRL-HANDOFF-001][handoff] y relevo de área 7417957433; CLAIM histórico 7416170129 preservado. Antes de continuar se verificó main y ausencia de rama/PR/archivo del rol; ninguna entrega externa fue sobrescrita.

**Estado: DRAFT_READY para revisión documental después del readback; REVIEW_REQUESTED. G51 IN_PREPARATION y congelación BLOCKED.** Este documento reúne producto, criterios y decisiones candidatas; no es aceptación del propietario, contrato congelado, demo ejecutada ni prueba de demanda. PE-07 conserva revisión independiente y veto crítico. Todos los criterios de aplicación, seguridad, finanzas, accesibilidad y tareas permanecen **NOT_RUN**. G52–G55 y OLA6 siguen bloqueados.

## 1. Mandato, fuentes y precedencia

[G50][g50] acepta el alcance M01/D6 y autoriza exclusivamente ingeniería documental aislada. [DISPATCH-002][dispatch] delega a PE-00 coordinación, ejecución por subagentes de sesión y preparación del paquete para el propietario. Los estados históricos de STATE/PLAN/LAUNCH que decían G50 pendiente no prevalecen sobre esas decisiones, únicamente respecto de este permiso documental. No se acepta R13 retrospectivamente ni se modifica main, STATE, catálogo, auditoría o archivos de otros roles.

### 1.1 Insumos de ingeniería recuperados

Cada enlace de documento queda fijado a commit; un PR DRAFT disponible es evidencia candidata, no contrato aceptado. SA01, SA02 y SA03 se leyeron completos. Para las otras especialidades se consumieron las secciones necesarias de producto, semántica, criterios y decisiones; no se repitieron sus investigaciones.

| Fuente / PR | SHA consumido | Ruta bajo docs/05-engineering/ | Uso en esta síntesis |
|---|---|---|---|
| PE-00 [#10](https://github.com/dante59/Financial/pull/10) | a9c4a134a7646ab114b6b395e45d7a198abedf60 | PE-00-CONTROL-002.md | Prompt común, continuación y límites |
| SA-PE-01 [#11][pr11] | ba27110735766f10b4275a851494bde2893200db | workstreams/PE-01/SA-PE-01/T0.md | P01–P04, J01–J08, AC-J01–AC-J09 |
| SA-PE-02 [#12][pr12] | c65250899df66831dae6681ac21f55c28141df0d | workstreams/PE-01/SA-PE-02/T0.md | SA02-R01–SA02-R14, alcance y etiquetas históricas |
| SA-PE-03 [#19][pr19] | 8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd | workstreams/PE-01/SA-PE-03/T0.md | AC03-01–AC03-14, DEMO-00–DEMO-09 y E03 |
| PE-02 [#14](https://github.com/dante59/Financial/pull/14) | be30fdaf027044c95d262f1f44c655d7c597d5c1 | workstreams/PE-02/T0-SYNTHESIS.md | Catálogo candidato, granos, oráculos y brechas |
| SA-PE-06 [#20](https://github.com/dante59/Financial/pull/20) | 38d897bf6080a0b34659697c6f49373ffa114040 | workstreams/PE-02/SA-PE-06/T0.md | Reconocimiento, redondeo R13, conciliación y escenarios |
| SA-PE-05 [#25](https://github.com/dante59/Financial/pull/25) | 0c6e84350e9eadb0a86b7898de95fc441e8d9727 | workstreams/PE-02/SA-PE-05/T0.md | Episodio/solicitud, §7.1 GAP05-09, calendarios y OPS33 |
| SA-PE-10 [#22](https://github.com/dante59/Financial/pull/22) | 9ede3f5c4dffb4664430015805dfcd050c30b64d | workstreams/PE-04/SA-PE-10/T0.md | Vistas, contexto, seis recorridos y estados |
| SA-PE-12 [#24](https://github.com/dante59/Financial/pull/24) | 1995c205155420a1b1faede323c1f89b09288d53 | workstreams/PE-04/SA-PE-12/T0.md | A12-01–18 y objetivo de accesibilidad |
| SA-PE-13 [#23](https://github.com/dante59/Financial/pull/23) | c6ecc9b7228673d36d306c4b4104eaad1c21fad5 | workstreams/PE-05/SA-PE-13/T0.md | ADR13-05/06: DRAFT efímero y export acotada |
| SA-PE-20 [#26](https://github.com/dante59/Financial/pull/26) | ecfdbb88f29b381d01e27c0713517ca5be5cacd6 | workstreams/PE-07/SA-PE-20/T0.md | AUTH20/REV20, sesión, acceso directo y export |
| PE-07 [#15](https://github.com/dante59/Financial/pull/15) | 236a27d7126f8169fd86ae9d1ebf14af8a51a9d2 | workstreams/PE-07/T0-SYNTHESIS.md | QA-GAP-01–07, pruebas propuestas y veto independiente |
| SA-PE-08 [#27](https://github.com/dante59/Financial/pull/27) | fb417b48c9ebf3fb5231145c419905af300ee512 | workstreams/PE-03/SA-PE-08/T0.md | CORE D6-PROPOSED, manifiesto/particiones, controles y delta SA05 |

Retorno sobrevenido SA08 #27 consumido antes de publicar: §§2–7 y12/13, particiones, manifiesto, CORE, controles y reconciliación SA05. Ya no se registra como artefacto ausente. Su estado SPEC_ONLY/NOT_MATERIALIZED y las decisiones de dominio, síntesis PE03 y QA pendientes se conservan; no se infiere dataset o pruebas ejecutadas.

Fuentes de base consultadas en BASE_SHA: AGENTS.md; [FOI V2.1][foi]; STATE última sección v0.21.0/addendum; AGENT-REGISTER.json (PE-01/SA01–03 y gates); FOI-OLA05-PLAN.md; LAUNCH.md; maestro #1 y área #2; índice OLA1; OLA04-CLOSE.md; [R13][r13]; [BASELINE][baseline] PL/TDABC/A1/A2 y apartados pertinentes; PRODUCT-VISION.md; apartados finales R12/R13 de SOURCES.md/AUDIT.md. La visión histórica de ocho módulos es contexto, no ampliación del M01 autorizado. Las referencias a QA y resultados de labs son antecedentes archivados, sin reejecución ni verificación runtime nueva.

## 2. Problema, usuarios y resultado buscado

**Hipótesis de producto:** al revisar una cola sintética de factoring, conectar atraso o excepción con su expediente, control y efecto gerencial esperado puede facilitar una revisión humana informada. M01 permite localizar el caso, explicar la evidencia y comparar supuestos; la salida es comprensión y evidencia D6, nunca resolver una operación financiera. La alternativa de planillas/registros dispersos es hipotética: no se observó el proceso de una empresa. Frecuencia del problema, demanda, disposición a pagar, adopción, efecto causal y beneficio realizado siguen D7. [SA01], [SA02], [r13]

| ID conservado | Arquetipo ficticio y papel | Resultado esperado de la tarea | Límite |
|---|---|---|---|
| P01 | BizOps / operaciones; primario | Encontrar pendiente/vencido, distinguir rework, investigar evento/control | Lectura D6; no liberar caso, editar SLA ni cerrar excepción |
| P02 | Finanzas / control de gestión; primario | Entender componentes de margen esperado y comparar escenarios | Cálculo D6; no contabilizar, fondear ni autorizar gasto |
| P03 | Auditoría / control independiente; secundario | Rastrear fuente, corte, versión, partidas y datos faltantes | Evidencia del ámbito concedido; no certificación ni acceso global por título |
| P04 | Sponsor; interesado, sin cuarta vista | Revisar límites/evidencia y decidir continuidad | La aceptación pertenece al propietario fuera de la aplicación |

Son arquetipos D6 apoyados en metodología D4 y artefactos FOI, sin entrevistas, personas reales, contactos o validación de mercado. Los arquetipos no asignan automáticamente permisos técnicos. [SA01], [SEC]

### 2.1 JTBD y criterios de origen preservados

La columna final conserva las etiquetas originales de SA01: J01–J05 P1 y J06–J08 P0. No se interpreta esa clasificación histórica como prioridad de entrega ni se renombra ningún ID.

| JTBD | Situación → trabajo → resultado | Vista y criterios de origen | Etiqueta histórica |
|---|---|---|---|
| J01 | Revisar corte → localizar pendiente/vencido → elegir caso sin confundir llegada, cierre y stock | V1; AC-J01 | P1 |
| J02 | Ver atraso/devolución → reconstruir eventos/espera/rework/control → explicar revisión necesaria | V2; AC-J02 | P1 |
| J03 | Investigar excepción → comparar tiempo/capacidad/costo esperado → comprender efecto sin causalidad ni salario ahorrado | V2→V3; AC-J03 | P1 |
| J04 | Analizar margen → inspeccionar componentes y contexto → separar nominal, esperado, devengo y caja | V1/V2/V3; AC-J04 | P1 |
| J05 | Discutir mejora → variar supuestos base/adverso/cero → comparar alternativas sin sumar beneficios | V3; AC-J05 | P1 |
| J06 | Observar saldo aparente → revisar partidas y pendientes → evitar cierre falso por neto cero | V2; AC-J06 | P0 |
| J07 | Encontrar faltante/duplicado → revisar linaje/cuarentena → conservar desconocido y población afectada | V2/EVID; AC-J07 | P0 |
| J08 | Interpretar/exportar → verificar autoridad/contexto/versiones → no mezclar ni divulgar ámbito ajeno | Transversal; AC-J08 y AC-J09 | P0 |

AC-J01 exige coherencia de snapshot/filtro y distinción total/vencido; AC-J02 distingue rework real de retransmisión; AC-J03 separa minutos activos de espera y caja; AC-J04 limita oráculos a su fixture; AC-J05 compara R13 sin modificar baseline ni sumar A1/A2; AC-J06 conserva diferencias y pendientes; AC-J07 explica calidad; AC-J08 exige autoridad antes de recuperar y export limitado; AC-J09 invalida resultados de contextos/supuestos anteriores. La matriz §5 vincula esos nueve criterios con las catorce historias y AC03. [SA01], [SA03]

La futura evaluación de tareas podrá registrar completadas/intentadas, errores críticos, abandono, tiempo por tarea y explicación correcta de D6/margen/caja. Instrumento, muestra y umbrales deben acordarse antes de probar. Propuesta de salida: cero errores críticos de interpretación o seguridad en el recorrido evaluado; no es resultado medido, muestra suficiente ni prueba de utilidad externa.

## 3. Alcance y tres vistas

M01 Financial Operations Control Tower — Exceptions to Margin mantiene factoring Chile D6/D5, con D2/D4 como contexto. M02 P&L/simulador y M03 SLA/backlog aportan únicamente capacidades estrechas de M01. Confirming/cartera y BPMN-003/004 son referencias; México/Brasil transferibilidad conceptual, sin módulos o equivalencia jurídica nuevos. No se reabre selección M01 ni se utiliza su ranking R13 como prueba de demanda. [g50], [SA02]

| Vista | Información y recorrido propuestos | Resultado permitido |
|---|---|---|
| V1 Resumen | Contexto D6, calidad, cola/backlog/vencidos, cierres y tasa, SLA/cohorte, margen esperado; filtro y selección de caso | Saber qué requiere inspección y abrir V2 conservando contexto |
| V2 Caso | Caso/eventos, estados independientes, excepción/control, economía si existe vínculo, conciliación por movimiento/partida, evidencia | Explicar el caso y sus límites; abrir referencia compatible o ejemplo separado en V3 |
| V3 Simulación | Baseline inmutable, supuestos permitidos, validar/calcular, base/escenario/delta, flujos/VAN/ROI/payback y evidencia | Comparar un escenario efímero, identificar hipótesis y descargar evidencia permitida |
| EVID transversal | Panel/sección interno con fuente, fórmula/política, versión, grano y motivo N/D | Inspección accesible; no cuarta vista ni gestor documental |

No se fusiona la cola operativa con PL, TDABC, A1/A2, R13 o laboratorios de conciliación por proximidad visual. Un vínculo caso→modelo debe existir explícitamente; en su ausencia el paso dice “Abrir ejemplo independiente” y cambia el contexto de referencia. Los 32 KPI son cobertura candidata, no 32 tarjetas, cálculos garantizados ni implementación de los 184 investigados. [UX], [DOM], [SCEN]

**Dentro del alcance candidato:** lectura contextual; análisis operacional y financiero esperado; calidad/linaje; simulación determinística de modelos autorizados; DRAFT efímero; exportación de evidencia mínima; navegación accesible; pruebas negativas futuras.

**Fuera del alcance:** aprobación/edición de expediente, asignación operativa, ACK que resuelva un control, contabilización, crédito, cesión, desembolso, pago o cobranza reales; importación/subida/reimportación, conectores externos, datos privados/microdatos; DTE/KYC/OCR/RPA, scoring/ML/LLM/RAG/MCP/agentes dentro del producto; productos autónomos M02/M03; guardar/compartir escenarios o historial persistente; administración de permisos/publicaciones desde la UI. El permiso actual tampoco incluye app/código/SQL/CI ejecutable, Figma escritura, Codex, proveedores, infraestructura, servicios, main/merge o despliegue. [g50], [dispatch], [ADR], [SEC]

## 4. Prioridad de entrega y severidad: dos ejes

SA02/SA03 usaron P0 para integridad o slice mínima y P1 para funcionalidad que debe cerrar antes de G54; SA01 usó P1 para varias tareas esenciales y P0 para guardrails. La diferencia se conserva como historial, sin convertirla en contradicción de alcance.

**Propuesta PRD01:** las catorce historias son **Must para el M01 local completo que se evalúe en G54**. No se propone excluir exportación, calidad/capacidad ni accesibilidad por su P1 histórico. La secuencia de construcción posterior podrá ser incremental; un recorrido mínimo G53 no satisface automáticamente las catorce. Si se difiere alguna historia, debe registrarse decisión explícita de alcance/criterios y gate, sin waiver tácito.

**Severidad de falla:** P0 afecta aislamiento, efectos reales, privacidad, integridad monetaria, significado crítico o autoridad; mantiene veto independiente. P1 afecta tarea o evidencia material y bloquea el gate aplicable hasta resolución/decisión expresa conforme al plan. Una falla de UX puede ser P0 si induce una interpretación financiera falsa o fuga. Las letras Must no cambian esa severidad y los niveles A/AA de accesibilidad son otro eje distinto. [SA01], [SA02], [SA03], [QA], [A11Y]

## 5. Matriz PRD de 14 historias y aceptación propuesta

IDs SA02-Rxx y AC03-xx se preservan uno a uno; no se crea una lista competidora. Las precisiones son versión candidata PRD01, sujetas a los acuerdos §7 y a revisión independiente, especialmente SA02-R01/AC03-01. Todas las filas son Must y **NOT_RUN**. Cada ejecución futura requiere paquete E03 (§9).

| Historia / AC / etiqueta histórica | Necesidad y vínculo JTBD/AC-J | Condición de aceptación propuesta y evidencia observable | Vista / demo / contratos |
|---|---|---|---|
| SA02-R01 / AC03-01 / P0 | BizOps distingue llegadas, cierres y backlog. J01; AC-J01 | Dado corte/contexto/política, mostrar llegadas por solicitud única, cierres válidos por episodio, solicitudes únicas auxiliares y OPS03 por día práctico. Reconciliar B0+A+R+Tentrada−C−X−Tsalida=Bf con flujos disjuntos; deduplicar por identidad del hecho/efecto, no por cantidad de eventos. No afirmar equivalencia episodio=solicitud. Normalización §7.1 pendiente de decisión. | V1; DEMO-01; SA05 §7.1, PE02-Q04, QA O01 |
| SA02-R02 / AC03-02 / P0 | Operaciones distingue SLA, demora y censura. J01/J02; AC-J01/AC-J02 | Dado calendario y SLA versionados, exhibir cohorte madura, numerador/denominador, abiertos vencidos, no maduros y no evaluables. Abierto exigible no cuenta como éxito; cierre exactamente al deadline cumple. Sin elegibles/cobertura: N/D. P50/P90 desde vector válido con reloj/n; no promediar percentiles ni mezclar 180 corridos con 60 prácticos. | V1/V2; DEMO-01/03; SLA §§6–8, QA O02 |
| SA02-R03 / AC03-03 / P0 | Finanzas separa nominal, ingreso y margen. J04; AC-J04 | Dado PL-MASTER, nominal10M e ingreso contractual200.000 separados; MC1 esperado69.600 y resultado mensual34,8M sólo en ese fixture/grano. FIN03/06 quedan N/D sin reconocimiento/asientos; no se sustituyen por esperado ni caja. Mostrar componentes, período y fuente. | V1/V2; DEMO-02; DOM/SCEN, QA-GAP-01, F01/F03 |
| SA02-R04 / AC03-04 / P1 | Operaciones revisa rework, capacidad y calidad. J02/J03; AC-J02/AC-J03 | Dada población/madurez, rework por solicitud única y tareas correctivas auxiliares; retransmisión y rechazo legítimo separados. Mostrar FPY/rework/COPQ/utilización con denominador/pool/unidad. Espera no es trabajo; capacidad no ahorro salarial; COPQ no doble deducción. | V1/V2/V3; DEMO-03/06; SLA §8.3, DOM, QA O03/F02 |
| SA02-R05 / AC03-05 / P0 | BizOps abre caso desde resumen. J02/J08; AC-J02/AC-J08/AC-J09 | Dado caso autorizado, conservar contexto/filtro/retorno y mostrar ID, estados, cronología, excepción y control. Repetición técnica no crea caso. Precedencia faltante/indeterminada no confirma autorización. Inexistente/ajeno produce estado seguro sin revelar existencia o contenido. | V1→V2; DEMO-03; UX/SEC, QA O03/S01/U01 |
| SA02-R06 / AC03-06 / P0 | Auditoría inspecciona conciliación. J06; AC-J06 | Dado fixture de aplicaciones, cobro único14M=13,5M aplicado+0,5M no aplicado, derechos15M=13,5M+1,5M; join24M falla. En fixture compensado separado, TEC20=0 coexiste con bruto2,02M/cuatro excepciones. OPS33 depende de exigibilidad/cobertura; ni neto0 ni cinco MATCH de nueve filas prueban cumplimiento. | V2; DEMO-04; SCEN RC06, SLA §9, QA F05/GAP03 |
| SA02-R07 / AC03-07 / P0 | Auditoría identifica calidad insuficiente. J07; AC-J07 | Dado faltante, duplicado idéntico, conflicto o vínculo inválido, conservar motivo/linaje. Idéntico se deduplica; conflictivo se cuarentena y bloquea el resultado afectado. No incluir población inválida como completa ni desconocido como cero. Distinguir ausencia de fila y campo nulo. | V2/EVID; DEMO-05; PE03/SA08, QA D01 |
| SA02-R08 / AC03-08 / P0 | Finanzas simula margen/capacidad. J03/J04; AC-J03/AC-J04 | Dado baseline inmutable y inputs permitidos, validar/calcular resultado reproducible por versión y delta; cambio de input invalida resultado anterior. Referencia TDABC200/min,3,12M usado+1,68M ocioso=4,8M sólo en su fixture. No doble deducción MC2/fijos ni ahorro salarial ficticio. DRAFT se pierde al cerrar/recargar; no guardar escenario. | V3; DEMO-06; DOM/SCEN, ADR13-05, QA F02/U02 |
| SA02-R09 / AC03-09 / P0 | Finanzas compara alternativas. J05; AC-J05 | Dado vector/horizonte/tasa/versión, comparar R13 base, cero y adverso; VAN base1.562.873,57 y cero−8.074.291,93 CLP como referencias archivadas. PB simple sin recuperación=N/D. A1/A2 6.865.138,675488/6.418.861,368927 se comprueban en sus particiones, nunca sumados a M01. Separar ROI porcentaje, PB descontado auxiliar y beneficio D7. | V3; DEMO-07; SCEN SC06, QA F04 |
| SA02-R10 / AC03-10 / P0 | Auditoría rastrea toda cifra. J07/J08; AC-J07/AC-J08/AC-J09 | Dado indicador, EVID conserva ID, fuente, D-clase, fixture/fórmula/política/versiones, moneda/unidad, corte/período/calendario, escenario, grano, filtros y denominador aplicable. N/D tiene motivo. No inventar hash/fuente ni declarar semántica por conteo de IDs. | Transversal; DEMO-00/05; UX/PE03, QA D01/I01 |
| SA02-R11 / AC03-11 / P0 | Usuario autorizado mantiene aislamiento. J08; AC-J08 | Dados dos contextos, acceso directo/búsqueda/agregado/caché/export ajenos se deniegan antes de recuperar hechos. Identidad firmada sola no acredita autoridad vigente. Decisiones nuevas tras commit de revocación se deniegan; solicitudes ya autorizadas/material entregado tienen límites §7.6. Ninguna capacidad admite efecto financiero. Evidencia servidor y vía directa/PG cuando corresponda, no sólo UI oculta. | Transversal; DEMO-09; AUTH20/REV20, QA S01/S02/S04 |
| SA02-R12 / AC03-12 / P1 | Auditoría exporta evidencia sintética. J08; AC-J08/AC-J09 | Dada vista vigente/permiso, proyección mínima D6/D5 con mismo contexto/manifest/valores y límites finitos; revalidar antes de entregar. JSON tipado propuesto; sin raw, secretos, datos ajenos, URL pública permanente ni importación. Exceso, cambio de versión/permiso o resultado obsoleto falla explícitamente; no archivo parcial aparentando completo. | V2/V3; DEMO-08; ADR13-06, SEC20-C08, SA14/18/21 |
| SA02-R13 / AC03-13 / P1 | Usuario completa recorrido accesible. J01/J02/J05/J08; AC-J01/AC-J02/AC-J05/AC-J09 | Dado teclado/lector/zoom y estados de la tarea, foco/nombres/etiquetas/tablas/errores permiten recorrido y retorno, sin información sólo por color/hover. Alternativa textual conserva semántica neto/bruto y N/D. WCAG2.2AA es objetivo posterior; matriz A12 y proceso completo se revisan, sin conformidad declarada. | Transversal; DEMO-01–08; A12-01–18, UX, QA U01 |
| SA02-R14 / AC03-14 / P0 | Finanzas evita mezcla y falsa precisión. J04/J05/J08; AC-J04/AC-J05/AC-J09 | Dados cambios de contexto/versiones o denominador inválido, rechazar agregación incompatible o devolver N/D motivado. Dinero decimal/entero escalado, escala/redondeo/residuo por contrato; nunca sumar snapshots o escenarios alternativos. Respuesta tardía no reemplaza inputs nuevos. EL gerencial distinto de ECL/caja. | Transversal/V3; DEMO-06/09; DOM/SCEN/UX, QA D02/U02/GAP04 |

### 5.1 Traza candidata a KPI, familias y nodos

Prefijo completo de KPI: FOI-KPI-. Esta tabla conserva los IDs del catálogo y los subconjuntos de SA02/PE02; sólo acredita enrutamiento documental. FIN03/06 siguen seleccionados aunque su valor sea N/D. Las familias son conceptos, no tablas físicas confirmadas. [SA02], [DOM]

| Historias | KPI candidatos | Familias |
|---|---|---|
| SA02-R01 | OPS-01/03/04 | F10/F11 |
| SA02-R02 | OPS-08/09/11/12 | F10/F11 |
| SA02-R03 | FIN-01/03/06/07/11/12 | F01/F04/F05 |
| SA02-R04 | OPS-16/23/24/27; FIN-17/18 | F04/F10/F12 |
| SA02-R05 | OPS-30; TEC-21 | F08/F10/F12/F19 |
| SA02-R06 | OPS-33; TEC-20 | F02/F15/F19 |
| SA02-R07 | TEC-14/15/16/17 | F12/F19 |
| SA02-R08 | FIN-07/11/12/17/18; OPS-18 | F01/F04/F05 |
| SA02-R09 | FIN-21/22/24/25 | F05/F06 |
| SA02-R10/12 | TEC-21 y metadatos de cada cifra | F19 y familia de origen |
| SA02-R11/13 | Sin KPI financiero nuevo | F19 para autoridad/evidencia cuando aplica |
| SA02-R14 | Todos los monetarios y contextos involucrados | F01/F02/F04/F05/F06/F15 y familia afectada |

Unión: FIN 12 IDs, OPS 14, TEC 6 =32; familias F01/F02/F04/F05/F06/F08/F10/F11/F12/F15/F19 =11. La traza de referencia de SA02 conserva 30 nodos calificados: BPMN-001 Node_s/b/ret/ex/eb/eu/cl/ef (8); BPMN-002 Node_s/b/ret/ex/ec/eb/eu/cl/ef (9); BPMN-003 Node_e2/e4/e5/e6/c2/end (6); BPMN-004 Node_c/e1/e2/e3/f/e4/end (7), con prefijo Node_ en cada elemento. Los nodos se identifican por modelo+ID completo. R01/R02/R05/R06 consumen observables de factoring001/002; 003/004 sólo referencia. No se afirma validación BPMN formal ni implementación de esos nodos, de 184 KPI o de 21 familias/109 nodos. PE03 y SA21 deben revisar la cadena semántica hasta datos/API/UI/test; el número no sustituye esa revisión.

## 6. Experiencia, estados y datos que debe entender el usuario

Propuesta común de UX: tres destinos, contexto D6 visible, filtros aplicados distintos de edición local y panel EVID dentro de cada vista. Volver conserva filtro/orden/página/fila si sigue siendo válido; un cambio de fixture/escenario/corte limpia selecciones incompatibles y revalida autorización. Un enlace directo nunca otorga permisos. Si no existe caso seleccionado, V2 lo explica y permite volver; no selecciona arbitrariamente otro. [UX]

| Estado o distinción | Comportamiento candidato de producto |
|---|---|
| LOADING / READY | Mostrar contexto solicitado; datos anteriores nunca aparentan pertenecer a parámetros nuevos. READY no significa auditado o aceptado. |
| EMPTY / cero | EMPTY requiere consulta válida y cobertura conocida sin filas; un conteo completo puede ser0. No inventar importes0 por tabla vacía. |
| N/D / N/A | N/D identifica input, política, denominador o cobertura faltante. N/A exige regla explícita de no aplicabilidad. |
| PROVISIONAL / BLOCKED | Candidato con motivo frente a resultado no utilizable; no integrar lo bloqueado en un total presentado como completo. |
| DIRTY / STALE | Cambiar supuestos exige nuevo cálculo; conservar resultado viejo sólo si sigue autorizado, con contexto original. No exportarlo como vigente. |
| ERROR / DENIED-UNAVAILABLE | Mensaje seguro y salida operable, sin SQL/secretos/IDs/metadata ajenos; error no se presenta como vacío o éxito. |
| INCOMPATIBLE | No sumar/contrastar contextos incompatibles; explicar únicamente campos propios y ofrecer selección permitida. |
| Revocación o cierre de sesión | Retirar contenido protegido, paneles, resultados y DRAFT; no mostrar “último dato” después de perder permiso. No afirmar recuperación de copias ya descargadas. |

Objetivo candidato de diseño/evaluación: WCAG 2.2 AA, con criterios A12-01–18 como selección inicial, no lista completa de conformidad. Se exige evidencia de teclado/foco, nombres, tablas/gráficos equivalentes, error/estado, zoom y lectura de contenido material; la revisión futura comprende páginas/procesos completos aplicables. Ningún contraste, lector, prototipo o tarea se probó en este T0. Los requisitos de accesibilidad y de integridad financiera se revisan conjuntamente: una tabla accesible con cifra semánticamente errónea falla. [A11Y], [SEC]

## 7. Reconciliaciones concretas propuestas

### 7.1 OPS03, solicitudes únicas y backlog: normalización explícita

**Discrepancia preservada:** SA02-R01/AC03-01 dicen “casos únicos”; PE02/KPI-MASTER define OPS03 en instancia/pool/período y SA05 DEC05-06 propone episodio de servicio. Una solicitud puede cerrar, reabrir y volver a cerrar. Ambas unidades no son equivalentes. Esta síntesis no cambia el catálogo ni los textos históricos y no marca GAP05-09 resuelto. [SA02], [SA03], [DOM], [SLA §7.1][SLA]

**Recomendación de producto PRD01-D01:** conservar OPS03 con grano instancia/episodio y etiqueta visible **“Cierres de servicio por día”**; presentar numerador de cierres, días prácticos y solicitudes únicas como evidencia auxiliar. Mostrar las tres cantidades sin seleccionar un KPI nuevo. No usar “ventas” u “originaciones” para cierres ni sumar stocks de distintos cortes.

| Magnitud | Identidad/unidad propuesta | Uso |
|---|---|---|
| Llegadas OPS01 | request_id nuevo en perímetro; solicitudes | Demanda inicial; reapertura no suma llegada |
| Cierres C | service_instance_id + terminal válido, una salida por episodio; cierres | Flujo del balance y numerador de OPS03 |
| OPS03 | C / días prácticos del servicio | Tasa de cierres de servicio; no días-persona |
| Solicitudes únicas con algún cierre | request_id distinto con al menos un cierre en ventana | Auxiliar; no reemplaza C ni demuestra estado final |
| Solicitudes resueltas al corte | request_id con estado terminal válido vigente | Auxiliar distinto del conteo que tuvo algún cierre |
| Backlog OPS04 | Pertenencia activa única solicitud/pool/corte | Stock; global deduplicado si pools no disjuntos |

Balance propuesto con transiciones en (t0,t1] y snapshots coherentes: **Bf=B0+A+R+Tentrada−C−X−Tsalida**. A llegadas nuevas; R reentradas válidas después de salida; C cierres válidos por episodio; X cancelaciones/expiraciones disjuntas de C; transferencias separadas. Rework de un caso que nunca salió no es R. Un cierre inválido corregido exige reconstrucción versionada, no reapertura ficticia para cuadrar.

Oráculo documental SA05: una solicitud Q llega(E1), cierra, reabre(E2) y cierra en dos días prácticos. A=1,R=1,C=2,B0=0,Bf=0; solicitudes únicas con cierre=1, resueltas al corte=1; OPS03 candidato=2/2=1 cierre de servicio/día. El valor1/2=0,5 solicitudes únicas/día tiene otra semántica. Sustituir C=2 por1 en el balance daría backlog falso1. Tras la reapertura y antes del segundo cierre, backlog1, una solicitud que tuvo cierre y cero resueltas al corte. Son expectativas D6, no ejecución.

**Precisión propuesta para SA02-R01/AC03-01:** “Dado el corte y contexto, contar llegadas/solicitudes únicas por request_id, cierres por episodio válido y throughput por días prácticos; conciliar backlog con flujos disjuntos, mostrar auxiliares y deduplicar eventos/efectos sin confundir unidades.” Conserva IDs y registra el delta semántico. PE02 debe ratificar la definición/etiqueta, PE03 expresarla en fixture, PE04/06 consumirla y PE07/SA21 revisarla; propietario decide. Si se prefiere throughput por solicitud única, requiere definición/versión explícita distinta y C/R del balance continúan por episodio.

### 7.2 Calendario, SLA y exigibilidad como políticas D6

Recomendar para revisión CAL05-400-v1 (400 minutos de servicio por día práctico), SLA05-P60-v1 (60 minutos prácticos desde recepción, sin pausas por estado) y RECON05-T1-v1 (exigibilidad al cierre del primer día práctico estrictamente posterior a fecha valor). Son políticas demostrativas candidatas, **no obligación legal, contractual ni práctica de una empresa**. Fechas abiertas, intervalos, offsets y versiones deben existir en el manifiesto; no se infieren feriados/jornadas. Q05-400-v1, ventana de madurez de calidad de400 minutos prácticos, requiere ratificación aparte. [SLA]

Para SLA, cohortizar por recepción y madurez de deadline; reabrir no reinicia reloj. Incluye abiertos exigibles y salidas sin cumplimiento; no eliminar casos para mejorar ratio. En cutoff=deadline, un abierto es exigible sin éxito y todavía no “vencido” bajo deadline<cutoff; mostrar DUE_NOW_OPEN. Un cierre justo al deadline cumple. OPS12 es porcentaje del backlog elegible, distinto de SLA y del conteo de vencidos. Duración activa, corrida y práctica permanecen separadas; no se combinan 180 corridos R04-C y60 prácticos R04-D.

Para OPS33, fecha valor/deadline, correspondencia de movimiento único, fuentes y cobertura determinan denominador. La referencia histórica de neto0/bruto2,02M carece de esa evidencia: **OPS33=N/D**, sin inferir5/9 ni100%. Una resolución tardía pero válida antes del corte puede entrar al cumplimiento de conciliación conservando su demora como evidencia; OPS33 no se transforma en SLA de puntualidad. Faltantes críticos hacen N/D el indicador integral afectado.

### 7.3 FIN03/06 y redondeo por versión

Proponer que FIN-03 Ingreso financiero devengado y FIN-06 Costo de fondeo devengado conserven identidad/definición y muestren **N/D — falta política de reconocimiento o registro/asientos sintéticos**. MC1 esperado puede estar disponible con sus propios datos completos. No equiparar ingreso contractual200.000/costo de referencia78.400 con reconocimiento; no introducir un módulo contable/F03 para rellenar el hueco. [DOM], [SCEN]

Redondeo requiere contrato PE02/SA04/SA06 y oráculo independiente SA19. Proponer preservar SC06-R13-v1: inversión, beneficio mensual total y costo mensual combinado en CLP entero; no redondear por separado fijo/variable/pérdida y luego sumar. Mantener distinto UE-R09-v1.1 y sus fronteras; el PRD exige versión, escala, empate/residuo y explicación, sin elegir por cuenta propia una regla monetaria universal. Tolerancia de VAN no excusa descuadre de identidades. QA-GAP-04 sigue pendiente de reconciliación del dominio. [SCEN §§4.1/8][SCEN]

### 7.4 TEC20 neto y diagnóstico bruto/partidas

Preservar **TEC20=abs(total fuente−total destino)** con mismo perímetro/corte/moneda. Mostrar junto a ese resultado la suma de diferencias absolutas por ID, número/lista de discrepancias, ausencia/conflictos y estado del control como evidencia auxiliar; no reemplazar la fórmula ni añadir KPI seleccionado. Neto0 no marca conciliado ni oculta pendientes. Falta de fuente completa=N/D; ausencia de fila con cobertura confirmada puede usar contribución0 para delta diagnóstico, conservando la ausencia y sin crear asiento0. [SCEN], [SLA], [QA]

Los fixtures de aplicaciones14M/13,5M/0,5M y compensación neto0/bruto2,02M/cuatro excepciones siguen independientes. Reversar/reaplicar una aplicación no crea cobro bancario. Una diferencia tampoco es pérdida, fraude ni orden financiera.

### 7.5 DRAFT efímero y exportación mínima

Recomendar DRAFT de supuestos numéricos/enums en memoria de la sesión, con cálculo autorizado y sin escritura de hechos. **Sin guardar escenario, historial, enlace persistente, importación/reimportación, upload o cambio de baseline.** UI explica que recargar/cerrar pierde sesión/borrador; navegar puede conservarlo sólo durante la sesión vigente y contexto compatible. Cambio de principal/permisos lo invalida. Si se requiere persistencia, será decisión posterior con nuevo contrato de propiedad/versiones/ciclo de vida, sin asumir que está incluida. [ADR], [SEC]

Proponer **JSON tipado** como export inicial de evidencia D6/D5 mínima autorizada: valores y estados, contexto/manifest/fixture/versiones, fuente/fórmula/moneda/corte/filtros, filas esperadas/emitidas y señal de integridad real cuando exista. No incluir raw/cuarentena completa, secretos, ámbitos ajenos o campos adicionales por ser “auditor”. Es evidencia descargada, no almacenamiento autoritativo ni entrada reimportable. Revalidación al generar/entregar; exceder límites o cambiar autorización/manifest exige fallo completo explícito.

PE05/SA14 y PE06/SA18 deben fijar proyección/límites finitos y semántica de entrega antes de ejecución. Los máximos numéricos de SA20 son candidatos técnicos, no límites de producto aceptados. CSV queda condicionado a contrato/pruebas específicos; no se declara seguro por entrecomillar. Permiso de export regula la operación, sin prometer impedir copia de datos ya autorizados a READ. Sin enlaces públicos permanentes, jobs largos ni almacenamiento de objetos agregado por esta decisión.

### 7.6 Autoridad vigente y límites verificables de revocación

Requisito de producto propuesto: autenticación y permiso contextual vigente para READ/CALC/export; arquetipo no es grant. Denegación ante autoridad desconocida/no verificable, y mismos límites en cualquier acceso directo seleccionado. No se exige ni se afirma “Worker exclusivo” mientras exista una vía directa; la elección ADR depende de equivalencia demostrable por PE05/SA09/SA14/PE07. [SEC]

Adoptar como candidato REV20: decisiones nuevas cuya lectura autoritativa empieza después del commit de revocación se deniegan aunque el token aún no expire. Una solicitud autorizada antes puede estar en curso; Worker revalida antes de liberar cuando corresponda, sin eliminar la carrera final ni prometer cancelación de la vía directa. Bytes ya entregados/descargas iniciadas no se recuperan. UI retira contenido al conocer pérdida de acceso; limpieza no borra copias externas.

Recomendar sesión/token sólo en memoria y nueva autenticación al recargar como comportamiento de la primera slice. Duraciones propuestas, mecanismos, mapeo Auth→autoridad, límites de peticiones y alternativa BFF pertenecen a la reconciliación técnica G52; no se congelan aquí. La reautenticación debe incorporarse al recorrido accesible. No se crea función de administración de usuarios/permisos ni cuenta real.

## 8. Datos, particiones y dependencias del recorrido

**Propuesta de producto sobre SA08:** adoptar para revisión P08-CORE/A-BASE como cohorte integrada mínima propia; H08-PL, H08-APP, H08-RECON, H08-R13, H08-A1 y H08-A2 conservan referencias históricas separadas. ISO-B/ISO-S y NEG-n son contextos de prueba propuestos, no datos disponibles. MAN08-CORE-0.1 está SPEC_ONLY/NOT_MATERIALIZED; byte_count/SHA256 y generator_commit futuros permanecen NOT_CREATED. No se fabrica un checksum ni se declara que existe seed. [DATA]

CORE propone seis casos/seis episodios iniciales, dos operaciones, tres derechos, cuatro movimientos y seis aplicaciones. Su vínculo explícito permite revisar V1→V2; V3 R13 continúa como referencia independiente. La igualdad de IDs locales entre tenant A/B/ALT no permite unirlos. En la cohorte positiva no hay reapertura: la coincidencia de dos cierres/dos solicitudes no cierra GAP05-09; el adversarial Q08-16 separa tres cierres/dos solicitudes y complementa el ejemplo Q/E1/E2 de §7.1. [DATA]

| Expected de CORE recuperado, todos D6-PROPOSED / NOT_RUN | Límite de interpretación |
|---|---|
| B0=1, llegadas5, cierres2, otras salidas1, Bf3;21 días prácticos | C00 pertenece al backlog inicial; throughput usa servicio, no los60 minutos-persona del pool |
| SLA maduro4 con2 cumplidos; backlog3 con2 vencidos | C05 cancelado maduro no cuenta éxito, C04 no madura; no mezclar cohortes |
| Cobros1.350.000=aplicado1.300.000+no aplicado50.000; derechos1.500.000=1.300.000+residual200.000 | No son los oráculos históricos14M/15M; una aplicación compartida no duplica cobro |
| TEC20=0, diferencias brutas0, cuatro MATCH; OPS33 propuesto4/4 con fechas/fuentes explícitas | No generaliza a H08-RECON neto0/bruto2,02M, donde OPS33 sigue N/D |
| MC1 esperado10.440; MC2 4.440; resultado mensual−2.560 | No69.600/34,8M del PL histórico; los20 minutos no atribuidos y10 ociosos integran el puente de costo |
| FIN03/06 N/D | No reconocimiento contable; ingreso contractual30.000/fondeo esperado11.760 no rellenan devengo |

CAL08-UTC-001 concreta dos ventanas UTC de400 minutos/día y fechas explícitas de noviembre2026 con bordes. Es calendario sintético con offset+00:00, no horario ni feriados legales chilenos. El contrato ya incorpora SLA05-P60/Q05-400/RECON05-T1 candidatos y conserva límites as-known/restated. Se propone consumir esa especificación; PE02/03 deben ratificar coherencia/precisión y PE07 revisar sus expected. Materializar bytes y ejecutar controles corresponde después del permiso G52, no es trabajo pendiente autorizado en este T0. [DATA], [SLA]

Se requiere manifiesto que identifique versión/publicación, claves/puentes/granos, tenant/escenario, corte efectivo/conocimiento, moneda, políticas/calendario/fórmula, cobertura, D-clase, origen y hashes reales de artefactos cuando existan. No se inventan archivos/hash de fixtures todavía no materializados. PL/TDABC pueden relacionarse sólo mediante la correspondencia explícita de su contrato; A1/A2, R13 y laboratorios independientes no se unen por coincidencia de números. [DOM], [SCEN], [SA03]

Precondiciones lógicas de la demo, IDs heredados de SA03, no archivos creados: F-OPER para servicio/episodios/calendario/reapertura; F-ECON para modelos separados; F-RECON para movimientos/aplicaciones y comparaciones independientes; F-ACCESS para dos contextos y permisos ficticios; F-STATES para vacío/denominador0/cuarentena/error/obsolescencia. Cada esperado remite a su partición y versión, no a un dataset imaginado que reúna todos los oráculos.

Falta de vínculo o contrato bloquea sólo la conclusión dependiente: puede inspeccionarse un ejemplo independiente claramente rotulado, pero no afirmarse efecto causal de un caso sobre VAN. La dependencia de fixture coherente, políticas/versiones y revisión independiente mantiene el freeze bloqueado aunque la síntesis de producto esté disponible.

## 9. Demo y evidencia de aceptación futuras

Se conserva DEMO-00–09 y el paquete E03 de SA03; **no se ha ejecutado la demo**. DEMO-06 se precisa como preparar escenario efímero, sin crear registro persistente. DEMO-09 es batería independiente, no simulación verbal de seguridad.

| Paso original | Recorrido candidato | Evidencia/resultado que deberá observarse |
|---|---|---|
| DEMO-00 | Declarar M01 D6 y contexto | Manifiesto/versiones, límites, hipótesis de usuarios y beneficio |
| DEMO-01 | P01 revisa V1 y filtra cola/SLA | Llegadas/episodios/tasa/únicos/backlog diferenciados, cohorte y variante EMPTY/N/D |
| DEMO-02 | P02 inspecciona margen | Nominal/esperado/devengo/caja separados; FIN03/06 N/D cuando corresponda |
| DEMO-03 | P01 abre V2 y vuelve | Contexto/foco preservados; evento/caso/estado/control, rework y duplicado distintos |
| DEMO-04 | P03 revisa conciliación | Neto, bruto, partidas y exigibilidad; fixture independiente claramente identificado |
| DEMO-05 | P03 inspecciona evidencia/calidad | Fuente, política, versión, denominador, motivo N/D/cuarentena |
| DEMO-06 | P02 prepara supuestos efímeros V3 | Baseline inmutable, validación, obsolescencia y cálculo por contrato |
| DEMO-07 | P02 compara base/cero/adverso | Flujos/tasa/horizonte/VAN/ROI/PB y límites; alternativas no sumables |
| DEMO-08 | P03 descarga evidencia permitida | JSON/proyección y contexto coincidentes, control de permiso y error completo |
| DEMO-09 | QA ejecuta negativas separadas | Denegación/REV20/vía directa, ausencia de efectos, mezcla rechazada y defectos |

**E03 mínimo por criterio:** IDs de historia/AC/JTBD/paso; SHA del producto y contratos; fixture/hash real; principal/perfil ficticio y contexto; inputs/versiones; esperado independiente y escala/tolerancia; observado; PASS/FAIL/BLOCKED/NOT_RUN; captura/salida/log seguro; defecto, revisor y reservas. La captura de UI no demuestra por sí sola cálculo, servidor, autorización o RLS. El oráculo no puede invocar la función bajo prueba. Referencias históricas no son resultados observados de esta app. [SA03], [QA]

G51 evalúa coherencia del contrato documental y decisión del propietario, no tests runtime inexistentes. G52 necesita contratos técnicos y permiso separado de programación local. G53/G54 requieren producto y pruebas reales por versión cuando estén autorizados; G55 readiness no autoriza OLA6. Una entrega o PASS técnico futuro no equivale a aceptación.

## 10. Paquete concreto de decisiones para propietario vía PE-00

Son propuestas revisables, no preguntas que bloqueen este borrador. PE-00 reúne respuestas de dueños y dictamen PE-07 antes de elevar freeze. El propietario podrá aceptar, modificar o diferir cada decisión identificada; no se solicita aceptación general de trabajo incompleto ni de investigaciones previas.

| Decisión | Recomendación PE-01 | Motivo / alternativa y costo de cambio | Evidencia y revisión necesarias |
|---|---|---|---|
| PRD01-D01 Grano operacional | OPS03 “cierres de servicio por día”; solicitud única auxiliar; backlog por flujos §7.1 | Evita saldo falso con reapertura; alternativa por solicitud única requiere nueva definición/versión, no sustitución silenciosa | PE02/03 y PE07/SA21 ratifican SA02-R01/AC03-01 y oráculo E1/E2 |
| PRD01-D02 Políticas D6 | CAL05-400-v1, SLA05-P60-v1 y RECON05-T1-v1; Q05-400-v1 separada, con manifiesto explícito | Permite ejemplos testables; alternativas precisan versiones y expected nuevos. Ninguna política legal/empresarial inferida | PE02/SA05, PE03, SA19/21; coherencia cohortes/bordes |
| PRD01-D03 Reconocimiento | FIN03/06 N/D sin evidencia; esperado disponible en su contrato | No inventa devengo ni módulo contable; soportarlo después amplía datos/política por decisión | PE02/03 y QA-GAP-01 |
| PRD01-D04 Conciliación | TEC20 neto canónico más bruto/partidas/estado auxiliares; OPS33 exigible o N/D | Evita falso éxito neto0; sustituir fórmula exigiría versión/catálogo distinto | PE02/03, SA06/05 y QA-GAP-03 |
| PRD01-D05 Prioridad de entrega | 14 historias Must para M01 completo, conservando P0/P1 históricos y severidad independiente | Evita excluir P1 material por etiqueta; cualquier diferimiento exige traza/criterio/gate explícitos | PE01/PE04/PE06/PE07 revisan cobertura, no fechas de entrega inventadas |
| PRD01-D06 DRAFT | Efímero en sesión, sin guardar/importar/modificar baseline; recarga pierde borrador | Reduce alcance de almacenamiento/autoridad; persistencia futura necesita ADR/contrato nuevo | PE04/05/06 y SA20; mensaje de pérdida y reautenticación accesibles |
| PRD01-D07 Export | JSON tipado mínimo y acotado, manifest fijo y revalidación; CSV condicionado | Cumple evidencia sin dump/almacenamiento; formato adicional requiere contrato/pruebas | SA14/18/20/21 fijan campos/límites/casos de fallo antes de ejecutar |
| PRD01-D08 Accesibilidad | WCAG2.2AA como objetivo de diseño/evaluación posterior | Matriz A12 inicial; no afirmación de conformidad ni exclusión tácita de criterio aplicable | PE04/07 consolidan proceso completo, instrumentos y evidencia futura |
| PRD01-D09 Autoridad/revocación | AUTH20 y límite REV20, sesión en memoria/recarga con autenticación nueva como candidato | No promete revocación instantánea/recuperación de archivos; ADR directo condicionada a equivalencia | PE05/SA09/14/20 y PE07 resuelven SEC20-B01/B02/B04; detalles G52 |
| PRD01-D10 Fixture, versiones y límites de evidencia | P08-CORE/SA08 como cohorte mínima candidata y referencias H08 separadas; SC06-R13-v1 con costo mensual combinado; no causalidad/D7 resuelta | Conserva históricos y evita doble conteo; regla universal o integración sin puente no aceptable | PE02/03/SA19/21, fixture/linaje y revisión de redondeo por contrato |

**Recomendación al corte:** usar este PRD como propuesta para completar reconciliación de G51; no declarar G51 PASS ni pedir freeze hasta resolver los bloqueos materiales siguientes. M01/D6 y reservas ya aceptados en G50 no necesitan una nueva aprobación de arranque documental.

## 11. Riesgos, bloqueos y siguiente paso

| ID de esta síntesis / vínculo heredado | Severidad potencial | Pendiente concreto / dueño | Cierre verificable |
|---|---|---|---|
| PRD01-B01 / GAP05-09, QA-GAP-02 | P1 semántica; P0 si produce saldo/cifra engañosa | PE02/PE01/PE03: normalización episodio/solicitud y balance | Respuesta por SHA, fixture E1/E2, criterios R01/AC03-01 revisados por QA |
| PRD01-B02 / QA-GAP-01/04, GAP06-01/02 | P0 integridad | PE02/SA04/05/06: reconocimiento=N/D, fronteras de redondeo y políticas de calendario/cohorte | Contrato reconciliado y oráculo independiente; no editar históricos |
| PRD01-B03 / QA-GAP-03, GAP06-03/04 | P0 falso cierre | PE02/03: neto/bruto/partidas, exigibilidad y fuentes | Expected de cada partición, N/D por faltante, revisión SA19/21 |
| PRD01-B04 / QA-GAP-06 | P0 si mezcla contexto/linaje | PE03: consolidar SA08 #27 disponible, fixture/manifiesto/puentes y publicación coherentes | Cada cifra con grano/fuente/versión y población; ningún join implícito |
| PRD01-B05 / QA-GAP-05, SEC20-B01/B02/B04 | P0 autoridad/privacidad | PE05/SA09/14/20: autoridad viva y vía directa, sesión/export/límites | Contrato técnico verificable, decisión ADR y plan negativo; runtime sigue NOT_RUN |
| PRD01-B06 / ACC-G06 | P1; P0 si interpretación/fuga crítica | PE04/06: estados, accesibilidad, efímero y export; síntesis pendientes de integración | Flujos/contratos por SHA y cobertura SA21; no Figma/app inferida |
| PRD01-B07 / QA-GAP-07, ACC-G08 | P0 gobierno | PE07/SA19/20/21: revisión independiente de versiones finales; PE00 paquete | Dictamen nuevo enlazado a SHA, decisiones explícitas del propietario |
| PRD01-B08 / ACC-G07 | P1 para validación externa; no impide borrador D6 | Propietario/PE01: demanda/adopción/beneficio y protocolo futuro | Evidencia autorizada futura; hoy D7, sin contactos ni afirmaciones reales |

Conservar reservas OLA1 originales/DATA001–049; R07-C original/hash y12 de13 reportado; R11 práctica privada; R12 adquisición/licencias/BPI/ChileCompra; PostgreSQL/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py formal; seguridad/restore/proveedores; revisión jurídica; demanda/causalidad/beneficio D7. G50 reconoce restricciones, no las resuelve. No se certifica afiliación, cumplimiento, seguridad ni producción.

Siguiente paso de PE-01: devolver PR/SHA/readback/diff a #2 y PE-00, sin editar SA. PE02/03/04/05/06 consumen esta versión para reconciliar sus propias síntesis; PE07/SA21 revisan independientemente. Si cambia un insumo, comparar delta por SHA y registrar qué conclusión cambia, sin presumir aceptación o compatibilidad. Sólo el propietario acepta entregables/gates; sólo después se plantea integración autorizada. No merge ni main en esta unidad.

## 12. QA documental y límite del resultado

Verificación documental de composición: tres perfiles+ sponsor, ocho JTBD y nueve AC-J; catorce SA02-R y catorce AC03 conservados uno a uno; diez pasos DEMO; tres vistas y panel interno; doce FIN/catorce OPS/seis TEC y once familias referenciados; conflicto de grano conservado con propuesta explícita; FIN03/06 N/D, TEC20 neto+bruto, DRAFT efímero, export acotada y objetivo accesible descritos; diez decisiones y ocho bloqueos con dueño.

La publicación exige readback íntegro y diff exclusivo de este Markdown desde BASE_SHA; SHA de salida y evidencia real se registran en comentario de retorno y PR para evitar referencia autorrecursiva. Estas comprobaciones de documento no son pruebas de app. **Runtime, cálculo del motor, PostgreSQL/RLS, seguridad, accesibilidad, demo y validación con usuarios: NOT_RUN.** No investigación reejecutada, código/SQL/CI/Figma/infraestructura, operación financiera, datos privados, contacto o aceptación automática.

[claim]: https://github.com/dante59/Financial/issues/2#issuecomment-7418277377
[handoff]: https://github.com/dante59/Financial/issues/1#issuecomment-7417954850
[g50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[dispatch]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[pr11]: https://github.com/dante59/Financial/pull/11
[pr12]: https://github.com/dante59/Financial/pull/12
[pr19]: https://github.com/dante59/Financial/pull/19
[SA01]: https://github.com/dante59/Financial/blob/ba27110735766f10b4275a851494bde2893200db/docs/05-engineering/workstreams/PE-01/SA-PE-01/T0.md
[SA02]: https://github.com/dante59/Financial/blob/c65250899df66831dae6681ac21f55c28141df0d/docs/05-engineering/workstreams/PE-01/SA-PE-02/T0.md
[SA03]: https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md
[DOM]: https://github.com/dante59/Financial/blob/be30fdaf027044c95d262f1f44c655d7c597d5c1/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[SLA]: https://github.com/dante59/Financial/blob/0c6e84350e9eadb0a86b7898de95fc441e8d9727/docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md
[SCEN]: https://github.com/dante59/Financial/blob/38d897bf6080a0b34659697c6f49373ffa114040/docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md
[UX]: https://github.com/dante59/Financial/blob/9ede3f5c4dffb4664430015805dfcd050c30b64d/docs/05-engineering/workstreams/PE-04/SA-PE-10/T0.md
[A11Y]: https://github.com/dante59/Financial/blob/1995c205155420a1b1faede323c1f89b09288d53/docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md
[ADR]: https://github.com/dante59/Financial/blob/c6ecc9b7228673d36d306c4b4104eaad1c21fad5/docs/05-engineering/workstreams/PE-05/SA-PE-13/T0.md
[SEC]: https://github.com/dante59/Financial/blob/ecfdbb88f29b381d01e27c0713517ca5be5cacd6/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[QA]: https://github.com/dante59/Financial/blob/236a27d7126f8169fd86ae9d1ebf14af8a51a9d2/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md
[foi]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/00-governance/FOI-RESEARCH-MASTER-002.md
[r13]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/XEP-RESEARCH-028.md
[baseline]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/02-financial-models/BASELINE.md
[DATA]: https://github.com/dante59/Financial/blob/fb417b48c9ebf3fb5231145c419905af300ee512/docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md
