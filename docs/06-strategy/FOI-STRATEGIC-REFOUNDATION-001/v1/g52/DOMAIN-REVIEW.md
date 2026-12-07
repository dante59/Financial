# G52 — Revisión financiera especializada PE-02

**TASK_ID:** SR001-G52-PE02-DOMAIN-REVIEW · **AGENT_ID:** PE-02 · **PARENT:** PE-00.  
**Estado vigente:** DREV52-4 — REVIEWED_DOCUMENTARY; cinco hallazgos cerrados documentalmente, cero P0/P1/P2/P3 abiertos en este alcance. **G52 y CASH52 requieren decisión del propietario; runtime NOT_RUN.**
**Primera revisión preservada:** DREV52-1 · **Fecha:** 2026-12-07. Estado inicial DOCUMENTED — CORRECTIONS_REQUESTED: sin P0, dos P1 y tres P2. Las secciones1–6 conservan ese juicio histórico; los readbacks7–8 constituyen el cierre vigente.  
**Autoridad leída:** [G51 aceptado y continuación documental G52](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875).  
**Producto aceptado:** `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82`; **main consultado:** `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Aplicación, PostgreSQL, concurrencia y Codex: **NOT_RUN**.

## 1. Dictamen y objeto revisado

La interpretación de PE-03 conserva los importes económicos de G51. Las fronteras propuestas —redondear descuento, agregar comisión contractual, calcular y redondear deuda, sumar tramos exactos antes de redondear su costo— son compatibles con FW-POL-001. Efectivo, deuda, exposición, cobros y aplicaciones se mantienen separados. Los doce episodios y las dieciocho invariantes cuentan con tratamiento documental.

**Todavía no recomiendo congelar el conjunto técnico financiero:** falta cerrar protección de recibos no aplicados, límites del servicio de deuda y tres discrepancias de interfaz. No se necesita cambiar los resultados aceptados ni añadir otro producto. Los productores deben corregir sus documentos; esta revisión no los reemplaza. Un mapeo o recálculo no acredita comportamiento de software.

Se leyó el despacho completo de 28 campos. PE-03: cuatro archivos, prosa completa, 39 entidades, contratos numéricos/contextuales, 37 comprobaciones del productor, 30 futuros casos transaccionales y fuentes. PE-05: arquitectura §§1–5 y 7–10, lecturas/cálculos y 24 comandos, con énfasis financiero. El mecanismo operacional completo de cese de §6 corresponde a PE-07: no se declara verificado aquí. El anexo G51 conserva el hash producido por esta especialidad y aceptado por el propietario. Se releyeron B1-R11/12/17/18, B2-R01–04 y métricas pertinentes. Se reutiliza investigación histórica, sin nuevos laboratorios ni afirmar una auditoría íntegra nueva de cada original.

### Entradas exactas de la primera revisión

| Artefacto | SHA256 |
|---|---|
| G51 01-PRODUCT-CONTRACT.md | `a58e41600f629d542b8fd8547664d99083f8c27ea16305e59f34209ebd5deed9` |
| G51 02-FINANCIAL-WORKFLOW-CONTRACT.md | `fe3f6eba1d24e0b30aee111dd41cee1959031b185146abcadcf19b63c86ef71c` |
| PE-03 DATA-MONEY-CONTRACT.md | `6b8f2bd8415fa697d5c30552f528d801de661f1cb90d8dd40edbf1227b5c2398` |
| PE-03 MODEL-CATALOG.json | `5876480978dfeffc60fa9383cf084001d1c77d6771313c5c6995ea5459cbc215` |
| PE-03 TRANSACTION-ORACLES.json | `ced69c67dff096647f74dc53b8aa3fd9e23025e9c8bd77c51cb176a08181eed0` |
| PE-03 SOURCES.json | `c2d4b629f4903c41b78f7c74e84d703d6a302bad484b3c7532860efaf12d1629` |
| PE-05 ARCHITECTURE-AUTHORITY.md | `3b30bdb71f34d3c4aace0bd0f6e9170db90b2ebdeb2276ed3e2097810c1abd7f` |
| PE-05 API-COMMAND-CATALOG.json | `1b3675e9ea1546155a7663b52a6bf75170164d68b82d1f6e6f5d30a97db78b0e` |

Una corrección anunciada no cierra hallazgos: requiere lectura y hash. CAN52 converge en PE-03 sobre principal incluido, sesión/epoch/grants excluidos y reglas de conjuntos; la incorporación anunciada en PE-05 queda como dependencia de integración, no corrección financiera acreditada anticipadamente.

## 2. Resultado financiero independiente

Se realizaron **43 comprobaciones aritméticas documentales independientes**, Decimal de 60 dígitos y half-up explícito; todas coinciden con las expectativas. No se importó motor de aplicación ni se ejecutaron SQL, tests, seeds o mocks. [DOMAIN-FINDINGS.json](evidence/DOMAIN-FINDINGS.json) conserva expresiones, unidades, resultados y contexto.

| Resultado | CLP | Lectura |
|---|---:|---|
| B1 ingreso contractual esperado / líquido | 200.000 / 9.800.000 | Nominal10M no es ingreso |
| Deuda / reserva propia incluido CV | 7.840.000 / 1.972.000 | Reserva de caja distinta del nominal crediticio |
| Caja tras disposición, anticipo y CV | 528.000 | Reserva consumida no se resta otra vez |
| CF30 / EL gerencial / MC1 esperado | 78.400 / 40.000 / 69.600 | EL no es transferencia |
| Caja después de cobro y deudaD30 | 2.609.600 | Excedente109.600; diferencia frente MC1=EL40.000 |
| Caja proyectada sin cobroD30 | −7.390.400 | Brecha; no caja negativa realizada ni préstamo automático |
| Necesidad para restituir buffer500.000 | 7.890.400 | Sin refinanciamiento implícito |
| CF40 / incremento contractual | 104.533,33 / 26.133,33 | Costo40d menos costo30d |
| MC1 proyectado40d / caja finalD40 | 43.466,67 / 2.583.466,67 | Nueva proyección; oferta histórica intacta |
| B2 líquido / deuda / MC1 | 2.955.000 / 2.364.000 / 7.360 | Supuestos D6 de R3 |
| B2 cajaD31 / cierreD61 | 2.010.600 / 2.622.960 | Continuación identificada de B1 |

RUN-B2 reproduce el prefijo B1 dentro de su propio contexto desde apertura2,5M; el checkpoint2,6096M no es segunda apertura. Financiar el mismo derecho en productos distintos se bloquea; recuperarlo no habilita financiar otra vez la misma obligación en ese run.

### Fronteras DEC52 y ALLOC52

F=10.000.000,25 a q2% produce descuento exacto200.000,005; R2=200.000,01. Agregar C=0,01 da I200.000,02, líquido9.800.000,23 y B=R2(7.840.000,184)=7.840.000,18. Es una frontera numérica, no otra operación agregada a la cartera.

CF se redondea después de sumar tramos exactos del período contractual. Deuda7,84M,12%,tramos1+1+28 días suman78.400. Redondear primero cada tramo produce78.399,99: método rechazado. CF40=104.533,33 e incremento26.133,33; no se cobra interés por espera anterior a deuda. El empate−0,005→−0,01 aplica sólo a un resultado/flujo/reverso permitido, no admite recibos negativos.

ALLOC52 reparte0,03 entre dos pesos iguales: pisos0,01/0,01 y centavo restante a clave ASCII menor; resultado0,02/0,01. Redondear ambas cuotas sumaría0,04 y viola conservación. Reverso parcial0,01 sobre primera hoja deja0,01/0,01 para final. Hojas cero pueden conservarse como prueba; un comando monetario de total0 o reverso nuevo sin remanente no genera aplicación ni movimiento. Reaplicar no rehabilita el original agotado.

DEC52 distingue cero, N/D y rechazo. A mantiene razón corriente1,5, capital de trabajo6M y endeudamiento60%; división por cero o dato faltante nunca implica solvencia. Parsers, precisión física y concurrencia necesitan pruebas futuras.

## 3. CASH52-UNAPPLIED: disposición recomendada

### 3.1 Ancla y decisión

B1-R11 exige «fondos, compromisos, recuperaciones clasificadas y buffer» y prohíbe conceder capacidad por datos faltantes. B-KPI07 incluye holds aplicables sin doble resta. Recomiendo **precisión conservadora de ingeniería D6**, incluida expresamente en G52: dinero confirmado pero aún no aplicado queda protegido frente a nuevas salidas. No exige reabrir íntegramente G51 ni crear custodia; tampoco está aceptada por el propietario antes de su decisión G52.

No determina propiedad legal de fondos de Credyt u otra institución. El recibo acredita caja ficticia; clasificación/aplicación pendiente no acredita disponibilidad irrestricta. Se preserva caja y se muestra restricción separada. La prudencia evita capacidad ficticia; puede bloquear fondos temporalmente hasta una aplicación válida.

### 3.2 Regla mínima, sin capacidades nuevas

U = suma no aplicada de recibos confirmados del contexto, según identidades y aplicaciones netas; no es saldo editable. Para una lectura inmediata sin otros compromisos que deducir:

**Asignable inmediato = caja confirmada − reserva de caja ocupada − buffer − U.**

La nueva operación debe incorporar además otras salidas comprometidas por fecha, una vez. Reserva y movimiento planificado propio representan el mismo compromiso. Un servicio de deuda incluido en la proyección tampoco se resta dos veces como compromiso y pago. Capacidad inmediata positiva no prueba suficiencia futura.

- PAYMENT_RECEIVE aumenta caja y U por igual; no aporta capacidad automática.
- PAYMENT_APPLY disminuye U por aplicación válida; no mueve caja ni amortiza préstamo.
- APPLICATION_REVERSE aumenta U/saldo, conserva caja y servicio de deuda realizado. Reaplicar exige identidad nueva y controles actuales.
- Exceso legítimo sigue protegido. Sin RELEASE_UNAPPLIED, clasificación libre, devolución o reverso de caja.
- Reserva, confirmación y servicio de deuda revalidan recursos protegidos y compromisos dentro de su unidad. No consumen U para aparentar solvencia; buffer e insuficiencia quedan explícitos, sin override comercial.
- Corrección válida puede revelar asignable negativo: conservar corrección, mostrar brecha y bloquear nuevas salidas/reservas insuficientes. No fabricar caja, liberar reservas ajenas o impedir reaplicación correctiva permitida.

### 3.3 Oráculos

Reserva0/buffer500.000. Última columna es capacidad inmediata **antes de otros compromisos por fecha**, no proyección completa ni cartera adicional.

| Momento | Caja | U protegido | Capacidad inmediata |
|---|---:|---:|---:|
| WF06 recibido3M, antes de aplicar | 3.528.000 | 3.000.000 | 28.000 |
| WF06 aplicación válida3M | 3.528.000 | 0 | 3.028.000 |
| WF07 reverso parcial1M | 3.528.000 | 1.000.000 | 2.028.000 |
| WF07 reverso final, original agotado | 3.528.000 | 3.000.000 | 28.000 |
| Exceso11M recibido;10M aplicados | 11.528.000 | 1.000.000 | 10.028.000 |
| Esa rama tras servicio7.918.400 | 3.609.600 | 1.000.000 | 2.109.600 |
| Corrección tras WF08: reversar aplicación vigente de P1=3M | 2.609.600 | 3.000.000 | −890.400 |

En última rama deuda servida sigue0, cartera vuelve3M, sin reabrir préstamo ni devolver dinero. Reaplicación válida restaura U0 sin nuevo cobro; original agotado no recupera capacidad reversible.

**DOM52-01, P1:** incorporar regla en prosa, modelo, oráculos, API y proyecciones UI. Hasta lectura de correcciones, CASH52 sigue explícitamente candidato. Nunca tratar U como capital propio, utilidad o retención H de la cotización: son magnitudes distintas.

## 4. Hallazgos adicionales

| ID | Severidad | Observación | Cierre requerido |
|---|---|---|---|
| DOM52-02 | P1 | C17/C18 dejan insuficientemente explícitos repetición, fechas y préstamo servido | Una extensión originalD30→D40 con evidencia, no deuda liquidada. Servicio íntegro del vencimiento vigenteD30/D40/D61, sin prepago/parcial implícito. Misma intención devuelve recibo; nueva no paga deuda servida. Fecha/versión incompatible rechaza; insuficiencia conserva obligación/brecha |
| DOM52-03 | P2 | Modelo admite ALLOC52/EXPLICIT; C15 inicial sólo recibe hojas explícitas | Discriminante EXPLICIT/PRO_RATA, campos excluyentes. EXPLICIT conserva importes válidos. PRO_RATA recibe total/derechos únicos y deriva reparto bajo lock desde saldos; no acepta simultáneamente hojas y parámetros para recomputarlas |
| DOM52-04 | P2 | C09 dice rechazar zero surplus | Residual exactamente0 tras reserva/buffer es válido si resto cumple. Rechazar déficit/desconocido, no inventar reserva mínima oculta |
| DOM52-05 | P2 | C06 sólo enumera perfiles B1; C22 no fija cotización elegida | B2 usa perfiles autorizados por programa/versiones sólo en su etapa. Elección liga cotización/programa/obligación exactos, invalida ante cambio material; referencia validada o derivación inequívoca |

PE-05 comunicó propuesta compatible para C15 y correcciones C09/C17/C18/C06. Se confirmó concordancia documental candidata, **sin cerrar por mensaje**. Los productores conservan rutas exclusivas y PE-00 integra.

## 5. Cobertura y límites

| Invariantes | Evaluación documental |
|---|---|
| FW-INV01/18 | Contexto completo, runs/generación/reset; baseline B2 sin doble suma. Aislamiento runtime pendiente |
| FW-INV02 | Derecho natural/consumo económico; producto o command_id nuevo no lo vuelve financiable |
| FW-INV03/17 | DEC52/residuo/ALLOC52/remanentes; C15 pendiente |
| FW-INV04 | Comparación conserva términos y faltantes; Q-C/D fuera de desembolso B1 |
| FW-INV05/06 | Firmas/decisión exactas, cambio material no libera caja; precisión B2 pendiente |
| FW-INV07/08 | Actores/checker/revalidación, preparación no editable; no evidencia runtime |
| FW-INV09 | Límites nominales/caja/fondeo separados; CASH52 y residual0 pendientes |
| FW-INV10/11/12 | Caducidad mantiene reserva, unidad atómica propuesta, UNKNOWN no prueba cero, recibo antes de rechazo por revisión. No prueba cese técnico |
| FW-INV13 | Cobro no amortiza; fondeo separado; CF40 correcto, límites C17/18 pendientes |
| FW-INV14/15/16 | Recibo/aplicación/reverso/caja/EL separados, conciliación; exceso requiere CASH52 |

WF01–05 mantienen bloqueos/versión/caducidad/desembolso/precio; WF06–09 pagos/reversos/cierre/atraso; WF10–12 elegibilidad B2/no duplicación/reset. Las precisiones recomendadas no cambian sus resultados numéricos.

## 6. Siguiente gate

Productores corrigen; PE-02 realiza lectura focalizada y registra hashes. Luego PE-07 revisa paquete integrado exacto. Decisión G52 incluye precisión monetaria, fondos protegidos, autoridad/entorno y, sólo si el propietario lo decide, autorización expresa de programación local.

Esta unidad no acepta G52, modifica G51, cierra SEC20-B04 ni certifica política institucional. Reservas históricas vigentes. No aplicación, SQL, migraciones, configuración, Figma, infraestructura, escritura GitHub o lanzamiento Codex.

## 7. Lectura posterior de correcciones — PE-05

**DREV52-2, readback focalizado 2026-12-07.** Las secciones anteriores preservan la primera revisión. Leídos los bytes corregidos de ARCHITECTURE-AUTHORITY.md, SHA256 `a33cbfe438a6fc141640f97aa86632bc6fc8401e633479b295739559e4a93c12`, y API-COMMAND-CATALOG.json, SHA256 `59a118f5aff3e3d4502f584c9cf9abe638d574926ad905bfa13b954bfacd362a`.

| Hallazgo | Resultado del readback PE-05 |
|---|---|
| DOM52-01 | CASH52 explícito candidato G52, U derivado, efectos recibir/aplicar/reversar, déficit permitido tras corrección, guardas C09/C13/C18 y compromisos una vez. R06/R07 muestran caja/protección/compromisos separados. ARCH52-Q23 pendiente de ejecución. Parte API/prosa resuelta; modelo/oráculos PE-03 pendientes |
| DOM52-02 | C17 restringe original D30→D40 una sola vez y préstamo pendiente; C18 servicio íntegro único, fecha del vencimiento vigente y sin importe arbitrario. Parte API resuelta; modelo/oráculos PE-03 pendientes |
| DOM52-03 | C15 tiene EXPLICIT/PRO_RATA y campos mutuamente excluyentes; server deriva proporcional bajo mismo lock; explícito conserva hojas válidas. Parte API resuelta; modelo/oráculos PE-03 pendientes |
| DOM52-04 | C09 distingue déficit de residual exactamente0. **CLOSED_DOCUMENTARY** para este hallazgo de API |
| DOM52-05 | C06 toma perfiles de programa versionados B2; C22 requiere quote_version_id exacta y conserva historia al invalidar elección por cambio material. Parte API resuelta; modelo PE-03 pendiente |

CAN52 queda concordante entre los contratos leídos en identidad efectiva, exclusiones de sesión/epoch/grants y reglas de matrices de conjuntos. No se repitieron los 43 cálculos ni se ejecutó software. El cierre integrado de UI permanece en la revisión de PE-07 sobre su versión final.

## 8. Cierre financiero focalizado — PE-03 y conjunto PE-03/05

**DREV52-3, 2026-12-07: REVIEWED_DOCUMENTARY.** Leídas las correcciones finales de PE-03 en las secciones3,6.1,6.2 y sus entidades, contratos, fuentes y oráculos relacionados. Las versiones son:

| Artefacto corregido | Bytes | SHA256 |
|---|---:|---|
| DATA-MONEY-CONTRACT.md | 43.741 | `c3d343f1ce7d90fc88ba77602c1f38626ac48c85e017093e6b88657b87f866f7` |
| MODEL-CATALOG.json | 77.767 | `ca9b618aebccc8604000933d9a823625ac942ba807f9970f042606bf125960e3` |
| TRANSACTION-ORACLES.json | 54.219 | `a033057be49dc822d8caa37f93b4697c272bd29eefaa96d3599dd86f773bbd10` |
| SOURCES.json | 10.616 | `46666bf9798884ac1f9f6eb98a96e3bcaf91540070be6f197c87ba62f0df5fe3` |

Se cotejaron con el readback PE-05 de §7 y el G51 aceptado, cuyo anexo conserva hash `fe3f6eba1d24e0b30aee111dd41cee1959031b185146abcadcf19b63c86ef71c`. Las doce entradas `accepted_wf` y dieciocho `accepted_invariants` coinciden exactamente con el documento estructurado G51 de esta especialidad. No se aceptó un cambio de expected G51 para resolver los hallazgos.

| Hallazgo | Evidencia corregida leída y conclusión |
|---|---|
| DOM52-01 | §6.1, `cashProtectionProposal`, entidades de recibos/aplicaciones/reversos, TX52-29/31/37 y NUM45–54: U protegido, commits sin doble resta, corrección válida con déficit, nueva salida insuficiente bloqueada y reaplicación permitida. La caja y deuda servida se conservan. API/R06/R07 concordantes. **CLOSED_DOCUMENTARY**; aceptación de la precisión CASH52 permanece pendiente en G52 |
| DOM52-02 | §6.2, `funding_loan`, `loan_terms_version`, movimientos de servicio y TX52-32…37: evento único por préstamo, dos tipos de salida únicos, versión/fecha exactas y fecha simulada actual igual al vencimiento. Prórroga F01 original D30→D40 una sola vez, no B2 ni deuda liquidada. Mismo command_id devuelve recibo; otro no duplica servicio. **CLOSED_DOCUMENTARY** |
| DOM52-03 | §3, `payment_application`, `application_reversal`, TX52-38/39 y prueba NUM60: modos excluyentes, EXPLICIT sin redistribución, PRO_RATA con saldos actuales bajo lock, hojas cero conservadas como prueba y comando total0 rechazado. Final usa remanente; original agotado no recupera capacidad. **CLOSED_DOCUMENTARY** |
| DOM52-04 | §3, `cashProtectionProposal.zeroResidual` y TX52-40/NUM58–59 ratifican C09: residual0 válido, −0,01 insuficiente y desconocido bloqueado. No se confunde cero residual con comando de importe cero. **CLOSED_DOCUMENTARY**, cierre de §7 corroborado |
| DOM52-05 | §6.2, `signature_record`, `confirming_program_version`, `program_obligation`, `supplier_election` y TX52-41/42: grafo exacto programa/obligación/revisión/elección/cotización/firma, sin latest implícito; perfiles B2 publicados, cambio material invalida sólo uso futuro y conserva historia/dinero. **CLOSED_DOCUMENTARY** |

D40 cae sábado en CAL-FW-001. La corrección distingue el servicio de un préstamo ya contraído del corte de una nueva originación: conserva el vencimiento contractual D40 y su ACT/360, sin aplicar por error el corte de desembolso ni desplazar unilateralmente el servicio. Los tres pagos íntegros esperados son7.918.400 en D30,7.944.533,33 en D40 y2.387.640 en D61; pertenecen a ramas identificadas, nunca se agregan como una misma deuda.

El productor presenta **60 comprobaciones aritméticas documentales** y **45 futuros casos transaccionales**, con45 IDs únicos y todos `runtimeObserved=NOT_RUN`. Se leyeron los nuevos casos y sus resultados frente a los oráculos de esta revisión; se conservan los **43 recálculos independientes previos sin repetirlos**. Estos conteos no se suman como103 validaciones independientes: existen ejemplos compartidos y ninguna ejecución de aplicación. TX52-43/44/45 sobre autoridad/condiciones se leyeron como dependencias de integración; el dictamen de seguridad/cese permanece en PE-07.

**Recomendación vigente:** incorporar estos contratos al paquete de revisión independiente y a la decisión G52. La interpretación financiera documental ya no tiene hallazgos abiertos en DOM52-01…05. La trazabilidad UI y su versión final corresponden a la revisión integrada de PE-07, no retrasan este retorno especializado. CASH52 se presenta expresamente como precisión candidata dentro de G52, sin reaprobación completa de G51 ni capacidad institucional nueva. Siguen pendientes aceptación técnica del propietario, autorización expresa de programación y pruebas reales; no se declara Codex enviado ni SEC20-B04 runtime resuelto.


### Addendum de readback — precisión de nulabilidad B2 pendiente

PE-00/PE-08 señalaron la descripción residual de `supplier_election.fields.program_id`: «absent/null only for B1 persisted row». La entidad es exclusiva de B2 y sus guardas C22 ya exigen programa exacto, pero esa descripción permite una interpretación contradictoria. **DOM52-05 se mantiene abierto como P2 únicamente por esta precisión** hasta leer los bytes corregidos; el cierre previo de §8 queda condicionado en ese punto. Los otros cuatro hallazgos no cambian. No implica nuevas fórmulas, actores, filas B1 o alcance de producto.

### DREV52-4 — cierre del remanente DOM52-05

Leído el MODEL-CATALOG.json corregido, **77.973 bytes**, SHA256 **`e707b4647091882f76983e8b7c25d275d82af3c2fb2a838658ba6e03e8bda57b`**. `supplier_election.program_id` es ahora obligatorio, no nulo y referencia exacta de programa B2 para toda fila; una regla expresa excluye filas B1 y exige todas las referencias de programa/obligación/cotización/proveedor/derecho/versiones. La FK de programa conserva el contexto. La descripción y el contrato C22 son concordantes. **DOM52-05: CLOSED_DOCUMENTARY.** Este readback sustituye el estado pendiente del addendum inmediatamente anterior.

DATA-MONEY-CONTRACT.md, TRANSACTION-ORACLES.json y SOURCES.json conservaron exactamente los hashes de §8. No cambió ninguna fórmula, escenario aceptado o capacidad. El conjunto final de modelos revisado usa `e707b4…`, no el `ca9b61…` de la lectura previa. Resultado final: **5 hallazgos cerrados / 0 abiertos**, con primera revisión y secuencia de correcciones preservadas. La recomendación y las decisiones pendientes de §8 se mantienen: revisión integrada PE-07 y aceptación/autorización correspondientes del propietario, nunca ejecución de software acreditada.
