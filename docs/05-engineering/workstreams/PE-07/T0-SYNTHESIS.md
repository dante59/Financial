# FOI-PE-07-T0 — Independent Assurance & Security
V0.1 candidata · 2026-12-04 · PE-07 → PE-00 · issue #8 · CLAIM 7416311675.
BASE_SHA 187fcc4ea6dc274d2a9870cc0c02aff51816befd. G50 OWNER_ACCEPTED, G51 IN_PREPARATION; dictamen final BLOCKED. Revisión documental temprana, no aceptación, certificación, ejecución de pruebas ni código.

## 1. Alcance y fuentes fijadas
M01 Exceptions to Margin, factoring Chile D6 versionado/D5 derivado, tres vistas, 32 KPI/11 familias/30 nodos candidatos (no cobertura implementada). D2/D4 referencia, D7 desconocido. READ/CALC/DRAFT sintéticos exclusivamente; sin SIDE_EFFECT, ML/LLM/MCP real, datos privados, microdatos externos, Figma escritura, proveedor, infraestructura o Codex. G50 sólo autoriza documentación y no acepta investigaciones retrospectivamente. Fuentes leídas en BASE_SHA: docs/00-governance/STATE.md (v0.21.0 + addendum), FOI-RESEARCH-MASTER-002.md; docs/05-engineering/AGENT-REGISTER.json, FOI-OLA05-PLAN.md; docs/02-financial-models/BASELINE.md; docs/01-research/ola-04/R13-AUDIT.md, mvp-lab/README.md y TRACE-MAP.json; docs/01-research/ola-03/governance-lab/CONTROL-RISK-REGISTER.json (controles C03/04/05/10/11/12/13/15 como antecedentes). R04–R06 y R07-A/D/R08/R09 se reutilizan por baseline/STATE, no reejecutados ni revisión integral. G50 https://github.com/dante59/Financial/issues/1#issuecomment-7415938881; PR #10 SHA 7ce7aab0b614d30c0b9920fb41319dfb4949b3fd, PE-00-G50-LAUNCH.md y DISPATCH-REGISTER.json. STATE histórico no prevalece sobre autorización explícita.

## 2. Ledger de insumos y revisión independiente temprana
| Fuente | SHA exacto / estado al corte | Observación / cierre requerido |
|---|---|---|
| SA-PE-01 #11 | ba27110735766f10b4275a851494bde2893200db | J01–08, AC-J01–09: conservar hipótesis D7, separación de rol y caso; IDs no prueban semántica. |
| SA-PE-02 #12 | c65250899df66831dae6681ac21f55c28141df0d | SA02-R01–12 revisados como candidatos; reconciliar con JTBD y PRD final. R01 debe distinguir conteo de cierres de tasa OPS-03; R06 no confundir neto con discrepancias brutas. |
| SA-PE-04 #13 | 75110404fa2418f134d0a1042132b81e9f52c6eb | MC1/MC2/TDABC/PL coherentes con referencias; política de redondeo y asignación requiere decisión de dominio y prueba. |
| PE-02 #14 | be30fdaf027044c95d262f1f44c655d7c597d5c1 | Borrador 32 KPI; FIN-03/06 devengo no sustituible por contrato esperado; R13 selección no demuestra disponibilidad de campos. |
| PE-01 #2 | CLAIMED al corte inicial | PRD final, IDs y criterios pendientes; ruta PE-01/T0-SYNTHESIS.md. |
| PE-03 #4 | sin retorno de síntesis al corte inicial | ER, fixture D6, lineage, calidad y RLS candidato; ruta PE-03/T0-SYNTHESIS.md. |
| PE-04 #5 | WAITING_DEPENDENCIES | flujos, estados, accesibilidad, ruta PE-04/T0-SYNTHESIS.md. |
| PE-05 #6 | WAITING_DEPENDENCIES | ADR, API, motor, autorización y errores; ruta PE-05/T0-SYNTHESIS.md. |
| PE-06 #7 | WAITING_DEPENDENCIES | contrato UI y exportaciones; ruta PE-06/T0-SYNTHESIS.md. |
| SA-PE-19 #8 | CLAIMED 7416315159 | oráculos y tolerancias, ruta PE-07/SA-PE-19/T0.md. |
| SA-PE-20 #8 | sin retorno verificado | threat model y controles, ruta PE-07/SA-PE-20/T0.md. |
| SA-PE-21 #8 | NEXT_AFTER_INITIAL_INPUTS | matriz requisito→test, ruta PE-07/SA-PE-21/T0.md. |
Rutas de síntesis relativas a docs/05-engineering/workstreams/. PR #11–14 documentos recuperados por SHA, no merge. Reconsultar retornos al siguiente corte; no tratar CLAIM como entrega ni congelar por ausencia. No editar documentos de otros roles.

