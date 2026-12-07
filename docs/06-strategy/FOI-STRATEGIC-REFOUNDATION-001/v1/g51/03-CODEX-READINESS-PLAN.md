# Plan de construcción con Codex y contratos técnicos pendientes

**FOI-STRATEGIC-REFOUNDATION-001 · SR001-G51-PE05-CODEX · V1.0-CANDIDATE**  
**PE-05 → PE-00 · 7 de diciembre de 2026 · America/Santiago**  
Repositorio exclusivo: **dante59/Financial**. Issue de área: [#6](https://github.com/dante59/Financial/issues/6). [Autoridad y despacho documental](https://github.com/dante59/Financial/issues/1#issuecomment-7486740618).

| Estado | Valor al emitir este documento |
| --- | --- |
| Visión y decisiones SR-D01–05 | OWNER_ACCEPTED en el alcance estratégico expresamente registrado |
| Primer recorrido | B1 factoring completo; B2 confirming compacto como ampliación |
| Herramienta de construcción futura | CODEX_SELECTED |
| G51 / G52 | OWNER_DECISION_PENDING / OPEN_ENGINEERING_CONTRACTS |
| Autorización de programación | NO |
| Unidades Codex de este plan | PREPARED_NOT_DISPATCHED; ocho candidatos |
| Software, DB, seguridad e integración | NOT_RUN |

**BASE_SHA de main verificado:** `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. **Estrategia aprobada:** PR #43, `a6b1a42fc9509c6b274706ade7c70fbaabb7270a`. Estos identificadores documentan el origen; un despacho de código futuro debe fijar además el commit técnico aceptado, sin reutilizar automáticamente este baseline.

## 1. Qué implica trabajar con Codex

El propietario eligió Codex para la futura construcción. PE-00 organizará encargos finitos con entradas y resultados verificables; los responsables PE mantendrán sus contratos de producto, dominio, datos, diseño, arquitectura y calidad. Codex podrá implementar la unidad que se le autorice y devolver cambios y evidencias. La selección de la herramienta no concede ahora permiso para programar, provisionar, hacer merge o acceder a una financiera.

Hay tres categorías diferentes: los colaboradores temporales ChatGPT que preparan esta documentación; los futuros ejecutores Codex que producirán software bajo encargos registrados; y los asistentes de IA que podrían incorporarse al producto. Ninguna categoría crea automáticamente conversaciones permanentes ni un servicio de ejecución continua.

La unidad útil para delegar será un resultado de producto o técnico acotado. Por ejemplo: “una confirmación simulada válida consume una reserva exactamente una vez y crea una operación conciliable”. Una instrucción como “construye todo el factoring” deja demasiadas decisiones de dinero, autoridad y persistencia sin contrato.

### Capacidad comprobada y límites de la comprobación

Se ejecutó **solamente la ayuda** de la instalación local, `/opt/codex/bin/codex --help`. Enumeró `exec`, `review`, `--worktree`, directorio de trabajo y opciones de sandbox. No se inició una sesión de construcción, revisión de código o autenticación; no se inspeccionaron credenciales. La ayuda acredita opciones de esa instalación, no acceso de la cuenta a todos los servicios, una cuota de concurrencia ni una configuración segura ya aplicada.

La guía oficial consultada describe worktrees como checkouts separados para trabajo paralelo, y revisión de cambios como una capacidad que exige comprobar el diff y la evidencia. Se propone ese aislamiento para FOI; no se garantiza que evite conflictos lógicos entre contratos o que cree por sí solo ramas y PR autorizados. [OAI01–03]

La superficie final —CLI, entorno de desarrollo conectado u otra superficie Codex disponible— se verificará en G52 junto con sus permisos efectivos. No se fija modelo, precio, capacidad simultánea o entorno cloud a partir de la preferencia del usuario. El diseño de encargos es transportable entre superficies, pero la configuración y la autoridad no se transfieren implícitamente entre ellas. [OAI04]

## 2. Contrato de producto que recibirán los constructores

La nueva observación H-CREDYT-03 prioriza obtener firmas, desembolsar y disponer de recursos de la financiera. La aclaración posterior H-CREDYT-03b.1 identifica a **otras financieras, con referencias a Xepelin y Tanner**, como comparación percibida por el propietario. Eso identifica los nombres, pero no acredita tasas, contratos equivalentes ni políticas de riesgo. La percepción de que una empresa cobra menos por asumir más riesgo y las referencias a DICOM/TGR permanecen como observaciones informales que requieren evidencia; no se convierten en reglas del producto. El software mostrará qué condiciones permiten comparar ofertas y qué información sigue faltando. La evaluación manual distinguirá antecedentes comerciales y tributarios con fuente, fecha y UNKNOWN, sin conectores a bureaux/TGR ni un score automático.

El contrato de [producto B1/B2](01-PRODUCT-CONTRACT.md) fija B1-R01…24 y B2-R01…04. El [contrato financiero y operacional](02-FINANCIAL-WORKFLOW-CONTRACT.md) define FW-INV01…18 y los escenarios WF01…WF12. Este plan consume esos IDs; no inventa una segunda lista de requisitos financieros.

El eje visible de B1 es: oportunidad y necesidad → expediente y cotización → evaluación/decisión humana simulada → firmas vigentes y condiciones completas → recursos reservados → programación → confirmación de desembolso simulado → cartera/recuperación → evidencia. No toda tarea es secuencial; la documentación y el análisis pueden avanzar en paralelo bajo sus dependencias.

Los estados permanecen separados. Una firma `SIMULATED_COMPLETE` puede quedar `STALE` por cambio material. Recursos `RESERVED` vencidos siguen ocupando capacidad hasta una liberación confirmada. Movimiento `UNKNOWN` no equivale a fracaso de efecto cero. `READY_TO_DISBURSE_SIMULATED` es un predicado calculado sobre versiones y autoridad vigentes, nunca un checkbox comercial que elimine controles.

El entorno demostrativo usará una institución sintética y escenarios/ejecuciones diferenciados. Un selector de rol en la demostración sólo podrá elegir identidades ficticias preautorizadas por el mecanismo aprobado; no podrá crear grants desde el navegador. Toda acción y exportación mantendrá el rótulo D6. No se añadirán proveedores de firma, bancos, sistemas de cesión, WhatsApp o scoring real a estos encargos.

## 3. Arquitectura que se conserva y delta que exige G52

Se reutiliza la recomendación integrada histórica: una aplicación modular, interfaz y API controlada, motor financiero determinístico y **una vía de negocio Worker→PostgreSQL con privilegios mínimos**. React/TypeScript/Vite, Cloudflare y Supabase permanecen candidatos/destinos previstos, no versiones instaladas ni contratos congelados. El driver, el entorno local y las bibliotecas todavía requieren selección y verificación.

La preferencia temprana de SA-PE-13 por Data API fue superada en la reconciliación SA14→PE03→PE05→SA20. No se recupera como fallback cuando falle la vía seleccionada. La superficie de negocio debe quedar cerrada a rutas alternativas no autorizadas. La definición y prueba de grants/RLS son responsabilidad técnica; disponer de un esquema con RLS no demuestra aislamiento. [INT02–04]

El cambio respecto de M01 es material: ahora se propone conservar acciones D6, decisiones ficticias, reservas, movimientos y aplicaciones. El antiguo DRAFT efímero no puede emplearse como contrato de escritura. Hay que definir transacciones, idempotencia, control de versiones, autoría y recuperación de efectos inciertos antes de construir.

### Condiciones técnicas abiertas para G52

| ID de continuidad | Responsable productor / revisión | Contrato y evidencia que deben fijarse |
| --- | --- | --- |
| **G52-LIMIT14 / SEC20-B04** | PE05/PE08, SA14/24 / PE07-SA20 | Admisión global antes de trabajo Auth costoso; identidad/generación de reserva técnica, atomicidad, cancelación y prueba verificable de cese. No readmitir por mero timeout ni liberar una reserva ajena. Sigue OPEN_G52. |
| **G52-AUTH14-HOOK/ADAPTER** | PE05/PE03 / PE07-SA20 | Emisor, sesión, fuentes privadas de autoridad, writers, permisos, tiempo/epoch, revocación, orden y errores del adaptador/hook; mecanismo local y límites reales. No sustituir autoridad por una etiqueta del cliente. |
| **G52-MONEY** | PE05-SA15 con PE02 / PE07-SA19 | Política CLP, decimal/entero escalado, rangos, calendario, redondeo en cada frontera y residuo, versiones y oráculo. UI no calcula importes por una fórmula alternativa. |
| **G52-COMMANDS** | PE05/PE03 / PE07 | Catálogo de comandos y schemas cerrados, actor/acción/objeto/contexto, expected version, identidad de intención, errores seguros y transacción. Repetición no crea un segundo efecto; misma clave con payload incompatible se rechaza. |
| **G52-CAPITAL** | PE05/PE03 con PE02 / PE07-SA19/20 | Reserva financiera por fuente/fecha/importe/moneda/versiones, consumo/liberación y reconciliación. El vencimiento no crea caja. Es diferente de la admisión de trabajo técnico LIMIT14. |
| **G52-LEDGER** | PE03/PE05 con PE02 / PE07 | Dinero recibido/aplicado, exposición, remanente reversible, atomicidad, auditoría y recuperación ante resultado incierto. Sin edición directa de saldos para arreglar un escenario. |
| **G52-D6-RESET/EXPORT** | PE03/PE06 / PE07 | Fixture integrado, canonicalización/hash, versiones, run/generación, reset y retención; export íntegro y acotado, sin convertir una copia descargada en autoridad. |
| **G52-ENV/REPRO** | PE08 con PE03/05/06 / PE07 | Runtime/DB/dependencias fijados, comandos permitidos, setup reversible, versiones, datos sintéticos, evidencia reproducible y procedimiento de parada. PG/RLS requieren pruebas reales posteriores. |

La tabla delimita lo que falta; **no cierra ninguno de esos contratos**. Las condiciones técnicas no deben ocultarse dentro de la aceptación G51. Tampoco corresponde reabrir la investigación general porque un detalle de driver o recuperación de concurrencia aún no esté resuelto.

No se selecciona un mecanismo de infraestructura para resolver B04 en este documento. Debe prepararse una solución verificable para el entorno autorizado; si un mecanismo no puede garantizar su límite, se reduce el alcance de la garantía o se bloquea el encargo que depende de ella. Un nombre de servicio o un valor de lease no constituye esa solución.

## 4. Ocho unidades candidatas y sus dependencias

Las rutas de esta sección son **PROPOSED**, no directorios creados ni propiedad de escritores activos. G52 debe confirmarlas contra el árbol real. Cada unidad tendrá una rama/worktree exclusivos, un único ejecutor de código y un responsable PE; la integración conservará un solo escritor. Los especialistas revisan contratos y evidencia sin convertirse en productores de lo que deben juzgar.

| Unidad | Responsable y resultado | Dependencias de ejecución | Rutas de escritura propuestas |
| --- | --- | --- | --- |
| **CDX-B1-01 · Fundamento** | PE08 integra contratos aprobados, fixture D6, persistencia/autoridad y arranque local; PE03/05 validan su especialidad | G51, G52 y autoridad de programación verificadas | `packages/contracts/`, `packages/fixtures/`, `db/schema/`, `db/migrations/`, `apps/api/platform/`, `tests/platform/`; archivos raíz de build/config enumerados en el despacho |
| **CDX-B1-02 · Motor** | PE05 implementa cotización, comparación, contribución y funciones puras de flujos; PE02 revisa semántica | B1-01 aceptada para consumo | `packages/financial-engine/`, `tests/financial-engine/` |
| **CDX-B1-03 · Expediente** | PE05 implementa requisitos, firma simulada/versionada, evaluación y decisión con segregación | B1-01; contratos del motor fijados, sin depender de su ejecución completa para comenzar | `apps/api/modules/origination/`, `tests/origination/` |
| **CDX-B1-04 · Recursos y desembolso** | PE05 integra recursos fechados, reserva, precondiciones, programación y efecto simulado único | B1-02 + B1-03; G52-CAPITAL/COMMANDS y vetos técnicos satisfechos | `apps/api/modules/treasury/`, `apps/api/modules/disbursement/`, pruebas homónimas |
| **CDX-B1-05 · Cartera** | PE05 implementa vencimientos, pago recibido/aplicado, reverso elegible y efecto en liquidez; dominio PE02 | B1-04 y ledger contractual fijado | `apps/api/modules/portfolio/`, `tests/portfolio/` |
| **CDX-B1-06 · Interfaz** | PE06 construye espacios, estados, acciones permitidas, explicación y evidencia; PE04 revisa experiencia | B1-01 y contratos API congelados; integración real requiere B1-02…05 | `apps/web/`, `tests/ui/`; excluye manifests/config raíz |
| **CDX-B1-07 · Integración B1** | PE08 ensambla revisión candidata; PE07 revisa independientemente el producto integrado | B1-02…06; SHAs y oráculos recibidos | `apps/api/composition/`, `tests/integration/`, `tests/security/`, `tests/e2e/`, `docs/07-delivery/b1/` |
| **CDX-B2-01 · Confirming** | PE05 integra programa/comprador/proveedor y controles; PE02/PE06 participan por contrato | B1 integrado revisado; contrato técnico B2 y encargo autorizado | `apps/api/modules/confirming/`, `apps/web/features/confirming/`, `tests/confirming/`, `docs/07-delivery/b2/` |

Los cambios de esquema o archivos compartidos que un lote descubra necesarios se devuelven al responsable de fundamento/integración como delta. No se amplía silenciosamente su lista de rutas. B2 comienza después del cierre de los escritores B1; la ruta de interfaz de confirming recibe un nuevo CLAIM y no compite con un PE06 activo sobre el mismo árbol.

```mermaid
flowchart TD
    A["B1-01 · Fundamento"] --> B["B1-02 · Motor"]
    A --> C["B1-03 · Expediente"]
    A --> D["B1-06 · Interfaz"]
    B --> E["B1-04 · Recursos y desembolso"]
    C --> E
    E --> F["B1-05 · Cartera"]
    F --> G["B1-07 · Integración y QA"]
    D --> G
    G --> H["B2-01 · Confirming"]
```

B1-02, B1-03 y B1-06 constituyen una tanda paralela candidata después del fundamento. La interfaz puede trabajar con respuestas contractuales D6 mientras se construye el servicio; esa prueba sólo acredita la interfaz con su doble de prueba. El recorrido integrado y sus controles se demuestran después contra el servicio y la base efectivos.

La capacidad disponible se comprobará al despachar. Tres tareas simultáneas son una opción de planificación, no una cuota garantizada de Codex ni una obligación de saturar recursos. Si existe un único entorno útil, la misma secuencia puede ejecutarse en serie sin cambiar los criterios.

## 5. Salidas y comprobaciones mínimas por unidad

Todas las comprobaciones de esta tabla son **FUTURE / NOT_RUN**. El productor debe mostrar resultados; un revisor cotejará sus versiones, independencia del oráculo y alcance.

| Unidad | Requisitos de producto principales | Evidencia de aceptación y caso negativo imprescindible |
| --- | --- | --- |
| B1-01 | B1-R01,19,21,24 | Fixture/run identificables y arranque reproducible; cambio de escenario no concede acceso ni recicla una autoridad anterior; reset no contamina otra ejecución. Pruebas reales PG para cualquier afirmación RLS. |
| B1-02 | B1-R05,06,18,23 | Resultados monetarios contra FW y oráculo independiente; precisión/fechas; referencia incompleta produce NOT_COMPARABLE, sin ranking; datos faltantes no se convierten en cero. |
| B1-03 | B1-R02…04,07…10,15 | Relación oportunidad/empresa/expediente, revisión documental y firma ligadas a versión; cambio material vuelve STALE; comercial no puede producir su propia aprobación de riesgo. |
| B1-04 | B1-R11…14 | Revalidar condiciones al comando; insuficiencia de caja/fondeo bloquea aunque exista cupo; dos intentos no consumen dos veces; UNKNOWN retiene indisponibilidad; caducidad no libera por sí sola. |
| B1-05 | B1-R16…18 | Recibido ≠ aplicado; aplicación parcial y reverso de remanente concilian; atraso cambia disponibilidad fechada sin crear refinanciación ni ocultar deuda vencida. |
| B1-06 | B1-R20,22,23 y presentación de R01…19 | Cero, vacío, desconocido, sin permiso, error, conflicto y resultado anterior se distinguen; teclado/foco/lectura de tablas; sin segunda fórmula de dinero ni habilitación por rol enviado desde UI. |
| B1-07 | B1-R01…24 | Recorrido completo WF correspondiente, cambios concurrentes, roles, reintentos, export y reset en versiones fijadas; informe independiente con defectos y pruebas no ejecutadas explícitos. |
| B2-01 | B2-R01…04 | Programa y obligación elegibles, elección del proveedor, exposición consolidada; derecho ya financiado no se duplica; regresión B1 y confirming con diferencias de contrato conservadas. |

Trazas de escenarios por lote: B1-01→WF12; B1-02→WF05/08/09; B1-03→WF01/02/04; B1-04→WF03/04/09; B1-05→WF06/07/08/09; B1-06 y B1-07→WF01…09/12; B2-01→WF10/11 más regresión B1. El JSON de despachos conserva también las invariantes aplicables.

Los doce episodios WF se consumen desde un conjunto documental integrado; no se suman los saldos finales de escenarios alternativos como cartera simultánea. El fixture materializado deberá distinguir episodio alternativo, run y secuencia de eventos. Cambiar inputs para hacer pasar una prueba exige justificar y revisar la nueva versión del oráculo.

Se probará lo necesario para resolver riesgos concretos. Un test que repite la fórmula implementada en ambos lados no aporta un oráculo independiente. No se exigirá repetir todos los laboratorios históricos para una modificación local; sí la regresión relacionada con contratos compartidos y dinero, autoridad o estado afectados.

## 6. Condición exacta para autorizar un despacho

PE-00 verificará estas condiciones antes de convertir PREPARED_NOT_DISPATCHED en un encargo activo:

1. **Producto identificado:** decisión G51 expresa y referencia al SHA del contrato y su alcance B1/B2; no basta la aceptación estratégica SR-D01–05.
2. **Ingeniería identificada:** G52 aplicable al lote, interfaces/versiones y condiciones de los consumidores; los vetos compartidos que afectan el lote deben estar resueltos documentalmente y tener pruebas previstas.
3. **Autoridad de programación:** permiso explícito para la unidad o tanda. Debe delimitar entorno, comandos, cambios, datos y pruebas; commit/push/PR/merge/despliegue se verifican separadamente según lo autorizado.
4. **Preflight GitHub:** main/ramas/PR/CLAIM/retornos actuales y ausencia de unidad equivalente; entradas fijadas por SHA, writer y rutas exclusivos.
5. **Entorno aislado:** checkout/worktree o aislamiento equivalente, baseline limpio identificado, sin cambios ajenos que se incorporen de forma incidental; datos sólo D6 y secretos mínimos fuera de evidencia.
6. **Herramienta y permisos efectivos:** superficie Codex disponible, acceso al repositorio y política real del entorno comprobados. Un prompt o `AGENTS.md` complementa controles, no reemplaza permisos técnicos. [OAI04]
7. **Entradas suficientes:** contrato API/datos/motor/UX y fixture/oráculo necesarios presentes; los placeholders de activación del registro candidato se sustituyen por valores verificables.
8. **Pruebas y retorno:** criterios positivos/negativos, comandos aprobados, evidencia reproducible y revisor independiente asignado; criterio de parada frente a fallo o efecto incierto.
9. **Integración:** responsable único y mecanismo de consumir SHAs revisados sin force-push ni modificación de main; los conflictos materiales vuelven al productor/contrato.
10. **Cierre operativo:** lista de procesos y recursos permitidos, conservación del resultado y parada/reversión acordadas. No dejar trabajos inciertos como “terminados”.

**Actualmente no se satisfacen las condiciones 1–3 para código. CODEX_READY=false y CODEX_DISPATCH=NOT_SENT.** Completar esta tabla como documento no la convierte en validación del entorno. Si un permiso técnico resulta más amplio que la autoridad del encargo, se mantiene el alcance más estrecho; no se usan opciones de bypass para evitar un rechazo.

La autorización general de publicar documentación en el PR #43 no se reutiliza como autorización para publicar código. La decisión futura debe hacer explícitas las acciones Git permitidas para cada lote.

## 7. Control diario, revisión y retorno

Durante la construcción autorizada, el propietario verá un tablero pequeño: unidad, responsable, baseline, estado, resultado demostrable, hallazgo bloqueante y siguiente dependencia. El número de agentes o commits no será el indicador de avance; lo será el recorrido aceptado sobre evidencia reproducible.

Cada ejecutor recibirá el contrato completo de [DISPATCH-CANDIDATES.json](evidence/DISPATCH-CANDIDATES.json): TASK/MESSAGE/AGENT/PARENT, autoridad, repo, BASE_SHA, rama, issue, modo, fase, gate, objetivo/contexto, fuentes, dependencias, insumos, permitido/prohibido, metodología, entregables/rutas, aceptación/validaciones, evidencia, pausa/bloqueo y retorno. Son candidatos con campos de activación expresamente sin resolver; copiarlos no autoriza ejecución.

El RETURN futuro debe identificar HEAD de entrada/salida, archivos y diff, qué comportamiento cambió, comandos/pruebas realmente ejecutados, resultados y límites, defectos por severidad y siguiente gate. PE-00 verificará lectura remota cuando exista publicación autorizada. Una afirmación del ejecutor sobre “tests passing” sin versión, salida y alcance no cierra el lote.

PE-07 conserva independencia de producción. Una revisión de Codex puede ayudar a encontrar problemas, pero no sustituye comprobaciones financieras, pruebas de permisos/concurrencia ni aceptación humana. Cuando corresponda, se compararán los hallazgos contra el diff actual y el oráculo. No se activó revisión automática ni se publicó una mención `@codex` en esta misión. [OAI02]

Un cambio de alcance, fuente de autoridad, fórmula o persistencia requiere revisar sus consumidores. Un error de implementación localizado vuelve al productor; no se reabre por defecto toda la estrategia. La corrección no se considera aprobada sólo porque desaparezca un error visible.

## 8. Gate siguiente y experiencia que se podrá mostrar

Esta preparación permite someter un contrato de producto concreto a G51. Después se deben terminar y revisar los contratos de G52, y preparar una autorización de construcción local acotada. G53 mostrará una primera cadena integrada; G54 comprobará B1 completo y sus casos negativos. B2 conservará su ampliación y revisión propias. G55 y OLA6 siguen separados de autorización de infraestructura/despliegue.

En una entrevista, la evidencia objetivo será abrir un expediente, explicar el costo de una oferta, reconocer una firma obsoleta, mostrar por qué la caja no alcanza aunque exista cupo, simular una operación válida y reconciliar su recuperación. El propietario deberá poder defender la causalidad y los números. La utilización de Codex no acredita automáticamente competencias personales ni beneficios reales de Credyt.

No se promete que las ocho unidades impliquen ocho días ni que triplicar ejecutores divida el plazo por tres. El tiempo de integración, revisión y resolución de dependencias forma parte del trabajo. Las estimaciones del paquete estratégico siguen siendo supuestos de planificación y deberán recalibrarse con evidencia de construcción.

## 9. Fuentes, recuperación y alcance de validación

Consulta: **2026-12-07**. Se recuperó la autoridad del maestro y se verificó main. Se leyeron AGENTS, FOI V2.1, el cierre STATE v0.21.0 y las secciones pertinentes de arquitectura/roadmap/contratos históricos. No se repitieron investigaciones ni se reejecutaron laboratorios.

| ID | Fuente y uso |
| --- | --- |
| INT01 | [Estrategia aprobada PR43: arquitectura/UX/IA](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/04-ARCHITECTURE-UX-AI-GOVERNANCE.md): dominios, estados, persistencia candidata, precisión y autoridad. |
| INT02 | [PE05 histórico](https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md): selección integrada Worker→PG, autoridad, API, export y contratos pendientes. |
| INT03 | [PE03 histórico](https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md): insumo referenciado para modelo/contexto, sujeto a reconciliación técnica; no nueva auditoría completa en esta unidad. |
| INT04 | [Dictamen histórico integrado PE07](https://github.com/dante59/Financial/blob/10c6a6697f9fb6dff75368a51625eeed071a9f93/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md) y SA20 §12 del cache recuperado: B04 OPEN_G52, diferencia de reservas y autoridad viva. |
| INT05 | [Roadmap estratégico](https://github.com/dante59/Financial/blob/a6b1a42fc9509c6b274706ade7c70fbaabb7270a/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/05-OPERATING-MODEL-ROADMAP.md): organización, gates y preservación. |
| OAI01 | OpenAI, [Worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees.md): aislamiento de checkout y trabajo paralelo. Leído mediante manual oficial actualizado. |
| OAI02 | OpenAI, [Code review](https://learn.chatgpt.com/docs/code-review.md): revisión del diff y comprobación de hallazgos/evidencia; no activación de cuenta inferida. |
| OAI03 | OpenAI, [Command line options](https://learn.chatgpt.com/docs/developer-commands.md?surface=cli): comandos/opciones contrastados con ayuda local. No se ejecutaron `exec`, `review` ni `--worktree`. |
| OAI04 | OpenAI, [Agent approvals & security](https://learn.chatgpt.com/docs/agent-approvals-security.md): permisos, sandbox y diferencias de entorno. No se modificó configuración ni se probaron controles del futuro entorno FOI. |

El manual oficial se obtuvo con el helper de la skill openai-docs y se leyó por secciones; su cache y la ayuda local quedan como evidencia auxiliar local, no se incluyen como copias en el paquete de producto. No se consultaron configuraciones privadas o credenciales.

**Validación realizada:** coherencia documental de ocho unidades, DAG, exclusividad por tanda, cobertura de B1/B2 y separación de condiciones G51/G52. **Pendiente:** revisión independiente del paquete integrado, hashes de publicación por PE-00 y toda ejecución de software. Este documento es un plan de construcción; no es un resultado de construcción ni una autorización adicional.
