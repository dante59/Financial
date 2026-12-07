# Sistema operativo multiagente y roadmap maestro

**FOI-STRATEGIC-REFOUNDATION-001 · PE-00 · V1.0 · 2026-12-07**  
Autoridad documental: [issue maestro, mandato/CLAIM](https://github.com/dante59/Financial/issues/1#issuecomment-7485773907). Estado estratégico: **OWNER_DECISION_PENDING**. El presente archivo coordina trabajo y decisiones; no acepta el producto ni autoriza implementación.

## 1. Organización preservada y capacidad real

Se mantienen **33 roles permanentes: PE-00, ocho PE y 24 SA**. La refundación no crea doce departamentos ni duplica los roles existentes.

En esta sesión se ejecutaron unidades temporales para PE-08 recuperación, PE-01 mercado/discovery y PE-02 dominio, además de PE-00 integración. PE-07 realiza la revisión independiente, sin producir los documentos que revisa. Los productores entregan insumos locales; PE-00 es el único publicador del paquete de esta tanda. La entrega exacta y los retornos se registran al cierre por SHA en #1 y en cada área.

La capacidad disponible es **PE-00 y hasta tres colaboradores simultáneos**, rotados por tandas. Los agentes de construcción no son los futuros asistentes de IA dentro de FOI. Tampoco equivalen a conversaciones permanentes visibles del proyecto ni a procesos que sigan trabajando después de la sesión.

No se encontró una herramienta específica para crear/listar conversaciones independientes del proyecto. La conversación actual de PE-00 existe; las demás conversaciones permanentes se mantienen **NOT_VERIFIED** en este inventario. Los CLAIM y entregas históricos prueban trabajo registrado, no un inventario de pestañas. Se entregan **33 prompts de continuidad** con identidad y recuperación desde GitHub para los casos en que se requiera abrir una conversación manualmente. Usarlos no obliga al propietario a transportar documentos: cada rol lee sus fuentes canónicas.

## 2. Responsabilidades y brechas de especialidad

| Rol | Responsabilidad permanente | Extensión candidata para la nueva visión | Dependencias de cierre |
|---|---|---|---|
| PE-00 | Autoridad, coordinación, evidencia, riesgos y gates | Integrar doce frentes, mantener alcance finito y decisiones | Retornos y QA; aceptación solo Dante |
| PE-01 | Producto y discovery | Comercial, red empresarial, rapidez/tasas/líneas, PRD V2 y demo | Evidencia de mercado, semántica PE02, decisión estratégica |
| PE-02 | Finanzas y operaciones | Multiproducto, riesgo gerencial, capital, cartera y economía | Alcance PE01, fuentes y revisiónSA19 |
| PE-03 | Datos y PostgreSQL | Empresas/relaciones, escenarios persistentes, eventos, exposición | PE01/02; contrato de escritura y seguridad |
| PE-04 | UX/UI y accesibilidad | Seis espacios por tareas y ficha monto/condiciones/preparación | PE01/02; límites reales del contrato API |
| PE-05 | Arquitectura/backend | Motor, workflow, permisos, comandos D6, IA futura | PE01/02/03; revisiónSA20 |
| PE-06 | Frontend | Acciones, estado remoto, permisos y evidencia coherentes | PE04/05, datos/versiones y accesibilidad |
| PE-07 | QA y seguridad independientes | Revisión estratégica, financiera, datos/acciones y alcance | Artefactos identificados; no autoevaluación del productor |
| PE-08 | DevEx/integración/operación futura | Compatibilidad, reproducibilidad, costo y release | PE03/05/06/07; permiso separado para código/CI/infra |

Las competencias requeridas no convierten a un agente en abogado, ejecutivo autorizado o validador institucional. La revisión jurídica local, validación de riesgo con datos representativos, acuerdos comerciales y pruebas de mercado son dependencias externas futuras, no resueltas por asignarles un nombre en el organigrama.

Se conserva la especialización de los SA. Los tres de cada área preparan contratos concretos; el superior sintetiza y no modifica archivos exclusivos de sus subordinados. El registro estructurado conserva título histórico, PR/SHA/ruta, tarea nueva, dependencias, herramienta permitida, aceptación y conversación no verificada.

## 3. Doce frentes y secuencia de trabajo

| Frente | Responsable | Apoyos | Insumos anteriores reutilizables | Salida y condición de cierre |
|---|---|---|---|---|
| PV01 Negocio financiero | PE02 | SA04/06, PE01 | R02, R04, BASELINE | Actores, ingresos/costos/caja/capital; no confundir colocación con ingreso |
| PV02 Benchmark | PE01 | SA01/02 | R01 fichas, R12 fuentes | Hechos primarios por país/perímetro, inferencias y vacíos |
| PV03 Mercado/territorio | PE03 | PE01, SA07/08 | R06, R12, SOURCES | Fuente/granularidad/licencia/fecha; no inventar listas desde agregados |
| PV04 Prospección/crecimiento | PE01 | SA01/02, PE02/04 | FOI-COM-FUNNEL-001 | Oportunidad/necesidad/producto/CRM D6 y protocolo de discovery |
| PV05 Productos financieros | PE02 | SA04/06, SA15/19 | R04, R06, contratosNUM/ALLOC | Flujos y contratos diferenciados, precisión y casos negativos |
| PV06 Originación/procesos | PE02 | SA05, PE04/05 | R05, BPMN/colas/TDABC | Estados por ejes, RACI, precedencias, firma y bloqueo |
| PV07 Riesgo | PE02 | PE03/07, SA06/19/20 | R04/R07-B/R08/R09 | Evaluación consultiva, límites/exposición, evidencia faltante explícita |
| PV08 Capital/tesorería | PE02 | SA06/15/19, PE03 | R04, BASELINE | Caja por fecha, fondeo, compromisos, restricciones y riesgo |
| PV09 Cartera/rentabilidad | PE02 | SA04/06/19, PE03 | R04-B, APP/RECON/TDABC | Cobro/aplicación/reverso, concentración y puente de margen |
| PV10 IA/automatización | PE05 | PE07/02, SA13/14/20 | R07-A/B/C/D y R08 | Comparar reglas/modelos, contratos de herramientas y abstención |
| PV11 Arquitectura/datos/UX | PE05 | PE03/04/06/08 y SA | 32 T0 y 35 rutas | Núcleo modular, comandos D6, UX y compatibilidad de contratos |
| PV12 Visión/economía/roadmap | PE00 | PE01/02/07/08 | R10/R11/R13, QA, todosPV | Alternativas finitas, costo/capital, demo y decisiones del propietario |

Las responsabilidades se superponen deliberadamente en revisión, pero cada archivo y unidad tendrá un único escritor. Las dependencias entre arquitectura/datos o integración/QA son insumos de reconciliación, no bloqueos circulares de ejecución: se revisa un candidato fijado por SHA, se devuelven hallazgos y se revisa sólo el delta corregido. Ningún superior espera una aceptación que únicamente puede emitir el propietario. El conocimiento de una dependencia puede permitir un borrador antes de su aceptación; no permite congelar ni implementar una interfaz incompatible.

### Orden y dependencias

1. **Recuperación y fuentes:** PV01/02/03 reutilizan patrimonio y verifican deltas. PV12 define la hipótesis y opciones iniciales.
2. **Negocio conectado:** PV04/05/06/07/08/09 elaboran una narrativa y modelo consistentes; pueden avanzar parcialmente en paralelo, explicitando supuestos.
3. **Producto y técnica candidatas:** PV10/11 integran reglas/datos/UX/IA y capacidades. No diseñar un motor diferente por cada área.
4. **Reconciliación:** PV12 vincula contratos y economía; PE07 verifica coherencia, fuentes y límites.
5. **Decisión:** Dante selecciona visión/primer alcance; luego se concreta y somete G51.

No hay una dependencia circular que obligue a detener toda investigación por falta de entrevistas. Lo desconocido se registra D7 y bloquea solo afirmaciones o acciones dependientes. Discovery institucional, tasas reales o un portal privado no son necesarios para diseñar y demostrar un caso sintético.

## 4. Contrato y protocolo de las unidades

Los prompts en [prompts/INDEX.md](prompts/INDEX.md) incluyen TASK_ID, MESSAGE_ID, AGENT_ID/PARENT, autoridad, repo, baseline, rama, issue, modo, fase/gate, objetivo, contexto, fuentes, dependencias, insumos, alcance permitido/prohibido, metodología, entregables/rutas, criterios de aceptación, validaciones, evidencia, pausa/bloqueo y retorno.

### Protocolo GitHub

1. Leer HEAD/main, maestro, área y autorización más reciente. Fijar baseline y entradas por SHA.
2. Buscar unidad, rama, PR, ruta y CLAIM equivalente. No duplicar entregas.
3. Publicar CLAIM de unidad elegible con escritor, rutas y dependencias. Una conversación reactivada debe detectar un relevo posterior antes de escribir.
4. Trabajar solo en rama/ruta asignadas. Documentar conclusiones y referencias; no modificar main ni otros contratos.
5. Publicar PR DRAFT; usar actualización normal con expected SHA. Prohibidos force-push y reescritura destructiva.
6. Revisar diff y leer contenido remoto por SHA; conservar manifest del alcance.
7. Publicar RETURN en el área: tarea, estado, PR/SHA/blobs, qué cambió, fuentes, revisión, riesgos/dependencias y próximo gate.
8. PE00 registra integración; PE07 emite dictamen independiente sobre versiones precisas. Dante acepta o solicita cambio.

Estados de despacho: PREPARED_CONTINUITY, READY_READ_ONLY, CLAIMED, IN_PROGRESS, RETURNED, REVIEW_REQUESTED, REVISED, VERIFIED_DOCUMENTARY, BLOCKED_DEPENDENCY, CONFLICT, OWNER_DECISION_PENDING. **OWNER_ACCEPTED** solo cuando existe decisión expresa. Que un rol tenga una fila, prompt o rama no prueba que esté ejecutando.

**Pausa localizada:** cambio inesperado de HEAD/ruta/CLAIM, contradicción material, dato privado o falta de autoridad para una acción. Completar el resto del trabajo independiente. Si hay rechazo automático de una acción, registrar qué se rechazó y razón; no buscar evadirlo ni reportar éxito.

### Propiedad de nuevas rutas

El paquete actual bajo v1 es de PE00. Los futuros contratos de rol utilizarían ramas reservadas `draft/sr001-pe-XX` o `draft/sr001-sa-pe-XX` y rutas nuevas bajo `v1/workstreams/<AGENT_ID>/CONTINUITY.md`. Son **reservas propuestas, no ramas creadas ni despachos ejecutados**. Su publicación requiere el encargo concreto registrado por PE00, sin una nueva autorización general del propietario para cada documento. Los prompts iniciales continúan en READ_ONLY hasta ese despacho.

La revisión de alcance pendiente bloquea el freeze, no la preparación de contratos candidatos. Código, Figma, merge y operación siguen teniendo autoridad separada.

## 5. Roadmap reconciliado con gates existentes

| Fase del mandato | Objetivo | Gate existente / estado | Evidencia para pasar |
|---|---|---|---|
| **A Refundación estratégica** | Visión, benchmark, negocio, capacidades, economía y alcance | Autorizada documentalmente; revisión de G50 propuesta | Este paquete y QA; decisión SR-D01..05 del propietario |
| **B Ingeniería de producto** | PRD V2, usuarios, requisitos, flujo, contratos de producto | **G51 pendiente** | Requisitos trazados, condiciones D6, UX y amenazas; aceptación del SHA específico |
| **C Ingeniería técnica** | ADR/modelo/API/motor/seguridad/pruebas | **G52 bloqueado para aprobación/implementación** | Contratos/versiones y LIMIT14 cerrados; permiso explícito de código local |
| **D Construcción funcional B1/B2** | Recorrido local completo por etapas | **G53 vertical slice; G54 producto local** | Código/seed/DB/flows reproducibles y pruebas independientes, sin infraestructura |
| **E Inteligencia/optimización** | Funciones adicionales que demuestren valor | Cambios G51/G52 y aceptación en G54/G55 según alcance | Dataset, comparación, evaluación, costos y permiso de IA/herramientas si corresponde |
| **F Validación** | QA financiero/datos/seguridad/UX/integración | Transversal; cierre **G54** | Tests reales, negativos, accesibilidad y regresión; defectos tratados |
| **G Demostración profesional** | App funcional, caso de negocio y defensa | **G55 readiness local** | RC identificado, reproducibilidad, limitaciones, guion y evidencia personal |
| **H Evolución institucional** | Piloto e integración real autorizados | **OLA6 separada** más acuerdos específicos | Despliegue/operación, contrato institucional, datos/terceros/costos y validaciones |

La nueva visión cambia el contenido candidato del antiguo “tres vistas” para G54, pero ese cambio **no modifica aún el GATE-REGISTER histórico**. Se propone que G54 acepte los criterios del alcance A/B finalmente aprobado, conservando independencia de QA y cero P0/P1 abiertos sin tratamiento y decisión aplicables. El propietario debe registrar esa revisión; no se reemplaza unilateralmente la secuencia.

G55 sigue sin autorizar provisionamiento. Un despliegue de demo independiente no equivale a piloto institucional y necesita su propio permiso. La aprobación estratégica tampoco fusiona los 33 PR antiguos ni incorpora automáticamente sus propuestas incompatibles.

## 6. Plan finito hasta una demostración

### Paquete de producto para G51

PE01 reúne PRD candidato de B1 y extensión B2, usuario/problema por capacidad y los SR-AC de visión. PE02 fija cotización, exposición, caja, estados y ejemplos; PE03 vincula datos; PE04 experiencia; PE05/07 clasifican controles. La aceptación debe resolver exactamente producto, datos D6, persistencia/acciones de simulación, exclusiones y criterio de demo.

**Condición de cierre:** todos los Must tienen prueba observable; ningún requisito usa “inteligente”, “rápido”, “seguro” o “escalable” como único criterio. Los KPI se definen con fórmula, unidad, grano, período, población y tratamiento N/D. La autorización de más datos o integraciones no se presupone.

### Paquete de ingeniería para G52

Decisiones de arquitectura, versiones y contratos suficientes para programar un recorrido local: modelo/constraints, API/comandos, precisiones, políticas de redondeo y fechas, idempotencia, autoridad y concurrencia, límites de consumo, esquema de evidencia y plan de pruebas. Resuelve LIMIT14/B04 y las nuevas reservas financieras por separado. No exige construir toda la suite de cinco productos.

**Condición de cierre:** no hay ambigüedad material sobre cómo verificar estados y dinero; las capacidades del runtime seleccionado se respaldan en documentación vigente y pruebas previstas. El propietario recibe un alcance local de programación concreto antes de autorizarlo.

### Vertical slice G53

Después de permiso de código: una empresa D6, cotización, expediente con bloqueo, acción autorizada de simulación, capital, evento y resultado visible. El propósito es verificar coherencia técnica y medir esfuerzo real. No es el producto completo ni sustituye las restantes pruebas.

### Producto local G54

Completar casos normal/negativos de B1 y luego B2 si forma parte del alcance aprobado. PostgreSQL/RLS/concurrencia reales cuando el contrato los exige, no SQLite como sustituto de evidencia; tests de finanzas, integración, auth, UI/accesibilidad, pérdida de sesión y export. Si un entorno no permite una prueba, declarar BLOCKED/NOT_RUN y no inventar PASS.

### Readiness G55

RC local con instrucciones, datos/versiones, reporte QA, guion, captura/export de evidencia, costos/continuidad propuestos y riesgos. Preparar presentación y defensa técnica basada en trabajo que Dante puede explicar. El despliegue público y el piloto quedan para decisiones posteriores.

## 7. Economía, capacidad y esfuerzo

El modelo [03](03-FINANCIAL-OPERATING-MODEL.md) separa retorno de la herramienta, flujo de la financiera y capital que financia nuevas colocaciones. Crecer consume caja y fondeo antes de recuperarlos; no basta multiplicar leads por una tasa y llamar “beneficio” al nominal. Los tres escenarios D6 no son forecast de Credyt ni una valoración para invertir.

La estimación de esfuerzo de [01](01-VISION-AND-SCOPE.md) está descompuesta por trabajo. La concurrencia de agentes no convierte horas de construcción en cero: hay aprendizaje, integración, revisión, corrección y dependencias. Antes de comprometer una fecha se necesita disponibilidad de Dante y rendimiento observado de G53. Esta fase debe entregar las decisiones y dejar de investigar lo que no cambia el primer incremento.

Para administrar avance se proponen cuatro medidas separadas:

- **Cobertura documental:** artefactos recuperados y contratos identificados.
- **Aceptación:** decisiones explícitas por gate y versión.
- **Producto:** criterios de usuario implementados y realmente probados.
- **Evidencia profesional:** partes que Dante reproduce y defiende sin asistencia.

No combinar esos ejes en un porcentaje total engañoso. Hoy existe patrimonio documental, no una aplicación nueva verificada.

## 8. Registro de riesgos y dependencias

| ID | Condición | Estado actual | Dueño / cierre |
|---|---|---|---|
| SR-R01 | Problema/beneficio institucional aún no medido | OPEN_D7; no impide demo D6 | PE01, discovery autorizado futuro |
| SR-R02 | Significado exacto de “líneas” no confirmado | OPEN_DISCOVERY | PE01/02; distinguir cliente/deudor/programa/fondeo |
| SR-R03 | Productos y precio particular de Credyt desconocidos | OPEN_D7; ordering no confirmado | PE02; contrato sintético, validación institucional futura |
| SR-R04 | Nuevo alcance y persistencia no aceptados | OWNER_DECISION_PENDING | Dante sobre SR-D01..05 y después G51 |
| SR-R05 | BASELINE/fixtures históricos independientes | REUSE_WITH_ADAPTATION | PE02/03; nuevo fixture integrado con invariantes |
| SR-R06 | B04/LIMIT14 técnico | OPEN_G52 | PE05/08/07; mecanismo/cancelación/capacidad |
| SR-R07 | Reserva financiera y exposición concurrentes | DESIGN_REQUIRED_G52 | PE02/03/05; transacciones e idempotencia |
| SR-R08 | R07-C original/fallo y R12datos/licencias | HISTORICAL_RESERVATION_OPEN | No habilitar RAG/ML/ingesta por inferencia |
| SR-R09 | OLA1 originales/R11 evaluación personal | HISTORICAL_RESERVATION_OPEN | Preservar fichas; evaluación individual privada |
| SR-R10 | Prospectos/datos públicos no auditados por archivo | METADATA_ONLY | PE03/07; licencia/calidad/fin antes integración |
| SR-R11 | Regulatorio/proveedor cambia | REVERIFY_AT_GATE | PE07/05; fuente vigente por actividad/perímetro |
| SR-R12 | Alcance excesivo retrasa entrevista | CONTROLLED_BY_B1 | PE00/01; entregar recorrido autónomo |
| SR-R13 | Chats permanentes no inventariados | NOT_VERIFIED | Prompts listos; no afirmar creación ni actividad |
| SR-R14 | Fondeo/capital puede volver negativo VAN de crecimiento | SCENARIO_DEPENDENT | PE02; coherencia flujo/Ke y capital terminal |
| SR-R15 | Cobertura operativa/seguridad real no probada | NOT_RUN | G53/G54; no sustituir con documentación |
| SR-R16 | Dependencias obsoletas en registros históricos | RECONCILED_DOCUMENTARILY | Usar retornos y QA final por SHA, no campos antiguos aislados |

P0/P1 en el análisis de riesgos designa severidad potencial; no implica que exista hoy un defecto de software observado. El dictamen de revisión distingue hallazgo actual bloqueante, condición de gate futuro y riesgo empresarial. No rebajar un control crítico por un VAN favorable.

## 9. Próxima decisión concreta

PE00 recomienda elegir B por etapas y aprobar la orientación de rapidez/tasas/líneas, D6, simulación persistente como requisito candidato e IA gradual. Registrar SR-D01..05 permitiría actualizar el contrato de alcance de G50 sin borrar su historia y avanzar hasta presentar G51 sobre versiones nuevas.

No se solicita otra autorización general de investigación documental, ya otorgada. La pausa estratégica ocurre únicamente antes de congelar alcance/producto, programar o actuar fuera del mandato. El paquete y la revisión se preparan completos antes de pedir esa decisión.

Una respuesta del propietario debe especificar alternativa A/B/C y cambios a SR-D01..05. PE00 registra exactamente la decisión; “me gusta” o un intercambio entre agentes no se transforman por sí solos en permiso de programación, merge o infraestructura.

