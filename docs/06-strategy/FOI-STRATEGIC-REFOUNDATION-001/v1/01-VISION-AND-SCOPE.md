# FOI Master Product Vision V2 — candidato estratégico

**FOI-STRATEGIC-REFOUNDATION-001 · 2026-12-07 · PE-00**  
Estado: **DOCUMENTED / OWNER_DECISION_PENDING**. La visión describe el producto propuesto; ninguna pantalla, motor o integración está implementada por este documento.

## 1. La propuesta en una frase

**FOI ayudaría a una financiera a transformar oportunidades en financiamientos viables y recuperables, coordinando rapidez, precio y capacidad disponible en un expediente común.**

La ejecutiva necesita una respuesta útil para su cliente: **qué monto podría financiarse, bajo qué condiciones y qué falta para concretarlo**. Riesgo necesita entender a quién se expone y por qué. Tesorería necesita saber si podrá sostener esa promesa con caja y fondeo. Cartera necesita recuperar y aplicar correctamente los recursos. Gerencia necesita conocer si ese crecimiento produce rentabilidad después de sus costos y pérdidas.

El producto reúne esas decisiones sobre las mismas empresas, documentos, operaciones, versiones y flujos. La innovación candidata está en hacer visible y controlable su relación. La combinación de herramientas existentes también puede resolver partes de este problema; FOI deberá demostrar que su integración especializada mejora tareas concretas.

### Evidencia que orienta esta versión

- **H-CREDYT-01, observación reportada:** el propietario relata solicitudes urgentes de factoring, firmas/documentación pendientes y atención mediante teléfono/WhatsApp. No hay expedientes ni medición institucional.
- **H-CREDYT-02, observación reportada durante la refundación:** «rapidez, tasas y líneas» afectan a la empresa, según la ejecutiva consultada informalmente. Esta triada se convierte en prioridad de discovery y del recorrido demostrativo, no en diagnóstico confirmado.
- **E-CREDYT-PUBLIC, referencia pública:** la empresa declara productos financieros y ofrece canales digitales/humanos. El benchmark de [02](02-MARKET-AND-DISCOVERY.md) documenta lo observado. No se conoce su sistema interno, sus tasas, cupos, tiempos, pérdidas ni políticas.
- **H-PRODUCT-01, hipótesis propia:** una coordinación más precisa entre comercial, riesgo, formalización y tesorería podría reducir esperas evitables y oportunidades perdidas. Su magnitud y causalidad son D7.

Estas afirmaciones se preservan separadas. Una conversación general no representa una entrevista institucional ni valida la disposición a pagar.

## 2. Rapidez, tasas y líneas: tres objetivos relacionados

| Pregunta de negocio | Capacidad propuesta | Medida candidata y condición |
|---|---|---|
| ¿Cuándo puede estar listo? | Ruta crítica del expediente, pendientes con dueño, vencimiento y tareas paralelizables | Tiempo desde solicitud completa hasta decisión y desembolso simulado; p50/p90 por producto/cohorte. Mostrar trabajo y espera por separado |
| ¿Qué precio podemos ofrecer? | Cotización versionada, costo total para la empresa, costo de fondeo, riesgo y margen esperado | Diferencia entre cotizaciones comparables, contribución neta y razones de excepción. No comparar tasas de distinta base/plazo como equivalentes |
| ¿Cuánto podemos financiar? | Límites de cliente/deudor/grupo, utilización/compromisos y liquidez por fecha | Monto factible y restricción que lo limita. Cupo aprobado, línea de fondeo y caja libre no son el mismo saldo |

“Líneas” aún admite varias interpretaciones: cupo autorizado de una empresa, límite por deudor o grupo, programa ancla/proveedores, línea de fondeo de la financiera o incluso disponibilidad de productos. El discovery debe resolverlo. La arquitectura conserva estas categorías separadas para evitar que un cupo comercial parezca dinero disponible.

La velocidad no se promete mediante un contador arbitrario. Se estima a partir de tareas y dependencias conocidas, separando datos medidos de hipótesis y sin garantizar un desembolso. Una tasa más baja puede aumentar conversión y reducir contribución; debe examinarse junto con plazo, fondeo, costos de servir, pérdida esperada y concentración. Una línea más grande puede permitir crecimiento y, a la vez, agotar liquidez. El producto debe mostrar estas tensiones.

