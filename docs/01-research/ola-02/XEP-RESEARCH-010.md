# XEP-RESEARCH-010 — R04-B | Modelación de procesos financieros empresariales
**Versión:** V1.0 · **Fecha:** 2026-11-30 · **OLA:** 02 · **Estado:** entregado para revisión; aceptación pendiente.  
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1. **Rama:** main. **Baseline:** 58f2d56b4ab4da40f4a1bd7496b2b20517c6ce81.  
**Autorización:** ejecutar R04-B; no implica aceptación automática de R04-A. Solo investigación, modelos documentales y ejercicios. Sin desarrollo de aplicación, despliegue, contacto con empresas o transacciones.  
**Configuración recomendada:** GPT-6.2, razonamiento muy alto, ChatGPT + web + GitHub; reservar Pro para decisiones y auditorías críticas; cuota exacta desconocida.

## 1. Resumen ejecutivo
El valor de una financiera B2B no surge de captar empresas solamente, sino de transformar oportunidades elegibles en operaciones correctamente originadas, financiadas, administradas y cobradas. Se construyen cuatro modelos documentales BPMN 2.0 de referencia: factoring AS-IS hipotético, factoring TO-BE candidato, confirming/payables finance y administración de cartera/cobranza/conciliación. Se integra RACI, información, flujos de dinero, puntos de control, excepciones, estado de procesos y una cohorte comercial independiente. Se preserva la separación entre riesgo, ventas y autorización de pago. La comparación AS-IS/TO-BE es una hipótesis de mejora, no medición de empresas. Prioridad conceptual: reducir fricciones y aumentar colocaciones rentables, no maximizar originación indiscriminadamente.

## 2. Continuidad, fuentes y alcance
Se confirmó HEAD main 58f2d56b4ab4da40f4a1bd7496b2b20517c6ce81, se consultaron STATE, contrato, AGENTS, AUDIT, índices, BASELINE, SOURCES, visión, README, RESUME y las dependencias R01-D/R02-A/R02-B/R03-A/R03-B/R04-A. OLA1 conserva 8 fichas y 0 originales íntegros verificados. No se rehace OLA1. Los modelos PL-MASTER-001, UNIT-FCT-001, TDABC, XEP-FIN-INNOV-001 y FOI-VSM/TOC/QA se mantienen; se recalculan únicamente los utilizados aquí.
Dumas et al. (2018; DATA-081) respaldan el ciclo BPM, descubrimiento, análisis y rediseño. OMG (2014; DATA-107) identifica BPMN 2.0.2 y su esquema normativo; Camunda (DATA-108) explica elementos y ejemplos. GSCFF (DATA-109/110) distingue factoring, compra de cuentas por cobrar y payables finance iniciado por comprador. SII (DATA-105/112) documenta el registro de cesiones electrónicas; Ley 19.983 (DATA-111) marco de transferencia, aceptación y requisitos. Ley 19.913 art. 3 y UAF (DATA-113–116) incluyen factoring entre sujetos obligados y orientaciones de debida diligencia. BCBS (DATA-117/118) proporciona referencia de gobierno de riesgo bancario, no obligación automática de entidades no bancarias.
**Referencia empresarial adicional:** el sitio público de Credyt (DATA-119) menciona factoring, confirming, leasing, capital de trabajo y portal de clientes. Su página describe servicios de administración y cobro de facturas cedidas y anticipación a proveedores. Es información corporativa externa, no auditoría de productos ni prueba de sistemas internos, automatización, precios, márgenes, clientes, comisiones o problemas. FOI permanece independiente y transferible; no se afirma afiliación. No recopilar información interna sin autorización. La perspectiva Commercial Intelligence & Growth es un candidato de investigación para R13, no módulo aprobado.
D1: no nuevos datos internos ni hechos específicos de Xepelin. D2: fuentes legales/oficiales de Chile. D3: sin microdatos reales. D4: metodología y referencias sectoriales. D5: resultados derivados de supuestos. D6: modelos, escenarios y ejemplos propios. D7: procesos internos, condiciones comerciales, tasas de aprobación, SLA, costos y compensación reales desconocidos. No mezclar empresas ni datasets. Investigación web documental; no se realizó levantamiento de campo ni auditoría jurídica. No se analiza Perú/México/Brasil en detalle hasta R09.

## 3. Arquitectura de procesos y unidad de análisis
| Macroproceso | Inicio | Resultado | Unidad |
|---|---|---|---|
| Lead-to-Funding | contacto calificado / solicitud | operación financiada o resultado no financiado | lead, solicitud, operación |
| Onboarding | solicitud de relación | empresa habilitada, rechazada o retenida | empresa/relación |
| Credit-to-Offer | expediente completo | decisión y oferta versionadas | solicitud, versión |
| Invoice-to-Cash | derecho adquirido/anticipo confirmado | cobro, recuperación y cierre conciliado | factura/exposición, pago |
| Buyer-to-Supplier Finance | programa comprador | anticipo voluntario y obligación administrada | programa, factura, proveedor |
| Control y contabilidad | evento financiero | registro conciliado, partida abierta o excepción | evento, asiento, movimiento |
Un lead puede tener cero o muchas solicitudes, una solicitud varias facturas, una operación múltiples desembolsos/pagos, un pago varias aplicaciones y un deudor varios cedentes. No forzar 1:1 en producto real. Las métricas del caso comercial simplifican 1 lead→máximo 1 operación para permitir cohortes reproducibles. No confundir contrato, factura, derecho, pago, registro y asiento. Identificar granularidad, moneda, jurisdicción y fecha de corte. Prospecto sin solicitud no es rechazo crediticio; rechazo válido no es defecto.

