# FOI — aceptación G51 y paquete candidato de ingeniería G52

**ID:** FOI-ENGINEERING-CONTRACT-002 · **Versión:** V1.0-CANDIDATE.  
**Fecha:** 2026-12-07, America/Santiago · **Responsable:** PE-00.  
**TASK_ID:** SR001-G52-PE00-CONTROL · **CLAIM:** SR001-G52-001.  
**Repositorio exclusivo:** dante59/Financial · **PR documental:** #43, DRAFT.  
**Estado del documento:** DOCUMENTED_CANDIDATE; la revisión y aceptación se identifican por separado.

## 1. Decisión del propietario recuperada y registrada

Dante Toro aceptó expresamente:

> Apruebo G51 para FOI-PRODUCT-CONTRACT-002 y su anexo financiero en el commit `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82`: B1 factoring CLP/30 días/sin retención, con sus requisitos, controles y exclusiones, y B2 confirming como ampliación posterior. Mantengo la autorización documental para completar G52 y preparar la construcción con Codex. Esta decisión no autoriza todavía programación, Figma, merge, infraestructura ni operaciones reales.

La decisión está [registrada y leída después en el issue maestro](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875). Se conserva íntegra en [evidence/OWNER-ACCEPTANCE.json](evidence/OWNER-ACCEPTANCE.json).

| Objeto | Identificación y estado |
| --- | --- |
| Producto aceptado | FOI-PRODUCT-CONTRACT-002 y anexo financiero, commit `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82` |
| Contrato de producto | [G51/01-PRODUCT-CONTRACT.md](../g51/01-PRODUCT-CONTRACT.md), SHA-256 `a58e41600f629d542b8fd8547664d99083f8c27ea16305e59f34209ebd5deed9` |
| Anexo financiero | [G51/02-FINANCIAL-WORKFLOW-CONTRACT.md](../g51/02-FINANCIAL-WORKFLOW-CONTRACT.md), SHA-256 `fe3f6eba1d24e0b30aee111dd41cee1959031b185146abcadcf19b63c86ef71c` |
| G51 | OWNER_ACCEPTED para ese objeto y alcance |
| Main al inicio de esta unidad | `187fcc4ea6dc274d2a9870cc0c02aff51816befd` |
| Ingeniería documental G52 | Autorizada; producto aceptado es entrada inmutable |
| Programación / lanzamiento de Codex | No autorizados; ningún encargo de implementación enviado |

Los estados OWNER_DECISION_PENDING de los archivos G51 corresponden a su corte de preparación. Se preservan sus bytes y la evidencia de revisión; este registro posterior da cuenta de la aceptación. Tampoco se reescribe el registro GATE-REGISTER de main para atribuirle conocimiento de decisiones posteriores. El orden vigente se reconstruye mediante los registros enlazados, sus fechas y SHAs.

## 2. Finalidad y frontera de esta entrega

La unidad concreta cómo construir el comportamiento aceptado: arquitectura, autoridad, contratos API, entidades y transacciones, precisión monetaria, interacción de usuario, datos sintéticos, límites, dependencias y validación futura. El producto mantiene la conexión oportunidad → factoring → recursos → recuperación; B2 conserva la ampliación de confirming.

Esta ingeniería no modifica los 24 requisitos B1 ni los cuatro B2, las firmas y movimientos sintéticos, el perfil ejecutable CLP/30 días/H=0, la contribución esperada no negativa, la separación entre empresa financiada y pagador, la prohibición de doble financiación ni la decisión humana. Las comparaciones con otras condiciones conservan sus límites. No se incorporan integraciones institucionales, scoring predictivo, IA autónoma financiera ni productos adicionales.

Se especifican mecanismos implementables y negativos que los pondrán a prueba. La validez de una especificación no demuestra que un servidor, una transacción o una política RLS funcionen. Los resultados de aplicación, PostgreSQL, seguridad, concurrencia y recuperación permanecen NOT_RUN en esta fase.

