# XEP-RESEARCH-009 — R04-A | Ingeniería operacional, BizOps y Operational Excellence
**Versión:** 1.0 · **Fecha:** 2026-11-30 · **OLA:** 2 · **Estado:** investigación entregada para revisión, aceptación pendiente.  
**Proyecto:** Financial Operations Intelligence & AI (FOI), laboratorio independiente.  
**Baseline:** main @ 0913cb92da44b9ee6be337607aabdf6abc7e494c. Contrato FOI-RESEARCH-MASTER-002 V2.1.  
**Alcance:** investigación y ejercicios aislados; no implementación, no MVP elegido, no R04-B ni olas posteriores. Todos los casos numéricos propios son D6 y sus resultados D5 sobre D6; CLP nominales, períodos explícitos. No son resultados de Xepelin, de un banco ni de una financiera real.

## 1. Resumen ejecutivo
La operación financiera convierte capital, información y controles en servicios utilizables. Una colocación rentable puede perder su margen por reprocesos, tiempos de espera, errores de elegibilidad, fondeo adicional o pérdida crediticia. BizOps integra estrategia, Finance, Risk, Treasury, Operations, Product y Engineering para medir y eliminar fricciones sin comprometer controles. Operational Excellence (OpExcellence, no confundir con OPEX de gastos) sostiene el resultado mediante liderazgo, procesos, calidad en origen, datos y aprendizaje. Lean mejora el flujo, Six Sigma la variabilidad, BPM el ciclo de vida, TOC las restricciones, BPR la estructura, y PDCA/Kaizen la continuidad. COPQ, TDABC y flujos incrementales traducen resultados operacionales a economía. Hallazgo principal: no sumar capacidad liberada al ahorro monetario; tampoco atribuir crecimiento a una automatización si capacidad previa, demanda, riesgo, fondeo o capital son la verdadera restricción.

## 2. Evidencia, límites y método de investigación
Consulta web normal en sucesivas búsquedas; referencias académicas, editoriales, profesionales, corporativas e institucionales abiertas o indexadas. No revisión sistemática exhaustiva de toda la literatura ni estudio causal propio. Lectura de metadata/resumen en libros y artículos restringidos; no se afirma acceso al texto íntegro donde no existió. Se consultaron 11 archivos canónicos y las ocho fichas OLA1 en el commit base; FOI-CONTINUITY-001 documenta recuperación parcial. No se descargaron datasets. D1: no se agrega afirmación interna o pública específica de Xepelin; D2: SII, NIST y EPA (los dos últimos metodológicos); D3: sin microdatos reales en esta unidad; D4: teoría, literatura y estudios de casos externos; D5: resultados matemáticos; D6: casos y supuestos; D7: OPEX, tiempos, defectos, tasas de aprobación, pérdidas operacionales, procedimientos internos y efectividad de IA de Xepelin desconocidos. Toyota se etiqueta corporativa externa. No trasladar porcentajes de terceros como predicciones propias.

**Evidencia académica.** Dumas et al. (2018, DATA-081) sistematizan BPM desde identificación hasta monitoreo; Hammer (1990, DATA-082) cuestiona el diseño previo a la mecanización. Sunder et al. (2019, DATA-102) documentan proyectos en dos bancos de consumo y subrayan gestión de cambio y selección de proyectos; generalización limitada por dos casos, no factoring B2B. Ojha y Deen (2024, DATA-103) observaron cualitativamente la aprobación de préstamos de un banco en Trinidad y Tobago; detectaron procesamiento excesivo, errores y fricciones, pero el resumen no prueba que las propuestas se ejecutaran ni cuantifica un ahorro transferible. Klapper (2006, DATA-104) explica la centralidad de las cuentas por cobrar y del comprador en factoring/reverse factoring. Kaplan y Anderson (2004, DATA-106) respaldan estimar consumo de recursos por transacción. Ninguno acredita resultados internos de Xepelin.
**Evidencia institucional/corporativa.** Toyota (DATA-084) documenta JIT y jidoka; LEI (DATA-083/085/090/091/099), ASQ (DATA-087–089/092/094–097) y Shingo (DATA-086) aportan marcos; NIST (DATA-100) precisa supuestos estadísticos. BCBS (DATA-101) sitúa riesgo operativo dentro del gobierno bancario; úsese como referencia proporcional, no como obligación universal para factoring. SII (DATA-105) describe el Registro de Cesiones; no implica libre acceso a datos de contribuyentes ni autorización de automatizar cesiones. Revisión legal por figura en R09, no aquí.

## 3. Business Operations y cadena de valor financiera
BizOps es una capacidad transversal de diagnóstico, priorización, ejecución y evaluación, no un sustituto de los responsables de riesgo y tesorería. Finanzas aporta P&L y presupuesto; Risk, políticas y exposición; Ops, ejecución y excepciones; Treasury, liquidez/costo de deuda; Producto, propuesta de valor; Tecnología, integraciones; Compliance, control; Auditoría, aseguramiento independiente. El dueño del proceso responde por desempeño de punta a punta, y los dueños de control por su eficacia.
| Dimensión | Pregunta | Métrica ilustrativa |
|---|---|---|
| Servicio | ¿Qué recibe el cliente y cuándo? | SLA, lead time, P90 |
| Calidad | ¿Llega correcto al primer intento? | FPY, defectos, rework |
| Eficiencia | ¿Cuántos recursos usa? | minutos/caso, TDABC, productividad |
| Economía | ¿Crea valor después de riesgo y costos? | MC1, MC2, COPQ, VAN |
| Seguridad | ¿Qué exposición y excepciones genera? | incidentes críticos, conciliaciones, EL |
| Capacidad | ¿Dónde se limita el flujo? | WIP, backlog, capacidad por etapa |
En factoring conceptual: cedente entrega información de factura y solicitud; análisis de deudor/cedente según recurso; revisión documental y elegibilidad; oferta y formalización; fondeo disponible y desembolso autorizado; administración de cartera, recaudo y conciliación. En confirming/reverse factoring: comprador valida cuentas por pagar, proveedor puede anticipar según contrato, comprador cumple obligación al vencimiento; controlar duplicidad y aceptación. En plataforma intermediaria, ingreso por servicios y exposición retenida pueden ser distintos del balance de una financiera. No son AS-IS observados de empresas ni diagramas BPMN (reservados a R04-B). Separar solicitud, factura, operación financiada, deudor, evento y pago; una solicitud puede incluir varias facturas y las rechazadas también consumen capacidad. El flujo de información precede o acompaña el monetario; aprobar no significa desembolsar ni registrar ingreso. La eficiencia no justifica crédito fuera de política.

