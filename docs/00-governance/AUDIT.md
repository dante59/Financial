# Registro de auditoría y brechas
Fecha 2026-11-30. Bootstrap documental; no es auditoría independiente.
| ID | Observación | Acción |
|---|---|---|
| AUD-001 | Fuentes de períodos/perímetros diferentes | mantener fecha, moneda, población y definición |
| AUD-002 | volumen financiado no es ingreso | separar volumen/cartera/devengo/caja |
| AUD-003 | EL gerencial no es provisión NIIF | separar modelos |
| AUD-004 | gráfico CCC R02-A reportado desproporcionado; identidad anterior 75 días | recuperar original y verificar componentes |
| AUD-005 | redondeos P&L mexicano | conservar valores originales |
| AUD-006 | capacidad base ociosa 140 h | no atribuir incremento de volumen o reducción de sueldo a IA sin evidencia |
| AUD-007 | TIR elevada por inversión hipotética baja | evaluar VAN, riesgos y coste total |
| AUD-008 | DOI BPI reportados 403 | obtener fuente autorizada, licencia y archivos; no afirmar descarga |
| AUD-009 | anuncio laboral reportado 403 | no afirmar vacante vigente |
| AUD-010 | datos internos Xepelin desconocidos | D7: P&L, fondeo, riesgo, CAC/LTV, impacto IA |
| AUD-011 | originales completos OLA1 no recuperados | las ocho fichas son síntesis/reconstrucciones; completar desde conversación/exportación cuando esté disponible |
| AUD-012 | DATA-001–049 incompletos | recuperar catálogo original; no fabricar IDs |
| AUD-013 | fuentes y tarifas heredadas no revalidadas en bootstrap | ver URLs primarias antes de reutilizar; corregir títulos/fechas/precios si necesario |
| AUD-014 | repositorio público | excluir datos personales, CV, credenciales, documentos privados y material con licencia no comprobada |
| AUD-015 | verificación numérica selectiva | recalculados VAN A1/A2, LTV, ECL y HHI; el resto requiere comprobación independiente |
| AUD-016 | OLA1 entregada ≠ aceptada | aprobación humana y validación empírica pendientes |

En las investigaciones previas se reportaron accesos 403 para informes Tanner/Eurocapital posteriores y vacante; texto y fuentes alternativas se utilizaron donde disponibles. No se descargaron datasets ni se entrenaron modelos. No se verificaron todos los enlaces de la bibliografía previa. La revisión de archivos disponibles en esta ejecución no encontró originales XEP independientes. No publicar PDFs de terceros sin licencia. Mantener histórico de correcciones.

## R04-A / FOI-CONTINUITY-001 — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-017 | Inspección de HEAD y 19 documentos; búsqueda adicional sin originales íntegros | mantener 8 fichas, 0 transcripciones verificadas; no afirmar recuperación total |
| AUD-018 | Recalcular dependencias financieras reutilizadas | MC1 69.600, resultado 34,8M, TDABC 15.600 min, EL cartera 9,5125M, HHI 2250, LTV 340.617,33, VAN/TIR/ROI/payback A1/A2 comprobados; sin corrección material; no auditoría completa |
| AUD-019 | COPQ contiene capacidad y gasto | C1 separa 84k valor capacidad, 270k gasto evitable supuesto y 150k prevención; flujo neto 120k; no doble conteo con alternativas A1/A2 |
| AUD-020 | Distintos granos de caso, solicitud, defecto y factura | DPMO usa 5 oportunidades por caso hipotético; FPY usa casos distintos; no mezclar cohortes |
| AUD-021 | TOC/VSM son ejemplos independientes | no confundir 312 min corridos con minutos de capacidad; no atribuir crecimiento o ahorro sin restricción, demanda, fondeo y riesgo |
| AUD-022 | Artículos restringidos y fuentes dinámicas | usar resúmenes/fichas y fecha de consulta, no declarar texto íntegro; revalidar referencias heredadas cuando necesarias |
| AUD-023 | Sin microdatos, piloto ni evidencia causal propia | conservar D6 y D5; no atribuir a Xepelin ni empresa real |
| AUD-024 | Aceptación y publicación diferenciadas | investigación documental desarrollada; verificar commit; responsable decide aceptación, R04-B no autorizado |

## R04-B — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-025 | R04-B autorizada; R04-A no aceptada explícitamente | conservar ambas aceptaciones pendientes |
| AUD-026 | AS-IS de referencia no observado | etiquetar D6, no atribuir a empresas; levantar proceso solo con autorización |
| AUD-027 | Controles de cesión/DDC aplicables dependen de régimen | fuentes oficiales Chile consultadas; revisión jurídica R09 pendiente |
| AUD-028 | XML BPMN no ejecutable; grafo comprobado, no XSD/visual/soundness | revisión formal e importación futura; no afirmar validación completa |
| AUD-029 | Caja sin default y margen esperado diferentes | reconciliar UNIT-FCT-001; excedente109.600 vs MC1 69.600; brecha7.930.400 bajo estrés |
| AUD-030 | Caso confirming nuevo con supuestos propios | no sustituir ejemplo R03-A; no asumir riesgo cero |
| AUD-031 | Conversión y comisión hipotéticas, no datos privados | C2 independiente; no doble contar, no prometer remuneración ni crecimiento |
| AUD-032 | Perspectiva comercial candidata | incorporar a evaluación R13 sin seleccionar MVP o nuevo módulo; no contactar empresas |
| AUD-033 | Datos y aceptación | no microdatos, no desarrollo/infra; R04-C pendiente de autorización |

