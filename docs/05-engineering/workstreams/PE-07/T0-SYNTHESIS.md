# FOI-PE-07-T0 — Dictamen integrado documental de M01

**V0.2-CANDIDATE · 2026-12-04 · PE-07 Independent Assurance & Security → PE-00 · issue #8 · PR #15 DRAFT.**

BASE/main: 187fcc4ea6dc274d2a9870cc0c02aff51816befd. PREVIOUS_HEAD: 236a27d7126f8169fd86ae9d1ebf14af8a51a9d2. Rama draft/ola5-pe-07-t0; única ruta docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md. [CLAIM RECONCILIATION 7419727598][claim], publicado y releído exactamente.

## 1. Dictamen vigente y alcance

**Recomiendo presentar al propietario el paquete concreto para decisión G51.** Las seis síntesis y las tres revisiones independientes del ledger permiten evaluar PRD/JTBD, las catorce historias Must, fórmula/grano, tres vistas, especificación D6/lineage y amenazas P0 de forma coherente. No identifico un P0/P1 documental material pendiente que impida presentar esa decisión en este corte. La ausencia inicial de contratos y especialistas ya no justifica mantener el dictamen provisional BLOCKED de v0.1. [P01]–[P06], [Q19], [Q20], [Q21]

Esta conclusión significa **SUFICIENTE_DOCUMENTAL_PARA_DECISION_G51**, con propuestas modificables y condiciones técnicas identificadas; no G51 PASS, aceptación, freeze, merge ni autorización de programación. PE07 no aprueba su propio trabajo. PE00 prepara el paquete final y el propietario decide; G51 sigue IN_PREPARATION hasta esa decisión. G52–G55/OLA6 permanecen BLOCKED y R13 no está aceptado retrospectivamente.

SEC20-B01/B02 están RESUELTO_DOC_G51 bajo la selección única Worker→PostgreSQL y autoridad viva definida. SEC20-B04 sigue OPEN_G52: no hay garantía de recuperación segura de capacidad ni admisión global previa al coste Auth. REV19-02 está CLOSED_DOCUMENTARY por SA19 tras corrección del origen. Ninguno de estos estados acredita eficacia, configuración o resultado de aplicación. Todas las pruebas, mediciones y tareas runtime siguen NOT_RUN; ejecución BLOCKED. [Q19 §13][Q19], [Q20 §12][Q20]

El alcance sigue M01 Exceptions to Margin, factoring Chile, D6 sintético/D5 derivado, D2/D4 de referencia y D7 desconocido. READ/CALC/DRAFT acotados, sin operaciones financieras, datos privados, microdatos externos o IA dentro del producto. No se ejecutaron código, tests, laboratorios, fixtures, SQL, Figma, infraestructura ni cálculos nuevos. Se revisaron documentos y deltas por SHA; los números siguientes son expected propuestos o referencias archivadas, nunca observed nuevos.

## 2. Mandato, ledger y precedencia de versiones

G50 [7415938881][g50] ya autoriza documentación. DISPATCH-002 [7417696416][dispatch], reconciliación [7418331540][recon] / [7418339464][recon8] y CTRL-REVIEW-003 [7419001029][review] / [7419010877][review8] habilitan esta continuación. Leídos HEAD/maestro/issue8, AGENTS, FOI V2.1, STATE final, contrato PE07 de AGENT-REGISTER, PLAN y LAUNCH al BASE. Los estados de lanzamiento históricos no anulan el permiso posterior. Control PE00 #10 se consultó en 4026f9b2955acf8be12395ff7b4d2736a2993dc8, secciones de mandato, prompt, riesgos y corte17:52; ese inventario es un snapshot, no el cierre final. [CTL]

### Lectura íntegra obligatoria