## 4. BPM, BPR y Operational Excellence
**BPM (DATA-081):** inventariar procesos, priorizar por valor/riesgo, descubrir cómo funcionan realmente, medir tiempos/costos/fallos, diseñar mejoras, implementarlas bajo control y monitorear. Entradas, salidas, propietarios, objetivos, excepciones, riesgos y métricas deben quedar documentados; entrevistas no sustituyen observación ni registros. Los resultados del proceso completo prevalecen sobre la métrica de una sola área.
**BPR (DATA-082):** considerar rediseño estructural si handoffs, sistemas aislados o duplicación impiden mejorar incrementalmente. Ejemplo hipotético: una captura única versionada de datos empresariales y documentos verificables frente a varias transcripciones, con accesos autorizados y controles independientes. Antes de decidir: delimitar resultado, inventariar controles, evaluar riesgos y costos, simular, probar con datos seguros, planificar transición/rollback. No eliminar maker-checker, trazabilidad o evidencia de autorización para reducir clics.
**Operational Excellence (DATA-086):** desarrollar sistemas de dirección que alineen cultura, aprendizaje, cliente, flujo y calidad. Propuesta FOI: revisión diaria de casos detenidos (sin publicar información privada), revisión semanal de causas y capacidad, mensual de P&L, EL, COPQ y beneficios; responsables de métricas y de corrección, escalamiento por severidad y validación independiente. No premiar volumen a costa de fraude, PD o calidad. OPEX es gasto de operación, no la disciplina de excelencia. Un sistema excelente exige precisión, resiliencia, experiencia y sostenibilidad, además de eficiencia.

## 5. Lean Management: valor, flujo y desperdicio
Lean (DATA-083/084/085) se origina en TPS y enfoca valor para el cliente, cadena de valor, continuidad del flujo, trabajo puxado por necesidad y mejora continua. Jidoka inspira detener el flujo ante anomalías, JIT trabajar oportunamente, no saturar de trabajo etapas sin capacidad. Adaptación a servicios: un caso pendiente es WIP informacional, no stock físico; asegurar capacidad de contingencia, SLAs y controles obligatorios.
| Desperdicio clásico | Ejemplo financiero D6 | Acción propuesta |
|---|---|---|
| Sobreproducción | cotizaciones no solicitadas | filtrar demanda elegible |
| Espera | cola de documentos | distinguir espera interna/externa, alertar |
| Transporte | reenvíos entre herramientas | acceso autorizado a fuente común |
| Sobreprocesamiento | recaptura de datos | capturar una vez, validar versiones |
| Inventario | expedientes sin decisión | límites de WIP y priorización |
| Movimiento | búsquedas manuales | expedientes indexados y trazables |
| Defectos | inconsistencia de datos | validación de formato y revisión |
| Talento (extensión) | analista hace copia manual | dedicar a excepciones/criterio |
Clasificar trabajo en VA, necesario no-VA (p. ej. controles exigibles) y desperdicio eliminable; no confundir todo control con desperdicio. Muda=desperdicio, mura=irregularidad (picos al cierre), muri=sobrecarga (horas extra sostenidas). Gemba en servicios: observar ejecución real, anonimizar expedientes, registrar interrupciones; no basar causalidad solo en percepción. Poka-yoke: impedir que un expediente incompleto avance por error, sin presumir elegibilidad por pasar formato. Kanban/WIP visual: limitar casos activos por capacidad; no bloquear urgencias justificadas ni cambiar prelación contractual. Nivelar demanda cuando sea posible sin negar servicio o acortar revisiones.

## 6. Six Sigma, variabilidad y medición
Six Sigma (DATA-087) reduce errores y dispersión. VOC (voz del cliente) se convierte en CTQ medible: tiempo de decisión desde expediente completo; consistencia nominal/moneda/deudor/vencimiento; exactitud de instrucción; conciliación; trazabilidad. CTQ críticos no se compensan con velocidad. Defecto = incumplimiento definido, unidad = caso, oportunidad = verificación binaria aplicable, caso defectuoso = al menos un defecto. Una unidad puede contener varios defectos.
- DPU = defectos/unidades.
- DPO = defectos/oportunidades totales aplicables; con número fijo o: defectos/(N × o).
- DPMO = DPO × 1.000.000; no comparar oportunidades arbitrariamente distintas.
- FPY = unidades que cumplen a la primera sin corrección / unidades evaluadas (incluye fallas descubiertas después dentro de ventana definida; cohortes maduras).
- RTY = producto de rendimientos condicionales por etapa sobre población que entró sin defectos previos; ejemplo 0,98×0,95×0,99=92,169%; no multiplicar denominadores incongruentes.
- Tasa de retrabajo = casos con rework / casos elegibles; distinta de DPU y de tasa de rechazo válido.
- Cp=(USL−LSL)/(6σ); Cpk=min[(USL−μ)/(3σ),(μ−LSL)/(3σ)]. Para un atributo continuo estable aproximadamente normal con límites bilaterales, ejemplo μ=10 min, σ=1 min, LSL=6 y USL=14: Cp=Cpk=1,333. Si μ pasa a 11, Cp igual y Cpk=1. No usar LSL=0 ficticio para SLA unilateral; para tiempos sesgados utilizar percentiles y tasa de incumplimiento. NIST DATA-100: estabilidad, suficiencia de observaciones, normalidad e independencia pertinentes.
- 3,4 DPMO es convención industrial Six Sigma con desplazamiento de 1,5σ, no objetivo legal ni garantía de ausencia de incidentes. Un fallo de autorización o pago es material aunque sea infrecuente.
**Plan de medición:** id caso, tipo, complejidad, fechas UTC y calendario, oportunidad aplicable, defecto único por CTQ, responsable funcional, evidencia/revisor, severidad, estado y versión regla. Distinguir tiempo activo de espera, reloj calendario/hábil, p50/p90/p95 y censura de casos abiertos. Validar conteos y duplicados; comparar doble revisión de muestra etiquetada; si revisores discrepan, arbitrar y ajustar definiciones. No inferir estabilidad de dos períodos ni usar datos futuros en decisiones de originación.

