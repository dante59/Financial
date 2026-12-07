# SR001-PE01-MARKET — Mercado, crecimiento comercial y discovery
## FOI-STRATEGIC-REFOUNDATION-001 · insumo de PE-01 para PE-00

**Versión:** 1.0-CANDIDATE. **Fecha de consulta:** 7 de diciembre de 2026, America/Santiago.  
**Estado:** DOCUMENTED / OWNER_DECISION_PENDING. **Unidad:** SR001-PE01-MARKET.  
**Autoridad:** [mandato registrado por PE-00](https://github.com/dante59/Financial/issues/1#issuecomment-7485773907).  
**BASE_SHA:** `187fcc4ea6dc274d2a9870cc0c02aff51816befd`.  
**Lectura externa solamente:** no escritura GitHub por este ejecutor, acceso autenticado a empresas, adquisición de microdatos, contactos, aplicación, infraestructura ni operaciones. PE-00 integra y publica su paquete documental. G51 permanece pendiente.

## 1. Conclusión y decisión de producto recomendada

FOI puede tener una propuesta convincente como **espacio de trabajo para convertir oportunidades de financiamiento en operaciones controladas y recuperar el capital para volver a colocarlo**. El ejecutivo debería poder responder, para una empresa y una necesidad concreta: qué producto encaja, qué información falta, quién debe actuar, qué impide prometer una fecha, qué capital consume y qué margen esperado deja la operación. Gerencia debería poder rastrear esas respuestas hasta sus supuestos y eventos.

La primera demostración debería conectar un caso completo de factoring con un programa pequeño de confirming. La búsqueda comercial inicial se representa con señales y empresas sintéticas que conservan la estructura de fuentes públicas reales. Ordering, líneas de proveedores y capital de trabajo quedan en el catálogo conceptual y en rutas futuras; incluirlos como operaciones completas en el primer incremento aumentaría considerablemente el trabajo de contratos, riesgos y pruebas.

Esta recomendación es una inferencia de producto. No prueba demanda, superioridad frente a software institucional, ahorro ni aumento de ingresos. Su hipótesis central es que la visibilidad compartida y la gestión de dependencias pueden reducir pérdidas de continuidad entre comercial, riesgo, formalización y tesorería. Requiere validación con usuarios y comparación con las herramientas que realmente utilizan.

Un hallazgo cambia la respuesta a «cómo consigo una lista de empresas»: **SII ofrece tanto estadísticas agregadas como nóminas individuales de personas jurídicas**. Son fuentes distintas. Una nómina pública puede ayudar a identificar empresas y segmentarlas; no acredita necesidad de financiamiento ni acceso permitido a personas de contacto. El archivo específico, sus condiciones, calidad y finalidad deben auditarse antes de una integración. [S08–S10]

### 1.1 Observación adicional del propietario: rapidez, tasas y líneas

**H-CREDYT-02 — OBSERVACION_INFORMAL_REPORTADA.** Durante esta unidad el propietario transmitió que su pareja identifica «rapidez, tasas y líneas» como aspectos que afectan a la empresa. No constituye medición institucional, diagnóstico verificado ni autorización para recoger datos internos. Refina el discovery y la propuesta de valor candidata:

| Eje | Pregunta prioritaria, sin antecedentes confidenciales | Respuesta que la demo debería poder explicar |
|---|---|---|
| Rapidez | ¿La demora percibida está en cotizar, completar antecedentes, aprobar, firmar o recibir efectivamente los fondos? | Tiempo desde solicitud y desde expediente completo, espera/trabajo, responsable y bloqueo; promesa diferenciada de desembolso |
| Tasas | ¿La dificultad es comprender la tasa, comparar comisiones y costo total o conseguir una condición comercial competitiva? | Monto líquido, costo total y flujos comparables; sensibilidad de margen frente a precio, fondeo y riesgo |
| Líneas | ¿Falta cupo del cliente, del deudor/pagador, de un programa, o fondeo/capital de la propia financiera? | Cupo y disponibilidad por fecha con su responsable, exposición y condiciones; nunca una sola cifra indiferenciada |

Reducir una tasa no aumenta automáticamente la rentabilidad. Ampliar una línea no crea liquidez ni demanda solvente. Acelerar una etapa no garantiza el mismo efecto sobre el tiempo completo. La hipótesis conjunta es coordinar las tres dimensiones y mostrar sus restricciones; el significado exacto de «líneas» sigue pendiente.

## 2. Recuperación y delta frente a la investigación existente

| Artefacto leído | Ref y blob | Reutilización |
|---|---|---|
| FOI V2.1, AGENTS, STATE y plan OLA5 | BASE_SHA; copia recuperada por PE-00 | D1–D7, fuentes, separación dato/hipótesis, gates y roles |
| R01-A / XEP-RESEARCH-001 | BASE_SHA; `ba0a274ccf01836d1d2d463246baa9ccbac9cd30` | HISTORICAL_REFERENCE: ficha parcial de Xepelin, fuentes originales incompletas |
| R01-B / XEP-RESEARCH-002 | BASE_SHA; `ca7539a5796498723bbdd9823b2b103b4ed00f7c` | REUSE_WITH_ADAPTATION: canvas conceptual, no datos internos observados |
| R12 / XEP-RESEARCH-027 | BASE_SHA; `1e72b5e886d0f8a7f976ccfd64cba544d2f2e28d` | EXTEND: catálogo de datos, reservas de adquisición/licencia y transferibilidad |
| R04-B / XEP-RESEARCH-010 §§15–16 y BASELINE addendum R04-B | BASE_SHA; blob del informe `cfca27882e0a559068e9ed04afa92514827b1392` | REUSE_WITH_ADAPTATION: FOI-COM-FUNNEL-001 ya conecta etapas comerciales, contribución, demanda, capital y fondeo |
| PE-01 síntesis M01 | `c9ed1788c33a2380c5b5e138da413b8d64af17ce`; blob `f7620a1460b48cec8aaaf1741f063e1299c26389` | REUSE_WITH_ADAPTATION: requisitos verificables y distinción demo/validación |
| SA-PE-01 usuarios/JTBD | `ba27110735766f10b4275a851494bde2893200db` | EXTEND: incorporar ejecutivo y red empresarial a los perfiles históricos |

Las fichas históricas no permiten afirmar que se recuperaron ocho originales íntegros. Este trabajo verifica únicamente brechas relevantes: Credyt como caso de referencia, catálogo público actual por país, acceso potencial a datos empresariales y propuesta comercial. No reejecuta laboratorios ni modifica sus resultados. Las fuentes financieras genéricas y los contratos de dinero, exposición y conciliación siguen en PE-02/PE-03/PE-05; el presente documento define la entrada comercial y sus condiciones de uso.

D1 mantiene el significado histórico de información pública de Xepelin. Las declaraciones de otras empresas se registran como **D4 / CORPORATE_PUBLIC_CLAIM** con emisor; no se amplía silenciosamente D1. Datos oficiales: D2. Diseños y demostraciones: D6. Inferencias: D5 si se derivan de evidencia identificada, siempre con supuesto. Procesos internos, conversiones, costos comerciales y demanda de Credyt: D7.

El funnel comercial se reutiliza de [R04-B §15](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/XEP-RESEARCH-010.md): cohorte D6 madura de 200 leads y 54 frente a 70 operaciones hipotéticas. No es una tasa de conversión de Credyt ni un pronóstico de FOI. Su utilidad es preservar denominadores, distinguir leads/solicitudes/operaciones y exigir demanda, capital, fondeo y capacidad antes de atribuir beneficios. La nueva especificación añade procedencia de señales, identidad empresarial y adaptación al journey; no vuelve a crear ni suma aquel modelo a otro caso económico sin conciliación.

## 3. Benchmark primario: hechos observables y límites

Las páginas comerciales informan qué se anuncia, no demuestran el funcionamiento interno, el cumplimiento de cada promesa ni los resultados de sus clientes.

| Referente | Oferta o capacidad pública observada | Modelo de experiencia visible | Aprendizaje candidato para FOI | Lo que no se verificó |
|---|---|---|---|---|
| Credyt Chile | Factoring, confirming/pronto pago y capital de trabajo; leasing se menciona en la presentación | Cercanía a pymes; confirming orientado a pagadores grandes y sus proveedores; enlace «Cliente Online» y canal WhatsApp | Diseñar ejecutivo + pagador + proveedor; comprobar el sistema existente antes de proponer reemplazo | Flujo interno, integraciones, cartera, fondeo, SLA reales, costos, tasas y pérdidas comerciales [S01] |
| Xepelin Chile | Adelanto de facturas, capital de trabajo, financiamiento de pagos y convenio para proveedores | Plataforma digital, evaluación previa y formalización; atención y canal de soporte | Mostrar costos y condiciones antes de aceptar y mantener continuidad hasta formalización | Eficacia del scoring, conversiones, tasas de mora y cumplimiento de tiempos publicados [S02–S04] |
| Tanner Banco Digital | Crédito comercial, factoring, confirming, leasing, comercio exterior y mesa de dinero | Oferta bancaria empresarial y asesoría; modalidades diferenciadas de confirming | Separar producto, obligación y fuente de fondeo; evitar un flujo idéntico para todo | Costos unitarios, arquitectura y condiciones concretas de elegibilidad [S05–S07] |
| Eurocapital | Factoring, confirming, leasing y otras soluciones de capital | Propuesta de rapidez con evaluación de ejecutivo; programas para proveedores | Un ejecutivo sigue siendo parte del proceso digital; estudiar perímetros y cartera antes de comparar escala | Resultados de SLA, políticas privadas y causalidad del crecimiento [S11–S14] |
| SAP Taulia | SCF, receivables finance, descuento dinámico, integración ERP y programas de fondeo | Plataforma especializada conectada con compradores, proveedores y financiadores | La integración y el fondeo múltiple ya existen en el mercado; FOI debe justificar su contexto y alcance | Precio total, disponibilidad de una configuración local, contrato y esfuerzo de integración [S15] |

### 3.1 Reservas concretas del benchmark

**Credyt.** La búsqueda específica de ordering en su dominio no entregó una descripción verificable. Se conserva como observación del propietario y producto sectorial candidato, no como oferta confirmada. Tampoco se evaluó el portal de clientes: observar un enlace no acredita sus funcionalidades. Las afirmaciones comerciales sobre reducción de deuda o eliminación de riesgo no se convierten en reglas contables o jurídicas universales. [S01]

**Xepelin.** La portada consultada comunica evaluación de hasta 24 horas y giro condicionado; el centro de ayuda menciona menos de 48 horas. Se registra la divergencia de páginas, sin promediar ni elegir una como SLA probado. La oferta depende del país. El convenio de proveedores y la extensión de pago del comprador deben distinguirse en el contrato, aunque compartan términos comerciales. [S02–S04]

**Tanner.** CMF publicó autorización de funcionamiento de Tanner Banco Digital el 6 de febrero de 2025. Esto aporta contexto institucional y no convierte a cualquier empresa de factoring en banco. El catálogo actual se consultó en el sitio del banco; no se presume que todas las entidades del grupo, sus carteras y productos tengan el mismo perímetro. [S05–S07]

**Eurocapital.** El sitio incluye un repositorio de reportes integrados y páginas por producto. Sus tiempos de liquidez son promesas comerciales condicionadas, no una medición comparable con Credyt. El reporte de 2025 es una fuente candidata para análisis de fondeo y cartera por perímetro, sin actualizar aquí los modelos históricos ni importar cifras a FOI como datos propios. [S11–S14]

**Crecimiento.** BBVA comunicó el 9 de junio de 2025 un acuerdo de financiamiento de MXN 300 millones con Xepelin para México. Es evidencia de una relación de fondeo y alianza; no de ingresos equivalentes, disposición total de la línea ni efecto causal aislado de tecnología. Para explicar crecimiento se necesitan, además, cohortes comerciales, capital, fondeo disponible y utilizado, pérdidas, distribución, alianzas y ejecución. [S16]

### 3.2 Matriz de evaluación que evita conclusiones falsas

Para cada referencia se conservará una ficha con país, entidad jurídica, producto, fuente y fecha. Los campos **NO_OBSERVADO** no reciben puntaje cero: ausencia de información pública no es ausencia de capacidad.

La futura comparación operativa debe fijar:

- Inicio y fin del reloj de originación, si incluye espera del cliente y horario de corte.
- Producto, monto, plazo, segmento, antigüedad del cliente y documentación completa.
- Proporción aprobada, rechazada, desistida y pendiente; los casos pendientes no desaparecen del denominador.
- Disponibilidad efectiva de fondos y fecha de liquidación.
- Costo total del cliente, ingresos del financiador y margen después de fondeo/riesgo/servicio.
- Riesgo y concentración asumidos para conseguir ese tiempo o volumen.
- Fuente, muestra, autorización y posibilidad de auditoría.

No existe en este insumo una clasificación del «mejor factor» ni un ranking de calidad operativa.

## 4. Inteligencia comercial: fuentes que sí conviene distinguir

### 4.1 Catálogo de adquisición candidato

**Estado común:** metadatos/páginas consultados; ningún archivo masivo adquirido, licencia exhaustiva aprobada ni conector implementado. “Público” no significa que cualquier reutilización o contacto sea permisible.

| Fuente | Granularidad y cobertura | Actualización observada | Acceso, condiciones y calidad | Uso candidato y limitación |
|---|---|---|---|---|
| SII, estadísticas de empresas | Agregados por región, actividad y tamaño; no cartera individual | Catálogo informa octubre de 2026 y años comerciales hasta 2025 | Formatos de texto; revisar metodología, supresión y fecha del archivo | Estimar distribución de segmentos, nunca generar nombres desde totales [S08] |
| SII, nóminas de personas jurídicas | Registros de personas jurídicas y empresas; actividades, razón social, tramos y territorio según archivo | Página reciente anuncia noviembre de 2026; convive una nota antigua de actualización | TXT enlazados; clasificación tributaria, rectificaciones y domicilio de casa matriz limitan interpretación; archivo concreto sin auditar | Identificación empresarial y segmentación. No estados financieros, necesidades, aprobación ni teléfonos [S09–S10] |
| RES, búsqueda de actuaciones | Empresas constituidas o migradas al RES; búsqueda por razón social, RUT o fechas | Portal consultado; no SLA de actualización comprobado | Consulta sin inicio de sesión; no se probó descarga masiva ni derecho de scraping | Corroborar un hecho registral puntual. No universo completo de empresas chilenas [S17] |
| RES, indicadores | Constituciones por territorio/tipo y período | Página muestra corte octubre de 2026 | Presenta descarga; contenido del archivo no obtenido | Contexto de entrada empresarial; constituida no equivale a activa ni solvente [S18] |
| ChileCompra, datos abiertos | Compradores, proveedores, licitaciones, órdenes y contratos dentro del sistema | Portal declara actualización 30/11/2026 | Distingue datos íntegros/autodeclarados y procesados mensuales; no mezclar sus montos | Señales de contrato y redes comprador–proveedor, sujetas a calidad y finalidad [S19–S20] |
| API Mercado Público | Consultas de licitaciones/órdenes por fecha, código, estado y proveedor/organismo | Documentación consultada; no disponibilidad medida | Requiere ticket solicitado; sin ticket usado ni credencial creada; límites/costo operativo por verificar | Integración futura. La OC no demuestra factura emitida, recepción conforme ni cesión elegible [S21] |
| Cochilco, ODEPA, Sernapesca | Proyectos o agregados sectoriales y regionales, según publicación | Catálogos ofrecen reportes recientes; cada versión necesita corte propio | Acceso público a informes; derechos y extracción archivo a archivo pendientes | Orientar hipótesis territoriales; no reemplazan la identificación de una empresa ni su evaluación [S22–S24] |
| Gremios/directorios empresariales | Socios o empresas según proveedor | Depende de cada directorio | No se seleccionó uno ni se adquirieron derechos; no asumir licencia de extracción | Fuente futura si contrato/finalidad/calidad justifican el costo |
| CRM institucional | Contactos, acuerdos y actividad de la propia entidad | Desconocida | Futuro acuerdo institucional, permisos y minimización | Mejor fuente futura de intención y relación; no accesible en esta fase |

La presencia de una página que ofrece nóminas permite proponer su evaluación. No acredita que se hayan descargado los datos ni que se pueda publicar una base enriquecida. El diseño inicial debe permitir demostrar toda la funcionalidad con D6.

### 4.2 Contrato de fuente previo a integrar

Cada fuente tendrá `source_id`, editor, URL, versión/fecha, fecha de consulta, nivel D1–D7, país, perímetro, granularidad, campos permitidos, licencia/condiciones comprobadas, finalidad, retención, responsable y costo conocido o D7. El archivo adquirido tendrá checksum, tamaño, filas, schema y evidencia de lectura. La clave de acceso se guarda fuera del catálogo público.

La ingesta futura verificará duplicados, cambios de razón social, códigos de actividad, calidad de fechas, estado de registros, moneda, cancelaciones y reversos. Las actualizaciones producirán nuevas versiones; no borrarán la señal original que originó una decisión. Si un dato se corrige, la oportunidad debe explicar la corrección y su efecto.

**Primer conjunto autorizable más adelante:** una muestra pequeña de entidades jurídicas y hechos contractuales no sensibles, con columnas minimizadas y términos verificados. Ningún enriquecimiento de teléfonos personales, socios identificados o datos privados es necesario para la demostración.

## 5. Segmentación territorial e industrial como hipótesis verificables

Cochilco mantiene una cartera de proyectos mineros y ODEPA ofrece fichas regionales; Sernapesca publica tablas por región y actividad. Sirven para orientar investigación sectorial. No cuantifican por sí solos demanda financiable, mercados disponibles para FOI o probabilidades de pago. [S22–S24]

| Segmento candidato | Señal investigable | Necesidad a contrastar con la empresa | Riesgo o reserva a mostrar |
|---|---|---|---|
| Proveedores de minería del norte | Contrato, proyecto publicado, servicio de mantención | Financiar factura o ejecución de orden | Concentración en ancla, aceptación del servicio y ejecución |
| Agroindustria del centro y sur | Calendario productivo, exportación, contrato | Desfase estacional, insumos y venta a plazo | Estacionalidad, precio, clima, elegibilidad de documento |
| Acuicultura y proveedores del sur | Actividad sectorial, contrato de suministro | Capital para insumos, servicios y ciclo de cobro | Concentración, riesgos biológicos/operativos y plazo |
| Construcción e infraestructura | Licitación/adjudicación/avance | Materiales, subcontratos y estados de pago | Retenciones, controversias y condiciones de aceptación |
| Transporte y logística | Nuevo contrato, ampliación de flota o rutas | Combustible, nómina, facturas o activo | Márgenes, concentración y plazos de liquidación |
| Comercio y distribución | Órdenes, inventario y temporada | Compra de mercadería y cuentas por cobrar | Rotación, devoluciones y obsolescencia |
| Manufactura | Órdenes de producción y contratos | Materias primas hasta entrega y cobro | Riesgo de ejecución, calidad y concentración |
| Exportación | Contrato/embarque y mercado de destino | Preembarque o receivable elegible | Divisa, país, documentación y cobro transfronterizo |
| Energía | Proyecto y cadena de contratistas | Ejecución y capital de proveedores | Hitos, permisos, contrapartes y concentración |
| Servicios empresariales | Contrato recurrente o adjudicación | Desfase de remuneraciones y pagos | Acta de conformidad, cancelación y concentración |
| Contratistas/subcontratistas | Relación con empresa ancla corroborada | Factoring o programa de proveedores | Cadena contractual y dependencia del pagador |

Estos segmentos no constituyen recomendación de crédito ni una lista de prospectos listos para llamar. Se priorizan por disponibilidad de evidencia y capacidad de construir una historia financiera comprensible, no por afirmar que un sector siempre paga mejor.

El prototipo candidato puede usar dos territorios ficticios y tres sectores, manteniendo etiquetas D6. Mostrar todo Chile en un mapa aporta poco si no existe un paso verificable desde la señal hasta la necesidad y el expediente.

## 6. Motor de oportunidades y Customer 360

### 6.1 Separar cinco objetos de negocio

1. **Entidad:** persona jurídica identificada; sus atributos no implican elegibilidad.
2. **Señal:** hecho o indicio fechado, con fuente y nivel de incertidumbre.
3. **Oportunidad:** hipótesis de necesidad asignada a un ejecutivo, con siguiente acción.
4. **Solicitud:** necesidad declarada por un cliente, producto/monto/plazo y expediente.
5. **Operación:** contrato y decisiones posteriores, únicamente simulados en la demo.

No se crea automáticamente un cliente aprobado a partir de un registro SII o una adjudicación. La transición requiere decisión humana y evidencia acorde a la finalidad.

### 6.2 Campos mínimos propuestos

Una oportunidad incluye ID, entidad, señal origen, versión de fuente, fecha de hecho, fecha de observación, sector, territorio, producto candidato, explicación, incertidumbre, responsable, etapa, vencimiento de la oportunidad, próxima acción y razón de cierre. La intención puede ser **NO_CONFIRMADA**, **CONFIRMADA_POR_CLIENTE** o **DESCARTADA**, sin mezclarla con estado de riesgo.

La ficha empresarial agrupa relaciones tipadas: compra a, vende a, paga a, garantiza a y pertenece a un grupo, cada una con evidencia y fechas de vigencia. Se prohíbe inferir propiedad, garantía o solvencia por similitud de nombre, domicilio o mera conexión. El grafo es inicialmente una vista sobre relaciones controladas; no exige una base de grafos ni un algoritmo de riesgo.

**Customer 360 no significa acceso universal.** Comercial ve seguimiento y motivos de pendiente permitidos; riesgo conserva independencia y acceso a sus antecedentes; tesorería ve compromisos y disponibilidad; gerencia ve agregados y puede rastrear evidencia según rol. El acceso debe definirse por necesidad, no por visibilidad automática de toda la empresa.

### 6.3 Priorización explicable, sin score crediticio encubierto

El primer motor debería filtrar y ordenar por dimensiones separadas:

- Ajuste comercial a producto/segmento declarado.
- Calidad y vigencia de la señal.
- Urgencia informada por el cliente.
- Preparación del expediente.
- Próxima acción y dependencia.
- Restricciones de capacidad y disponibilidad comunicadas por las áreas autorizadas.

La información de riesgo entra como condición o estado, no como puntaje inventado por marketing. No se entrenan probabilidades de conversión con muestras sintéticas ni se atribuye probabilidad de mora a una empresa real. Un orden de atención puede cambiar sin alterar un límite de crédito.

### 6.4 Caso de red sintética para entrevista

Una empresa ancla ficticia compra insumos a dos proveedores D6. Uno necesita adelantar una factura ya emitida; el otro todavía debe fabricar un pedido. El sistema reconoce dos etapas económicas diferentes: la primera admite analizar factoring o pronto pago dentro de un programa autorizado; la segunda exige un contrato de financiamiento de ejecución distinto y no se convierte artificialmente en factura.

La ficha del ancla reúne exposición y vencimientos de los casos, evitando sumar la misma obligación varias veces cuando aparece desde comercial, proveedor y cartera. El ejecutivo ve una oportunidad de programa para proveedores, pero no activa un convenio ni extiende crédito automáticamente. La demostración debe permitir explicar por qué una operación queda bloqueada aunque comercialmente sea atractiva.

## 7. Espacio comercial: trabajo humano con continuidad operativa

La propuesta de interfaz es una bandeja de trabajo, una ficha de empresa y un expediente conectado. Los indicadores acompañan el trabajo; cada alerta permite identificar una acción válida, responsable y evidencia.

| Necesidad del ejecutivo | Comportamiento candidato | Evidencia de aceptación |
|---|---|---|
| Recordar seguimiento | Próxima acción, fecha y responsable por oportunidad | Una oportunidad abierta no queda sin siguiente acción salvo motivo explícito |
| Responder «¿qué falta?» | Lista de requisitos y dependencias por producto | Distingue recibido, vigente, validado, rechazado y no requerido |
| Saber si puede prometer hoy | Hora requerida por cliente, corte, evaluación y fondos pendientes | No presenta fecha comprometida como aprobada si falta un gate |
| Solicitud urgente | Prioridad solicitada con motivo; visualización de cola y bloqueos | Prioridad no salta riesgo, firmas o capital |
| Evitar doble captura | Reutilización autorizada de datos con versión y alcance | Cambiar un antecedente invalida decisiones dependientes según contrato |
| Preparar llamada/reunión | Resumen de situación y preguntas abiertas | Muestra hechos separados de hipótesis; sin contacto automático |
| Comprender pérdida | Motivo normalizado + nota opcional sanitizada | Distingue rechazo, desistimiento, competidor, demora y falta de fondeo |
| Venta cruzada | Sugerencia explicada de otra necesidad o programa | No genera oferta vinculante ni interpreta relación como elegibilidad |

Teléfono, visitas, correo y WhatsApp pueden mantenerse como canales preferidos por el cliente. En esta fase sólo se especifica cómo registrar un resumen autorizado y una próxima acción. Cualquier integración posterior necesita acuerdo institucional, permisos, retención y tratamiento de mensajes. No se graban llamadas, sincronizan agendas ni envían recordatorios reales en la demostración actual.

Un incentivo mal elegido puede perjudicar el sistema. Medir al ejecutivo únicamente por volumen solicitado o financiado fomenta descuentos excesivos y selección de casos con alta probabilidad de rechazo. El tablero candidato debe mostrar conversión por etapa, tiempo de respuesta, causas de espera, calidad del expediente y margen de contribución ajustado por los criterios de PE-02, sin atribuir al ejecutivo decisiones de riesgo que no controla.

## 8. Diferenciación frente a herramientas existentes

Excel puede importar, transformar y combinar datos mediante Power Query. Power BI puede activar flujos de Power Automate y mostrar aplicaciones Power Apps. Dynamics 365 Sales organiza leads y oportunidades. Plataformas SCF como Taulia ya ofrecen capacidades especializadas de integración y financiamiento. Por tanto, “tener alertas”, “usar IA” o “unir datos” no demuestra una ventaja exclusiva. [S15, S25–S28]

| Alternativa | Uso razonable en FOI o una institución | Diferencia candidata que FOI debe demostrar | Decisión construir/integrar |
|---|---|---|---|
| Excel / modelos financieros | Análisis individual, reconciliación independiente, escenarios | Contratos versionados compartidos, permisos y estados consistentes en un recorrido multiusuario | Mantener como instrumento de contraste; no reconstruir hoja de cálculo genérica |
| Power BI / analítica | Reporte gerencial, exploración y consumo de datos | Continuidad del expediente y sus decisiones hasta recuperación, con evidencia financiera común | Integración futura si el cliente ya posee ecosistema y licencias |
| CRM comercial | Contactos, agenda, pipeline, comunicaciones | Restricciones de producto financiero, exposición, firma, fondeo y transición a cartera | Evaluar extensión del CRM antes de sustituirlo |
| ERP / core de financiamiento | Contratos, contabilidad, cartera y liquidación institucional | Capa de orquestación y diagnóstico que explique bloqueos e impacto transversal | No proponer reemplazo sin conocer sistema y costos de migración |
| Workflow / automatización | Asignación y dependencias | Semántica financiera exacta, permisos y decisiones justificadas | Reutilizar un motor si reduce costo y conserva control |
| SCF especializado | Programas compradores–proveedores y fondeadores | Demostración adaptada a contexto local y necesidades no cubiertas; por validar | Benchmark de capacidad; no prometer equivalencia con suite consolidada |
| Copiloto general | Consulta y redacción | Respuestas basadas en contexto autorizado, herramientas acotadas y cálculos determinísticos | IA posterior evaluada; no generar una decisión crediticia autónoma |

Cada capacidad candidata tendrá usuario, problema, alternativa actual, costo de cambio, datos, valor potencial, riesgo, prueba de éxito y dueño. Si la alternativa existente satisface el trabajo a menor costo y riesgo, integrar es una decisión de ingeniería válida.

La demostración defendible es mostrar que modificar un hecho material cambia correctamente las decisiones dependientes: por ejemplo, una recuperación tardía cambia la liquidez disponible; esa disponibilidad condiciona otra operación y actualiza el margen esperado con costo de fondeo adicional. Esto exige un contrato coherente; no se acredita con una pantalla atractiva.

## 9. Discovery voluntario y no confidencial

### 9.1 Introducción propuesta para conversación informal

“Estoy diseñando un caso independiente con empresas y operaciones ficticias. Me sirve entender problemas generales del trabajo comercial y la coordinación. Puedes omitir cualquier pregunta. No necesito nombres, RUT, clientes, documentos, montos/tasas internas, pantallas, credenciales ni políticas confidenciales. Tus observaciones no se presentarán como diagnóstico oficial de tu empleador.”

La conversación la realiza el propietario si la persona acepta; este mandato no autoriza contactar a nadie. No se graba ni publica la respuesta textual por defecto. Se retienen sólo notas generales sanitizadas con consentimiento para ese uso.

### 9.2 Veintidós preguntas

1. ¿Qué resultado espera normalmente una empresa cuando se comunica con una ejecutiva?
2. ¿Qué productos generan solicitudes más urgentes y cómo describen esa urgencia?
3. ¿Cómo suelen llegar las oportunidades: recomendación, visitas, clientes existentes u otros canales?
4. ¿Qué diferencia una consulta preliminar de una solicitud suficientemente preparada?
5. ¿Qué información general necesitas para orientar al cliente hacia un producto?
6. Sin referirte a casos identificables, ¿qué confusiones de producto son frecuentes?
7. ¿Qué pasos puedes realizar personalmente y cuáles dependen de otras áreas?
8. ¿En qué etapa suele faltar visibilidad sobre qué ocurrirá después?
9. ¿Cómo distingues una espera del cliente de una espera interna?
10. ¿Cómo sabes qué documento falta, quién lo revisa y si aún está vigente?
11. ¿Qué suele ocurrir cuando falta una firma o debe cambiar una condición?
12. ¿Se repite información entre herramientas o personas? ¿En qué tipo de tarea?
13. ¿Cómo sabes si una fecha solicitada por el cliente es posible antes de prometerla?
14. ¿Cómo se comunica una falta de cupo o capital sin exponer información confidencial?
15. ¿Qué excepción obliga a rehacer trabajo ya terminado?
16. ¿Qué necesita el cliente escuchar por teléfono y qué preferiría consultar por su cuenta?
17. ¿Qué información te ayuda más antes de una visita a terreno?
18. ¿Qué señales indican que una oportunidad dejó de avanzar y cómo se cierra?
19. ¿Qué motivos de pérdida se conocen y cuáles se suponen?
20. ¿Qué información de cartera o vencimientos ayudaría a atender mejor sin invadir responsabilidades?
21. Si pudieras mejorar una sola tarea, ¿cuál elegirías y cómo notarías la mejora?
22. ¿Qué debería hacer un sistema para que confiaras en su estado y qué nunca debería decidir por ti?

No preguntar «¿cuántos clientes pierde Credyt?» ni inducir confirmación de una tesis. Si surge una cifra aproximada, registrar unidad, período, incertidumbre y que no es evidencia institucional; preferir reformular sin retener datos sensibles.

### 9.3 Análisis y criterio de salida

Se codifican respuesta, tarea general, actor, dependencia, problema, alternativa actual, frecuencia cualitativa, impacto percibido y evidencia disponible. Cada entrada recibe una clase: **OBSERVACION_INFORMAL**, **HIPOTESIS**, **EVIDENCIA_AUTORIZADA** o **NO_UTILIZABLE**.

Una observación individual permite mejorar un escenario; no permite afirmar prevalencia ni causalidad. Una futura validación institucional necesitaría autorización y diversidad de roles. El mínimo útil para diseñar es una narración completa sin identificar clientes, dos puntos de ruptura y qué señal indica que una etapa se completó. Se continúa el diseño D6 mientras no existan respuestas.

**Criterio de desirability candidato, no aprobado:** comprobar en sesiones autorizadas que ejecutivos y responsables de otra área entienden los estados, identifican el siguiente paso y consideran útil la explicación del bloqueo. Preferencia declarada no equivale a compra; interés por una demo no equivale a adopción o ingreso.

## 10. Opciones de primer incremento

| Opción | Contenido | Valor demostrable | Complejidad/dependencia | Recomendación |
|---|---|---|---|---|
| A. Expediente de factoring conectado | Oportunidad D6, empresa/deudor, cotización, requisitos, decisión humana simulada, reserva, recuperación y margen | Historia completa y defendible con una modalidad | Menor variedad contractual; puede comunicar poco el concepto de cadena de proveedores | Alternativa si presupuesto/tiempo obliga a reducir |
| B. Operación + red de proveedores | A + ancla y dos proveedores, confirming de pronto pago compacto y comparación contextual | Conecta adquisición, producto, riesgo, capital y cartera; hace visible la diferencia entre comprador/proveedor/deudor | Requiere dos contratos y oráculos diferenciados; extensión acotada de datos/UX | **Recomendada como candidata**, sujeta al cálculo de esfuerzo y decisión PE-00/propietario |
| C. Suite multiproducto con IA desde el inicio | Todos los productos, conectores y copilotos | Amplitud de presentación | Alta dependencia de datos/acuerdos, pruebas y contratos; difícil validar con un caso independiente | Mantener visión futura; no requisito para primera demo |

No se fija aquí un calendario sin estimación de arquitectura y capacidad. El costo no puede reducirse a horas de programación: incluye modelación, fixtures coherentes, pruebas, revisión financiera, seguridad y tiempo de defensa personal. La primera demo no necesita conectarse al SII, WhatsApp o sistemas de una empresa.

### 10.1 Criterios de aceptación comercial del candidato B

- Una señal D6 conserva origen, fecha, incertidumbre y no aparece como solvencia.
- La ficha de empresa distingue proveedor, pagador, cedente y deudor por operación.
- Se explica por qué una necesidad admite factoring o confirming, o requiere otro producto todavía no implementado.
- Una firma pendiente bloquea una transición que la requiere; el usuario identifica responsable y siguiente paso.
- Un caso urgente no evita evaluación, aprobación humana ni disponibilidad de recursos.
- La recuperación tardía de un caso cambia la capacidad de una nueva colocación según el contrato financiero.
- La vista muestra costo/ingreso/margen/caja en conceptos separados y con contexto temporal.
- Se puede recorrer la evidencia y explicar al menos un caso rechazado o no financiable.
- No se presenta capacidad no construida como activa; conectores e IA futura tienen etiqueta explícita.
- El propietario puede explicar el caso con una variación inédita y reconocer los límites de la evidencia.

Todos estos criterios son **NOT_RUN** hasta que haya software y autorización de evaluación.

## 11. Riesgos, dependencias y recomendaciones para PE-00

| ID | Nivel | Riesgo o brecha | Responsable candidato | Salida |
|---|---|---|---|---|
| MKT-01 | P1 | Tomar afirmación de marketing como rendimiento comprobado | PE-01/PE-07 | Tabla de claims, fuentes y desconocidos |
| MKT-02 | P1 | Nomina empresarial confundida con permiso de contacto o solvencia | PE-03/SA20 | Contrato de fuente/finalidad y revisión jurídica antes de uso real |
| MKT-03 | P1 | Red multiproducto duplica exposición del mismo derecho | PE-02/PE-03 | Identidad económica común y regla de no doble conteo |
| MKT-04 | P1 | Prioridad comercial desplaza independencia de riesgo | PE-01/PE-05/PE-07 | Estados, permisos y pruebas de transición |
| MKT-05 | P2 | Ordering atribuido a Credyt sin descripción pública verificable | PE-01 | Mantener NO_CONFIRMADO; sólo observación general |
| MKT-06 | P2 | Catálogo SII contiene notas de actualización divergentes | PE-03 | Auditar archivo, fecha efectiva y schema antes de integración |
| MKT-07 | P2 | Un mapa sectorial se interpreta como mercado financiable | PE-01/PE-02 | No TAM/SAM/SOM numérico sin método y datos |
| MKT-08 | P2 | Construir un CRM/ERP completo antes del recorrido diferencial | PE-00/PE-01 | Alcance B acotado y evaluación construir/integrar |
| MKT-09 | P2 | No se dispone de discovery institucional | PE-01 | D6 y escenarios hipotéticos; cuestionario listo, sin bloquear módulos independientes |
| MKT-10 | P2 | Confundir proyecto de portafolio con servicio autorizado de Credyt | PE-00 | Identidad FOI independiente y etiqueta del caso de referencia |

Las lecturas sustentan una especificación candidata. No se ha medido demanda, conversión, mejora comercial, tiempo operativo ni retorno de FOI. No se generó una lista real de clientes, se descargó una nómina, se probó un endpoint autenticado ni se contactó a empresas.

## 12. Fuentes y trazabilidad

Cada fuente se consultó el 07-12-2026. Una fecha de publicación sólo se indica cuando aparece en la página; páginas comerciales sin fecha se registran s.f. El catálogo completo de evidencia está en `sources.json`. Los títulos enlazados permiten a PE-00 verificar las afirmaciones antes de citar el paquete final.

- **S01.** Credyt Chile, s.f. [Soluciones financieras](https://www.credyt.cl/).
- **S02.** Xepelin Chile, s.f. [Portada y catálogo](https://xepelin.cl/).
- **S03.** Xepelin Chile, s.f. [Centro de ayuda](https://xepelin.cl/centro-de-ayuda).
- **S04.** Xepelin Chile, s.f. [Financiamiento de pagos](https://xepelin.cl/financiamiento-de-pagos).
- **S05.** Tanner Banco Digital, s.f. [Productos empresas](https://www.tbd.cl/empresas/).
- **S06.** Tanner Banco Digital, s.f. [Confirming](https://tbd.cl/empresas/confirming).
- **S07.** CMF, 06-02-2025. [Autorización de funcionamiento de Tanner Banco Digital](https://www.cmfchile.cl/portal/prensa/625/w4-article-90600.html).
- **S08.** SII, catálogo actualizado octubre 2026. [Estadísticas de empresas](https://www.sii.cl/estadisticas/empresas.htm).
- **S09.** SII, actualización indicada noviembre 2026 en parte del catálogo. [Personas jurídicas y empresas](https://www.sii.cl/sobre_el_sii/nominapersonasjuridicas.html).
- **S10.** SII, catálogo alternativo con otras fechas. [Nóminas personas jurídicas](https://www.sii.cl/estadisticas/nominas/nominapersonasjuridicas.htm).
- **S11.** Eurocapital, s.f. [Factoring](https://www.eurocapital.cl/factoring/).
- **S12.** Eurocapital, s.f. [Confirming](https://www.eurocapital.cl/confirming/).
- **S13.** Eurocapital, s.f. [Soluciones financieras](https://www.eurocapital.cl/).
- **S14.** Eurocapital, s.f. [Información para inversionistas](https://www.eurocapital.cl/inversionistas/).
- **S15.** SAP Taulia, s.f. [Description of Software Service](https://taulia.com/dss/).
- **S16.** BBVA, 09-06-2025. [Acuerdo de MXN 300 millones con Xepelin](https://www.bbva.com/es/mx/innovacion/xepelin-firma-acuerdo-de-300-millones-de-pesos-con-bbva-spark/).
- **S17.** RES, s.f. [Buscar actuaciones](https://www.registrodeempresasysociedades.cl/BuscarActuaciones2.aspx).
- **S18.** RES, corte mostrado octubre 2026. [Indicadores](https://www.registrodeempresasysociedades.cl/Indicadores/Default.aspx).
- **S19.** ChileCompra, actualización 30-11-2026. [Datos abiertos](https://www.chilecompra.cl/datos-abiertos/).
- **S20.** ChileCompra, s.f. [Políticas y condiciones de uso](https://www.chilecompra.cl/terminos-y-condiciones-de-uso/).
- **S21.** ChileCompra, s.f. [API de Mercado Público](https://www.chilecompra.cl/api/).
- **S22.** Cochilco, s.f. [Catálogo de inversión minera](https://www.cochilco.cl/web/inversion/).
- **S23.** ODEPA, s.f. [Ficha nacional y regionales](https://www.odepa.gob.cl/estadisticas-del-sector/ficha-nacional-y-regionales).
- **S24.** Sernapesca, s.f. [Anuarios de pesca y acuicultura](https://www.sernapesca.cl/informacion-utilidad/anuarios-estadisticos-de-pesca-y-acuicultura/).
- **S25.** Microsoft, s.f. [About Power Query in Excel](https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104fbee-9e62-4cb9-a02e-5bfb1a6c536a).
- **S26.** Microsoft Learn, s.f. [Power Automate visual for Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-automate-visual).
- **S27.** Microsoft Learn, s.f. [Power Apps visual for Power BI](https://learn.microsoft.com/es-es/power-apps/maker/canvas-apps/powerapps-custom-visual).
- **S28.** Microsoft Learn, s.f. [Resources for seller](https://learn.microsoft.com/en-us/dynamics365/sales/user-guide). La apertura de otra ruta histórica de proceso comercial falló; esta guía oficial sí se recuperó mediante búsqueda y respalda leads, oportunidades y actividades.

**Retorno:** entregable documental para integrar por PE-00. Próximo gate: decisión sobre revisión de alcance y primer incremento; no congelación G51, implementación ni contacto. No se ha creado una conversación permanente nueva del proyecto por ejecutar este subagente.