## 4. BPMN 2.0: semántica, límites y modelado
| Elemento | Semántica | Uso FOI |
|---|---|---|
| Pool/participant | frontera organizacional | factor, cedente, comprador, proveedor |
| Lane | partición de responsabilidades dentro del pool | Comercial, Ops, Compliance, Risk, Treasury, checker |
| Sequence flow | orden de ejecución en un proceso | tareas y decisiones internas |
| Message flow | comunicación entre participantes | solicitud, oferta, respuesta; no representa dinero por sí solo |
| Start/end | inicio y resultado de una instancia | recibido, financiado, rechazado, suspendido |
| User task | trabajo humano asistido | revisión, aprobación independiente |
| Service task | trabajo técnico automatizable | validación de completitud candidata |
| XOR | selecciona exactamente una ruta | condiciones mutuamente excluyentes |
| AND | divide/sincroniza todas las rutas | verificaciones compatibles; no saltar join |
| OR | rutas no excluyentes y unión correspondiente | uso futuro si hay combinaciones justificadas |
| Event-based gateway | siguiente ruta según evento que ocurra | respuesta vs vencimiento |
| Intermediate catch event | espera evento | mensaje o timer |
| Boundary event | captura condición en actividad | timeout/error; conceptual |
| Subprocess | agrupa comportamiento | DDC, cesión y conciliación |
| Compensation | reversión semántica de actividad compensable | no equivale a revertir pagos irreversibles; requiere proceso formal |
El BPMN describe control de flujo, no reemplaza modelo de datos, política de crédito, matriz de permisos, contabilidad ni contrato. Un pool externo negro solo muestra mensajes, no su proceso interno. No conectar pools con sequence flow; no usar message flow dentro del mismo pool. Los gateways no realizan evaluación; la tarea precedente aporta evidencia. La ruta de retención no equivale a cierre económico; un end event cierra la instancia de revisión, no necesariamente la relación o exposición. Reanudar con nueva instancia correlacionada y control de idempotencia. El modelo es no ejecutable; condiciones rotuladas, no expresiones productivas. El temporizador P2D es supuesto pedagógico, no política de Credyt. Ninguna tarea del archivo puede iniciar una transacción real. Las cuatro representaciones XML tienen BPMN DI para revisión/importación potencial, sin prueba de apertura en modelador ni validación XSD; las posiciones/etiquetas pueden requerir ajustes visuales.

## 5. Onboarding y debida diligencia
**P-01 alta:** recibir datos de empresa y representantes mediante canal autorizado; identificar empresa, verificar representación y beneficiarios finales cuando corresponda; conocer propósito, actividad y perfil de la relación; evaluar alertas, PEP y otros requisitos aplicables; decidir habilitación, revisión reforzada, retención o no inicio; conservar evidencia versionada y vigencia. DDC/KYB/KYC son procesos, no un checkbox universal. No atribuir los mismos requisitos a cualquier usuario o jurisdicción. En Chile, las empresas de factoraje aparecen expresamente en art. 3 Ley 19.913 y lista UAF. La orientación UAF sobre beneficiario final y PEP exige evaluación según circunstancias y normativa aplicable. La declaración PEP no equivale a rechazo automático. Las alertas y reportes sensibles quedan en canales autorizados, no se divulgan a ventas, clientes ni repositorio. Revisión legal en R09; no se automatiza decisión AML.
| Control | Evidencia mínima conceptual | Resultado |
|---|---|---|
| C01 identidad/representación | fuente, fecha, entidad, facultades verificadas | conforme, pendiente, escalado |
| C02 DDC | versión política, resultado del responsable, referencias restringidas | habilitado o bloqueado |
| C03 vigencia | fecha revisión y caducidad/actualización según política | revalidar si cambian datos |
Venta puede informar estado general de expediente, no acceder indiscriminadamente a datos sensibles. Para renovación verificar cambios relevantes en beneficiarios, poderes y perfil, según política. No publicar RUT reales ni documentos.

## 6. Factoring AS-IS de referencia (FOI-BPMN-001)
[Archivo BPMN](bpmn/FOI-BPMN-001-Factoring-ASIS-REF.bpmn). AS-IS-REF significa escenario hipotético secuencial, no levantamiento observado. Supuestos D6: recepción manual, control de integridad, DDC y revisión documental sucesivos, evaluación Risk, oferta, aceptación, formalización, comprobación de cesión, tesorería y control independiente. Se conservan controles aun cuando el flujo base sea ineficiente.
```mermaid
flowchart TD
A[Solicitud y expediente] --> B[Integridad manual]
B --> C{Completo?}
C -->|No| P[Suspendido: solicitar corrección]
C -->|Sí| D[DDC y elegibilidad]
D --> E{Conforme?}
E -->|No| X[Bloqueo o excepción]
E -->|Sí| R[Evaluación de riesgo]
R --> G{Decisión favorable?}
G -->|No| J[Rechazo o escalamiento]
G -->|Sí| O[Oferta y respuesta]
O --> H{Aceptación vigente?}
H -->|No| V[Declinada o expirada]
H -->|Sí| I[Formalización y cesión]
I --> T{Derecho confirmado?}
T -->|No| X
T -->|Sí| S[Tesorería y checker]
S --> K{Autorización válida?}
K -->|No| X
K -->|Sí| M[Confirmación de desembolso simulado]
M --> N{Conciliable?}
N -->|No| U[Estado incierto: investigar]
N -->|Sí| F[Conciliar y activar cartera]
```
El esquema Mermaid es una vista abreviada, no reemplaza XML BPMN. Hipótesis de desperdicio: reingreso de datos, espera por antecedentes, handoffs secuenciales, consulta repetida de estado; medir antes de afirmar causa. Riesgo independiente: validar cedente/deudor y recurso contractual, exposición grupo, vencimiento, historial y límites; decisión favorable no equivale a fondos disponibles. Oferta contiene nominal, precio líquido, tasa/base/días, comisiones/tributos si aplican, validez, condiciones y versión. No confundir precio cotizado y precio final.