## 7. DMAIC (DATA-088): proyecto FOI-OPS-QA-001
| Fase | Acción efectiva en el caso conceptual | Entregable/gate propuesto |
|---|---|---|
| Define | 1.000 operaciones completadas; defectos en validación; CTQ, límites y seguridad | charter, SIPOC, dueños; target 12%→6% casos defectuosos D6 |
| Measure | 150 defectos en 120 casos, 5 oportunidades/caso; separar incidentes internos/externos | verificar registro y denominador; 30.000 DPMO, FPY 88% |
| Analyze | Pareto y causa raíz; valorar frecuencia, severidad, espera y costo | hipótesis verificables, no atribución prematura |
| Improve | formulario claro, validación determinística, checklist, capacitación, prueba controlada | cohorte objetivo: 75 defectos en 60 casos, sin fallos críticos; escenario, no resultado observado |
| Control | SOP versionado, responsable, alertas, auditoría, revisión de ahorros | criterios de reversión y control mensual |
Charter hipotético: reducir errores de entrada sin aumentar riesgo, plazo sugerido 8 semanas de piloto posterior, patrocinio Operations, Finance valida costos, Risk/Compliance aprueban controles y piloto. Alcance solo documentación de operaciones; fuera pricing, scoring y pagos. No iniciar piloto real. DMADV/diseño nuevo o BPR si no existe proceso funcional, en vez de pretender optimizarlo.

## 8. SIPOC+CM: delimitar el servicio
SIPOC ordena proveedores, entradas, proceso, salidas y clientes; extensiones restricciones/medidas (DATA-089). Para la familia de operaciones estándar D6:
| S | I | P (alto nivel) | O | C |
|---|---|---|---|---|
| Cedente/proveedor | solicitud, datos y documentos autorizados | recibir y comprobar integridad | expediente recibido/completo o excepción | Ops/cliente |
| Fuente autorizada / deudor | evidencia de factura/estado y antecedentes | verificar elegibilidad y consistencia | informe de verificación | Risk |
| Risk/Producto | límites, política, oferta | revisar decisión y formalización conforme autorización | resolución y documentación | cliente/Ops |
| Treasury | disponibilidad y condiciones | preparar instrucción para aprobación independiente | instrucción validada o bloqueada | Treasury/contabilidad |
| Entidad de pago/registro | confirmación de ejecución autorizada | cerrar y conciliar | evidencia de operación y asiento esperado | cliente/Finance |
Inicio: expediente recibido; fin: resultado registrado y conciliado; rechazos y abandonos se contabilizan aparte. Restricciones: identidad, permisos, política, liquidez, límites, ventanas de servicio. Medidas: completitud, FPY, tiempo desde recepción y desde completitud, costo, incidentes. La tabla no define aún roles BPMN/RACI ni representa un proceso observado.

## 9. Value Stream Mapping y tiempos (DATA-090)
FOI-VSM-001: subproceso operacional de una operación estándar elegible con decisiones de riesgo/fondeo ya disponibles; incluye espera interna/externa, no mide toda la vida de la factura ni el ciclo completo de crédito. Tiempos sintéticos de un caso representativo, etapas seriales, minutos corridos y sin simultaneidad. No inferir medias ni percentiles reales.
| Etapa | Activo base | Espera base | Activo candidato | Espera candidata |
|---|---:|---:|---:|---:|
| Validación inicial | 4 | 60 | 2 | 30 |
| Comprobación | 3 | 120 | 2 | 45 |
| Formalización | 3 | 90 | 2 | 30 |
| Cierre | 2 | 30 | 2 | 15 |
| Total | 12 | 300 | 8 | 120 |
Base lead time=312; candidato=128; reducción=184 min=58,9744%; activo baja 33,33%; espera baja 60%. Ratio tiempo activo/lead time 3,846%→6,25%. No llamarlo automáticamente process cycle efficiency (PCE); si VA real supuesto 3 min en ambos, PCE=3/312=0,962% y 3/128=2,344%. El objetivo no es maximizar el ratio suprimiendo controles. VSM futuro es hipótesis: medir esperas, registrar motivo, resolver bloqueo documental, realizar en paralelo verificaciones compatibles y no sustituir aprobación humana. El tiempo activo 12→8 es compatible con A1 para casos adoptados; tiempos de espera no usados en valoración de ROI sin evidencia de efecto económico.
Takt de capacidad agrupada en baseline: 24.000 min prácticos/1.000 casos=24 min-recurso por operación demandada; carga media 15,6 min-recurso, no equivale a lead time de 312 min. El takt convencional por línea/recurso debe usar disponibilidad de ese recurso, no sumar capacidades heterogéneas. VSM diferencia flujo de información, valor, espera y costo; R04-D profundizará colas y R04-B modelado formal solo con autorización.

## 10. Pareto, Ishikawa y Root Cause Analysis
Pareto (DATA-095) ordena problemas por frecuencia o importe; 80/20 orienta exploración y no es ley estadística. FOI-OPS-QA-001: se suponen 150 defectos diferentes, 5 CTQ aplicables/caso, cada CTQ máximo una vez por caso; distribución exclusiva por tipo de defecto, no por caso. 120 casos distintos afectados.
| Categoría | Defectos | % | % acumulado |
|---|---:|---:|---:|
| Expediente incompleto | 60 | 40,00 | 40,00 |
| Inconsistencia factura | 40 | 26,67 | 66,67 |
| Recaptura incorrecta | 25 | 16,67 | 83,33 |
| Datos bancarios discordantes | 15 | 10,00 | 93,33 |
| Error de conciliación | 10 | 6,67 | 100,00 |
Las 3 primeras agrupan 125/150=83,33%. No significa que resolverlas evite exactamente 125 defectos. Los dos últimos pueden ser menos frecuentes y más severos; construir Pareto ponderado por costo y matriz severidad/frecuencia. Fallos críticos se investigan aunque haya uno. No se ha identificado coincidencia de casos entre categorías con microdatos; la cifra de 120 es supuesto.
**Ishikawa (DATA-097) adaptado a servicios:** efecto=expediente incompleto. Personas: capacitación/criterios; método: instrucciones ambiguas; tecnología: campos opcionales; información: definiciones diferentes; medición: códigos de error inconsistentes; entorno: picos y fuentes externas. Son hipótesis, no causas confirmadas.
**RCA (DATA-096):** definir evento, contener impacto, recoger evidencia con secuencia, formular hipótesis, verificar causalidad mediante contraste, diseñar correctivos y comprobar recurrencia. Ejemplo cinco porqués: falta evidencia → formulario permite continuar → requerimientos no se validan por producto → catálogo de reglas no tiene dueño/versionado → cambios no incluyen revisión de controles. Confirmar con historial de cambios, muestra de expedientes y prueba de reproducción; la quinta respuesta no prueba la causa. Puede haber múltiples causas. Corregir expediente puntual (corrección) ≠ modificar causa (acción correctiva). Un rechazo conforme política no es defecto; fraude sospechado no prueba fraude. RCA no debe usarse para culpar al trabajador sin analizar el sistema.
**PDCA (DATA-092) y Kaizen (DATA-091):** planificar hipótesis y criterio, probar en pequeño, comprobar con comparador y métricas de seguridad, adoptar/ajustar/revertir y repetir. Kaizen diario: registrar fricción, priorizarla, discutir con quien ejecuta, probar cambios de bajo riesgo, registrar aprendizaje y estándar. Evento de mejora no reemplaza gestión sostenida. Para cambio de alto riesgo exigir evaluación formal y autorización, no aplicar en vivo por iniciativa individual.

