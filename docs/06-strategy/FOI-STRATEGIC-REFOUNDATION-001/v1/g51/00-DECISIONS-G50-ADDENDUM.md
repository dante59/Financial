# FOI — decisión del propietario, addendum G50 y contrato candidato G51

**ID:** FOI-G50-SR001-ADDENDUM-001 · **Versión:** V1.0 · **Fecha:** 2026-12-07, America/Santiago.  
**TASK_ID:** SR001-G51-PE00-CONTROL · **CLAIM:** SR001-G51-001 · **Responsable:** PE-00.  
**Repositorio exclusivo:** dante59/Financial. **Publicación:** continuación del PR DRAFT #43; no PR paralelo.  
**Autoridad vigente:** [SR001-OWNER-DECISION-001 y despacho documental](https://github.com/dante59/Financial/issues/1#issuecomment-7486740618).

## 1. Decisión recibida y alcance de su efecto

El propietario, Dante Toro, manifestó expresamente:

> Apruebo SR-D01 a SR-D05 del PR #43. Selecciono B por etapas: B1 factoring completo como primera demostración y B2 confirming compacto como ampliación. Apruebo preparar el nuevo contrato de producto y la revisión formal del alcance G50. Esta decisión no acepta todavía G51 ni autoriza programación, Figma, merge o infraestructura.

El objeto identificado es el PR #43 en `a6b1a42fc9509c6b274706ade7c70fbaabb7270a`. La decisión se registró en el issue maestro y se comprobó por lectura posterior. Este addendum formaliza su consecuencia documental; no amplía esa autoridad.

| Decisión estratégica | Estado actual | Consecuencia ejecutable ahora |
| --- | --- | --- |
| SR-D01 · visión V2 | OWNER_ACCEPTED | Preparar producto que conecte crecimiento, originación, riesgo, capital, cartera y rentabilidad; Credyt sigue siendo referencia independiente |
| SR-D02 · alternativa B por etapas | OWNER_ACCEPTED | Detallar B1 factoring como primera demostración; B2 confirming como ampliación acotada |
| SR-D03 · simulación D6 persistente | OWNER_ACCEPTED_AS_REQUIREMENT | Especificar propiedad, acciones, estados, auditoría y reinicio de escenarios; no ejecutar aún esas acciones en una aplicación |
| SR-D04 · IA gradual | OWNER_ACCEPTED | Núcleo inicial determinístico; candidatos de IA sujetos a fuentes, evaluación y permisos posteriores |
| SR-D05 · revisión formal G50 y nuevo contrato | OWNER_ACCEPTED | Publicar este addendum y preparar el paquete concreto de decisión G51 |

La aceptación no valida institucionalmente observaciones, modelos ni resultados. Tampoco acepta los estudios históricos, PR de ingeniería o R13 retrospectivamente. Los estados OWNER_DECISION_PENDING de los 51 archivos estratégicos anteriores pertenecen al corte de preparación/revisión: se conservan como historia, y este registro posterior expresa la decisión nueva sin alterar sus bytes.

## 2. Discovery recibido después de la decisión

El propietario precisó: «Conseguir firma y desembolsar, tasa de otros clientes es mas bajo y recursos de la financiera; ademas trabajaremos con codex».

La información se descompone en H-CREDYT-03, complementaria de H-CREDYT-02. Su procedencia es una observación profesional informal transmitida por el propietario, no una investigación institucional ni un conjunto de datos operacional. La evidencia sobre frecuencia, magnitud y causalidad permanece desconocida —D7—; los ejemplos construidos para especificar el producto serán D6.

| ID | Observación conservada | Requisito candidato que justifica | Lo que no prueba |
| --- | --- | --- | --- |
| H-CREDYT-03a | Dificultad percibida en conseguir firmas y desembolsar | Separar firma pendiente, versión firmada, condiciones de aprobación, recursos, programación y confirmación simulada; distinguir trabajo de espera | Tiempos reales, causa única, incidencia, identidad del firmante o fallas de un proveedor |
| H-CREDYT-03b | «tasa de otros clientes es mas bajo» | Comparar costo y líquido de referencias con contratos completos; mostrar comparador UNIDENTIFIED cuando falta contexto | Que se trate de otro financiador, una oferta equivalente, una tasa vigente o una diferencia injustificada |
| H-CREDYT-03c | «recursos de la financiera» | Evaluar caja y fondeo utilizables por fecha, reservas, compromisos y recuperaciones; distinguirlos de los límites de riesgo | Falta de solvencia, cifras internas de liquidez o capacidad de financiamiento de Credyt |

**Aclaración posterior H-CREDYT-03b.1:** el propietario identificó a otras financieras, especialmente Xepelin, como referencia percibida de tasas menores y describió una percepción de diferencias de criterio crediticio frente a Tanner. El proveedor de referencia ya está identificado; las condiciones de las ofertas y su comparabilidad siguen UNKNOWN. No se confirma mayor apetito de riesgo ni una política de aceptación/rechazo por DICOM o deuda tributaria. La ambigüedad inicial de la tabla es historia, no el estado final del comparador. [Delta de discovery y contraste primario](evidence/DISCOVERY-DELTA.md).

No se solicitan cotizaciones reales de clientes, RUT, contratos, tasas privadas ni antecedentes reservados. La especificación conserva separados antecedentes comerciales y tributarios, su fuente, corte, incertidumbre y revisión humana; no usa las etiquetas «sin DICOM» o «sin TGR» como reglas universales. Las observaciones se vinculan con requisitos y pruebas futuras; nunca se incorporan como parámetros numéricos de Credyt, Xepelin o Tanner.

## 3. Cambio de alcance G50 formalizado

El [G50 histórico](https://github.com/dante59/Financial/issues/1#issuecomment-7415938881) y sus reservas se conservan. M01 — Exceptions to Margin deja de ser la selección de alcance vigente para la próxima construcción a partir de SR-D02. Continúa como antecedente y fuente reutilizable; no se cancela ni elimina su documentación o PR.

| Dimensión | Propuesta histórica M01 | Nuevo alcance estratégico aceptado | Tratamiento |
| --- | --- | --- | --- |
| Finalidad | Control de excepciones y margen | Recorrido oportunidad → factoring → recuperación, con confirming posterior | EXTEND y nueva versión del contrato de producto |
| Experiencia | Tres vistas analíticas propuestas | Seis espacios de trabajo, con acciones y bloqueos trazables | REPLACE_WITH_NEW_VERSION del alcance UX; contratos históricos preservados |
| Interacción | READ/CALC y DRAFT efímero | Acciones sobre escenarios D6 persistentes y aislados como requisito | Nuevo contrato de autoridad y ciclo de vida; implementación pendiente |
| Finanzas | KPIs, costos, margen y simulación | Cotización, condiciones, exposición, recursos fechados, cartera y contribución | REUSE_WITH_ADAPTATION de fórmulas, precisión y reconciliación |
| Operaciones | Excepciones observables | Firmas simuladas, autorización humana, reservas y desembolso simulado | EXTEND; los efectos reales siguen fuera |
| Datos | Fixtures y cohortes de referencia | Caso integrado y episodios versionados sin concatenar laboratorios inconexos | Nuevos fixtures documentales; materialización en construcción autorizada |
| IA | Investigación y candidatos | Adopción gradual; explicación determinística inicial | REUSE_DIRECT de controles; ninguna llamada LLM exigida para B1 |
| Evidencia profesional | Análisis y demostración propuesta | Producto funcional posterior, pruebas reproducibles y defensa personal | Depende de construcción y validación reales |

### Disposición de las diez propuestas históricas PRD01-D01–10

Se recupera el [paquete PE-00 histórico](https://github.com/dante59/Financial/blob/ed23f47c7cdf6168d628296f195f2a91e1493250/docs/05-engineering/PE-00-CONTROL-002.md). Estas propuestas no habían sido aceptadas como G51; la tabla no les atribuye aceptación retroactiva.

| ID histórico | Disposición para el nuevo contrato |
| --- | --- |
| D01 · episodios y solicitudes únicas | Reutilizar la distinción de granos; no equiparar cierre de servicio con operación financiada |
| D02 · políticas D6 de calendario/SLA/conciliación | Reutilizar versionado y separación; especificar política del nuevo fixture sin atribuirla a una institución |
| D03 · reconocimiento N/D | Conservar separación de esperado, devengado y cobrado; sin libro contable o política, no inventar devengo |
| D04 · neto/bruto/exigibilidad | Conservar que neto cero no acredita conciliación íntegra; mantener partidas, cobertura y estado |
| D05 · catorce Must | Trazar cada uno hacia el nuevo PRD o una disposición explícita; el número de historias deja de ser el alcance vigente |
| D06 · DRAFT efímero | Sustituir su exclusión de persistencia por el requisito estratégico SR-D03; queda pendiente el diseño técnico seguro |
| D07 · exportación JSON acotada | Reutilizar mínimo privilegio, contexto y revalidación; adaptar evidencia a escenarios y movimientos sintéticos |
| D08 · WCAG 2.2 AA | Mantener como objetivo de diseño y evaluación posterior, sin declaración de conformidad |
| D09 · autoridad/revocación/vía de datos | Reutilizar invariantes y vía única mínima; ampliar permisos a comandos y resolver contratos G52 |
| D10 · fixtures/versiones/economía | Mantener separación de oráculos, versiones y beneficio no demostrado; no sumar carteras o VAN de laboratorios independientes |

## 4. Objeto del nuevo contrato de producto

El contrato candidato se compone de:

1. [01-PRODUCT-CONTRACT.md](01-PRODUCT-CONTRACT.md): usuarios, JTBD, B1/B2, requisitos, criterios, UX, métricas y guion de demostración.
2. [02-FINANCIAL-WORKFLOW-CONTRACT.md](02-FINANCIAL-WORKFLOW-CONTRACT.md): semántica financiera, firma y desembolso simulado, condiciones, recursos, escenarios e invariantes.
3. [03-CODEX-READINESS-PLAN.md](03-CODEX-READINESS-PLAN.md): plan de implementación futura, dependencias y contratos técnicos todavía necesarios; no es una orden de ejecución.
4. Este addendum y [STATE.json](STATE.json): decisiones, autoridad y estado de la continuación.
5. [04-INDEPENDENT-REVIEW.md](04-INDEPENDENT-REVIEW.md) y evidencia asociada: revisión de un objeto exacto, sin sustituir la aceptación del propietario.

Los valores y casos de producto se identificarán por versión. La ingeniería posterior no podrá introducir silenciosamente otro producto, moneda, integración, actor autorizado o efecto. Una aclaración de texto sin cambio material puede resolverse mediante revisión documental; una modificación de alcance debe conservar trazabilidad y pasar por la autoridad pertinente.

## 5. Codex: elección de herramienta y frontera de autorización

Se registra `IMPLEMENTATION_TOOL_SELECTED=CODEX`, por instrucción del propietario. Esta elección permite preparar unidades de construcción y la forma de supervisarlas. Los colaboradores ChatGPT usados para producir estos documentos no son tareas Codex ni agentes financieros del futuro producto.

En este corte: `IMPLEMENTATION_AUTHORIZED=false`, `CODEX_DISPATCH=NOT_SENT`, `APPLICATION_RUNTIME=NOT_RUN`. No se atribuye a la cuenta una capacidad de paralelismo, superficie, acceso GitHub o entorno autenticado sin comprobarla. La presencia de una herramienta o una opción de ayuda no constituye permiso de uso para implementar.

Antes de despachar una unidad de código se necesitarán: producto aceptado por SHA; contrato técnico pertinente y G52 resueltos; autorización explícita de programación local con límites; entorno de ejecución identificado y permitido; entradas y rutas exclusivas; oráculos y revisión independiente; protocolo de integración y reversión. La futura orden puede autorizar un lote concreto, sin habilitar automáticamente servicios, despliegue, datos privados o transacciones.

## 6. Reconciliación de gates y siguiente decisión

| Gate | Estado y tratamiento en esta continuación |
| --- | --- |
| G50 histórico | Autorización histórica conservada. Su selección M01 queda sucedida en alcance estratégico por SR-D01–05 aceptadas. Este addendum registra el cambio, sin borrar reservas |
| G51 · product contract freeze | Contrato candidato nuevo en preparación/revisión. La decisión futura debe identificar los documentos y su SHA; no está aceptado por SR-D01–05 |
| G52 · engineering contract freeze | Contratos técnicos y autorización de programación pendientes. SEC20-B04/LIMIT14 permanece OPEN_G52 |
| G53 · vertical slice | Pendiente. Se propone adaptar la salida histórica «UI lectura» al nuevo recorrido D6 con acciones controladas y evidencia, sujeto a aceptación contractual |
| G54 · producto local y QA | Pendiente. Se propone reemplazar la referencia histórica de «tres vistas» por criterios B1 y, cuando corresponda, B2; mantiene QA independiente y tratamiento explícito de defectos |
| G55 · handoff | Pendiente. Release local reproducible, documentación, riesgos y preparación operacional; no abre OLA6 |
| OLA6 | Bloqueada hasta autorización separada de despliegue/servicios y condiciones institucionales aplicables |

Los cambios de redacción propuestos para G53/G54 son consecuencias a revisar al fijar el nuevo contrato; no se declaran gates cumplidos ni se altera unilateralmente su autoridad. La aceptación G51 futura aprueba el comportamiento esperado del producto; la ejecución y la suficiencia de pruebas se demuestran después en sus gates respectivos.

## 7. Riesgos y reservas que no se cierran con esta decisión

- La firma de la demo es un hecho sintético versionado; no acredita firma electrónica válida, representación legal, cesión ni aceptación de un tercero.
- La disponibilidad financiera puede cambiar. Condiciones, autorización y recursos deben revalidarse antes del efecto simulado; un estado visual antiguo no concede permiso.
- Una reserva financiera y la admisión/concurrencia técnica son contratos distintos. La caducidad de un plazo no demuestra que un trabajo terminó ni que una reserva se liberó.
- La comparación de tasas exige contratos comparables. Un precio aparente inferior no basta para concluir menor costo o recomendar una operación.
- La IA no decide crédito, mueve fondos ni calcula autónomamente importes monetarios. Los objetivos de negocio todavía requieren medición y validación externa.
- OLA1 originales parciales, R07-C paquete/hashes, R11 defensa privada, R12 licencia/representatividad y R13 aceptación histórica permanecen con sus reservas. PostgreSQL/RLS/concurrencia, seguridad, recuperación e integración siguen sin pruebas de aplicación en esta fase.

Los riesgos de implementación tienen responsables y condiciones en el plan técnico. No se convierten en defectos ya observados del software, que todavía no existe como nueva aplicación.

## 8. Cierre administrativo y precedencia de evidencia

PE-00 mantiene escritor único en el namespace `docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g51/`, sobre la misma rama y PR #43. Ningún archivo histórico ni los 51 archivos estratégicos previos se reescribe. Las actualizaciones de estado, catálogo de esta unidad y auditoría se registran aquí, en STATE/evidencias y en los issues, dentro de la ruta autorizada; no se modifica el STATE de main.

El manifiesto de revisión identifica archivos y hashes antes del dictamen. El recibo final de publicación en el maestro identifica el nuevo commit, tree, diff y lectura posterior, evitando autorreferencias de hash. El dictamen evalúa suficiencia documental; el propietario acepta el producto; las pruebas futuras verifican la implementación. Son evidencias diferentes y no intercambiables.

**Próximo resultado:** contrato concreto y revisión independiente para decisión G51. **Permiso de ingeniería documental:** ya vigente. **Permiso de implementación:** todavía ausente.