**Salida central candidata: una ficha “monto, condiciones y preparación”** con monto solicitado/factible, cotización vigente y costo total, estado de evaluación, impedimentos, responsable, disponibilidad temporal de recursos y justificación. No equivale a una oferta vinculante, aprobación de crédito o promesa de desembolso.

## 3. Cómo funciona el negocio que modelamos

Una operación conecta al menos tres perspectivas: quien necesita liquidez, quien debe pagar o cumplir y quien aporta fondos. Factoring monetiza cuentas por cobrar; confirming/programas de proveedores parten de una relación de pago del comprador; ordering financia necesidades anteriores a la entrega y añade riesgo de ejecución. Las características exactas dependen del contrato. El [catálogo financiero](03-FINANCIAL-OPERATING-MODEL.md) define diferencias y reservas.

Una financiera necesita atraer oportunidades, decidir cuáles puede atender y con qué producto, formalizar contratos, comprometer fondos, colocar, monitorear vencimientos y recuperar. Obtiene ingresos conforme a las condiciones pactadas, incurre en fondeo y gastos, consume capacidad operativa y soporta riesgo de pérdida. **Las colocaciones no son ingresos, y el cobro del principal no es una ganancia nueva.**

FOI propone hacer explícito ese circuito. Por ejemplo, puede mostrar que una oportunidad comercial tiene margen atractivo pero no es financiable hoy por una concentración; que una firma pendiente vuelve incierta una fecha; o que una cobranza atrasada desplaza una colocación siguiente. La causa y su consecuencia se pueden investigar desde el mismo expediente.

El primer producto debe poder explicar este circuito con supuestos D6 reconciliados. No necesita representar todos los tratamientos tributarios, jurídicos y contables de una financiera real para ser útil como demostración; debe identificar con precisión lo que sí representa y lo que necesita validación institucional.

## 4. Usuarios y seis espacios de trabajo

La visión contempla once perfiles empresariales, pero propone seis espacios de trabajo reutilizando componentes y entidades. Un usuario accede según permisos efectivos; cambiar una etiqueta visual no concede una autoridad.

| Espacio | Usuarios principales | Trabajo que permite |
|---|---|---|
| **Comercial y empresas** | Ejecutiva, analista comercial, gerencia comercial | Priorizar oportunidades, preparar contacto, entender empresa/red, necesidades, cotizaciones y razones de pérdida |
| **Expediente y originación** | Comercial, operaciones, formalización | Ver requisitos por producto, tareas, firmas simuladas, bloqueos, responsable y siguiente acción permitida |
| **Evaluación y riesgo** | Analista financiero/riesgo, aprobador | Examinar antecedentes D6, exposición consolidada, límites, alertas, escenarios y fundamento de una decisión humana simulada |
| **Capital y tesorería** | Tesorería, gerencia financiera | Contrastar compromisos, liquidez fechada, fondeo y escenarios de asignación antes de una colocación simulada |
| **Cartera y recuperación** | Cartera, cobranza, operaciones | Revisar vencimientos, atraso, pagos sintéticos, aplicaciones, diferencias, concentración y efecto sobre disponibilidad |
| **Resultados y evidencia** | Gerencia, control de gestión, auditoría | Explicar margen, conversión, tiempos, costos, riesgos y versiones desde operaciones y eventos individuales |

El cliente empresarial es expansión posterior. Su portal requerirá otro contrato de identidad, segregación, consentimiento, documentación e integraciones. El primer incremento puede mostrar lo que vería conceptualmente sin habilitar acceso externo.

## 5. Recorrido demostrativo de principio a fin

### 5.1 Una oportunidad con fuente y razón

Una empresa ficticia tiene una señal documentada, por ejemplo una adjudicación sintética inspirada en la estructura pública de compras. La oportunidad guarda origen, fecha, sector, territorio y por qué podría necesitar liquidez. La señal no se transforma automáticamente en cliente ni en solvencia.

La ejecutiva registra una necesidad hipotética. Una empresa puede requerir financiar una factura ya emitida, preparar una compra antes de entregar o facilitar pago de proveedores. FOI explica qué alternativas son pertinentes y qué antecedentes faltan. La comparación se limita a productos realmente elegibles para esa situación.

### 5.2 Una cotización defendible