## 11. Theory of Constraints
TOC (DATA-093) dirige la atención a la restricción del sistema: identificarla, explotarla con recursos actuales sin reducir controles, subordinar trabajo de otras etapas, elevarla si costo/beneficio lo justifica, volver a medir. Drum-buffer-rope conceptual: restricción marca ritmo; buffer controlado de casos completos protege de interrupciones; entrada sincronizada evita WIP. No es norma de aprobación ni razón para aumentar riesgo. Throughput TOC clásico resta costos totalmente variables según definición; FOI utiliza MC1 gerencial ajustado por riesgo y fondeo para decisiones financieras, no afirmar equivalencia exacta.
FOI-TOC-001 (D6 independiente, no se suma a capacidad agrupada PL): 20 días/mes, demanda elegible 50 casos/día, etapas seriales independientes, tasas sostenibles sin rechazo adicional.
| Etapa | Capacidad/día antes | Después A | Después B |
|---|---:|---:|---:|
| Documental | 70 | 100 | 100 |
| Risk | 45 | 45 | 55 |
| Formalización | 60 | 60 | 60 |
| Treasury | 55 | 55 | 55 |
| Demanda | 50 | 50 | 50 |
Capacidad efectiva=min(demanda, capacidades)=45,45,50/día. A mejora una etapa no restrictiva: +0 throughput; B eleva Risk y demanda pasa a limitar: +5/día=100/mes. Base 900 vs 1.000 posibles. Con MC1 heredado CLP69.600, contribución incremental potencial=6.960.000/mes antes de gastos escalonados y cambios de mix. Si las 100 colocaciones son simultáneas, nominal 1.000M; desembolso 980M; deuda 784M; capital propio 196M; requiere liquidez, líneas y límites. No asumir que todas las solicitudes son aprobables o que la demanda y los recursos están disponibles. Si el margen es negativo, throughput no es objetivo aislado. Riesgo de crédito o restricción de fondeo puede dominar la capacidad técnica.

## 12. Cost of Quality y Cost of Poor Quality
Según DATA-094, prevención P, evaluación A, fallas internas FI y externas FE. COQ=P+A+FI+FE; COPQ=FI+FE. Calidad deficiente consume recursos y puede originar desembolsos o pérdidas; identificar cuentas y naturaleza de costo. No toda pérdida crediticia es defecto operativo ni una penalidad esperada es pérdida de caja observada.
**FOI-OPS-QA-001/C1** (D6; misma población ilustrativa, escenario independiente de A1/A2). Base 140 defectos internos y 10 externos; candidato 70 internos y 5 externos. Se asume que cada interno provoca 6 min de reproceso ya incluidos en las horas TDABC y CLP1.000 de proveedor adicional evitable; cada externo cuesta CLP40.000 monetarios adicionales por gestión/compensación, sin incluir EL. Rework no añadido al baseline como nueva hora.
| Concepto mensual, CLP | Base | Candidato | Variación candidato−base |
|---|---:|---:|---:|
| Prevención P (monetaria, base asignada y aumento) | 100.000 | 250.000 | +150.000 |
| Evaluación A (asignada) | 200.000 | 200.000 | 0 |
| FI capacidad: eventos×6×200 | 168.000 | 84.000 | −84.000 |
| FI proveedor: eventos×1.000 | 140.000 | 70.000 | −70.000 |
| FE: eventos×40.000 | 400.000 | 200.000 | −200.000 |
| COPQ | 708.000 | 354.000 | −354.000 |
| COQ | 1.008.000 | 804.000 | −204.000 |
FPY 88%→94%; DPU .15→.075; DPMO 30.000→15.000. Son metas construidas, no datos observados. COPQ baja 50%; capacidad liberada 420 min=7h, valor 84.000, ahorro salarial 0. Ahorro monetario supuesto 270.000, menos prevención adicional 150.000 = flujo neto 120.000/mes. Costos base hipotéticamente ya incluidos en recursos/variables/otros costos del perímetro; conciliarlos con cuentas antes de atribuir ahorro. Si la compensación externa fuera contingente o no evitable, recalcular; no sumar COPQ gerencial y ahorros financieros. Inversión 600.000, 24 meses, flujo constante desde M1 (sin ramp, supuestos distintos a A1/A2), tasa mensual k=1,171491691985338%, VAN=1.897.905,89, ROI=(24×270.000−600.000−24×150.000)/(600.000+24×150.000)=54,2857%, payback simple 5 meses. P&L esperado hipotético estabilizado, si el beneficio recurrente es efectivamente realizado y mismas cuentas/período: 34,92M antes de otros efectos; no sumar a alternativas superpuestas. Sensibilidad: ahorro evitable mínimo para VAN>=0 =150.000+600.000/[sum(1+k)^(-t),t1..24] ≈178.825/mes (redondear hacia arriba a pesos); para flujo recurrente positivo basta >150.000, condición diferente.

## 13. Standard Operating Procedures y gobierno operacional
SOP es un documento controlado que define cuándo, por quién, cómo y con qué evidencia se ejecuta una actividad, cómo se tratan excepciones y cuándo debe escalarse. Trabajo estándar (DATA-099) da una referencia mejorable; guía EPA (DATA-098) sirve como antecedente metodológico, no regulación financiera. Ejemplo SOP-FOI-VAL-001, borrador para simulación, no procedimiento real ni autorizado:
| Campo | Especificación |
|---|---|
| Propósito/alcance | revisar integridad documental en caso sintético estándar |
| Entrada | id caso, datos/documentos autorizados, versión de reglas |
| Rol | analista revisa; responsable independiente resuelve excepción según atribuciones |
| Instrucción | registrar recepción; comprobar integridad, unicidad, coherencia de importes y fuente; cotejar resultado con checklist; registrar estado y evidencia |
| Control | no continuar ante discrepancia de identidad, documento/beneficiario o autorización; no marcar éxito por timeout; conservar motivo y registro |
| Salida | completo para siguiente etapa o excepción/rechazo debidamente codificado; no aprueba crédito ni autoriza desembolso |
| Escalamiento | caso crítico bloqueado y notificado a rol autorizado; no modificar datos originales para hacerlo pasar |
| Versionado | propietario, versión, fecha efectiva, revisión, aprobación, cambios, capacitación; revocar copias obsoletas |
| KPI | completitud, FPY, rework, incidentes y tiempo activo/espera |
| Reversión | suspender cambio ante incidente crítico, volver al estándar aprobado y evaluar impacto |
BCBS DATA-101 enfatiza gobierno, gestión de cambios, tecnología y continuidad en ámbito bancario. Aplicación conceptual: segregación, trazabilidad, evidencia de pruebas, continuidad, control de accesos, monitoreo de cambios; Risk/Compliance pueden vetar cambios inseguros aun con VAN positivo. Evitar almacenar información privada en repositorio público. No ejecutar consultas tributarias privadas, cesiones, créditos ni pagos. Revisión jurídica específica en R09.