## R04-C — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-034 | BPI 2017/2019 metadata confirmed, DOI/4TU 403 | no file/size/checksum/quality claims; preserve links |
| AUD-035 | License not verified, offer subset | no raw redistribution or commercial use assumption; R12 verify rights; no concatenation |
| AUD-036 | PM4Py absent, installation no matching distribution | independent JS execution; candidate Python untested; verify version/license before use |
| AUD-037 | Synthetic log data quality | 3 retransmissions removed, 2 quarantine, trace/edge reconciliation; no D3 |
| AUD-038 | BPMN route enumeration only | 15/15 expectations; ignores guards/messages/time, no XSD/soundness or production execution |
| AUD-039 | Exact fit differs from Petri/PM4Py fitness | 90/100 finite language fit, 10 critical flags, 15 edit moves; rework at request level not single instance |
| AUD-040 | OCEL relationships can duplicate money | unique payment10M, allocations6M+4M; no schema validation/import |
| AUD-041 | Cost/EL/exposure not interchangeable | 18k capacity value conditional, 100M flagged nominal not loss; no double count |
| AUD-042 | Acceptance and next gate | documentary/lab delivered with reserves; R04-D not authorized; no software or infrastructure |

## R04-D — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-043 | Capacidad media no garantiza SLA | separar ofrecida/realizada, ρ<1 no garantía; no extrapolar fórmulas estacionarias a picos/sobrecarga |
| AUD-044 | Little finito y cohortes | área recortada por réplica, saldo y cierres al corte; duración drenada no es W recortado |
| AUD-045 | Simulación D6 | 900 réplicas finitas +100 validación, 3 referencias dentro de IC95; identidad por réplica; no calibración real |
| AUD-046 | SLA y reloj distintos a 011 | 60 min prácticos, maduros exigibles; 180 min corridos de 011 no comparable |
| AUD-047 | Cierres a H no ventas adicionales | no abandono; todos drenan, no monetizar delta como ingreso permanente |
| AUD-048 | Capacidad y OPEX/ROI | A1-like N672 sensibilidad independiente, s1500 hipotético vs s0, ahorro externo debe verificarse; no duplicar capacidad/contratación evitada |
| AUD-049 | Riesgo/fondeo | conservar guardrails y modelos, ΔEL560k escenario, no confundir margen con caja |
| AUD-050 | Límites de DES y acceso | no red BPMN completa, inicio vacío, sin datos reales; JS ejecutado, no SimPy; reservas BPI/PM4Py previas intactas |
| AUD-051 | Gate y avance | R04-D entregado para revisión, R05-A no autorizado; E04 4/4 entregado, no aceptado |

## R05-A — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-052 | KPI con grano/perímetro diferente | 184 fichas ID/version, fuentes lógicas, cohorte, unidad, responsable, limitaciones y prueba |
| AUD-053 | Sumas y ratios pueden duplicar saldos/importes | stock mismo corte, ratios recomputados, OCEL movimiento único; no promediar percentiles |
| AUD-054 | Denominadores cero/faltantes y maduración | N/D con motivo; cero solo observado, abiertos vencidos incluidos en SLA exigible |
| AUD-055 | EL, ECL, PAR, NPE, LCR y NSFR diferentes | referencia contable/prudencial condicionada; R09 aplicabilidad pendiente |
| AUD-056 | SLA 011 y 012 diferentes | 180 min corridos cohortes financiadas vs 60 min prácticos media por réplica; no sumar ni comparar directamente |
| AUD-057 | IA y software no desplegados | NIST/SRE/DORA y métricas propuestas, no producción ni benchmark; control humano y cálculo determinístico |
| AUD-058 | QA de fórmulas | 184 ejemplos + 24 bordes + 20 conciliaciones aritméticas, sin fallo; no validación de ETL/SQL ni datos reales |
| AUD-059 | Artefactos de investigación | Markdown, JSON y CSV generados de registro único; funciones ejecutadas JS aislado; CLI Node no probado separadamente |
| AUD-060 | Gate | E05 entregado para revisión, R05-B pendiente de autorización; conservar reservas OLA1/BPI/PM4Py |

## R05-B — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-061 | Percentiles y población | tipo7, R04-C 85 financiadas, IQR/MAD degenerados; no eliminar tickets válidos |
| AUD-062 | Madurez y censura | cohortes N/D, KM ilustrativo, riesgos competitivos pendientes |
| AUD-063 | Confusión y regresión | Simpson, HC3 bajo independencia, holdout artificial; no causalidad |
| AUD-064 | Anomalías y SPC | referencia congelada, clases, p/EWMA/CUSUM; alerta no fraude, límites no SLA, sin ARL calibrada |
| AUD-065 | C2 no ensayo | p/IC pedagógicos, n=524; ensayo D6 separado, SRM balance diseñado, guardrails raros sin equivalencia |
| AUD-066 | Sensibilidad financiera | B(d) rango fijo de costos, no VAN/causalidad; riesgo/fondeo/TDABC no doble conteo |
| AUD-067 | Forecast leakage | 36/18/18 rolling one-step, selección validación; banda empírica no calibrada |
| AUD-068 | QA y fuentes | 42 aserciones, JS ejecutado, CLI no separado; fuentes por páginas/fichas, dos timeout; sin datos reales |
| AUD-069 | Gate | 014 entregado para revisión, R05-C no autorizado; pendientes OLA1/BPI/PM4Py preservados |