Se genera una versión de cotización D6 con nominal, anticipo, plazo, tasa/base, comisiones, dinero neto recibido y flujo esperado. El sistema muestra costo total y margen esperado conforme a la política del escenario. Cambiar plazo o tasa invalida el resultado anterior hasta recalcularlo.

La ejecutiva observa cuánto margen se cede si solicita una rebaja, qué intervención requiere y si una mejor tasa puede conseguirse mediante fondeo/plazo/costo de servicio diferentes. El software no inventa tasas de Credyt ni decide descuentos crediticios por su cuenta.

### 5.3 Un expediente que explica por qué se espera

Documentación, evaluación de riesgo, disponibilidad de fondos y firmas tienen estados independientes. El sistema identifica qué falta y quién puede resolverlo. Dos actividades pueden avanzar en paralelo si sus condiciones lo permiten; la simulación no omite la revisión documental o de riesgo por ser urgente.

La pantalla destaca la **siguiente acción permitida**, su evidencia requerida y el efecto de completarla. También permite demostrar un caso que no puede avanzar: falta firma, hay una restricción de riesgo o la cotización caducó.

### 5.4 Una decisión humana y capital comprobable

Un actor con permiso de aprobador registra una decisión simulada, razón, condiciones, versión e identidad. Esa decisión no prueba que haya caja ni documentos listos. Tesorería verifica disponibilidad por fecha y reserva recursos D6 sin duplicarlos.

Si dos expedientes compiten por una misma capacidad, ambos no pueden consumirla. La resolución debe preservar atomicidad, identidad de la reserva y recuperación segura ante fallos. Las pruebas técnicas necesarias quedan en G52–G54.

### 5.5 Una cartera que modifica la próxima oportunidad

El desembolso simulado crea el vínculo con exposición y calendario esperado. Un pago sintético se registra y aplica por reglas versionadas; un reverso corrige el remanente, conserva historia y evita duplicar recuperación.

El guion compara cobro puntual y atraso. La segunda variante cambia caja disponible, costos financieros y posibilidad de atender una nueva solicitud. Se puede rastrear cada diferencia hasta el evento y la hipótesis que la originó.

### 5.6 Una explicación ejecutiva y evidencia

La gerencia examina cuánto se colocó, qué se espera ganar, cuánto capital está expuesto, qué costos se incurrieron y qué recuperación ocurrió. No se mezclan devengo, expectativas y efectivo. El explicador determinístico responde por qué cambió un indicador, utilizando datos y versiones conocidos.

Una exportación autorizada contiene el escenario, reglas, entradas, eventos, resultados y limitaciones. No pretende ser una certificación, firma avanzada, auditoría legal ni cierre contable.

## 6. Arquitectura de capacidades y criterio de diferenciación

| Capacidad candidata | Alternativa existente | Aporte que FOI debe demostrar | Primera entrega | Éxito verificable |
|---|---|---|---|---|
| Señales y prospección | Directorios, Excel, CRM | Fuente y fecha conectadas con necesidad/producto/expediente | Señales D6; conectores reales después | Ninguna señal sin origen; no convierte necesidad/solvencia en hecho |
| Empresa y red | CRM/ERP | Mismos actores y obligaciones en riesgo, comercial y cartera | Red simple de empresas ficticias | Exposición consolidada sin doble conteo de un derecho |
| Cotización | Hoja financiera/ERP | Condiciones versionadas coherentes con expediente, capital y margen | Factoring; confirming compacto en B2 | Resultado exacto y diferencias explicadas |
| Originación | Workflow/CRM/LOS | Bloqueos específicos de producto y segregación de responsabilidades | Circuito completo D6 | No avanza un control pendiente; reaperturas conservan historia |
| Riesgo | Credit tools/modelos analíticos | Lectura financiera y límites conectados a operación y decisión | Reglas explicables, no score predictivo | Identifica restricción y evidencia; desconocido no significa aprobado |
| Capital | Tesorería/planillas/optimización | Restricciones por fecha ligadas a compromisos y recuperaciones | Dos escenarios de caja y asignación | No doble reserva, no caja ficticia, restricciones visibles |
| Cartera | ERP/collections | Aplicación/reversos ligados a exposición, liquidez y margen | Cobro normal, parcial y atraso D6 | Identidades de dinero y saldo reproducibles |
| Resultados | Power BI/SQL | Navegación causal por eventos y versiones, sin atribución causal empresarial inventada | Vistas útiles ligadas a tareas | Cada número muestra población, período, unidad y trazabilidad |
| IA asistida | Copilotos/RAG/workflow | Respuestas basadas en evidencia autorizada, herramientas acotadas y abstención | Explicador determinístico primero | No números inventados ni herramientas con efectos reales |
| Gobierno | IAM/DB/audit tools | Autorización y eventos consistentes en el circuito completo | Diseño/QA antes del runtime | Aislamiento, revocación y permisos comprobados por pruebas futuras |