## 14. Integración financiera con OLA1 (recalculada)
PL-MASTER-001 / UNIT-FCT-001: Q=1.000 operaciones/mes, nominal F=10.000.000, descuento q=2%, desembolso F(1−q)=9.800.000, fondeo α=80% del desembolso, i=12% anual simple base 360, d=30, EAD=nominal, PD horizonte=1%, LGD=40%, CV externo=12.000; equipo=4,8M/mes y otros fijos=30M. Convención gerencial simplificada, cohorte colocada y reconocida en el período según modelo; no resultado contable NIIF9.
| Concepto | CLP/caso | CLP millones/mes |
|---|---:|---:|
| Nominal financiado (no ingreso) | 10.000.000 | 10.000 |
| Diferencia contractual / ingreso esperado | 200.000 | 200 |
| Fondeo αF(1−q)id/360 | 78.400 | 78,4 |
| EL=EAD×PD×LGD | 40.000 | 40 |
| Variable externo | 12.000 | 12 |
| MC1 | 69.600 | 69,6 |
| Equipo | — | 4,8 |
| Otros fijos | — | 30 |
| Resultado gerencial | — | 34,8 |
Equilibrio=(4,8M+30M)/69.600=500 operaciones/mes para mix y costos constantes; margen seguridad 50%. MC1 ajustado por EL no utilidad contable ni flujo de caja; saldo de provisión no gasto. Costo de fondeo depende de capital y días realmente outstanding.
**TDABC:** capacidad práctica 24.000 min=400h, tasa=4.800.000/24.000=200 CLP/min. 800 estándar×12+200 complejas×30=15.600 min=260h, costo usado 3,12M y ocioso 1,68M/140h. Costos estándar 2.400 y complejo 6.000; promedio 3.120. MC2 estándar=67.200, complejo=63.600; agregado=66,48M; 66,48−1,68−30=34,8M. Utilización 65%, capacidad teórica 24.000/15,6=1.538,46 casos/mismo mix; no objetivo de utilización 100%, ni garantizar escalamiento lineal. Productividad 1000/260=3,846 casos por hora activa; 1000/400=2,5 por hora disponible. Cost to Serve asignado del equipo y externo: 15.120/caso promedio (no incluye fondeo/EL ni otros comunes); si se añade costo ocioso 1.680/caso, costo total suministrado 16.800; reportar ambas definiciones. El costo marginal de mano de obra no es igual a su asignación contable si equipo fijo y holgura.
**Time equation:** t=12+18 I(complejo), total por caso; usar tiempo medio por mix, agregar interacciones/rework si medidos, sin duplicar los minutos ya incluidos. Validar capacidad práctica descontando ausencias y formación sin restar pausas dos veces. Usar pools separados si habilidades no intercambiables. No usar sueldo aislado cuando el costo de recurso incluye cargas.
**Riesgo y liquidez:** la cartera OLA1 con EAD 200/300/100/250/150 millones, PD .01/.02/.05/.015/.04, LGD .3/.4/.5/.35/.45 reproduce EL=9,5125M y HHI=2.250 escala 0–10.000. LTV de OLA1 reproduce 340.617,33 a 12 meses (m50k, retención .9, k .01 mensual); no asumir que mejor SLA aumenta retención sin prueba. Si demora de cobranza prolonga la deuda 2 días, costo adicional por operación=7.840.000×.12×2/360=5.226,67; 100 operaciones=522.666,67. Acortar espera antes de originación no reduce automáticamente días de fondeo. Para riesgo, subir PD de 1,00% a 1,01% en las 1.000 operaciones, manteniendo EAD y LGD, agrega EL=400.000/mes: casi consume el beneficio A1 de 424.000. Si cambio solo en 480 casos adoptados, aumento=192.000. Sensibilidad sobre todos: PD adicional de 0,0106 puntos porcentuales elimina A1, no es tolerancia de crédito. Liquidez: conservar stress test R02-B y no sumar resultados de otros perímetros; escenario ilustrativo de 100 operaciones adicionales requiere financiación real. No se reauditan aquí todos los datos regulatorios/corporativos de OLA1.