## 7. Factoring TO-BE de referencia (FOI-BPMN-002)
[Archivo BPMN](bpmn/FOI-BPMN-002-Factoring-TOBE-REF.bpmn). Cambios candidatos: captura única versionada; check de completitud asistido (no aprobación); revisión documental y DDC en paralelo solo si autorizadas y compatibles; sincronizar resultados y bloquear si cualquiera no conforme; evaluación de riesgo independiente; oferta versionada con evento de respuesta o vencimiento; formalización y verificación del derecho; revalidar límite y fondos justo antes de autorización; instrucción idempotente, checker separado; conciliación antes de activar cartera.
```mermaid
flowchart TD
A[Captura única y completitud] --> B{Completo?}
B -->|No| P[Suspender con motivo]
B -->|Sí| C[AND: dividir]
C --> D[Revisión factura y duplicidad]
C --> E[DDC / cumplimiento]
D --> F[AND: sincronizar]
E --> F
F --> G{Ambas conformes?}
G -->|No| X[Excepción bloqueada]
G -->|Sí| R[Risk: evaluación y límites]
R --> Q{Aprobado?}
Q -->|No| X
Q -->|Sí| O[Oferta versionada]
O --> W{Respuesta o vencimiento}
W -->|Expira o declina| J[Liberar reserva según política]
W -->|Acepta vigente| K[Formalizar y verificar cesión]
K --> L{Derecho válido?}
L -->|No| X
L -->|Sí| T[Revalidar fondos e instrucción]
T --> V[Checker independiente]
V --> H{Autorizado?}
H -->|No| X
H -->|Sí| M[Confirmación de pago simulada]
M --> N{Inequívoca?}
N -->|No| U[Conciliar antes de reintentar]
N -->|Sí| Z[Conciliar y activar cartera]
```
**Comparación con R04-A:** FOI-VSM-001 subproceso estándar: tiempo activo 12→8 min, espera 300→120 min, lead time 312→128 min, reducción 58,9744%. Reutilizar cifras D6 solo para subproceso definido en 009; no atribuir ese ahorro a ciclo completo de crédito ni medirlo como observado. AND reduce tiempo de dos tareas compatibles de suma a máximo en escenario ideal, ej. 40 y 25 min simultáneos: 65→40 min, ahorro potencial de espera 25 min, trabajo activo total sigue 65 min-recurso. Si existen dependencias, acceso prohibido, capacidad compartida o sincronización, no paralelizar sin evaluación. No añadir esta cifra al VSM sin verificar solapamiento.
| Cambio | Valor hipotético | Guardrail | Evidencia futura |
|---|---|---|---|
| Captura única | menos recaptura | original inmutable y versiones | errores y tiempo |
| Validación asistida | menos expedientes incompletos | revisión humana de excepción | FPY, falsos negativos |
| Paralelismo | menor espera | ambos resultados conformes | timestamps, carga |
| Oferta con vigencia | menos expiraciones mal gestionadas | no reutilizar versión vencida | tasa de aceptación y expiración |
| Instrucción única | menos duplicados | maker/checker, conciliación | idempotency key, movimiento |
| Visibilidad de estado | menos consultas manuales | mínimo privilegio | contactos evitados y SLA |
No aprobar ninguna tecnología o MVP todavía.

## 8. Cesión, formalización y desembolso
SII explica selección de DTE, archivo electrónico de cesión y registro/confirmación. Ley 19.983 establece condiciones legales, incluidas reglas de aceptación/reclamo y aptitud para cesión; art. 3 contempla plazo de ocho días corridos en el régimen indicado, art. 2 plazo general de pago de treinta días con reglas/excepciones. No convertir estos plazos en reglas de elegibilidad universal ni presumir que todo DTE válido es financiable. Comprobar texto aplicable, recepción, aceptación/reclamo, titularidad, créditos previos y contrato. No consultar datos fiscales privados ni efectuar cesión.
**P-04 formalización:** verificar contrato y versión aceptada; relación entre factura/derecho y contraparte; representante autorizado; fecha, estado, referencia y evidencia de cesión según régimen; verificar que no existe instrucción incompatible; retener inconsistencias y escalar. La validación documental no certifica solvencia ni ausencia de fraude.
**P-05 tesorería:** comprobar disponibilidad real, reservas y límites vigentes; validar beneficiario mediante procedimiento autorizado; maker prepara instrucción con identificador único; checker independiente verifica importe, moneda, cuenta, documento y autorizaciones; simular resultado, no ejecutar pagos. Si timeout o estado incierto, consultar evidencia/conciliar; no repetir por defecto. Solo activar exposición operativa tras evidencia pertinente de adquisición/desembolso conforme a política y conciliación; reconocimiento contable según norma y contrato, no por botón. Registrar obligaciones, límites consumidos, vencimientos, auditoría. Cambios de cuenta bancaria requieren verificación independiente por canal autorizado, no confiar solo en un mensaje entrante.
**Invariantes propuestas:** no estado de desembolso confirmado sin referencia única; no duplicar pago al recibir mismo evento; no cambiar precio, beneficiario o versión tras aprobación sin revalidación; reserva de límites expira/libera según política; no liberar reserva si pago incierto; no aprobar excepción desde rol comercial. Un caso retenido puede requerir nueva autorización y versión. Un pago real no se deshace mediante una operación de base de datos.

## 9. Confirming / payables finance (FOI-BPMN-003)
[Archivo BPMN](bpmn/FOI-BPMN-003-Confirming-REF.bpmn). GSCFF caracteriza payables finance como programa liderado por comprador donde el proveedor puede anticipar sus cuentas por cobrar y el comprador mantiene obligación hasta vencimiento según términos. No todos los productos llamados confirming comparten estructura contractual. D6: comprador habilita programa, se evalúa riesgo y límite del pagador, se registra factura aprobada por comprador, se comprueba unicidad y condiciones, se realiza DDC de proveedor según régimen, se ofrece anticipo voluntario, se formaliza derecho, se revalida límite/fondeo, checker, confirmación simulada y conciliación. Si proveedor declina, no se anticipa; el pago al vencimiento sigue contrato y no se presume que la financiera desembolsa. No usar aprobación de comprador como garantía de pago ni presumir riesgo cero.
```mermaid
flowchart TD
A[Comprador: programa y obligación aprobada] --> B[DDC comprador y límite de riesgo]
B --> C{Programa autorizado?}
C -->|No| X[No iniciar]
C -->|Sí| D[Verificar factura y proveedor]
D --> E{Controles conformes?}
E -->|No| X
E -->|Sí| F[Ofrecer anticipo voluntario]
F --> G{Proveedor acepta?}
G -->|No| H[No anticipar]
G -->|Sí| I[Formalizar y verificar derecho]
I --> J[Revalidar límite y fondos]
J --> K[Checker independiente]
K --> L{Autorización y confirmación?}
L -->|No o incierta| X2[Retener o conciliar]
L -->|Sí| M[Anticipo conciliado]
M --> N[Comprador paga al vencimiento según contrato]
```
| Factoring | Confirming / payables finance |
|---|---|
| Habitualmente originación del cedente | Programa originado por comprador |
| Evaluar deudor y cedente según recurso | Evaluar comprador y proveedor según obligación/régimen |
| Factura elegible y cesión según contrato | Obligación aprobada, elección del proveedor y derecho formalizado |
| Cobro por factor según derecho | Comprador paga al vencimiento según contrato |
| Riesgo de concentración por pagador | Concentración en comprador/programa y dependencia de proveedor |
Oportunidad comercial candidata: desarrollar relación con comprador ancla y proveedores voluntarios, medir participación, elegibilidad, volumen y rentabilidad por programa. Prohibido asumir acceso a cartera de clientes de ninguna empresa o compartir listas entre instituciones.