Excel, Power BI, CRM, ERP y plataformas especializadas tienen capacidades de integración y automatización. No se plantea que sean incapaces de ejecutar estos trabajos. La prueba relevante es cuánto trabajo de integración, control y operación necesita una solución concreta y qué valor añade especializarla. El [benchmark](02-MARKET-AND-DISCOVERY.md) evita atribuir exclusividad a FOI.

No se construirá desde cero una infraestructura de identidad, mensajería, firma o visualización cuando sea razonable usar un proveedor o biblioteca. La lógica financiera, la coherencia de estados y la evidencia sí necesitan contratos propios.

## 7. Tres alternativas de alcance

Las estimaciones siguientes son **juicio de planificación D6**, no precios de proveedores ni una velocidad observada del equipo. Suponen un constructor principal con apoyo de revisión, desarrollo local con datos sintéticos, sin integración institucional, y disponibilidad de herramientas. Se recalibran después del primer recorrido construido y probado. Las dependencias de aprobación se suman al calendario.

| Alternativa | Contenido | Valor profesional/empresarial | Complejidad y riesgo | Esfuerzo orientativo |
|---|---|---|---|---|
| **A — Expediente de factoring conectado** | Comercial, cotización, pendientes, riesgo por reglas, límites/capital, cartera y margen para un producto | Permite defender un circuito completo; menor amplitud multiproducto | Menor superficie; riesgo de quedar demasiado estrecho para mostrar redes de proveedores | 120–190 h de trabajo base, más reserva de incertidumbre de 25% |
| **B — Factoring + confirming sobre un núcleo compartido** | A y un programa comprador/proveedores con dos flujos financieros explícitamente distintos | Muestra ingeniería de producto, red empresarial y reutilización; se entrega en dos etapas B1/B2 | Requiere evitar confundir pagador, financiado, recurso y límites; buen equilibrio si B1 se demuestra antes | 155–245 h base, más 25%; depende de contratos de B1 |
| **C — Plataforma multiproducto y conectores reales desde el inicio** | Factoring, confirming, ordering, capital, leasing, conectores, copilotos y optimizador completo | Mayor universo potencial, menor posibilidad de validación temprana | Amplía datos, seguridad, legal, UX y operación; depende de institución/proveedores | No estimable responsablemente con información actual; se espera sustancialmente mayor que B |

**Recomendación: B como dirección del primer producto, con B1 como primera entrega demostrable autónoma.** B1 implementaría un circuito completo de factoring, incluyendo pendientes, precio y capital; B2 añadiría confirming acotado sobre ese núcleo. B1 no espera a un catálogo completo, scraping, un optimizador sofisticado o un LLM. Si la prioridad absoluta del propietario es una demostración anterior, puede aceptar A y mantener B2 en roadmap sin desechar contratos comunes.

No se propone prometer una “plataforma integral de la financiera” dentro de ese primer esfuerzo. Tampoco es necesario que todas las áreas tengan una pantalla distinta. Ordering, crédito general, leasing, integraciones institucionales y modelos predictivos quedan diseñados a nivel de capacidad y se priorizan después de validar utilidad.

### Descomposición que fundamenta las bandas

| Paquete | A / B1 base | Ampliación B2 |
|---|---:|---:|
| Producto, contratos y diseño preciso | 14–22 h | 5–8 h |
| Fundación local, identidad y datos D6 | 16–24 h | 4–7 h |
| Motor financiero y cotización | 16–24 h | 7–11 h |
| Originación, tareas y decisiones simuladas | 18–28 h | 5–8 h |
| Límites, capital, cartera y conciliación | 18–30 h | 5–8 h |
| Integración UX y accesibilidad | 16–24 h | 4–6 h |
| QA independiente y correcciones | 16–28 h | 4–6 h |
| Guion y evidencia de demostración | 6–10 h | 1 h |
| **Total base** | **120–190 h** | **35–55 h** |