## 15. ROI de automatización: XEP-FIN-INNOV-001
A0 base sin nueva inversión. A1 reglas: N=480 (60% de 800), I=1,5M, t=8 min, s=1.500, v=100, p=.001, L=100.000, f=200.000. A2 híbrida: N=640 (80%), I=3M, t=4, s=2.000, v=200, p=.005, L=100.000, f=350.000. S es ahorro externo verificable requerido; v costo variable tecnología, p probabilidad de error operacional incremental, L severidad promedio, f fijo mensual. Ramp a=(.5,.75,1,...,1) 24 meses; FC0=−I; FCt=N×a_t×(s−v−pL)−f. k=1.15^(1/12)−1. VAN=sum FCt/(1+k)^t; ROI=(beneficios brutos−costos)/costos incluyendo inversión y pérdidas esperadas; TIR mensual resuelve VAN=0; payback simple/descontado por acumulación con interpolación. No se descuentan horas liberadas como dinero. Flujos esperados preimpuesto, sin residual, inflación ni capital de trabajo adicional.
| Métrica | A0 | A1 | A2 |
|---|---:|---:|---:|
| Casos tratados/mes estabilizado | 0 | 480 | 640 |
| Minutos liberados | 0 | 1.920 | 5.120 |
| Horas activas equipo | 260 | 228 | 174,667 |
| Utilización | 65% | 57% | 43,667% |
| Capacidad valor CLP | 0 | 384.000 | 1.024.000 |
| Ahorro salarios automático | 0 | 0 | 0 |
| FC0 | 0 | −1.500.000 | −3.000.000 |
| FC1 | 0 | 112.000 | 66.000 |
| FC2 | 0 | 268.000 | 274.000 |
| FC3..24 cada mes | 0 | 424.000 | 482.000 |
| Beneficios brutos | 0 | 16.740.000 | 29.760.000 |
| Costos totales | 0 | 8.532.000 | 21.816.000 |
| Neto 24m | 0 | 8.208.000 | 7.944.000 |
| VAN | 0 | 6.865.138,68 | 6.418.861,37 |
| ROI | n/a | 96,2025% | 36,4136% |
| TIR mensual | n/a | 22,6492% | 12,9073% |
| Payback simple meses | n/a | 4,6415 | 7,5187 |
| Payback descontado meses | n/a | 4,7833 | 7,8952 |
A1 supera VAN A2 por 446.277,31 bajo supuestos heredados, pese a liberar menos capacidad. No decisión de compra ni selección MVP. Antes de adoptar, comprobar gasto evitable, comparador, seguridad, revisión humana, TCO, tasas de error, calidad de datos y contrafactual; no sumar los 270k de C1 a A1/A2 si atacan mismo costo/defecto. Contribución adicional solo si demanda, capacidad restrictiva, fondeo y riesgo permiten y se prueba incrementalidad. Si liberación evita futura contratación, documentar presupuesto contrafactual y fecha; no atribuir salario actual a caja ahorrada. Si se reasigna capacidad a ventas, registrar MC incremental neto y costos extra sin contar simultáneamente ahorro salarial de esas horas.
**Interacción orientativa con OPEX y calidad:** reducir costo por caso contabilizado vía TDABC puede aumentar capacidad ociosa y mantener OPEX total; si costo fijo tech aumenta, incluso puede subir OPEX antes de monetización. Incremento de pérdidas de riesgo/operación puede superar mejora en OPEX. VAN positivo no autoriza violar controles. Este modelo no es una evaluación de inversión personal ni estimación real de una empresa.

## 16. Cuadro de medición y selección metodológica
| Indicador | Fórmula/denominador | Alerta o decisión conceptual |
|---|---|---|
| FPY | casos correctos 1er intento / casos elegibles maduros | caída: analizar CTQ |
| DPMO | defectos / oportunidades × 1e6 | estratificar por producto/CTQ |
| Lead time | fin−inicio definido | p50/p90 y abiertos |
| SLA | casos exigibles resueltos dentro de plazo / cohorte exigible, abiertos vencidos incluidos | no excluir atrasos |
| Backlog | entradas acumuladas−salidas, más saldo inicial | antigüedad y causa |
| Throughput | cierres válidos por período | separar financiados, rechazados y abandonos |
| Utilización | minutos consumidos / prácticos del pool | revisar variabilidad y restricción |
| Cost to Serve | costos atribuibles / unidad definida | reconciliar pool y gastos |
| COPQ | FI+FE | severidad, gasto vs capacidad |
| MC1 | ingreso−fondeo−EL−CV | controlar riesgo y precio |
| Beneficio realizado | delta costos/ingresos monetarios contra contrafactual, neto de costo incremental | validar con Finance |
| Incidentes críticos | conteo/severidad/exposición | investigar y bloquear según política |
No es diccionario R05-A definitivo. Selección: usar SIPOC/BPM si falta alcance; VSM/Lean para espera y desperdicio; DMAIC/Six Sigma para variabilidad y defectos; TOC si hay capacidad no restrictiva; BPR cuando la estructura impide mejora; Kaizen/PDCA para experimentación incremental; SOP/controles para sostener cambios; COPQ/TDABC y VAN para priorizar con evidencia. Usar herramientas complementarias, no ejecutar rituales sin problema ni dueño.
**Diseño de evaluación:** definir a priori población, exclusiones y ventana; asignación aleatoria o despliegue escalonado comparable si legal/operacionalmente viable; controlar mix, estacionalidad, cambios de políticas y comportamiento de clientes; medir tiempos activos incluyendo revisión, retrabajo y excepciones; asegurar resultados de riesgo con horizonte maduro; comparar A0/A1/A2 y C1 separadamente. Con cero fallos en n pruebas independientes, límite superior unilateral 95% =1−.05^(1/n); n=299 da ~0,997%, no prueba seguridad total ni independencia real. Definir guardrails por severidad antes de optimizar. Ejemplo de chart p, para baseline estable estimada p=.12 y lotes independientes n=100, UCL=.12+3 sqrt(.12×.88/100)=.21749; LCL=.02251. Es ejemplo didáctico, no calcular límites con solo dos períodos ni confundir con SLA. R05-B formalizará análisis estadístico posterior.

## 17. Ejercicios profesionales y soluciones
1. Q=1.000, 150 defectos, 120 casos afectados, 5 oportunidades/caso. DPU=.15, DPO=.03, DPMO=30.000, FPY=.88. Explicar por qué 15% no es tasa de casos defectuosos.
2. VSM base 12 activos+300 espera y candidato 8+120: lead time 312→128; baja 58,974%; ratio activo 3,846→6,25%; PCE requiere identificar VA. Si el tiempo de riesgo no se mide, no declarar lead time integral.
3. Capacidad 24.000 min, 800×12+200×30: usado 15.600, ocioso 8.400, 65%; costo usado 3,12M, ocioso 1,68M. A1 ahorra 32h de capacidad, no sueldo.
4. TOC, documental 100, risk 45, formalización 60, treasury 55, demanda 50: throughput 45/día; elevar risk a55 lleva a50/día, contribución potencial 6,96M/20 días; comprobar fondeo 784M y recursos propios 196M si 100 simultáneas.
5. C1 reduce COPQ 354k, pero ahorro monetario neto solo120k; explicar 84k de capacidad y 150k de prevención. Si ahorro externo se reduce a150k, FC mensual cero y VAN=−600k.
6. PD global sube 0,01 pp: EL +400k; A1 residual 24k antes de otros cambios. Explicar por qué no convertir umbral económico a autorización de riesgo.
7. Defensa profesional: diseñar charter y CTQ, identificar evidencia necesaria para validar ahorro, explicar diferencias entre BPM/BPR/Lean/Six Sigma/TOC y proponer guardrails. Evaluar de 0 a 4 según evidencia en R11 privado; no emitir evaluación individual aquí.