## 10. Cartera, cobranza y conciliación (FOI-BPMN-004)
[Archivo BPMN](bpmn/FOI-BPMN-004-Cartera-Cobranza-REF.bpmn). P-06 administrar derecho y vencimiento; monitorizar aging, modificaciones, mora, reclamos y alertas. P-07 recaudo: registrar movimiento confirmado, identificar pagador/moneda/importe/referencia, comprobar duplicados, conciliar importe con derecho. Aplicar pago según contrato; parciales dejan saldo, sobrepagos quedan en partida por resolver, no se reconocen automáticamente como ingreso; no aplicar montos no identificados. Ante ausencia de pago distinguir vigente, vencido y disputa; cobranza autorizada y evaluación de recurso/recuperación por autoridad pertinente. P-08 conciliación: banco↔registro de pagos↔auxiliar de cartera↔contabilidad; cierre solo al confirmar saldo y diferencias, con evidencia. Un error o reversión bancaria requiere tratamiento formal. La instancia termina en liquidado, pendiente, parcial o seguimiento; se abre revisión correlacionada cuando hay evento.
| Evento | Cambio permitido | Evidencia |
|---|---|---|
| Pago parcial | reducir saldo según importe aplicado | movimiento único y aplicación |
| Pago total | saldo cero, sujeto a conciliación | banco/auxiliar/asiento conciliados |
| Movimiento no identificado | partida transitoria / excepción | referencia y revisión |
| Nota de crédito/disputa | retener y revisar derecho | documento y validación autorizada |
| Mora | actualizar días vencidos y seguimiento | vencimiento y saldo pendiente |
| Castigo | decisión contable autorizada, no pago | política, aprobación y asiento |
| Recuperación posterior | registrar recuperación por separado | cobro y conciliación |
Indicadores: saldo bruto, DPD, PAR, cobros previstos/reales, tasa de recuperación, partidas no identificadas y conciliación al cierre. No tratar castigo como salida de caja ni provisión como cobro.

## 11. RACI y segregación de funciones
R = realiza, A = responsable final de decisión/resultado, C = consultado, I = informado. Matriz propuesta para una financiera hipotética; un A por actividad, puede coexistir R/A; no implica organigrama real. CO = Comercial; OP = Operaciones; CU = Cumplimiento; RI = Riesgo/autoridad crediticia; TE = Tesorería maker; CK = autorizador de pago independiente; CB = Cobranza; FI = Finanzas/conciliación; BO = BizOps/propietario proceso según mandato. Roles delegados mediante política; independencia efectiva de personas/credenciales.
| Actividad | CO | OP | CU | RI | TE | CK | CB | FI | BO |
|---|---|---|---|---|---|---|---|---|---|
| Captar y calificar | R/A | C | C | C | I | I | I | I | C |
| Integridad y expediente | C | R/A | C | C | I | I | I | I | C |
| DDC y alertas restringidas | I | C | R/A | C | I | I | I | I | I |
| Decidir crédito/límite | C | C | C | R/A | C | I | I | I | I |
| Emitir oferta dentro de mandato | R/A | C | I | C | C | I | I | I | I |
| Formalizar y verificar derecho | C | R/A | C | C | I | I | I | I | I |
| Preparar instrucción y fondos | I | C | I | C | R/A | C | I | I | I |
| Autorizar desembolso | I | C | I | C | C | R/A | I | I | I |
| Registrar confirmación | I | C | I | I | R/A | I | I | C | I |
| Administrar y cobrar | C | C | C | C | I | I | R/A | C | I |
| Conciliar y registrar contabilidad | I | C | I | I | C | I | C | R/A | I |
| Gestionar mejora de proceso | C | R | C | C | C | C | C | C | A |
En organizaciones pequeñas, roles pueden estar en una persona solo cuando política, riesgo y segregación lo permiten; maker/checker y decisiones incompatibles deben ser independientes, sin excepciones implícitas. Control de fraude/AML no se delega al comercial. Auditoría independiente fuera de RACI operativo: verifica diseño/eficacia y no realiza aprobaciones diarias. Responsable de cada excepción conforme al dominio; BizOps analiza causas y propone mejoras sin revocar decisiones.

