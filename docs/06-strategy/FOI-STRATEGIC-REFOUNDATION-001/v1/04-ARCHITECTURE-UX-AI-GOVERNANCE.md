# Arquitectura empresarial, experiencia, IA y gobierno — candidato V1

**FOI-STRATEGIC-REFOUNDATION-001 · PE-00 · 2026-12-07**  
Estado DOCUMENTED; configuración, código, interfaces y pruebas **NOT_RUN**. El destino GitHub + Cloudflare + Supabase PostgreSQL se conserva; las decisiones de ingeniería se congelarán en G52 y no se activan aquí.

## 1. Lo reutilizado y el cambio material

Se recuperan PE-03/04/05/06/07/08 y sus especialistas, particularmente modelo/granos, autoridad viva, vía única de negocio Worker→PostgreSQL, motor determinístico, contratos de estados/errores, accesibilidad y pruebas negativas. [Ledger histórico PE-00](https://github.com/dante59/Financial/blob/ed23f47c7cdf6168d628296f195f2a91e1493250/docs/05-engineering/DISPATCH-REGISTER.json).

R07-D y R08 ya compararon reglas/SQL, automatización, ML, LLM, RAG, agentes y MCP, y describieron controles. Se extienden esas conclusiones hacia un recorrido comercial y financiero más completo. No se vuelve a afirmar que los mocks históricos eran modelos, conectores o seguridad reales.

La diferencia técnica mayor frente a M01 es **proponer comandos que modifican únicamente una simulación D6 persistente**: completar un pendiente, registrar una decisión humana ficticia, reservar capacidad sintética o aplicar un pago sintético. El M01 histórico permitía READ/CALC/DRAFT efímero. Por tanto, no basta reutilizar su API sin cambio: se requieren nuevo contrato de permisos, estados, concurrencia, idempotencia, auditoría y reset de escenarios, sujetos a SR-D03/G51/G52.

No se crean conectores financieros reales. “Aprobación simulada” es un dato de demostración y no una aprobación crediticia operativa. El sistema deberá mostrar esa condición tanto en UI como en evidencia exportada.

## 2. Dominios y propiedad de información

Propuesta inicial: **una aplicación modular con una base PostgreSQL**, separando responsabilidades lógicas y evitando microservicios prematuros. Un módulo no implica un despliegue separado.

| Dominio | Entidades o conceptos candidatos | Regla central y consumidor |
|---|---|---|
| Empresas y relaciones | Empresa, rol contextual, relación comercial, grupo, ancla, proveedor | La misma empresa puede ser proveedor y comprador; no duplicar identidades por producto |
| Comercial | Señal, oportunidad, necesidad, interacción sintética, siguiente tarea, razón de pérdida | Necesidad confirmada y elegibilidad son hechos distintos; originación consume una solicitud explícita |
| Productos y precios | Definición/versiones de producto, cotización, parámetros, flujo fechado | Un precio siempre conserva su base, plazo, comisiones, moneda, vigencia y supuestos |
| Expediente | Solicitud, requisito, evidencia sintética, tarea, firma simulada, dependencia | Documento presente no significa verificado ni contrato formalizado |
| Riesgo y decisiones | Evaluación, hallazgo, límite, exposición, decisión humana simulada | Comercial no se autoaprueba; cambios materiales invalidan la decisión anterior |
| Capital y fondeo | Fuente de recursos, compromiso, reserva, disponibilidad temporal, asignación | Cupo no equivale a caja; reserva consume capacidad una vez y se vincula a versión/identidad |
| Cartera | Derecho, operación, vencimiento, movimiento de caja, aplicación, reverso | Separar dinero recibido de su aplicación; reversar solo remanente elegible, preservando eventos |
| Resultados y evidencia | Costo, medición, resultado de cálculo, fuente, evento, manifest | Todos los números pueden reconstruirse por versión/contexto; no contar principal como ingreso |
| Identidad y control | Principal, sesión, rol/grant, epoch, política, recurso, auditoría | Autorización efectiva antes de recuperar hechos y antes de emitir salida protegida |

Esto es un modelo conceptual. No se declara un ER físico, migración, esquema API ni mecanismo transaccional listo para implementar. PE-03 debe reconciliarlo con sus 21 familias históricas y el conjunto realmente seleccionado, evitando tablas duplicadas para conceptos equivalentes.

### Contexto mínimo de una operación

Identidad de escenario/tenant, empresa y rol, producto y versión, moneda, corte temporal, calendario, política de cálculo, cotización/decisión vigentes, fuente y eventos. Claves de UI, API, DB y evidencia deben transportar el mismo contexto. Un identificador enviado por el navegador no concede acceso.

Tiempos diferentes: fecha del hecho, momento en que fue conocido, registro, vencimiento, valor financiero y corte analítico. Se mantiene la convención histórica de intervalos/flujos con sus versiones; si se cambia, se documenta la migración conceptual. Esto evita anticipar información en riesgo y mezclar cartera actual con un escenario pasado.

## 3. Flujo de datos y acciones

```mermaid
flowchart TD
    A["Comercial: oportunidad y necesidad"] --> B["Expediente y cotización versionada"]
    B --> C["Riesgo y límites"]
    B --> D["Documentos y firmas simuladas"]
    C --> E["Decisión humana simulada"]
    D --> F["Control final de preparación"]
    E --> F
    G["Tesorería: caja y fondeo"] --> F
    F --> H["Colocación D6 y cartera"]
    H --> I["Recuperación y conciliación"]
    I --> G
    H --> J["Margen y evidencia"]
    I --> J
```

La figura es un mapa conceptual de dependencias, **no un BPMN validado ni el proceso observado de Credyt**. El modelo exacto cambia por producto. La decisión de riesgo puede preceder a determinadas firmas, y una reserva puede tener vigencia condicionada; el contrato debe explicitar qué permite cada transición. Ningún diagrama sustituye los predicados de control.

### Eventos candidatos

Señal registrada, necesidad confirmada, cotización calculada/versionada/caducada, antecedente verificado, control requerido, firma simulada registrada, evaluación revisada, decisión emitida/inválida, reserva creada/consumida/liberada, desembolso simulado, pago recibido, pago aplicado, reverso y exposición recalculada.

Cada evento debe identificar actor autorizado, comando/idempotency key, instante, contexto, versión previa/nueva, motivo y referencias. Los nombres son candidatos; los eventos de dinero y exposición deberán compartir una transacción o un protocolo de recuperación formal. No se propone Kafka, un broker ni event sourcing integral por defecto. Un registro de eventos con datos transaccionales puede ser suficiente para la primera aplicación.

### Estados por ejes

| Eje | Estados ilustrativos | Confusión que se evita |
|---|---|---|
| Comercial | detectada, contactada en D6, necesidad definida, descartada | Prospecto no significa cliente aprobado |
| Expediente | incompleto, en verificación, con observaciones, completo | Completo no significa libre de riesgo |
| Riesgo | pendiente, observado, aprobado condicionado en D6, rechazado | Aprobado no significa fondeado |
| Formalización | pendiente, en firma simulada, vigente, inválida | Una firma no reemplaza controles anteriores |
| Capital | no reservado, reservado, vencimiento incierto, consumido, liberado | Vencimiento financiero no equivale a liberación confirmada; cada reserva se concilia por identidad y estado |
| Cartera | vigente, vencida, parcial, pagada, reversada según evento | Caja recibida no significa monto totalmente aplicado |

El estado visible “listo para desembolso simulado” se calcula a partir de todas las condiciones vigentes. No es un campo que la ejecutiva pueda marcar libremente. El vencimiento/cambio de cotización, decisión o autorización obliga a revalidar.

## 4. Candidatos tecnológicos y decisiones abiertas

| Decisión candidata | Razón | Evidencia o trabajo pendiente |
|---|---|---|
| React + TypeScript + Vite para interfaz | Reutiliza orientación histórica y componentes compartidos | Versiones, librerías, estrategia de estado y accesibilidad en G52 |
| Worker con assets y API; módulos de dominio puros | Reduce fronteras desplegables en el primer producto | Compatibilidad, límites, estrategia local y seguridad de rutas |
| PostgreSQL en Supabase como destino | Contratos monetarios, relaciones, restricciones y transacciones | PostgreSQL local real, driver/pool, contexto de seguridad y migraciones |
| Una vía servidor→PG para negocio | Conserva propuesta PE05/SA20 y reduce rutas que deben tener autoridad equivalente | Rol mínimo, Data API de negocio y caminos alternativos cerrados, pruebas de revocación |
| Motor financiero determinístico | Una autoridad de importes/versiones | Biblioteca y algoritmo de precisión/rangos, oráculos independientes, calendarios |
| Python para análisis u optimización cuando aporte | Permite trabajo analítico separado del runtime web | Necesidad, transferencia de resultados, portabilidad; no asumir Python en Worker |
| Reglas antes de optimizador y LLM | Resuelve controles conocidos con salidas verificables | Comparador y beneficio adicional requerido para cada técnica |
| Integraciones mediante adaptadores futuros | Evita acoplar el núcleo a un proveedor | Contrato institucional, licencia, consentimiento, seguridad, costos y fallos |

La documentación de Cloudflare confirma rutas de conexión a Supabase/PostgreSQL y distingue conexiones directas/Hyperdrive de bibliotecas HTTP. Eso demuestra posibilidades de integración, no compatibilidad o rendimiento de FOI. No se contrata Hyperdrive ni se copia como configuración de producción el usuario administrador de un ejemplo. [T01–T02]

Los documentos actuales de Supabase y PostgreSQL muestran que roles privilegiados pueden eludir RLS. La aplicación de negocio propuesta usará roles mínimos y pruebas de allow/deny; tener RLS habilitado no basta para afirmar aislamiento. Credenciales privilegiadas nunca pertenecen al navegador. [T03–T05]

Precios, regiones, almacenamiento, límites efectivos, versiones y costo de soporte son **UNKNOWN para el proyecto** hasta fijarlos y medirlos en sus gates. Una página de producto no garantiza un presupuesto gratuito.

## 5. Contratos API conceptuales y frontera de efectos

No se entrega OpenAPI ejecutable. Se definen familias para que PE-05 concrete schemas/errores/autorización después del alcance.

| Familia | Entradas esenciales | Salidas/efectos permitidos candidatos |
|---|---|---|
| Consultar | Identidad efectiva + recurso/contexto/corte permitido | Hechos D6 minimizados, versión y permisos de acciones |
| Calcular cotización | Producto/política + inputs tipados + versión | Flujos, costo total, margen y razones; no cambia límite ni aprueba |
| Evaluar preparación | Expediente y versiones referenciadas | Bloqueos, responsables y condiciones faltantes; sin aprobar |
| Comando de simulación | Actor/grant + command ID + expected version + motivo | Transición D6 auditable, rechazo completo o resultado idempotente |
| Simular capital | Caja/compromisos/escenarios fechados y reglas | Alternativas factibles/inviables, restricciones y explicación; sin colocación real |
| Exportar evidencia | Contexto autorizado y resultado/versiones válidos | Documento íntegro acotado y actualizado; sin enlaces públicos por defecto |

Toda escritura propuesta queda restringida a escenarios sintéticos. El reset crea una nueva generación de escenario y preserva la procedencia de la anterior conforme a la retención aprobada; no borra silenciosamente eventos para hacer cuadrar el guion. Ningún campo del front confirma por sí solo actor, aprobación o dinero.

Los invariantes financieros y permisos se comprueban otra vez al ejecutar el comando. Reintentar la misma intención no genera un pago, reserva o aplicación adicional. Un resultado incierto se reconcilia mediante identidad, no mediante reintento ciego.

## 6. UX documental: una herramienta para trabajar

### 6.1 Pantalla principal de la ejecutiva

Jerarquía propuesta:

1. Bandeja de solicitudes por necesidad/urgencia, con fecha prometida solo si existe una condición válida.
2. Tres indicadores contextuales por caso: **preparación temporal, cotización y capacidad**. No semáforos que oculten incertidumbre.
3. Bloqueo principal, responsable, tiempo de espera y acción permitida.
4. Cliente/red y condiciones vigentes a un clic.
5. Historial de decisiones/interacciones D6 y motivo de pérdida o pausa.

Filtros por producto, ejecutivo, región, etapa y motivo; los filtros no mezclan monedas, cortes o escenarios. La prioridad es consultiva y explicable. Un caso con veto de riesgo no sube a “aprobado” por su margen o urgencia.

### 6.2 Wireframe documental de un expediente

| Zona | Contenido | Acción y regla |
|---|---|---|
| Cabecera | Empresa, rol, producto, monto solicitado, escenario D6, versión | Identificar sin ambigüedad qué se está revisando |
| Franja de decisión | Cuándo está preparado; costo total/condiciones; monto factible | Abrir explicación de cada restricción |
| Pendientes | Requisito, responsable, evidencia, fecha, dependencia | Completar o solicitar revisión según permiso |
| Finanzas | Nominal, anticipo, líquido, flujo, costo de fondeo/riesgo/servicio y margen | Recalcular una nueva cotización sin sobrescribir la antigua |
| Evaluación | Antecedentes, ratios, límites, alertas y decisión simulada | Reviewer autorizado, segregación de funciones |
| Capital/cartera | Reserva, compromisos, pagos esperados/reales D6 y aplicaciones | Simular sin efecto externo; nunca editar saldo final manualmente |
| Evidencia | Eventos, fuentes, versiones y razones | Revisar/exportar según autorización vigente |

No se muestran detalles de infraestructura en la experiencia comercial salvo que expliquen una indisponibilidad o decisión. “Sin permiso”, “aún no evaluado”, “dato no disponible”, “vencido”, “error” y “cero” son estados distintos.

### 6.3 Otras vistas

- **Riesgo:** comparar evaluación y exposición por deudor/grupo, revisar condiciones, pedir antecedentes o registrar decisión humana D6.
- **Tesorería:** calendario de caja por día/corte, compromisos, reservas, incertidumbre de recuperación y alternativas. Explica por qué un monto aparentemente rentable no cabe.
- **Cartera:** vencimientos/aging, entrada de caja, aplicación, diferencia y reverso; una acción no elimina el historial.
- **Gerencia:** embudo por cohorte, tiempos por etapa, margen, fondeo y concentración. Cada cifra permite llegar al caso que la compone.

Diseño responsive: en móvil se priorizan lectura, seguimiento y acciones breves; decisiones de mayor complejidad mantienen contexto suficiente y revisión explícita. No se habilita una firma legal desde una maqueta.

WCAG2.2AA se mantiene como objetivo de proceso completo: teclado, foco, etiquetas, contraste, reflow, tablas equivalentes a gráficas, estados y errores comprensibles, autenticación y export. La documentación y los tokens no demuestran conformidad. [T06]

## 7. Inteligencia y automatización por utilidad

### 7.1 Escalones de activación

| Etapa | Capacidad | Activación y prueba necesarias |
|---|---|---|
| I0 | Reglas, cálculos y explicador determinístico | Primero: exactitud, permisos, causas/rangos, pruebas negativas |
| I1 | Analítica y escenarios de proceso/capital | Datos D6 coherentes, modelo/objetivo explícitos y comparación manual |
| I2 | Asistente documental o copilot con LLM | Corpus autorizado, evaluación independiente, licencia/proveedor, presupuesto y permiso específico |
| I3 | Predicción de mora/demanda | Datos representativos, resultados maduros, corte temporal, calibración, sesgos, monitoreo y validación externa |
| I4 | Agentes especializados con herramientas | Valor incremental frente a workflow, herramientas mínimas, auditoría, límites y supervisión; nunca autonomía financiera |

Estas etapas son un orden propuesto de capacidades, no gates nuevos aceptados. La presencia de IA en la visión no obliga a incluir un LLM en B1. El explicador puede responder de manera determinística “este caso espera una firma y no tiene reserva vigente” porque esos hechos ya están modelados.

MCP es un mecanismo de interoperabilidad, no un modelo predictivo ni un permiso para utilizar sistemas. RAG añade recuperación y necesita comprobar pertinencia/vigencia/soporte; no corrige automáticamente inyección de instrucciones o falta de datos. [R07-D, R08; T07–T08]

### 7.2 Contratos de los ocho asistentes candidatos

Todos reciben identidad y alcance efectivos fuera del modelo; solo ven evidencia autorizada. Cálculos mediante motor determinístico. No aprobación de créditos, pagos, cesiones, límites ni mensajes externos autónomos.

| Asistente | Objetivo e insumo | Herramientas/salida | Abstención, evaluación y supervisión |
|---|---|---|---|
| Comercial | Preparar seguimiento desde necesidad, productos y tareas | READ + borrador interno; explica opciones y pendientes | Sin necesidad confirmada o fuente vigente: pide revisión; medir exactitud de hechos y utilidad de tarea; supervisa ejecutivo |
| Financiero | Resumir ratios y flujos versionados | READ/CALC autorizado; informe citado | No inventa estados/ratios faltantes; cotejo de importes100% con motor y definiciones; analista valida |
| Riesgo | Reunir exposición, condiciones y alertas | READ; checklist con evidencia | No infiere solvencia desde señal ni recomienda aprobación sin marco; revisión de omisiones/sesgos; responsable de riesgo |
| Documental | Clasificar/extractar material sintético autorizado | READ + propuesta estructurada, sin marcar verificado | Campos dudosos/conflictivos a revisión; precision/recall por campo y costo de error; formalización valida |
| Tesorería | Explicar factibilidad de asignación por fecha | READ/CALC; alternativas y restricciones | No cambia reservas o fondeo; reconciliar toda solución; tesorero decide |
| Cartera | Preparar revisión de atrasos y conciliaciones | READ; propuesta de investigación | No contactar ni declarar fraude; errores/false positives/coverage; cartera revisa |
| Procesos | Identificar espera/rework y causas registradas | READ/CALC sobre eventos | Correlación no causalidad; faltantes/censura explícitos; operaciones valida |
| Gerencial | Explicar variación de crecimiento/margen/capital | READ sobre métricas autorizadas y fuentes | No agrega monedas/perímetros incompatibles; cita evidencia y limita conclusiones; gerencia revisa |

Cada activación deberá fijar provider/model/prompt/tool/data versions, entrada/salida tipadas, lista permitida de herramientas, retención y presupuesto por caso. Valores concretos de tokens, latencia, concurrencia y costo quedan pendientes hasta el contrato y evaluación; no se inventa una medición.

### 7.3 Evaluación propuesta

Conjunto de preguntas y documentos D6 separados de los ejemplos usados para diseñar prompts; respuestas esperadas con soporte, contradicciones, datos faltantes y casos adversariales. Medir exactitud factual, cobertura útil, abstención correcta, citas que realmente sustentan, fugas/acciones no autorizadas, latencia y costo por tarea correcta. Un promedio alto no compensa una fuga de datos o efecto prohibido.

Si se evalúa forecasting/scoring, separar entrenamiento y prueba por tiempo y empresa cuando corresponda, evitar leakage, madurar outcomes, comprobar calibración y segmentos. Un AUC sintético histórico no es una PD calibrada de factoring Chile. Comparar con reglas y modelos simples antes de justificar mayor complejidad.

NIST AI RMF/GAI Profile ofrece un marco voluntario para identificar y gestionar riesgos; su uso como referencia no certifica FOI. OWASP describe inyección directa/indirecta y controles complementarios; el prompt por sí solo no constituye una frontera de seguridad. [T07–T08]

## 8. Seguridad: preservar los controles y ampliar lo que cambia

Se mantiene la segregación comercial/riesgo/aprobación/tesorería/cartera; los permisos de un asistente son intersección del alcance del usuario, herramienta y caso. No hay credencial amplia de un agente que conceda acceso transversal.

| Frontera | Control candidato | Evidencia requerida antes de declarar PASS |
|---|---|---|
| UI→API | Identidad, contexto y grant efectivos; validación servidor | Denegaciones por actor/recurso/propiedad, manipulación de contexto |
| API→datos | Rol mínimo, grants/RLS y claves contextualizadas | PostgreSQL real con dos identidades, joins, views y rutas alternativas |
| Decisión→comando | Versión/importe/contexto/actor/validez exactos | Cambio posterior invalida; maker no autoaprueba; replay/duplicación falla |
| Reserva→desembolso D6 | Atomicidad, revalidación y propiedad de reserva | Carrera de dos solicitudes y recuperación tras fallo parcial |
| Pago→aplicación | Idempotencia y remanente; corrección por evento | Parcial/reverso/reaplicación sin sobrerrecuperación |
| Datos→export | Reconstrucción y revisión de autoridad fresca | Límite íntegro, no salida parcial, revocación y contexto actual |
| Fuente→IA | Tratar documentos como datos, ACL antes de recuperación | Inyección, exfiltración, mezcla de escenarios y tool output adversarial |
| Restore→autoridad | No resucitar sesiones/grants revocados | Restauración aislada con reconciliación de autoridad vigente |

**SEC20-B04 sigue OPEN_G52.** Una petición que agota deadline puede seguir ejecutándose después de expirar su lease. No se readmite capacidad solo por vencimiento ni se permite que una liberación tardía afecte la reserva de otra generación. Admisión global antes de trabajo Auth costoso, cancelación/cese verificable, recuperación, algoritmo y versiones permanecen por resolver. No se confunde esta reserva técnica de recursos con una reserva financiera, aunque ambas necesitan identidad y control de concurrencia.

AUTH14/REV20 históricos exigen lecturas de autoridad frescas y explican la carrera última comprobación→emisión y los bytes ya entregados. Persistir eventos D6 añade escrituras y superficies, no permite rebajar esas garantías sin nueva decisión. El proceso G52 debe revisar qué protección concreta se sostiene y cómo se prueba; no dejar objetivos imposibles o vagos en una plantilla.

Secretos fuera de repositorio/UI/logs/prompts; logs minimizados; egress limitado; fallo seguro; exportaciones acotadas; presupuesto de consumo; vulnerabilidades y dependencias revisadas. El objetivo es reducir y comprobar riesgo, no declarar “seguridad bancaria”.

## 9. Regulación chilena: referencias verificadas y aplicabilidad pendiente

**Consulta de fuentes oficiales: 7 de diciembre de 2026.** Esta matriz identifica implicaciones de diseño y trabajo de revisión; no determina por sí sola la situación jurídica de Credyt ni certifica cumplimiento.

| Tema | Fuente primaria y hecho acotado | Implicación de diseño / límite |
|---|---|---|
| Factura y cesión | Ley19.983 regula transferencia y mérito ejecutivo con condiciones; normas SII aplicables deben verificarse en integración [L01] | Documento, aceptación, reclamación, cesión y pago son estados distintos; ninguna simulación realiza una cesión |
| Firma electrónica | Ley19.799 reconoce actos/documentos electrónicos y distingue supuestos/requisitos [L02] | Firma simulada no es firma legal; definir identidad, integridad, evidencia y prestador para uso institucional |
| Privacidad vigente y transición | Ley19.628 define protección y tratamiento de datos; Ley21.855 modifica entrada de21.719 al15oct2027 [L03–L04] | No usar una fecha histórica de1dic2026 como vigente sin revisión; diseño de minimización, finalidad, acceso y retención desde ahora |
| UAF | UAF enumera empresas de factoring entre sujetos obligados y remite a instrucciones, incluida Circular62/2025 [L05] | Due diligence/roles/controles por entidad y actividad; no ejecutar KYC/ROS ni inferir cumplimiento particular |
| LeyFintec | CMF explica servicios sujetos a RPSF y que inscripción sola no habilita servicios [L06] | Clasificar servicio real del proyecto antes de comercializarlo; software interno/demo no debe confundirse con autorización para asesoría/intermediación |
| Finanzas abiertas | CMF publicó modificación deNCG514 medianteNCG569 y FAQ que señala3jul2027 y gradualidad [L07–L08] | SFA es integración futura con requisitos/consentimiento/participación; no acceso actual universal a datos bancarios |
| Ciberseguridad | Ley21.663 incluye servicios financieros en su ámbito y distingue obligaciones/calificación [L09] | Determinar perímetro y obligaciones concretas de institución/proveedor; no trasladar mecánicamente requisitos bancarios o condiciónOIV a todos |
| IA | NIST/OWASP son referencias técnicas, no legislación chilena [T07–T08] | Mantener inventario, pruebas y supervisión; revisar normativa aplicable al caso de uso futuro |

### Corrección de vigencia que debe preservarse

La búsqueda recuperó páginas de BCN históricas que aún señalan 1 de diciembre de2026 para Ley21.719. La fuente normativa modificatoria más reciente, **Ley21.855, artículo único2**, publicada23nov2026, sustituye expresamente esa fecha por15oct2027. El documento registra esa corrección hacia delante y no sobrescribe los informes anteriores. Revalidar antes de cualquier implementación institucional. [L04]

No se concluye de esa transición que los datos de personas puedan recolectarse libremente mientras tanto. La calidad de fuente pública, finalidad, licencia y tratamiento de datos personales siguen siendo asuntos distintos. Una nómina de empresas puede contener datos vinculados a personas naturales o servir de base a perfiles; su uso no autoriza contacto indiscriminado.

## 10. Riesgos, condiciones de cierre y responsables

| Riesgo | Prioridad propuesta | Responsable de concreción | Cierre exigido |
|---|---|---|---|
| Dinero/estado/exposición incongruentes | P0 si se permite resultado falso | PE02/03/05, revisiónSA19 | Identidades, reglas contractuales y pruebas negativas independientes |
| Permisos/fuga/efecto real | P0 | PE05/03/07 | Aislamiento, autorización y ausencia de conectores/efectos no permitidos |
| Mutaciones D6 no contempladas en contrato antiguo | P1 documental | PE01/05/07 | SR-D03/G51 explícitos y nuevo contrato G52 |
| Límites/leases/cancelación B04 | P1, P0 ante integridad/fail-open | PE05/08, SA20 | Mecanismo/versiones y pruebas de carrera; no cerrado por redacción |
| Tasa atractiva con pérdida/capital insuficiente | P1 | PE02 | Precio, costo total, capital/fecha y escenarios reconciliados |
| IA inventa política o acción | P0/P1 según efecto | PE05/07 y dominio | Herramientas mínimas, abstención, casos adversariales y control humano |
| Reidentificación/licencia/prospección | P1 antes de datos reales | PE03/07 | Fuente/archivo/fin/licencia/revisión de tratamiento y permiso de integración |
| Sobrearquitectura y falta de demo | P1 de producto | PE00/01/05 | B1 finito, lista fuera de alcance y medición de tiempo de construcción |
| Confundir demo con validación institucional | P1 | PE00/01/07 | Etiquetas/guion/evidencias y acuerdos antes de faseH |
| Accesibilidad/errores impiden tarea | P1/P2 por impacto | PE04/06/07 | Prueba del proceso completo, incluida autoridad perdida y estados financieros |

## 11. Fuentes primarias de esta sección

Las fuentes sustentan hechos acotados; el diseño de FOI es propuesta del equipo. No se copiaron ejemplos de código ni se ejecutaron configuraciones. Los documentos se consultaron al corte indicado.

- **T01:** Cloudflare, [conexión a bases de datos](https://developers.cloudflare.com/workers/databases/connecting-to-databases/).
- **T02:** Cloudflare, [Supabase](https://developers.cloudflare.com/workers/databases/third-party-integrations/supabase/).
- **T03:** Supabase, [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
- **T04:** Supabase, [API keys](https://supabase.com/docs/guides/getting-started/api-keys).
- **T05:** PostgreSQL, [Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html). “current” no fija la versión que utilizará FOI.
- **T06:** W3C, [WCAG2.2](https://www.w3.org/TR/WCAG22/).
- **T07:** NIST, [Generative AI Profile, AI600-1](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence).
- **T08:** OWASP, [LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).
- **L01:** BCN, [Ley19.983](https://www.bcn.cl/leychile/navegar?idNorma=233421).
- **L02:** BCN, [Ley19.799](https://www.bcn.cl/leychile/navegar?idNorma=196640).
- **L03:** BCN, [Ley19.628](https://www.bcn.cl/leychile/navegar?idNorma=141599).
- **L04:** BCN, [Ley21.855, texto modificatorio de21.719](https://www.bcn.cl/leychile/navegar?idNorma=1230520).
- **L05:** UAF, [quiénes deben reportar](https://www.uaf.cl/es-cl/sujetos-obligados/sector-privado/quienes-deben-reportar) y [Circular62 publicada en BCN](https://www.leychile.cl/leychile/navegar?idNorma=1212282&idVersion=2025-04-03).
- **L06:** CMF, [RPSF y autorización de servicios](https://www.cmfchile.cl/portal/principal/623/w4-article-60920.html).
- **L07:** CMF, [modificación del SFA, 1jun2026](https://www.cmfchile.cl/portal/prensa/625/w4-article-110881.html).
- **L08:** CMF, [NCG569](https://www.cmfchile.cl/portal/normativa/624/w4-article-111273.html) y [NCG514/FAQ](https://www.cmfchile.cl/portal/normativa/624/w4-article-106895.html).
- **L09:** BCN, [Ley21.663](https://www.bcn.cl/leychile/navegar?idNorma=1202434).
- **H-ARCH:** [PE05 histórico](https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md), [PE07 histórico](https://github.com/dante59/Financial/blob/10c6a6697f9fb6dff75368a51625eeed071a9f93/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md).
- **H-AI:** [R07-D](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-022.md), [R08](https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-03/XEP-RESEARCH-023.md).