| AUD-070 | R05-B V1.0 inyección concentrada en complejos y descripción imprecisa sobre FP | V1.1 balancea 6/6, recalcula matrices, añade 2 pruebas, 44/44; corrige etiqueta L1; preserva commit 46b50caac958e0a37f3b9b24557f5aa3b2a974f1 |

## R05-C — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-071 | Proliferación KPI | crosswalk 184 IDs completos, niveles y vistas candidatos, sin aprobación de MVP |
| AUD-072 | SSOT no implica una fuente física | autoridad por hecho, versión/corte/evidencia, estados N/D/stale/blocked |
| AUD-073 | P&L gerencial y comparación | puente −7,412M reconciliado; escenario/presupuesto D6, no causa ni NIIF |
| AUD-074 | Filtros y scope | ejercicios de aislamiento y contexto; no prueba de seguridad/RLS real |
| AUD-075 | Neto cero oculta diferencias | gross2,02M, cuatro excepciones, conflicto bloquea, movimiento único y aplicaciones |
| AUD-076 | Fatiga de alertas | persistencia, histéresis, ACK distinto de cierre, stale/no datos no resuelve, dedup; sin notificaciones |
| AUD-077 | Gráficos e interpretación | contexto/escala/unidad y accesibilidad propuesta; no UX ni WCAG certificada |
| AUD-078 | QA | 94 aserciones selectivas, JS aislado; CLI no separado, datos D6, no producción |
| AUD-079 | Gate | R05 3/3 entregadas; R06-A requiere autorización; pendientes previos preservados |

## R06-A — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-080 | Identidades y roles | clave durable, scope y natural candidata, no folio global |
| AUD-081 | Normalización | FD y reconstrucción 4 filas, plano21M vs único15M, no prueba universal |
| AUD-082 | ACID | simulación clone/commit/rollback, idempotencia y versión; sin motor/concurrencia/durabilidad |
| AUD-083 | Aplicaciones | 14M vs join24M, 13,5M aplicado y .5M pendiente; reverso aplicación no caja |
| AUD-084 | Snapshots | saldo final1,5M, suma25M inválida; grain/corte/moneda |
| AUD-085 | Historia | SCD2 hecho tardío, bitemporal10M original/12M restated, no leakage |
| AUD-086 | BPMN/OCEL | 109 nodos mapeados heurísticamente, eventos únicos y calificadores; sin XSD/PM4Py |
| AUD-087 | KPI/BI | 184 IDs y mapa semántico intactos; 21 familias candidatas, no tablas |
| AUD-088 | QA | 86 aserciones selectivas, JS aislado, no Node CLI, no SQL ni seguridad real |
| AUD-089 | Gate | 016 entregado para revisión, 017 requiere autorización, reservas previas preservadas |

## R06-B — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-090 | PostgreSQL no disponible, apt DNS falla | SQLite real aislado; PG SQL y dos sesiones pendientes, no equivalencia |
| AUD-091 | Agregación monetaria | P&L34,8M, TDABC reconciliado, integer CLP fixture, NUMERIC PG propuesto |
| AUD-092 | Join N:M/conciliación | 24M incorrecto vs14M; neto0/gross2,02M, cuatro excepciones |
| AUD-093 | Riesgo y Aging | EL9,5125M HHI2250; proxy saldo=EAD, PAR30/90 50/15%, no NPE |
| AUD-094 | Vintage y liquidez | N/D cohortes inmaduras, escenarios independientes y reserva63/125M |
| AUD-095 | Constraints y rollback | SQLite rechazos/rollback/savepoint, cross-row −100k detectado y revertido; no PG ACID |
| AUD-096 | Plan SQLite | SCAN→SEARCH índice parcial, mismo35k; no latencia/PG plan |
| AUD-097 | Roles/RLS/concurrencia | script PG no ejecutado, roles/USING/WITH CHECK y dos sesiones por verificar |
| AUD-098 | KPI/familias | 184 IDs/21 familias, 20 ejemplos/24 componentes/140 diseños; 42 QA SQLite |
| AUD-099 | Gate | reserva PG, no implementación, R06-C requiere autorización |

## R06-C — 2026-11-30
| ID | Observación | Acción |
|---|---|---|
| AUD-100 | Capas y synthetic | raw/clean/curated, evidencia D6 transversal separada; no arquitectura física |
| AUD-101 | Disposición de origen | 1008=999+2+5+2; conflicto ambas filas; gate bloqueado, snapshot corregido1000 |
| AUD-102 | Publicación y retry | 1 publicación, fallo/replay no cambio de checkpoint; JS memoria no persistencia |
| AUD-103 | API paginada | mock3 páginas/5 intentos/7 fallos; no HTTP/auth real |
| AUD-104 | Eventos tardíos e historia | as-known10/restated12M, watermark ejemplo; no broker |
| AUD-105 | PM audit | CSV raw/clean exacto1135/1130, 3 duplicados/2 cuarentena, 1030 transiciones, 10 precedencias; no PM4Py |
| AUD-106 | Conciliación | movimientos netos7.069.600 + apertura20M=saldo27.069.600; bruto2,02M, 4 excepciones, N/D si cobertura ausente |
| AUD-107 | Lineage | 1000 refs de fixture, comparación canónica no hash real de fuente; catálogo/manifest candidatos |
| AUD-108 | Calidad | 8 TEC14–21 ejemplos independientes; 184/21 mapa, SQL cobertura previa intacta |
| AUD-109 | QA | 96/96 JS; PG binarios ausentes, 42 SQLite históricas no reejecutadas; no CLI aparte, API/CDC/OTel/RLS pendientes |
| AUD-110 | Cierre OLA2 | 10/10 entregadas, 0 aceptadas; OLA1, BPI, BPMN/OCEL y PG reservas explícitas |
| AUD-111 | Gate | 018 entregado, 019 requiere autorización; sin OLA3 ni software/infra |