### Conservación y reutilización

Se conservan las 28 investigaciones/fichas, los 32 entregables documentales históricos, los modelos y laboratorios, los 33 roles, las ramas y PR previos y las reservas de las auditorías. La nueva entrega sólo añade archivos en `docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g52/`. No modifica los 51 documentos estratégicos ni los 12 de G51.

La recuperación original y su profundidad se mantienen en [la matriz de reutilización](../REUSE-MATRIX.json) y [el manifiesto histórico](../evidence/RETRIEVAL-MANIFEST.json). Cada productor reconsulta los contratos pertinentes por SHA y documenta sus fuentes. No se reinician las investigaciones financieras o de mercado por abrir G52.

## 3. Estructura del contrato de ingeniería

| Documento | Responsabilidad y resultado que debe fijar |
| --- | --- |
| [ARCHITECTURE-AUTHORITY.md](ARCHITECTURE-AUTHORITY.md) | PE-05: perfil local, ADRs, límites, autoridad, revocación, API, admisión/cese y frontera futura con proveedores |
| [DATA-MONEY-CONTRACT.md](DATA-MONEY-CONTRACT.md) | PE-03: ER/diccionario, precisión, persistencia, invariantes, transacciones, ledger, aislamiento y migraciones candidatas en prosa |
| [UI-INTEGRATION-CONTRACT.md](UI-INTEGRATION-CONTRACT.md) | PE-06: espacios, modelos de vista, estados, acciones, errores, accesibilidad y requisitos/pruebas futuras |
| [BUILD-AND-CODEX-CONTRACT.md](BUILD-AND-CODEX-CONTRACT.md) | PE-08: entorno reproducible, estrategia de versiones, ocho encargos y primer lote concreto |
| [DOMAIN-REVIEW.md](DOMAIN-REVIEW.md) | PE-02: fidelidad de la ingeniería al contrato financiero aceptado, hallazgos y correcciones releídas |
| [REVIEW.md](REVIEW.md) | PE-07: dictamen independiente sobre un conjunto exacto de entradas, sin aceptación del propietario |
| [STATE.json](STATE.json) y [despachos](evidence/CLAIM-AND-DISPATCHES.json) | PE-00: autoridad, decisiones, dependencias, estado y trabajo efectivamente ejecutado |

Los catálogos JSON son contratos y evidencias documentales. No son migraciones, aplicación, pruebas ejecutadas ni infraestructura. Sus IDs vinculan objetos, comandos, invariantes, requisitos y comprobaciones futuras. Una incongruencia material entre catálogos y prosa se trata como hallazgo; no se elige silenciosamente la variante más conveniente al implementar.

## 4. Perfil local candidato y destino tecnológico

La propuesta de G52 separa dos perfiles explícitos:

| Perfil | Propósito | Frontera |
| --- | --- | --- |
| LOCAL-D6 | Construcción y demostración independiente con datos ficticios, API TypeScript supervisada y PostgreSQL local aislado | Sin identidades institucionales, conexiones financieras, proveedores externos de autenticación ni ejecución real de pagos |
| Destino institucional futuro | Evolución hacia Cloudflare Worker y Supabase PostgreSQL, sujeto a autorización y pruebas de equivalencia | No se heredan automáticamente las garantías de admisión, sesiones, permisos, conexiones o cancelación del perfil local |

La elección local es un ADR candidato que requiere la decisión G52. Mantiene una sola vía de acceso de negocio, controles en servidor, persistencia y segregación por principales sintéticos. La simplificación del entorno no autoriza etiquetas de rol confiadas al navegador, edición directa de saldos o resultados financieros optimistas.

El motivo de proponer un perfil local específico es poder construir y observar el ciclo de vida completo de las operaciones sin provisionar servicios ni presumir capacidades de un proveedor. La migración posterior deberá verificar su propio modelo de ejecución. La API local no se presenta como una implementación de Cloudflare ni como prueba de los hooks de Supabase Auth.