La reserva de 25% cubre incertidumbre de integración/defectos, no elimina dependencias bloqueantes. B sería aproximadamente 194–306 horas incluyendo esa reserva. A 20 horas efectivas por semana, equivale aritméticamente a unas 10–16 semanas; a 35 horas, unas 6–9. No es fecha de compromiso. No se conoce aún la disponibilidad semanal ni la velocidad de Dante con esta base; G53 debe aportar medición antes de fijar una fecha externa. El costo de tiempo se estima como horas por valor horario elegido por el propietario; el gasto tecnológico requiere cotización vigente en G55. Este documento no contrata ni presupone planes gratuitos suficientes.

## 8. Alcance del incremento recomendado

### B1 — circuito de factoring

- Un espacio de demostración D6, moneda CLP, calendario y cortes explícitos.
- Empresas ficticias con distintos roles; al menos una empresa ancla y dos proveedores para exponer concentración.
- Oportunidades y necesidades sintéticas trazables; no extracción ni contacto comercial real.
- Cotización versionada con costo total, margen y sensibilidad a plazo/tasa.
- Expediente con tareas documentales, firmas simuladas, riesgo, límites y fondeo separados.
- Decisión humana simulada con permiso y evidencia.
- Reserva y desembolso exclusivamente sintéticos; historial persistente de simulación **como cambio candidato al antiguo DRAFT efímero**, pendiente de aprobación y contrato G52.
- Cartera con vencimiento, pago puntual, parcial, mora y reverso; conciliación y efecto sobre caja.
- Vistas por responsabilidad, explicación determinística y exportación mínima autorizada.
- Casos negativos e independencia de QA.

### B2 — confirming compacto

- Un comprador ancla y proveedores ficticios; obligación aprobada en un programa D6.
- Distinción entre programa de pagos y financiamiento/anticipo opcional.
- Roles, precio, plazo, recurso, límite y flujo contractual explícitos.
- Comparación con factoring solo cuando la necesidad y elegibilidad permitan alternativas razonables; no igualar ambos negocios.
- Impacto consolidado sobre pagador/grupo, fondeo y cartera, sin duplicar una factura.
- Reutilización de expediente, reglas, eventos, datos, autorización y motor, extendidos mediante versión.

### Fuera del primer incremento

No se incluyen SII/RES/ChileCompra en vivo, KYC/DTE/cesión legal, proveedores de firma, WhatsApp/correo/telefonía, banca/SFA, créditos reales, importación de expedientes privados, multiempresa productiva, multi-moneda, contabilidad legal completa, scoring estadístico entrenado, RAG real o asistentes con autonomía financiera. Su exclusión del primer incremento no los elimina de la visión futura.

## 9. Criterios de aceptación candidatos del producto

Estos criterios orientan G51; PE-01 deberá convertirlos en historias y trazas financieras/UX/datos/seguridad identificadas. Su presencia aquí no congela el contrato.