## R07-A — 2026-12-02
| ID | Observación | Acción |
|---|---|---|
| AUD-112 | Inicio OLA3 | Sólo 019, no R07-B/producto |
| AUD-113 | Reglas | 11 reglas/20 casos ADMIN_ONLY, fail-closed |
| AUD-114 | HITL binding | Vincular request completo, revalidar expiry/tiempo/checker; regresiones |
| AUD-115 | Dedup semántica | Mismo effect key distinto payload con event ID diferente, conflicto |
| AUD-116 | Temporalidad | Ocurrencia histórica vs firma reciente; veredicto mock |
| AUD-117 | HTTP/unknown | Retry GET acotado, POST incierto no retry, sin red |
| AUD-118 | Outbox | copy-on-write y un efecto admin; sin relay/persistencia/concurrencia |
| AUD-119 | BPMN/PM | 109 nodos mapeados, 100 casos/85 confirmados/10 flags, no fraude |
| AUD-120 | KPI | 184/21 mapa,7 ejemplos,177 diseño/evidencia previa, SQL/DQ preservados |
| AUD-121 | ROI | A1/A2 y C3/sensibilidades; IRR mitad adopción, capacidad no caja |
| AUD-122 | Proveedores | FAQ n8n, Zapier Classic y Make créditos; no compra/selección |
| AUD-123 | QA | 127 iniciales→139 finales; sin CLI/servicios/PG reales |
| AUD-124 | GitHub | 422 árbol intermedio y 404 blob; main original intacto; reconstrucción/reprueba139/139, lab e2dc586569f03f91a94603b3a011f83199de9d2b; consolidación en siguiente commit |
| AUD-125 | Gate | 019 entregado, 020 autorización expresa, no aceptación automática |

## R07-B — 2026-12-02
| ID | Observación | Acción |
|---|---|---|
| AUD-126 | Gate | Sólo 020, sin R07-C, software ni infraestructura. |
| AUD-127 | Archivo inicial | Git 422 al construir árbol, sólo FAMILY-ML-MAP recuperado en 6e524e09c1b0b6faa163dfa6c0d22f80ce2c3c57; reconstituir código desde conversación, no declarar originales perdidos íntegros. |
| AUD-128 | Recuperación V1.1 | Lab dos ejecuciones iguales; titulares coinciden V1.0; commits d51e0fad94c25752e7cac36051a1eecedec3ef2e y 129ce6ddc188b00d19b8fdeb1c09d005f13a9cf9. |
| AUD-129 | Temporalidad | 7560 D6; train/cal/val/test/drift separados y etiquetas m+2; deudores repetidos, prueba out-of-group pendiente. |
| AUD-130 | Scoring | Regla calibrada gana Brier validación; no seleccionar ex post por AUC test; modelos JS pedagógicos, no XGBoost/LightGBM oficiales. |
| AUD-131 | Política | 172/900 revisados, TP27 FP145 FN24 TN704; cuota retrospectiva no capacidad mensual real; no aprobación. |
| AUD-132 | EL | Cartera independiente, LGD .4 fija; no ECL, default por derecho no PD deudor. |
| AUD-133 | XAI | Logit aditivo y permutación; no SHAP ni causalidad. |
| AUD-134 | Cobranza | Experimento D6 +11,66pp IC Wald; no uplift entrenado ni beneficio real. |
| AUD-135 | Forecast | Rolling one-step, cobertura65,38% vs objetivo90%; no forecast 13 semanas congelado. |
| AUD-136 | Anomalía | 34/35 fuertes inyectadas, 20 FP, grafo ilustrativo; no fraude confirmado. |
| AUD-137 | Equidad y drift | FPR segmento34,38% vs9,61%; PSI .5552, Brier empeora; no diagnóstico de discriminación ni umbral universal. |
| AUD-138 | Economía | Escenarios ML-01 independientes; reducción EL no probada, salarios0; identidad umbral VAN explícita y comprobada. |
| AUD-139 | Mapeo | 184 KPI (20 ejemplos/componentes y 164 diseño), 21 familias,109 nodos; revisión semántica pendiente. |
| AUD-140 | QA | 26/26 aisladas: 25 lab/repetición y 1 mapa; no Node CLI ni producción; conservar reservas anteriores. |
| AUD-141 | Fuentes | DATA282–291 consulta web, sin adquisición de microdatos ni dictamen normativo; R12 pendiente. |
| AUD-142 | Gate | R07-B entregado documentalmente, aceptación humana pendiente; R07-C sólo autorización expresa. |