En particular, AUTH14 y SEC20-B04/LIMIT14 conservan su historia. El paquete deberá expresar qué mecanismo local propone para cada obligación, qué sustitución de perfil solicita aceptar y qué pruebas faltan. No se declara resuelto un requisito de proveedor descartándolo del entorno local sin dejar registrada su dependencia futura.

### Precisión financiera CASH52 para la decisión G52

La revisión de PE-02 propone proteger el dinero recibido que todavía no tiene aplicación válida. La caja confirma una entrada; esa entrada no acredita por sí sola recursos disponibles para una nueva operación. Bajo CASH52, **asignable inmediato = caja confirmada − reservas de caja ocupadas − buffer − dinero confirmado no aplicado (U)**. La evaluación por fecha incorpora además compromisos sin restar dos veces la misma obligación. Se deriva U de recibos y aplicaciones netas: no es un saldo editable ni la retención H del factoring.

Esta precisión conservadora se ancla en B1-R11 y B-KPI07 del producto aceptado. Se presenta expresamente para aceptación G52; no cambia los importes de G51 ni atribuye propiedad legal o políticas a una financiera real. No incorpora liberaciones libres, devoluciones ni un módulo de custodia.

Recibir aumenta caja y U; aplicar reduce U sin mover caja; reversar una aplicación restaura U y saldo pendiente sin modificar caja ni reabrir deuda ya servida. Después del cierre sintético B1, revertir una aplicación vigente de 3.000.000 conserva caja 2.609.600 y deuda de fondeo cero, pero produce asignable −890.400 al proteger U y buffer500.000. Se conserva esa corrección válida y se muestra la brecha; se bloquean nuevas salidas insuficientes y se permite una reaplicación correctiva válida. La conciliación no fabrica recursos.

También se precisan límites ya contenidos en el recorrido: residual exactamente cero después de cubrir buffer y reservas es válido si los demás controles cumplen; la prórroga de F01 es una única extensión de D30 a D40; el servicio de fondeo liquida íntegramente una sola vez al vencimiento vigente; una intención nueva no puede pagar otra vez una deuda servida. La selección y firmas B2 quedan ligadas a las versiones exactas correspondientes. Los oráculos y la lectura financiera se encuentran en [DOMAIN-REVIEW.md](DOMAIN-REVIEW.md).

## 5. Matriz de suficiencia para G52

El [registro histórico de gates](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/05-engineering/GATE-REGISTER.json) define G52 como ADRs, ER/migraciones candidatas, API, contratos motor/UI, fixtures y tests, límites/dependencias versionados **y autorización de programación local**. Se conserva esa definición.

| Condición | Evidencia documental exigible | Evidencia posterior que no se presume |
| --- | --- | --- |
| Arquitectura y ADR | Componentes, vía de negocio, dependencias, perfil y alternativa descartada con razón | Arranque y compatibilidad real |
| Autoridad | Procedencia de principal/sesión/grant, escritores separados, revalidación y errores | Revocación y aislamiento bajo concurrencia real |
| LIMIT14/B04 | Admisión anterior al trabajo costoso, identidad/generación de capacidad, cese y recuperación verificables | Ausencia de doble admisión, agotamiento y tareas supervivientes |
| Modelo de datos | Entidades/granos/relaciones, restricciones y orden de migraciones en prosa | Migraciones aplicadas, RLS y permisos efectivos |
| Dinero y motor | Unidades, representación exacta, rangos, redondeo y oráculos independientes | Motor implementado y pruebas numéricas ejecutadas |
| Comandos y transacciones | Intención, payload, versión, actor/contexto, error, efecto y reconciliación | Atomicidad, carreras, reintentos y recuperación real |
| Capital y ledger | Reserva/consumo/liberación, exposición, recibos/aplicaciones/reversos y saldos | Persistencia y reconciliación bajo fallos |
| UI y accesibilidad | Datos de cada vista, acciones, estados, errores y criterios de interacción | Pruebas de uso, navegador y accesibilidad |
| Fixtures/reset/export | Versiones, runs/generaciones, cobertura, integridad, autorización y retención | Seed materializado, aislamiento, reset y export reales |
| Reproducibilidad | Versiones candidatas, adquisición permitida futura, comandos, evidencia y parada | Entorno validado y reproducción en limpio |
| Autorización local | Objeto de construcción, entorno, rutas, acciones Git y criterios de pausa propuestos | Decisión expresa del propietario; aún ausente |

