# FOI-PE-05-T0 — Síntesis de arquitectura y backend M01

V0.1-CANDIDATE · 2026-12-04 · PE-05 → PE-00 · issue [#6][AREA].  
BASE_SHA: `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Rama exclusiva: `draft/ola5-pe-05-t0`. Archivo: `docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md`. [CLAIM 7419007350][CLAIM].

**Recomendación única: UI/assets y API en un Worker; motor puro separado; acceso de negocio Worker→PostgreSQL con rol mínimo y Data API de negocio deshabilitada.** Entrega documental candidata, revisión solicitada; ninguna arquitectura, política o gate se acepta aquí. G51 IN_PREPARATION; G52–G55/OLA6 BLOCKED. Todas las pruebas runtime permanecen NOT_RUN.

## 1. Mandato, fuentes y alcance

[G50][G50] autoriza documentación M01/D6 y [DISPATCH-002][DISPATCH] esta ejecución. Se verificaron main, maestro/área, AGENTS, STATE, FOI V2.1 y AGENT-REGISTER/PLAN/LAUNCH. Sus estados históricos de arranque no sustituyen autorizaciones posteriores. PE-00 coordina; propietario acepta; PE-07 revisa independientemente. Esta síntesis no modifica documentos de especialistas ni amplía permisos.

| Insumo candidato / enlace inmutable | SHA consumido | Uso |
|---|---|---|
| SA13 [#23][A13] | c6ecc9b7228673d36d306c4b4104eaad1c21fad5 | ADR históricas y fronteras |
| SA14 [#29][A14] | 9eb9099654031bceacf83d302a08360a1104d799 | API, AUTH14, límites y errores |
| SA15 [#31][M15] | 82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e | Motor, precisión y edición libre |
| PE01 [#28][P01] | c9ed1788c33a2380c5b5e138da413b8d64af17ce | Tres vistas y catorce Must |
| PE02 [#14][D02] | 543f56ca3d5214436e39db636408c746151558c3 | Reconciliación financiera/operacional v0.3 |
| PE03 [#18][D03] | b036587230f2849c8136b0749e102bf3559c11ee | Contexto, CORE y autoridad v0.2 |
| PE04 [#33][U04] | 959711844d7b8a24c20ac22acdd38eb014ea4bf4 | UX, diez decisiones y catorce trazas Must |
| SA09 [#21][PG09] | 4b57cf24e9d6701b44b812a624340ec7fd505853 | Grants/RLS, integridad y pooling |
| SA20 [#26][Q20] | ecfdbb88f29b381d01e27c0713517ca5be5cacd6 | AUTH20/REV20, vetos y pruebas |
| SA19 [#16][Q19] | efe09dd6c4f6ad296bf9148ad3ea41e0e50d2618 | Oráculos independientes previos |
| SA22 [#32][DX22] | 9be3b3268d1daa637284702ba60e30d90877d352 | Pins, evidencia y CI futura |
| PE00 [#10][CTL] | 37d26a18b125241de3ca44f40a6b1f728e4a32d4 | Contrato permanente y control |

SA13/14/15, SA20 y la síntesis PE04 sobrevenida se consumieron completos; los demás en sus secciones pertinentes. Se reutilizan BASELINE, R13, índices y catálogo/auditoría al BASE_SHA, sin reejecutar investigaciones/labs. PE04 #33 se incorporó antes de publicar: UX04-D01–10 y C01–14 son compatibles con esta propuesta, incluido PAR15 libre acotado. La revisión nueva de SA19 está asignada por PE00, sin dictamen incorporado todavía. Disponibilidad de un borrador no equivale a aceptación.

M01 conserva factoring Chile sintético, D6/D5, 32 KPI/11 familias/30 nodos candidatos y tres vistas: resumen, caso/evidencia, simulación. Las catorce historias son Must del M01 completo G54, no catorce funciones implementadas. No se incorporan pagos, cesiones, cobros, crédito, contabilización, ACK operativo, administración pública, importación, conectores ni IA. Sólo Markdown: sin código, SQL, OpenAPI ejecutable, fixtures, Figma, infraestructura, main/merge o force-push.

## 2. Arquitectura recomendada y supersesión explícita

La secuencia documental es **ADR13-02 original → objeciones SEC20-F01/F02 → DEC14-01 → respaldo PE03 v0.2 → propuesta PE05-ADR02**. SA13 prefería Data API con JWT/RLS y reconocía su acceso directo. SA20 condicionó esa vía a equivalencia de autoridad, metadatos, errores, revocación y consumo; los inputs no la acreditan. SA14 propone reducir las entradas de negocio que deben demostrarse. PE05 respalda ese delta por coherencia con AUTH20/REV20, sin afirmar imposibilidad general de Data API. [A13 §§4–7][A13] [A14 §§1/3][A14] [D03 §9][D03]

El original permanece intacto y consultable; esta propuesta no atribuye aceptación al propietario ni cierre al veto. Una reversión futura requiere ADR nuevo, evidencia y revisión; Data API no queda como fallback cuando fallen PostgreSQL o Auth.

| ADR PE05 / antecedente | Decisión recomendada | Consecuencia y condición de aprobación |
|---|---|---|
| ADR01 / ADR13-01 | Una unidad candidata Worker con assets públicos y API; separación lógica de transporte/dominio/datos | Menos fronteras para tres vistas; rutas de negocio siempre atraviesan autorización. PE04/06 revisan versión/fallback; no SSR requerido |
| ADR02 / ADR13-02/04/06, DEC14-01 | Única vía de hechos Worker→PG con rol no owner/superuser/BYPASSRLS ni secret/service_role | Añade responsabilidad de driver/pool/contexto; Data API REST/RPC y vías no seleccionadas inaccesibles para negocio. SA09/SA20 revisan |
| ADR03 / AUTH14/20, REV20 | Autoridad viva privada y controles antes de datos y de emisión | JWT, manifest, cursor o digest no conceden permiso. Semántica temporal y escritores explícitos en §3 |
| ADR04 / ADR13-03, DEC15-01/02 | Motor puro con decimal arbitrario/entero escalado, políticas por versión | Sin segunda fórmula monetaria en UI/SQL; algoritmo/librería y oráculo independiente pendientes G52 |
| ADR05 / ADR13-05, PRD01-D06 | DRAFT efímero; validar y calcular sin guardar | Permite editar supuestos; recargar exige autenticarse y pierde borrador. Persistencia necesita otro contrato |
| ADR06 / ADR13-06, DEC14-04 | JSON mínimo bufferizado, manifest fijo, límites y revalidación; no-store | Sin CSV inicial, storage público, jobs o enlaces duraderos. Export exige grant adicional |
| ADR07 / ADR13-07/08, SA22 | Contratos/pins antes de ejecución local; capacidad/costo medidos antes de operación | UNKNOWN no se rellena con versiones de documentación ni planes “gratis”; G55 no autoriza OLA6 |

### Sistema y fronteras

| Componente lógico seleccionado | Responsabilidad | Frontera de confianza |
|---|---|---|
| Navegador: V1/V2/V3, EVID interno | Contexto, filtros, edición, comparación, accesibilidad | Inputs no confiables; sólo presenta resultados contractuales; tokens/DRAFT en memoria |
| Worker/API | Identidad, autoridad, validación, presupuesto, coordinación y errores seguros | No SQL/fórmula/URL arbitrarios; ninguna operación financiera |
| Motor ENG15 | VALIDATE, UNIT, CAPACITY, OPS, RECON, SCENARIO, EVIDENCE | Valores/versiones explícitos; sin red, DB, reloj ambiental, azar ni escritura |
| Adaptador PG y publicaciones | Lectura mínima bajo contexto transaccional, grants/RLS y manifest fijo | No resolver ID global para filtrar después; rol efectivo y limpieza comprobables |
| Autoridad/control privados | Lectura mínima; admisión Auth y cuotas técnicas con permisos separados | Hook, administrador, publicador y lector no comparten credenciales ni escrituras |
| Publicación/administración futuras | Preparar D6, grants, suspensiones y manifest por actos autorizados | Fuera de la UI y de READ/CALC/DRAFT; no creadas en T0 |

RLS protege la salida de filas según contrato, no demuestra seguridad de assets, logs, errores o exports. El Worker pertenece a la base de confianza; su compromiso completo o el de su credencial no queda resuelto por variables de sesión DB. Verificación criptográfica independiente dentro de PG sería un requisito adicional. Credenciales DB nunca llegan al navegador. [A14 §3][A14]

REST/RPC, GraphQL, Realtime, Storage, catálogos y SQL de usuario requieren inventario y prueba de inaccesibilidad, incluidos objetos nuevos, funciones, HEAD/OPTIONS y errores. Deshabilitar una interfaz no prueba las demás. ARCH13-Q03 y SEC20-Q12–16 se conservan: bajo ADR02, el esperado es ausencia de acceso/metadata de negocio al omitir Worker, no paridad de una segunda vía ni N/A por desuso. Assets sólo contienen UI/catálogo genérico aprobado; API desconocida no cae a HTML200.

## 3. Autoridad, sesión y consistencia

AUTH14 concreta AUTH20 con fuentes y escritores diferenciados; los nombres siguientes son conceptos, no objetos configurados. [A14 §4][A14] [Q20 §§4–6][Q20]

| Registro | Fuente/escritor autorizado propuesto | Consumidor y prohibición |
|---|---|---|
| Principal FOI | Administrador de identidad: issuer/sub, estado, epoch y vigencia | Runtime lee; email, user_metadata, arquetipo y fixture no crean autoridad |
| Grant contextual | Administrador de acceso: tenant/escenario/acción/proyección, versión/vigencia | Lectura primaria por decisión; hook/runtime no conceden ni amplían |
| Sesión FOI | Hook Auth privado admite issuer/sub/session_id con reloj y epoch; administrador revoca | Refresh exige fila viva; no crea, reabre ni extiende first_admitted_at/not_after |
| Cuenta/sesión proveedor | Auth escribe; adapter primario lee estado mínimo versionado | getUser, vínculo session_id→sub y perfil temporal efectivo obligatorios |
| Manifest/ACL | Publicador D6 separado | Integridad y disponibilidad no otorgan permiso por sí mismas |
| Cuota/auditoría técnicas | Rutinas acotadas y actores del ámbito correspondiente | Sin DML financiero, modificación genérica de autoridad ni logs de credenciales |

Propuesta inicial: cuentas ficticias locales preaprovisionadas, contraseña del proveedor, sin signup, invitaciones, correo/OTP, recuperación, OAuth ni redirección. No hay callback PKCE en ese flujo; introducirlo exigiría otro contrato completo. Ninguna cuenta/contraseña se crea aquí. Tokens access/refresh y DRAFT permanecen sólo en memoria, sin almacenamiento persistente, URL, SSR ni service worker. Recarga/cierre exige autenticación nueva; refresh coordinado no amplía la vida FOI. Límite candidato: access ≤10 minutos, sesión FOI absoluta ≤60 minutos. [A14 §4.2–4.3][A14]

El Custom Access Token Hook Postgres propuesto sólo admite la sesión tras verificar procedencia/método/sub/principal; no genera grants. Fila FOI huérfana es inerte sin sesión Auth viva concordante. Revocación deja tombstone; suspensión administrada deshabilita FOI e incrementa epoch antes del paso Auth. Reactivar principal no resucita sesiones antiguas. G52-AUTH14-HOOK debe fijar versiones y demostrar orden hook/commit/emisión, rollback, duplicados y carrera con revocación.

Cada decisión requiere JWT verificado por algoritmo/issuer/audience fijados, sub/session_id/exp/nbf aplicables, consulta getUser al servidor, cuenta habilitada, sesión proveedor ligada y vigente, principal/sesión FOI, grants y publicación/ACL. Existencia de fila no demuestra vigencia. G52-AUTH14-ADAPTER fija esquema y perfil primarios del proveedor, incluidos límites de tiempo/inactividad/single-session aplicables; perfil desconocido, reloj no confiable, incompatibilidad o timeout deniegan. No se usa caché positiva, réplica atrasada ni claim antiguo como reemplazo.

Secuencia: validar tamaño/sintaxis → verificar identidad/usuario → leer autoridad mínima privada → autorizar contexto/acción/objeto → admitir recursos → establecer contexto dentro de transacción → leer proyección bajo RLS → calcular/serializar → revalidar autoridad y manifest → emitir buffer. Los selectores cliente nunca establecen sub/rol confiable. Una denegación inicial no llama al repositorio de hechos.

REV14/REV20 define t_rev como commit confirmado. Decisiones con snapshot nuevo posterior deniegan; petición ya autorizada puede haber leído antes. El control final usa **snapshot nuevo, fuera del snapshot antiguo de datos**, y descarta si observa revocación. Persiste carrera entre último check y emisión; no se promete instantaneidad ni recuperar bytes descargados. Logout local/global y fallo remoto se distinguen. Cambios de principal/autoridad retiran DOM, árbol accesible, datos, resultados, DRAFT y URLs blob; limpieza es de mejor esfuerzo.

Contexto DB queda limitado a transacción. Tras error/cancelación se verifica rollback/finalización antes de devolver conexión al pool; incertidumbre exige descartarla. Reintento reinicia toda la unidad y autorización, conservando inputs/manifest. PostgreSQL real y dos sesiones deberán probar A→B→sin sujeto y barreras de revocación; un mock no acredita el contrato. [PG09 §5][PG09]

## 4. API y ciclo de resultado

Se conserva el catálogo de doce operaciones API14; son nombres conceptuales, no endpoints creados. Todos los catálogos contextuales, conteos, páginas y evidencias se autorizan. Métodos desconocidos se deniegan. [A14 §§6–10][A14]

| Operaciones | Contrato resumido | Consumo |
|---|---|---|
| R01 contexts; R02 manifest | Sólo contextos concedidos y manifest publicado permitido | Selección/contexto transversal |
| R03 summary; R04 cases | KPI/poblaciones y páginas con filtros/orden allowlist | V1 |
| R05 case; R06 events/exceptions | Clave contextual, revisión, cronología/controles; sin ACK | V2 |
| R07 reconciliation; R08 evidence | Movimientos/aplicaciones únicos, neto/bruto, lineage mínimo | V2/EVID |
| R09 models | Modelos, unidades, límites, políticas y baseline autorizados | V3 |
| D01 drafts/validate | Snapshot de supuestos/revisión; errores de campo; no entidad guardada | Edición V3 |
| C01 calculations | Revalidar inputs, calcular variantes permitidas y deltas compatibles | V3 |
| E01 exports/evidence | Releer/recalcular inputs, cotejar result_digest y revalidar grant | Evidencia JSON V2/V3 |

Envelope conserva ámbito, dataset/partición/manifest, revisiones, cortes efectivo/conocimiento, modo as-known/restated, ventana, moneda/escala, esquema/reglas/calendario/reloj, modelo/fórmula/política numérica, assumption_set, ui_generation y draft_revision. Dinero viaja como string decimal exacto; ratio/percent/bps y período son explícitos. La respuesta incluye valor o null, estado/motivo, grano, población, numerador/denominador, cobertura y procedencia.

DRAFT acepta edición libre acotada por PAR15; cambiar input marca DIRTY e incrementa revisión. Una respuesta tardía no reemplaza la actual ni habilita export. Cambiar manifest inicia consulta nueva explícita. Cursores ligan sujeto/sesión, autoridad, consulta/contexto/orden y manifest, con vigencia candidata ≤5 minutos y nunca superior a sesión; cada página vuelve a autorizar. Cursor/digest no son credenciales.

CALC repetido conserva resultado contractual, no una ejecución física única. Huellas se recomputan desde canonicalización versionada real; no hay Idempotency-Key opaca con replay durable. READ admite máximo un retry transitorio dentro del deadline total; CALC/validate/export no tienen retry automático inicial. Cancelación invalida generación, intenta abortar y descarta resultados tardíos; no demuestra que todo upstream haya cesado.

EMPTY requiere cobertura conocida; cero no sustituye faltante. N/D corresponde a medida autorizada no calculable; BLOCKED a integridad incompatible. 401 retira contenido; 404 ajeno/inexistente indistinguibles; 403 sólo para acción en contexto propio conocido; 409 versión/huella/dataset no listo; 422 input/modelo inválido; 429/503/504 nunca producen cifras parciales. Errores seguros y no-store, sin SQL, secretos, datos ajenos ni caché de negocio.

Export inicial JSON UTF-8 tipado: proyección mínima, mismo manifest/contexto, D6/D5, unidades/estados y conteos de integridad. C01 se recalcula desde inputs, no desde resultados enviados por browser. Buffer completo y control final; exceso/truncamiento/fallo no se anuncian como archivo válido. CSV es UNSUPPORTED; añadirlo requiere contrato y pruebas de lectores. No guardar, compartir, reimportar ni convertir export en baseline autoritativo.

### Mapeo consolidado motor → API

Este delta de integración mantiene las operaciones API14 y distingue fallo técnico de medida válida con N/D. Sólo expone causas de la petición propia autorizada; nunca datos internos o ajenos. [M15 §§2–4][M15] [A14 §10][A14]

| Condición del motor | Respuesta API propuesta | Resultado y recuperación |
|---|---|---|
| INPUT_IDENTITY_CONFLICT | 409 INPUT_IDENTITY_CONFLICT | Ningún resultado/export nuevo; corregir identidad o recalcular explícitamente, sin reetiquetar el anterior |
| NUMERIC_LIMIT por rango, representabilidad o presupuesto contractual | 422 VALIDATION_FAILED, motivo seguro NUMERIC_LIMIT | Sin clamp, truncamiento ni parcial; corregir supuestos/interdependencias. No retry automático |
| NUMERIC_PRECISION_UNRESOLVED | 503 DEPENDENCY_UNAVAILABLE, causa tipada NUMERIC_PRECISION_UNRESOLVED, retryable=false | El servicio no certificó la precisión: ningún resultado, digest exitoso ni export. No convertirlo en cero/N/D; PE05/SA15 revisan algoritmo/presupuesto |
| Input aceptado que dispara overflow/invariante inesperada | 500 INTERNAL_ERROR, correlación segura | Defecto técnico, sin culpar al usuario mediante 422 ni servir aproximación |
| Medida legítimamente no calculable | 200 de representación completada; medida value=null/estado N/D y motivo específico | RECOGNITION_POLICY_OR_LEDGER_MISSING, EMPTY_DENOMINATOR, NO_INITIAL_INVESTMENT o NO_RECOVERY_WITHIN_HORIZON conservan significado; otros campos sólo si independientes |

La falta de un campo obligatorio de request se valida como 422; no se convierte en N/D por conveniencia. Datos incompletos dentro de un contexto autorizado siguen la política de cobertura/medida. Integridad inválida conserva BLOCKED y dataset no publicado conserva409 DATASET_NOT_READY. Indisponibilidad Auth/DB o precisión no certificada es fallo de la operación, sin payload de cálculo utilizable. El usuario puede editar y solicitar otra operación; no se reintenta automáticamente un error determinístico de precisión. PE06/SA18 deben reflejar esta distinción y SA19/SA21 revisar sus negativos.

## 5. Motor, precisión y edición permitida

ENG15 es transformación pura; la UI formatea, no recalcula dinero. Se recomienda decimal arbitrario/entero escalado con límites explícitos; la biblioteca sigue sin seleccionar. Distinguir magnitud exacta previa, importe contractual y presentación. El oráculo debe derivarse independientemente y fijar expected antes de comparar el motor. [M15 §§2–7][M15] [Q19 §§3–5][Q19]

| Política candidata | Frontera y conservación | Revisión requerida |
|---|---|---|
| NUM15 / UE-R09 | Half-up al centavo; empate de magnitud hacia fuera de cero. NUM15-UE cuantiza ingreso/deuda, CF por suma de tramos y EL; totales derivan de componentes contractuales | PE02/SA19 ratifican fronteras nuevas; mantener R09 truncado histórico |
| TDABC / ALLOC15 | K/P exacto; reparto por mayor residuo sobre hojas/versiones fijas, desempate contextual UTF-8; suma contractual igual a K | Dominio no negativo, universo de hojas, signos y residuo trazado |
| Reversos ALLOC15 | Completo inicial niega original; después de parciales sólo niega remanente por hoja. Parciales+final niegan exactamente original; reaplicación no repone capacidad | No sobre-reverso ni reparación de fuentes/conciliación mediante reparto |
| SC06-R13-v1 | Inversión, beneficio mensual total y costo mensual combinado, cada uno redondeado una vez a CLP entero | No redondear F/variable/pérdida separadamente; flujo deriva de esos importes |
| DISC15 | Raíz mensual de tasa anual efectiva; 40–80 dígitos candidatos y certificación intervalar del redondeo final | Algoritmo, prueba del intervalo/error y costo pendientes G52; sin resultado aproximado silencioso |
| Comparación | VAN histórico absoluto 0,01 CLP; ROI ratio 1e−10; identidades/conteos/claves/repartos tolerancia 0 | Sin epsilon universal ni tolerancia VAN aplicada a dinero descuadrado |

**Precisión de integración PE05 para ALLOC15:** “completo” significa agotar el saldo todavía reversible. Si no hubo reversos previos, es la negación exacta de la asignación original. Tras reversos parciales, el final niega exactamente cada remanente original, sin volver a negar importes ya revertidos ni recalcular el ranking. La suma histórica de parciales y final debe igualar la negación del original por hoja y agregado. La reaplicación tiene identidad nueva y no restaura capacidad del original. Esta precisión responde a la revisión preventiva de SA19 comunicada por PE00; requiere conciliación en el origen SA15 y oráculo independiente ENG15-Q12, sin declarar ese origen ya corregido.

DISC15 propone salida VAN a seis decimales, intervalo de error <0,0000001 CLP y extremos con mismo redondeo; si no se certifica, NUMERIC_PRECISION_UNRESOLVED. Es objetivo técnico pendiente, no exactitud conseguida. Canonicalización/versiones y unidades deben hacer reproducible la comparación sin timestamps volátiles ni hashes autorreferenciales.

PAR15 conserva edición libre de nominal/EAD, descuento/deuda/PD/LGD, fondeo/tramos, CV, pool/fijos, minutos/capacidad y cantidades hipotéticas. Límites candidatos: nominal >0 hasta 10.000 millones CLP; ratios [0,1]; fondeo simple [0,1], ACT/360 y días 0..3.650; capacidad positiva hasta 10 millones de minutos y uso≤capacidad; cantidades enteras 0..1 millón sin generar igual número de filas. Rangos/precisiones completos son los de SA15 §4, sujetos a revisión de producto/dominio, no límites comerciales.

R13 CUSTOM permite b/c/l [0,4], ad [0,2] además de 480×ad≤800, d entero 0..24; T24/r15%/rampa quedan fijos. No limitar las historias a los ocho presets. Cost25 cambia I/F/v, no pL; delay conserva fijo desde mes1 y horizonte24. N480 ya incluye adopción60%. Costo total0 implica ROI N/D; sin inversión o recuperación, PB N/D con motivo. Combinaciones fuera del presupuesto se rechazan sin clamp.

Se preservan FIN03/06 N/D sin reconocimiento; OPS03 episodios/día con solicitudes únicas auxiliares; TEC20 abs(neto) junto a bruto/partidas; OPS33 requiere exigibilidad/cobertura. Flujos (t0,t1], duración/vigencia [inicio,fin), SLA sin reinicio por reapertura y calendarios D6 versionados. CORE SPEC_ONLY/NOT_MATERIALIZED no prueba runtime: expected MC1 10.440, MC2 4.440 y resultado −2.560 incluyen costo no atribuible/ocioso; sus 60 minutos de capacidad no son 8.400 minutos de servicio. PL/TDABC, APP, RECON, R13 y A1/A2 siguen particiones independientes. [D02 §§3–6][D02] [D03 §§5–8][D03]

## 6. Traza requisito → dato → API → UI → prueba

IDs SA02-R y AC03 se conservan. La tabla enruta las catorce historias Must; todos los tests citados son NOT_RUN, sin sumarlos como pruebas distintas ejecutadas. PE07/SA21 completan revisión semántica, accesibilidad y cobertura. [P01 §§4–9][P01]

| R / AC03 | Datos y regla | API / motor | UI | Expected / prueba independiente |
|---|---|---|---|---|
| 01 | Episodio, solicitud, calendario/balance | R03/04; OPS | V1 | Reapertura C2/única1; ENG15-Q05, PE02-Q12 |
| 02 | Cohorte, deadline, censura | R03/05/06; OPS | V1/V2 | Borde exacto y abiertos exigibles; ENG15-Q06 |
| 03 | UNIT/PL y reconocimiento ausente | R03/05; UNIT | V1/V2 | MC1 histórico; FIN03/06 N/D; FQA01/04 |
| 04 | Trabajo/pool, calidad y COPQ | R03/05; CAPACITY/OPS | V1/V2/V3 | Sin doble deducción; FQA02/03, ENG15-Q04 |
| 05 | Caso/revisión/eventos/causalidad | R04/05/06 | V1→V2 | Retorno/contexto y ajeno indistinguible; API14-Q03/30 |
| 06 | Movimiento/aplicación/partida | R07; RECON | V2 | No join multiplicador; neto0/bruto2,02M separados; FQA06/07 |
| 07 | Conflicto, cobertura, lineage | R02/06/08 | V2/EVID | Bloqueo y causa segura; ENG15-Q07/18 |
| 08 | Supuestos UNIT/capacidad libres | R09/D01/C01 | V3 | Baseline fijo, revisión vigente; ENG15-Q12/13/17 |
| 09 | R13/A1/A2 separados | R09/C01; SCENARIO | V3 | Flujos/versiones/tolerancias; FQA08–10, ENG15-Q10/14 |
| 10 | Manifest, unidades, grano/fuente | R02/08; EVIDENCE | Todas/EVID | Cadena completa; ENG15-Q15 |
| 11 | Autoridad/ACL y proyección | Todas | Todas/auth | Antes de hechos y emisión; API14-Q01–16, SEC20 |
| 12 | Proyección permitida, digest real | E01 | V2/V3 | Recalcular/autorizar/fallo íntegro; API14-Q25/26 |
| 13 | Estados, foco, texto y errores | Todas | Proceso completo | ENG15-Q18 + criterios A12 por PE04/SA21 |
| 14 | Contexto/escala/modelos/cortes | Todas; VALIDATE | Todas/V3 | Mezcla rechazada, N/D motivado; FQA12, API14-Q24 |

UX debe explicar pérdida de sesión/borrador, ofrecer validar/calcular y retorno sin crear una cuarta vista funcional. EVID es interno; auth transversal. V2 sólo abre modelo compatible mediante puente explícito; de lo contrario identifica un ejemplo independiente. DIRTY/STALE no cambian el contexto del resultado anterior; pérdida de autoridad retira también lo obsoleto. WCAG2.2AA sigue objetivo de evaluación, no conformidad acreditada. PE04 #33 ya conserva esos comportamientos en UX04-D01–10/C01–14 y consume SA15. Esta entrega responde a DEP-UX04-01 con la consolidación; PE04/PE06 y QA deben revisar su SHA, sin autocierre. Sigue pendiente el contrato integrado PE06. [U04 §§2–8][U04]

## 7. Recursos, versiones y condiciones por gate

Se conservan como candidatos SA14: cuerpo32KiB, profundidad8, página100, respuesta/export1MiB, export1.000 registros, ocho variantes; R13 sólo24 períodos aunque transporte admita240. Deadline total10s incluye autoridad/admisión/DB/motor/serialización/retry. Tasas30/60s por sujeto, dentro de ellas CALC6/export2; concurrencia2 por sujeto, una CALC/export y ocho globales. Son presupuestos propuestos, no capacidad medida ni cuotas de proveedor. [A14 §9][A14]

La reserva/liberación privada PG de cuotas se separa del lector de hechos y del hook de sesión. **Lease12s frente a deadline10s no prueba concurrencia acotada.** G52-LIMIT14 debe definir reloj/atomicidad, conteo de reintentos, recuperación, liberación tardía que no libere una reserva nueva y qué ocurre si trabajo continúa tras expirar. No readmitir capacidad basándose sólo en timeout sin resolver ese riesgo. Protección global antes de trabajo costoso de Auth: mecanismo/versiones UNKNOWN; requiere selección y prueba entre réplicas. No se añade infraestructura ahora ni se declara SEC20-B04 cerrado.

| Pendiente / prioridad | G51: condición documental | G52: contrato/pin pendiente | G53–54: evidencia y dueño de cierre |
|---|---|---|---|
| B01 / SEC20-B01 P0 | Revisar ADR02, inventario y límite REV20; propuesta disponible, veto abierto | Driver/pool/roles, superficies inaccesibles y configuración verificable | SA09/14 + SA20/PE07: bypass/metadata/roles reales; decisión propietario |
| B02 / SEC20-B02 P0 | Revisar procedencia y escritores AUTH14; no queda “JWT basta” | HOOK/ADAPTER, perfil Auth primario, relojes, grants mínimos | Dos sesiones, rollback/refresh/ban/epoch; SA14/SA09, revisión SA20 |
| B03 / SEC20-B04 P1/P0 | Revisar política de límites, errores y efectos técnicos separados | LIMIT14, admisión global, leases/cleanup, logs/retención/egress | Carreras y carga acotada sin pérdida de autoridad; PE05/PE08, SA20 |
| B04 / semántica P0 | PE01/02/03 y QA ratifican episodio, N/D, neto/bruto, particiones y edición libre | NUM15/ALLOC15/DISC15/PAR15 y canonicalización exactas | Oráculos de frontera independientes; PE02/SA15, SA19 revisor |
| B05 / datos P0 para prueba | CORE/manifest/puentes ya especificados; revisión pendiente, no ausencia de contrato | Esquema, ACL, materialización autorizable y negativos | Bytes/hashes reales, integridad/PG; PE03, SA19/21 |
| B06 / UX P1/P0 | PE04 compatible por SHA; PE06 integra API/motor, catorce Must y flujo efímero | Componentes/estado, proceso auth, compatibilidad de versiones | Teclado/lector/estados/export; PE04/06 y PE07 |
| B07 / gobierno P0 | Dictamen independiente sobre SHAs finales y decisión propietario | Autorización separada de programación local | Evidencia reproducible y observados; PE00 coordina, PE07 revisa |

Esta separación no rebaja vetos: B01/B02/B04 de seguridad requieren revisión explícita de SA20/PE07 para su parte documental. Tampoco convierte todo NOT_RUN futuro en el mismo bloqueo G51: configurar/probar corresponde a su gate. PE05 no cierra hallazgos de QA.

Pins aún UNKNOWN/UNPINNED: runtime/gestor, React/TS/Vite si se eligen, Wrangler/workerd/compatibility_date/flags, driver/pool, PG/extensiones, Auth/SDK/perfil, decimal/descuento, esquema/API/fixture/calendario/fórmula y entorno QA. Lockfiles/fixture hashes NOT_CREATED. SA22 exige matriz productor/consumidor, manifiesto reproducible, dependencias/licencias y evidencia por SHA; no se infiere compatibilidad por compartir nombres. Cambios materiales invalidan sólo evidencia afectada, con delta y revisión. CI alojada también necesita permiso propio. [DX22 §§4–8][DX22]

## 8. Acuerdos, reservas y próximo retorno

Hay alineación documental propuesta con PE01 sobre tres vistas, catorce Must, DRAFT efímero, JSON y REV20; con PE02 sobre semántica/particiones; con PE03 sobre contexto, CORE y vía PG; con PE04 sobre estados, login transversal, edición y export. SA15 aporta políticas técnicas nuevas sujetas a revisión. El desacuerdo histórico de Data API tiene una recomendación explícita de reemplazo; la seguridad no está certificada. No se aceptan entregables propios ni R13 retrospectivamente.

Persisten reservas OLA1 originales/DATA001–049; R07-C original/12 de13; R11 práctica privada; R12 adquisición/licencias/BPI/ChileCompra; PG/RLS/CDC/concurrencia; BPMN/OCEL/PM4Py; seguridad/restore/proveedores; revisión jurídica; demanda, causalidad, costos y beneficio D7. Precios, capacidad y planes no se recalculan ni contratan. G55 requiere readiness y restore real antes de publicación; OLA6/provisionamiento/deploy necesita autorización expresa separada.

QA de esta unidad: lectura por SHA, conciliación de decisiones, trazabilidad y límites del Markdown. Éxito documental requiere readback exacto, commit normal desde BASE, diff de un archivo exclusivo, PR abierto/DRAFT/unmerged y main sin cambios; hashes y resultado se registran en retorno #6, evitando autorreferencia. No motor, Auth, PG, UI, laboratorio ni test ejecutado.

**NEXT:** publicar primera síntesis sin esperar dictamen QA; PE00 entrega su SHA a SA20/PE07 y consumidores PE04/06/08. SA19 revisa SA15/dominio independientemente; hallazgos materiales se atienden después mediante delta en este mismo PR, con lease y nueva verificación. PE00 reúne paquete concreto G51 y sólo entonces eleva decisión del propietario. Esta entrega no abre G52.

[AREA]: https://github.com/dante59/Financial/issues/6
[CLAIM]: https://github.com/dante59/Financial/issues/6#issuecomment-7419007350
[G50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[DISPATCH]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[A13]: https://github.com/dante59/Financial/blob/c6ecc9b7228673d36d306c4b4104eaad1c21fad5/docs/05-engineering/workstreams/PE-05/SA-PE-13/T0.md
[A14]: https://github.com/dante59/Financial/blob/9eb9099654031bceacf83d302a08360a1104d799/docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md
[M15]: https://github.com/dante59/Financial/blob/82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md
[P01]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[D02]: https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[D03]: https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md
[PG09]: https://github.com/dante59/Financial/blob/4b57cf24e9d6701b44b812a624340ec7fd505853/docs/05-engineering/workstreams/PE-03/SA-PE-09/T0.md
[Q20]: https://github.com/dante59/Financial/blob/ecfdbb88f29b381d01e27c0713517ca5be5cacd6/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[Q19]: https://github.com/dante59/Financial/blob/efe09dd6c4f6ad296bf9148ad3ea41e0e50d2618/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md
[DX22]: https://github.com/dante59/Financial/blob/9be3b3268d1daa637284702ba60e30d90877d352/docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md
[CTL]: https://github.com/dante59/Financial/blob/37d26a18b125241de3ca44f40a6b1f728e4a32d4/docs/05-engineering/PE-00-CONTROL-002.md
[U04]: https://github.com/dante59/Financial/blob/959711844d7b8a24c20ac22acdd38eb014ea4bf4/docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md
