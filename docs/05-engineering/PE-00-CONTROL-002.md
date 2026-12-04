# FOI-OLA05-CONTROL-002 — ejecución documental de la segunda tanda

2026-12-04 · PE-00 · BASE_SHA `187fcc4ea6dc274d2a9870cc0c02aff51816befd` · G51 IN_PREPARATION.

## Mandato vigente

[Instrucción del propietario registrada](https://github.com/dante59/Financial/issues/1#issuecomment-7417696416) y [decisión G50](https://github.com/dante59/Financial/issues/1#issuecomment-7415938881). PE-00 activa subagentes de la sesión, administra dependencias, revisa retornos, registra evidencia en GitHub y prepara una recomendación concreta antes de la decisión del propietario. Se conservan los 33 contratos permanentes; no se crean otros MVP ni facultades de aceptación.

La segunda tanda cubre 20 roles pendientes: SA-PE-03/06/09/21; PE-04/05/06/08 y sus 12 especialistas. Al corte de apertura hay ocho borradores previos verificables (#11–18), cuatro CLAIM externos pendientes (PE-01, SA-PE-05/08/20), tres especialistas de esta sesión lanzados (03/06/09) y 17 tareas en cola. El registro JSON adjunto es un snapshot y debe confrontarse con comentarios posteriores.

## Control operativo

- Concurrencia real de esta sesión: PE-00 y hasta tres ejecutores especializados. La cola autoriza documentación; sólo un inicio efectivo permite marcar RUNNING. Sólo archivo/PR/SHA/readback permite DRAFT_READY.
- Respetar CLAIM externos. Releer issue y branch antes de escribir, y detener colisión de propiedad. No recrear ramas/PR existentes ni editar rutas de otros roles.
- Dependencias tienen dos estados: insumo candidato disponible por SHA, y contrato revisado/aceptado. Un candidato permite análisis condicionado; no levanta la congelación bloqueada.
- GitHub conserva prompts, asignaciones, retornos y revisión. Un comentario no despierta por sí mismo un chat externo. Esta sesión sí puede crear/seguir sus subagentes; no se afirma un ejecutor permanente en segundo plano.
- Cada PE sintetiza a sus tres SA con referencias exactas y registro de faltantes. QA emite revisión independiente y no aprueba su propio trabajo.
- Si un insumo cambia, el consumidor compara el delta y registra la nueva revisión; no supone compatibilidad por título ni por número de PR.
- Estados: QUEUED_NOT_STARTED; SESSION_AGENT_STARTED/CLAIMED; DRAFT_READY_VERIFIED; REVIEW_REQUESTED; BLOCKED para conclusión específica; CONFLICT si propiedad/baseline incompatible. ACCEPTED pertenece al propietario.

## Prompt común obligatorio

Aplicar este bloque junto con el encargo individual siguiente, rellenando únicamente ID, issue, rama y ruta del registro.

> FOI PRODUCT ENGINEERING — FOI-OLA05-DISPATCH-002. Actúa en el contrato permanente de AGENT_ID indicado. Repositorio canónico: https://github.com/dante59/Financial. Ejecuta ahora la unidad documental autorizada. Lee HEAD real, AGENTS.md, STATE última sección, FOI V2.1, AGENT-REGISTER.json, FOI-OLA05-PLAN.md, LAUNCH.md, issue maestro #1 y issue de área. La decisión 7417696416 habilita los subagentes y la segunda tanda; la decisión 7415938881 limita el trabajo a ingeniería documental M01/D6. Reutiliza investigación pertinente OLA1–4 y lee los insumos desde SHA exacto de sus PR; no repitas investigaciones ni conviertas entrega en aceptación. Comprueba CLAIM, rama y PR existentes antes de escribir. Publica CLAIM y el documento íntegro exclusivamente en tu rama/ruta, abre PR DRAFT hacia main y verifica readback y diff. Entrega contrato candidato, fuentes, alcance in/out, dependencias, matriz de criterios, QA documental/futuro, riesgos y próximo gate. Marca los tests futuros NOT_RUN. Si falta insumo, desarrolla lo independiente y bloquea sólo la conclusión dependiente/freeze; no inventes. No tocar main/otras rutas, merge, código/SQL/workflows ejecutables, Figma escritura, Codex, infraestructura, servicios, contactos, datos privados ni operaciones financieras. No autoaceptar R13 ni gates. G51 IN_PREPARATION; G52–G55/OLA6 bloqueados. Retorna en issue y a PE-00: AGENT_ID | STATUS | BASE_SHA | HEAD_SHA | PR | PATH | INPUT_PR_SHA | QA | BLOCKERS | NEXT. Propón soluciones concretas y conserva reservas. No pedir al propietario transportar resultados. No lanzar procesos adicionales sin coordinación de PE-00.

## Encargos individuales y prompts específicos

Los insumos numerados de la primera tanda se fijan en el ledger al final; los nuevos se recuperan por issue/rama y SHA real. “Cuando publique” es faltante explícito, no evidencia disponible.

### SA-PE-03 — Matriz de aceptación y demo

- Superior: PE-01; issue [#2](https://github.com/dante59/Financial/issues/2).
- Rama exclusiva: `draft/ola5-sa-pe-03-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md`.
- Insumos a verificar: SA01 #11; SA02 #12; PE01 cuando publique; PE02 #14; PE07 #15.
- Prompt específico: Construye una matriz J01–08/AC-J01–09 y SA02-R01–14 → prioridad → paso de demo en V1/V2/V3 → evidencia → resultado esperado/criterio de veto. Diferencia aceptación documental G51 de pruebas futuras y aceptación de producto. Propón recorrido positivo y negativo; identifica cualquier requisito sin observable verificable.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-06 — Escenarios, conciliación y exposición

- Superior: PE-02; issue [#3](https://github.com/dante59/Financial/issues/3).
- Rama exclusiva: `draft/ola5-sa-pe-06-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md`.
- Insumos a verificar: SA04 #13; PE02 #14; PE07 #15; SA19 #16; SA05 cuando publique.
- Prompt específico: Especifica VAN/ROI/payback y flujos por período, escenarios D6 separados, supuestos de costo/beneficio y exposición sin pagos. Contrasta fronteras de redondeo por versión contra baseline y R13. Mantén TEC20 canónico y diagnóstico bruto/partidas separados, y devengo sin política como N/D. Ofrece alternativas precisas para discrepancias.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-09 — PostgreSQL y RLS documental

- Superior: PE-03; issue [#4](https://github.com/dante59/Financial/issues/4).
- Rama exclusiva: `draft/ola5-sa-pe-09-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-03/SA-PE-09/T0.md`.
- Insumos a verificar: SA07 #17; PE03 #18; PE02 #14; PE07 #15; SA08/SA20 cuando publiquen.
- Prompt específico: Diseña claves/granos/restricciones, publicación versionada, migraciones conceptuales, permisos y políticas RLS; traza tenant/escenario, acceso directo, vistas, cachés y exportación. Diseña pruebas dos contextos, dos sesiones y concurrencia/idempotencia con resultados esperados; todas NOT_RUN. No SQL ejecutable, DB ni sustitución de PG por SQLite.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-10 — Arquitectura de información y navegación

- Superior: PE-04; issue [#5](https://github.com/dante59/Financial/issues/5).
- Rama exclusiva: `draft/ola5-sa-pe-10-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-04/SA-PE-10/T0.md`.
- Insumos a verificar: SA01 #11; SA02 #12; PE02 #14; SA03/SA06 y PE01 cuando disponibles.
- Prompt específico: Define tres vistas M01 y recorridos por arquetipo, jerarquía de información, filtros y contexto conservado, entrada/salida/volver, lectura de evidencia y estados loading/vacío/N-D/error/obsoleto/acceso denegado. Wireframes descriptivos en Markdown, sin Figma. Distingue backlog/cierres/tasa, esperado/devengo/caja y conciliación neta/bruta.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-11 — Componentes y lenguaje visual

- Superior: PE-04; issue [#5](https://github.com/dante59/Financial/issues/5).
- Rama exclusiva: `draft/ola5-sa-pe-11-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-04/SA-PE-11/T0.md`.
- Insumos a verificar: SA10; SA03; SA01 #11; SA02 #12; PE02 #14.
- Prompt específico: Propón tokens semánticos candidatos y catálogo de componentes para tres vistas: tablas financieras, filtros, KPIs con unidad/contexto, series/escenarios, evidencia, N/D y error. Define estados y responsabilidades por componente, comportamiento responsive y principios de legibilidad. No copiar marcas ni generar Figma/código; no dar contraste por probado sin medición.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-12 — Accesibilidad y pruebas de tareas

- Superior: PE-04; issue [#5](https://github.com/dante59/Financial/issues/5).
- Rama exclusiva: `draft/ola5-sa-pe-12-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md`.
- Insumos a verificar: SA10/SA11; SA03; SA02 #12; PE07 #15.
- Prompt específico: Especifica criterios de teclado/foco/etiquetas/errores/lectura de tablas y gráficos, movimiento y estados para tres vistas; mapea a WCAG vigente consultando sólo fuente primaria necesaria. Diseña tareas, precondiciones, observable, evidencia y criterio de cierre. No afirmar conformidad ni prueba ejecutada, no abrir prototipo Figma.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### PE-04 — Síntesis UX/UI

- Superior: PE-00; issue [#5](https://github.com/dante59/Financial/issues/5).
- Rama exclusiva: `draft/ola5-pe-04-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md`.
- Insumos a verificar: SA10/11/12; PE01 pendiente o publicado; PE02 #14; SA03/SA06.
- Prompt específico: Consume SA10/11/12 por SHA exacto; sintetiza IA, flujos/wireframes documentales, componentes/estados y criterios accesibles. Resuelve contradicciones con producto/dominio, registra faltantes. Propón un contrato UX de tres vistas y decisión Figma futura separada; no aceptar ni implementar.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-13 — Arquitectura y ADR candidatas

- Superior: PE-05; issue [#6](https://github.com/dante59/Financial/issues/6).
- Rama exclusiva: `draft/ola5-sa-pe-13-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-05/SA-PE-13/T0.md`.
- Insumos a verificar: PE02 #14; PE03 #18; SA09; PE07 #15; PE01 cuando publique.
- Prompt específico: Define límites de frontend, API, motor determinístico y PostgreSQL preservando GitHub+Cloudflare+Supabase. Compara alternativas y escribe ADR candidatas con decisión recomendada, tradeoffs, riesgos, dependencias/versiones y condición de aprobación. Verifica documentación primaria sólo para características/límites/precios actuales que realmente cites; costos no medidos quedan D7. No contratar/provisionar/implementar.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-14 — API y autorización

- Superior: PE-05; issue [#6](https://github.com/dante59/Financial/issues/6).
- Rama exclusiva: `draft/ola5-sa-pe-14-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md`.
- Insumos a verificar: PE02 #14; PE03 #18; SA09; SA13; PE07 #15; SA20 cuando publique.
- Prompt específico: Define superficie READ/CALC/DRAFT D6, objetos/campos conceptuales, contexto/versiones, autorización previa a recuperación, errores no reveladores, idempotencia y concurrencia, caché/export y validez de resultados. Ninguna ruta de efecto financiero. Tablas de contrato en Markdown; no endpoint ni OpenAPI ejecutable. Señala decisiones de identidad pendientes.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-15 — Motor determinístico

- Superior: PE-05; issue [#6](https://github.com/dante59/Financial/issues/6).
- Rama exclusiva: `draft/ola5-sa-pe-15-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md`.
- Insumos a verificar: SA04 #13; PE02 #14; SA06; SA19 #16; SA14; SA05 cuando publique.
- Prompt específico: Diseña interfaces/políticas de cálculo monetario y operacional, límites y versiones, dependencia de oráculos y contratos de errores/N-D. Conserva PL/TDABC/A1/A2/R13 como particiones separadas; documenta redondeo y residuo por fórmula, inmutabilidad y desacople de UI. Ninguna implementación; no copiar el futuro motor como oráculo QA.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### PE-05 — Síntesis de arquitectura/backend

- Superior: PE-00; issue [#6](https://github.com/dante59/Financial/issues/6).
- Rama exclusiva: `draft/ola5-pe-05-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md`.
- Insumos a verificar: SA13/14/15; PE03 #18; SA09; PE04; PE01; PE02 #14.
- Prompt específico: Consume SA13/14/15 y PE03/SA09 por SHA. Consolida ADRs candidatas, interfaces READ/CALC/DRAFT, autorización y motor sin elegir por cuenta propia políticas de dominio; reconcilia con UX/producto. Expone qué se propone en G51 y qué pertenece a G52. Sin contratos congelados/código ni infraestructura.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-16 — Fundación frontend documental

- Superior: PE-06; issue [#7](https://github.com/dante59/Financial/issues/7).
- Rama exclusiva: `draft/ola5-sa-pe-16-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-06/SA-PE-16/T0.md`.
- Insumos a verificar: PE04; PE05; SA14/SA15; SA03; PE01 cuando publique.
- Prompt específico: Especifica organización de vistas/navegación/estado y límites de componentes, manejo de contexto/versiones/cancelación y accesibilidad. Evalúa stack candidato sólo al nivel necesario para el ADR; no instalar bibliotecas ni crear código. Mantén dinero como contrato de dominio, sin recalcularlo de manera divergente en UI.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-17 — Control tower y detalle

- Superior: PE-06; issue [#7](https://github.com/dante59/Financial/issues/7).
- Rama exclusiva: `draft/ola5-sa-pe-17-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-06/SA-PE-17/T0.md`.
- Insumos a verificar: PE04; PE05; SA10/11; SA14; PE03 #18; PE02 #14.
- Prompt específico: Mapea V1/V2 a datos/contratos/evidencia y componentes, estados de filtros/paginación/as-of, eventos/excepciones y conciliación por partida. Evita suma de snapshots/monedas y resultados antiguos. Establece pruebas de UI futuras y criterios por requisito; sin construir pantallas.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-18 — Simulador y exportación

- Superior: PE-06; issue [#7](https://github.com/dante59/Financial/issues/7).
- Rama exclusiva: `draft/ola5-sa-pe-18-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-06/SA-PE-18/T0.md`.
- Insumos a verificar: SA06; SA14/15; PE04/05; SA19 #16; SA20 cuando publique.
- Prompt específico: Define V3: edición de supuestos autorizados, inmutabilidad del baseline, validación, cálculo por versión y rechazo de resultados obsoletos; compara escenarios sin sumarlos. Especifica exportación sintética mínima con autorización y contexto, inyección de fórmulas y campos faltantes, errores y pruebas futuras. No ejecutar export ni escribir código.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### PE-06 — Síntesis frontend

- Superior: PE-00; issue [#7](https://github.com/dante59/Financial/issues/7).
- Rama exclusiva: `draft/ola5-pe-06-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md`.
- Insumos a verificar: SA16/17/18; PE04; PE05; SA03; PE01.
- Prompt específico: Consume SA16/17/18, UX y API por SHA. Consolida plan de componentes/integración V1/V2/V3, contratos de estados/contexto/export, dependencias y criterios testables. Mantén decisiones de stack sujetas ADR y diseño sin ejecución. No simular que existen app ni tests.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-21 — Cobertura y QA de integración independiente

- Superior: PE-07; issue [#8](https://github.com/dante59/Financial/issues/8).
- Rama exclusiva: `draft/ola5-sa-pe-21-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-07/SA-PE-21/T0.md`.
- Insumos a verificar: SA03; SA19 #16; PE07 #15; PE01..06; SA20 cuando publique.
- Prompt específico: Construye matriz requisitos→KPI/grano→fuente D6→contrato API→vista→test futuro, con esperado independiente y evidencia exigida. Revisa gaps PE07, ausencia vs N/D y cobertura semántica, no sólo cantidades. Distingue NOT_RUN/BLOCKED de PASS; registra hallazgos por exact SHA y condición de cierre, sin corregir documentos ajenos.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-22 — DevEx y CI documental

- Superior: PE-08; issue [#9](https://github.com/dante59/Financial/issues/9).
- Rama exclusiva: `draft/ola5-sa-pe-22-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md`.
- Insumos a verificar: PE03 #18; PE05; PE06; PE07 #15; registro de PE00.
- Prompt específico: Propón convención de branches/worktrees/ownership, manifiesto reproducible/versiones, plan de CI y protección de secretos, sin archivos de workflow ejecutables ni activar jobs. Define matriz de verificaciones por gate, artefacto requerido y resultado NOT_RUN, y política para commits concurrentes.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-23 — Integración y release documental

- Superior: PE-08; issue [#9](https://github.com/dante59/Financial/issues/9).
- Rama exclusiva: `draft/ola5-sa-pe-23-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-08/SA-PE-23/T0.md`.
- Insumos a verificar: PE03 #18; PE05/PE06; PE07 #15; SA21/22; PRs de especialistas.
- Prompt específico: Construye inventario real PR/SHA/ruta, compatibilidad de contratos y orden propuesto de integración de entregas que el propietario acepte; cada hueco tiene dueño/evidencia de cierre. Define futuro RC local y checklist; no merge, cherry-pick ni afirmar build/QA ejecutado. No incorporar PR no aceptados a main.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### SA-PE-24 — Operación futura, sólo plan

- Superior: PE-08; issue [#9](https://github.com/dante59/Financial/issues/9).
- Rama exclusiva: `draft/ola5-sa-pe-24-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md`.
- Insumos a verificar: SA13; PE05; SA22; PE07 #15; plan G55/OLA6.
- Prompt específico: Documenta requisitos posteriores de observabilidad, presupuesto/límites, backups/restore/rollback y respuesta a incidentes, indicando para cada uno fase, responsable, evidencia real necesaria y permiso. Verifica fuentes primarias sólo cuando cites producto/precio actual. Ninguna cuenta/infra/configuración/deploy; OLA6 sigue bloqueada.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

### PE-08 — Síntesis DevEx/integración

- Superior: PE-00; issue [#9](https://github.com/dante59/Financial/issues/9).
- Rama exclusiva: `draft/ola5-pe-08-t0`.
- Ruta exclusiva: `docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md`.
- Insumos a verificar: SA22/23/24; PE03 #18; PE05/PE06; PE07 #15; SA21.
- Prompt específico: Consume SA22/23/24 por SHA y contratos PE03/05/06/07. Presenta plan Git/CI, compatibilidad, readiness y lista de bloqueos/decisiones, sin integración efectiva ni publicación. Diferencia aceptación documental, G52 local, G55 readiness y permiso OLA6 separado.
- Cierre de unidad: PR DRAFT de esa única ruta, fuentes y dependencias por SHA, criterios observables, riesgos/decisiones y readback; no aceptación de gate.

## Relevo controlado de dependencias sin retorno

Después del corte inicial se comprobó de nuevo la ausencia de ramas/PR de PE-01 y SA-PE-05/08/20. Bajo el mandato de coordinación, PE-00 registró [CTRL-HANDOFF-001](https://github.com/dante59/Financial/issues/1#issuecomment-7417954850) y lo notificó en #2/#3/#4/#8. Se preservan los CLAIM iniciales como historia y se asigna la siguiente escritura a un ejecutor de esta sesión con CLAIM CONTINUATION. La ausencia de PR no prueba inactividad del chat externo; el relevo exige releer antes de crear, consumir cualquier retorno sobrevenido y detener una colisión. No sobrescribir ni eliminar trabajo. El permiso sigue siendo únicamente documental.

Los cuatro encargos siguientes completan dependencias del primer grupo; no son roles nuevos ni repetición de investigaciones.

### PE-01 — Síntesis de producto y propuesta G51

- Superior: PE-00; issue [#2](https://github.com/dante59/Financial/issues/2).
- Rama: `draft/ola5-pe-01-t0`; ruta: `docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md`.
- Insumos: SA01 #11; SA02 #12; SA03 #19; PE02 #14; SA06 #20; UX #22/#24; ADR #23; SA05/08/20 cuando retornen.
- Prompt específico, junto al común: Continúa el contrato del superior de Producto con los tres retornos SA01/02/03, sin editar sus archivos. Define PRD candidato de M01, alcance in/out, arquetipos/JTBD, 14 requisitos y aceptación trazable, estados N/D, demo y decisiones concretas. Separa severidad de riesgo de prioridad de entrega; conserva IDs históricos. Revisa DRAFT efímero, tres vistas, export acotada y objetivo de accesibilidad con UX/arquitectura; no aceptar por cuenta propia ni asumir validación externa.
- Condición de relevo: CLAIM CONTINUATION con enlace a CTRL-HANDOFF-001; comprobar ausencia de entrega antes de crear y respetar SHA/lease si hay cambios. PR DRAFT y readback; nunca ACCEPTED por el ejecutor.

### SA-PE-05 — SLA, estados y excepciones — continuación

- Superior: PE-02; issue [#3](https://github.com/dante59/Financial/issues/3).
- Rama: `draft/ola5-sa-pe-05-t0`; ruta: `docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md`.
- Insumos: PE02 #14; SA06 #20; PE07 #15; SA19 #16; SA03 #19.
- Prompt específico, junto al común: Recupera R04–R06 y especifica grano caso/evento, estados concurrentes y proyecciones, precedencias, reapertura vs llegada nueva, deduplicación, minutos activos/espera, reloj/calendario y cohortes maduras. Separa conteo de cierres y OPS03 casos/día. Define política D6 de exigibilidad OPS33 y cuándo N/D; ningún 5/9 inferido de un join ni 100% por neto cero. Propón ejemplos y tests futuros, sin ejecutar código ni BPMN.
- Condición de relevo: CLAIM CONTINUATION con enlace a CTRL-HANDOFF-001; comprobar ausencia de entrega antes de crear y respetar SHA/lease si hay cambios. PR DRAFT y readback; nunca ACCEPTED por el ejecutor.

### SA-PE-08 — Contrato D6, lineage y calidad — continuación

- Superior: PE-03; issue [#4](https://github.com/dante59/Financial/issues/4).
- Rama: `draft/ola5-sa-pe-08-t0`; ruta: `docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md`.
- Insumos: SA07 #17; PE03 #18; SA09 #21; SA06 #20; PE02 #14; SA05 al retornar.
- Prompt específico, junto al común: Especifica manifiesto y fixture integrado mínimo como propuesta D6 con identidades/puentes/contextos, controles y particiones. Mantén PL/TDABC, R13/A1/A2 y laboratorios de conciliación independientes. Documenta registros candidatos, reglas de publicación/cuarentena y casos negativos; no inventes hashes ni archivos existentes. Sólo Markdown, sin seed, CSV, generador ni SQL ejecutable.
- Condición de relevo: CLAIM CONTINUATION con enlace a CTRL-HANDOFF-001; comprobar ausencia de entrega antes de crear y respetar SHA/lease si hay cambios. PR DRAFT y readback; nunca ACCEPTED por el ejecutor.

### SA-PE-20 — Amenazas y autoridad — continuación independiente

- Superior: PE-07; issue [#8](https://github.com/dante59/Financial/issues/8).
- Rama: `draft/ola5-sa-pe-20-t0`; ruta: `docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md`.
- Insumos: PE07 #15; SA09 #21; ADR13 #23; SA03 #19; UX #22; A11y #24; SA14 cuando retorne.
- Prompt específico, junto al común: Entrega matriz amenaza→control→límite de confianza→prueba negativa→evidencia; principal vigente, tenant/escenario/objeto, revocación, acceso directo Data API, caché/export/log/errores y ausencia de efectos. Revisa críticamente ADR13 y propone reglas concretas de sesión/autoridad; no aceptar arquitectura ni certificar seguridad. Mantén veto P0 y controles/test NOT_RUN.
- Condición de relevo: CLAIM CONTINUATION con enlace a CTRL-HANDOFF-001; comprobar ausencia de entrega antes de crear y respetar SHA/lease si hay cambios. PR DRAFT y readback; nunca ACCEPTED por el ejecutor.

## Handoffs al corte de apertura

| Responsable | Evidencia al corte | Encargo de coordinación |
|---|---|---|
| PE-01 | CLAIM #2/7416170129 | Completar síntesis PRD consumiendo SA01/02 y nueva SA03; reconciliar J/AC/R; publicar retorno o bloqueo concreto. |
| SA-PE-05 | CLAIM #3/7416226776 | Publicar contrato SLA/estados/calendario/reapertura y contadores/tasas; PE02 y SA06 lo requieren. |
| SA-PE-08 | CLAIM #4/7416320167 | Publicar contrato fixture D6 con identidades, particiones y controles; consumir SA07 #17 y SA09 al retornar. |
| SA-PE-20 | CLAIM #8/7416341304 | Publicar amenaza/control/autoridad pre-retrieval y export; consumir candidatos PG/API cuando existan. |
| PE-02 | PR #14 | Reconciliar SA04/05/06 y QA: devengo, redondeo/residuales, throughput y neto/bruto. |
| PE-03 | PR #18 | Reconciliar SA07 #17 y SA08/09 por SHA; no dejar “pendiente” un retorno ya leído sin actualizar explicación. |
| PE-07 | PR #15 | Releer SA19 #16, SA20/21 y síntesis PE01–06; emitir dictamen nuevo por SHA sin autoaceptación. |

## Riesgos de integración y criterio para recomendar G51

| ID | Hallazgo documental | Responsable | Recomendación PE-00 y evidencia para cierre |
|---|---|---|---|
| CTRL-01 | FIN03/06 devengados sin política/fixture; F03 no seleccionada | PE01/02/03, QA07 | Conservar KPI canónico y N/D explicable hasta evidencia de reconocimiento; no equiparar ingreso contractual a devengado. Determinar soporte mínimo sin crear módulo contable. |
| CTRL-02 | Redondeo por componente vs posting/display y versiones R13 | PE02/SA04/SA06/SA15; SA19 | Especificar fronteras, signo/empates/residuo por formula_version y ejemplos; preservar históricos. No elegir regla global por inferencia. |
| CTRL-03 | Neto cero puede ocultar diferencias por partida | PE02/03/04/05/06; QA07 | Mantener TEC20 canónico y detalle bruto/partidas como evidencia separada. No declarar conciliado por neto solo. |
| CTRL-04 | Conteo de cierres vs OPS03 casos/día, reaperturas/SLA | PE01/02/SA05 | Contrato de grano, cohorte, calendario y denominador; mostrar conteo y tasa por separado. |
| CTRL-05 | 32/11/30 es traza conceptual | Todos; SA21 | Revisar cada requisito y hueco semántico, no inferir implementación/cálculo por cantidad de IDs. |
| CTRL-06 | Identidad, RLS, caché y export no probados | PE03/05/06; SA20/21 | Contratos fail-closed y pruebas negativas diseñadas; ejecución real después de permiso G52. Veto de producción permanece. |
| CTRL-07 | Retornos/síntesis pendientes y documentos con snapshots distintos | PE00 y superiores | Ledger exacto PR/SHA; reconciliar deltas y dictamen independiente. No pedir freeze con faltantes materiales. |

G51 requiere PRD/JTBD/historias/AC, fórmulas/granos, flujos UX, contrato D6/traza y amenazas P0 coherentes, revisión independiente y decisión explícita del propietario. Esta unidad prepara evidencia; no autoriza programación ni integración a main. Recomendación al corte: continuar y resolver discrepancias documentales; no solicitar aceptación prematura. G52 requiere sus contratos técnicos y autorización separada de programación local. G55 no equivale a autorización de OLA6.

Reservas vigentes: OLA1 originales/DATA001–049; R07-C original/12 de 13; R11 práctica privada; R12 adquisición/licencias/BPI/ChileCompra; PostgreSQL/RLS/CDC/concurrencia y BPMN/OCEL/PM4Py formal; seguridad/restore/proveedores; revisión jurídica; demanda/causalidad/beneficio D7. Reconocidas, no resueltas. No se ejecutan investigaciones ni laboratorios de nuevo.

## Ledger inicial de borradores leídos

| Rol | PR | SHA |
|---|---|---|
| SA-PE-01 | [#11](https://github.com/dante59/Financial/pull/11) | `ba27110735766f10b4275a851494bde2893200db` |
| SA-PE-02 | [#12](https://github.com/dante59/Financial/pull/12) | `c65250899df66831dae6681ac21f55c28141df0d` |
| PE-02 | [#14](https://github.com/dante59/Financial/pull/14) | `be30fdaf027044c95d262f1f44c655d7c597d5c1` |
| SA-PE-04 | [#13](https://github.com/dante59/Financial/pull/13) | `75110404fa2418f134d0a1042132b81e9f52c6eb` |
| PE-03 | [#18](https://github.com/dante59/Financial/pull/18) | `a61c51ba77eb9b237eb1f3a7de1ac885851253af` |
| SA-PE-07 | [#17](https://github.com/dante59/Financial/pull/17) | `dd2d6efc40bf20dd22d2b6786afdd4c8523f932f` |
| PE-07 | [#15](https://github.com/dante59/Financial/pull/15) | `236a27d7126f8169fd86ae9d1ebf14af8a51a9d2` |
| SA-PE-19 | [#16](https://github.com/dante59/Financial/pull/16) | `efe09dd6c4f6ad296bf9148ad3ea41e0e50d2618` |

El estado final de ejecución se registrará en este mismo PR y en el issue maestro tras comprobar los retornos; esta apertura no afirma que la cola completa haya trabajado.

## Corte de ejecución intermedio — 2026-12-04 16:56:23 UTC

14 roles subordinados tienen documento DRAFT verificado (ocho previos y seis de esta sesión); SA-PE-05/08/20 ejecutan continuación controlada; PE-01 queda en cola de continuación; otros 14 contratos están en cola documental. Estas cantidades describen este corte, no la aceptación de entregas. PE-00 es el rol 33 de coordinación. Ver DISPATCH-REGISTER.json y comentarios posteriores para cambios.

| Retorno de esta sesión | PR | HEAD_SHA |
|---|---|---|
| SA-PE-03 | [#19](https://github.com/dante59/Financial/pull/19) | `8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd` |
| SA-PE-06 | [#20](https://github.com/dante59/Financial/pull/20) | `38d897bf6080a0b34659697c6f49373ffa114040` |
| SA-PE-09 | [#21](https://github.com/dante59/Financial/pull/21) | `4b57cf24e9d6701b44b812a624340ec7fd505853` |
| SA-PE-10 | [#22](https://github.com/dante59/Financial/pull/22) | `9ede3f5c4dffb4664430015805dfcd050c30b64d` |
| SA-PE-12 | [#24](https://github.com/dante59/Financial/pull/24) | `1995c205155420a1b1faede323c1f89b09288d53` |
| SA-PE-13 | [#23](https://github.com/dante59/Financial/pull/23) | `c6ecc9b7228673d36d306c4b4104eaad1c21fad5` |

Control adicional solicitado a SA05: distinguir cierres de episodios de solicitudes únicas cuando hay reapertura; explicitar expected para OPS03 y backlog y reconciliar SA02-R01/AC03-01 con PE01/PE02. No redefinir KPI silenciosamente. Los controles de identidad/revocación y exposición de Data API siguen bajo revisión independiente SA20. G51 permanece IN_PREPARATION; ningún test de aplicación ejecutado, main sin cambios ni merge.

## Corte de conciliación — 2026-12-04 17:23 UTC

19 de 32 roles subordinados tienen entregas DRAFT verificadas. Se conservan ocho entregas iniciales; PE02 y PE03 fueron actualizados en sus mismos PR, con historia y autoría preservadas. SA11/componentes y SA15/motor están en ejecución, y continúa la cola de síntesis UX/arquitectura, frontend, QA e integración. Es una fotografía operativa, no aceptación ni gate.

| Retorno o conciliación nueva | PR | HEAD_SHA |
|---|---|---|
| SA-PE-05 | [#25](https://github.com/dante59/Financial/pull/25) | `0c6e84350e9eadb0a86b7898de95fc441e8d9727` |
| SA-PE-20 | [#26](https://github.com/dante59/Financial/pull/26) | `ecfdbb88f29b381d01e27c0713517ca5be5cacd6` |
| SA-PE-08 | [#27](https://github.com/dante59/Financial/pull/27) | `fb417b48c9ebf3fb5231145c419905af300ee512` |
| PE-01 | [#28](https://github.com/dante59/Financial/pull/28) | `c9ed1788c33a2380c5b5e138da413b8d64af17ce` |
| SA-PE-14 | [#29](https://github.com/dante59/Financial/pull/29) | `9eb9099654031bceacf83d302a08360a1104d799` |
| PE-02 | [#14](https://github.com/dante59/Financial/pull/14) | `543f56ca3d5214436e39db636408c746151558c3` |
| PE-03 | [#18](https://github.com/dante59/Financial/pull/18) | `b036587230f2849c8136b0749e102bf3559c11ee` |

Producto propone PRD01-D01..10. Finanzas respalda OPS03 por episodio con solicitudes únicas auxiliares, políticas temporales D6 versionadas, FIN03/06 N/D, TEC20 neta con bruto/partidas auxiliares y particiones económicas separadas. Datos incorpora CORE08 SPEC_ONLY, manifiesto/lineage, ventanas y autoridad viva. SA14 propone revisar ADR13 a una sola vía Worker→PostgreSQL con rol mínimo, negocio Data API deshabilitado, admisión privada de sesiones y límites explícitos; PE05 debe consolidar y PE07 revisar. Las propuestas no cierran SEC20 ni G51 por sí mismas.

PE00 contrastó 20 identidades aritméticas de las tablas propuestas CORE con enteros en memoria; todas coinciden, incluidos MC1 10.440, MC2 4.440, resultado −2.560 por dos puentes y balances de aplicación/capacidad. Es revisión documental del SHA SA08 indicado; no existe seed materializado ni hashes reales, y no se ejecutó aplicación, laboratorio, SQL, RLS o seguridad. PE03 comunica además su cotejo documental independiente.

Recomendación operativa: terminar consumidores y revisión independiente antes de presentar el paquete G51. No falta autorización de ingeniería documental ni se solicita de nuevo G50. Los detalles técnicos no resueltos se asignan a G52 y las pruebas observadas a G53/G54; nunca se convierten en PASS con Markdown. main sigue en `187fcc4ea6dc274d2a9870cc0c02aff51816befd`; G51 IN_PREPARATION, G52–G55/OLA6 BLOCKED, R13 no aceptado retrospectivamente.

## Corte de integración y QA especializada — 2026-12-04 17:52 UTC

28/32 roles subordinados tienen primera entrega DRAFT verificada. PE06, SA21 y SA23 están activos; después se completan PE08 y el dictamen integrado de PE07. Se preservan las entregas iniciales, los CLAIM y las correcciones en los mismos PR. La existencia de entrega no es aceptación, implementación o congelación.

| Fuente vigente nueva o revisada | PR | HEAD_SHA |
|---|---|---|
| SA-PE-11 | [#30](https://github.com/dante59/Financial/pull/30) | `af544dbc7c40d13e8f2a95d19d6fa24370b40676` |
| SA-PE-15 | [#31](https://github.com/dante59/Financial/pull/31) | `3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa` |
| SA-PE-16 | [#35](https://github.com/dante59/Financial/pull/35) | `466095380bb067c5333bedaadef3e27684707697` |
| SA-PE-17 | [#36](https://github.com/dante59/Financial/pull/36) | `3c8451a46eebd5ed123873276a403c0cb9c5c0f9` |
| SA-PE-18 | [#37](https://github.com/dante59/Financial/pull/37) | `db9820768c3fc36e4eab241b35f94610b572eaae` |
| SA-PE-19 | [#16](https://github.com/dante59/Financial/pull/16) | `2bdc658a1c43a77405c6e576544c6d3064a32142` |
| SA-PE-20 | [#26](https://github.com/dante59/Financial/pull/26) | `cf07086210e9b76d088159343c4922bba18fd3a2` |
| SA-PE-22 | [#32](https://github.com/dante59/Financial/pull/32) | `9be3b3268d1daa637284702ba60e30d90877d352` |
| SA-PE-24 | [#38](https://github.com/dante59/Financial/pull/38) | `46100a48a010dbea65ee1975efe58ef1b1e6d144` |
| PE-04 | [#33](https://github.com/dante59/Financial/pull/33) | `959711844d7b8a24c20ac22acdd38eb014ea4bf4` |
| PE-05 | [#34](https://github.com/dante59/Financial/pull/34) | `801aecd5c98b882d6c900bdb2eb008319999cb00` |

**REV19-02: CLOSED_DOCUMENTARY.** SA19 identificó una precisión preventiva P1 en ALLOC15. SA15 corrigió el origen y ENG15-Q12; PE05 incorporó la misma regla. Tras parciales, el reverso final cancela sólo el remanente por hoja; parciales+final niegan exactamente el original. SA19 leyó los SHAs corregidos y registró [cierre independiente](https://github.com/dante59/Financial/issues/8#issuecomment-7419323237), preservando el hallazgo inicial. El criterio sigue NOT_RUN; ninguna operación o aplicación se ejecutó.

**SA20 vigente (§12): SEC20-B01/B02 RESUELTO_DOC_G51**, suficientes para integrar el paquete bajo la vía única Worker→PG mínima, superficies de negocio cerradas y fuentes/escritores de autoridad definidos. No es PASS técnico ni aceptación del propietario. REV20 exige autoridad primaria y recheck final con snapshot nuevo, y conserva carrera residual/material entregado. **SEC20-B04 OPEN_G52:** G52-LIMIT14 debe resolver el trabajo que sobrevive al lease, liberación tardía de reservas y admisión global antes del coste Auth; no basta un timeout ni se inventa infraestructura para declarar cierre.

SA16/17/18 ya fijan los tres recorridos de UI documental. PE05 concilió errores motor/API; SA18 retira comparaciones al editar y propone JSON mínimo integral con límites de bytes/registros y revalidación. SA22/24 preparan reproducibilidad, controles, presupuesto D7 y continuidad futura; ningún CI/backup/restore/servicio está ejecutado.

Los snapshots anteriores conservan su valor histórico. SA15 posterior es compatible con la definición ya incorporada en PE05; SA19 §13 documenta la lectura del origen corregido. SA20 §12 sustituye su recomendación histórica sobre Data API. SA21/23 deben evaluar los deltas por SHA, sin retroatribuir lecturas ni considerar ausente una entrega posterior conocida.

Próximo gate: G51 con revisión integrada PE07 y decisión explícita del propietario. G52 conserva contratos/pins/condiciones y autorización de programación local; pruebas G53/G54 NOT_RUN; G55/OLA6 separados. main sigue `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Reservas históricas, D7 y no aceptación retrospectiva de R13 se mantienen.