## 3. Estrategia de pruebas y oráculos independientes candidatos
Todos los tests siguientes son diseños NOT_RUN. Esperados de referencia históricos o deducciones aritméticas documentales; no software. Cada test debe fijar requisito, KPI, entidad/grano, fixture/hash, fórmula/versión, tenant/escenario/corte/moneda, precondición, esperado independiente, observado, tolerancia y evidencia; resultado PASS/FAIL/BLOCKED/NOT_RUN. N/D con motivo no cero. El oráculo no puede llamar la función bajo prueba. Valores monetarios exactos en escala contractual; tolerancia propuesta VAN 0,01 CLP y ROI como ratio 1e-10 (R13), no tolerancia para identidad, aislamiento ni fuga. CLP entero sólo display candidato; PE-02 debe congelar redondeo, empates y residuales antes de implementación.
| Test | Requisito candidato | Esperado / adversarial | Responsable de contrato |
|---|---|---|---|
| F01 | R03/R08, J04 | 200000−78400−40000−12000=69600 CLP MC1; nominal10M no ingreso; EL no caja; interés sin principal | PE-02/05; SA-19 |
| F02 | R08/J03 | 4,8M/24000=200/min; 800×12+200×30=15600; 3,12M+1,68M=4,8M; MC2 agregado66,48M−1,68M−30M=34,8M; duplicar costo debe fallar | PE-02/05 |
| F03 | R03/J04 | 2 días de deuda vigente añade 5226,67 CLP redondeado; espera prefondeo no añade interés automáticamente; contractual/devengo/caja separados | PE-02 |
| F04 | R09/J05 | A1/A2 VAN 6865138,675488/6418861,368927; M01 1562873,57 vs −8074291,93 cero beneficio; umbral83,7828125%; no sumar alternativas, salario0, payback N/D sin cruce | PE-02/05 |
| F05 | R06/J06 | cobro único14M=13,5M+0,5M; derechos15M=13,5M+1,5M; join24M inválido; revertir/reaplicar no crea flujo bancario; neto0/bruto2,02M en fixture independiente no conciliación exitosa | PE-02/03 |
| O01 | R01/J01 | B0 40+1000−960−20=60; reapertura entra una vez; evento duplicado no caso; cortes no sumables | PE-02/03 |
| O02 | R02/J02 | SLA due cohort incluye abiertos vencidos, no abiertos aún no exigibles; 180 corridos vs 60 prácticos incompatibles; P50/P90 recalcular desde vector, no promediar percentiles | PE-02/03 |
| O03 | R04/R05 | rechazo legítimo no defecto; rework por caso único; orden precedencia inválido alerta crítica y no autorización; evento tardío versión nueva sin retroautorizar | PE-02/03 |
| D01 | R07/R10 | retransmisión idéntica idempotente, misma clave payload distinto cuarentena; FK rota/denominador vacío bloquea o N/D; lineage por versión | PE-03 |
| D02 | R10/J08 | cambiar corte/tenant/escenario no mezcla totales; permutar filas conserva suma, particionar y recomponer sólo granos aditivos; duplicar relación no altera monto único | PE-03/05 |
| S01 | R11/J08 | dos tenants D6 y roles diferentes, ID directo ajeno, filtros, búsqueda, export, caché, logs: denegar antes de retrieval; cero bytes/metadata ajena | PE-03/05/06; SA-20 |
| S02 | R11 | identidad expirado/revocado, rol alterado, request manipulado y acción desconocida: deny default; sin endpoints de pagos/crédito/cesión/cobranza/real writes | PE-05 |
| S03 | R10/R12 | export mínimo D6, mismo contexto y versión; sin secretos; contenido CSV fórmula no ejecutable si formato elegido; error no filtra IDs ni datos | PE-05/06 |
| S04 | R11 | dos sesiones PG reales autorizadas futuras, RLS y rol no privilegiado, pool reuse, concurrencia/idempotencia y colisión; no usar SQLite como evidencia equivalente | PE-03/05 |
| U01 | R05/R10/J08 | V1→V2→V3 conserva contexto, error/empty/N/D/obsoleto distintos; evidencia legible, keyboard/focus/contraste/etiquetas; sin acciones reales | PE-04/06; SA-21 |
| U02 | R09 | simulación no muta baseline, mismo input/versión mismo output, no resultado viejo tras cambiar supuesto; límites numéricos y unidad visibles | PE-05/06 |
| I01 | transversal | trace 32/11/30 candidatos, requisito→KPI→dato→API→UI→test o justificación explícita defer; comparar IDs y semántica, no sólo conteos | PE-01..06/SA-21 |
| I02 | transversal | reproducibilidad fixture/hash, regresión, build local y pruebas futuras por SHA; evidencia independiente, defectos y rollback/restore no simulados como reales | PE-08/07 |

