# FOI-PE-02-T0 — Síntesis reconciliada de finanzas y operaciones M01

**V0.3-CANDIDATE · 2026-12-04 · PE-02 → PE-00 · [issue #3][area] · PR DRAFT #14**

BASE_SHA: 187fcc4ea6dc274d2a9870cc0c02aff51816befd. Continuación del HEAD be30fdaf027044c95d262f1f44c655d7c597d5c1, blob 249a369dedf502d404793581ba5faa9cf030c8da, en la misma rama draft/ola5-pe-02-t0 y la única ruta docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md. [CLAIM RECONCILIATION 7418532011][claim]; se preservan los dos commits anteriores y sus aportes (§9).

**DRAFT_READY / REVIEW_REQUESTED, condicionado al readback de publicación.** La síntesis ahora consume los tres especialistas, el PRD PE-01, CORE08 y QA financiero por SHA. Las ausencias de esos insumos en v0.1/v0.2 son historia, no bloqueos actuales. Las decisiones de dominio siguientes son recomendaciones reconciliadas pendientes de revisión independiente y decisión del propietario. **G51 IN_PREPARATION; sin aceptación de G51 ni R13. G52–G55/OLA6 BLOCKED.** Cálculos de aplicación, seed, pruebas y demo: NOT_RUN.

## 1. Alcance, fuentes y control

M01 Exceptions to Margin: factoring Chile; V1 resumen, V2 caso/excepciones/evidencia y V3 simulación; 32 KPI/11 familias/30 nodos candidatos. D6 sintético y D5 derivado; D2/D4 referencia; demanda, causalidad, adopción y beneficio real D7. Confirming/cartera sólo referencias. No nuevo KPI, módulo contable, scoring, crédito, cesión, pagos o cobranza. No código, SQL/CI ejecutable, labs, Figma, Codex, infraestructura, datos privados, contactos, main, merge o force-push.

[G50][g50] autoriza esta documentación; [DISPATCH-002][dispatch] y la [unidad de reconciliación][recon] habilitan la continuación. Se leyeron maestro/área y sus autorizaciones, AGENTS.md, contrato permanente PE-02 en AGENT-REGISTER, PLAN/LAUNCH, FOI V2.1 y sección final de STATE en BASE_SHA. El permiso posterior prevalece sobre estados históricos sólo en el ámbito autorizado. GitHub mantiene el registro; PE-00 coordina y el propietario acepta.

### 1.1 Insumos completos consumidos en esta unidad

Todos los documentos de esta tabla se leyeron íntegros; sus PR se verificaron abiertos, DRAFT y no merged con el HEAD indicado. Un insumo candidato no es una dependencia aceptada.

| Fuente / PR | Commit consumido | Blob del documento | Aporte a esta síntesis |
|---|---|---|---|
| [SA-PE-04 / #13][SA04] | 75110404fa2418f134d0a1042132b81e9f52c6eb | 96826fc97c3fa5e4f57f75e97779197525dfcff0 | UE01–10, O01–12, TDABC y fronteras propuestas |
| [SA-PE-05 / #25][SA05] | 0c6e84350e9eadb0a86b7898de95fc441e8d9727 | 41c0b1bc7e180149328527a6b2710e608a8fd1dd | DEC05, CAL05/SLA05/Q05/RECON05, episodios y AC05 |
| [SA-PE-06 / #20][SA06] | 38d897bf6080a0b34659697c6f49373ffa114040 | 179fb80f3f194bffe3b1211e9e478552f6932618 | SC06/RC06/EX06, DEC06-01..04, ocho escenarios |
| [PE-01 / #28][PE01] | c9ed1788c33a2380c5b5e138da413b8d64af17ce | f7620a1460b48cec8aaaf1741f063e1299c26389 | PRD01-D01..10, 14 historias/AC03 y normalización R01 |
| [SA-PE-08 / #27][SA08] | fb417b48c9ebf3fb5231145c419905af300ee512 | 417a77b3e1cb2104b54d0ba0f5f1a6f71bc3f779 | CORE08, puentes, particiones, controles y negativos propuestos |
| [SA-PE-19 / #16][SA19] | efe09dd6c4f6ad296bf9148ad3ea41e0e50d2618 | d5e0d88274c5a2c240bf6208946f60f8c6deda79 | FQA01–14, independencia, precisión y tolerancias históricas |

La [síntesis previa][PREVIOUS] se leyó completa. Sus fuentes históricas —[BASELINE][baseline], [catálogo][kpi], [TRACE-MAP][trace], [FIXTURES R13][fixtures], [RESULTS R13][results] y [auditoría R13][audit]— se reutilizan mediante esa síntesis y los especialistas. Esta unidad no reejecuta su investigación ni sus laboratorios. §9 conserva la traza de SA01/SA02 ya consumida en v0.2; PE01 #28 aporta ahora la consolidación de producto. Los enlaces de referencia están fijados a SHA; el SHA de salida se registra fuera del propio contenido.

## 2. Decisiones reconciliadas y respuesta a producto

Estado común: **RECOMMENDED_PENDING_REVIEW_AND_OWNER**. “Reconciliado” significa que PE-02 propone una interpretación explícita compatible con los insumos; no cierra unilateralmente QA-GAP, PRD01-B o un gate.

| Decisión PE02 | Recomendación concreta y precisión resuelta | Evidencia / decisión de producto | Dependencia y criterio de revisión |
|---|---|---|---|
| DEC02-01 Grano | OPS03 = cierres válidos de episodios/días prácticos, etiqueta “Cierres de servicio por día”; solicitudes únicas y resueltas al corte auxiliares | SA05 DEC05-06/GAP05-09; PE01 PRD01-D01 | PE03 y PE04/06 consumen grano; PE07/SA21 revisan R01/AC03-01 y PE02-Q04/Q12. Propietario decide versión propuesta |
| DEC02-02 Tiempo | Flujos (t0,t1], snapshots inclusivos; duración/vigencia [inicio,fin). CAL05-400-v1, SLA05-P60-v1, RECON05-T1-v1 y Q05-400-v1 recomendadas, cada una versionada | SA05 §§6–9; SA08 §12; PRD01-D02 | Cohortes, bordes y cobertura explícitos; PE02-Q05/Q13/Q14. Calendario D6, no regla empresarial/legal |
| DEC02-03 Reconocimiento | FIN03/06 permanecen seleccionados y N/D sin política/asientos; margen esperado disponible sólo con sus inputs completos | SA04; SA06 DEC06-01; SA08; PRD01-D03 | QA-GAP-01/FQA04/AC03-03; no construir ledger/F03 para rellenar el dato |
| DEC02-04 Redondeo | Separar UE/R09, R13, A1/A2 y CORE. R13 redondea una vez el costo mensual combinado; no F/v/pL por separado. Identidades y residuo explícitos | SA04 §2; SA06 DEC06-02/03; SA19 §5; PRD01-D10 | PE02-Q03/Q08/Q15; PE07 revisa precisión documental; serialización, empate/residuo y motor técnico se cierran en G52 |
| DEC02-05 Conciliación | TEC20 conserva abs(neto); bruto por partida, número/lista y estado auxiliares. OPS33 usa exigibilidad/cobertura o N/D | SA06 DEC06-04; SA05 §9; PRD01-D04 | QA-GAP-03; PE02-Q09/Q14/Q16. Neto0 no acredita cierre ni 100% |
| DEC02-06 Capacidad | MC2 descuenta usado atribuible; resultado descuenta además usado no atribuible, ocioso y otros fijos. COPQ incluido no se resta de nuevo | SA04 UE05–10; SA08 CT08-13/14; PRD01-D10 | PE02-Q02/Q17; coste completo por ambos puentes, capacidad distinta de calendario |
| DEC02-07 Particiones | CORE08 cohorte integrada candidata SPEC_ONLY; H08-PL/APP/RECON/R13/A1/A2 separados. No extrapolar seis casos a480/mes | SA08 §§2–8; PE01 §8/PRD01-D10 | PE03 consolida claves/manifest; PE07 revisa expected. Materialización/hashes después de permiso G52 |
| DEC02-08 Evidencia | Rechazo de contexto/autoridad y N/D de negocio distintos; cero exige cobertura. Export/proyección conserva unidades, grano y versiones | SA05/06/08; PE01 R10–14; SA19 FQA12–14 | PE03/05/06/07; PE02-Q10/Q11/Q18. READ/CALC/DRAFT efímero, ningún SIDE_EFFECT |

DEC02-01 respalda expresamente la precisión propuesta de SA02-R01/AC03-01 en PE01 §7.1, conservando sus IDs y los textos históricos. DEC02-02 respalda Q05-400 de forma separada de SLA60: calidad se madura desde primera evaluación; SLA desde recepción. DEC02-03/05 hacen revisable el producto con N/D y diagnóstico, sin ampliar alcance. Falta revisión independiente de esta respuesta por su SHA y decisión del propietario; no faltan ya los PR13/20/25/27/28.

## 3. Contrato financiero común y separación de magnitudes

Todo resultado identifica contexto autorizado, tenant, escenario, dataset/manifest/partición y versiones, fórmula/regla/supuestos, moneda/escala, grano, período o cutoff, knowledge_cutoff, window_mode/calendario/reloj cuando corresponda, población/cobertura, fuente y motivo N/D. No sumar tenants, escenarios alternativos, monedas, snapshots o versiones incompatibles. Autorización antes de recuperar hechos; una denegación no revela existencia ajena ni se representa como cero/N/D financiero.

Nominal, ingreso contractual esperado, devengo, caja sintética, capital/deuda, EL crediticia gerencial y pérdida operacional son magnitudes distintas. EL=EAD×PD×LGD exige horizonte compatible y no es ECL NIIF ni salida de caja. Probabilidades en [0,1]; porcentajes de presentación en0–100. Faltante requerido, denominador0 o cobertura desconocida produce N/D motivado; input fuera de dominio se rechaza. Un margen/flujo negativo es válido cuando su contrato lo permite; no vuelve válido un costo bruto/duración/probabilidad inválidos.

**FIN-03 y FIN-06: N/D — RECOGNITION_POLICY_OR_LEDGER_MISSING.** Ni ingreso contractual200.000/fondeo78.400 del ejemplo unitario ni30.000/11.760 de CORE se reconocen automáticamente por período. La recomendación mantiene el indicador y su explicación; no crea asientos, política contable ni una familia F03. MC1 esperado no depende de inventar devengo. ([SA04], [SA06], [PE01], [SA08])

### 3.1 Economía unitaria y puentes de capacidad

Para el contrato UNIT-FCT: nominal F, descuento q, ingreso contractual I=Fq, desembolso D=F−I, deuda B=Db y fondos propios D−B. Fondeo por tramos disjuntos de deuda efectivamente viva: CF=Σ B_j×r_j×d_j/base_j. MC1=I−CF−EL−CV externo. No nominal como ingreso, principal como gasto, espera preoriginación como interés ni EL como pago. Una prórroga explícita y un descalce sin prórroga son escenarios distintos. ([SA04] UE01–04; [SA06] EX06)

Pool/período compatible: K costo suministrado, P minutos prácticos-persona válidos, tasa r=K/P. U_atr es costo de minutos asignados a operaciones de la cohorte; U_no_atr, trabajo cubierto del pool sin esa atribución; O=K−U_atr−U_no_atr. El pool completo exige trazabilidad de las tres partes:

- MC2_cohorte=MC1_cohorte−U_atr.
- Resultado esperado=MC1_cohorte−K−otros_fijos.
- Puente equivalente=MC2_cohorte−U_no_atr−O−otros_fijos.
- CTS atribuible=(CV externo+U_atr)/N operaciones únicas; CTS suministrado=(CV externo+K)/N, con igual perímetro compatible.
- Utilización=100×minutos_usados/P. Trabajo/solapes/capacidad incompatibles bloquean la atribución; no aumentar capacidad o truncar uso para cuadrar.

El segundo puente abrevia a MC2−O−fijos sólo cuando U_no_atr=0; esa condición existía en el PL histórico, no en CORE. COPQ distingue componentes externos/capacidad y conserva cost_component_id; es diagnóstico, no otra deducción de un costo ya imputado. Con K fijo y capacidad disponible, seis minutos nuevos de rework a200/min aumentan usado1.200, reducen MC2 y ocioso1.200 y dejan el resultado total sin cambio si los demás componentes no cambian. Liberar1.920 minutos valora capacidad384.000, no ahorro de salario/caja. ([SA04] O09/10; [SA05] §8.3; [SA08] §5.4)

### 3.2 Oráculos históricos preservados en su partición

H08-PL/UNIT-FCT: F10.000.000, q2%, ingreso200.000, D9.800.000, deuda7.840.000, propios1.960.000; r12%,30d,ACT/360 ⇒ CF78.400; EAD10M×PD1%×LGD40%=EL40.000; CV12.000 ⇒ MC1=69.600. Pool4.800.000/24.000min=200/min; estándar12min ⇒ costo2.400/MC2 67.200; complejo30min ⇒6.000/63.600. En800/200 operaciones:15.600min usados,65%,3.120.000 usados+1.680.000 ociosos=4.800.000;8.400min/140h ociosos. MC1 69.600.000; MC2 66.480.000; resultado34.800.000 por ambos puentes con fijos30M y U_no_atr0. CTS15.120/16.800; equilibrio500 como auxiliar histórico, no KPI nuevo.

Caja R04-B: cobro íntegro10M−principal7,84M−interés78.400−CV12.000=2.069.600 incluidos propios1.960.000; excedente109.600 sin default, distinto de MC1 por EL40.000. Deuda que vence día30/cobro día40 sin renovación produce brecha teórica7.930.400, no pérdida ni financiación autorizada. Si la deuda sí se extiende10 días al mismo contrato, CF adicional26.133,333… y MC1 43.466,666… antes de redondeo; dos días añaden5.226,666…;30 días añaden78.400 y MC1−8.800. Espera antes de fondeo no genera ese costo. COPQ C1 independiente=708.000 (168.000 capacidad+540.000 costos externos supuestos), no suma al PL base. ([SA04] O01–12; [SA19] FQA01–05)

### 3.3 Versiones de precisión: resolución de la imprecisión anterior

| Modelo / versión | Frontera recomendada o histórica | Regla de conservación / límite |
|---|---|---|
| UE-R09-v1.1 / H08-PL | Half-up a0,01 CLP del componente monetario final de operación; costo de2d5.226,67 y MC1 64.373,33 | Conservar racional/decimal previo, importe contractual y residuo. R09-v1 truncado5.226,66 permanece histórico, sin reescritura |
| SC06-R13-v1 / H08-R13 | R0 sobre inversión no negativa, beneficio mensual total y costo mensual combinado F+actividad×(v+pL), cada uno una vez | R0 CLP entero, empates positivos hacia arriba; flujo deriva de beneficio−costo sin otro redondeo. No aplicar half-up centavo de UE ni sumar F/v/pL redondeados |
| H08-A1 / H08-A2 | Versiones propias del baseline y vectores/oráculos archivados | No importar automáticamente R13 ni sumarlas a él. VAN6.865.138,675488416 /6.418.861,368927108 |
| UE08-0.1 / P08-CORE | Entradas/identidades propuestas resultan enteras CLP; expected exactos en esa escala | No demuestra empates, residuales ni una política física universal; SPEC_ONLY/NOT_MATERIALIZED |

La frase v0.2/SA04 “por componente mensual” queda precisada por DEC02-04: **el costo R13 completo es un único componente mensual**, no tres. Ante la frase de SA19 “no sumar redondeados para reconciliar”, PE02 propone distinguir textos de pantalla de importes contractuales persistidos en la escala declarada. Esta interpretación queda sujeta a revisión SA19. Se recomiendan dos reconciliaciones: identidad exacta previa y total de componentes contractuales con residuo explícito. No ajustar silenciosamente cifras para forzar igualdad.

Para asignaciones, se recomienda conservar el total contractual del pool/movimiento y explicar el residuo; mayor residuo y desempate por ID contextual estable es candidato SA04. Su dominio, reversos, empates de signo y serialización requieren contrato técnico revisado antes de G52. Un reverso enlazado conserva la escala del importe original; no se inventa regla de costo bruto negativo. Dinero decimal/entero escalado, nunca floats binarios como política monetaria. La inspección histórica de Math.round en R13 sólo define compatibilidad para entradas no negativas; no autoriza su implementación.

Conteos/IDs/identidades monetarias a escala contractual: igualdad exacta. VAN R13 histórico: tolerancia absoluta0,01 CLP; ROI ratio histórico:1e−10 (equivalente a1e−8 puntos porcentuales si se transforma a%). Esa tolerancia no se usa para movimientos, reparto, FK, autoridad o diferencias brutas. Precisión numérica del descuento y comparación racional/versionada se cierran con PE05/SA19 antes de programar. ([SA06] §4; [SA19] §5)

## 4. Contrato operacional, temporal y de excepciones

### 4.1 Identidad y estado

Solicitud estable, episodio de servicio, tarea/rework, evento, derecho, operación, instrucción, movimiento y aplicación son identidades distintas. Un evento no multiplica el importe por cada enlace; una solicitud puede cerrar y reabrir varios episodios. Una pertenencia activa por solicitud/pool; el backlog global deduplica solicitudes si pools se solapan. Los eventos conservan occurred_at, ingested_at/known_at, versión, actor/evidencia y vínculos causales; recepción o ID de fila no demuestra precedencia. ([SA05] §§3–5; [SA08] §§3/6)

Se recomienda sustituir la cadena lineal genérica de v0.1 por ejes independientes de SA05: servicio, instrucción/control, exposición, conciliación y calidad. RECEIVED, IN_REVIEW, AWAITING_CORRECTION y CONTROL_HOLD permanecen en backlog. CLOSED_VALID y REJECTED_VALID aportan C; CANCELLED_VALID/EXPIRED_VALID aportan X, disjunto de C. Una confirmación reportada puede existir sin autorización válida; se conserva visible pero no concede cierre válido por esa ruta. El cierre de originación no liquida el derecho ni significa conciliación.

Reapertura válida posterior a salida: nuevo episodio enlazado, R una vez y ninguna llegada nueva. Rework/reanudación de un caso que nunca salió no es R. Si el cierre anterior era inválido por error de datos, reconstruir la publicación histórica con versión y delta; no inventar una reapertura para cuadrar. Rechazo/cancelación legítimos no son defectos por sí mismos.

Precedencias: recepción y versiones compatibles; revisión documental/DDC antes de decisión dependiente, sin imponer orden entre tareas paralelas; autorización de la misma instrucción/versión, maker/checker ficticios distintos y evidencia causal anterior a confirmación. Igual timestamp sin causalidad/secuencia autorizada implica PRECEDENCE_UNDETERMINED, no PASS. Ingesta tardía de autorización conserva as-known/restated, sin autorizar retrospectivamente.

Retry de identidad/version+payload idéntico: una ocurrencia/un efecto con lineage de entregas. Payload diferente bajo la misma identidad: todas las variantes en cuarentena y resultado afectado bloqueado. Nuevo event_id que repite terminal del mismo episodio no vuelve a descontar backlog. Corrección/reverso legítimo tiene identidad y vínculo nuevos. OPS30 incluye confirmaciones únicas cubiertas aunque falte autorización registrada; excluirlas borraría su numerador. Cobertura insuficiente implica N/D integral y no evaluables visibles. ([SA05] PRE05/AC05; [SA19] FQA13)

### 4.2 Ventanas, balance y tasa de cierres

Transiciones y recepciones en **(t0,t1]**; B(t0) incluye hechos efectivos hasta t0 y B(t1) hasta t1, con igual knowledge_cutoff/projection_version. Duraciones de trabajo y vigencias usan **[inicio,fin)**. No son convenciones intercambiables. Cambiar a [t0,t1) exige otro window_mode y snapshots compatibles.

**Bf = B0 + A_nuevas + R_reentradas + T_entrada − C_cierres_válidos − X_otras_salidas − T_salida.**

A=OPS01 primera recepción; R reentradas después de salida; C una salida válida por episodio; X cancelación/expiración no incluidas en C; transferencias con identidad explícita y sin inventar demanda. No sumar stocks de cortes diferentes. OPS03=C/días_prácticos; rotular “Cierres de servicio por día”, mostrar C y denominador. Conteo de solicitudes con algún cierre y solicitudes resueltas al corte son dos auxiliares diferentes, no reemplazos de C.

Oráculo de normalización Q/E1/E2 de SA05 y PE01: una solicitud entra, cierra, reabre y cierra dentro de2 días prácticos; A1/R1/C2/B0=0/Bf=0. Solicitud única con cierre1; resuelta al corte1; OPS03=1 cierre de servicio/día. 0,5 solicitudes únicas/día es otra tasa. Usar C1 en el balance produciría backlog falso1. Entre reapertura y segundo cierre: backlog1, única con cierre1 y resueltas0. Se propone registrar este delta en R01/AC03-01, no redefinir retrospectivamente sus versiones. ([SA05] §7.1; [PE01] §7.1)

La referencia 40+1000−960−20=60 conserva su grano, sin reentradas/transferencias;960/20=48 cierres/día. El segundo ejemplo SA05 B0=2/A3/R1/C3/X1/T0 produce Bf2 y1,5 cierres/día en2 días. Son fixtures independientes de CORE.

### 4.3 Políticas D6 recomendadas, sin obligación empresarial

| Política / reloj | Regla propuesta | Cobertura y distinción |
|---|---|---|
| CAL05-400-v1 | Día práctico400min; ventanas ejemplo09:00–12:20 y13:20–16:40; fechas/offsets/versiones explícitas | Días prácticos=minutos de apertura/400; nunca multiplicar por personas. Sin calendario completo: N/D |
| SLA05-P60-v1 | Deadline al acumular60min prácticos desde recepción original; sin pausas por estado | Rework/reapertura no reinician reloj; espera documental/CONTROL_HOLD no lo suspenden |
| Q05-400-v1 | Madurez de calidad400min prácticos desde primera evaluación caso/etapa/CTQ | No desde recepción ni sólo desde cierre; no evaluados/indeterminados visibles |
| RECON05-T1-v1 | Vence al cierre del primer día práctico estrictamente posterior a fecha valor | Cohorte de movimientos y fuentes cubiertas; OPS33 no es SLA de puntualidad |
| ELAPSED | Diferencia de instantes UTC | Incluye noches; no tiempo laboral |
| PRACTICAL | Intersección con ventanas de servicio | Duración conserva precisión antes de comparar con deadline |
| ACTIVE_RESOURCE | Pares START/COMPLETE por tarea/recurso menos pausas explícitas, recortados al período | Minutos-persona para TDABC; no inferidos desde espera o entre eventos |

Tres analistas×20d×400min=24.000min-persona de capacidad; el servicio tiene20 días, no60, para OPS03. Solapes del mismo recurso exigen asignación válida; unir intervalos evita doble ocupación pero no asigna automáticamente costo. Uso>capacidad o actividad fuera del suministro requieren conciliación, no ajuste silencioso. CORE concreta CAL05 mediante CAL08-UTC-001 (§6); no inferir feriados, DST u horario legal chileno. Referencias R04-C180min corridos (70/85=82,3529%) y R04-D60min prácticos siguen separadas, no nuevas simulaciones ejecutadas.

### 4.4 Cohortes, fronteras y calidad

OPS11 cohortiza por recepción en la ventana, misma política/calendario. E(t) contiene miembros cuyo deadline≤cutoff y cobertura permite evaluar; N son los que tienen cierre válido vigente al corte, sin reapertura pendiente, ocurrido≤deadline. **OPS11=100×N/|E|**. Abiertos exigibles, cerrados tarde y cancelados/expirados maduros sin cumplimiento permanecen en denominador, sin éxito. Un cierre temprano aún no maduro espera su deadline, igual que un abierto no maduro. Falta de cobertura de miembros requeridos hace N/D el porcentaje integral, no una tasa parcial presentada como completa.

Cierre válido exactamente al deadline cumple. Abierto con cutoff=deadline es DUE_NOW_OPEN: exigible sin éxito para OPS11, pero no vencido para OPS12 hasta deadline<cutoff. OPS12 usa pendientes elegibles al mismo corte, otra población; backlog cubierto vacío da OPS04=0 y OPS12=N/D por denominador0.

OPS08/09 usan una duración válida por solicitud actualmente cerrada de cohorte identificada, desde recepción original hasta último cierre válido. Reportar n, abiertos censurados y no evaluables; aging abierto no es lead time final. Cuantiles por índice(n−1)p/interpolación lineal; no promediar percentiles. Vector[10,20,30,40,50] daP50=30/P90=46; n0⇒N/D. Reapertura mantiene reloj original; un cierre posterior se compara con el mismo deadline.

OPS24 cuenta solicitudes únicas con defecto/rework documentado, no tareas ni retransmisiones. OPS23 exige primer intento conforme sin defecto/rework dentro de Q05-400; no suponer FPY=100%−rework. Con10 evaluados maduros,2 casos con rework y5 tareas, OPS24=20%; OPS23=80% sólo si los otros8 son conformes al primer intento. Hallazgos fuera de ventana siguen trazables. COPQ y rework necesitan puente a minutos/costos; atraso por sí solo no prueba daño económico. ([SA05] §§8/11; [PE01] R02/R04)

Excepción: OPEN→ACKNOWLEDGED→UNDER_REVIEW→RESOLVED_EVIDENCED como propuesta. ACK no resuelve, dato stale/null ni filtro no cierran; resolución requiere evidencia/versiones/revisor. Reaparición tras resolución válida crea episodio relacionado. M01 no ejecuta ACK financiero, correcciones bancarias ni notificaciones externas. Cuatro BPMN siguen referencias; sólo factoring001/002 informa el flujo M01, confirming003/cartera004 no son módulos ni conformance probado.

## 5. Escenarios, conciliación y exposición

### 5.1 SC06-R13-v1: frontera exacta del modelo de referencia

M01 R13: T24 meses, FC0 en t0 y flujos posteriores a fin de mes; r anual efectiva15%, k=(1+r)^(1/12)−1. N480 ya es800 elegibles×60% adopción, sin multiplicar60% otra vez. I2.400.000, F180.000/mes, s1.000/caso, v100/caso, p0,001×L100.000=100/caso; rampa a1=0,5/a2=0,75/a3..24=1. Todo D6. ([SA06] §§4.1–4.3)

Con b factor beneficio, ad factor adopción, d demora entera, c factor I/F/v, l factor pérdida: n_t=0 si t≤d, o N×ad×a_(t−d). R0 es redondeo CLP entero del importe no negativo:

- I'=R0(I×c); B_t=R0(n_t×s×b).
- **C_t=R0(F×c+n_t×(v×c+p×L×l))**, una sola vez sobre el costo mensual combinado.
- FC0=−I'; FC_t=B_t−C_t. VAN=−I'+Σ FC_t/(1+k)^t.
- Costo ajustado total=I'+ΣC_t; neto=ΣB_t−costo ajustado; FIN24=100×neto/costo ajustado positivo.
- FIN25: primer cruce acumulado de negativo a≥0 con flujo positivo, t−1+|acumulado previo|/FC_t. Sin cruce dentroT: N/D NO_RECOVERY_WITHIN_HORIZON. PB descontado es auxiliar distinto; I0 no se convierte en PB0 (propuesta NO_INITIAL_INVESTMENT).

Cost25 aumenta I/F/v25%, **no pL**. Delay3 mantiene F desde mes1 y desplaza rampa dentro deT24, sin meses25–27. Adopción50% cambia beneficio/variable/pérdida, no F/I; lossDouble modifica pL, no EL crediticia; zero/half/upside sólo b. Pérdida operacional no duplica EL, COPQ o beneficio evitado. No presumir monotonicidad de VAN respecto a tasa con flujos no convencionales.

| Escenario H08-R13 | VAN CLP archivado | ROI ratio archivado | Payback simple meses |
|---|---:|---:|---:|
| Base | 1.562.873,5724767093 | 0,24664879356568364 | 13,176470588235293 |
| Beneficio0 | −8.074.291,928774276 | −1 | N/D |
| Beneficio50% | −3.255.709,178148784 | −0,37667560321715815 | N/D |
| Adopción50% | −2.291.992,6280236854 | −0,2879019908116386 | N/D |
| Demora3m | 447.083,70641965716 | 0,12188365650969529 | 18,823529411764707 |
| Costos+25% | −214.770,2721855854 | 0,02282100632389332 | 22,306122448979593 |
| Pérdida×2 | 599.157,0223516105 | 0,10846245530393325 | 17 |
| Beneficio125% | 3.972.164,9477894558 | 0,5583109919571045 | 8,574074074074074 |

Base: beneficio240k/360k/480k y costo228k/252k/276k en meses1/2/3..24; FC12k/108k/204k; costo total8.952.000 y neto2.208.000. ROI24,664879…% y PB13,17647…; PB descontado14,37110635704625 como referencia auxiliar. Cost25 puede tener ROI simple positivo y VAN negativo; no contradicción. Umbral83,7828125% es bisección archivada sobre flujos redondeados con residual de VAN<50CLP, no igualdad analítica exacta ni evidencia causal. Salario ahorrado0; beneficio observado sigueD7. A1/A2 conservan sus propios vectores y VAN (§3.3), independientes y no aditivos.

### 5.2 RC06 y RECON05: diferencia neta, bruta y cumplimiento

Movimiento único por contexto financiero, ID canónico, fuente, moneda/signo y fecha valor; aplicación es vínculo firmado independiente movimiento→derecho. Comparar fuentes requeridas y cobertura compatible antes de sumar. Misma identidad conflictiva bloquea el ámbito; no unir por importe ni multiplicar movimiento por eventos/aplicaciones.

δ_i=fuente_i−destino_i. **TEC20=abs(Σδ_i)=abs(total_fuente−total_destino)** permanece canónico. Σabs(δ_i), número/lista de partidas, ausencias/conflictos y estado son evidencia auxiliar. “Bruto de movimientos” no significa “bruto de diferencias”. Una fuente completa ausente⇒N/D; una fila ausente dentro de fuentes cubiertas puede contribuir0 al delta diagnóstico conservando BANK_ONLY/BOOK_ONLY, sin inventar asiento0. Campo nulo no se trata igual.

OPS33=100×movimientos exigibles únicos conciliados o resueltos con evidencia al corte/movimientos exigibles únicos observados. Cohorte por fecha valor; RECON05-T1 fija due; incluye BANK_ONLY/BOOK_ONLY si ambas coberturas acreditadas y correspondencia válida. Falta fecha valor/calendario/correspondencia/cobertura⇒N/D del integral. Una resolución posterior a due pero anterior a cutoff puede entrar al numerador conservando resolved_late; OPS33 no es puntualidad OPS11. Un movimiento ausente de todas las fuentes requiere totales/manifiesto independientes para detectar universo incompleto. ACK o neto0 no son resolución. ([SA05] §9; [SA06] RC06)

| Partición | Identidad/evidencia conservada | Lectura permitida |
|---|---|---|
| H08-APP / R06-A | Cobros14M=13,5M aplicado+0,5M no aplicado; derechos15M=13,5M aplicado+1,5M residual | Join24M inválido. Reverso−0,5M/reaplicación+0,5M en aplicaciones no crea caja |
| H08-RECON / R05-C | B04−10k/B05+10k/B08+1M BANK_ONLY/B09−1M BOOK_ONLY; cinco MATCH y cuatro excepciones | TEC20=0, bruto2,02M, no conciliado por neto. CSV sin fecha valor/deadline/calendario/coverage⇒OPS33=N/D, nunca5/9 inferido ni100% |
| Oráculo M1–M5 SA05 | Tres exigibles; M1 MATCH/M2 BANK_ONLY/M3 resuelta con evidencia antes del corte aunque tarde; dos no exigibles | OPS33=2/3; quitar fecha valor requerida produceN/D, no2/2 |
| P08-CORE | Cuatro movimientos cubiertos/exigibles/MATCH; aplicaciones propias (§6) | TEC20=0/bruto diferencias0/OPS33=4/4 sólo como expected condicionado, no resultado observado |

Saldo de derecho, cobro no aplicado, EAD y saldo de caja no son equivalentes. Stock EAD sólo en corte y definición/horizonte explícitos; no sumar snapshots (25M de suma histórica de cortes es inválida). Descuadre no se convierte en pérdida/fraude ni orden de pago. Reversos acumulados de una aplicación no exceden su remanente reversible; reaplicación no repone la capacidad de reversar el original. ([SA06] EX06; [SA08] Q08-08/09)

## 6. CORE08: respuesta de dominio a la cohorte propuesta

Se recomienda P08-CORE/A-BASE para revisión de G51 en la forma de [SA08] y [PE01], **SPEC_ONLY / NOT_MATERIALIZED / D6-PROPOSED**. MAN08-CORE-0.1, schema/rule0.1 y UE08-0.1 son contratos propuestos. seed=N/A para especificación manual; generator_commit, bytes y SHA256 de datos=NOT_CREATED. Git commit/blob identifica este Markdown, no datos futuros. Materializar y ejecutar requiere permiso separado G52.

K durable=(tenant,escenario,ID local); manifest fija revisiones/membresía, no reemplaza identidad. Seis casos/seis episodios iniciales; tres derechos; dos operaciones; tres asignaciones; cuatro movimientos; seis aplicaciones;23 eventos BUSINESS_EVENT,59 enlaces E35 y5 E36. Los enlaces no replican dinero ni eventos. ISO-B (montos×2), ISO-S/A-ALT (×3) y negativos son particiones propias de pruebas futuras, nunca sumandos del positivo. Los32 KPI se reparten entre expected CORE, N/D de reconocimiento y referencias H08; no32 cifras ejecutadas.

### 6.1 Calendario y operación

W=(2026-11-01T00:00Z,2026-12-01T00:00Z], cutoff/knowledge_cutoff al extremo final. CAL08-UTC-001 concreta CAL05-400: ventanas09:00–12:20/13:20–16:40 UTC, offset+00:00; abiertos2–6,9–13,16–20,23–27 y30nov, con30oct/1dic para bordes.21 días/8.400min de servicio en noviembre; sin inferir feriados ni convertirlo en calendario Chile.

C00 entra30oct y forma backlog inicial; C01/C02 llegan2nov, cierran09:30/11:00 y sus deadlines10:00/11:00. C03/C04 entran30nov y quedan abiertos; C03 vence16:00, C04 vence1dic09:30. C05 entra/cancela30nov14:00/14:30, deadline15:00; cancelación madura no es éxito SLA. OPEN/CLOSED/CANCELLED abreviados en el fixture se leen según estados válidos de SA05, no como prueba sin controles.

| Observación CORE | Expected condicionado / interpretación |
|---|---|
| Backlog y cierres | B0=1/A5/R0/T0/C2/X1/Bf3; OPS03=2/21 cierres/día; solicitudes únicas2 sólo coinciden porque no hay reapertura |
| SLA | Cohorte de recepcionesC01–C05: madurosC01/C02/C03/C05=4, cumplidos2⇒50%; C04 no madura; C00 fuera de esa cohorte |
| Backlog vencido | C00/C03 vencidos de3 pendientes⇒100×2/3%; C04 no vencido |
| Percentiles prácticos | Vector cerrado[30,60], n2, P50=45/P90=57min; censura aparte |
| Calidad | Dos evaluados CTQ maduros, conforme1 y rework1⇒FPY50%/rework50%; cuatro no evaluados aparte |
| Precedencia | Dos confirmaciones cubiertas con causales/actor/versión válidos⇒0/2 flags; no acredita seguridad runtime |

La mutación Q08-16 reabre/cierra C01: A no cambia, R+1/C+1, Bf3; cierres3 frente a solicitudes únicas2, SLA original sin reinicio. Junto al oráculo Q/E1/E2 impide que la igualdad accidental2=2 del positivo esconda el conflicto de grano.

### 6.2 Dinero, aplicaciones y capacidad

Asignaciones de nominal AL01/02/03=600.000+400.000+500.000=1.500.000. O01/O02 nominal1M/0,5M, ingreso contractual20k/10k, fondeo esperado7.840/3.920, EL4.000/2.000, CV1.200/600; MC1=6.960/3.480 y total10.440. Estos inputs ex ante de30d no se recalculan como interés realizado desde cobro posterior. FIN03/06 siguen N/D; no son30.000/11.760 reconocidos.

M01/M02 originación−980.000/−490.000; M03/M04 cobros+900.000/+450.000. Cobros1.350.000=aplicación neta1.300.000+no aplicado50.000; derechos1.500.000=aplicado1.300.000+residual200.000. AP05−50.000 revierte parcialmente AP04; AP06+50.000 reaplica, sin quinto movimiento. M04 compartido no aporta450.000 a cada caso. Neto monetario parcial−120.000, bruto movimientos2.820.000: no saldo total de tesorería, margen ni diferencia bruta de conciliación.

BANK08/BOOK08 son observaciones ficticias de los mismos cuatro movimientos. Ambas fuentes cubiertas; MATCH con identidad/signo/contexto; due M01/M02=3nov16:40, M03/M04=30nov16:40, todos exigibles al corte. Expected TEC20=0, bruto diferencias0, OPS33=100%; no extrapolar a H08-RECON.

| Puente de capacidad CORE | Minutos | CLP a200/min |
|---|---:|---:|
| Atribuibles O01 (W01) | 12 | 2.400 |
| Atribuibles O02 (W02+W02R) | 18 | 3.600 |
| Total atribuible | 30 | 6.000 |
| No atribuible a O01/O02 (W00/W03/W04/W05) | 20 | 4.000 |
| Usado total | 50 | 10.000 |
| Ocioso | 10 | 2.000 |
| Suministrado POOL08 | 60 | 12.000 |

POOL08 es recurso parcial asignado al miniperímetro; **60min de capacidad y8.400min de calendario de servicio son denominadores distintos**. Utilización=100×50/60%, TDABC12.000/60=200/min. MC2 O01=4.560/O02=−120; agregado4.440. Otros fijos1.000:

- Puente1:10.440−12.000−1.000=−2.560.
- Puente2:4.440−4.000_no_atr−2.000_ocioso−1.000=−2.560.

CTS atribuible(1.800+6.000)/2=3.900; suministrado(1.800+12.000)/2=6.900. COPQ1.200=W02R, ya dentro TDABC usado; no deducción adicional. COPQ externo0 sólo por cobertura explícita del fixture. Resultado negativo válido; ninguna rentabilidad, pérdida real o ahorro salarial demostrados.

La calidad prevista230/230 campos de BUSINESS_EVENT/CORE10,147/147 relaciones del universo declarado y23/23 eventos con evidencia no es completitud universal ni permiso. Otros campos/FK críticos también pueden bloquear publicación. PE03 debe preservar denominadores y controles externos al universo. Q08-23 desvía dos partidas±100: TEC20 sigue0 pero bruto diferencias200/dos abiertas; Q08-22 fuente ausente implicaN/D. Todos son expected para prueba futura. ([SA08] CT08/Q08)

## 7. Registro de 32 KPI: IDs preservados y precisión candidata

Se preserva la selección R13, con 12 FIN / 14 OPS / 6 TEC. Esta tabla mantiene nombres y fórmulas del catálogo salvo las precisiones explícitamente recomendadas en DEC02; **no modifica KPI-MASTER ni convierte la propuesta en versión canónica aceptada**. OPS03 conserva su identidad y hace visible instancia/episodio; FIN03/06 mantienen definición aunque la salida seaN/D. Contexto/cobertura y las reglas de §§3–6 son obligatorios para todas las filas. Ratios recomputan N/D; cuantiles recomputan vector; no sumar ratios, percentiles o snapshots.

| ID | Nombre | Fórmula | Numerador/input | Denominador/deducción | Grano | Unidad |
|---|---|---|---|---|---|---|
| FOI-KPI-FIN-01 | Volumen nominal financiado | Σ N (conteos/valores ya deduplicados) | Nominal de derechos efectivamente originados únicos | No aplica | operación/derecho × fecha de origen | CLP |
| FOI-KPI-FIN-03 | Ingreso financiero devengado | Σ N (conteos/valores ya deduplicados) | Ingresos reconocidos según política contable y período | No aplica | asiento × período contable | CLP |
| FOI-KPI-FIN-06 | Costo de fondeo devengado | Σ N (conteos/valores ya deduplicados) | Intereses y cargos de deuda asignados según política sin principal | No aplica | deuda/asiento × período | CLP |
| FOI-KPI-FIN-07 | MC1 esperado | N − Σ D | Ingreso contractual esperado de la cohorte | Costo fondeo, EL gerencial y costo variable externo | operación/cohorte completa | CLP |
| FOI-KPI-FIN-11 | MC2 esperado | N − Σ D | MC1 de operación | TDABC usado atribuible | operación/cohorte | CLP |
| FOI-KPI-FIN-12 | Resultado gerencial esperado | N − Σ D | MC1 agregado | Equipo suministrado y otros fijos | cohorte mensual/unidad negocio | CLP |
| FOI-KPI-FIN-17 | Cost to Serve atribuible | N / D | Costos variables externos más capacidad usada atribuible | Operaciones de misma cohorte | cohorte/producto/cliente | CLP/operación |
| FOI-KPI-FIN-18 | Cost to Serve suministrado | N / D | Variables externos más costo de equipo suministrado | Operaciones de misma cohorte | cohorte/pool | CLP/operación |
| FOI-KPI-FIN-21 | Flujo neto incremental esperado | N − Σ D | Ahorro evitable más contribución monetaria incremental | Costos y pérdidas incrementales esperadas | iniciativa/mes/escenario | CLP |
| FOI-KPI-FIN-22 | VAN | Σ FC_t / (1+k)^t, t=0..T | Vector FC0..FCT incremental | Tasa efectiva por período k | iniciativa/horizonte/escenario | CLP |
| FOI-KPI-FIN-24 | ROI acumulado | 100 × N / D | Beneficios monetarios menos costos totales incluida inversión | Costos totales positivos | iniciativa/horizonte | % |
| FOI-KPI-FIN-25 | Payback simple | Primer cruce: t−1 + \|acumulado previo\|/FC_t | Vector FC0..FCT de inversión y flujos | No aplica; primer cruce acumulado de cero | iniciativa/horizonte | períodos |
| FOI-KPI-OPS-01 | Llegadas nuevas | Σ N (conteos/valores ya deduplicados) | Conteos disjuntos de solicitudes ingresadas por primera vez al perímetro | No aplica | solicitud/intervalo/pool | casos |
| FOI-KPI-OPS-03 | Throughput de cierres | C / días prácticos | Cierres válidos por episodio | Días de servicio del calendario | instancia/episodio/pool/período | cierres de servicio/día, precisión candidata de casos/día |
| FOI-KPI-OPS-04 | Backlog final | B0 + A + R + Tentrada − C − X − Tsalida | Saldo inicial, nuevas, reentradas y transferencias | Cierres, otras salidas y transferencias disjuntos | pertenencia solicitud/pool × corte | casos |
| FOI-KPI-OPS-08 | Lead time P50 | Qp(N), interpolación lineal índice (n−1)p | Vector duraciones válidas | Cuantil 0.5 interpolación lineal | solicitud/cohorte/calendario | min |
| FOI-KPI-OPS-09 | Lead time P90 | Qp(N), interpolación lineal índice (n−1)p | Vector duraciones válidas | Cuantil 0.9 interpolación lineal | solicitud/cohorte/calendario | min |
| FOI-KPI-OPS-11 | SLA interno cumplido | 100 × N / D | Maduro con cierre válido vigente ≤deadline, sin reapertura pendiente | Cohorte recepción madura: incluye abiertos exigibles y salidas sin éxito | solicitud/cohorte/calendario/SLA versión | % |
| FOI-KPI-OPS-12 | Backlog vencido | 100 × N / D | Pendientes con deadline < cutoff | Pendientes elegibles al mismo corte | pertenencia/snapshot/SLA versión | % |
| FOI-KPI-OPS-16 | Utilización realizada | 100 × N / D | Minutos ocupados válidos recortados al período | Minutos prácticos suministrados | pool/mes | % |
| FOI-KPI-OPS-18 | Tasa TDABC | N / D | Costo del pool suministrado | Minutos prácticos del pool | pool/mes | CLP/min |
| FOI-KPI-OPS-23 | FPY | 100 × N / D | Primer intento conforme sin defecto/rework en ventana Q05 | Casos evaluados maduros desde primera evaluación | caso/etapa/CTQ versión | % |
| FOI-KPI-OPS-24 | Tasa de rework | 100 × N / D | Solicitudes únicas con rework por defecto | Elegibles evaluadas maduras de ventana declarada | solicitud/cohorte/CTQ versión | % |
| FOI-KPI-OPS-27 | COPQ | Σ N (conteos/valores ya deduplicados) | Costos de fallas internas más externas sin solapamiento | No aplica | causa/centro costo/mes | CLP |
| FOI-KPI-OPS-30 | Alertas críticas de precedencia | 100 × N / D | Operaciones confirmadas con ausencia o inversión de autorización registrada | Operaciones confirmadas evaluables | instrucción/operación/período | % |
| FOI-KPI-OPS-33 | Cumplimiento de conciliación | 100 × N / D | Movimientos exigibles conciliados sin diferencias o resueltos autorizadamente | Movimientos únicos exigibles observados | movimiento/cohorte fecha valor | % |
| FOI-KPI-TEC-14 | Completitud de campos requeridos | 100 × N / D | Campos aplicables no nulos y válidos según regla | Campos requeridos aplicables totales | campo/fila/dataset/versión | % |
| FOI-KPI-TEC-15 | Tasa de duplicados técnicos | 100 × N / D | Filas retransmitidas idénticas removidas | Filas crudas recibidas | dataset/lote/event_id | % |
| FOI-KPI-TEC-16 | Tasa de cuarentena | 100 × N / D | Filas inválidas aisladas con motivo | Filas crudas recibidas | dataset/lote | % |
| FOI-KPI-TEC-17 | Integridad referencial | 100 × N / D | Relaciones requeridas con referencia válida | Relaciones requeridas evaluadas | relación/dataset/lote | % |
| FOI-KPI-TEC-20 | Diferencia absoluta de conciliación | abs(N−D) | Total fuente financiera de referencia | Total destino reconciliado mismo perímetro/moneda | lote/corte/moneda | CLP |
| FOI-KPI-TEC-21 | Cobertura de trazabilidad de controles | 100 × N / D | Eventos exigibles con referencia de evidencia, versión y actor válido | Eventos exigibles evaluados | control/evento/versión | % |


Familias F01/F02/F04/F05/F06/F08/F10/F11/F12/F15/F19=11. Los30 nodos candidatos siguen en TRACE-MAP:8 deBPMN001/9 deBPMN002/6 deBPMN003/7 deBPMN004; los13 de003/004 son referencias fuera del flujo M01. Coincidencia de 32 IDs/11 familias/30 nodos es traza conceptual, no cobertura semántica completa, parser/conformance BPMN ni implementación. PE01 §5.1 vincula historias; SA08 §8 declara disponibilidad E/N/H por partición. [PE01] [SA08] [trace]

## 8. Oráculos versionados y criterios futuros de aceptación

**Todos NOT_RUN; observed=NOT_RUN.** Se conservan PE02-Q01..Q11 de la versión anterior, con precisiones trazadas, y se agregan Q12..Q18 para la reconciliación. Se registrará por ejecución futura: requisito/AC, SHA de contratos/producto, partición/fixture y hash real, contexto, inputs, versión de fórmula/política, esperado independiente, observado, diferencia, escala/tolerancia, estado, evidencia y revisor. No usar la función del futuro motor como oráculo.

| ID / requisito PE01 | Partición y fuente independiente | Esperado / evidencia requerida |
|---|---|---|
| PE02-Q01 / R03,AC03-03 | H08-PL; SA04 O01/02, SA19 FQA01/04 | MC1 69.600; nominal/ingreso/capital/caja separados; faltantePD⇒EL/MC1 afectadosN/D; FIN03/06N/D sin reconocimiento |
| PE02-Q02 / R03/R04/R08 | H08-PL; SA04 O03–06/09/10, FQA02/03 | MC2 67.200/63.600, resultado34,8M por dos puentes, CTS15.120/16.800; usado+ocioso=suministrado; capacidad no ahorro |
| PE02-Q03 / R08/R14 | UE-R09-v1.1; SA04 O08/12, FQA05 | +2d deuda viva5.226,666…→5.226,67, MC1 64.373,33;10d26.133,33; espera prefondeo0; descalce sin prórroga no extensión automática |
| PE02-Q04 / R01,AC03-01 | R04-D y SA05 AC05-03/04/05 | Balance disjunto y reapertura explícita;40+1000−960−20=60; no confundir cierre de episodio con solicitud |
| PE02-Q05 / R02,AC03-02 | SLA05-P60/CAL05; SA05 AC05-06..09/14/19 | Deadline inclusivo para cierre; abierto exigible no éxito; DUE_NOW_OPEN; madurez/cancelación/censura yN/D con cobertura insuficiente |
| PE02-Q06 / R05/R07 | SA05 AC05-01/02/10/11/17; FQA13 | Retry invariante; conflicto de ambas variantes bloqueado; autorización causal/versionada; ACK no resolución; no retroautorizar |
| PE02-Q07 / R10 | PE01 §5.1; catálogo/TRACE; SA08 §8 |32 IDs/11 familias/30 nodos, traza semántica por partición/grano; no inferir cobertura por conteo |
| PE02-Q08 / R09,AC03-09 | H08-R13 SC06; SA06 AC06-01..05; FQA08/09 | Ocho escenarios/versiones, FC0/12k/108k/204k; VAN/tolerancias declaradas; cero beneficio sinPB; c25 no pL; demora3 T24/fijo desde1 |
| PE02-Q09 / R06,AC03-06 | H08-APP y H08-RECON; FQA06/07 |14M/15M conservados, join24M inválido; reverso/reaplicación sin caja; TEC20=0/bruto2,02M/cuatro excepciones; OPS33N/D histórico |
| PE02-Q10 / R11/R14 | SA19 FQA12/14; SA08 Q08-04..07/25/27 | Rechazo de contexto/autoridad antes de retrieval; un manifest; vacío cubierto distinto de desconocido; no sumar snapshots |
| PE02-Q11 / R10/R11/R12 | PE01/SA19; contrato transversal | D6/D5/hipótesis/versión/unidad visibles; ningún privado, pago o IA como cálculo; export mínimo autorizado conserva significado |
| PE02-Q12 / R01,AC03-01 | Q/E1/E2 SA05 y Q08-16 | A1/R1/C2/Bf0 en2d⇒OPS03=1 episodio/día, única1; CORE reabierto3cierres/2únicas conBf3; no equivalencia implícita |
| PE02-Q13 / R02/R04 | CAL08/Q05; SA05 AC05-12/13, Q08-13..19 | (t0,t1] vs[inicio,fin);400min de calidad desde evaluación; solapes/par incompleto bloquean; tiempo activo/práctico/corrido separados |
| PE02-Q14 / R06 | RECON05-T1; SA05 AC05-15/16, SA08 Q08-22/24 |2/3 en oráculo exigible; quitar fecha requerida⇒N/D; tardía anterior al corte puede contar con evidencia; cero neto no aporta cumplimiento |
| PE02-Q15 / R14 | UE/R09 vsSC06-R13 vsA1/A2 vsUE08 | R13 costo mensual combinado redondeado una vez; conservar exacto/contractual/residuo; sumas de pantalla no reconcilian; casos empate/reparto por especificar y probar en G52+ |
| PE02-Q16 / R06/R07 | CORE Q08-03/08/09/23 | M04 compartido no duplica450k; sobreaplicación y reverso excesivo rechazados; TEC20=0/bruto200/dos partidas abiertas en variante±100 |
| PE02-Q17 / R03/R04/R08 | CORE CT08-13/14 | MC1 10.440, MC2 4.440; dos puentes−2.560; usado50=30atr+20noatr, ocioso10; pool60≠calendario8.400; COPQ1.200 ya imputado |
| PE02-Q18 / R07/R10/R12 | CORE CT08-15/16 y Q08-26/28 | Required230/FK147/trace23 con universos explícitos; lote7=2+1+3+1, vistaA6; no publicar subset/conflicto; hash de fixture sólo cuando existan bytes |

SA19 #16 contiene revisión independiente anterior a SA05/06/08 y a esta reconciliación; **no se presenta como aprobación de este SHA**. Se requiere nuevo dictamen de PE07/SA19/SA21 sobre las precisiones, oráculos y traza. P0 de dinero incorrecto/doble conteo, autoridad/fuga, efectos reales o falso PASS mantiene veto; un VAN atractivo no lo compensa.

## 9. Continuidad y aportes preservados

El [HEAD previo be30fda][PREVIOUS] conserva íntegros v0.1 y el delta v0.2; esta versión reemplaza su estado de dependencias y las frases imprecisas, no sus evidencias históricas. No se editaron especialistas, catálogo, baseline ni investigaciones.

| Evidencia v0.2 preservada | Aporte mantenido | Delta actual |
|---|---|---|
| SA01 PR11 ba27110735766f10b4275a851494bde2893200db | J01/J02→Q04–06; J03/J04→Q01–03; J05→Q08; J06→Q09; J07/J08→Q06/Q10/Q11; tres vistas/D6 sin demanda demostrada | PE01 #28 consolida ahora esos JTBD/AC-J; lectura histórica no se sustituye por un CLAIM |
| SA02 PR12 c65250899df66831dae6681ac21f55c28141df0d | R01/02→Q04/05; R03/04→Q01/02/03; R05→Q06; R06→Q09; R07→Q06/Q10; R08/09→Q02/Q08; R10/11/12/14→Q10/Q11; accesibilidadR13 con su dueño | “Casos únicos” para OPS03 no era equivalencia demostrada; DEC02-01 yQ12 precisan sin renombrar R01/AC03-01 |
| SA04 PR13 75110404fa2418f134d0a1042132b81e9f52c6eb | UE01–10/O01–12, margen/capacidad/caja separados; rework+1.200, capacidad liberada384.000; control U>K | Puente no atribuible explicitado; redondeoR13 combinado sustituye frase ambigua, no cifras históricas |
| PE02 Q01–Q11 y32 KPI | Oráculos, cobertura, independencia, reservas y no efectos | Se precisan versiones, grano yN/D; Q12–18 cubren deltas, todosNOT_RUN |

Las declaraciones históricas de “PE01/SA05/SA06 sin retorno” ya no describen el estado actual. Sus versiones y CLAIM permanecen en GitHub; la presente unidad no duplica roles, PR ni trabajo externo.

## 10. Dependencias actuales y siguiente gate

### 10.1 Lo que resta para el paquete documental G51

| ID actualizado / vínculo anterior | Estado real al corte | Responsable / evidencia de cierre |
|---|---|---|
| B01 / PRD01-B01, GAP05-09, QA-GAP-02 | Propuesta producto+dominio alineada en DEC02-01; revisión/decisión pendientes, no PRD ausente | PE03 fija episodio en fixture; PE04/06 etiquetas; PE07/SA21 revisan R01/AC03-01/Q12; propietario decide |
| B02 / PRD01-B02, QA-GAP-01/04 | FIN03/06N/D y versiones de redondeo reconciliadas como recomendación; revisión independiente pendiente | PE07/SA19 contrasta DEC02-03/04; propietario acepta semántica de producto. No exigir ledger para borrarN/D |
| B03 / PRD01-B02/03, GAP05-02/04 | CAL/SLA/Q/RECON concretos disponibles; adopción candidata pendiente | PE03 incorpora manifest/cohortes/bordes; PE07 verificaQ05/Q13/Q14; propietario decide políticas D6 |
| B04 / PRD01-B03, QA-GAP-03 | TEC20 neto más evidencia bruta/partidas, OPS33 exigible oN/D: respuesta de dominio disponible | PE03/04/06 preservan estados y denominadores; PE07 revisa Q09/Q14/Q16; sin falso cierre |
| B05 / PRD01-B04, QA-GAP-06 | CORE/manifest SPEC_ONLY disponible, no dataset ausente que deba materializarse ahora | PE03 consolida SA07/08/09 en su síntesis por SHA; PE07 revisa claves/puentes/expected. Bytes y runtime pertenecen al gate posterior |
| B06 / PRD01-B07, QA-GAP-07 | No hay dictamen independiente sobre este HEAD ni aceptación G51 | PE00 reúne versiones finales PE01–06; PE07 emite dictamen; sólo propietario acepta/modifica/difiere |

La dependencia técnica incompleta bloquea la conclusión que dependa de ella, no la recuperación/documentación independiente. Esta entrega aporta la respuesta de dominio a PRD01-D01/02/03/04/10 y consume las propuestas DRAFT/export/autoridad sólo para preservar interpretación financiera; PE02 no decide arquitectura, API, roles o UI ajenos.

### 10.2 Trabajo de gates posteriores, fuera de esta autorización

G52: contrato técnico de escala/serialización/redondeo/residuo, versiones, negativos y descuento; claves/esquema físico, calendario materializable y manifest; API/motor determinístico y autorización/export con límites; autorización separada de programación local. Los empates/repartos y pruebas diseñadas son requisitos de ese contrato, no un permiso para ejecutarlo ahora.

G53/G54: materializar seed/archivos con bytes y hashes reales, implementar slice/app, comparar expected/observed, probar motor, PG/RLS/dos sesiones/concurrencia, integración, accesibilidad, seguridad, export y demo. Todas estas pruebas siguen NOT_RUN; labs históricos, Markdown o las sumas manuales no las sustituyen. G55 readiness y OLA6/publicación requieren gates y permisos propios. No se exige implementar esos requisitos futuros para completar esta unidad documental.

**Handoffs:** PE01 consume la respuestaDEC02 y conserva IDs/decisiones; PE03 incorpora contexto, CORE y puentes sin fusionar H08; PE04/06 muestran etiqueta de episodio, N/D, neto/bruto, esperado/caja y resultado negativo sin engaño; PE05/SA15 traduce reglas a contrato técnico futuro; PE07/SA19/SA21 revisan independientemente el nuevo SHA; PE00 consolida matriz y paquete del propietario. Ningún rol adicional se activa desde este documento.

## 11. QA de esta unidad, reservas y recomendación

Se realizó lectura íntegra por SHA de los seis insumos, lectura de la síntesis previa, contraste de semántica, reconstrucción de la matriz de decisiones/criterios y verificación documental de 32 IDs preservados. La publicación se verifica con lease/HEAD, diff de un solo Markdown, readback íntegro y PR abierto DRAFT/no merged; resultado real y SHA/blob quedan en el comentario de retorno. No se afirma esa publicación antes del readback.

El handoff de PE-00 comunica 20 comprobaciones de sumas de las tablas CORE en memoria. Se registra como revisión aritmética documental reportada, **no runtime PASS, prueba de app ni certificación independiente**. Esta unidad no repitió labs, no materializó fixture/seed ni inventó SHA256. Los números de §§3/5 son referencias archivadas; los de§6 son expected D6-PROPOSED. La lectura y comparación documental no convierten ninguna prueba de§8 en ejecutada.

Reservas preservadas: originales OLA1/DATA001–049; R07-C original/hashes y12 de13 reportado; R11 práctica privada; R12 adquisición/equivalencia/licencias/BPI/ChileCompra; PostgreSQL/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py formal; seguridad/restore/proveedores reales; revisión jurídica; demanda/causalidad/costos/beneficiosD7. G50 reconoce restricciones, no las resuelve. **Veto producción intacto.**

**Recomendación a PE-00:** someter esta reconciliación a revisión independiente junto con la síntesis PE03 y las restantes versiones finales; elevar las decisiones concretas DEC02 / PRD01 al propietario cuando ese paquete esté revisado. La ausencia de PRD o SA04/05/06/08 ya no es un bloqueo; siguen la revisión/compatibilidad documental y aceptación exclusiva del propietario. No se declara G51 PASS ni aceptación retrospectiva deR13; no merge/main/código/Figma/infra. Esta unidad no requiere otra aprobación para publicar su propio borrador ya autorizado.

[area]: https://github.com/dante59/Financial/issues/3
[claim]: https://github.com/dante59/Financial/issues/3#issuecomment-7418532011
[g50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[dispatch]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[recon]: https://github.com/dante59/Financial/issues/1#issuecomment-7418331540
[PREVIOUS]: https://github.com/dante59/Financial/blob/be30fdaf027044c95d262f1f44c655d7c597d5c1/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[SA04]: https://github.com/dante59/Financial/blob/75110404fa2418f134d0a1042132b81e9f52c6eb/docs/05-engineering/workstreams/PE-02/SA-PE-04/T0.md
[SA05]: https://github.com/dante59/Financial/blob/0c6e84350e9eadb0a86b7898de95fc441e8d9727/docs/05-engineering/workstreams/PE-02/SA-PE-05/T0.md
[SA06]: https://github.com/dante59/Financial/blob/38d897bf6080a0b34659697c6f49373ffa114040/docs/05-engineering/workstreams/PE-02/SA-PE-06/T0.md
[SA08]: https://github.com/dante59/Financial/blob/fb417b48c9ebf3fb5231145c419905af300ee512/docs/05-engineering/workstreams/PE-03/SA-PE-08/T0.md
[SA19]: https://github.com/dante59/Financial/blob/efe09dd6c4f6ad296bf9148ad3ea41e0e50d2618/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md
[PE01]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[baseline]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/02-financial-models/BASELINE.md
[kpi]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-02/kpi-catalog/KPI-MASTER.json
[trace]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/mvp-lab/TRACE-MAP.json
[fixtures]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/mvp-lab/FIXTURES.json
[results]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/mvp-lab/RESULTS.json
[audit]: https://github.com/dante59/Financial/blob/187fcc4ea6dc274d2a9870cc0c02aff51816befd/docs/01-research/ola-04/R13-AUDIT.md