**Consecuencia:** puede concluir la preparación y revisión documental sin declarar G52 cerrado. La ausencia actual de autorización de programación se informa como condición pendiente, no se elimina del gate. Tampoco se exige ejecutar software sin permiso para poder describir sus contratos.

## 6. Relación con el roadmap y los ocho encargos

G51 aceptado fija qué se construirá. Este paquete prepara cómo se construirá y cómo se comprobará. Los ocho IDs de construcción de G51 se conservan, con contratos nuevos candidatos y entradas actualizadas; no se convierten en ocho roles permanentes ni se dan por enviados.

La dependencia funcional permanece: fundamento → motor/expediente/interfaz cuando sus interfaces permitan paralelismo → recursos/desembolso → cartera → integración B1 → confirming B2. Un frontend que consume dobles de contrato no demuestra integración con PostgreSQL. Un productor terminado no equivale a resultado revisado ni a gate aceptado.

| Gate | Continuidad después de esta entrega |
| --- | --- |
| G50 | Historia, alcance estratégico aceptado y reservas conservados |
| G51 | OWNER_ACCEPTED sobre el commit indicado; no se vuelve a pedir la misma aceptación |
| G52 | Paquete técnico candidato para decisión y autorización local concreta; no programación en esta unidad |
| G53 | Demostración de una primera cadena local integrada y evidencia; la mera existencia de archivos no cumple la salida |
| G54 | Validación del alcance B1 aceptado, negativos y revisión independiente; B2 conserva su entrega posterior |
| G55 | Handoff reproducible y riesgos visibles; no equivale a despliegue autorizado |
| OLA6 | Requiere autoridad separada para servicios, provisión, despliegue y eventual evolución institucional |

Los gates se aplican al producto B aceptado; la referencia histórica a tres vistas M01 se conserva como antecedente. No se inventa aceptación de G53–55 ni se trata la aceptación del producto como resultado de pruebas futuras.

### Primer lote concreto propuesto

La próxima autorización recomendada combina aceptación de este contrato de ingeniería —incluidos LOCAL-D6 y CASH52— con **sólo CDX-B1-01**. Su objeto es la base local: contratos compartidos, esquema y migraciones del contexto sintético, fixtures identificados, plataforma API y controles de autoridad/admisión, junto con sus pruebas iniciales. No entrega todavía factoring completo ni satisface por sí sola G53.

La propuesta incluye rama/worktree exclusivos, archivos y rutas enumerados, resolución controlada del lock, dependencias locales revisadas, PostgreSQL dedicado de prueba, comandos de validación y commits locales. Antes de ejecutar se debe identificar el entorno realmente disponible y ligar su recibo de activación al commit de ingeniería aceptado. Los binarios/versiones observados en esta sesión no prueban disponibilidad en el computador del propietario.

La autorización futura propuesta **no incluye push ni PR de código**; su publicación se decidiría sobre el diff real del primer lote. Los otros siete encargos permanecen preparados y no enviados. Tampoco habilita merge/main, otros proyectos, servicios cloud, Figma, datos privados, firmas o movimientos reales. Los detalles de adquisición, doce archivos raíz, rutas, paradas y evidencia están en [BUILD-AND-CODEX-CONTRACT.md](BUILD-AND-CODEX-CONTRACT.md) y [sus ocho contratos de trabajo](evidence/DISPATCH-CANDIDATES.json).