## R07-C — recuperación documental 2026-12-02
| ID | Observación | Acción |
|---|---|---|
| AUD-143 | Investigación avanzada ejecutada en otra sesión | Informe compartido por usuario; reconstrucción 1.0-R, no transcripción íntegra. |
| AUD-144 | Archivo original no accesible | Paquete tar.gz y hashes reportados preservados en ORIGINAL-MANIFEST.json; no verificación ni reejecución, no fabricar archivos. |
| AUD-145 | QA reportada 12/13 | 2/6 abstenciones correctas; mantener FAIL, no confundir score con soporte. |
| AUD-146 | Retrieval y schema | TF-IDF bigramas, 43 docs/30 consultas, ACL 0 vs20 fugas; 40 mocks schema; no LLM/embeddings/API real. |
| AUD-147 | Guardrails | Herramientas de efectos bloqueadas en simulación, HITL y dedup reportados; sin efecto financiero; scanner lexical no defensa universal. |
| AUD-148 | Costos y latencia | Tokens D6 y precios históricos reportados; latencias locales no LLM; TCO/beneficio causal pendientes. |
| AUD-149 | Integración | 184 KPI,21 familias,109 nodos referencias conceptuales; preservar TRY prefijo; sin mapeo individual original. |
| AUD-150 | Fuentes | DATA292–310 provenientes de informe avanzado; no nueva consulta en recuperación, verificar antes de uso externo. |
| AUD-151 | Gate | R07-C informe archivado con reserva de laboratorio, no aceptación; R07-D sólo autorización expresa y recuperación o excepción documentada. |

## R07-D — nueva ejecución y revisión, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-152 | Auditoría avanzada anterior NO APTO por falta de artefactos | Conservar dictamen como antecedente; nueva ejecución autorizada, no recuperación ficticia. Paquete de auditoría avanzada original no disponible, cifras A1/A2 recalculadas. |
| AUD-153 | HEAD anterior d4570f58123beb4b5b8b38ab855861be0645aad0 | R07-C paquete original sigue no accesible; excepción expresa habilita D, conservar 12/13 y abstención2/6. |
| AUD-154 | L1 estructurado | 120/120 contrato con oráculo compartido; RPA mock101/120, 19 false HOLD, 0 false READY; no robot real. |
| AUD-155 | L2 modelos | 1440 D6 temporal, NN pequeña dos capas gana Brier val .103964; test .159234/AUC.747778; logística/regla y R07-B independientes, no prueba general DL ni calibración real. |
| AUD-156 | L3 abstención nueva | 20 queries, baseline2/11 abstenciones correctas/9 erróneas; registro determinístico 11/11, 0 respuestas erróneas, 2/9 soportadas perdidas, cobertura35%; fixtures no RAG real ni reparación del original. |
| AUD-157 | L4 herramientas | Gate simulado, binding literal y dedup memoria; sin servidor MCP, LLM, concurrencia, efectos ni seguridad certificada. |
| AUD-158 | L5 MCDA V1.0 | 60 filas, 4 perfiles, pesos/ratings subjetivos; sesgo regla por cobertura parcial. |
| AUD-159 | Auditoría V1.1 | Exigir cobertura fit>=3, separar lookup C4 y multiagente condicionado C6; retirar dimensión predictiva fuera C2; 536 perturbaciones, C3 sensible; no MVP ni production gate PASS. |
| AUD-160 | L6 economía | 28 escenarios D6 recomputados; A1/A2 íntegros, sin beneficio y adverso negativos, sueldo0; TCO nominal vs riesgo, NPV/IRR/ROI/PB y umbrales, no causalidad/realización observada. |
| AUD-161 | Trazabilidad | 184 KPI,21 familias,109 nodos XML (29/34/27/19), 8/8 checks; todos diseño, cero KPI nuevos ejecutados, no XSD. |
| AUD-162 | QA y reproducción | 31/31 original,41/41 auditoría,8/8 mapa; total80/80 comprobaciones específicas. Relectura V8 desde GitHub confirma fixtures, resultados, QA y auditoría idénticos; sin Node CLI, no benchmark producción. |
| AUD-163 | Archivo y hashes | lab.mjs d529947ac396a1beecead7021c599b4500f9655a, audit 5d6e0a1794be0f947ec411980cabc8bd56c3802d, informe 5e7a38602fd00591d1a0676d9554394ba04debcb, SHA256SUMS 723c3f2e8ef39a99f02baf7baa021862d90afb17, manifiesto SHA256 30cc2f5392af049f9caab076aa9f6ef079acfcdb7b5b3287e3a66497c04b0d72. Hashes calculados de contenido UTF8 releído; no hashes originales R07-C reverificados. |
| AUD-164 | Fuentes | DATA311–322 consultadas 03-12-2026, D4, sin adquisición datos ni tarifas productivas. |
| AUD-165 | Gate y dictamen | APTO CON RESERVAS PARA REVISIÓN HUMANA, no aceptación; no producción, no app, R08 sólo autorización expresa. |