| ID | Prueba demostrativa esperada | Resultado que debe verse |
|---|---|---|
| SR-AC01 | Abrir una oportunidad D6 | Fuente, fecha, necesidad no confirmada/confirmada y siguiente acción humana diferenciadas |
| SR-AC02 | Revisar empresa y deudor | Identidades/relaciones y exposición consistentes; ausencia de datos explícita |
| SR-AC03 | Cotizar y cambiar tasa/plazo | Recalcula versión, costo total y margen; retira resultado anterior; no transforma tasa mensual en anual sin base |
| SR-AC04 | Consultar monto factible | Separa límite de cliente/deudor/grupo, fondeo y caja temporal; explica restricción activa |
| SR-AC05 | Solicitar urgencia con firma pendiente | Urgencia no elimina control; responsable y causa de espera visibles |
| SR-AC06 | Evaluación financiera incompleta | N/D/pendiente y evidencia faltante; no se autocompleta solvencia |
| SR-AC07 | Aprobar desde rol no autorizado | Denegación en servidor; sin efectos sobre estado/capital ni fuga de información |
| SR-AC08 | Dos reservas para capacidad insuficiente | No hay doble utilización; resultado consistente aun con reintentos |
| SR-AC09 | Desembolso simulado con requisito vencido | Revalida y bloquea; deja motivo auditable sin ejecutar dinero real |
| SR-AC10 | Cobrar parcial y revertir | Saldo, aplicación y remanente exactos; eventos anteriores preservados |
| SR-AC11 | Retrasar recuperación | Cambian caja/costo/posibilidad de siguiente colocación conforme al calendario; no pérdida de principal ficticia |
| SR-AC12 | Navegar rentabilidad | Volumen, ingresos, margen, utilidad y caja separados; desglose reproducible |
| SR-AC13 | Consultar confirming B2 | Comprador/proveedor/financiado y exposición correctos; no doble financiamiento del mismo derecho |
| SR-AC14 | Exportar y reabrir evidencia | Contexto, versión, importes e integridad descriptiva suficientes; límites y autorización vigentes |
| SR-AC15 | Revocar y repetir consulta/export | La protección respeta el contrato temporal aprobado; tests reales documentan límites, carreras y bytes emitidos |
| SR-AC16 | Completar flujo con teclado/lectura asistida | Orden, foco, errores, tablas y unidades comprensibles; objetivo WCAG2.2AA, no conformidad declarada aquí |
| SR-AC17 | Preguntar al explicador por un dato no disponible | Abstención con razón; no inventa monto, tasa, política ni autoridad |
| SR-AC18 | Defender la demo sin asistencia | Dante reconstruye un cálculo, explica un bloqueo y justifica una decisión técnica y una limitación |

Los umbrales de desempeño y éxito empresarial se fijan después de disponer de mediciones comparables. Se pueden definir objetivos de laboratorio para tareas sintéticas, pero no presentarlos como reducción real de tiempo o incremento de ventas.

## 10. Guion profesional y evidencia personal

Una demostración de 10–15 minutos puede seguir un caso continuo:

1. Mostrar una oportunidad y su límite de evidencia.
2. Explicar empresa/deudor y la necesidad de liquidez.
3. Comparar cotización original con una rebaja de tasa o cambio de plazo y explicar el efecto económico.
4. Mostrar una firma pendiente, identificar la siguiente acción y reconocer por qué aún no se promete desembolso.
5. Resolver condiciones en la simulación y registrar una decisión humana.
6. Contrastar monto solicitado con límites y caja; mostrar qué bloquea una segunda operación.
7. Ejecutar escenarios sintéticos de cobro puntual/atraso y conciliar.
8. Cerrar con margen, exposición, evidencia y una limitación institucional.

La defensa técnica debe incluir un error deliberado: duplicación de evento, cambio de versión, permiso insuficiente o pago reversado. El candidato demuestra por qué el sistema rechaza un resultado aparentemente cómodo.

Antes de utilizarlo en entrevistas: aplicación reproducible, datos rotulados, recorrido ensayado, tests identificados y autoría/asistencia explicada. Una presentación o este dossier permiten conversar sobre el diseño, pero no afirmar que el software ya funciona.

## 11. Decisiones preparadas para Dante

| ID | Decisión solicitada al cerrar la fase A | Recomendación PE-00 |
|---|---|---|
| **SR-D01** | Adoptar visión V2 centrada en rapidez, tasas y líneas conectadas con riesgo/recuperación | Sí, como dirección; Credyt solo referencia independiente |
| **SR-D02** | Elegir A, B por etapas o C como primer alcance | B por etapas, con B1 demostrable antes de B2; A si se prioriza una entrega anterior |
| **SR-D03** | Mantener D6 y autorizar en el futuro producto comandos de simulación/persistencia aislada, superando el DRAFT efímero de M01 | Sí como requisito candidato; implementación únicamente tras G52 |
| **SR-D04** | Mantener IA por etapas y explicador determinístico inicial | Sí; una primera función LLM se evalúa y autoriza después, con corpus y tests propios |
| **SR-D05** | Registrar la revisión de alcance G50 y preparar G51 sobre nuevos contratos, sin aceptar automáticamente el paquete anterior | Sí; revisión de gates de 05, QA independiente y decisión explícita posterior |

Aceptar estas decisiones estratégicas no equivale a aceptar los 18 criterios como contrato técnico final, a aprobar todos los módulos futuros ni a permitir código, Figma, merge o infraestructura. La siguiente entrega contractual debe estar vinculada al SHA concreto que se someta a G51.

