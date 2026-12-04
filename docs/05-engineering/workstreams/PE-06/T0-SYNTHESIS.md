# FOI-PE-06-T0 — Síntesis frontend de M01

**V0.1-CANDIDATE · 2026-12-04 · PE-06 → PE-00 · [issue #7][area].**

BASE_SHA: `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Rama exclusiva: `draft/ola5-pe-06-t0`. Único archivo: `docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md`. [CLAIM verificado][claim].

**Propuesta única:** tres vistas con contexto compartido, adaptadores de autoridad/API y presentación fiel al motor PE05; ninguna fórmula monetaria en UI. Esta síntesis integra SA16/17/18 para revisión documental. **G51 IN_PREPARATION; freeze pendiente del propietario. G52–G55/OLA6 BLOCKED.** Todos los criterios y tests de aplicación: **NOT_RUN; observed=NOT_RUN**.

## 1. Mandato, insumos y precedencia

[G50][g50] y [DISPATCH-002][dispatch] autorizan sólo Markdown/PR DRAFT. M01 conserva factoring Chile, D6 sintético/D5 derivado, tres vistas y 32 KPI/11 familias/30 nodos candidatos. Login es transversal y EVID es interno. No aplicación, componentes implementados, configuración, dependencias, tests/fixtures, Figma, infraestructura, operaciones financieras ni datos privados. No main, merge, force-push o aceptación retrospectiva de R13.

| Fuente candidata / PR | Commit consumido | Aporte |
|---|---|---|
| [SA16 #35][S16] | 466095380bb067c5333bedaadef3e27684707697 | Fundación, memoria, navegación y admisión |
| [SA17 #36][S17] | 3c8451a46eebd5ed123873276a403c0cb9c5c0f9 | V1/V2, poblaciones y traza CT17 |
| [SA18 #37][S18] | db9820768c3fc36e4eab241b35f94610b572eaae | V3 y EXP18-0.1 |
| [PE01 #28][P01] | c9ed1788c33a2380c5b5e138da413b8d64af17ce | Catorce Must y aceptación AC03 |
| [PE04 #33][P04] | 959711844d7b8a24c20ac22acdd38eb014ea4bf4 | UX04, estados y accesibilidad |
| [PE05 #34][P05] | 801aecd5c98b882d6c900bdb2eb008319999cb00 | Vía única, API, motor y errores |
| [PE02 #14][P02] | 543f56ca3d5214436e39db636408c746151558c3 | Semántica financiera/operacional |
| [PE03 #18][P03] | b036587230f2849c8136b0749e102bf3559c11ee | Contexto, granos, CORE y publicación |
| [SA15 #31 corregido][S15] | 3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa | ENG15, NUM15/PAR15 y reversos |
| [SA19 #16 revisado][S19] | 2bdc658a1c43a77405c6e576544c6d3064a32142 | §13, cierre REV19-02 |
| [SA20 #26 revisado][S20] | cf07086210e9b76d088159343c4922bba18fd3a2 | §12, autoridad y límites |
| [SA14 #29][S14] | 9eb9099654031bceacf83d302a08360a1104d799 | API14/AUTH14 y cursores |
| [SA11 #30][S11] | af544dbc7c40d13e8f2a95d19d6fa24370b40676 | C11-01–12 |
| [SA12 #24][S12] | 1995c205155420a1b1faede323c1f89b09288d53 | A12-01–18 y evidencia |

SA16/17/18 se leyeron íntegros; PE04/05 y secciones pertinentes de los demás inputs sustentan la integración. Se consultaron HEAD, maestro/área, AGENTS, FOI V2.1, STATE final, AGENT-REGISTER/PLAN/LAUNCH y continuidad relevante al BASE. No se reejecutaron investigaciones/labs.

**Supersesiones explícitas:** PE05 ya satisface la entrega que PE04 rotulaba PENDING_RETURN; falta revisión integrada, no el documento. SA15 corregido reemplaza el pin anterior usado por PE04/05/SA16 para ALLOC15: final tras parciales niega sólo remanente por hoja, sin nueva capacidad por reaplicación. SA19 §13 cierra REV19-02 **CLOSED_DOCUMENTARY**; ENG15-Q12 sigue NOT_RUN. SA20 §12 sustituye su recomendación histórica Data API: B01/B02 **RESUELTO_DOC_G51**, B04 **OPEN_G52**. Esos dictámenes no revisaron retroactivamente SA16/17/18 ni esta síntesis. SA21/PE07 deben consumir el SHA final. Los snapshots originales se preservan.

## 2. Decisiones y límites de integración

Todas las decisiones PE06-D01–07 son recomendaciones pendientes de revisión y ratificación; describen comportamiento futuro.

**PE06-D01 — Una experiencia de tres vistas.** V1 resume backlog/SLA/margen esperado; V2 explica caso/eventos/excepciones/conciliación y evidencia; V3 permite supuestos/cálculo/comparación/export. Orden común: contexto → aviso material → resultado → población → evidencia. Perspectivas BizOps/finanzas/auditoría no conceden permisos. No pantalla de aprobación ni acción para pagar, resolver, contabilizar o modificar hechos. [P04 §§2–4][P04]

**PE06-D02 — Fronteras explícitas.** Un coordinador de sesión/contexto y coordinadores de vista intercambian datos tipados e intenciones con adaptadores. C11 sólo representa; API autoriza y PE05 conserva el motor puro. La única vía de negocio propuesta es Worker→PostgreSQL con rol mínimo; Data API de negocio cerrada, sin fallback. Auth tiene adaptador separado; UI nunca contiene credencial DB ni interpreta un JWT como autoridad suficiente. [P05 §§2–4][P05]

| Módulo conceptual | Entrada/salida y consumidor | Límite |
|---|---|---|
| Sesión/contexto | Identidad, generaciones, ámbito efectivo y versiones → todas las vistas | No crea principal/grants ni omite reautorización |
| Auth | Login/refresh coordinado/logout → sesión neutra o verificada | Sin persistencia ni credenciales en negocio |
| API | Intención cerrada, envelope/error/cursor → coordinadores | Valida representación; no fórmula o coerción silenciosa |
| V1/V2 | R01–08 → C11-01–07/10/11 | Filtros, selección y evidencia; sin reconstruir totales desde filas |
| V3 | R09/D01/C01 → C11-07–11 | Baseline, DRAFT y resultado por revisión; sin cálculo financiero local |
| Export | E01 → C11-12 | Solicitud mínima/descarga completa; cliente no aporta resultado autoritativo |

Dinero y ratios se transportan como strings decimales exactos con moneda/escala/unidad. No conversión a Number con pérdida, sumas de textos formateados, redondeo para cuadrar ni segunda fórmula monetaria en UI. Se preservan signo, grano y precisión contractual; resumen/tabla equivalente muestran el valor íntegro. Deltas, cohortes y percentiles llegan del productor competente. [S11 §§4–5][S11] [S15 §§2–3][S15]

**PE06-D03 — Stack sin selección implícita.** React/TypeScript/Vite son candidatos sujetos a ADR con alternativa, simplicidad, accesibilidad, estado/cancelación y reproducibilidad. Router, estado, tablas, gráficos, decimal y SDK no se eligen por defecto. Pins, lockfiles y compatibilidad siguen UNKNOWN/UNPINNED para G52; no se inventan versiones.

## 3. Estado, navegación y autoridad

**PE06-D04 — Estado por ejes.** Separar sesión/autoridad, contexto/publicación, transporte, calidad de medida y revisión del DRAFT/resultado. READY en un eje no habilita los demás. Contexto conserva tenant/escenario/dataset/partición/manifest; cortes efectivo/conocimiento, as-known/restated, ventana; esquema/modelo/fórmula/política/calendario/reloj y revisiones. Cada medida añade unidad/moneda/escala, grano, población/cobertura y numerador/denominador. [P03 §3.2][P03] [S16 §§3–4][S16]

| Evento/estado | Regla integrada |
|---|---|
| Editar filtros / Aplicar | Valores editados separados de chips aplicados. Aplicar crea generación y retira selección/página incompatibles; jamás cifra vieja bajo etiqueta nueva |
| V1→V2→Volver / EVID | Conservar origen, consulta/orden/cursor/fila en memoria compatible; revalidar. Foco al disparador o encabezado si desapareció; sin elegir otro caso silenciosamente |
| Paginación/publicación | Manifest y fingerprint fijos, orden total y cursor opaco contextual. Cada página reautoriza; expiración/loop/conflicto reinicia explícitamente. Página/fin de cursor no prueban cobertura global |
| Cero / EMPTY / N/D / N/A | Cero válido exige contexto; EMPTY es consulta cubierta vacía; N/D lleva motivo; N/A regla explícita. No son estados intercambiables |
| BLOCKED / INCOMPATIBLE | Integridad afectada o versiones no combinables; sin subtotal aparente. Sólo bloques declarados independientes y autorizados pueden permanecer |
| LOADING / CANCELLED / ERROR | Sin cero provisional; foco estable, aviso y recuperación permitida. Cancelar invalida intento y solicita abort; no prueba cese upstream |
| STALE / DIRTY | Contexto original autorizado frente a edición pendiente. En V3 la comparación calculada se retira; nunca export vigente |
| Autoridad perdida/no verificable | Estado neutro prevalece: retirar datos y descartar respuestas, sin recuperar último contenido protegido |

Tokens access/refresh, DRAFT y caché de negocio sólo en memoria; refresh único coordinado. Recarga/cierre pierde sesión y borrador, requiere nueva autenticación. Aviso previo accesible explica la pérdida, sin prometer interceptar todo cierre. Login futuro local mediante contraseña de identidades ficticias preaprovisionadas; sin signup, correo/OTP/recuperación, OAuth, redirecciones ni cuentas creadas hoy. [P05 §3][P05]

La clave de memoria incluye sesión/generación, contexto, proyección/acción, consulta/orden/cursor, revisión y versiones. No tokens como clave, caché compartida, localStorage/sessionStorage/IndexedDB, negocio en cookies, SSR o service worker. La revisión de autoridad reutilizable queda por fijar; si no es verificable, no hay reutilización positiva. Un digest identifica datos, nunca permisos.

Logout, revocación, suspensión, cambio de identidad/contexto, refresh fallido o autoridad indisponible invalidan intentos y retiran datos protegidos, DRAFT incompatible, DOM/árbol accesible, anuncios pendientes y URLs blob. Ocultación/suspensión o desconexión neutralizan; foco, reconexión, historial/bfcache exigen revalidar antes de presentar. Denegar export sólo conserva lectura cuya autorización independiente siga vigente. Fallo remoto de logout no se anuncia como cierre global. No se recuperan bytes ya entregados ni se promete revocación instantánea. [S20 §§12.3–12.6][S20]

Una respuesta se admite sólo para el intento pendiente y con coincidencia de sesión, generación, intención/proyección, contexto/manifest, revisión, modelo/versiones e input_digest contractual; result_digest corresponde al resultado. Servidor recomputa identidad canónica; cliente contrasta correlación. Éxito o error tardío se descarta: **no “última respuesta gana”**. READ admite como máximo un retry adicional contractual y dentro del presupuesto, con reautorización; validate/CALC/export no tienen retry automático. [S14 §8][S14]

## 4. Lectura financiera y operacional de V1/V2

OPS01 cuenta primeras recepciones; OPS03 cierres válidos por episodio/día práctico y solicitudes únicas auxiliares. Reapertura es reentrada, no llegada nueva; rework dentro de episodio activo tampoco es reapertura. Backlog es stock por pool/snapshot; superposición requiere deduplicación del productor. Flujos usan (t0,t1] y duración/vigencia [inicio,fin). La UI no reconstruye balances. [S17 §3][S17] [P02 §4][P02]

SLA conserva cohorte madura, elegibles, éxitos, inmaduros, censura, no evaluables y cobertura. Cierre en deadline cumple; abierto en deadline es exigible sin éxito, vencido sólo después. Reapertura no reinicia reloj. P50/P90 conservan n/reloj; OPS12 usa población de backlog distinta de OPS11. Políticas CAL/SLA/Q/RECON son D6 candidatas, no calendario legal chileno. Minutos-persona, espera y días prácticos son magnitudes diferentes.

Nominal, ingreso contractual, MC1/MC2 esperados, devengo y caja permanecen distintos. FIN03/06=N/D sin reconocimiento/asientos; esperado no rellena devengo. FPY no se infiere como complemento de rework; tarea correctiva, retransmisión, defecto, evento y vínculo conservan granos. COPQ no se deduce dos veces ni capacidad se presenta como ahorro salarial. Economía de caso exige puente válido; mismo timestamp no acredita precedencia. [P02 §§3–4][P02]

TEC20 neto se muestra junto a bruto de diferencias, partidas, ausencias/conflictos, cobertura y estado; neto cero no acredita conciliación. Bruto de movimientos es otra magnitud. OPS33 usa movimientos únicos exigibles/cubiertos; ausencia de fecha valor/calendario/correspondencia/cobertura produce N/D integral. ACK no resuelve; resolución tardía conserva su condición. No joins que multipliquen dinero, sumas de páginas/snapshots/monedas/alternativas ni promedios de percentiles. [P02 §5.2][P02]

CORE sigue SPEC_ONLY/NOT_MATERIALIZED y sus expected no son observados. H08-PL/APP/RECON/R13/A1/A2 permanecen separados; ningún hash de fixture se fabrica. Los seis casos CORE no explican volumen480/mes ni VAN R13. V2→V3 sin puente compatible ofrece “Abrir ejemplo independiente”, con cambio de contexto explícito. [P03 §§5/8][P03]

## 5. V3 y exportación mínima

**PE06-D05 — Edición libre acotada.** Modelo/esquema autorizado y aprobado fija tipos, unidades, rangos, precisión e interdependencias; roles UI no habilitan resultados. PAR15 permite UNIT-FCT/capacidad y CUSTOM R13 además de presets. Sin esquema válido, edición incompatible; no clamp, default0, fórmula libre o modificación de baseline/hechos. Validación local orienta; D01 y C01 validan nuevamente en servidor. [S15 §4][S15]

R13 conserva actividad esperada racional, sin convertirla en conteo observado entero ni redondearla para validar. N480 ya incluye adopción; cost25 no cambia pL; delay3 mantiene fijo desde mes1 y T24. Costo mensual combinado y descuento son responsabilidad del motor. Comparar exige modelo/moneda/cortes/horizonte/versiones compatibles; cada alternativa mantiene supuestos/origen. No suma de escenarios ni causalidad de beneficio; D7 permanece.

Cada edición incrementa revisión/generación y **retira comparación calculada, árbol accesible, anuncios y export**. Sólo baseline de catálogo aún autorizado puede permanecer rotulado. Descartar restaura supuestos pero exige validar/calcular antes de otra exportación. Secuencia: EDITADA→VALIDADA→CALCULANDO→VIGENTE; errores derivan a INVÁLIDA/INCOMPATIBLE/DENEGADA, cancelación a CANCELADA y cambio de versión a OBSOLETA. Ninguna transición conserva éxito por accidente. [S18 §§2–3][S18]

| Respuesta consolidada | Consecuencia |
|---|---|
| 409 identidad/resultado cambiado | Reconciliar y recalcular; sin resultado/export nuevo |
| 422 límite/campo requerido verificable | Corregir input; sin clamp, truncamiento o parcial |
| 503 precisión no resuelta, retryable=false | Fallo técnico sin cifra utilizable, digest exitoso o export; no N/D financiero |
| 500 invariante inesperada | Error seguro/correlación; no culpar al usuario con422 ni aproximar |
| 200 representación válida con N/D | value=null y motivo específico; sólo otras medidas independientes |

**PE06-D06 — EXP18 cerrado y atómico.** JSON UTF-8 tipado mínimo para V2/V3: esquema/proyección, contexto/versiones, filtros allowlist, supuestos/medidas/períodos/lineage, estados/motivos/unidades/cobertura, D6/D5 y huellas reales. Cada registro repetido cuenta, sin arrays de hechos ocultos. Límites simultáneos: **≤1.000 registros y ≤1.048.576 bytes del documento UTF-8 final completo**, incluidos envelope, escapes, metadatos y huellas. No confundir bytes con caracteres. [S18 §4][S18]

Servidor autoriza, fija manifest y reconstruye/revalida/recalcula desde inputs permitidos; resultados cliente nunca son autoridad. Compara digest esperado, bufferiza documento completo y valida esquema/conteos/integridad. Revalida Auth/FOI primaria y publicación inmediatamente antes de emitir con **snapshot nuevo de autoridad**, separado del de datos. Cambio/denegación/exceso/truncamiento falla íntegramente; no archivo parcial ni anterior presentado como nuevo.

Descriptor externo a los bytes que hashea, algoritmo/canonicalización y transporte deben fijarse en G52; sin contrato real no se habilita export. Cliente verifica integridad/finalización antes de entregar blob efímero y lo revoca al invalidar/cancelar/terminar uso. Avisos accesibles distinguen preparación/disponibilidad/fallo; no afirman guardado en dispositivo. Bytes entregados son irrecuperables. CSV UNSUPPORTED; sin raw/secretos, enlaces públicos, jobs, import/save/share ni exportación real hoy.

## 6. Traza de las catorce historias Must

Relación uno a uno **SA02-Rxx ↔ AC03-xx ↔ UX04-Cxx**, conservada sin sustituir el texto de producto. API abrevia API14; C/Q de la columna frontend abrevia CT17-C/SIM18-Q. FD16 §6 aplica a la fila correspondiente. Todo **NOT_RUN**; cobertura documental no equivale a cobertura ejecutada. [P01 §5][P01] [P04 §7][P04]

| R / AC03 / UX04-C | Vista / dato | API → C11 | ENG15 / frontend / A12 | Discriminante futuro |
|---|---|---|---|---|
| 01 | V1 episodios/únicas/stock | R03/04 →03/04 | Q05; FD16/CT17-C01; A12-05/17 | Dos cierres, una solicitud; página no total |
| 02 | V1/V2 SLA/cohorte | R03/05/06 →03/05 | Q06; FD16/CT17-C02; A12-05/17 | Deadline exacto y abierto exigible sin éxito |
| 03 | V1/V2 economía | R03/05/08 →03/10 | Q01/04; FD16/CT17-C03; A12-17 | FIN03/06 N/D; esperado/devengo/caja separados |
| 04 | V1/V2/V3 calidad/capacidad | R03/05/06/C01 →05/07 | Q02/04/06; FD16/CT17-C04; A12-06/17 | Rework/retry, pool y COPQ sin doble deducción |
| 05 | V1→V2 caso/evento | R04/05/06 →01/04/05 | Q07; FD16/CT17-C05; A12-01/02/18 | Contexto/foco de vuelta; ajeno indistinguible |
| 06 | V2 conciliación | R07/08 →06/10 | Q08/09; FD16/CT17-C06; A12-05/17 | Neto0 con bruto/partidas; OPS33 exigible |
| 07 | V2/EVID calidad | R02/06/08 →10/11 | Q07/18; FD16/CT17-C07; A12-13/17 | Nulo/ausente/conflicto/cero distintos |
| 08 | V3 supuestos | R09/D01/C01 →08/09 | Q02/12/13/17; FD16/SIM18-Q01/07/08; A12-04/12/14 | Libre acotado; editar retira comparación |
| 09 | V3 alternativas | R09/C01 →07/09 | Q10/11/13/14; FD16/SIM18-Q02/08; A12-06/17 | Volumen racional, cost25/delay3/PB N/D |
| 10 | Todas/EVID procedencia | R02/08/09 →03/10 | Q15/18; FD16/CT17-C10/SIM18-Q04; A12-03/15/17 | Unidad/grano/cortes/versiones trazables |
| 11 | Todas/login autoridad | AUTH14/todas →01/11 | Q16; FD16/CT17-C11/SIM18-Q05; A12-18 | Negativa antes de hechos; retiro DOM/a11y/blob |
| 12 | V2/V3 evidencia | E01 →12 | Q17; FD16/CT17-C12/SIM18-Q03; A12-13/18 | Recompute; registro1001/byte1.048.577 fallan |
| 13 | Proceso completo | Todas →01–12 | Q18; FD16/CT17-C13/SIM18-Q06; A12-01–18 | Login, teclado/lector/zoom y foco operables |
| 14 | Todas vigencia/precisión | Envelope/D01/C01/E01 →01/07/09/11/12 | Q12/14/15/17; FD16/CT17-C14/SIM18-Q07/08; A12-14/17/18 | Respuestas invertidas, contexto y errores distintos |

Objetivo **WCAG2.2AA sin conformidad acreditada**, incluido login/proceso completo. Títulos/landmarks, etiquetas persistentes, errores asociados/resumen, tablas con encabezados, alternativa textual, foco visible/retorno, anuncios agregados sin robar foco, reflow/zoom/espaciado y movimiento reducido requieren evaluación posterior. Tokens/contraste no están probados; A12 no sustituye inventario completo aplicable. [S12 §§3–6][S12]

E03/E12 futuros registrarán SHA de contratos/implementación, fixture/hash reales, contexto, entorno/pins, pasos, expected independiente, observado, tolerancia por magnitud, evidencia segura, defecto y revisor. UI no es oráculo del motor; captura limpia no demuestra autorización/PG/RLS. SA19 revisa finanzas, SA20 seguridad y SA21 integración independientemente.

## 7. Plan de integración, riesgos y gates

**PE06-D07 — Integrar por contratos y evidencia.** G51 revisa coherencia de esta propuesta con producto/dominio/UX y dictamen PE07. G52 fija módulos/estado/esquemas/errores, pins, revisión de autoridad, canonicalización, integridad EXP18 y presupuestos antes de autorizar código. G53 verificará vertical slice local D6→API/motor→V1→V2/EVID con login y negativas. G54 completará V3/export y las catorce historias con observados independientes; no se ejecuta ninguna fase ahora.

| Riesgo / dueño | Condición concreta / fase |
|---|---|
| FE06-B01 P0 semántica; PE01/02/03/04/06, SA19/21 | Ratificar episodios/cohortes/N/D/neto/bruto y PAR15 en G51; probar granos/particiones y ausencia de fórmula UI en G53–54 |
| FE06-B02 P0 autoridad; PE05/06, SA20/PE07 | B01/B02 resueltos documentalmente; G52 HOOK/ADAPTER/revisión; G53–54 dos sesiones, revocación, pool y restauración |
| FE06-B03 P1/P0 recursos; PE05/08/SA24/SA14 | SEC20-B04 OPEN_G52: lease12s/deadline10s no demuestra cese. Resolver identidad/liberación tardía y admisión global previa Auth UNKNOWN; no readmitir por timeout |
| FE06-B04 P0 integridad; PE05/06/SA15/18, SA19/20/21 | G52 precisión/descriptor/canonicalización y límites conjuntos; negativos de UTF-8, truncamiento, digest y carreras en G53–54 |
| FE06-B05 P1 accesibilidad; PE04/06/SA12/21 | Contrato de tareas/mensajes G51–52; medición y recorrido completo posteriores |
| FE06-B06 P0 ejecución; PE03/08/SA22/23, PE07 | CORE hoy SPEC_ONLY; materialización/pins y compatibilidad productor-consumidor tras permiso, hashes reales y reproducción |
| FE06-B07 P0 gobierno; PE00/PE07/propietario | SA21/PE07 revisan SHAs finales; propietario decide G51 y autorización separada G52; ninguna autoaceptación |

El veto técnico dependiente de B04 permanece; no bloquea redactar el paquete G51 que reconoce esa condición. Cancelación lógica no confirma cese del trabajo ni libera otra reserva. REV20 conserva carrera entre último check/emisión. G55 no autoriza OLA6; Figma/provisionamiento/deploy necesitan permisos propios.

Se preservan reservas OLA1 originales/DATA001–049, R07-C original/12 de13, R11 privado, R12 adquisición/licencias/BPI/ChileCompra, PG/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py, seguridad/restore/proveedores, revisión jurídica y demanda/beneficio/causalidad D7.

QA actual es documental: lectura por SHA, consistencia de decisiones/14 trazas, referencias y tablas. Readback exacto, HEAD/blob, parent=BASE, diff de un Markdown, PR abierto DRAFT/unmerged y main igual se registrarán en el retorno #7. No tests runtime, cálculos nuevos o aceptación. **NEXT:** PE00 recibe inmediatamente el SHA publicado para SA21/SA23/PE07; revisar deltas en el mismo PR antes de presentar decisión al propietario.

[area]: https://github.com/dante59/Financial/issues/7
[claim]: https://github.com/dante59/Financial/issues/7#issuecomment-7419570997
[g50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[dispatch]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[S16]: https://github.com/dante59/Financial/blob/466095380bb067c5333bedaadef3e27684707697/docs/05-engineering/workstreams/PE-06/SA-PE-16/T0.md
[S17]: https://github.com/dante59/Financial/blob/3c8451a46eebd5ed123873276a403c0cb9c5c0f9/docs/05-engineering/workstreams/PE-06/SA-PE-17/T0.md
[S18]: https://github.com/dante59/Financial/blob/db9820768c3fc36e4eab241b35f94610b572eaae/docs/05-engineering/workstreams/PE-06/SA-PE-18/T0.md
[P01]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[P04]: https://github.com/dante59/Financial/blob/959711844d7b8a24c20ac22acdd38eb014ea4bf4/docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md
[P05]: https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md
[P02]: https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[P03]: https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md
[S15]: https://github.com/dante59/Financial/blob/3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md
[S19]: https://github.com/dante59/Financial/blob/2bdc658a1c43a77405c6e576544c6d3064a32142/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md
[S20]: https://github.com/dante59/Financial/blob/cf07086210e9b76d088159343c4922bba18fd3a2/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[S14]: https://github.com/dante59/Financial/blob/9eb9099654031bceacf83d302a08360a1104d799/docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md
[S11]: https://github.com/dante59/Financial/blob/af544dbc7c40d13e8f2a95d19d6fa24370b40676/docs/05-engineering/workstreams/PE-04/SA-PE-11/T0.md
[S12]: https://github.com/dante59/Financial/blob/1995c205155420a1b1faede323c1f89b09288d53/docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md