## 12. Flujos de documentos, información y dinero
| Objeto informativo | Origen → destino | Uso/validación |
|---|---|---|
| Lead y solicitud | Comercial/cliente → Ops | identificador, consentimiento/base y versión |
| Expediente empresa | cliente/fuentes autorizadas → Compliance/Risk | acceso por finalidad; no público |
| DTE y evidencia de estado | cedente/fuente autorizada → Ops/Risk | unicidad, derecho, vigencia |
| Decisión de riesgo | Risk → Ops/Comercial autorizado | límites, vencimiento, condiciones |
| Oferta/contrato | Comercial/Ops ↔ cliente | versión, aceptación, autoridad |
| Cesión/confirmación | registro/partes autorizadas → Ops | referencia y evidencia |
| Instrucción y resultado | Treasury/Checker ↔ canal financiero | idempotencia y conciliación |
| Movimiento y aplicación | banco/tesorería → Finanzas/Cartera | coincidencia, saldo |
| Asiento/indicadores | Finance → BI autorizado | trazabilidad y conciliación |
No enviar credenciales, secretos, documentos de clientes ni información de reportes sensibles a repositorio o IA pública. Mensaje BPMN es comunicación, no flujo monetario. Contabilidad no se infiere de un status textual sin reglas aplicables.
**FOI-FLOW-FCT-001 D6 — flujo financiero unitario del baseline UNIT-FCT-001:** nominal F=10.000.000 CLP; adquisición simple sin reserva ni otros cargos; q=2%; precio líquido D=9.800.000; deuda 80% D=7.840.000; recursos propios 1.960.000; d=30, base 360, i=12%; costo fondeo=78.400; EL=40.000 (PD horizonte 1%, LGD 40%, EAD nominal); variable externo=12.000 pagado al día30. Sin impuestos ni costos comunes.
| Día | Flujo | Caja CLP |
|---|---|---:|
| 0 | aporte propio disponible | +1.960.000 |
| 0 | disposición de deuda | +7.840.000 |
| 0 | pago al cedente | −9.800.000 |
| 30 | cobro íntegro del deudor (sin default) | +10.000.000 |
| 30 | amortización de deuda | −7.840.000 |
| 30 | interés de deuda | −78.400 |
| 30 | variable externo | −12.000 |
Caja después día0=0 y caja final=2.069.600; menos capital propio inicial 1.960.000=109.600 de excedente realizado sin default y antes de costos fijos. MC1 esperado=200.000−78.400−40.000−12.000=69.600, no igual a caja observada. EL no es pago el día30. MC2 estándar=67.200; complejo=63.600 a 200 CLP/min, no descontar nuevamente salarios en P&L. El precio de adquisición puede tener otras convenciones de intereses, comisiones/reservas, impuestos o costo de capital; no usar ejemplo como tarifa.
**Estrés:** si cobro llega 10 días tarde pero la deuda vence día30 y no se extiende, brecha día30=7.840.000+78.400+12.000=7.930.400 (sin otra liquidez). Si se negocia extensión a día40 al mismo interés simple, costo adicional=26.133,33, margen esperado ilustrativo=43.466,67 si EL se mantiene; no asumir que PD/LGD no cambian en evaluación real. No usar costo de extensión como sustituto de brecha contractual.
**FOI-FLOW-CNF-001 D6 — confirming independiente:** nominal 10M, descuento 1,5%, precio 9,85M, deuda 80%=7,88M, recursos propios 1,97M; i=12%, 30/360, fondeo78.800; PD horizonte .5%, LGD40%, EL20.000, CV8.000. Comprador paga nominal 10M al día30 en supuesto sin default. Ingreso contractual150.000, MC1=43.200; excedente realizado sin default=63.200 antes de fijos. No sustituye ejemplo diferente de confirming en R03-A; supuestos propios explícitos. No comparar sin ajustar mix, precio, plazo y riesgo.

## 13. Matriz de controles y excepciones
| ID | Riesgo/trigger | Control preventivo | Detección/respuesta | Evidencia |
|---|---|---|---|---|
| C01 | identidad/representación incorrecta | verificación autorizada | retener, escalar Compliance | resultado y versión |
| C02 | DDC incompleta o alerta | reglas aplicables, revisión humana | escalamiento restringido | decisión responsable |
| C03 | doble financiación / duplicidad | clave de documento + titularidad y consulta autorizada | bloquear duplicado, investigar | referencia y comparación |
| C04 | factura reclamada / derecho dudoso | comprobar estado y contrato | no avanzar, escalar Legal/Ops | estado y fecha |
| C05 | exceso de límite / concentración | cálculo EAD grupo y límites | detener y revalidar Risk | exposición antes/después |
| C06 | oferta vencida/modificada | versión y vigencia | nueva oferta/autorización | versión aceptada |
| C07 | cesión no confirmada | evidencia del derecho | bloquear, no desembolsar | referencia |
| C08 | liquidez insuficiente | check fondos y reservas al momento | retener, notificar Treasury | saldo y condiciones |
| C09 | cambio beneficiario | verificación independiente | bloqueo y nueva autorización | canal de verificación |
| C10 | pago duplicado o incierto | idempotencia y maker/checker | conciliación antes de reintento | clave, resultado |
| C11 | pago sin identificar | no aplicar automáticamente | partida pendiente | banco y evidencia |
| C12 | saldo o asiento inconsistente | regla de conciliación | investigación y aprobación ajuste | diferencia y asiento |
| C13 | filtración de datos | mínimo privilegio/propósito | contención y escalamiento | registro de incidente |
| C14 | incentivo comercial adverso | comisión compatible con calidad y riesgo | evaluar clawback según política/ley/contrato | plan autorizado |
No declarar que estos controles garantizan cumplimiento. Severidad crítica tiene prioridad sobre frecuencia y VAN; aplicar revisión humana y autoridad definida. No simular reportes regulatorios ni pagos reales.

## 14. Estados, eventos y trazabilidad
Definiciones candidatas, no esquema de base definitivo (R06-A posterior). Separar estados de relación (pendiente/habilitada/restringida), solicitud (recibida/incompleta/en revisión/aprobada/rechazada), oferta (emitida/aceptada/declinada/expirada), derecho (pendiente/verificado/disputado), instrucción (preparada/autorizada/confirmada/incierta/rechazada), exposición (activa/parcial/vencida/liquidada) y conciliación (pendiente/conciliada/diferencia). Un solo status lineal oculta estados concurrentes. Una oferta aceptada no activa exposición por sí misma; confirmación no equivale a conciliación final. Reversión exige evento adicional y referencia al previo, sin borrar histórico.
| Actividad/evento | Timestamp | Clave de correlación | Evidencia de transición |
|---|---|---|---|
| lead_created | recepción | lead_id | fuente autorizada |
| application_submitted | envío | application_id + lead_id | versión |
| file_completed | expediente completo | application_id | checklist |
| dd_review_completed | resultado de DDC | relationship_id/application_id | referencia restringida |
| credit_decision_recorded | decisión | application_id, decision_version | resultado/límite |
| offer_issued / offer_accepted / expired | ocurrencia | offer_id/version | decisión/aceptación |
| assignment_verified | verificación | receivable_id | evidencia autorizada |
| funding_authorized | autorización | instruction_id | checker |
| funding_confirmed | confirmación | instruction_id, operation_id | movimiento |
| collection_received / allocated | movimiento y aplicación | payment_id, receivable_id | importe y moneda |
| reconciliation_completed | validación | reconciliation_id | diferencia cero o resolución |
Event envelope mínimo conceptual: event_id único, actividad, timestamp ocurrido y registrado, zona horaria, source, entidad/objeto, correlation_id, versión, rol, outcome, referencia a evidencia autorizada; en demo datos sintéticos. Eventos repetidos por rework conservan ID distinto; reenvío técnico del mismo evento conserva idempotency key; corrección agrega evento, no sobreescribe. Datos personales fuera del event log público. R04-C estudiará Process Mining y OCEL; no se ejecuta minería, descarga ni diseño final en esta unidad.