## R08 — gobierno de IA y seguridad, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-166 | Autorización contextual «puedes seguir» | Interpretada exclusivamente R08; no aceptar R07-D ni abrir R09. Baseline 2e197d4ef4a458d3da9416cc1b6e1d8e22dcd666. |
| AUD-167 | Vigencia de marcos | AI RMF1.0 en revisión, SP800-61r3 final, SR26-2 sustituye SR11-7/21-8, AML E2026 borrador, ISO resúmenes; no afirmar cumplimiento ni aplicación legal. DATA323–340. |
| AUD-168 | Governance register | 26 controles/22 riesgos/13 P0 de impacto crítico, ratings D6, residual D7; roles y gates candidatos, no autoridad productiva. |
| AUD-169 | RBAC | 576 combinaciones fixture,52 allow/524 deny, cero cross-tenant/efecto financiero; contraste independiente exacto, no RLS/auth real. |
| AUD-170 | MCP, RAG, injection | Claims/solicitudes y citas simuladas; no LLM/embeddings/vector DB/MCP/OAuth/PKCE real, ni pentest. R07-C original no verificado; 12/13 histórico intacto. |
| AUD-171 | GOV-DEF-01 | V1 monitor ante fuga con cohorte pequeña devolvía HOLD_INSUFFICIENT; V1.1 caso compuesto DISABLE. Telemetría inválida HOLD; thresholds D6. |
| AUD-172 | GOV-DEF-02/03 | V1 filtro post-ranking suministrado, log tenant no ligado y flag HITL sin consumo; V1.1 pre-scorer, identidad y uso único local. No atomicidad/persistencia/concurrencia, no sustituir V1 original. |
| AUD-173 | Incidentes y continuidad | Tabletop 85/12 min contra objetivo120/15, estados/reconciliación sintética; no restore o RTO/RPO real. |
| AUD-174 | Model cards | Tres fichas de modelos/sistema + datasheet fixture, no modelos aprobados; R07-B drift, R07-D y R07-C reservas. |
| AUD-175 | Economía | FOI-GOV-ECON-001 5 escenarios D6, base VAN24,366M sin beneficio −4,545M; umbral4,716433bps, no causalidad, salario0, no doble conteo. |
| AUD-176 | QA/trace | 135/135 V1,33/33 auditoría V1.1,10/10 mapa =178 checks de alcance limitado incluidos defectos observados. 184/21/109 IDs preservados,0 KPI nuevos ejecutados; reproducción V8 y readback de ambos cuerpos coincide. |
| AUD-177 | Archivo | lab 2b9d1f7fe6864e33d970d579e901b002a5973335, auditoría f33b75b9f066fabdcfcee2a886359ee3be3f0371, informe d065c335f96b7c1e85f14a72c4a3cfd049e0e480, manifiesto aaba5e587b38110e69ed2e8202c2d9e7adfaf539; SHA256 manifiesto 7a5f9d6b0f6e0a0a007dc55245ffbeffc60cfbd7e0084cf9732d9d2b86825eae. |
| AUD-178 | Dictamen | APTO CON RESERVAS PARA REVISIÓN HUMANA; gate producción BLOCK, sin certificación, no aceptación; R09 sólo autorización expresa. |

## R09 — regulación financiera, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-179 | Autorización contextual «puedes seguir» | Limitada R09, baseline 2d1d78a105b2c08dbe6e6d0bdffd4bfdc914b669; no aceptación R08 ni R10. |
| AUD-180 | Chile Ley19.983 | 30 días desde recepción con excepciones; 8 días reclamo, cesión/notificación y exigibilidad separadas; publicación no cesión. Calendario fixture no oficial. |
| AUD-181 | Perímetro y SFA | Ley21.521/NCG502 actividad real; NCG514 actualizada entrada 03-07-2027, gradual; preregistro no autorización. RPETC API no ejecutada. |
| AUD-182 | Privacidad y AML Chile | Ley21.719 desde 01-12-2026, base/decisión/EIPD; factoring UAF, Circular62; Ley21.663 sujeto/trigger, OIV distinto. No reporte real ni análisis de empresa. |
| AUD-183 | México | LGTOC, RUG y aviso/mandato distintos, LGOAAC/SOFOM, LRITF, LFPIORPI, LFPDPPP y CFDI; SAT/Banxico PDF capturas fallidas, revisión de detalle y transitorios pendiente. |
| AUD-184 | Brasil | Duplicata escritural vs fiscal, fase verificable, factoring/COAF frente a SCD/SEP, LGPD/ANPD; no licencia ni status operativo certificado. |
| AUD-185 | Registro y trazabilidad | 25 temas de revisión (12 CL/7 MX/6 BR) +2 políticas FOI; 184/21/109 crosswalk por controles, cero KPI nuevos, aplicabilidad/producción pendientes. |
| AUD-186 | REG-DEF-01 | Fondeo 2d truncado 5.226,66, V1.1 redondeo 5.226,67 CLP; no tasa legal inferida. |
| AUD-187 | REG-DEF-02 | Señal AML desconocida V1 podía parecer completa; V1.1 HOLD/escala positivo, PEP no rechazo automático. |
| AUD-188 | REG-DEF-03/04 | Base licitud explícita, México transitorios revisión; estado registral booleano no prueba real; exige fixture documental y revisión humana. |
| AUD-189 | QA | 126/126 V1,35/35 V1.1,10/10 mapa=171 checks limitados incluyendo defectos; V8 readback exacto, no Node CLI ni API/registro/calendario real. |
| AUD-190 | Archivo | informe 736d338e9f32e6a0aafe49eebec36c35abf74ba8, auditoría 26da81c36439c9647e337a89ac08636c8d182bf3, manifiesto ec22eb3e969177e85c2663878a51d1a5e3f5efe3; SHA256 manifiesto f91717ae8815cd7dbbe1e81be17f0235617131bbea726f5e9779064fb896d067. |
| AUD-191 | Dictamen | APTO CON RESERVAS PARA REVISIÓN HUMANA DE INVESTIGACIÓN; DATA341–369, no dictamen legal/certificación, gate BLOCK; R10 sólo autorización expresa. |