## 18. Reproducción de cálculos y comprobación
Aritmética independiente ejecutada en JavaScript durante la unidad (sin dependencias externas); el siguiente extracto conserva fórmulas y aserciones de los valores comprobados. Es un ejercicio de investigación dentro del Markdown, no implementación de la aplicación.
```js
const Q=1000,F=1e7,q=.02,a=.8,i=.12,d=30,pd=.01,lgd=.4,cv=12000;
const mc=F*q-a*F*(1-q)*i*d/360-F*pd*lgd-cv;
const used=800*12+200*30, rate=4800000/24000;
const k=1.15**(1/12)-1, ramp=[.5,.75,...Array(22).fill(1)];
const npv=fc=>fc.reduce((z,x,t)=>z+x/(1+k)**t,0);
const model=(N,I,s,v,p,L,f)=>[-I,...ramp.map(r=>N*r*(s-v-p*L)-f)];
const a1=model(480,1500000,1500,100,.001,100000,200000);
const a2=model(640,3000000,2000,200,.005,100000,350000);
const eq=(x,y,tol=.01)=>{if(Math.abs(x-y)>tol)throw Error(x+" != "+y)};
eq(mc,69600); eq(Q*mc-4800000-30000000,34800000);
eq(used,15600); eq(rate,200); eq(used*rate+(24000-used)*rate,4800000);
eq(npv(a1),6865138.675488416); eq(npv(a2),6418861.368927108);
eq(140*6*200+140*1000+10*40000,708000);
eq(70*6*200+70*1000+5*40000,354000);
eq(npv([-600000,...Array(24).fill(120000)]),1897905.8856827198);
eq(150/5000*1e6,30000); eq(75/5000*1e6,15000);
eq(F*.0001*lgd*Q,400000);
eq(7840000*.12*2/360,5226.666666666667);
```
Verificación independiente incluyó además TIR por bisección y acumulación de payback, LTV y cartera, con resultados del apartado 14–15. Redondeos a CLP 0,01 solo para presentación; fórmulas no redondean pasos. No son pruebas de código productivo, ni microdatos, ni pilotos. No se detectó discrepancia material en resultados heredados reutilizados. No se certifican los restantes modelos/citas de OLA1. El ejemplo COPQ/C1, VSM y TOC añade hipótesis, no corrige ni sustituye las cifras de OLA1.

## 19. Conclusiones y Research Quality Gate
1. El proceso financiero debe optimizar resultado global, no tareas aisladas.
2. Velocidad y calidad son complementarias solo si controles y datos se preservan.
3. El costo de no calidad incluye recursos asignados y desembolsos; su reducción no equivale automáticamente a caja.
4. La restricción puede ser crédito, demanda, fondeo o capital y no trabajo manual.
5. Bajo supuestos D6, A1 supera VAN A2; C1 es evaluación independiente no acumulable. No hay decisión tecnológica.
6. Para FOI futuro, conservar por caso el ciclo, eventos, CTQ, evidencia, tiempo, costos, excepción, versión, exposición y autorización. No diseñar el modelo definitivo en R04-A.
| Gate | Resultado |
|---|---|
| Baseline/versiones y alcance | Cumple |
| 16 temáticas solicitadas, aplicaciones y fundamentos | Cumple |
| Evidencia académica/institucional | Cumple para investigación documental; artículos restringidos: resumen, no texto íntegro |
| Separación D1–D7 | Cumple; no datos D3 ni afirmaciones D1 nuevas |
| Cálculos esenciales OLA1 y nuevos | Comprobados numéricamente; no auditoría integral OLA1 |
| Evidencia causal en empresa real | Pendiente/no aplicable a esta unidad conceptual |
| Originales OLA1 | Pendiente, no recuperados íntegros |
| Publicación y aceptación | Comprobar commit y lectura; aceptación solo por responsable |
**Resultado:** gate documental condicionado a revisión humana y verificación de publicación; no PASS de implementación, validación empírica, regulación ni certificación de competencias. No avanzar a R04-B sin autorización. E04 manual operacional iniciado (1/4 R04); no terminado. M02, M01, M03, M04 y M08 reciben hallazgos candidatos, no alcance aprobado.