## 15. FOI-COM-FUNNEL-001: inteligencia comercial y valor económico
Caso sintético independiente de PL-MASTER-001, A1/A2 y C1. Cohorte madura de 200 leads al mes en cada alternativa, mismos criterios de riesgo, producto y margen; 1 lead→máximo 1 operación, etapas anidadas, no confundir pipeline vivo con cohorte. Diferencias son hipótesis, no causalidad observada. Se modela una ejecutiva genérica, sin datos reales de empleo o comisiones.
| Etapa | A0 base | C2 candidato | Conversión condicional base / C2 |
|---|---:|---:|---:|
| Leads | 200 | 200 | — |
| Calificados | 120 | 130 | 60% / 65% |
| Expedientes completos | 90 | 110 | 75% / 84,615% |
| Aprobados por Risk | 72 | 88 | 80% / 80% |
| Ofertas aceptadas | 60 | 75 | 83,333% / 85,227% |
| Financiados | 54 | 70 | 90% / 93,333% |
| Conversión total | 27% | 35% | +8 pp |
Deserción por etapa base 80/30/18/12/6; candidato 70/20/22/13/5; más financiados=200 en ambos. Aumento 16 operaciones, +29,6296% relativo. Mantener tasa aprobada/expediente 80% no demuestra mismo riesgo: verificar PD, LGD, mix, políticas y cohortes. Mejorar completitud/seguimiento no forzar aprobación. No predecir ingresos de personas.
| Resultado mensual incremental, CLP | Fórmula | Valor |
|---|---|---:|
| Nominal | 16×10M | 160.000.000 |
| Desembolso | 16×9,8M | 156.800.000 |
| Deuda si simultáneas | 16×7,84M | 125.440.000 |
| Recursos propios si simultáneas | 16×1,96M | 31.360.000 |
| Contribución MC1 antes de comisión adicional | 16×69.600 | 1.113.600 |
| Comisión hipotética por op elegible | 10%×69.600 | 6.960 |
| Comisión variable base | 54×6.960 | 375.840 |
| Comisión variable C2 | 70×6.960 | 487.200 |
| Diferencia variable hipotética | 16×6.960 | 111.360 |
| Costo comercial incremental fijo | supuesto | 150.000 |
| Contribución incremental neta empresa | 1.113.600−111.360−150.000 | 852.240 |
La comisión es solo un esquema pedagógico supuesto, adicional a CV12k, no plan salarial real ni recomendación contractual. Se supone que todas las operaciones cuentan para el plan; el pago puede estar condicionado a cobranza, calidad, reversión u otros requisitos; validar contrato, remuneraciones, cargas y obligaciones. No sumar comisión base o alternativa a P&L de 1000 casos, no contar volumen como ingreso. Si se reemplaza un costo incluido en CV, reconciliar y evitar doble conteo. El modelo no incluye impuestos, cargas laborales adicionales, CAPEX, gasto de riesgo adicional, nuevos fijos ni costo de adquisición adicional salvo 150k supuesto. Equilibrio incremental ceil(150.000/(69.600−6.960))=3 operaciones adicionales con margen constante. Si no hay aumento de colocaciones, resultado incremental −150.000. Si el margen cae o se requiere equipo adicional, recalcular. Ejercicio: si solo 8 adicionales, resultado=8×62.640−150.000=351.120; 16 adicionales con MC1 45.000 y comisión 10% → 16×40.500−150.000=498.000.
TDABC mix base 15,6 min/operación. 16 adicionales consumen 249,6 min=4,16 h en pool supuesto. La holgura previa es 140h (R04-A), por lo que no atribuir crecimiento a capacidad liberada por IA. Requiere capacidad de todas las etapas y demanda, fondeo, límite, capital; no asumir fondos simultáneos disponibles. El dato de fondeo anterior es necesidad bajo simultaneidad, no estimación de uso promedio. Si la PD de esas 16 sube 0,01 pp, EL aumenta 6.400; riesgo adicional reduce contribución. Evaluación futura: costo por lead, CAC por cliente financiado (no por operación si hay recurrencia), conversión por cohorte/segmento, ticket, MC1/MC2, LTV, renovación y pérdida esperada. Evitar incentivos por colocación bruta que desplacen calidad. Comercial puede priorizar seguimiento y resolver documentación; no aprobar crédito ni alterar reglas.

## 16. Métricas y plan de evaluación
| KPI | Definición de trabajo | Responsable |
|---|---|---|
| Conversión lead→financiado | financiados/cohorte madura de leads | Comercial |
| Completitud a primera | expedientes completos sin reenvío/solicitudes elegibles | Ops |
| Tasa de decisión | decididas/cohorte exigible; incluir pendientes por separado | Risk |
| Aprobación | favorables/decididas comparables | Risk |
| Aceptación | aceptadas/ofertas válidas emitidas en cohorte | Comercial |
| SLA originación | dentro de plazo/solicitudes exigibles; vencidas abiertas incluidas | Ops |
| Lead time | confirmación−recepción o completitud; distinguir ambas | BizOps |
| Rework y COPQ | casos reprocesados y FI+FE sin doble conteo | Ops/Finance |
| MC1/MC2 | ingreso−fondeo−EL−CV; luego capacidad consumida | Finance |
| Exposición y concentración | EAD por pagador/grupo y HHI | Risk |
| Fondeo y brecha | flujos acumulados con vencimientos reales | Treasury |
| Conciliación | movimientos conciliados/observados elegibles, partidas pendientes | Finance |
| Comisión | cálculo conforme plan autorizado y operaciones elegibles | Comercial/Finance |
No diccionario maestro R05-A. Baseline y candidato deben compararse con misma población, período, calendarios, políticas y criterios de calidad; separar hipótesis, observaciones y efecto causal. Si se realiza piloto futuro autorizado: muestreo temporal o asignación comparable, controlar mix/estacionalidad, medir costos efectivos y errores críticos; definir ventana de maduración de riesgo. No datos confidenciales fuera de la empresa. No iniciar piloto ni contactar empresa en esta unidad.

