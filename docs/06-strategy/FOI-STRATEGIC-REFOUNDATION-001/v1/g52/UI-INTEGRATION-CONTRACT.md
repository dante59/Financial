# G52 — Contrato de interfaz e integración B1/B2

**ID:** FOI-UI-INTEGRATION-002 · **Versión:** 1.0-CANDIDATE · **Fecha:** 2026-12-07, America/Santiago.  
**TASK_ID:** SR001-G52-PE06-UI-CONTRACT · **AGENT_ID:** PE-06 · **Superior:** PE-00 · **Issue:** [#7](https://github.com/dante59/Financial/issues/7).  
**Autoridad:** [aceptación G51 y despacho documental G52](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875).  
**Producto aceptado:** `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82`; **main comprobado:** `187fcc4ea6dc274d2a9870cc0c02aff51816befd`.  
**Estado:** DOCUMENTED / REVIEW_REQUESTED. G52 y autorización de programación pendientes. Interfaz, accesibilidad, API, PostgreSQL y pruebas: **NOT_RUN**.

## 1. Objeto, precedencia y reutilización

Este contrato convierte los 24 requisitos B1 y cuatro B2 aceptados en comportamiento de interfaz, solicitudes al servicio y comprobaciones futuras. Consume el [producto G51](https://github.com/dante59/Financial/blob/624f9ac8e4c53f1cf018d25900c1b41ec3e78c82/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g51/01-PRODUCT-CONTRACT.md) y su [anexo financiero](https://github.com/dante59/Financial/blob/624f9ac8e4c53f1cf018d25900c1b41ec3e78c82/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g51/02-FINANCIAL-WORKFLOW-CONTRACT.md). Sus cabeceras históricas de decisión pendiente no anulan la aceptación posterior del propietario. No se alteran fórmulas, productos, métricas, actores ni exclusiones.

| Antecedente recuperado por SHA | Reutilización efectiva |
| --- | --- |
| PE-04 y SA-PE-10 | Jerarquía contexto → aviso material → resultado → población → evidencia; retorno con filtros y foco. Las tres vistas M01 evolucionan a los seis espacios aceptados. |
| SA-PE-11 | Catálogo C11-01–12, tokens semánticos FOI, tipografía de sistema y presentación financiera exacta. |
| SA-PE-12 | A12-01–18 y evaluación de procesos completos; se amplían a comandos D6 y cambio de personaje. |
| PE-06 y SA-PE-16 | Adaptadores separados, memoria de navegador, correlación, neutralización y revalidación. |
| SA-PE-17 | Tablas, población, tiempo, conciliación, navegación contextual y evidencia por cifra. |
| SA-PE-18 | Edición versionada, respuestas tardías, export íntegro, descriptor externo y límites. Los modelos VAN/TDABC quedan fuera de B1. |

Los ocho originales fueron recuperados con Git blob coincidente. La lectura fue focalizada en secciones de decisiones, contratos, estados y criterios; no una nueva auditoría de toda la investigación. Los SHAs, rutas y alcance están en [PE06-SOURCES](evidence/PE06-SOURCES.json).

El cambio aceptado de DRAFT efímero a persistencia se aplica a **hechos D6 confirmados en el servicio**. Los campos aún no enviados permanecen en memoria del navegador. Recargar puede perder esa edición local y la sesión; no elimina hechos ni intenciones admitidas. Su recuperación autenticada desde el servidor se especifica en §6 y no depende de conservar command_id en RAM. Ningún control promete guardar automáticamente ni interceptar siempre el cierre del navegador.

## 2. Límites de arquitectura y componentes

Se consume el candidato **LOCAL-D6** de [PE-05](ARCHITECTURE-AUTHORITY.md): interfaz web y API TypeScript local supervisada con PostgreSQL local. Cloudflare/Supabase permanecen destino futuro separado; no se afirma equivalencia de runtime o autenticación. La UI utiliza exclusivamente la API de negocio; no conoce credenciales PostgreSQL, accede a Data API alternativa ni conserva un modo invitado ante fallo. React/TypeScript/Vite y sus dependencias se concretan en el [contrato de construcción](BUILD-AND-CODEX-CONTRACT.md), sin instalar nada en esta unidad.

Se mantienen cinco fronteras: coordinador de sesión/contexto; adaptador de sesión; adaptador API52; coordinadores de los seis espacios; presentación C11 y export. El adaptador valida representación y correlación. Los componentes presentan datos e intenciones: **no calculan dinero, permisos, cohortes, deltas ni elegibilidad**. Formatear un valor no constituye otra implementación del motor financiero.

Se extienden C11 con cuatro composiciones documentales: **C52-13 Revisión de intención**, **C52-14 Resultado pendiente**, **C52-15 Personaje de simulación** y **C52-16 Condiciones de preparación**. Reutilizan los mismos tokens/estados; no crean una biblioteca o identidad gráfica distinta.

## 3. Contexto, transporte y significado de los valores

El contexto efectivo contiene `institution_id`, `scenario_id`, `run_id`, `generation_id`, revisión de run, revisiones de entidades, `contract_version`, `policy_version`, `manifest_id` y corte autorizado. `institution_id` es el nombre canónico; no se envía un segundo `tenant_id`. Identificadores en rutas expresan selección, nunca permiso. La cabecera muestra institución ficticia, personaje D6, escenario/ejecución, corte, CLP y aviso de simulación. Versiones técnicas extensas, hashes y procedencia se consultan en Evidencia; una condición que invalida una cifra permanece junto a ella.

Cada intercambio lleva `X-FOI-Request-ID` UUIDv4 canónico minúsculo; si el cuerpo contiene request_id deben coincidir. R01 `GET /contexts` es bootstrap sin contexto/versiones previos: sólo acepta limit/cursor opcionales y devuelve selectores concedidos con sus publicaciones. R02 obtiene contexto y pendientes del run elegido; las demás lecturas usan exclusivamente las claves requeridas/opcionales de su ruta en API52. No duplicar selector de path en query, enviar cuerpos GET, claves desconocidas/repetidas o tokens en URL. R01/sesión/error no fabrican un contexto o revisión superior cuando no corresponde. PAGE52 permite limit1–100/default50 sólo en listas publicadas; cursor ligado a sesión/consulta/publicación/revisión, máximo cinco minutos y nunca después de la sesión.

| Representación contractual | Presentación y límite de UI |
| --- | --- |
| DEC52-MONEY: `value` string con dos decimales o null; `unit=CLP`; `scale=2`; `status=VALUE/NOT_AVAILABLE/BLOCKED`; `reason_code` | VALUE exige valor exacto y motivo null; `0.00` es cero conocido. Los otros estados llevan null/motivo. Localizar separadores conservando signo y dos decimales; no Number/float monetario, coerción, clamp ni suma de textos. |
| DEC52-RATIO: escala12, unidad ratio, `exact={numerator,denominator}` como strings o null | La razón exacta es autoridad de cálculo; el decimal es representación contractual. Mostrar veces o porcentaje con etiqueta y precisión explícitas; no usar el valor mostrado para recalcular. Denominador cero produce N/D. |
| Revisiones como strings enteros canónicos sin signo | Comparar identidad según contrato; no perder precisión convirtiendo a número binario. La revisión de UI es distinta de la revisión empresarial. |
| Instantes UTC ISO con milisegundos; fechas valor/vencimiento separadas | Mostrar el calendario ficticio CAL-FW-001, UTC−03 fijo, cuando sea material. Reloj de pared/navegador no mueve el reloj financiero. |
| UNKNOWN del resultado de comando | Es incertidumbre del efecto, no una medida monetaria ni cero. No se confunde con NOT_AVAILABLE ni con FAILED. |

Para importes editables, el control muestra unidad y formato esperado; acepta entrada textual decimal sin exponentes y valida una conversión exacta al formato de transporte. Una entrada ambigua por separadores o precisión se rechaza con ejemplo, no se adivina. Importes de comandos son strings conocidos, nunca objetos monetarios con null. Los límites son los de [datos y dinero](DATA-MONEY-CONTRACT.md): máximo técnico por acción y agregados no son cupos crediticios. Una representación inválida completa produce error técnico o validación; no un resultado parcialmente dibujado.

N/D expresa ausencia/denominador/cobertura faltante. N/A sólo se muestra con `NOT_AVAILABLE` y `reason_code=NOT_APPLICABLE` respaldado por regla versionada. Denegación o dependencia caída son errores separados. Una página sin filas no significa cartera cero; totales, numeradores, denominadores y cobertura provienen del servicio.

## 4. Navegación y modelos de vista

Rutas de interfaz propuestas bajo `/demo/runs/{run_id}`; la API conserva su propio prefijo `/foi/v2`. No se colocan tokens, importes, permisos, textos de expediente ni resultados en URLs. Las rutas se revalidan antes de cargar. Evidencia es panel/sección interno, no un séptimo espacio.

| Espacio / ruta | Proyección mínima y acciones | API52 principal |
| --- | --- | --- |
| **Comercial** `/commercial` | Oportunidades, origen y fecha, necesidad confirmada/señal, responsable/siguiente acción; empresa y roles contextuales, relaciones y exposición al corte. Detalle de cotización con nominal, líquido, costo, plazo, base, condiciones y vigencia. | R03/R04/R11; X01/X02; C01/C03 |
| **Expediente** `/files/{application_id}` | Crear desde oportunidad autorizada; derechos, partes, requisitos, recibido/verificado, responsable, dependencias, firmas por parte y versión, pendientes y cronología. Nunca upload real. | R03/R05; C02/C04/C05/C06/C23 |
| **Riesgo y decisión** `/risk/{application_id}` | Tres ratios, antecedentes D6, corte/perímetro, exposición y faltantes; recomendación y decisión separadas, condiciones y vigencia. | R04/R05; C07/C08 |
| **Capital y desembolso** `/capital/{application_id}` | Caja confirmada, U protegido, reservas ocupadas, buffer, compromisos por fecha, asignable firmado y brecha; fondeo/límites distintos; preparación, bloqueos, reserva válida/vencida, programación y maker/checker. | R06/R10; C09–13/C17/C18/C24 |
| **Cartera** `/portfolio` | Derechos/saldos/aging, recibos, U no aplicado, aplicaciones por hoja, reversos/remanente, fondeo y conciliación; linaje que explica U y deuda servida conservada. | R07/R06; C14/C15/C16 |
| **Resultados y evidencia** `/results` | Ingreso contractual, MC1 esperado, CF/CV/EL, caja realizada/proyectada, tiempos/cohortes y trazas; explicación y export del ámbito permitido. | R08/R09; X03/E01 |

R01/R02 aportan selección y contexto; R10 recupera el resultado de una intención; R11 define esquemas/políticas. B2 añade `/commercial/programs/{program_id}` dentro del espacio Comercial y consume R12/C21/C22: programa, comprador, proveedor, compromiso y elección del anticipo separados. Expediente, recursos y cartera reutilizan sus espacios; ninguna bandera B2 habilita por sí sola esos comandos.

Cada modelo de vista contiene envelope/contexto, proyección y corte, filas tipadas, medidas/estado/procedencia, paginación y vínculos de evidencia autorizados. Una disponibilidad de acción recibida sólo ayuda a presentar: el servidor reautoriza al ejecutarla. Filtros editados son distintos de aplicados; Aplicar invalida consulta/página/selección incompatibles. Orden permitido y cursor opaco quedan ligados al snapshot; cursor vencido, repetido o conflictivo exige reiniciar explícitamente. Nunca se concatenan páginas de revisiones diferentes.

Volver conserva en memoria consulta, orden, fila y foco si siguen autorizados. Si la fila desaparece, foco al encabezado de resultados y explicación; no se selecciona otra operación silenciosamente. Abrir/cerrar Evidencia conserva título, salida y retorno al disparador. Cambio de run o personaje neutraliza primero el contenido y los comandos de pantalla.

## 5. Intenciones, confirmaciones y actores

API52-C01…C24 usa el envelope de PE-05: `request_id`, `command_id`, `command_type`, contexto completo, `expected_run_revision`, `expected_entity_revisions`, `contract_version`, `policy_version` y payload cerrado. Principal, sesión y grants los deriva el servidor. La UI no envía un rol como autoridad ni dispone de comando genérico para editar saldos, grants o resultados inciertos.

CAN52-001 pertenece al servicio: SHA-256 liga principal efectivo, tipo, contexto, revisiones, contrato/política y payload; excluye request_id, tiempos de red, sesión, epochs, grants y secretos. command_id es la clave separada, ligada permanentemente al actor/huella. Es JSON UTF-8 sin BOM, claves ASCII ordenadas, Unicode válido sin NFC; rechaza duplicados antes del parser, NUL/surrogates, −0, exponentes y controles numéricos inválidos. Tras rechazar IDs duplicados sólo ordena economic_right_ids/condition_ids/financial_snapshot_ids por ID y allocations/partial_allocations por right_id; otros arrays conservan orden. La UI no inventa otra normalización ni considera un hash como autorización.

Cada acción muestra objeto, versión, consecuencia y datos modificables antes del envío. Las intenciones que afectan recursos, decisiones, aplicaciones o reset tienen un paso de revisión explícito, con **Volver a editar** y confirmación nombrada. No se exige un modal para toda acción; una sección de revisión con foco dirigido evita complejidad innecesaria. El principio de revisión/corrección se apoya en la guía W3C de [prevención de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html); su aplicación concreta a D6 es decisión FOI, no afirmación de operación jurídica.

| Grupo de comandos | Actor y revisión visible obligatoria |
| --- | --- |
| C01 NEED_RECORD; C03 QUOTE_VERSION_CREATE | COMMERCIAL: origen/confirmación de necesidad; oferta exacta y cambios frente a versión anterior. X01 preview no guarda oferta; C03 confirma la versión. |
| C02 APPLICATION_CREATE | OPERATIONS_FORMALIZATION: oportunidad fuente, derechos elegibles únicos, producto y recurso. program_id exacto sólo en CONFIRMING; prohibido incluso null en FACTORING. |
| C04 EVIDENCE_RECORD; C05 EVIDENCE_REVIEW; C06 SIGNATURE_RECORD; C23 SIGNATURE_VOID | Operaciones/formalización: recibido y verificado distintos; representación/parte, documento/oferta y versión; motivo de anulación. Todas las marcas dicen simuladas. |
| C07 RISK_ASSESSMENT_RECORD; C08 DECISION_RECORD | RISK y APPROVER diferenciados: antecedentes/corte, recomendación frente a decisión y vigencia. C07 incluye condition_ids publicados y financial_snapshot_ids; condición tipada/versionada, nunca reemplazada por texto libre. Falta crítica exige INCOMPLETE. La decisión no mueve recursos. |
| C09 RESERVE_RESOURCES; C10 RELEASE_REQUEST; C11 RELEASE_CONFIRM | TREASURY_MAKER reserva/solicita; TREASURY_CHECKER distinto confirma liberación: fecha/vigencia, U, fondos/línea y evidencia. Residual exactamente cero es válido si todo lo demás cumple; déficit/desconocido bloquean. Caducar/solicitar no libera. |
| C12 DISBURSEMENT_SCHEDULE; C13 DISBURSEMENT_CONFIRM; C24 MOVEMENT_CANCEL | Maker prepara y checker distinto confirma. Mostrar importe, partes, reserva, ventana, versiones y bloqueos actuales. Cancelar movimiento requiere la evidencia de ausencia de efecto definida por servicio. |
| C14 PAYMENT_RECEIVE; C15 PAYMENT_APPLY; C16 APPLICATION_REVERSE | COLLECTIONS: recibo/fuente D6/importe; C15 EXPLICIT exige allocations únicas y prohíbe economic_right_ids/total_amount; PRO_RATA exige esos dos campos y prohíbe allocations. Servicio calcula reparto, no la UI. C16 PARTIAL exige partial_allocations; REMAINDER las prohíbe y deriva remanente exacto. |
| C17 FUNDING_EXTENSION_RECORD; C18 FUNDING_SERVICE_RECORD | Maker: única extensión F01 D30→D40 con FW09-EXT10, sin préstamo servido/cadena. Checker: servicio completo único con settlement_basis_version vigente, fecha valor y fecha D6 iguales al vencimiento D30/D40/D61; sin parcialidad/prepago/backdating. D40 sábado no hereda corte de desembolso. |
| C19 CLOCK_ADVANCE; C20 SCENARIO_RESET | Capacidad de presentación D6 concedida por servidor, no rol financiero implícito: instante objetivo o nueva ejecución/baseline, alcance y conservación de historia. No editor libre de saldos. |
| C21 PROGRAM_OBLIGATION_REVIEW; C22 SUPPLIER_ELECTION_RECORD | B2: OPERATIONS_FORMALIZATION revisa obligación; COMMERCIAL registra elección ficticia con quote_version_id exacta y programa/obligación/proveedor/versiones compatibles. Cambio material invalida vigencia; exige elección nueva y conserva original. No son desembolso. |

El catálogo API52 es autoridad para permisos y payloads exactos. Sin autorización, ocultar acciones no descubre objetos ajenos; en contexto propio conocido puede mostrarse una acción deshabilitada con motivo seguro. **Deshabilitado por condición** conserva lectura permitida y explica qué falta. **Denegado por autoridad** no invita a editar URL/rol ni promete que refrescar otorgará permiso.

Los ocho perfiles son COMMERCIAL, OPERATIONS_FORMALIZATION, RISK, APPROVER, TREASURY_MAKER, TREASURY_CHECKER, COLLECTIONS y AUDIT_MANAGEMENT; necesitan grants actuales por objeto/acción. presenter.demo.control es capacidad técnica separada. C06 usa SIG-CLIENT-REP/SIG-FINANCE-REP en B1 y sólo perfiles versionados del programa activo B2; documento/oferta/representación/política deben coincidir. Firmas F01 no formalizan R3. El servicio protege decisiones con authority_guard(environment_id) estable: compartida antes de leer autoridad, exclusiva para cualquier cambio de principal/sesión/grants/ACL/publicación, incluidas inserciones. Revalida salida en transacción nueva; la UI no simula ese mecanismo.

A01/A02 gestionan sesión y revalidación; A02 no refresca ni extiende vigencia. El candidato LOCAL-D6 distingue control de presentación no financiero de sesión opaca del principal: duración absoluta máxima60min y10min respectivamente, según PE-05, sin endpoint de refresh. La credencial de presentación de alta entropía se preparará localmente sólo bajo autorización futura; no es identidad institucional. A03 intercambia una sesión de personaje D6 mediante capacidad de presentador y allowlist del servicio, con nuevo principal efectivo y revocación atómica de la sesión anterior. Se neutraliza la UI antes de solicitarlo; no se trasladan borradores, respuestas, cursores ni confirmaciones entre personajes. Si A03 falla o queda incierto, no se restaura contenido anterior: se exige nueva comprobación autenticada o ingreso. La demo puede tener un presentador humano y principales ficticios distintos; no afirma segregación institucional real. A04 distingue cierre local del cierre remoto confirmado.

### Recursos protegidos y correcciones

**CASH52-UNAPPLIED es precisión candidata pendiente de aprobación G52**, según [PE-02](DOMAIN-REVIEW.md), no aceptación anterior ni propiedad jurídica institucional. R06/R07 suministran `U`, recibos confirmados menos aplicaciones netas; asignable inmediato = caja − reservas ocupadas − buffer − U, antes de compromisos fechados contados una vez. Mostrar cada componente; la UI no calcula el resultado. U no es capital propio, utilidad ni retención H. Recibir aumenta caja/U; aplicar reduce U sin caja nueva ni amortización; reversar restaura U/cartera, conservando caja y servicio de deuda. Exceso queda protegido, sin botón para clasificar/liberar/devolver U.

Oráculo de presentación: WF06, antes de aplicar, caja3.528.000/U3M/asignable28.000 con buffer500.000; aplicar3M deja U0/asignable3.028.000 antes de otros compromisos. Tras WF08, reversar aplicación vigente P1=3M conserva caja2.609.600/deuda0 y restaura cartera3M/U3M: asignable−890.400. La corrección válida se registra y muestra brecha890.400; bloquea nuevas salidas insuficientes, no la reaplicación correctiva válida. No crear caja, deshacer deuda o liberar reservas ajenas. Una reaplicación nueva no rehabilita el remanente del original. Reserva, confirmación y servicio revalidan U/compromisos; movimiento/reserva propia y servicio previsto/realizado no se descuentan dos veces.

## 6. Estado, concurrencia y resultados inciertos

Separar cinco ejes de UI: sesión/autoridad, contexto, transporte, calidad de cada medida y revisión de edición. Conservar además los ocho ejes empresariales G51; no resumir todo en un semáforo «aprobado». `READY_TO_SCHEDULE` y `READY_TO_DISBURSE_SIMULATED` son predicados del servicio, no checkboxes. Se presentan lista de condiciones y corte, revalidándose al comando.

Editar inputs aumenta `ui_generation` y `draft_revision`, invalida preview/comparación/export y retira anuncios/resultados previos. Sólo se admite respuesta correlacionada con solicitud, sesión, generación local, contexto y publicaciones; un error tardío no sustituye éxito posterior. La respuesta confirmada puede traer una revisión nueva: no exigir igualdad con expected_run_revision anterior. effect_revision identifica el efecto y current_revision el presente; recibo histórico no sustituye proyección actual. `run_revision` lo emite el servidor. CONFIRMED invalida y recarga proyecciones afectadas antes de combinar cifras; sin actualización optimista de caja, reserva, firma, decisión o cartera.

| Estado o respuesta | Comportamiento y salida |
| --- | --- |
| LOADING / EMPTY / READY | Espera sin ceros; vacío sólo con consulta válida cubierta; listo con contexto. Mantener foco y anuncio agregado. |
| N/D / N/A / BLOCKED | Motivo concreto junto a medida; no usar subtotal como total. Sólo bloques independientes y autorizados pueden permanecer. |
| DIRTY / STALE / CONFLICT | Edición local, versión anterior o conflicto explícitos; no export vigente. Cargar versión actual y revisar cambios antes de nueva intención. |
| 401 AUTHENTICATION_REQUIRED; 503 AUTHORITY_UNAVAILABLE | Neutralizar contenido protegido; sesión nueva o recuperación del servicio. No rescatar última pantalla. |
| 403 ACTION_DENIED; 404 UNAVAILABLE | 403 sólo en contexto propio conocido; 404 no distingue objeto ajeno/inexistente. Retorno seguro sin nombres, cifras ni metadatos restringidos. |
| 409 CONTEXT_STALE / REVISION_CONFLICT / IDEMPOTENCY_CONFLICT | No success ni rebase automático. Mismo command_id con payload distinto se rechaza; recuperar resultado/versión y revisar. |
| 422 VALIDATION_FAILED | Error asociado al campo o condición, incluidos NUMERIC_LIMIT/CASH_UNAVAILABLE; conservar sólo edición permitida. Sin recortar, imputar cero o cambiar precisión. |
| 429 RATE_LIMITED; 503 DEPENDENCY_UNAVAILABLE; 504 DEADLINE_EXCEEDED | Mensaje seguro/correlación; respetar espera del servicio. Un timeout tras enviar comando no prueba efecto cero. Precisión no certificada falla técnicamente, no como N/D financiero. |
| 500 INTERNAL_ERROR | Invariante inesperada: mensaje seguro/correlación, sin presentarlo como error del usuario o cifra utilizable. |
| Outcome CONFIRMED / REJECTED / UNKNOWN | Confirmado muestra recibo autoritativo; rechazado conserva disposición/código certificado; desconocido mantiene bloqueo hasta reconciliación. Error de transporte no prueba rechazo ni efecto cero. |

Después de timeout, desconexión o aborto local de un comando enviado, mostrar **«Resultado pendiente de comprobación»** y **«Consultar resultado»** por R10 con autoridad fresca. No generar identidad nueva ni inferir FAILED de 404/ausencia. ZERO_EFFECT_CONFIRMED requiere cese/fence y ausencia fresca de commit certificados: terminaliza esa command_id; replay retorna cero histórico, nunca reejecuta. Sólo después permite una intención nueva explícita con autoridad/estado/controles actuales.

Recargar pierde memoria, no trazabilidad: autenticar el mismo principal, R01 recupera contexto/publicaciones y R02 hasta100 referencias propias pendientes con señal de exceso. R05 aporta hasta100 pendientes/terminales recientes y continuación. R10 `/commands/{command_id}` consulta identidad conocida; `/commands` exige object_id autorizado y contexto/publicaciones, admite PAGE52 y status=ALL por defecto o PENDING. ALL recupera también commits con ACK perdido; orden created_at DESC/command_id ASC. Creación se indexa por objeto fuente/oportunidad. Sin selector de actor, payloads ajenos o registro global; auditoría ajena sólo por R09 autorizado. Página vacía/NOT_FOUND no prueba cero. Recuperar recibos antes de habilitar intenciones incompatibles; no depender de command_id sólo en RAM.

Cancelar una espera local invalida su representación y puede solicitar aborto de transporte; no cancela un hecho financiero ni prueba cese del servidor. No crea fondos libres ni libera capacidad técnica. C24 es una intención empresarial distinta y controlada. Primera versión de UI usa actualizaciones explícitas; lecturas respetan el máximo de retry API, sin retry automático de CALC, comandos o export.

Tokens, edición y caché de negocio viven sólo en memoria; sin localStorage/sessionStorage/IndexedDB, cookies de negocio, service worker o precarga pública. Logout/revocación/fallo de sesión/cambio de personaje neutralizan DOM, árbol accesible, datos, anuncios, selecciones y blobs, invalidando respuestas en vuelo. Ocultación, desconexión o restauración por foco/historial/bfcache exigen revalidación antes de presentar. No se promete recuperar bytes ya entregados. Limpiar la pantalla no prueba revocación en servidor.

## 7. Export, reset y evidencia

E01 exporta sólo JSON tipado de la proyección autorizada. El resumen muestra ámbito/run/generación/corte, versión, formato y límites; el cliente solicita referencias/inputs permitidos y no envía una tabla autoritativa. El servicio reconstruye y revalida. Se conservan límites conjuntos de **1.000 registros y 1.048.576 bytes del JSON final UTF-8**, incluido envelope; no truncar, partir ni ocultar arrays de hechos. SHA-256 y longitud se transportan en descriptor externo al cuerpo hasheado, conforme al catálogo de API.

La UI verifica contexto, integridad, finalización y vigencia antes de ofrecer el blob efímero. Exceso, mismatch, cambio de permiso/versión o descarga incompleta falla íntegramente. Revocar URL de blob al invalidar/cancelar/terminar uso. Mensajes distinguen preparar, disponible y fallar; no anuncian que el archivo quedó guardado en el computador. Sin CSV, enlaces públicos, reimportación ni descarga convertida en permiso. Evidencia de un importe restringido requiere su misma protección.

C20 exige reconciliar trabajo anterior que aún pudiera confirmar, crea run/generación desde baseline y neutraliza contexto. Explica que reinicia la **simulación seleccionada**, conservando historia; lecturas/comandos/export ordinarios archivados quedan denegados. Linaje mínimo de reset se recupera por R09 actual autorizado, sin navegación general de archivo ni retransmisión de comandos antiguos. Un archivo ya descargado conserva su contexto histórico. C19 mueve sólo reloj financiero explícito, nunca sesiones, cuotas o deadlines; calendario/edad proceden del servicio.

## 8. Sistema visual, accesibilidad y adaptación

Se reutiliza VIS11: superficies `#F6F7FB/#FFFFFF/#EEF1F5`, texto `#17212F/#465466`, acción `#174EA6`, foco `#7C3AED`, estado informativo/advertencia/error/éxito con etiqueta, fuente sans de sistema y cifras tabulares. Espaciado 4/8/12/16/24/32 px; radio candidato 6 px. No se copia identidad de otra iniciativa ni de Credyt. Colores y medidas son candidatos, sin contraste medido.

Objetivo G51: **WCAG 2.2 AA**, sin conformidad acreditada. A12-01–18 se conserva como selección de pruebas, no inventario exhaustivo de conformidad. Las reglas siguientes son una aplicación concreta al nuevo recorrido:

| Prueba transversal futura | Condición observable y fuente |
| --- | --- |
| UI52-X01 · teclado/foco | Completar las seis tareas principales y salir de cada control; retorno al disparador; encabezado del nuevo espacio recibe foco tras navegación explícita. Sin tabla que atrape teclado. A12-01–04. |
| UI52-X02 · estados anunciados | Carga, resultado, conflicto y UNKNOWN visibles y anunciados una vez, sin leer cada celda/tecla ni mover foco por actualización local. [W3C estados](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). |
| UI52-X03 · tablas/gráficos | Encabezados, unidad, período, signo, población y alternativa textual preservados. No total de página presentado como total global. A12-05/06/17. |
| UI52-X04 · reflow | Mantener tareas a 320 CSS px; tabla 2D sólo con desplazamiento local necesario, no toda la página. [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). |
| UI52-X05 · contraste/tamaño | Medir estados reales, foco y texto; los objetivos FOI preferidos 44×44 no se confunden con el mínimo AA de 24×24 o sus excepciones. [W3C objetivos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). |
| UI52-X06 · foco no oculto | FOI propone foco totalmente visible; AA exige que no esté enteramente oculto por contenido del autor. Probar paneles, cabeceras y zoom. [W3C foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). |
| UI52-X07 · errores/revisión | Nombre visible en nombre accesible, error asociado y resumen navegable; revisar antes de confirmar efectos D6; volver a corregir sin envío. A12-04/12. |
| UI52-X08 · sesión accesible | Sesión/personaje y errores operables; si hay contraseña, permitir pegado y gestor, sin prueba cognitiva adicional innecesaria. [W3C autenticación](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html). |
| UI52-X09 · neutralización | Pérdida de autoridad y restauración no dejan dato en DOM, árbol accesible, anuncios, blobs o navegación. Verificar servicio por separado; A12-18. |
| UI52-X10 · carreras | Respuestas invertidas, edición durante preview, cambio de personaje y run no reemplazan contexto vigente ni duplican intención. |
| UI52-X11 · incierto y reintento | Timeout/recarga sin command_id local → reautenticar, R01/R02/R05/R10 propio ALL/PENDING; recuperar commit o bloqueo sin nuevo pago/reserva ni efecto cero inferido. |
| UI52-X12 · export íntegro | 1.001 registros, byte 1.048.577, truncamiento y permiso cambiado fallan sin archivo ofrecido como válido. |

Composición: una columna bajo48rem, agrupaciones hasta79rem y panel lateral desde80rem sólo si no oculta contenido; valores heredados como decisiones de diseño, no resultados probados. Zoom de texto200%, espaciado de usuario, nombres largos, negativos y N/D conservan lectura y función. Preferir panel de evidencia en flujo; si una implementación elige modal, debe cumplir foco interno, cierre y retorno apropiados del [patrón APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), sin presuponer que añadir ARIA resuelve el comportamiento. No animación informativa automática; respetar reducción de movimiento.

## 9. Trazabilidad y condición de entrega

[REQUIREMENT-TEST-MAP](evidence/REQUIREMENT-TEST-MAP.json) preserva literalmente los 56 criterios GWT de G51, uno positivo y uno negativo por requisito. Añade proyección/API, acciones, pasos futuros, responsable, revisor, escenarios WF e invariante. IDs de prueba `UI52-B1-Rnn-P/N` y `UI52-B2-Rnn-P/N` corresponden a evidencias aceptadas `E-B1-Rnn-P/N` y `E-B2-Rnn-P/N`. Los doce UI52-X son comprobaciones transversales adicionales, no nuevos requisitos de producto.

| Requisitos | Recorrido y frontera de comprobación |
| --- | --- |
| B1-R01–04 | Contexto, oportunidad, relaciones y derechos; R01–05, C01/C02. Aislamiento y derecho duplicado requieren servicio/PG, no sólo pantalla. |
| B1-R05–08 | Preview/comparación, versión y formalización; R05/R11, X01/X02, C03–06/C23. WF01/02/05. |
| B1-R09–10 | Evaluación explicable y decisión; R04/R05, C07/C08. Recomendación no equivale a aprobación. |
| B1-R11–14 | Caja/límites, reserva, programación y confirmación; R06/R10, C09–13/C24. WF03/04/09 y concurrencia real futura. |
| B1-R15–18 | Espera, mora, pagos/reversos y contribución; R05/R07/R08, C14–19. WF06–09; firma viernes–lunes3860min, no20min. |
| B1-R19–21 | Persistencia/reset, export y autoridad; R01/R02/R09/R10, C20, E01, A01–04. WF12 y revocación. |
| B1-R22–24 | Proceso accesible, explicación y demo reproducible; todos los espacios, X03, guion G51 y UI52-X01–12. |
| B2-R01–04 | Programa, elección, exposición y recuperación; R12/C21/C22 más rutas compartidas. WF10/11 y regresión B1. |

Construcción CDX-B1-06 puede usar dobles contractuales después del fundamento; eso demuestra únicamente presentación/estado bajo ese doble. Integración con API, PostgreSQL, autoridad, concurrencia y export requiere CDX-B1-07 y revisión independiente PE-07. B2 tiene su propia entrega y regresión; no se declara completo por mostrar una cotización.

Cada evidencia futura incluye commit del producto/contratos/implementación, fixture materializado y hash real, entorno/versiones, contexto/principal efectivo, input/expected independiente/observado, resultado, captura/log seguro, defecto y revisor. Una captura no prueba dinero o seguridad. Tampoco el guion asistido acredita defensa personal del propietario.

**Cierre documental:** 28 requisitos y56 criterios preservados; ocho fuentes históricas recuperadas; lectura cruzada de versiones y correcciones registrada en PE06-SOURCES. Los cambios DOM52 se traducen a interfaz/oráculos, sin autoadjudicar cierre de revisión independiente. PE-00 debe fijar hashes integrados y resolver cualquier diferencia posterior; PE-07 revisa ese objeto. Ninguna aplicación, fixture, prueba accesible o acción financiera ejecutada. G52, CASH52 y programación requieren decisiones correspondientes; no se crean conversaciones permanentes ni ejecución en segundo plano.