| Fuente / PR | Commit exacto consumido | Uso en el dictamen |
|---|---|---|
| [PE01 #28][P01] | c9ed1788c33a2380c5b5e138da413b8d64af17ce | PRD, JTBD, 14 Must, PRD01-D01..10 |
| [PE02 #14][P02] | 543f56ca3d5214436e39db636408c746151558c3 | DEC02, 32 KPI, granos, cohortes y oráculos |
| [PE03 #18][P03] | b036587230f2849c8136b0749e102bf3559c11ee | Modelo, CORE, integridad, autoridad y lineage |
| [PE04 #33][P04] | 959711844d7b8a24c20ac22acdd38eb014ea4bf4 | UX04, C11, estados y proceso accesible |
| [PE05 #34][P05] | 801aecd5c98b882d6c900bdb2eb008319999cb00 | ADR, AUTH/API, motor y condiciones G52 |
| [PE06 #39][P06] | 30b17e2f5ecdca9fd8d8d8d1adaf99874f224020 | Integración frontend final y EXP18 |
| [SA19 #16][Q19] | 2bdc658a1c43a77405c6e576544c6d3064a32142 | FQA/M/B19, revisión financiera y §13 vigente |
| [SA20 #26][Q20] | cf07086210e9b76d088159343c4922bba18fd3a2 | AUTH20/REV20, amenazas, 35 criterios y §12 vigente |
| [SA21 #40][Q21] | ee658bb9ac67e7f67b3434ebd1f68497e538ca1b | Matriz integral IQ21-01..14 y contraste PE06 final |
| [PE07 previo #15][PREV] | 236a27d7126f8169fd86ae9d1ebf14af8a51a9d2 | Historia, 18 pruebas candidatas, RSK01..10 y QA-GAP-01..07 |

Se verificaron los nueve PR de entrada vigentes abiertos/DRAFT/no merged, con HEAD coincidente y base=BASE. “Completo” describe lectura, nunca aprobación.

### Apoyos directos y alcance de lectura

| Fuente / SHA | Lectura |
|---|---|
| [SA03 #19][A03] · 8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd | §§3–6: AC03/E03/DEMO y regla de aceptación |
| [SA08 #27][F08] · fb417b48c9ebf3fb5231145c419905af300ee512 | §§2–4/8/12: particiones, identidad, manifest, cobertura y delta; tablas CORE completas también en PE02/03 |
| [SA15 #31 corregido][M15] · 3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa | Completo; NUM15/ALLOC15/DISC15/PAR15 y ENG15-Q12 corregido |
| [SA18 #37 final][E18] · db9820768c3fc36e4eab241b35f94610b572eaae | Completo; V3, errores e integridad EXP18 |
| [SA22 #32][DX22] · 9be3b3268d1daa637284702ba60e30d90877d352 | §§4–6: pins, manifiesto probatorio y gates |
| [SA24 #38][OPS24] · 46100a48a010dbea65ee1975efe58ef1b1e6d144 | §§5–6: recursos, presupuesto y recuperación |
| [PE08 final][P08] · 34b21fdee6c038f5aaa43b3b0a7c3e9adb30ed72 | Completo al cierre; apoyo de integración, manifiesto, recursos y recuperación |

Los demás especialistas se consumen a través de sus síntesis y ledgers declarados; no se atribuye lectura nueva de todos sus originales. Investigación OLA1–4 y oráculos históricos se reutilizan sin reejecución. PE08 complementa la separación de gates y no acredita integración, RC, restore ni tests; su mención de PE07 pendiente describe su corte anterior a este dictamen, sin dependencia circular. Su inventario SA23 es histórico, no el manifiesto final que debe verificar PE00. [P08]

**Regla de precedencia:** una frase “pendiente de entrega” pertenece al SHA que la contiene. PE04 esperaba PE05; PE05 ya existe. PE01/03/05 citan SA20 anterior; §12 vigente revisó esos padres y cambia la recomendación Data API. PE04/05 citan SA15 anterior; PE05 §5 ya incorporaba la precisión y SA19 §13 leyó el origen corregido. PE06 y SA21 consumen los nuevos SHAs. Estas cadenas acreditan el delta compatible; no retroatribuyen lectura ni borran el hallazgo histórico.

## 3. Reconciliación de QA-GAP-01..07

Se conservan todos los IDs y severidades potenciales de v0.1. “Resuelto documentalmente” cierra la ausencia o ambigüedad para presentar G51; no acepta política ni cierra la prueba futura. Los defectos de aplicación sólo podrán clasificarse con evidencia real.

| ID histórico | Evidencia y conclusión independiente actual | Pendiente por fase |
|---|---|---|
| **QA-GAP-01 · P0** reconocimiento | PE01-D03, DEC02-03, PE03/05/06 y FQA04 mantienen FIN03/06=N/D RECOGNITION_POLICY_OR_LEDGER_MISSING. Esperado, devengo y caja separados. **RESUELTO_DOC_G51**; no se exige crear ledger para ocultar N/D. | Propietario decide D03; G52 fija schema/propagación; G53–54 demuestra que UI/API/export no sustituyen por esperado. |
| **QA-GAP-02 · P1/P0** cierres/tasa | D01/DEC02-01/PE03 y UI final distinguen episodios, únicas y estado al corte. Q/E1/E2 y Q08-16 discriminan reapertura. **RESUELTO_DOC_G51 como propuesta explícita**; texto histórico AC03-01 no se reescribe. | Propietario ratifica normalización y versiones; pruebas de balance/cohortes posteriores. |
| **QA-GAP-03 · P0** falso cierre neto | TEC20 conserva abs(neto); bruto/partidas/ausencias/control son auxiliares. OPS33 requiere exigibilidad/cobertura o N/D. Padres, motor y UI coinciden. **RESUELTO_DOC_G51**. | D04; ejecución negativa neto0/bruto>0 y missing-coverage G53–54. |
| **QA-GAP-04 · P0** precisión/asignación | Versiones y etapas separadas; R13 combinado; NUM15/ALLOC15/DISC15/PAR15 explícitos. REV19-02 corregido y revisado independientemente. **SUFICIENTE_DOC_G51; OPEN_G52 técnico**. | Ratificación de fronteras/dominio, algoritmo/cotas/presupuesto/canonicalización y pruebas de empates/reversos. |
| **QA-GAP-05 · P0** autoridad/efectos | Vía única, fuentes/escritores/hook/adapter, recheck fresco, roles separados y export definidos. SA20 B01/B02 RESUELTO_DOC_G51; PE06 integra retirada. **SUFICIENTE_DOC_G51; controles NOT_RUN**. | HOOK/ADAPTER y B04/LIMIT14 G52; PG/Auth/roles/superficies/carreras G53–54. B04 no cerrado. |
| **QA-GAP-06 · P1/P0** semántica/traza | PRD, 32 KPI por grano/disponibilidad, 11 familias, 30 referencias y las 14 cadenas IQ21 consumidas, con UX/API/motor/criterios discriminantes. **RESUELTO_DOC_G51** como cobertura diseñada. | Decisiones D05/D08/D10 y compatibilidad técnica; evidencia por tarea y medida posterior. |
| **QA-GAP-07 · P1** insumos/dictamen | PE01–06 y SA19/20/21 ya disponibles y leídos por SHA. **FALTANTE_DE_INSUMOS_CERRADO; DICTAMEN_ENTREGADO_PARA_REVISION** mediante esta v0.2. | PE00 verifica paquete final; propietario decide. No autoaceptación PE07 ni conteo de retornos como aceptación. |

La base de cada fila está desarrollada en §§4–7 y en los ledgers, no en el mero estado DRAFT_READY. No queda un retorno ausente SA05/08/14/15 o PE01–06 como bloqueo actual. Sus condiciones técnicas y de aceptación siguen identificadas. [P01]–[P06], [Q19]–[Q21]

## 4. Coherencia financiera, operacional y D6

### 4.1 Episodios, ventanas y cohortes

La normalización R01/AC03-01 es material y recomendable. OPS01 cuenta primeras recepciones; OPS03=C/días prácticos, rotulado “Cierres de servicio por día”; backlog usa pertenencia activa solicitud/pool/corte. Únicas con algún cierre y resueltas actualmente son auxiliares distintos. Una solicitud que entra, cierra, reabre y cierra en dos días produce A1/R1/C2/Bf0, tasa1 episodio/día y única1. Sustituir C por1 inventaría backlog1. CORE positivo2cierres/2únicas no discrimina; Q08-16 exige3cierres/2únicas. [P01 §7.1][P01], [P02 §4][P02], [Q19 §9][Q19]

Balance: Bf=B0+A+R+Tentrada−C−X−Tsalida. Cierres/cancelaciones/transferencias son disjuntos; rework sin salida no es reapertura; terminal retransmitido no añade cierre. Flujos/recepciones usan (t0,t1] con snapshots coherentes; duración/vigencia [inicio,fin). Un cierre inválido se corrige mediante versión/restatement, sin reapertura ficticia para cuadrar. La UI recibe las poblaciones del productor; no reconstruye balances.

CAL05-400-v1, SLA05-P60-v1, Q05-400-v1 y RECON05-T1-v1 son políticas D6 propuestas. CAL08-UTC-001 concreta ventanas y fechas UTC, sin reclamar calendario legal chileno. SLA madura desde recepción y no reinicia al reabrir; calidad madura desde primera evaluación. Abierto en deadline es exigible sin éxito pero no vencido hasta deadline<corte; cierre exacto cumple. Cancelación madura permanece sin éxito, cerrado temprano inmaduro espera. Cobertura desconocida hace N/D integral. P50/P90 conservan vector/n/reloj/censura; no promedios de percentiles. [P02 §§4/6][P02], [P03 §6][P03]

### 4.2 Reconocimiento, capacidad y conciliación

FIN03/06 conservan definición y familia histórica; F03 no se añade como módulo. Ingreso contractual/fondeo esperado no son asientos reconocidos, nominal no es ingreso y EL gerencial no es caja ni ECL certificada. La ausencia de reconocimiento no invalida un MC1 esperado cuyos inputs sí estén completos. Espera prefondeo no genera interés automáticamente; deuda extendida y descalce sin prórroga son escenarios diferentes. [P02 §3][P02]

El puente CORE conserva MC1=10.440, MC2=4.440 y resultado−2.560; incluye costo atribuible6.000, no atribuible4.000, ocioso2.000 y otros fijos1.000. Así MC1−12.000−1.000 y MC2−4.000−2.000−1.000 coinciden documentalmente. Pool60 minutos=30atribuibles+20noatribuibles+10ociosos; calendario8.400 minutos es otra magnitud. COPQ1.200 ya imputado no se deduce de nuevo. Resultado negativo permitido no legitima costo bruto inválido; capacidad liberada no demuestra salario ahorrado. [P02 §6][P02], [P03 §5][P03], [Q19 §9][Q19]

Movimientos únicos, observaciones BANK/BOOK y aplicaciones tienen granos distintos. CORE cobros1.350.000=aplicado1.300.000+50.000; derechos1.500.000=1.300.000+200.000. AP05/AP06 no crean quinto movimiento ni restauran capacidad reversible de AP04. H08-APP conserva14M/15M; H08-RECON neto0/bruto2,02M/cuatro excepciones es otra partición. TEC20=abs(total_fuente−total_destino) no se sustituye por bruto ni permite declarar conciliado. OPS33 histórico=N/D sin exigibilidad; CORE4/4 es expected condicionado. Resolución tardía evidenciada puede contar al corte conservando su demora: OPS33 no pasa a ser SLA de puntualidad. [P02 §5.2][P02], [P06 §4][P06]

### 4.3 Versiones numéricas y escenarios

Recomiendo conservar UE-R09-v1 truncado y UE-R09-v1.1 half-up como versiones distintas; NUM15-0.1, NUM15-UE-0.1, ALLOC15-0.1, DISC15-0.1 y PAR15-0.1 son propuestas técnicas identificadas. Valor previo, importe contractual y presentación no son intercambiables. Dinero decimal/entero escalado; tasa TDABC exacta antes del reparto; tolerancia0 en identidades, conteos, claves y conservación. VAN histórico tolera0,01CLP y ROI_ratio1e−10, equivalente a1e−8 puntos porcentuales; ninguna tolerancia de VAN permite descuadre monetario. [M15 §3][M15], [Q19 §8][Q19]

ALLOC fija universo/hojas/contexto y desempate estable UTF-8. Original[6,4], parcial−[2,1] deja[4,3]; final−[4,3] agota el original sin nuevo ranking ni sobre-reverso. La corrección de SA15 y PE05 coincide con SA19§13: REV19-02 CLOSED_DOCUMENTARY; ENG15-Q12 sigue NOT_RUN. ALLOC no “arregla” fuentes o diferencias de conciliación ni garantiza invarianza al cambiar las hojas. [M15], [Q19]

SC06-R13-v1 redondea una vez inversión, beneficio mensual total y costo mensual combinado F+actividad×(v+pL). Cost25 cambia I/F/v, no pL; delay3 conserva F desde mes1 y T24. N480 ya incluye adopción60%. CUSTOM permite actividad racional esperada, b/c/l∈[0,4], ad∈[0,2] además de480×ad≤800 y demora entera0..24; no redondear actividad para validarla. Presets no sustituyen edición libre acotada. PB sin inversión/recuperación y ROI con costo total0 producen N/D motivado; no beneficio causal. [P02 §5.1][P02], [M15 §4][M15], [E18 §2][E18]

DISC15 exige certificación intervalar y redondeo final estable;40–80 dígitos propuestos no prueban precisión ni coste. Algoritmo, cota, biblioteca y presupuesto siguen G52. Si no se certifica, 503 NUMERIC_PRECISION_UNRESOLVED/retryable=false, sin cifra/digest exitoso/export. Esa política es compatible con integridad; no demuestra que el futuro motor pueda ejecutarla dentro del deadline.

### 4.4 Especificación y alcance de cobertura

CORE/MAN08 sigue SPEC_ONLY/NOT_MATERIALIZED: no seed ejecutado, generator_commit/bytes/SHA256=NOT_CREATED; seed=N/A para la especificación manual. El blob Git identifica Markdown. Se revisaron claves contextuales, revisiones/manifest, E36 relacional frente a E21 económico, publicación/cobertura y lineage; no se validaron filas materializadas. H08-PL/APP/RECON/R13/A1/A2 permanecen separados. Seis casos CORE no justifican480/mes ni un puente causal al VAN. [F08 §§2–4][F08], [P03]

Los32 IDs se distribuyen en26 expected CORE,2 N/D FIN03/06 y4 referencias H08-R13; 12FIN/14OPS/6TEC no significan32 cifras calculadas. Las11 familias seleccionadas tienen responsabilidades explícitas; F03 y F13 no se amplían por N/D o inputs EL acotados. Los30 nodos son17 referencias factoring001/002 y13 de confirming/cartera003/004 fuera del flujo M01. Los23 eventos CORE no acreditan30 nodos implementados ni conformance BPMN/OCEL/PM4Py. [F08 §8][F08], [Q21 §4][Q21]

## 5. Seguridad: suficiencia documental y veto técnico conservado

La sustitución ADR13→DEC14→PE03→PE05-ADR02→SA20§12 es explícita: **sólo Worker→PG mínimo para negocio**, sin fallback Data API. La revisión no declara configuradas REST/RPC, GraphQL, Realtime, Storage, SQL de usuario, funciones, objetos nuevos o metadata; exige su inaccesibilidad futura. SEC20-Q12–16 siguen aplicando, con esperado inaccesible/sin metadata protegida, nunca N/A por desuso. Worker/adaptador son frontera de confianza; RLS no demuestra resistencia a compromiso completo de sus credenciales. [P05 §§2–3][P05], [Q20 §12.2][Q20]

AUTH14/20 diferencia Auth primaria, principal/epoch, sesión FOI, grants y ACL/publicación; también sus escritores: proveedor, administración, hook, publicador y cuota privada acotada. Password de identidades ficticias preaprovisionadas, tokens en memoria y hook de admisión no crean grants. Refresh no crea/reabre/extiende sesiones; fila Auth o JWT firmado solos no acreditan vigencia. getUser no sustituye adapter primario y reglas FOI vivas. Esta procedencia satisface B02 para G51; pins/perfil/permisos/orden/rollback/duplicados/carreras del HOOK y ADAPTER siguen G52. Ninguna cuenta se crea aquí. [Q20 §12.3][Q20]

REV20 deniega decisiones cuya nueva lectura autoritativa empieza después del commit de revocación. Tras trabajo intermedio exige recheck Auth/FOI/manifest con **snapshot nuevo**, fuera del snapshot antiguo de datos. Persisten carrera último check→emisión y bytes ya entregados irrecuperables. Una denegación inicial no llama al repositorio de hechos; una denegación final descarta salida. Pool incierto tras error/cancelación no vuelve al servicio sin limpieza confirmada. Barreras de dos sesiones PG/Auth reales deberán demostrarlo; documentación o captura UI no lo prueba. [P03 §9][P03], [P05 §3][P05], [Q20 §12.4][Q20]

**SEC20-B04 permanece OPEN_G52.** R1 puede agotar deadline10s y seguir trabajando tras lease12s; admitir R2 al vencimiento ocultaría consumo simultáneo. Liberación tardía de R1 tampoco puede liberar una nueva reserva. G52-LIMIT14 requiere identidad/generación/propiedad, reloj/atomicidad, reintentos, recuperación y condición verificable de cese o gestión segura de incertidumbre. No readmitir por mero timeout. Admisión global antes del coste Auth sigue UNKNOWN: cuota posterior a getUser no la garantiza. PE05/PE08/SA24/SA14 deben cerrar mecanismo/pins; SA20 revisa. [P05 §7][P05], [Q20 §12.5][Q20], [OPS24 §5][OPS24]

La separación de fases es correcta: G51 puede decidir producto reconociendo esa condición; G52 no puede afirmar ni habilitar la garantía dependiente sin resolverla. P1 disponibilidad escala a P0 ante fail-open, mezcla de sujetos o pérdida de integridad. El texto no rebaja la garantía, no configura un mecanismo imaginario ni exige ejecutar aplicación no autorizada para revisar T0.

## 6. UX, integración y exportación

PE04/06 conservan tres vistas; EVID interno y login transversal. C11 presenta datos/estados e intenciones; motor puro produce números, cohortes y deltas. No dinero mediante Number con pérdida ni totales desde textos de pantalla. API diferencia422 validación/límite,409 identidad/versión,503 precisión no certificada,500 invariante y200 con medida N/D válida. Autoridad indisponible, timeout y truncamiento no se presentan como cero, vacío o N/D financiero. [P04 §§3–7][P04], [P05 §4][P05], [P06 §§2–6][P06]

Sesión/tokens/DRAFT sólo en memoria; recarga/cierre pierde ambos y requiere reautenticación explicada. Editar V3 incrementa generación/revisión y retira comparación calculada, árbol accesible, anuncios y export; baseline autorizado puede permanecer rotulado. Respuesta admisible coincide con sesión, intención, contexto/manifest, generación/revisión, versiones e input/result digests; error tardío tampoco gana. Pérdida de autoridad retira datos protegidos/DOM/árbol/anuncios/blob; historial/foco/reconexión revalidan. Cancelación lógica no prueba cese servidor. [P06 §3][P06], [E18 §3][E18]

EXP18-0.1 propone JSON mínimo integral. Servidor reconstruye/revalida/recalcula inputs autorizados y coteja digest; resultados del browser no son autoridad. Buffer completo, esquema/conteos/integridad y recheck fresco preceden emisión. Límite conjunto1000 registros y1.048.576bytes del JSON UTF-8 completo, incluidos escapes/envelope/huellas; byte1.048.577 o registro1001 falla íntegro. Descriptor externo evita hash autorreferencial; transporte/canonicalización/schema exactos siguen G52. Sin contrato real no se habilita export; tampoco archivo parcial, anterior presentado como nuevo, CSV, import/save/share o enlace público. [E18 §4][E18], [P06 §5][P06]

WCAG2.2AA es objetivo de proceso completo, incluido login, errores, pérdida de sesión y descarga. A12/E12 requieren teclado/foco/lector, etiquetas/unidades, tablas equivalentes, estados, contraste y reflow/zoom. Las18 filas o tokens visuales no acreditan conformidad; tampoco una tabla accesible salva cifra semánticamente errónea. Todo permanece NOT_RUN. [P04 §7][P04], [Q21 §§3/6][Q21]

## 7. Trazabilidad y estrategia probatoria conservada

SA21§3 contiene la matriz completa IQ21-01..14: R/AC03/UX04-C→KPI/grano/población→D6/H08→API14/ENG15→C11/estado→U/I/E/A/S, esperado, evidencia y dueño. La leí íntegra y contrasté contra padres finales; las14 historias siguen Must para G54. La tabla siguiente conserva los18 IDs PE07 iniciales y señala su discriminante vigente, sin duplicar toda la matriz ni sumar IDs como pruebas ejecutadas. [Q21], [A03 §§3–6][A03]

| Prueba PE07 preservada | R/AC03 relacionados | Discriminante y trazas actuales |
|---|---|---|
| F01 / F03 | 03/08/14 | Nominal/esperado/devengo/caja; deuda viva frente a espera. FQA01/04/05, PE02-Q01/03, ENG15-Q01/03 |
| F02 | 03/04/08 | Costo atribuible/no atribuible/ocioso y COPQ; dos puentes CORE. PE02-Q17, ENG15-Q04 |
| F04 | 09/14 | R13 versiones/costo combinado/cost25/delay3, A1/A2 separados. FQA08–10, B19-03/05, ENG15-Q10/11/14 |
| F05 | 06/07 | Movimiento/aplicación/reverso, neto/bruto/exigibilidad. FQA06/07, PE02-Q14/16, ENG15-Q08/09/12 |
| O01 / O02 / O03 | 01/02/04/05 | Episodios/reapertura, madurez/bordes, rework/precedencia. PE02-Q12/13, Q08-16, IQ21-01/02/04/05 |
| D01 / D02 | 07/10/14 | Replay/conflicto, cobertura, manifest/contexto y lineage; no subset silencioso. Q08/PE02-Q18, IQ21-07/10/14 |
| S01 / S02 / S04 | 11/14 | Autoridad pre-retrieval, cero efectos, vías directas/pool/REV20. SEC20-Q01–22/26–32/34/35, IQ21-11 |
| S03 | 12/14 | JSON íntegro autorizado; CSV ahora UNSUPPORTED, sin prueba de lector atribuida. SEC20-Q23–25/33, SIM18-Q03 |
| U01 / U02 | 05/08/12/13/14 | Tarea/foco/estados, memoria, revisión vigente y retirada accesible. UX04-C, CT17-C, SIM18-Q, IQ21-13 |
| I01 / I02 | 01–14 | Cobertura semántica bidireccional, versiones/evidencia independiente y reproducción futura. IQ21/E03/E12/DX22 |

Estado común: **NOT_RUN; observed=NOT_RUN**. FQA/M/B19, PE02-Q, ENG15-Q, IQ21, API14, Q08 y SEC20 son catálogos solapados de diseño, no un total acumulable de tests exitosos.

E03 futuro fija requisito/criterio/demo, SHAs de implementación/contratos, fixture/hash real, contexto, inputs/versiones, expected obtenido independientemente, observado, tolerancia específica, evidencia segura, defecto/dueño/revisor. E12 añade entorno/versiones/viewport/lector/teclas/foco y retest. El oráculo no llama al motor bajo prueba. Una captura acredita presentación; mocks/SQLite no equivalen a PG/RLS/Auth/dos sesiones. Revisión documental actual no llena observed. [A03], [Q19], [Q20 §9][Q20], [Q21 §6][Q21]

## 8. Recomendaciones concretas para decisión del propietario

Todas son **RECOMMENDED_PENDING_OWNER**, modificables. PE07 evalúa coherencia, sin decidir producto ni sustituir la ratificación técnica de sus dueños. La propuesta siguiente precisa D07/D09 con los deltas posteriores al PRD; no altera el archivo PE01.

| Decisión PRD01 | Recomendación integrada | Efecto de modificarla |
|---|---|---|
| D01 | OPS03 por episodio/día, únicas auxiliares y balance disjunto; normalizar R01/AC03-01 conservando IDs | Otra tasa requiere definición/versión y expected nuevos; C del balance sigue por episodio |
| D02 | CAL400/SLA60/Q400/RECONT1 versionadas y CAL08 UTC explícito, políticas D6 | Cambiar calendario/cohorte obliga recalcular expected y propagar manifest |
| D03 | FIN03/06 N/D sin reconocimiento, esperado separado | Soportar devengo requiere datos/política/alcance adicionales, nunca imputación |
| D04 | TEC20 neto más bruto/partidas/control; OPS33 exigible o N/D | Sustituir fórmula exige cambio versionado, no etiqueta cosmética |
| D05 | Las14 historias Must del M01 completo; G53 incremental | Diferir una exige alcance/criterio/gate explícitos; P1 histórico no es exclusión |
| D06 | DRAFT efímero, sesión en memoria y pérdidas/reauth accesibles | Persistencia necesita ADR, propiedad y ciclo de vida nuevos |
| D07 | JSON EXP18 mínimo, completo/acotado/recalculado/revalidado; CSV UNSUPPORTED inicial | Otro formato o persistencia requieren contrato y negativos nuevos |
| D08 | WCAG2.2AA como objetivo del proceso completo, sin conformidad actual | Acordar evidencia futura aplicable; no excluir tareas por conveniencia |
| D09 | AUTH14/20+REV20; vía única Worker→PG, negocio directo inaccesible y límites de revocación explícitos | Reabrir Data API requiere nuevo ADR/equivalencia/revisión; no fallback |
| D10 | CORE mínimo SPEC_ONLY y H08 separados; versiones numéricas y costo R13 combinado; edición libre PAR15 acotada | Rango/precisión finales se ratifican G52; modificar población/modelo exige nuevas versiones/oráculos |

Sustento: PE01§10 y DEC02, PE03/04/05/06; NUM/PAR revisados por SA19, seguridad por SA20 y cobertura por SA21. Se recomienda el paquete por su contenido, no por unanimidad de agentes. Elegir esos compromisos no acepta investigaciones previas ni demuestra demanda, adopción o beneficios. G50 no requiere repetirse. [P01]–[P06], [Q19]–[Q21]

## 9. Condiciones técnicas, riesgos y evidencia posterior

Los RSK01..10 iniciales conservan sus IDs y daño potencial. Se agrupan por trabajo verificable para evitar listas paralelas de riesgos iguales; ningún riesgo residual se declara reducido por Markdown.

| Condición / riesgos preservados | Cierre necesario G52 y dueño | Evidencia G53–G54 / posterior |
|---|---|---|
| Autoridad/superficies — RSK01/02/04/06 | PE03/05/SA09/14: HOOK/ADAPTER, perfil/roles/driver/pool, inventario y reglas mínimas versionadas; SA20 revisa | Dos sesiones reales, barreras REV20, inaccesibilidad directa/metadata, limpieza y cero efectos/secretos |
| Recursos — RSK06/10; B04 | PE05/08/SA24/14: LIMIT14, recuperación segura, propiedad de reservas y admisión global previa Auth | Trabajo que continúa tras timeout, liberación tardía, réplicas/retry/cancelación; carga medida |
| Dinero/datos — RSK03/05/07 | PE02/03/05/SA15: escalas/algoritmo/cotas/PAR, canonicalización, manifest/ACL/materialización autorizable y negativos | Oráculos independientes, empates/reversos/conservación, cohortes/cobertura y cero falsas inferencias |
| UI/export/a11y — RSK05/08/09 | PE04/05/06: schemas/componentes/estados, EXP18/descriptor, revisión de autoridad, proceso de tareas y límites conjuntos | Respuestas invertidas, retiro completo, bytes/truncamiento/digests, teclado/lector/zoom y14Must |
| Reproducción/continuidad — RSK04/09/10 | PE08/SA22/23/24: matriz productor/consumidor, pins, licencias, evidencia, logs/retención/egress y recuperación de autoridad | Entorno limpio, hashes reales y pruebas vigentes; restore/rollback real autorizado antes de publicación |

Pins de runtime/gestor/Worker/driver/PG/Auth/SDK/decimal/build/QA siguen UNKNOWN/UNPINNED; lockfiles y fixture hashes NOT_CREATED. La documentación consultada no escoge versiones instaladas. G52 debe fijar contratos y autorización local antes de materializar/implementar; no hay permiso de CI alojada, Figma, servicios o infraestructura implícito. G53/G54 necesitan evidencia real reproducible y revisión independiente; G55 readiness no abre OLA6. [DX22 §§4–6][DX22], [P05 §7][P05]

Restore/rollback tampoco debe restaurar grants/epochs/tombstones antiguos como autoridad vigente. Datos y permisos tienen vigencias distintas; si actualidad de autoridad no es verificable, acceso detenido hasta recuperación administrativa autorizada. Reproducir fixture no demuestra restaurar una copia. Costos, carga, RTO/RPO y capacidad observados siguen D7/UNKNOWN; VAN sintético no es presupuesto operativo. [OPS24 §§5–6][OPS24]

No se exige implementar ahora para resolver una revisión documental; tampoco se autoriza saltar estos controles después de G51. Un cambio material de SHA/modelo/arquitectura/fixture/pin reabre sólo conclusiones afectadas y exige delta/revisión; no se hereda PASS de memoria.

## 10. Historia, reservas y retorno

La [v0.1 íntegra][PREV] se conserva en el padre del nuevo commit, con CLAIM7416311675, ledger temprano, F/O/D/S/U/I, RSK y siete QA-GAP. Esta v0.2 sustituye su estado de ausencia y recomendación provisional; no borra evidencias ni modifica especialistas. REV19-02 mantiene su origen preventivo en SA15 anterior y su cierre posterior; SA20 conserva §§1–11 históricos frente a §12 vigente. El dictamen nuevo no convierte esos cortes en lecturas de futuros SHA.

Reservas intactas: originales OLA1/DATA001–049; R07-C original/hashes/12de13 reportado; R11 práctica privada; R12 adquisición/equivalencia/licencias/BPI/ChileCompra; PG/RLS/CDC/concurrencia; BPMN/OCEL/PM4Py formal; seguridad/restore/proveedores; revisión jurídica; demanda/adopción/causalidad/costos/beneficio D7. G50 reconoce restricciones, no las resuelve. Veto producción y no aceptación retrospectiva de R13 se conservan. [STATE], [CLOSE]

QA de esta unidad: lectura íntegra declarada, contraste de semántica/versiones/deltas, revisiones especializadas y fuentes directas pertinentes. Ningún test nuevo ni repetición de laboratorios. Publicación limitada al mismo PR15/rama/path, commit normal con parent previo y lease expected_sha/force=false. Freshref/ownership, readback exacto, blob, diff exclusivo y PR abierto/DRAFT/unmerged/main igual se registran con los SHA de salida reales en retorno #8, evitando autorreferencia.

**NEXT:** PE00 incorpora este dictamen y la integración PE08 al paquete final, verifica manifiesto/PR/HEAD/main y presenta PRD01-D01..10 con condiciones G52. PE08 no es dependencia canónica de la revisión PE07 en el roster; su síntesis final complementaria ya leída no altera los insumos obligatorios completos ni acredita integración ejecutada. El propietario decide aceptar/modificar/diferir G51, qué entregables integrar/mergear y el alcance de una eventual apertura G52. PE07 no mergea, abre G52 ni autoaprueba. No hace falta otra autorización para publicar esta reconciliación documental ya asignada.

[claim]: https://github.com/dante59/Financial/issues/8#issuecomment-7419727598
[g50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[dispatch]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[recon]: https://github.com/dante59/Financial/issues/1#issuecomment-7418331540
[recon8]: https://github.com/dante59/Financial/issues/8#issuecomment-7418339464
[review]: https://github.com/dante59/Financial/issues/1#issuecomment-7419001029
[review8]: https://github.com/dante59/Financial/issues/8#issuecomment-7419010877
[PREV]: https://github.com/dante59/Financial/blob/236a27d7126f8169fd86ae9d1ebf14af8a51a9d2/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md
[CTL]: https://github.com/dante59/Financial/blob/4026f9b2955acf8be12395ff7b4d2736a2993dc8/docs/05-engineering/PE-00-CONTROL-002.md
[P01]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[P02]: https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[P03]: https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md
[P04]: https://github.com/dante59/Financial/blob/959711844d7b8a24c20ac22acdd38eb014ea4bf4/docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md
[P05]: https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md
[P06]: https://github.com/dante59/Financial/blob/30b17e2f5ecdca9fd8d8d8d1adaf99874f224020/docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md
[Q19]: https://github.com/dante59/Financial/blob/2bdc658a1c43a77405c6e576544c6d3064a32142/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md
[Q20]: https://github.com/dante59/Financial/blob/cf07086210e9b76d088159343c4922bba18fd3a2/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[Q21]: https://github.com/dante59/Financial/blob/ee658bb9ac67e7f67b3434ebd1f68497e538ca1b/docs/05-engineering/workstreams/PE-07/SA-PE-21/T0.md
[A03]: https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md
[F08]: https://github.com/dante59/Financial/blob/fb417b48c9ebf3fb5231145c419905af300ee512/docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md
[M15]: https://github.com/dante59/Financial/blob/3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md
[E18]: https://github.com/dante59/Financial/blob/db9820768c3fc36e4eab241b35f94610b572eaae/docs/05-engineering/workstreams/PE-06/SA-PE-18/T0.md
[DX22]: https://github.com/dante59/Financial/blob/9be3b3268d1daa637284702ba60e30d90877d352/docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md
[OPS24]: https://github.com/dante59/Financial/blob/46100a48a010dbea65ee1975efe58ef1b1e6d144/docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md
[STATE]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/00-governance/STATE.md
[CLOSE]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/OLA04-CLOSE.md
[P08]: https://github.com/dante59/Financial/blob/34b21fdee6c038f5aaa43b3b0a7c3e9adb30ed72/docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md