## 17. Ejercicios y comprobación reproducible
1. Distinguir BPMN XOR, AND y event-based. XOR riesgo elige resultado; AND espera dos verificaciones; event-based espera respuesta o plazo. Nunca AND para escoger respuesta vs expiración.
2. Modelar una factura reclamada: retener derecho, pedir evidencia por canal autorizado y revisión; no desbloquear por presión comercial.
3. Explicar por qué una instrucción con timeout no debe reenviarse automáticamente: resultado puede existir; consultar/conciliar e idempotencia.
4. Calcular caja y MC1 caso factoring: 2.069.600 caja final incluida recuperación de recursos propios; excedente109.600 sin default; esperado69.600; brecha7.930.400 si deuda vence antes.
5. Simular confirmación de comprador con proveedor declinando: no anticipo; pago según contrato; no registrar desembolso ni ingreso inexistentes.
6. Derivar C2: 70/200=35%, 54/200=27%, delta16, nominal160M, deuda125,44M, capital31,36M, comisión adicional111.360, contribución neta852.240; verificar recursos y riesgo.
7. Identificar incompatibilidad RACI: comercial no debe aprobar crédito, maker no checker, auditor no responsable de operación. Diseñar resolución sin cambiar controles.
8. Proponer eventos para rework, expiración, parcial y corrección sin sobrescribir historia. Explicar grano y timestamps.
Aritmética independiente ejecutada en JavaScript, sin dependencias; extracto reproducible, no código de producto:
```js
const F=1e7,D=F*.98,debt=.8*D,own=D-debt,interest=debt*.12*30/360;
const el=F*.01*.4,cv=12000,mc=F-D-interest-el-cv;
const eq=(a,b)=>{if(Math.abs(a-b)>.01)throw Error(a+" != "+b)};
eq(D,9800000);eq(debt,7840000);eq(own,1960000);
eq(interest,78400);eq(mc,69600);eq(F-debt-interest-cv,2069600);
eq(F-D-interest-cv,109600);eq(debt+interest+cv,7930400);
eq(debt*.12*10/360,26133.3333333333);
eq(mc-12*200,67200);eq(mc-30*200,63600);
const dc=F*.985,fc=.8*dc*.12*30/360;
eq(F-dc-fc-F*.005*.4-8000,43200);
const b=[200,120,90,72,60,54],c=[200,130,110,88,75,70];
const n=c[5]-b[5],comm=.1*mc;
eq(n,16);eq(n*debt,125440000);eq(n*own,31360000);
eq(n*mc,1113600);eq(n*comm,111360);eq(n*(mc-comm)-150000,852240);
eq(n*15.6/60,4.16);eq(1-128/312,.5897435897435898);
```

## 18. Modelos documentales y QA
| Archivo | Alcance | Estado |
|---|---|---|
| FOI-BPMN-001-Factoring-ASIS-REF.bpmn | origen secuencial de referencia | no ejecutable |
| FOI-BPMN-002-Factoring-TOBE-REF.bpmn | paralelismo, oferta, controles | no ejecutable |
| FOI-BPMN-003-Confirming-REF.bpmn | programa comprador/proveedor | no ejecutable |
| FOI-BPMN-004-Cartera-Cobranza-REF.bpmn | cobro/conciliación | no ejecutable |
Los XML contienen participantes externos, proceso interno, lanes, eventos, compuertas, flujos de secuencia/mensaje y elementos DI. Se comprobó en generación del grafo unicidad de IDs de nodos, endpoints, alcanzabilidad desde inicio, camino a resultado, condiciones rotuladas XOR, estructura AND y destino de event-based gateway. No es una prueba de soundness formal, ejecución, validación XSD ni apertura/renderizado en modelador. Los diagramas son horizontales extensos; revisar rutas/etiquetas en modelador antes de uso profesional. En una etapa de diseño aprobada podría refinarse disposición, subprocesos, condiciones, validación formal y cobertura de escenarios. Las vistas Mermaid son simplificaciones ilustrativas.

## 19. Research Quality Gate y limitaciones
| Gate | Resultado |
|---|---|
| Baseline/alcance/continuidad | comprobado; R04-B autorizada |
| Fundamentos BPMN y 4 modelos | entregado con revisión estructural |
| Onboarding, DDC, riesgo, oferta, cesión, desembolso, cartera, cobranza, conciliación | desarrollado |
| RACI, controles, excepciones, información y dinero | desarrollado |
| Integración OLA1 y R04-A | comprobada selectivamente |
| Casos y fórmulas reproducibles | comprobados |
| D1–D7 y referencias | incorporados |
| Evidencia empírica y validación BPMN formal/visual | pendiente |
| Originales OLA1 | pendiente |
| Publicación | verificar HEAD y lectura |
| Aceptación | responsable; pendiente |
No conocemos AS-IS de Credyt, Xepelin u otra entidad, sus contratos, sistema, desempeño o compensaciones. No se descargaron microdatos ni se ejecutaron pagos, cesiones, créditos o contacto externo. No se promete mejora de ingresos, empleo o ROI. El diseño debe pasar levantamiento autorizado y revisión legal/financiera/operativa. No se inicia Process Mining ni arquitectura de datos. Próxima unidad R04-C/XEP-RESEARCH-011, solo con autorización.