## R10 — estrategia y transformación, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-192 | Autorización contextual «puedes seguir» | Exclusivamente R10, baseline d3c27cb35dec9b0ac85ceb6777a361766537803e; no aceptar R09 ni abrir R11. |
| AUD-193 | Marcos | DATA370–383, BCBS/IFC contexto, BSC/Kotter/OKR/RICE/WSJF/Scrum2020/Kanban2025/DORA5/Green Book2026 y evaluación; sin aplicación legal automática ni datos empresa. |
| AUD-194 | Portfolio y OKR | 9 iniciativas ficticias, 4 objetivos,12 KR,4 beneficios; targets D6, baseline/actual N/D, no MVP. I08 veto aunque RICE4800; I06/I07 evidencia pendiente. |
| AUD-195 | Priorización y flujo | 9 perturbaciones, I03 ganador6/I04 3; 5 calendarios fixture 10/10/8/12/13 semanas, BFS independiente mínimos bajo condiciones; no plazo real ni equipos lanzados. |
| AUD-196 | STR-DEF-01 | V1 claim conflictivo incluido 120k; V1.1 cuarentena de B01/B02/B09, total ficticio210k→90k, no beneficio real, solapamiento parcial requiere conciliación humana. |
| AUD-197 | STR-DEF-02 | V1 telemetría no valida contadores/ausencia; V1.1 crítico precede, HOLD por error/telemetría inválida, N/D sin denominador. No producción. |
| AUD-198 | Economía | 6 escenarios D6, VAN base6,722M, 50%−0,987M, demora3m reduce1,848M, cero−8,697M; umbral56,4033%, salario0, no beneficio causal ni TCO completo. |
| AUD-199 | QA y mapa | 54/54 lab,67/67 audit,12/12 mapa =133 checks específicos; 184/21/109 diseño,0 KPI nuevos. V8 reproducido y readback exacto, sin CLI Node separado. |
| AUD-200 | Archivo | informe 8ceb91b9524a84c19b45e39162c407f257968f50, auditoría b7d2620bb35e81e8bb7dc9f74adb192452af2d75, cierre OLA3 80d73cac15685ed097d68dac31f196ae6750469e, manifiesto 12b57cbc83adf7014511d085e5268dfd396394e6, SHA256 manifiesto 36798a797265fbd8b820da0e3241df3aa8e2d3eadbd68d16df38a266d7462605. |
| AUD-201 | Dictamen | APTO CON RESERVAS PARA REVISIÓN HUMANA; OLA3 cierre documental 7/7 informes,6/7 labs consolidados,0/7 aceptación, R07-C parcial. R11 autorización separada; sin MVP/app/infra. |

## R11 — metodología de auditoría de competencias, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-202 | Continuidad autorizada R11 | Baseline 276bc91cf6bf130bb06b6174f4356b4ea1d0ebd9; no aceptar R10 ni abrir R12. |
| AUD-203 | Privacidad | Evaluación individual fuera del repo público; solo rúbrica, referencias y fixtures genéricos. Sin CV, datos personales, puntuaciones ni evidencias privadas publicadas. |
| AUD-204 | Escala 0–4 | No atribuir autoría de IA/equipo o autonomía por autorreporte. Evidencia revisada, atribución, prueba inédita, defensa, ayuda declarada y revisión independiente. DATA384–392. |
| AUD-205 | Banco | 12 competencias,9 perfiles,10 ejercicios, rúbrica propuesta 40/25/20/15, umbral80 y veto crítico; no estándar de selección laboral ni validación psicométrica. |
| AUD-206 | Referencias ejecutadas | 37/37 checks JS V8 (finanzas, operaciones, métricas, política y rúbrica); 6/6 SQL SQLite en memoria ejecutado dos veces; fuente y salida SHA256 idénticos a readback. No PostgreSQL/RLS, Excel/BI nativos, ML ni examen personal. |
| AUD-207 | Auditoría V1.1 | 14/14 tests de evidencia previa, atribución, critical unknown y asistencia; conservar V1.0. Total57 checks del instrumento, 0 respuestas personales evaluadas en laboratorio. Reejecución V8 y readback exactos. |
| AUD-208 | Archivo | informe d849b527796a66182964a1adb994bb80e41ec5fa, auditoría 311c11b19299042140eeffaea5ea83aed700469c, manifest 4ef15aa40c9651df9e6eca7c1a1156eab399e008; SHA256 manifiesto 589840a4263254fd6a13b45dd61e46abc4b271285976493ea7d24505a2c8f4a7. |
| AUD-209 | Dictamen | Metodología apta con reservas para revisión humana; evaluación individual preliminar, práctica/defensa pendientes, NO certificación ni aceptación. R12 solo autorización expresa; no app/MVP. |