## 4. Matriz de riesgo y control / threat model preliminar
Activos: contexto tenant/rol, fixture versionado, fórmula y evidencia, resultados y exportación, identidad/secreto. Límites de confianza: usuario/UI no confiable → autorización servidor → consulta DB/fixture con filtro y RLS futuro → motor determinístico → UI/export/log; ningún cliente decide tenant ni autorización. Amenazas: manipular identidad/ID, contaminación de caché, acceso directo, modificación de supuestos, duplicación eventos/movimientos, exfiltración por errores/export/log, falsificación de evidencia y ampliación de alcance. Sin arquitectura definitiva; residual D7, no puntuación probabilística.
| Riesgo | Prioridad candidata | Control / prueba | Dueño |
|---|---|---|---|
| RSK01 fuga cross-tenant por ID, filtro, caché o export | P0 | C03/04/05, deny antes de retrieval, namespace y autorización servidor; S01/S04 | PE-03/05/06 |
| RSK02 efectos financieros reales o permiso indebido | P0 | C10 allowlist READ/CALC/DRAFT, sin rutas de acción; S02 | PE-05 |
| RSK03 pérdida integridad monetaria por float, join, moneda, redondeo | P0 | C11, F01–05, D02; decimal y reconciliación | PE-02/03/05 |
| RSK04 datos privados, secretos o datos sin licencia | P0 | C04/12/13, D6 único, minimización y revisión de repo/export/log; S03 | PE-03/05/08 |
| RSK05 N/D tratado como cero, evidencia fabricada o cifras obsoletas | P0 cuando afecta decisión | C12/15, D01/U01/U02; bloqueo de resultado afectado | PE-03/06 |
| RSK06 bypass RLS, carrera o doble aplicación | P0 | S04, constraints y transacción futuras; pruebas dos sesiones reales | PE-03/05 |
| RSK07 falsa inferencia de ahorro/beneficio, devengo o cumplimiento | P0 si decisión material | F02–04, etiquetas D6/D7, sin causalidad ni NIIF/legal certificado | PE-01/02/04 |
| RSK08 accesibilidad y estados confusos | P1, P0 si induce acción/interpretación crítica | U01, teclado, foco, estados no sólo color | PE-04/06 |
| RSK09 trazabilidad incompleta y regresión | P1, P0 si monto/autoridad sin evidencia | I01/I02, hashes y revisión independiente | PE-01..08 |
| RSK10 disponibilidad/restore/proveedor no probado | P1 local / veto producción | I02, restore real futuro; no infraestructura ahora | PE-08 |
P0: daño crítico a aislamiento, integridad, privacidad o alcance, veto sin compensación por ROI; P1: funcionalidad o evidencia material, bloquea gate aplicable salvo decisión explícita conforme contrato, nunca waiver implícito; P2: mejora no crítica documentada. Clasificación propuesta, no riesgo observado en aplicación.