## 20. Bibliografía APA 7
Consulta web 2026-11-30. Referencias reutilizadas: DATA-081 Dumas et al. (2018). *Fundamentals of business process management* (2.ª ed.). Springer. https://doi.org/10.1007/978-3-662-56509-4 ; DATA-105 Servicio de Impuestos Internos (s. f.). *Cesión de facturas*. https://www.sii.cl/destacados/factura_electronica/cesion_facturas.html ; DATA-106 Kaplan y Anderson (2004), TDABC, https://pubmed.ncbi.nlm.nih.gov/15559451/ (baseline anterior, no nueva lectura íntegra). Nuevas entradas:
- **DATA-107 [D4 estándar].** Object Management Group. (2014, enero). *Business process model and notation (BPMN), version 2.0.2*. https://www.omg.org/spec/BPMN/2.0.2/ — Ficha oficial y metadatos; no se afirma validación XSD.
- **DATA-108 [D4 documentación técnica].** Camunda. (s. f.). *BPMN 2.0 symbol reference*. https://camunda.com/bpmn/reference/ — Referencia visual y semántica; no implica seleccionar motor.
- **DATA-109 [D4 consenso sectorial].** Global Supply Chain Finance Forum. (s. f.-a). *Techniques*. https://supplychainfinanceforum.org/techniques/ — Definiciones factoring y payables finance; alcance por contrato.
- **DATA-110 [D4 consenso sectorial].** Global Supply Chain Finance Forum. (s. f.-b). *Payables finance*. https://supplychainfinanceforum.org/techniques/payables-finance/ — Programa iniciado por comprador y elección del proveedor.
- **DATA-111 [D2 legislación].** Chile. (2004, 15 de diciembre). *Ley N.º 19.983, regula la transferencia y otorga mérito ejecutivo a copia de la factura*. Biblioteca del Congreso Nacional de Chile. https://www.bcn.cl/leychile/navegar?idNorma=233421 — Texto consultado, arts. 2–4 y marco de cesión; validar régimen y vigencia en R09.
- **DATA-112 [D2 orientación oficial].** Servicio de Impuestos Internos. (s. f.). *¿Cómo realizar la cesión de una factura electrónica?* https://www.sii.cl/destacados/factura_electronica/guias_ayuda/como_realizar_cesion_fe.htm — Guía, no permiso para consultar o ejecutar cesiones.
- **DATA-113 [D2 legislación].** Chile. (2003, 18 de diciembre). *Ley N.º 19.913, crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*. Biblioteca del Congreso Nacional de Chile. https://www.bcn.cl/leychile/navegar?idNorma=219119 — Art. 3 incluye empresas de factoraje; versión consultada.
- **DATA-114 [D2 oficial].** Unidad de Análisis Financiero. (s. f.-a). *Quiénes deben reportar*. https://www.uaf.cl/es-cl/sujetos-obligados/sector-privado/quienes-deben-reportar — Factoring en listado de sujetos obligados.
- **DATA-115 [D2 oficial].** Unidad de Análisis Financiero. (s. f.-b). *Beneficiario final*. https://www.uaf.cl/es-cl/normativa/beneficiario-final — Orientación oficial; revisar circular, umbrales, excepciones y aplicabilidad.
- **DATA-116 [D2 oficial].** Unidad de Análisis Financiero. (s. f.-c). *Preguntas frecuentes*. https://www.uaf.cl/es-cl/preguntas-frecuentes — DDC, PEP, registros y Circular 62; sin dictamen jurídico.
- **DATA-117 [D4 estándar institucional].** Basel Committee on Banking Supervision. (2025, 30 de abril). *Principles for the management of credit risk*. Bank for International Settlements. https://www.bis.org/publications/202504-guidelines-principles-management-credit-risk — Referencia de gobierno bancario, no obligación universal.
- **DATA-118 [D4 estándar institucional].** Basel Committee on Banking Supervision. (2026, 1 de enero). *Operational risk (ORR10)*. Bank for International Settlements. https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10 — Capítulo consolidado, gobierno de riesgo operativo.
- **DATA-119 [Corporativa externa].** Credyt. (s. f.). *Credyt Chile: Soluciones financieras*. https://www.credyt.cl/ — Sitio corporativo consultado; oferta de productos y portal de clientes, no procesos ni datos internos.

## 21. State Packet
- XEP-RESEARCH-010 · OLA02 · R04-B · V1.0 · 2026-11-30. Baseline main 58f2d56b4ab4da40f4a1bd7496b2b20517c6ce81; commit de publicación identificable por historial, sin SHA autorreferente.
- Estado: desarrollado para revisión; aceptación pendiente. R04-A no aceptada explícitamente; autorización R04-B no equivale a aceptación retroactiva.
- Fuentes DATA-107–119, reutilizadas DATA-081/105/106; D2/D4/corporativa externa, casos D6 y cálculos D5, D7 internos desconocidos.
- Hallazgos: separar etapas comerciales y riesgo, paralelismo con controles, distinguir documento/derecho/instrucción/pago/conciliación, medir margen no volumen, no prometer comisión.
- Fórmulas y modelos: FOI-FLOW-FCT-001, FOI-FLOW-CNF-001, FOI-COM-FUNNEL-001; PL-MASTER/UNIT-FCT/TDABC/FOI-VSM preservados. Sin discrepancias materiales en cálculos reutilizados. No sumar casos independientes.
- Entregables: informe, cuatro BPMN, índice, STATE, AUDIT, BASELINE, SOURCES, README, RESUME. E04 manual operacional 2/4 de R04; E11/E15 preliminares. 10/28 unidades entregadas (35,7143%, plan agrupado; no avance software).
- Decisión: explorar inteligencia comercial en R13, sin nuevo módulo aprobado; referencia empresarial pública únicamente. Preservar Cloudflare + Supabase PostgreSQL + GitHub, MVP posterior a R13. Sin código de aplicación ni infraestructura.
- Limitaciones: OLA1 parcial, sin datos internos, sin validación empírica, sin validación XSD/importación visual BPMN. No divulgar información personal o confidencial.
- Dependencias: R04-C requiere modelos y eventos, auditoría de fuentes autorizadas; R04-D capacidad y simulación. Próxima XEP-RESEARCH-011 R04-C únicamente tras autorización expresa. 