## 20. Bibliografía y catálogo (APA 7, consulta 30/11/2026)
- **DATA-081 [D4].** Dumas, M., La Rosa, M., Mendling, J., & Reijers, H. A. (2018). *Fundamentals of business process management* (2.ª ed.). Springer. https://doi.org/10.1007/978-3-662-56509-4 — Ficha editorial; ciclo BPM. Consulta: 2026-11-30.
- **DATA-082 [D4].** Hammer, M. (1990). Reengineering work: Don't automate, obliterate. *Harvard Business Review, 68*(4), 104–112. https://hbr.org/1990/07/reengineering-work-dont-automate-obliterate — Artículo; BPR y rediseño. Consulta: 2026-11-30.
- **DATA-083 [D4].** Lean Enterprise Institute. (s. f.-a). *Lean thinking and practice*. https://www.lean.org/lexicon-terms/lean-thinking-and-practice/ — Principios de Lean. Consulta: 2026-11-30.
- **DATA-084 [Corporativa externa].** Toyota Motor Corporation. (s. f.). *Basic concept of the Toyota Production System*. https://www.toyota-global.com/company/history_of_toyota/75years/data/automotive_business/production/system/change.html — Historia TPS; JIT/jidoka. Consulta: 2026-11-30.
- **DATA-085 [D4].** Lean Enterprise Institute. (s. f.-b). *7 wastes*. https://www.lean.org/lexicon-terms/seven-wastes/ — Clasificación clásica. Consulta: 2026-11-30.
- **DATA-086 [D4].** Shingo Institute. (s. f.). *Shingo model*. https://shingo.org/shingo-model/ — Marco institucional de excelencia. Consulta: 2026-11-30.
- **DATA-087 [D4].** American Society for Quality. (s. f.-a). *Six Sigma*. https://asq.org/quality-resources/six-sigma — Fundamentos calidad y DPMO. Consulta: 2026-11-30.
- **DATA-088 [D4].** American Society for Quality. (s. f.-b). *DMAIC*. https://asq.org/quality-resources/dmaic — Fases y herramientas. Consulta: 2026-11-30.
- **DATA-089 [D4].** American Society for Quality. (s. f.-c). *SIPOC+CM diagram*. https://asq.org/quality-resources/sipoc/ — Alcance, restricciones, medición. Consulta: 2026-11-30.
- **DATA-090 [D4].** Lean Enterprise Institute. (s. f.-c). *Value stream mapping*. https://www.lean.org/lexicon-terms/value-stream-mapping/ — Mapa de flujo de valor. Consulta: 2026-11-30.
- **DATA-091 [D4].** Lean Enterprise Institute. (s. f.-d). *Kaizen*. https://www.lean.org/lexicon-terms/kaizen/ — Mejora continua. Consulta: 2026-11-30.
- **DATA-092 [D4].** American Society for Quality. (s. f.-d). *What is the plan-do-check-act (PDCA) cycle?*. https://asq.org/quality-resources/pdca-cycle — PDCA. Consulta: 2026-11-30.
- **DATA-093 [D4].** Theory of Constraints Institute. (s. f.). *The five focusing steps (POOGI)*. https://www.tocinstitute.org/five-focusing-steps.html — Restricciones; no usar afirmaciones promocionales cuantitativas. Consulta: 2026-11-30.
- **DATA-094 [D4].** American Society for Quality. (s. f.-e). *Cost of quality (COQ)*. https://asq.org/quality-resources/cost-of-quality — Costos de prevención, evaluación y fallas. Consulta: 2026-11-30.
- **DATA-095 [D4].** American Society for Quality. (s. f.-f). *What is a Pareto chart?*. https://asq.org/quality-resources/pareto — Frecuencia y costo. Consulta: 2026-11-30.
- **DATA-096 [D4].** American Society for Quality. (s. f.-g). *What is root cause analysis (RCA)?*. https://asq.org/quality-resources/root-cause-analysis — Investigación causal. Consulta: 2026-11-30.
- **DATA-097 [D4].** American Society for Quality. (s. f.-h). *Fishbone*. https://asq.org/quality-resources/fishbone — Ishikawa. Consulta: 2026-11-30.
- **DATA-098 [D2 institucional metodológica].** U.S. Environmental Protection Agency. (2001). *Guidance for preparing standard operating procedures (EPA QA/G-6)*. https://www.epa.gov/quality/guidance-preparing-standard-operating-procedures-epa-qag-6-march-2001 — Ficha de guía; no norma financiera. Consulta: 2026-11-30.
- **DATA-099 [D4].** Lean Enterprise Institute. (s. f.-e). *Standardized work*. https://www.lean.org/lexicon-terms/standardized-work/ — Trabajo estándar. Consulta: 2026-11-30.
- **DATA-100 [D2 institucional metodológica].** National Institute of Standards and Technology. (s. f.). *What is process capability?*. En *NIST/SEMATECH e-handbook of statistical methods*. https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm — Cp/Cpk y supuestos. Consulta: 2026-11-30.
- **DATA-101 [D4 estándar institucional].** Basel Committee on Banking Supervision. (2021, 31 de marzo). *Revisions to the principles for the sound management of operational risk*. Bank for International Settlements. https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk — Principios bancarios; no extrapolar obligaciones. Consulta: 2026-11-30.
- **DATA-102 [D4 estudio empírico].** Sunder M., V., Ganesh, L. S., & Marathe, R. R. (2019). Lean Six Sigma in consumer banking – An empirical inquiry. *International Journal of Quality & Reliability Management, 36*(8), 1345–1369. https://doi.org/10.1108/IJQRM-01-2019-0012 — Resumen y metadatos consultados; DOI directo redirigió a recurso inaccesible. Consulta: 2026-11-30.
- **DATA-103 [D4 estudio empírico].** Ojha, K., & Deen, S. (2024). Applying lean practices in retail lending sector of a bank in Trinidad and Tobago: A case study. *International Journal of Services and Operations Management, 47*(2), 211–235. https://doi.org/10.1504/IJSOM.2024.136799 — Resumen editorial consultado: https://www.inderscience.com/info/inarticle.php?artid=136799. Consulta: 2026-11-30.
- **DATA-104 [D4].** Klapper, L. (2006). The role of factoring for financing small and medium enterprises. *Journal of Banking & Finance, 30*(11), 3111–3130. https://doi.org/10.1016/j.jbankfin.2006.05.001 — Resumen editorial; antecedente de OLA1. Consulta: 2026-11-30.
- **DATA-105 [D2].** Servicio de Impuestos Internos. (s. f.). *Cesión de facturas*. https://www.sii.cl/destacados/factura_electronica/cesion_facturas.html — Referencia institucional chilena; alcance jurídico en R09. Consulta: 2026-11-30.
- **DATA-106 [D4].** Kaplan, R. S., & Anderson, S. R. (2004). Time-driven activity-based costing. *Harvard Business Review, 82*(11), 131–138, 150. https://pubmed.ncbi.nlm.nih.gov/15559451/ — Ficha y resumen bibliográfico; complementa DATA-069. Consulta: 2026-11-30.

## 21. State Packet
- Identificador: XEP-RESEARCH-009; OLA 02; R04-A; V1.0; fecha 2026-11-30.
- Estado: investigación desarrollada, aceptación pendiente. Rama prevista main; baseline exacto 0913cb92da44b9ee6be337607aabdf6abc7e494c; commit de esta publicación identificable por git log (no SHA autorreferente).
- Fuentes: DATA-081–106; conservar catálogo previo 001–080 sin reconstruir brechas. Resumen/acceso documentado.
- Hallazgos: Lean/BPM/TOC/Six Sigma/COPQ/TDABC articulados con riesgo, servicio y rentabilidad; capacidad ≠ ahorro; velocidad no sustituye controles.
- Fórmulas: DPMO, FPY, RTY, Cp/Cpk, VSM, COQ/COPQ, TDABC, MC1/2, EL, VAN/ROI, TIR/payback; numeración y datos en texto.
- Modelos: PL-MASTER-001, UNIT-FCT-001, TDABC y XEP-FIN-INNOV-001 conservados; nuevos FOI-OPS-QA-001/C1, FOI-VSM-001, FOI-TOC-001 (D6).
- Datos: 1.000 casos hipotéticos, ninguna descarga, sin fuente interna, sin información privada.
- Correcciones: sin discrepancia material en cálculos reutilizados; documentar diferencias de denominadores y costos; no reescribir síntesis OLA1.
- Decisiones: conservar main como rama de documentación si HEAD no cambia, sin provisión ni código; ejemplos independientes sin doble conteo; selección MVP posterior a R13.
- Limitaciones: originales OLA1 faltantes; datos internos D7; casos no observados; literatura consultada por fuentes abiertas/resúmenes; validación empírica pendiente.
- Entregables: este informe, índice OLA2, registro continuidad, actualizaciones STATE/AUDIT/SOURCES/BASELINE.
- Dependencias: R04-B necesita este marco, OLA1, controles y modelado de procesos de referencia; R04-C necesita datos/eventos autorizados; R04-D dimensionamiento y simulación; no iniciados.
- Próxima unidad: XEP-RESEARCH-010 / R04-B, únicamente tras autorización expresa del responsable; aceptación de 009 pendiente.
