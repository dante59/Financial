# FOI — Dominio financiero y operacional para la refundación

**Unidad:** SR001-PE02-DOMAIN · **Responsable lógico:** PE-02 · **Superior:** PE-00 · **Fecha:** 2026-12-07 · **Versión:** 0.1 CANDIDATE.

**Estado:** DOCUMENTED; cálculos ilustrativos comprobados como aritmética documental; aplicación, fixtures ejecutables, pruebas de motor y controles runtime NOT_RUN. No aceptación de producto, ingeniería ni institución.

**Autoridad:** [mandato documental registrado](https://github.com/dante59/Financial/issues/1#issuecomment-7485773907). Base main `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Esta contribución se entrega a PE-00 para integración en su rama aislada y PR DRAFT. No modifica contratos históricos, no publica por sí misma, no acepta R13/G51 y conserva SEC20-B04 OPEN_G52.

## 1. Dictamen de diseño

La propuesta financiera diferenciada es un **expediente de financiamiento que conecta una necesidad comercial con sus condiciones económicas, controles, recursos disponibles y recuperación**. Una ejecutiva debe poder explicar qué falta, quién lo resuelve, cuándo podría completarse y qué cambio obliga a revisar una decisión. Riesgo debe ver la exposición conjunta al cedente y al pagador. Tesorería debe conocer cuándo se inmoviliza y recupera dinero, incluyendo compromisos aún no desembolsados. Gerencia debe distinguir crecimiento rentable, utilización de capacidad y expansión que consume demasiado capital.

Recomiendo un primer incremento sintético con **factoring completo y un flujo compacto de confirming condicionado a un programa de comprador**. Comparten empresa, derecho, expediente, cálculo, controles, exposición y cartera, pero conservan participantes y contratos distintos. Ordering, crédito de capital de trabajo, líneas de proveedores y leasing se especifican como extensiones; no se incluyen todos sus flujos en la primera construcción. La recomendación es candidata y debe reconciliarse con producto, arquitectura, datos y QA.

El punto de diferenciación comprobable no será tener más gráficos. Será demostrar que un cambio en la firma, el importe, la fecha de cobro o el límite afecta correctamente la autorización simulada, la disponibilidad de capital y el margen; que el sistema conserva la evidencia de por qué; y que una nueva oportunidad no puede consumir recursos ya comprometidos. Esta es una hipótesis de valor de FOI, no una afirmación de incapacidad de Excel, Power BI o sistemas financieros existentes.

## 2. Recuperación y reutilización, sin rehacer investigación

Se recuperaron las siguientes fuentes internas por commit. Las fichas OLA1 siguen siendo reconstrucciones o síntesis parciales; no pasan a originales por citarlas aquí. Los contratos OLA5 son candidatos entregados, no contratos congelados. El inventario global de PE-08 complementa esta tabla.

| Insumo | Commit / blob | Reutilización en esta contribución |
|---|---|---|
| [BASELINE](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/02-financial-models/BASELINE.md) | Base main; blob `baf0dc84d51cedf7b8fdf2742cc995043e198e7f` | REUSE_DIRECT de identidades y ejemplos históricos; EXTEND con capital incremental fechado |
| [R01-B, productos/modelo](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-002.md) | Base main; blob `ca7539a5796498723bbdd9823b2b103b4ed00f7c` | REUSE_WITH_ADAPTATION del canvas; precios corporativos heredados no revalidados ni reutilizados como tarifas actuales |
| [R02-B, riesgo/fondeo](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-01/XEP-RESEARCH-006.md) | Base main; blob `22c004a00ec387235e7af70d3da83ee02c960639` | REUSE_WITH_ADAPTATION de PD/LGD/EAD, concentración, brechas, borrowing base y separación entre prudencial bancario y gerencial |
| [PE-02, síntesis](https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md) | `543f56ca3d5214436e39db636408c746151558c3`; blob `3eab85778849e4a4254e668de800c27820bb1c7b` | REUSE_DIRECT de semántica, cohortes, versiones, esperado/devengo/caja y N/D; EXTEND a otros productos |
| [SA-PE-04, unit economics](https://github.com/dante59/Financial/blob/75110404fa2418f134d0a1042132b81e9f52c6eb/docs/05-engineering/workstreams/PE-02/SA-PE-04/T0.md) | `75110404fa2418f134d0a1042132b81e9f52c6eb`; blob `96826fc97c3fa5e4f57f75e97779197525dfcff0` | REUSE_DIRECT UE01–10, TDABC, costo y capacidad; texto de redondeo precisado por síntesis y SA15 posteriores |
| [SA-PE-05, estados/SLA](https://github.com/dante59/Financial/blob/0c6e84350e9eadb0a86b7898de95fc441e8d9727/docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md) | `0c6e84350e9eadb0a86b7898de95fc441e8d9727`; blob `41c0b1bc7e180149328527a6b2710e608a8fd1dd` | REUSE_DIRECT de ejes, episodio, precedencia, deduplicación, trabajo/espera; EXTEND con tareas y reservas de nueva originación |
| [SA-PE-06, escenarios/cartera](https://github.com/dante59/Financial/blob/38d897bf6080a0b34659697c6f49373ffa114040/docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md) | `38d897bf6080a0b34659697c6f49373ffa114040`; blob `179fb80f3f194bffe3b1211e9e478552f6932618` | REUSE_DIRECT de exposición, caja, neto/bruto y descalces; nuevo business case separado de SC06-R13 |
| [SA-PE-15, motor/reversos](https://github.com/dante59/Financial/blob/3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md) | `3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa`; blob `3105da3a81511c022edc1fc438e516de279b0d0f` | REUSE_WITH_ADAPTATION NUM15/ALLOC15 y corrección REV19-02; precisión/algoritmo definitivo continúa pendiente G52 |

Las brechas nuevas son: catálogo multiproducto explícito; decisión comercial dependiente de elegibilidad; límite comprador/cedente/grupo sin doble conteo; compromisos y capital por fecha; ciclo cartera→nueva colocación; y evaluación económica de crecimiento que incluya recursos inmovilizados. No se ejecutaron laboratorios históricos para volver a producir sus resultados.

## 3. Evidencia pública delimitada

Consulta pública realizada el 2026-12-07. Las fuentes externas justifican distinciones de negocio; las especificaciones siguientes son diseño de FOI. No describen el interior de Credyt.

| ID | Hecho respaldado y límite | Fuente primaria |
|---|---|---|
| FIN-S01 | Credyt publica factoring, confirming, capital de trabajo y leasing. Explica confirming como gestión de pagos a proveedores de grandes empresas con opción de anticipo. No informa aquí condiciones contractuales completas, políticas de riesgo ni arquitectura. Ordering como oferta propia no quedó verificado. | [Credyt, Soluciones financieras](https://www.credyt.cl/) |
| FIN-S02 | El marco sectorial distingue factoring como compra de cuentas por cobrar y servicios de administración/cobranza; admite variantes con y sin recurso. No convierte todas las variantes chilenas en un contrato idéntico. | [GSCFF, Factoring](https://supplychainfinanceforum.org/techniques/factoring/) |
| FIN-S03 | Payables finance parte de un programa del comprador; el proveedor puede anticipar una cuenta por cobrar aprobada. El compromiso del comprador y los acuerdos de cada parte importan. No debe presentarse como factoring automáticamente accesible a cualquier vendedor. | [GSCFF, Payables Finance](https://supplychainfinanceforum.org/techniques/payables-finance/) |
| FIN-S04 | El financiamiento previo a entrega cubre recursos para cumplir una orden/contrato; necesita evaluar ejecución del vendedor además del comprador. Puede enlazarse después con financiamiento posentrega. | [GSCFF, Pre-shipment Finance](https://supplychainfinanceforum.org/techniques/pre-shipment-finance/) |
| FIN-S05 | La publicación de una factura no sustituye completar su cesión en el registro electrónico correspondiente. Esta distinción sirve para diseñar evidencia documental; no habilita a FOI a consultar o realizar cesiones. | [SII, pregunta frecuente actualizada 23-05-2025](https://www.sii.cl/preguntas_frecuentes/factura_electronica/001_003_7069.htm), [guía de cesión](https://www.sii.cl/destacados/factura_electronica/guias_ayuda/como_realizar_cesion_fe.htm) |
| FIN-S06 | Leasing financia el uso de un bien adquirido por el arrendador y se estructura con arriendos y condiciones de compra. Su explicación educativa no permite trasladar automáticamente normas bancarias a cualquier entidad. | [CMF Educa, Qué es el Leasing](https://www.cmfchile.cl/educa/621/w3-article-27148.html) |
| FIN-S07 | La pérdida crediticia esperada contable distingue horizontes y descuento de faltantes de caja; una pérdida de 12 meses no es simplemente caja impaga dentro de esos 12 meses. Un producto PD×LGD×EAD ilustrativo no acredita cumplimiento NIIF9. | [IFRS Foundation, Project Summary IFRS9, julio 2014, pp.16–18](https://www.ifrs.org/content/dam/ifrs/project/fi-impairment/ifrs-standard/published-documents/project-summary-july-2014.pdf) |

Clasificación: FIN-S01 es declaración pública de la compañía, no validación independiente de resultados; FIN-S02/03/04/07 son referencias D4 de metodología; SII/CMF son D2. Inferencias, diseño y todos los números de esta contribución son D6 o D5 derivados de D6. Datos reales de conversión, fondeo, pérdidas y productividad de Credyt son D7. La revisión legal vigente se consolida en el frente de gobierno de PE-00; esta contribución no fija su calendario ni emite un dictamen de aplicabilidad.

### Observación nueva: rapidez, tasas y líneas

**H-CREDYT-02, observación informal reportada por el propietario:** su pareja señala que afectan a la empresa la rapidez, las tasas y las líneas. Se registra como hipótesis prioritaria de discovery; no acredita magnitudes, causalidad ni una política de Credyt. El producto debe ayudar a responder tres preguntas enlazadas: **cuándo podría quedar lista la operación; cuál es su costo total y rendimiento neto; qué monto resulta realmente factible bajo límites y recursos**.

La rapidez requiere distinguir tiempo de trabajo, espera documental y esperas de decisión/fondeo. La comparación de tasas requiere cotizaciones completas, plazos, base y cargos, además de margen/riesgo para la financiera. Las líneas exigen separar límite de cliente, límite de deudor, grupo económico, elegibilidad documental, cupo de producto, disponibilidad de fondeo y caja por fecha. Un límite aprobado alto no garantiza un desembolso de ese importe. Las secciones10.5 y11.4 convierten estas hipótesis en sensibilidades de diseño, sin ofrecer crédito ni recomendar precios reales.

## 4. Modelo de negocio que debe representar el software

Una financiera consigue oportunidades, evalúa si el financiamiento es elegible y conveniente, estructura obligaciones y derechos, obtiene recursos, compromete liquidez, formaliza, entrega dinero y procura recuperarlo. Crecer exige que esta secuencia sea rentable y financiable. Tener demanda, una factura o una tasa atractiva no satisface por sí solo esas condiciones.

### Actores y derechos

| Actor/objeto | Función que FOI distingue | Error que debe impedir |
|---|---|---|
| Empresa financiada | Recibe el beneficio financiero según contrato | Suponer que siempre coincide con el pagador |
| Cedente/proveedor | Transfiere un derecho elegible; conserva obligaciones que el contrato defina | Suponer que toda cesión elimina recurso, fraude o disputa |
| Comprador/deudor/pagador | Compra, debe y/o realiza materialmente el pago; roles pueden diferir | Sumarlo como tres exposiciones independientes sobre un mismo derecho |
| Empresa ancla | Patrocina un programa y condiciones para su red | Considerar automáticamente elegible a todo su ecosistema |
| Financista/factor | Aporta fondos y adquiere derechos o concede crédito según producto | Confundir monto nominal con ingreso de la financiera |
| Fondeador | Presta a la financiera, sujeto a vencimientos y condiciones propias | Equiparar límite nominal aprobado con efectivo disponible |
| Garante/asegurador | Cobertura condicionada, con beneficiario, límites, exclusiones y vigencia | Descontar cobertura dos veces o tratarla como pago seguro |
| Contrato/derecho/movimiento | Compromiso jurídico, saldo exigible y hecho de caja distintos | Declarar un cobro por marcar un expediente aprobado |

La empresa conserva una identidad; sus roles son relaciones vigentes por operación. La exposición al comprador agrega los derechos únicos ligados a él, incluso si fueron originados por diferentes cedentes. La exposición al cedente y al garante es una dimensión de riesgo del mismo conjunto, no otra cartera que se sume al nominal. Relaciones societarias o económicas requieren fuente y fecha; no se infieren por nombres parecidos.

### Economía y recursos

Los ingresos pueden provenir de descuentos, intereses y comisiones previstos en contratos. El saldo de una factura o el capital de un préstamo es recuperación del activo, no ingreso adicional. De esos ingresos se separan costo de fondeo, costo externo, pérdida esperada gerencial y costo de servir. El capital propio inmovilizado también tiene costo de oportunidad, aunque no aparezca como interés pagado.

La tesorería puede combinar patrimonio, deuda y otras fuentes legalmente disponibles para su figura. No se supone acceso a depósitos, líneas renovables, securitización, inversión institucional o garantías estatales. Cada fuente candidata conserva condiciones, elegibilidad de activos, cupos, plazo, comisiones, garantías y fecha disponible; lo no verificado se marca D7 y no genera dinero utilizable en una simulación de disponibilidad confirmada.

El ciclo de caja de los clientes orienta la conversación comercial: comprar insumos antes de entregar, cobrar facturas después de entregar y pagar proveedores son necesidades distintas. El producto se propone a partir de la necesidad y la evidencia contractual, no solamente del sector o del tamaño de la empresa.

## 5. Catálogo financiero candidato

### 5.1 Contrato común de cotización

Cada variante registra producto y versión; partes y roles; activo/obligación elegible; moneda y escala; fecha de oferta, caducidad, desembolso y vencimientos; nominal y saldo; porcentaje de anticipo/retención; base de tasa, tipo simple/compuesta, días y calendario; comisiones, pagador y momento de cobro; impuestos aplicables o N/D; garantías/recurso; fondeo y costos; condiciones previas; reglas de cambios; proyección de cobros; y fórmula/redondeo utilizados.

La interfaz distingue cotización indicativa, cotización evaluada y decisión autorizada simulada. Una comparación muestra efectivo que recibe cada parte, pagos posteriores, plazo, costo total y supuestos; si faltan requisitos, señala la alternativa como no elegible. No convierte una tasa de descuento sobre nominal en una tasa equivalente sobre dinero recibido sin explicarlo. No mezcla monedas o distintos calendarios para producir un ranking aparente.

### 5.2 Especificación por familia

| Familia | Diseño financiero candidato | Evidencia/controles necesarios | Riesgo y criterio de extensión |
|---|---|---|---|
| **Factoring** | Compra/anticipo de derecho con nominal, descuento/comisiones, desembolso, reserva si existe y liquidación. Contrato separa recurso, dilución, disputa, pagos y reversos. Desembolso no tiene que ser siempre 100% menos cargos. | Existencia y titularidad documentales, identidad/representación, elegibilidad, duplicidad, aceptación/reclamo cuando aplique, destinatario y condiciones previas. Cesión real queda fuera de demo. | Deudor, cedente, concentración, disputa, fraude, cobertura y recuperación. Primer flujo completo D6. |
| **Confirming / programa comprador** | Programa del comprador, obligaciones aprobadas, opción de anticipo del proveedor, pagador del costo y cuenta por pagar al vencimiento. Condiciones de extensión de plazo, si existieran, son otro componente contractual. | Programa y límite de ancla vigentes, obligaciones incluidas, proveedores elegibles, confirmación aplicable, elección del proveedor, términos de anticipo y conciliación por documento. | Riesgo del comprador y autenticidad/alcance de su compromiso; no desaparece por el nombre comercial. Primer flujo compacto sobre un ancla y dos proveedores ficticios. |
| **Ordering / financiamiento de órdenes** | Crédito para ejecutar una orden; desembolsos por hitos contra presupuesto; calendario de cumplimiento; fuente de pago y posible conversión a financiamiento de factura posterior. | Orden/contrato elegible, capacidad de entrega, presupuesto, margen del proveedor, anticipo del comprador, hitos, evidencia de cumplimiento y vínculo de refinanciación. | Riesgo de ejecución y cancelación antes de existir factura. Enlace ordering→factoring cancela/reduce la exposición anterior conforme contrato, sin duplicar capital o ingresos. Extensión posterior. |
| **Capital de trabajo** | Préstamo bullet, amortizable o revolvente definido expresamente. Interés sobre saldo vivo, cuotas, comisiones, prepagos, mora y garantías versionados. | Necesidad temporal, fuentes de pago, estructura de flujos, capacidad de servicio, plazo de deuda y garantías. | Empresa y generación de caja. No asumir que el préstamo tiene la misma exposición o lógica de cobro que una factura. Extensión posterior. |
| **Línea de proveedores** | Se trata primero como programa/límite, no como fórmula única. Puede habilitar diferentes operaciones según quién debe, quién recibe fondos y quién paga. El catálogo exige escoger el contrato subyacente. | Cupo global y sublímites, beneficiarios, vigencia, obligaciones financiables, comprometido/dispuesto, restitución y reservas. | Concentración compartida, uso doble del cupo y dependencia del comprador. La taxonomía específica de Credyt queda pendiente de discovery autorizado. |
| **Leasing** | Activo identificado, adquisición del arrendador, entrega/aceptación, cuotas fechadas, seguros/gastos y opción o residual según contrato. | Titularidad y valoración del bien, vida/uso, calendario, pagos, impuestos y eventual recuperación del activo. | Activo/residual, contraparte, siniestros y recuperación. Presencia comercial pública confirmada; incluir en visión, postergar su motor y flujo de primera demo. |

La tabla es una especificación propuesta por FOI. Sus fórmulas y requisitos no son políticas de Credyt ni reglas legales completas. Cada nuevo producto debe superar el mismo contrato de precisión y evidencia; duplicar pantallas no basta para declararlo implementado.

### 5.3 Cálculo y rentabilidad por contrato

Para la familia histórica UNIT-FCT se conserva: ingreso contractual esperado `I = F × q`; desembolso `D = F − I`; deuda `B = D × b`; propios `D − B`; fondeo por tramos de deuda viva `CF = Σ B_j × r_j × días_j / base_j`; pérdida gerencial `EL = EAD × PD × LGD`; `MC1 = I − CF − EL − CV_externo`. No se aplica esta fórmula al leasing o a todo crédito sin parametrizar su contrato.

En productos amortizables, el flujo manda: cada fecha y concepto se calcula sobre saldo y condición vigentes; el principal amortizado no es gasto. Un préstamo con cuota constante, tasa variable, prepago o carencia exige una variante propia, condiciones de redondeo y prueba de saldo final. Para leasing, el valor del activo y los cobros de arriendo/residual deben conectarse con el tratamiento financiero y fiscal autorizado; no simular una contabilidad NIIF completa.

Se conservan tres representaciones: valor exacto previo, importe contractual a escala, presentación. La suma usa el importe contractual o el valor exacto que la fórmula declare, nunca el texto redondeado de una gráfica. Los residuos no se ocultan. El motor determinístico es autoridad monetaria; IA puede explicar o proponer una interpretación para revisión, no fabricar el resultado.

## 6. Originación por ejes, responsabilidades y bloqueos

### 6.1 Recorrido de negocio propuesto

El AS-IS disponible es hipotético: oportunidad o solicitud llega por un canal; comercial identifica necesidad; diferentes áreas recaban antecedentes, revisan, aprueban y formalizan; espera documental o de firma puede detener el caso. Las observaciones informales del propietario motivan preguntas, pero no prueban frecuencias ni tiempos de Credyt. El TO-BE siguiente propone evidenciar dependencias y trabajar en paralelo cuando corresponde.

1. **Señal → oportunidad:** fuente/fecha/incertidumbre y responsable; no se presume necesidad ni elegibilidad.
2. **Necesidad → solicitud:** producto candidato, importe, urgencia y fecha útil para el cliente; separar visita/llamada de consentimiento y evidencia financiera.
3. **Solicitud → expediente:** checklist por producto y persona jurídica; documentos esperados, faltantes, versiones y responsable de resolver cada punto.
4. **Evaluaciones paralelas compatibles:** identidad/representación, análisis financiero, elegibilidad de derecho, exposición, estructura de precio y evaluación de fondeo. Un resultado condicionado espera sus dependencias; no se marca aprobado por estar en paralelo.
5. **Decisión humana simulada:** límites, condiciones, razones y vigencia firmadas por el rol competente; comercial no sustituye a riesgo/aprobación.
6. **Formalización y disponibilidad:** oferta/condiciones vigentes, firmas y evidencia compatibles, reserva de recursos, controles finales de autoridad y cupo.
7. **Desembolso simulado:** solo una transición controlada en el escenario D6; crea hechos sintéticos coherentes, nunca una instrucción a un banco.
8. **Cartera y recuperación:** saldo, vencimiento, recepción de pagos simulados, aplicaciones, conciliación y cierre del derecho. Cerrar la tarea comercial no cierra esta etapa.

### 6.2 Ejes de estado independientes

| Eje | Estados candidatos | Qué lo invalida o bloquea |
|---|---|---|
| Servicio | Recibido, en revisión, espera de tercero, control retenido, resuelto/rechazado/cancelado | Cierre sin evidencia; reentrada o cambio de alcance mal contado |
| Expediente | Incompleto, completo para evaluar, observado, verificado para versión | Documento vencido, parte equivocada, versión nueva o fuente no acreditada |
| Riesgo/decisión | No evaluado, evaluado, condicionado, aprobado/rechazado por humano, caducado | Cambio material de importe, contraparte, plazo, cobertura o exposición |
| Oferta | Borrador, emitida en demo, aceptada en demo, vencida, reemplazada | Repricing sin nueva versión o aceptación de términos antiguos |
| Formalización | Pendiente, firma parcial, evidencia completa, observada | Firma de otra versión, representación no validada o condición pendiente |
| Recursos | Sin evaluación, disponibles en escenario, reservados, consumidos, liberados con evidencia | Reserva incompatible/duplicada, vencimiento sin liberación acreditada, cambio de cupo |
| Movimiento | Preparado, autorizado en demo, confirmado sintético, incierto/rechazado, revertido por nuevo hecho | Autorización ausente, duplicidad, cambio de destinatario o resultado incierto |
| Cartera/conciliación | Vigente, vencido, parcial, liquidado; no exigible/pendiente/diferencia/conciliado | Pago sin aplicar, datos incompletos, diferencia bruta aunque neto sea cero |

**Regla de admisión candidata:** un desembolso simulado necesita coincidencia de expediente, decisión, oferta, formalización, límite y reserva sobre la misma versión y contexto, además de autoridad vigente. No existe un checkbox general que convierta todas las condiciones en verdaderas. La decisión comercial puede ser favorable mientras la operación continúa retenida por firmas o capital.

Cambiar importe después de la firma crea nueva versión, invalida los controles dependientes y vuelve a calcular reserva/precio. La historia se conserva. La reserva financiera se concilia por operación, fecha, versión y evidencia de consumo/liberación. Separadamente, un timeout técnico no acredita cese del trabajo: SEC20-B04 permanece abierto para admisión y concurrencia computacional, y el mecanismo técnico debe impedir liberar la reserva de otra ejecución o readmitir trabajo cuyo cese se desconoce. Cerrar el contrato de una reserva financiera no cierra ese control técnico, ni viceversa.

### 6.3 RACI operativo candidato

| Trabajo | Responsable de realizar | Autoridad de decisión/control | Consultados |
|---|---|---|---|
| Calificar necesidad y completar antecedentes | Ejecutivo comercial | Jefatura comercial para la gestión | Cliente, operaciones |
| Evaluar flujo y estructura financiera | Analista financiero | Responsable de análisis | Comercial, riesgo, tesorería |
| Elegibilidad, exposición y riesgo | Analista de riesgo | Aprobador/comité autorizado | Finanzas, cumplimiento según caso |
| Precio candidato | Comercial/finanzas dentro de atribuciones | Autoridad de pricing | Riesgo, tesorería |
| Cupo y recursos fechados | Tesorería | Autoridad de tesorería | Riesgo, operaciones |
| Contrato y firmas | Formalización | Revisor independiente competente | Cliente/representante, jurídico autorizado |
| Control final y simulación | Operaciones, maker | Checker distinto con atribución | Tesorería y formalización |
| Aplicación y conciliación | Cartera/operaciones | Revisor de conciliación | Tesorería, cobranza |
| Excepciones y métricas | Dueño de proceso | Gerencia responsable | Auditoría con independencia |

Esta RACI es propuesta de responsabilidades, no organigrama real. En la demo pueden cambiarse usuarios ficticios, pero no permitir que la misma identidad eluda una segregación que el escenario exige. Una empresa pequeña puede acumular roles organizacionales; los conflictos y controles compensatorios deben ser explícitos y aprobados.

### 6.4 Agilidad medible

Cada tarea tiene tiempo activo, tiempo transcurrido, espera por motivo y calendario. El SLA extremo a extremo conserva su inicio y no se reinicia al reenviar un documento. Se reutiliza el balance `backlog final = inicial + nuevas + reentradas + transferencias entrantes − cierres − otras salidas − transferencias salientes`. Los episodios de cierre y las solicitudes únicas siguen siendo magnitudes distintas.

La bandeja indica bloqueo, dueño, siguiente acción, vencimiento y dependencia; por ejemplo, «falta firma del representante en oferta v3; condiciones de riesgo vigentes; reserva por revisar». Una alerta se deduplica por caso/regla/versión. Urgencia puede priorizar entre casos elegibles; no otorga solvencia ni exime de controles.

En la primera demo se comparan escenarios D6 con mismos casos y reglas: identificar firma pendiente, corregir el documento, observar qué tareas quedan habilitadas y mostrar que el tiempo de espera disminuye en ese supuesto. No se anuncia una mejora porcentual real ni una promesa de factoring en el día.

## 7. Riesgo y análisis financiero

### 7.1 Expediente analítico

El análisis recibe estados financieros autorizados en una evolución institucional; en la demo usa tablas ficticias con período, moneda, fuente y fecha conocida. Calcula liquidez, capital de trabajo, endeudamiento, cobertura y flujo de caja con denominadores explícitos. Un ratio sin fecha o un resultado negativo legítimo no se convierte en cero.

La ficha separa empresa financiada, deudor y grupo relacionado. Muestra documentos y observaciones, exposición comprometida y dispuesta, vencimientos, concentración, garantías y condiciones. Las reglas determinísticas generan hallazgos explicables y requerimientos de revisión, no una PD implícita ni aprobación automática. El humano decide y registra razones.

| Capa | Pregunta de evaluación | Evidencia candidata / resultado |
|---|---|---|
| Identidad y representación | ¿Quién contrata y quién puede obligarlo? | Evidencia versionada; faltante bloquea el control dependiente |
| Transacción | ¿Existe la obligación o necesidad bajo ese contrato? | Derecho/orden/contrato y contexto; anomalía requiere revisión |
| Empresa | ¿Cómo generará caja y qué otras obligaciones tiene? | Flujo, ratios, sensibilidad y limitaciones |
| Pagador y red | ¿De quién depende la recuperación consolidada? | Exposición única, grupos/sector y vencimientos |
| Estructura | ¿Cuánto, cuándo y bajo qué coberturas se expone la financiera? | EAD definida, plazo, recurso, garantías y escenarios |
| Fondeo | ¿Es financiable en cada fecha y bajo estrés? | Caja, línea elegible, compromisos, reserva y descalce |
| Decisión | ¿Qué aceptó una autoridad, por cuánto tiempo y con qué condiciones? | Aprobación/denegación/condición humana simulada |

### 7.2 PD, LGD, EAD y concentración

`EL = PD × LGD × EAD` es una aproximación gerencial por horizonte compatible; `PD` es supuesto D6 mientras no exista modelo validado. No usar mora bancaria agregada o una señal de prospección como PD de la empresa. No sumar pérdidas esperadas de exposiciones alternativas sobre la misma factura. Una garantía no reduce simultáneamente EAD y LGD por el mismo efecto sin definición y reconciliación.

EAD dispuesta, compromiso no utilizado y derecho nominal se muestran separados. Un factor de conversión candidato para compromisos se versiona y justifica; no se presenta como coeficiente regulatorio universal. La cartera usa una medida compatible por comparación. Concentración por deudor/grupo, sector y fondeador emplea derechos únicos y denominador conocido. HHI o Top N son diagnósticos; no convierten un umbral D6 en política institucional.

La futura validación predictiva exige datos representativos, etiquetas y horizonte, divisiones temporal y por contraparte, control de leakage, calibración, estabilidad, evaluación de sesgos, costos de error y revisión independiente. La primera demo no requiere entrenar scoring. NIIF9, reconocimiento de ingreso y provisiones contables permanecen fuera hasta un contrato contable validado; los indicadores de devengo siguen N/D cuando falta política/asientos.

## 8. Tesorería y asignación de capital

### 8.1 Tres magnitudes que se reconcilian

1. **Liquidez:** dinero disponible en fecha y moneda, incluyendo entradas/salidas confirmadas según el escenario.
2. **Financiamiento:** deuda utilizable, condiciones de disposición, vencimientos, intereses y garantías.
3. **Capital propio y capacidad de riesgo:** recursos y límites que absorben la exposición; una cartera rentable no equivale a caja libre.

Para cada fecha `t`, la proyección parte de caja inicial y suma cobros, aportes y desembolsos de fondeo; resta colocaciones, pagos de deuda/interés, costos y demás obligaciones. Las reservas de capital/caja para compromisos reducen el disponible sin crear por sí mismas movimiento bancario. Al desembolsar se consume la reserva y se registra la salida una vez; no se resta otra vez como compromiso pendiente.

La disponibilidad de una línea debe considerar su límite, saldo utilizado, reservas activas, activos elegibles y condiciones de disposición. Una cartera susceptible de servir de garantía no es efectivo. Cobros esperados se distinguen de cobros confirmados; el escenario adverso desplaza o reduce los primeros y muestra la brecha resultante.

### 8.2 Priorización candidata y evolución a optimización

La versión inicial compara alternativas y explica restricciones: rentabilidad esperada, vencimientos, capital inmovilizado, concentración, atraso, fondeo y condición de riesgo. Tesorería elige dentro del escenario; no ejecuta un algoritmo que disponga fondos reales.

Una futura optimización puede usar decisiones de aceptar/importes por operación y fuente/fecha de fondeo. Debe incluir disponibilidad por fecha, vencimientos, límites por contraparte/grupo/producto, concentración, compromisos previos, reservas mínimas, elegibilidad y obligaciones. El objetivo candidato es valor esperado compatible con riesgo y tiempo; una simple suma del margen nominal ignora que el capital está ocupado durante plazos distintos.

Se preservan las alternativas factibles y el motivo de descarte. El optimizador no modifica una política ni aprueba una operación para hacer que la solución exista. Si no hay solución, devuelve restricciones conflictivas y opciones para decisión humana: esperar cobro, reducir importe, conseguir fondeo autorizado, reprogramar compromisos o rechazar. Ninguna línea contingente se presume disponible.

Comparar rentabilidad anualizada no garantiza reinvertir a esa tasa ni mantener riesgo estable. Primero se comparan flujos fechados y capital utilizado; después se muestran ratios con sus supuestos. Si se cobra capital propio mediante un hurdle en el margen, no se vuelve a deducir ese mismo costo dentro de un VAN de caja que ya incorpora su inversión y descuento sin una reconciliación metodológica.

## 9. Cartera, recuperación y rentabilidad multidimensional

El derecho mantiene saldo contractual, aplicaciones y movimientos correctivos. Un pago puede aplicarse a varios derechos; una factura puede recibir varios pagos. El total se agrega desde hechos únicos, no desde un join multiplicado por tareas, eventos o roles. El dinero recibido sin aplicación se conserva visible; no desaparece para que la cartera parezca cuadrada.

Los vencimientos alimentan alertas y escenarios de liquidez. Aging define tramos sin solapamientos y fecha de corte; DPD usa fecha contractual y calendario definido. Mora, saldo vencido, PAR y default tienen denominadores y condiciones diferentes. Vintage compara la misma edad de cohortes; no demuestra que una política causó la diferencia. La priorización de cobranza es analítica en esta fase y no envía comunicaciones ni realiza acciones reales.

La conciliación muestra diferencia neta, suma de diferencias absolutas, partidas y cobertura. Dos diferencias opuestas de CLP100.000 pueden producir neto cero con CLP200.000 sin resolver. Estado conciliado exige las identidades y evidencia aplicables, no solo el neto.

Reversos conservan el original y crean hechos enlazados. Se mantiene REV19-02: original `[6,4]`, reverso parcial `−[2,1]`, remanente `[4,3]`, reverso final `−[4,3]`. Negar nuevamente `[6,4]` tras el parcial excede la capacidad reversible. Reaplicar es otra identidad y no restaura la capacidad del original. Este ejemplo es contractual/documental, no una prueba del motor.

La rentabilidad por operación/cliente/producto/ejecutivo/región/industria/canal exige asignaciones que conservan el total y denominadores comparables. No se atribuye a un ejecutivo el beneficio completo de operaciones compartidas. El pool TDABC cumple `suministrado = usado atribuible + usado no atribuible + ocioso`. MC2 resta el costo usado atribuible; el resultado total incluye luego no atribuible, ocioso y otros fijos. COPQ es una etiqueta de diagnóstico y no una deducción duplicada.

ROA, ROE y ROIC necesitan resultado, base promedio, período y perímetro coherentes; no se computan desde un margen de una factura y un patrimonio ajeno. La rentabilidad ajustada por riesgo declara si resta EL, costos de capital u otra medida y qué deja fuera. Para el primer incremento bastan MC1/MC2 esperado, capital/caja, exposición y reconciliación; la visión conserva el resto sujeto a datos y contrato.

## 10. Caso D6 integrado: una urgencia comercial afecta riesgo, firmas y caja

**Caso SR001-CYCLE-001.** Empresas completamente ficticias `D6-Proveedor-Sur-A` y `D6-Comprador-Ancla-B`; no RUT, personas ni facturas reales. CLP; escala contractual 2 decimales en este ejercicio; 30 días efectivos ACT/360 para fondeo. Los parámetros de factoring y confirming se reutilizan de BASELINE/R04-B; los recursos iniciales, buffer y eventos de esta narración son nuevos supuestos D6. Ningún resultado se atribuye a Credyt.

### 10.1 Oportunidad y alternativas

Una oportunidad sintética identifica necesidad de liquidez contra una factura de CLP10.000.000 a 30 días. Comercial registra una fecha deseada; riesgo revisa deudor/cedente y formalización detecta una firma pendiente. La bandeja puede mostrar que el análisis está listo y el expediente retenido por esa firma. No dice «financiamiento aprobado» si solo se completó la cotización.

| Magnitud | Factoring histórico UNIT-FCT | Confirming histórico FOI-FLOW-CNF |
|---|---:|---:|
| Nominal del derecho | 10.000.000,00 | 10.000.000,00 |
| Descuento contractual total del ejemplo | 2,0% | 1,5% |
| Ingreso contractual esperado | 200.000,00 | 150.000,00 |
| Efectivo anticipado al proveedor | 9.800.000,00 | 9.850.000,00 |
| Deuda 80% del desembolso | 7.840.000,00 | 7.880.000,00 |
| Recursos propios en desembolso | 1.960.000,00 | 1.970.000,00 |
| Fondeo 12% anual simple, 30/360 | 78.400,00 | 78.800,00 |
| PD del horizonte / LGD, supuestos | 1,0% / 40% | 0,5% / 40% |
| EL gerencial sobre nominal | 40.000,00 | 20.000,00 |
| Costo variable externo | 12.000,00 | 8.000,00 |
| MC1 esperado | 69.600,00 | 43.200,00 |

Las dos columnas son escenarios alternativos, nunca dos colocaciones de la misma factura. Confirming solo es opción si existe el programa y el compromiso elegible del comprador; los porcentajes menores son supuestos del caso histórico, no una propiedad universal del producto. La comparación no afirma que el costo sea una tasa de interés mensual ni incluye impuestos/comisiones omitidos por el ejercicio.

Se elige factoring para continuar la narración. Al completar la firma, el control verifica que pertenece a la versión vigente. Si se cambia el importe, la evidencia anterior no sirve para liberar el nuevo escenario. El aprobador ficticio registra su decisión; tesorería confirma y reserva recursos; operaciones y checker registran el desembolso simulado.

### 10.2 Flujos puntuales

Supuestos adicionales: caja propia inicial CLP2.500.000; buffer mínimo D6 CLP500.000; deuda dispuesta CLP7.840.000 al inicio, con principal/interés exigibles el día30; costo variable externo pagado al originar; no otros flujos ni impuestos. El buffer es una restricción de liquidez, no gasto ni pérdida esperada.

| Fecha / concepto | Movimiento CLP | Caja proyectada CLP |
|---|---:|---:|
| Día0, caja propia inicial | +2.500.000,00 | 2.500.000,00 |
| Día0, disposición de deuda | +7.840.000,00 | 10.340.000,00 |
| Día0, anticipo al proveedor | −9.800.000,00 | 540.000,00 |
| Día0, costo externo | −12.000,00 | 528.000,00 |
| Día30, cobro íntegro del derecho | +10.000.000,00 | 10.528.000,00 |
| Día30, devolución principal de deuda | −7.840.000,00 | 2.688.000,00 |
| Día30, costo financiero | −78.400,00 | 2.609.600,00 |

Caja final menos caja propia inicial = CLP109.600 de excedente realizado en el escenario sin incumplimiento. MC1 esperado = CLP69.600 porque considera EL gerencial40.000; no se vuelve a pagar EL como si fuera una transferencia. Con 12 minutos de trabajo a tasa TDABC200/min, MC2 esperado=67.200, sin convertir el costo asignado en pago adicional si el pool ya está presupuestado.

Después del cobro puntual, caja libre sobre el buffer=2.109.600. Una nueva operación que requiera salida total CLP1.900.000 podría superar esta comprobación de caja, dejando709.600; aún necesita sus propios controles de riesgo, fondeo y formalización. La caja es una condición necesaria, no una aprobación.

### 10.3 Atraso sin prórroga y atraso con prórroga son escenarios distintos

Si el cobro se desplaza al día40 y la deuda vence igualmente el día30, la proyección antes de resolver el déficit es `528.000 − 7.840.000 − 78.400 = −7.390.400`. Es una **brecha teórica de caja**, no un saldo financiado ni una deuda nueva creada por el sistema. Para conservar buffer500.000, la necesidad no resuelta es7.890.400. La nueva salida1.900.000 no es admisible por esta tesorería; añadirla elevaría esa necesidad a9.790.400.

En otro escenario, una autoridad ficticia aprueba explícitamente extender la deuda 10 días, con las mismas condiciones de tasa. Fondeo total exacto antes de cuantizar=104.533,333…; importe contractual104.533,33; costo adicional26.133,33. La caja queda528.000 hasta el cobro del día40 y, tras pagar principal/interés, termina2.583.466,67. MC1 esperado disminuye a43.466,67 conservando EL y demás supuestos; excedente de caja sin default=83.466,67.

En el intervalo, caja libre sobre buffer sigue siendo28.000. Incluso con prórroga, la nueva operación de1.900.000 debe esperar o buscar recursos autorizados. Esta conexión entre atraso de cartera y oportunidades no financiables demuestra el problema financiero mejor que una tarjeta aislada de mora. El costo financiero no se imputa a la espera documental previa a tomar deuda, salvo que exista deuda realmente viva durante esa espera.

### 10.4 Guion mínimo de demostración

Mostrar una oportunidad y la evidencia de necesidad; abrir empresa/red; comparar cotizaciones elegibles; explicar riesgo/exposición; localizar firma pendiente; corregir versión en D6; registrar decisión humana simulada; observar reserva y desembolso sintético; comparar cobro puntual con atraso; comprobar bloqueo de la nueva operación; abrir el puente de margen y conciliación. Cada pantalla debe mostrar fecha/corte, moneda, versión, supuesto y carácter sintético.

### 10.5 Sensibilidad conjunta de rapidez, precio y línea

Se conserva factoring UNIT-FCT, con EAD nominal y costo externo12.000 por operación. El descuento q es **cargo total del caso de30 días sobre nominal**, no una tarifa de mercado ni tasa universal. Cada fila cambia solo lo indicado; las alternativas no se suman.

| Cambio D6 | Efectivo al proveedor | MC1 esperado | Recursos o control afectado |
|---|---:|---:|---|
| Referencia: F10M, q2%, fondeo12%,30d | 9.800.000 | 69.600 | Propios1.960.000; deuda7.840.000 |
| q baja de2% a1,8%, mismos demás supuestos | 9.820.000 | 49.440 | Propios1.964.000; deuda7.856.000. El cliente recibe20.000 más y el margen baja20.160 por el fondeo adicional |
| Tasa de fondeo sube12%→15% anual, mismo precio | 9.800.000 | 50.000 | Interés98.000; no hay mayor dinero entregado al cliente |
| Cobro y deuda prorrogada30→40d a12% | 9.800.000 | 43.466,67 | Recursos se recuperan10 días después; requiere prórroga explícita |
| Se eliminan2 días de espera anteriores a tomar deuda | 9.800.000 | 69.600 | Interés incremental ahorrado0 bajo estos supuestos; posible conversión adicional sigue por demostrar |
| Nuevo derecho elegible de12M, q2%,30d | 11.760.000 | 85.920 | Deuda9.408.000; propios2.352.000; propios+CV+buffer=2.864.000 |

Para la última fila, supóngase adicionalmente un límite de cliente15M, capacidad de línea externa8M y la misma caja propia2,5M/buffer500k. Aunque el límite comercial permita12M, faltan1.408.000 de capacidad de deuda y364.000 de recursos propios para ese perfil. No se financia aumentando la etiqueta «línea aprobada». Antes de considerar riesgo/documentos, los techos nominales matemáticos aproximados son10,204M por fondeo y10,143M por caja propia; el menor aún debe cruzarse con los demás límites y con el nominal del derecho realmente existente. No se incrementa una factura de10M para utilizar un cupo mayor.

La rebaja de precio requiere una autoridad humana y límites definidos. El motor puede mostrar un precio de equilibrio bajo supuestos, pero debe aclarar qué cubre: MC1=0 todavía no cubre capacidad, fijos ni costo del capital propio. No propone automáticamente ese precio como mínimo institucional ni compensa una tasa baja ocultando comisiones. El hallazgo de negocio es que rapidez, precio y líneas deben revisarse juntos; competir solo reduciendo el descuento puede reducir el margen y exigir más capital.

## 11. Caso económico del producto: crecer consume capital

**Modelo SR001-ECON-001 v0.1.** Ejercicio D6 nuevo, separado de R13/SC06 y de A1/A2. No es presupuesto, cotización de proveedores, predicción comercial ni recomendación de inversión. Sirve para mostrar cómo debería decidirse una inversión institucional en FOI. La construcción de un portafolio profesional tiene además un objetivo de aprendizaje que no se monetiza aquí como salario garantizado.

### 11.1 Perspectiva, hipótesis y puente causal

Perspectiva: **flujo esperado al accionista, después del costo de deuda**, de una financiera ficticia que incorpora FOI y logra operaciones incrementales. La tasa15% anual es un **Ke sintético**, no un WACC calculado ni una tasa exigida por Credyt. Los ingresos de FOI como eventual proveedor SaaS son otra perspectiva y no se mezclan. Horizonte24 meses; inversión tecnológica pagada9.000.000 en mes0; operación tecnológica/mantenimiento/QA/formación600.000 por mes desde1 a24. TCO tecnológico nominal23.400.000, antes de adquisición comercial variable, recursos para financiar cartera, impuestos y conceptos no incluidos.

Los primeros tres meses no generan beneficios en este supuesto; en4–24 hay21 ciclos mensuales. El costo fijo600.000 se compone ilustrativamente de tecnología120.000, mantenimiento280.000, QA/gobierno100.000 y formación/soporte100.000. Son supuestos presupuestarios, no tarifas de Cloudflare/Supabase ni costo real del trabajo de Dante. El contrato institucional debe distinguir trabajo propio no desembolsado y costos efectivamente pagados; aquí todos esos importes se suponen pagados para hacer coherente la perspectiva de caja.

Se modelan oportunidades calificadas incrementales `Q`, conversión comercial `c` y proporción que termina financiada tras riesgo/formalización/fondeo `a`. `N=Q×c×a` es cantidad **esperada** mensual. Fracciones como52,8 son expectativa, no número de operaciones realmente ejecutadas. Debe demostrarse adicionalidad respecto del contrafactual; clientes transferidos entre canales, operaciones que habrían ocurrido igualmente o cartera refinanciada no se cuentan otra vez.

Cada operación reutiliza los importes unitarios históricos: nominal10M, desembolso9,8M, deuda7,84M, propios1,96M y MC1 esperado69.600. Se añade costo de adquisición incremental12.000 por operación, distinto del costo operativo externo12.000 ya restado dentro de MC1. La contribución incremental para el modelo es57.600. No se resta de nuevo CF, CV o EL. Para este calendario mensual independiente, ambos costos externos se suponen pagaderos al cierre del ciclo, junto con los demás flujos operativos; si se pagaran al inicio, habría que agregar la necesidad transitoria de caja y su fecha. El ejercicio supone que los faltantes de recuperación esperados están representados una vez por EL al cierre del ciclo; no es una modelación contable ni una previsión real de pagos.

La actividad incremental exige capacidad, fondeo y capital. Con ciclos de un mes, el desembolso promedio simultáneo es `N×9,8M`, la deuda necesaria `N×7,84M` y los propios en cartera `N×1,96M`. Se añade una reserva de liquidez D6 equivalente a5% del desembolso, `N×0,49M`. Recursos propios inmovilizados totales `K=N×2,45M`. El fondeo externo debe estar disponible y renovable bajo contrato; no es asumible en un caso real por tener una oportunidad comercial. Su principal es capacidad y flujo de financiamiento, no gasto: al inicio, deuda recibida menos anticipo y buffer deja la inversión propia K; en ciclos intermedios se netean principal recuperado y nuevo desembolso bajo el supuesto explícito de renovación disponible, y al final se devuelve la deuda y se libera K. El interés ya se restó dentro de MC1.

Un modelo sin deuda exigiría flujos sobre el activo completo y una tasa congruente con esa perspectiva. No se suman desembolso total, aporte propio y préstamo como tres inversiones ni se resta el costo de deuda otra vez por usar WACC. Los impuestos se excluyen de manera explícita en este ejercicio; un caso institucional necesitará conciliación de flujos e impuestos antes de decidir.

K sale al final del mes3 para iniciar los ciclos y retorna al final del24 tras el cobro del último ciclo. El escenario supone liquidar esa cartera incremental al horizonte; no se puede simultáneamente devolver K y afirmar que sostiene actividad perpetua. No se añade valor terminal del software. Si el negocio continúa, debe modelarse el capital que permanece comprometido y el valor terminal coherente. Refinanciación, pérdidas extremas, reservas adicionales y desfases intramensuales quedan para sensibilidad; esta simplificación no prueba solvencia.

La devolución íntegra esperada de K presupone que las pérdidas del ejercicio se absorbieron una vez en la contribución y que no queda cartera fuera de horizonte. No se vuelve a reducir K por esas mismas pérdidas. Si se modelan explícitamente default, recuperaciones tardías o capital no recuperable al cierre, debe sustituirse ese puente simplificado y recalcularse la contribución, evitando duplicidad de EL y pérdida final.

### 11.2 Fórmulas versionadas

`k = (1+15%)^(1/12) − 1` es tasa mensual equivalente D6; no se divide15% por12.

`FC0 = −9.000.000`.

`FC1 = FC2 = −600.000`.

`FC3 = −600.000 − K`.

`FCt = N×57.600 − 600.000`, para t4…23.

`FC24 = N×57.600 − 600.000 + K`.

`VAN = Σ FCt/(1+k)^t`, t0…24. TIR mensual es la tasa que hace VAN0; anual efectiva `(1+TIR_m)^12−1`. Para este vector con un solo cambio de signo, la raíz calculada es única en el dominio económico. En vectores futuros con múltiples cambios, no se mostrará una TIR única sin análisis. Payback simple se reporta por primer fin de mes acumulado no negativo; no se presenta como payback descontado.

ROI de caja del horizonte se define aquí como `neto acumulado / desembolsos brutos de inversión tecnológica, gasto fijo y capital comprometido`. No es ROIC, ROE ni una métrica institucional. La recuperación de capital aparece en entradas, por lo que cancela el principal en el numerador; su inmovilización sigue afectando el denominador y el VAN. El VAN es la comparación económica principal.

### 11.3 Escenarios calculados

| Entrada/resultado CLP salvo indicación | Prudente | Base | Favorable |
|---|---:|---:|---:|
| Oportunidades calificadas adicionales/mes | 100 | 160 | 220 |
| Conversión comercial c | 20% | 25% | 30% |
| Proporción financiada posterior a | 60% | 70% | 80% |
| Operaciones esperadas N/mes | 12 | 28 | 52,8 |
| Contribución neta mensual antes de fijo FOI | 691.200 | 1.612.800 | 3.041.280 |
| Capacidad de deuda externa requerida | 94.080.000 | 219.520.000 | 413.952.000 |
| Propios en cartera más reserva K | 29.400.000 | 68.600.000 | 129.360.000 |
| VAN incluyendo K | **−15.287.404,63** | **−7.017.904,91** | **5.799.819,67** |
| VAN si se omitiera K, comparación metodológica | −9.127.539,62 | 7.355.113,45 | 32.903.225,72 |
| Neto acumulado24 meses | −8.884.800 | 10.468.800 | 40.466.880 |
| ROI de caja definido arriba | −16,83% | 11,38% | 26,49% |
| TIR anual efectiva del flujo completo | −13,22% | 8,18% | 18,26% |
| Payback simple por cierre mensual | No recupera en24 meses | Mes24 | Mes24 |

La tasa de descuento anual supuesta es15%. Por eso el escenario base puede tener excedente nominal positivo, TIR positiva y VAN negativo. Omitir el capital transforma artificialmente su VAN de−7,02M en+7,36M. Los valores no prueban que FOI sea o no rentable en Credyt; muestran que el estudio debe medir el fondeo y el capital necesarios antes de prometer ingresos adicionales.

Con estos supuestos, el umbral de VAN0 es aproximadamente **41,58 operaciones esperadas adicionales por mes** desde el mes4. Se deriva de dividir el valor presente de inversión y costos fijos por el beneficio unitario descontado neto del costo temporal de inmovilizar2,45M por operación simultánea. Es un umbral de este modelo, no una meta comercial propuesta ni una probabilidad de éxito. Cero beneficio y sin ampliar cartera arroja VAN−21.489.529,43.

### 11.4 Qué medir antes de convertirlo en decisión

Se requieren cohortes comparables de oportunidades y causas de pérdida; tasa de aprobación/firma/fondeo; contribución por producto y ciclo; capacidad práctica y cuello de botella; desembolsos y recuperaciones por fecha; costo marginal de adquisición; condiciones y headroom de líneas; capital/reserva; calidad y pérdida; costos de implantación/soporte y evidencia de adopción. La liberación de horas se reporta aparte y solo se convierte en ahorro de caja cuando existe una acción presupuestaria verificable.

El beneficio de mejor recuperación no se suma a una mejora de EL si representa los mismos pesos. El beneficio comercial y de rapidez no se suman cuando describen las mismas operaciones nuevas. Menor fondeo por cobrar antes se distingue de menor plazo preoriginación, que no ahorra interés si aún no se tomó deuda. Cada beneficio debe tener ID, contrafactual, dueño, medición, dependencia, realización y control de solapamiento.

Sensibilidades siguientes: atraso de lanzamiento, tasa/capacidad de fondeo, plazos de30/45/60 días, mora y dilución, conversión y ticket, concentración, costo incremental de personal, pérdida de elegibilidad de activos y recuperación parcial del capital al cierre. El gasto tecnológico real se verificará al definir contratos técnicos; no se usan planes gratuitos o precios actuales no comprobados para prometer TCO.

**Sensibilidad de restricción, previa a rentabilidad:** si el contrato D6 exige fondeo80% y no existe una línea utilizable, las oportunidades no producen operaciones financiadas: N factible=0 y no se inmoviliza K para una cartera inexistente. Si se pagan de todos modos inversión y costos tecnológicos previstos, VAN=−21.489.529,43. Un esquema100% propio sería otra alternativa con otros límites y flujos, no una financiación automática inventada. Antes de aplicar cualquier tasa de conversión, el motor debe limitar la actividad por cupo, capital, operación y fechas; el máximo comercial nunca reemplaza ese cálculo.

## 12. Primer incremento: alcance que demuestra el sistema completo

### Opción recomendada de dominio

**Factoring completo + confirming compacto:** una red ficticia con un comprador ancla, dos proveedores, una oportunidad y varios casos controlados; cotización y análisis determinísticos; expediente con bloqueos; decisión humana simulada; reserva y calendario de capital; colocación/cobro/conciliación sintéticos; margen y evidencia. Confirming añade el programa del comprador y la elección de anticipo; evita rehacer todo el motor. Ordering/leasing/crédito genérico quedan catalogados y fuera de ejecución inicial.

La alternativa menor es factoring completo sin confirming: reduce trabajo en programas de comprador, multiproveedor y límites, manteniendo el recorrido comercial-financiero. La alternativa mayor añade ordering y conversión orden→factura: enseña riesgo de ejecución, pero introduce hitos, desembolsos parciales y transición de exposición; solo conviene después de demostrar la base. No se estima un plazo de software desde cantidad de módulos; PE-00/PE-05 deben fijar dependencias, capacidad y estimación por paquetes tras aprobar alcance.

### Criterios de aceptación candidatos de dominio

| ID | Resultado observable futuro | Negativo o frontera indispensable |
|---|---|---|
| DOM-01 | Oportunidad conserva fuente, fecha e incertidumbre y llega a necesidad/solicitud | No se convierte en aprobado por existir una señal |
| DOM-02 | Empresa tiene roles distintos y exposición por derecho único | Dos cedentes del mismo pagador no ocultan concentración; un derecho no se duplica |
| DOM-03 | Cotización muestra efectivo, costo, fechas y fórmula/versiones | Alternativa confirming sin programa elegible queda impedida, no recomendada por tasa |
| DOM-04 | Firma corresponde a oferta/contrato vigente | Cambio de importe invalida controles dependientes; no reutiliza firma antigua |
| DOM-05 | Revisión, decisión, formalización, recursos y movimiento son ejes distintos | Aprobación de riesgo no genera caja ni estado pagado |
| DOM-06 | Toda decisión humana simulada tiene autoridad, razones, límites y vigencia | Comercial no se autoaprueba ni salta maker/checker donde se exige |
| DOM-07 | Reserva→consumo mantiene disponible correcto | Dos solicitudes no gastan el mismo cupo; timeout no libera reserva sin evidencia |
| DOM-08 | Liquidez se prueba en todas las fechas relevantes | Cobro tardío no prorroga deuda; caja negativa aparece como brecha no resuelta |
| DOM-09 | Fondeo se calcula por tramos realmente vivos | Espera sin deuda no genera interés; principal no se registra como gasto |
| DOM-10 | MC1, MC2, resultado y caja se reconcilian por concepto | EL no se paga otra vez, TDABC liberado no se presenta como ahorro salarial |
| DOM-11 | Pago parcial/múltiple conserva derecho/movimiento/aplicación | Cobro no aplicado permanece visible; neto0 con bruto>0 no concilia |
| DOM-12 | Reverso parcial/final conserva remanente por hoja | No negar el original completo dos veces ni restaurar remanente por reaplicar |
| DOM-13 | Ratios/PD/EL tienen horizonte, denominador y calidad | N/D por dato requerido ausente; no tratar PDD6 como scoring validado |
| DOM-14 | Escenarios y cortes no se mezclan | Alternativas sobre la misma factura no se suman como nueva cartera |
| DOM-15 | Business case incluye capital y diferencia caja/capacidad | Beneficios duplicados, financiación automática o crecimiento sin recursos se detectan |
| DOM-16 | Usuario puede explicar todo el caso y cambiar un supuesto | Defensa propia usa evidencia; QA de cálculos no acredita dominio profesional personal |

La aritmética de las tablas fue comprobada para este documento. DOM-01…16 son criterios para pruebas futuras y revisión de diseño; **ninguno se declara PASS de aplicación**.

## 13. Dependencias, riesgos y retorno a PE-00

| ID / prioridad | Riesgo o dependencia | Dueño propuesto / cierre |
|---|---|---|
| FIN-G01 / P1 | Nuevo alcance no aceptado, G51 pendiente | PE-01/PE-00 presentan alternativas y propietario decide |
| FIN-G02 / P1 | Reservar y liberar capital agrega estado de negocio frente al M01 antiguo efímero | PE-03/05/07: definir persistencia sintética, concurrencia, idempotencia y autoridad antes de G52 |
| FIN-G03 / P1 | Condiciones reales de productos y aplicabilidad jurídica desconocidas | PE-02/gobierno: reglas D6 explícitas; institucional requiere evidencia/autorización |
| FIN-G04 / P1 | Fondeo/capital/conversión reales D7 | PE-02/PE-01: no convertir business case D6 en promesa; medir primero |
| FIN-G05 / P1 | Confirming confundido con descuento universal de facturas | PE-01/02/03: programa comprador y requisitos visibles; caso negativo DOM03 |
| FIN-G06 / P1 | Seguridad/LIMIT14 y reserva técnica no resueltos | PE-05/SA14/PE-07: conservar SEC20-B04; no autoaceptar por este diseño |
| FIN-G07 / P2 | Catálogo completo diluye primer producto | PE-00/PE-01: factoring+confirming acotados; extensiones explícitas |
| FIN-G08 / P2 | Modelos históricos con escalas/particiones diferentes | PE-02/03/05/SA19: versionar y conservar expected; no universalizar redondeo |
| FIN-G09 / P2 | Cupos de grupo, garantías y relaciones sin evidencia | PE-03/02: procedencia/vigencia, no compensación doble ni grafo inventado |
| FIN-G10 / P2 | Excedente de caja, beneficio esperado y devengo confundidos | PE-02/UX/QA: etiquetas y puentes visibles; FIN03/06 N/D sin contrato contable |
| FIN-G11 / P2 | Taxonomía «líneas de proveedores» u «ordering» atribuida indebidamente a Credyt | PE-01/discovery: confirmar significado, mantener hipótesis sin bloquear diseño genérico |
| FIN-G12 / P2 | OLA1 originales, R07-C original, R11 privado, R12 licencias y otros límites históricos | PE-00/PE-08 conservan registro; ningún supuesto nuevo los cierra |

**Próximo gate:** revisión documental independiente y decisión de alcance del propietario; no programación. La revisión debe discutir especialmente capital incremental, comparabilidad de productos, invalidez por cambio de versión y cómo una persistencia sintética interactiva cambia el contrato antiguo de solo lectura/DRAFT efímero.

**Entregables de esta unidad:** este documento; `SOURCES.json` con fuentes y SHA; `NUMERIC-EVIDENCE.json` con contratos D6 y comprobación documental. Los cache de lectura no son documentos nuevos del producto. No se hicieron escrituras GitHub, comunicaciones comerciales, acceso a Credyt, operaciones financieras, programación de aplicación ni cambios a main.