## 5. Hallazgos y acciones a reconciliar
QA-GAP-01 (P0 candidato, PE-02/03): KPI FIN-03 y FIN-06 son devengados por catálogo, mientras PL-MASTER contiene ingreso contractual esperado/fondeo de referencia; fixture debe contener política y asientos sintéticos o marcar N/D; no usar mismo valor automáticamente. QA-GAP-02 (P1, PE-01/02): R01 habla conteos, OPS-03 casos/día; definir período/días prácticos y mostrar conteo separado. QA-GAP-03 (P0, PE-02/03): TEC-20 abs(total fuente−total destino) puede ser cero con partidas compensadas; preservar KPI canónico y evidencia bruta por movimiento como diagnóstico distinto, no redefinir KPI ni agregarlo sin decisión. QA-GAP-04 (P0, PE-02/05): redondeo y asignación de residuales sin freeze; especificar fronteras cálculo/display, empates, escala y test exacto. QA-GAP-05 (P0, PE-03/05/06): autorización pre-retrieval y no SIDE_EFFECT requieren contrato de identidad/objeto/escenario/caché/export, pruebas negativas; diseño no prueba. QA-GAP-06 (P1, PE-01/04/06): IDs candidatos 32/11/30 no garantizan denominador, semántica o UX; cobertura final por requisito y evidencia. QA-GAP-07 (P1, PE-00/07): retorno SA-19/20/21 pendiente y seis contratos no congelados; no dictamen final. Son riesgos/gaps documentales, no defectos runtime comprobados. Revisión formal posterior por PE-00 y propietarios de contratos.

## 6. Gates y dictamen
G51: BLOCKED para recomendación de freeze PE-07 hasta PRD/JTBD/historias, fórmula/grano, flujo UX, fixture D6 y trazas, threat model P0, reconciliación de gaps y lectura SA-19/20/21; PE-00 conserva IN_PREPARATION. G52: contratos técnicos, test plan y autorización separada de programación; G53: vertical slice reproducible; G54: tres vistas, unit/integration/E2E/financial/security/a11y, PG real cuando factible o BLOCKED, cero P0/P1 abiertos según autoridad; G55: readiness con plan rollback/restore, no autorización OLA6. No sumar checks históricos como test de app. R13 73+10 históricos, auditoría 24+24 y 6 hashes; R08 178 checks aislados, no seguridad productiva. Mantener originales OLA1/DATA001–049, R07-C original 12/13, R11 práctica privada, R12 adquisición/licencias/BPI/ChileCompra, PG/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py, seguridad/restore/proveedores, revisión jurídica y demanda/causalidad/beneficio D7; veto producción.
Dictamen provisional: estrategia y revisión temprana candidata para revisión externa; no PASS de G51, no autoaceptación. Decisiones propuestas: IDs F/O/D/S/U/I, RSK y GAP, clasificación y tolerancias; requieren reconciliación. Sin preguntas bloqueantes al propietario para borrador. NEXT: PE-00 recibe PR DRAFT; SA-19/20 entregan y SA-21 consume insumos según cola; PE-07 lee SHA de retornos, actualiza este mismo documento y PR, reevalúa gaps y emite dictamen independiente sólo con evidencia. No merge/main/código/Figma/Codex/infra/operaciones/datos privados.