## 7. Entorno observado y condiciones de activación

La [observación de entorno](evidence/ENV-READONLY-OBSERVATION.json) sólo inventaría rutas de herramientas y salidas de comandos de versión en el ejecutor de esta sesión. No es el computador personal de Dante ni un entorno de construcción ya aprobado. No se consultaron credenciales, sesiones autenticadas de Codex, bases existentes o servicios de otros proyectos.

Node, npm, pnpm y Git respondieron a consultas de versión; la ruta de Codex está presente. PostgreSQL y Docker no se encontraron en PATH en ese corte. Esto no demuestra su ausencia en todo el sistema, acceso a paquetes, permisos de instalación o compatibilidad de las futuras dependencias. La creación y puesta en marcha de una base local sintética también deben estar incluidas expresamente en la autorización futura correspondiente.

No se inspeccionan ni reutilizan clusters, sesiones o secretos de CONACHE u otro repositorio. El ámbito canónico de FOI permanece exclusivo. Si la superficie futura de Codex es otra, el inventario se repite allí y se fijan sus propios límites; la autoridad del proyecto no modifica permisos técnicos del entorno.

El primer lote sólo podrá activarse después de verificar conjuntamente producto/ingeniería identificados, permiso del propietario, preflight GitHub, escritor/rutas, entorno y herramientas efectivas, entradas completas, pruebas/revisor, integración y cierre operativo. Los campos que dependen del futuro commit de implementación o de un entorno autorizado no se rellenan con valores inventados ni se consideran verdes por existir un prompt.

## 8. Riesgos, reservas y criterio de cambio

Las reservas OLA1, R07-C, R11, R12 y R13 se conservan. No se infiere aceptación histórica a partir de G51. Los modelos y datos D6 no validan riesgo de clientes reales, precios de competidores, beneficios de Credyt ni competencias personales del propietario.

Los riesgos técnicos de esta fase tienen consecuencias concretas: una revocación ignorada expondría información; un reintento sin identidad podría duplicar un efecto; una liberación por vencimiento podría aumentar artificialmente capacidad; una reversa incorrecta alteraría caja o exposición; un reset mal delimitado permitiría actuar sobre una generación obsoleta. Las especificaciones deben proporcionar mecanismos y oráculos para detectar esas fallas, y la revisión debe comprobar que productores y consumidores coincidan.

Los cambios de fórmulas, alcance, autoridad, datos admitidos o efectos deben volver a su contrato y autoridad. Una corrección de implementación futura que restaura el comportamiento aceptado sigue la revisión del lote, sin reiniciar todas las investigaciones. Un permiso técnico más amplio que la autorización de FOI no amplía el encargo.

## 9. Publicación, revisión y siguiente decisión

PE-00 conserva el escritor GitHub único de esta unidad. Los productores y revisores trabajan en rutas locales exclusivas registradas; no escriben en los PR históricos de otros roles. El paquete se revisa por hashes de entrada antes de publicarse mediante commit descendiente y actualización con expected SHA, sin force-push.

El manifiesto de revisión identifica las entradas exactas. El dictamen PE-07 y el recibo posterior en el issue maestro registran revisión, SHA final, lectura remota y preservación. No se reescriben snapshots para que aparenten conocer eventos futuros. La revisión financiera especializada y la revisión independiente se mantienen distintas de la aceptación de Dante.

La decisión siguiente se presentará sobre un commit publicado y verificado, con el paquete técnico y el primer lote de construcción definidos. El alcance de la autorización propuesta deberá enumerar acciones locales, herramientas, datos, archivos, pruebas y acciones Git. En esta unidad, **CODEX_READY=false, IMPLEMENTATION_AUTHORIZED=false y CODEX_DISPATCH=NOT_SENT**.