## R12 — adquisición y auditoría efectiva, 2026-12-03
| ID | Observación | Acción |
|---|---|---|
| AUD-210 | Continuidad contextual «Sigue» | R12 exclusivamente, baseline 4fac7287ae057a32d5b99c2433f9c494069fa552; evaluación individual R11 pendiente, no aceptar ni abrir R13. |
| AUD-211 | Original UCI inaccesible | Curl DNS, web binarios y transferencia fallaron; 5 ARFF y CSV externos recuperados completos por GitHub fijo. No declarar descarga original. Primer intento profiler const falló antes publicación y corregido. |
| AUD-212 | Polish bankruptcy | 43.405 observaciones de cinco horizontes, 2.091 positivos, 64 features+class, 23.438 filas/41.322 celdas faltantes,401 repetidas normalizadas, 0 conflictos dentro de archivo. No entidades únicas, no juntar horizontes; falta fecha/ID y validación temporal/entidad. |
| AUD-213 | Integridad copias | 21.319.380 bytes ARFF, 5/5 blobs/tamaños iguales segundo árbol; SHA256 de archivos observados, no prueba de identidad con UCI. Original CC BY4.0, preservar atribución y no raw. |
| AUD-214 | UCI350 | CSV 30.000/25 campos, 6.636 positivos, 35 repeticiones sin ID incl label,21 grupos de features con etiquetas distintas, códigos educación345/matrimonio54 fuera documentados; 2.862.995 bytes, no equivalencia XLS. Privacidad/benchmark consumidor, no score. |
| AUD-215 | BPI y OCEL | Catálogos 2017/2019/oferta/OCEL2, 4TU/Figshare bloqueados; no archivos/hashes/PM4Py, licencias reportadas por tercero no primarias. R04-C reserva vigente. |
| AUD-216 | ChileCompra/BCCh/CMF API | Catálogo y condiciones, sin archivo 7z ni API/tickets/token. ChileCompra advierte montos/monedas, BDE expectativas no TPM real, registro y vintages; no redistribución de raw. |
| AUD-217 | CMF extracto | Hechos anuales Eurocapital consolidado2024/25 miles CLP de HTML, 5 identidades por año, ingresos +10,5006%, utilidad +5,2163%; no XBRL/PDF/segmento/PD ni empresa FOI. PDF intermedio capturas fallidas, no utilizado para extracto. |
| AUD-218 | Registro/mapa | 13 rutas con estado acceso/permiso/calidad; 184/21/109 referencias de diseño,0 KPI nuevos FOI medidos. Baseline financiero sin cambio, no nueva estimación causal o entrenamiento. |
| AUD-219 | QA | 60 ARFF+12 CSV+28 auditoría+10 mapa=110/110 checks específicos; readback adicional 7/7 archivado (6 perfiles y audit, reejecución V8), total117/117. No Node CLI independiente, fuente primaria o certificación. |
| AUD-220 | Archivo | informe cd4985152c1e6130663b982b2bc910a088c23b41, perfiles 1a55beb8d9d0a76217148f3701ae2313ef147c43 y bb0d6c52de0926ef31dd9598215c1cb4debf60d6, readback d96b15ad1e7408542d381f47424d71e96132ed6c, manifest 5089f2f2430770f52b612035b25127a27cda349a, SHA256 manifest 6fd19d4c579d7819075f71987a913c4035b28e74a3d6d27a9cbcca27e9d5ce5d. |
| AUD-221 | Dictamen | PARCIAL AUDITADA / APTA CON RESERVAS PARA REVISIÓN HUMANA, no cierre pleno de adquisición, no aceptación; DATA393–406, R13 sólo autorización explícita con reservas. OLA5/6 bloqueadas. |

## R13 / transición — AUD222–231 (2026-12-04)
| ID | Hallazgo | Estado |
|---|---|---|
| AUD-222 | Autorización contextual | R13 limitado, reservas R12; no aceptación |
| AUD-223 | Oportunidades | 9 + M00, vetos independientes M04/M08/M09 |
| AUD-224 | Puntuación | 9 criterios, 24 perfiles; M01 23/24, subjetivo no MCDA formal |
| AUD-225 | Economía | 3×8 casos D6, VAN/ROI/payback/umbral, salario0, sin causalidad ni cotización |
| AUD-226 | Baseline | A1/A2, MC1, PL, TDABC preservados |
| AUD-227 | QA previo | 73/73 modelo +10/10 traza V8, 184/21/109/13, 32/11/30 candidatos, no nuevo KPI implementado |
| AUD-228 | Relectura independiente | commit fc73870c69518865d9cdd6154f41960744532c0a, 6/6 SHA256, manifiesto d284b7a171939bdf6cc8993224c0885172ea3582c637cb67a70fe50c1603423d, recálculo 24/24 ranking y 24/24 económico, CLI no probado |
| AUD-229 | Fuentes | IFC/OECD/HMT/MCDA HTML comprobadas 2026-12-04, no cifra OECD ni conformidad Green Book; DATA407–410 |
| AUD-230 | Cierre | R13 apta con reservas, 28/28 presencia, 25/28 consolidación convencional, 0 aceptación expresa; M01 propuesta |
| AUD-231 | Plan OLA5 | PE-00 + 8 PE +24 SA preparados; T0 lectura elegible, G50 pendiente; sin despacho, Figma escritura, app, provisión, operaciones o despliegue |
