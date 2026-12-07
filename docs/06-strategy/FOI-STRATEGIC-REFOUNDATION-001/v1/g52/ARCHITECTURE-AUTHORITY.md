# FOI G52 — Arquitectura, API y autoridad del perfil LOCAL-D6

**TASK_ID:** SR001-G52-PE05-ARCH-AUTH · **AGENT_ID:** PE-05 · **Superior:** PE-00.  
**Fecha:** 2026-12-07, America/Santiago · **Versión:** ARCH52-001 V1.0-CANDIDATE.  
**Autoridad:** [G51 aceptado y despacho documental G52](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875).  
**Producto aceptado:** [FOI-PRODUCT-CONTRACT-002 y anexo](https://github.com/dante59/Financial/tree/624f9ac8e4c53f1cf018d25900c1b41ec3e78c82/docs/06-strategy/FOI-STRATEGIC-REFOUNDATION-001/v1/g51), commit 624f9ac8e4c53f1cf018d25900c1b41ec3e78c82.  
**main consultado por coordinación:** 187fcc4ea6dc274d2a9870cc0c02aff51816befd.  
**Estado:** DOCUMENTED, revisión solicitada. G52 no aceptado; programación, infraestructura y pruebas runtime NOT_RUN.

## 1. Decisión concreta y alcance

Se propone construir B1/B2 como monolito modular con un **perfil local de demostración aislado**, navegador, API TypeScript supervisada sobre Node y PostgreSQL local. Dominio, reglas y motor monetario se separan de HTTP, identidad y persistencia. Una sola entrada de negocio ejecuta comandos permitidos; no existe SQL, RPC, URL o escritura genérica suministrada por el navegador.

Es una **propuesta de ADR nueva para G52**: el transporte local Node y la identidad sintética sustituyen únicamente, en este perfil, el runtime Worker y el proveedor Auth previstos históricamente. Permiten definir y comprobar localmente el ciclo persistente sin instalar una réplica completa de servicios institucionales. No modifican el producto aceptado ni acreditan equivalencia con servicios cloud.

**GitHub + Cloudflare Worker + Supabase PostgreSQL siguen como destino futuro.** La promoción exige otro perfil con autenticación institucional, admisión distribuida, pooling, secretos, superficies y pruebas de equivalencia. No se habilita Data API como fallback. El mecanismo Supabase Custom Access Token Hook permanece antecedente para ese perfil; no se declara implementado ni validado por usar sesiones sintéticas locales. La documentación primaria describe un hook previo a emisión, pero no prueba nuestra atomicidad completa de sesión, hook, revocación y emisión. [EXT06]

| ADR | Decisión candidata | Consecuencia y límite |
| --- | --- | --- |
| ADR52-01 | LOCAL-D6: API Node supervisada, PG local y UI React/TypeScript prevista | Un entorno y una institución ficticia; sin exposición LAN/Internet ni migración automática al cloud |
| ADR52-02 | Única vía navegador → API → PG | Sin acceso navegador a tablas, funciones, Storage, Realtime o GraphQL de negocio |
| ADR52-03 | Motor puro con tipos DEC52; dinero exacto y fórmulas versionadas | La UI formatea; SQL conserva identidades/estados, no crea una segunda fórmula financiera |
| ADR52-04 | Comandos finitos y transacciones por ejecución | Estados persistentes D6 reemplazan sólo la exclusión histórica de DRAFT efímero; el historial anterior se preserva |
| ADR52-05 | Sesiones sintéticas del servidor, permisos actuales y principal efectivo separado | No equivalen a identidad institucional, firma jurídica ni segregación humana real |
| ADR52-06 | Admisión técnica durable, propietario con epoch y liberación por evidencia de cese | Deadline/lease nunca liberan por sí solos; pérdida de disponibilidad posible ante incertidumbre |
| ADR52-07 | Lecturas coherentes, revalidación fresca final y export íntegro | No caché positiva de autoridad, streaming protegido ni archivos parciales |
| ADR52-08 | Migración posterior mediante adaptadores y pruebas de equivalencia | Worker/Hyperdrive/Auth institucional son otro perfil, no features asumidas disponibles |

La guía de Cloudflare consultada muestra la conexión Worker–PostgreSQL y requisitos de drivers/compatibilidad. Respalda que existe ese destino técnico; no acredita compatibilidad de la aplicación local, conexiones configuradas ni capacidad de un plan. [EXT05]

## 2. Componentes y límites de confianza

| Componente lógico | Responsabilidad | Acceso permitido |
| --- | --- | --- |
| UI pública local | Seis espacios, captura de intenciones, accesibilidad, versión visible | Assets sin datos D6 protegidos incrustados; tokens y resultados sólo en memoria |
| Supervisor/admisión | Recepción acotada, tickets, control de procesos y entrega del buffer | Control privado limitado; sin fórmulas financieras ni SQL del usuario |
| Ejecutor de petición | Autoridad vigente, servicio de aplicación, motor y repositorio | Un trabajo identificado y una conexión de datos dedicada; sin procesos descendientes ni red externa |
| Dominio/motor | Fórmulas y predicados sobre entradas explícitas | Sin red, DB, reloj ambiental, azar o credenciales |
| PostgreSQL local | Autoridad, contexto, hechos, reservas, ledger, recibos y auditoría | Roles diferenciados; no owner/superuser/BYPASSRLS en runtime |
| Control/administración local | Sembrar identidades futuras, revocar, inspeccionar trabajo propio y recuperar entorno | Fuera de UI; privilegios distintos del lector/escritor de negocio |

No se inician esos componentes en esta unidad. Las versiones exactas, instalación futura y autorización están en el contrato PE-08. La observación de coordinación encontró Node 24.22.3 disponible y PostgreSQL/Docker fuera de PATH; eso no demuestra ausencia global, instalación de PG ni compatibilidad.

El perfil candidato escucha sólo loopback, con origen/Host exactos y puerto fijado en el manifiesto futuro. No admite origen comodín, cookies de autoridad, tokens en URL, service worker de datos, signup, correo, OAuth, credenciales de instituciones ni acceso a clusters de otros proyectos. Solicitudes a API desconocidas no caen al HTML de la SPA. Sólo métodos publicados; HEAD/OPTIONS no heredan una consulta de hechos.

Un proceso/credencial servidor comprometido está dentro de la base de confianza del prototipo; RLS no lo convierte en sistema inmune. Se conservará este límite en la demostración. La separación de roles debe comprobarse contra PostgreSQL real y no únicamente con dobles de prueba.

## 3. Contrato API y contexto

Namespace: **/foi/v2**, especificado en [API-COMMAND-CATALOG.json](evidence/API-COMMAND-CATALOG.json). Es inventario documental, no OpenAPI ejecutado ni servidor.

Todo comando C01–C24 usa estos campos de entrada, sin campos adicionales:

| Campo | Semántica |
| --- | --- |
| request_id | UUID de intento HTTP; no decide idempotencia |
| command_id | UUID de intención estable para reconciliación/repetición |
| command_type | Enum exacto de catálogo, ligado al handler permitido |
| institution_id / scenario_id / run_id / generation_id | Selectores no confiables; institución equivale al tenant histórico, sin alias duplicado |
| expected_run_revision | Entero no negativo en string canónico |
| expected_entity_revisions | Mapa acotado de objetos expresamente requeridos por el comando |
| contract_version / policy_version | Versiones exactas aprobadas, cotejadas con publicación |
| payload | Campos específicos allowlist, tipados y limitados |

El servidor deriva principal, sesión, epoch, grants, reloj de autoridad, publicación, ticket y versión efectiva. Rechaza principal_id, role, permissions, maker_id inventado, resultados monetarios, estados finales o saldos como instrucciones del cliente. Una referencia a un maker previo es evidencia que debe leerse desde el movimiento autorizado.

CAN52-001 fija la huella de intención sobre principal efectivo derivado por el servidor, command_type, contexto completo, revisiones esperadas, contract_version, policy_version y payload. Excluye request_id, tiempos de red, session_id, epoch, grants, tokens y secretos. command_id se conserva como clave de idempotencia separada, ligada permanentemente a actor y huella; otro principal no puede reutilizarla. La autoridad siempre se evalúa por separado.

El JSON canónico usa nombres ASCII de esquema cerrado o mapas de IDs permitidos, orden lexicográfico, UTF-8 sin BOM ni espacio externo, strings Unicode válidos preservados sin NFC y sólo escapes exigidos por JSON. Rechaza claves duplicadas antes del parser ordinario, NUL, surrogate aislado, no finitos, −0, notación científica y números de control fuera de enteros seguros; dinero/rates/revisiones son strings. Sólo economic_right_ids, condition_ids y financial_snapshot_ids se ordenan por ID, y allocations/partial_allocations por right_id, después de rechazar duplicados. Todas las demás matrices conservan su orden significativo: otra normalización requiere cambio de esquema. SHA-256 prueba contenido, nunca permisos. JSON.parse aislado no detecta claves duplicadas.

Tipos monetarios y ratios son los de [DATA-MONEY-CONTRACT.md](DATA-MONEY-CONTRACT.md). DEC52-MONEY contiene value string exacto de dos decimales o null, unit CLP, scale 2, status VALUE/NOT_AVAILABLE/BLOCKED y reason_code. Un comando que necesita dinero recibe importe conocido, nunca un objeto N/D que permita escribir. Ratios preservan fracción exacta y presentación separada. Fechas de valor/vencimiento se separan de timestamps UTC con milisegundos; la autoridad usa reloj real primario, no reloj D6.

Respuesta de comando: request_id, command_id, outcome CONFIRMED/REJECTED/UNKNOWN, contexto efectivo, revisión del efecto y revisión actual, versiones, simulated=true, event/receipt IDs permitidos y proyección mínima. No se devuelven secretos, grants completos ni cuerpos internos. Un recibo histórico confirmado puede devolverse como respuesta de repetición indicando su revisión original; no es una nueva ejecución ni se presenta como proyección actual.

Lecturas usan los mismos selectores/versiones pertinentes y cursores autenticados, sin depender de revision mismatch de un comando. Cursor opaco HMAC-SHA256 con clave local separada, expira a los cinco minutos o fin de sesión —lo primero— y liga sesión/principal, query/filtros/orden, manifest y revisión de run. Si cambia la revisión se reinicia la consulta; no se concatenan páginas de snapshots distintos. Las claves futuras sólo en runtime local privado; ningún cursor funciona como credencial.

Los límites compartidos son concretos: ID52 contiene 1–96 caracteres ASCII alfanuméricos, guion o guion bajo; VERSION52 es un ID publicado inmutable; REV52 es entero decimal string sin ceros iniciales, máximo 9223372036854775807. Request/command IDs usan UUIDv4 canónico minúsculo. TEXT52 permite 1–500 escalares Unicode y máximo 2.000 bytes UTF-8, con al menos un carácter que no sea White_Space; rechaza NUL/surrogates y controles salvo TAB/LF/CR, sin recortar ni normalizar. DATE52/TIMESTAMP52, dinero, tasas y magnitudes remiten a DEC52; los límites técnicos no amplían elegibilidad financiera. El catálogo fija presencia, variantes excluyentes y cardinalidad: no queda un «bounded text» a criterio del implementador.

R01 es el bootstrap: acepta únicamente limit/cursor opcionales, sin contexto ni versiones preseleccionados, y devuelve los selectores/versiones concedidos. Las demás lecturas exigen el contexto y publicaciones del catálogo; un selector de path no se duplica en query. Sólo las rutas de lista admiten paginación, con limit 1–100/default 50 y cursor autenticado ligado a actor/sesión/consulta/revisión, máximo cinco minutos y nunca después de expiración. Claves query desconocidas/repetidas y cuerpos GET se rechazan. X-FOI-Request-ID lleva el UUID de transporte; si existe request_id en el cuerpo deben coincidir. Ningún token entra en URL.

## 4. AUTH52-LOCAL: identidad sintética y autoridad

El operador futuro preaprovisiona un **presentador técnico** y ocho principales ficticios, con grants explícitos por institución/escenario/acción/proyección. No son cuentas de empleados ni usuarios de Credyt. El presentador tiene capacidad de seleccionar personajes autorizados y controlar reloj/reset; no tiene permiso financiero por esa capacidad. Los ocho perfiles de negocio son COMMERCIAL, OPERATIONS_FORMALIZATION, RISK, APPROVER, TREASURY_MAKER, TREASURY_CHECKER, COLLECTIONS y AUDIT_MANAGEMENT. OPERATIONS_FORMALIZATION es el perfil combinado aceptado en G51: C02 crea expediente bajo ese perfil, mientras C01/C03 pertenecen a Comercial. presenter.demo.control es una capacidad técnica separada, nunca un noveno perfil ni autorización financiera.

A01 autentica al presentador mediante credencial local aleatoria de 256 bits, creada únicamente en bootstrap autorizado, fuera del repositorio y de logs/URLs. Se almacena sólo su hash para comparación constante; no es una contraseña humana ni una recomendación de hashing de contraseñas. La sesión control dura como máximo sesenta minutos desde admisión inicial. A03 permite elegir sólo un principal de su allowlist; en una transacción revoca la sesión de personaje anterior y crea la nueva. El secreto bearer del personaje es aleatorio de 256 bits, hash persistido, vencimiento máximo diez minutos y nunca posterior a la sesión del presentador. No existe refresh que amplíe esa vida: A02 sólo revalida. Una emisión cuyo ACK se pierde requiere nueva autenticación/intercambio; no reabre el secreto antiguo.

La UI neutraliza datos protegidos antes de A03. El selector no es un role-header: la sesión efectiva se crea en el servidor, se liga al principal permitido y debe satisfacer autoridad actual en cada uso. Elegir personajes distintos permite demostrar maker/checker, pero un presentador sigue siendo una sola persona.

| Registro | Escritor autorizado | Condición de lectura |
| --- | --- | --- |
| principal, epoch, estado, vigencia | Administrador local privado | Principal habilitado, epoch actual, tiempo real confiable |
| grants y ACL/publicación | Administrador/publicador separados | Contexto/acción/proyección actuales; ausencia deniega |
| sesión de presentador/personaje | Admisor privado A01/A03; revocador separado | Hash de token, vínculo principal, límite absoluto y padre vivos |
| ticket técnico | Control de admisión acotado | Identidad/generación/owner epoch, estado y ámbito exactos |
| hechos/ledger | Servicio de comando autorizado | Sólo la unidad transaccional con revisiones y predicados verificados |

Suspender incrementa epoch y conserva tombstone; reactivar no resucita sesiones antiguas. Revocar un grant actual impide nuevas decisiones que empiecen después de su commit. Una fila de sesión, el nombre del rol o un token bien formado no sustituyen estas consultas. Perfil/schema/reloj desconocido o autoridad inaccesible produce denegación segura.

El perfil futuro Supabase debe restituir identidad primaria, getUser, vínculo de sesión proveedor y adapter del estado real más los controles FOI, con su hook/orden/permisos y pruebas. **AUTH14-HOOK/ADAPTER no se declara cerrado para ese perfil.** LOCAL-D6 es un reemplazo explícito del adaptador para un entorno sintético aislado, a aceptar en G52.

## 5. Atomicidad, revocación e idempotencia

PE-03 y PE-05 acordaron READ COMMITTED y serialización por run, sin tratar un snapshot antiguo como autoridad actual. Orden global: propietario/epoch técnico → authority_guard(environment_id) → scenario → run → hijos ordenados por clave contextual. Hay una única fila estable de guardia del entorno LOCAL-D6, creada antes de READY en bootstrap autorizado y nunca borrada/reemplazada durante runtime. Ausencia, entorno o epoch incompatibles fallan cerrado. La guardia existe independientemente de los grants: no basta bloquear las filas que casualmente encontró una consulta.

Toda decisión toma la guardia compartida **antes** de leer principal, sesión, grants, ACL o publicación y la conserva durante su transacción. Toda alta, modificación, baja, suspensión, revocación o cambio de publicación de esos registros toma la misma guardia exclusiva desde el inicio; incluye inserciones, filas ausentes, A01/A03/A04 y publicaciones. Así un nuevo grant o una ACL eliminada no eluden el protocolo. No se permite upgrade tras adquirir scenario/run. Sólo rutinas privadas auditadas pueden escribir autoridad; el mantenimiento requiere admisión CLOSED y participa del protocolo, sin DML general para la aplicación. Versiones de oferta/ledger son hechos de dominio, no una vía para editar grants.

Scenario compartido y run exclusivo protegen mutaciones de negocio/reloj; reset toma scenario exclusivo y runs ordenados. Una lectura mantiene run compartido durante la proyección. El control final de entrega usa una **nueva** transacción de la misma conexión y readquiere guardia compartida. El lock grueso del entorno acepta menor concurrencia de cambios de autoridad para este perfil pequeño; el diseño futuro distribuido necesitará prueba propia. El mismo cliente PG conserva todos los statements de cada transacción. [EXT04] La semántica de locks está documentada por PostgreSQL; nuestro protocolo todavía requiere pruebas. [EXT03]

Secuencia de comando:

1. Validación acotada y ticket técnico previo al trabajo de identidad.
2. Autenticación y autoridad mínimas; sin autorización inicial, no invocar repositorio de hechos.
3. Inicio transacción/locks según orden; revalidar autoridad, owner epoch y generación.
4. Buscar command_id dentro del contexto autorizado. Si existe con mismo digest/actor, devolver recibo original sin repetir efecto, antes de exigir la revisión actual del run. Otro contenido produce IDEMPOTENCY_CONFLICT.
5. Si es nueva intención, comprobar revisiones, tipos, relaciones, derechos, condiciones y estado; un unresolved intent incompatible impide otro intento sobre la misma operación/derechos.
6. Motor puro y validaciones: la misma transacción guarda cambios, flujos, exposición, reserva consumida/liberada, auditoría y recibo.
7. Commit; hacer control final de autoridad/publicación en una transacción nueva de la misma conexión dedicada, fuera del snapshot anterior, para entregar el buffer. Después cerrar esa conexión; no abrir conexiones de datos adicionales para el recheck.
8. Finalizar ticket sólo bajo prueba de cese. El estado técnico y el financiero se reconcilian por separado.

La autorización de una mutación se lineariza antes del commit mientras mantiene los locks de autoridad. Una revocación que confirmó antes de adquirirlos deniega; una revocación concurrente puede esperar a la transacción ya autorizada. No se deshace un efecto confirmado porque una revocación posterior impida entregar su respuesta. Se conserva el recibo y sólo se entrega bajo autoridad vigente. Permanece carrera final entre último check y bytes entregados; no se promete recuperar copias.

Rollback confirmado permite como máximo un retry interno de la transacción completa, misma intención, dentro del deadline y con nueva autoridad, antes de terminalizar su recibo. No se reintenta sólo el statement fallido. Commit/ACK incierto produce UNKNOWN y bloqueo de la intención; no se envía otra command_id. R10 recupera el recibo con nueva autoridad. Recibo confirmado prueba efecto identificado; NOT_FOUND solo no prueba efecto cero. ZERO_EFFECT_CONFIRMED exige prueba de que el trabajo anterior ya no puede confirmar y ausencia fresca de recibo de commit: es disposición terminal de esa command_id. Repetirla devuelve el cero histórico; sólo una nueva intención explícita, después de esa prueba y todos los controles actuales, puede intentarse nuevamente. El control técnico no escribe un FAILED financiero arbitrario. UNKNOWN de transporte puede ser overlay sobre un movimiento cuyo commit real todavía no se conoce.

Recargar pierde tokens/estado local, pero no el trabajo persistido: tras autenticar el mismo principal, R01 recupera contexto/publicaciones y R02 sus pendientes con objeto de referencia. R05 incluye hasta cien referencias propias pendientes o terminales recientes y señala continuación. R10 ofrece consulta por command_id o lista por object_id obligatorio, siempre en contexto/generación actuales; status=ALL por defecto también recupera commits cuyo ACK se perdió, y PENDING limita a intenciones sin disposición concluyente. Orden estable created_at descendente/command_id ascendente, con PAGE52; sin selector de actor ni payloads de otros personajes. Las intenciones de creación se indexan también por oportunidad/objeto fuente autorizado. Auditoría de otros actores usa R09 y sus grants, nunca el registro propio R10. Reset se recupera por linaje mínimo autorizado de R09 en la nueva generación. Ninguna búsqueda crea una intención nueva ni interpreta página vacía como efecto cero.

Reset no evita una operación incierta: requiere reconciliar trabajo de la generación que pudiera confirmar. Archiva generación, crea otra desde baseline y conserva trazas. Comandos/lecturas ordinarias/export de la generación archivada se deniegan; el audit actual sólo expone referencia mínima autorizada de reset/historia, sin abrir navegación de archivo general. Reconstrucción del nuevo baseline no toca grants/epochs/tombstones ni tickets técnicos.

## 6. LIMIT52-LOCAL: admisión, cese y recuperación

### 6.1 Alcance exacto de la garantía propuesta

Una instancia local autorizada comprende supervisor identificado, hijos de trabajo sin descendientes, PostgreSQL dedicado y canal de control privado. Se acota **trabajo admitido**, no todo coste del sistema operativo ni tráfico de red. No se extrapola a varios hosts, workers cloud o proveedores.

En estado READY, la rutina privada de admisión serializa sobre admission_owner/admission_ticket en PG. Antes de parsear en profundidad, consultar identidad, calcular o acceder a hechos, se necesita ticket de la versión de entorno y owner_epoch. Se admiten como máximo ocho tickets de trabajo no RELEASED en todo el entorno, contando PREAUTH/RUNNING/DRAINING/QUARANTINED. Antes de conocer sujeto, el ticket ya consume esa capacidad; no existe getUser o verificación costosa previa fuera del límite. Tras identificarlo, se aplica la subcuota por sujeto.

Políticas candidatas: cuerpo 32 KiB, profundidad JSON 8, página 100, respuesta/export 1.048.576 bytes y 1.000 registros; 120 admisiones por ventana móvil de 60 segundos global; 30 por sujeto, incluidas 6 CALC y 2 export; dos concurrentes por sujeto y sólo una mutación/CALC/export de él; dos login/intercambio simultáneos como máximo dentro de los ocho. Deadline de respuesta diez segundos desde recepción; el margen histórico de doce segundos sólo dispara observación/quarantine, nunca un aumento de capacidad.

Estas cifras son decisiones FOI, no desempeño observado ni cuotas de proveedor. El máximo global se expresa sin ocultar control: **ocho trabajos de datos/Auth más una operación privada de control serializada**, hasta nueve trabajos lógicos; máximo diez conexiones PG, ocho dedicadas a trabajos y dos privadas —una conserva el lock de propietario—. Admisión/inspección/recuperación comparten la única operación activa de control; su cola es finita y no ejecuta hechos generales. No se afirma que sólo haya ocho procesos o costes totales. El gateway rechaza exceso de entrada sin cola ilimitada; como máximo treinta y dos conexiones HTTP abiertas, cabeceras 8 KiB y recepción completa en dos segundos. Identidad inválida también cuenta intento. PG primario mide ventanas; reloj monotónico local limita duración. Cambiar reloj D6 no renueva tokens, cuotas ni deadlines.

### 6.2 Propietario, tickets y prueba de nacimiento

admission_owner contiene environment_id, fingerprint de cluster/host, owner_epoch monotónico, supervisor_instance_id, evidencia de nacimiento del proceso y modo CLOSED/READY/DRAINING/QUARANTINED. Un lock de sesión PG de propietario evita dos coordinadores activos; perderlo cierra inmediatamente nueva admisión. Obtenerlo después no autoriza a borrar tickets anteriores: su epoch y recursos siguen registrados.

Cada ticket tiene ticket_id y ticket_generation irrepetibles, owner_epoch, clase, intento, sujeto derivado cuando existe, estado, tiempo, proceso de trabajo exacto, backend PG exacto y evidencias de cese. El proceso se inicia con IPC privado y nonce, sin shell; no puede conectarse a datos ni ejecutar dominio hasta que su nacimiento esté registrado y reconocido. Una conexión de datos se registra con cluster, database, role, backend PID, backend_start, ticket/nonce y epoch antes del trabajo. No se confía en un application_name suministrado por cliente.

Los registros son durables antes del efecto que autorizan. Una falla entre spawn/conexión y confirmación de identidad queda como nacimiento incierto, ticket ocupado y cuarentena. El dueño nuevo debe asumir que puede existir trabajo previo. Todos los comandos vuelven a comprobar owner_epoch bajo lock; el fence nuevo no permite commit tardío como trabajo de la generación nueva.

### 6.3 Cancelar no significa terminar

Estados técnicos: ADMITTED → RUNNING → DRAINING → RELEASED; incertidumbre desde cualquier activo → QUARANTINED; sólo evidencia de cese autoriza pasar de quarantine a RELEASED. Deadline o disconnect cierran entrega y piden cancelación cooperativa por el IPC exacto; no liberan ticket ni reserva financiera.

Node distingue señal enviada de proceso terminado y advierte que los descendientes no desaparecen necesariamente al matar al padre. [EXT01] Por eso el perfil no ejecuta shells ni permite hijos no registrados, y no usa killed=true como prueba.

**Prueba normal de cese:** el supervisor conserva handle de su hijo y recibe exit+close; además una consulta primaria fresca confirma ausencia de su backend registrado después de cierre/rollback. Si nunca pudo abrir conexión, el protocolo de nacimiento debe demostrar ese estado. El worker no puede autocertificar ambas condiciones mediante un mensaje DONE.

PG documenta que cancelar una query o enviar una señal no demuestra necesariamente terminación; la variante con espera de terminación tiene otro resultado. [EXT02] No se propone automatizar pg_terminate_backend sobre un PID descubierto ni OS-kill sobre un PID redescubierto: una comprobación previa no elimina la carrera de reutilización del PID. Application_name o identidad incompleta jamás autorizan señalar otro proceso. Si no hay vínculo y prueba suficientes, se conserva cuarentena.

La inspección de actividad usa una transacción nueva por observación; los snapshots estadísticos pueden permanecer cacheados dentro de una transacción. [EXT07] Una capacidad privada acotada sólo devuelve presencia/ausencia/ambigüedad del backend registrado en un ticket propio; no acepta PID libre ni expone pg_stat_activity, queries o sesiones ajenas. El propietario de esa capacidad es distinto del rol de negocio, con objetos calificados, search_path fijo y sin SQL dinámico. Si permisos o estadísticas no permiten decidir, devuelve AMBIGUOUS y conserva quarantine. La ausencia de una fila en una lectura antigua o un contador de consultas no demuestra cese. La ausencia del backend tampoco sustituye el exit del hijo, ni el exit prueba el destino de su commit.

Liberar es una comparación atómica de ticket_id/ticket_generation/owner_epoch y prueba registrada, con historial append-only. R1 no puede liberar R2 aunque comparta sujeto o se haya retrasado su callback. Una evidencia incompleta no se convierte en liberación administrativa manual.

### 6.4 Fallo, reinicio y control de recuperación

Se mantiene un canal privado acotado independiente de los ocho tickets de trabajo para inspeccionar dueño/tickets, comprobar recibos concretos, suspender nueva admisión y registrar pruebas. No sirve consultas de negocio generales, login público, export o comandos financieros; no concede grants ni altera saldos. Su credencial/control local pertenece al launcher autorizado y no se entrega al navegador. Revocar todas las sesiones/principales FOI no revoca implícitamente esta capacidad técnica distinta: sólo puede cerrar/reconciliar trabajo ya registrado, jamás actuar como sujeto financiero. Su propia revocación o fallo deja el entorno cerrado hasta recuperación administrativa autorizada.

Si todos los tickets quedan en quarantine, este canal puede reconciliar, pero no declara que haya terminado trabajo sin evidencia. Si el supervisor perdió los handles o existe nacimiento ambiguo, el entorno queda CLOSED/QUARANTINED. Recuperar disponibilidad requiere prueba del cese de la instancia local exclusiva y sus backends; si no se puede obtener, solicitar parada controlada del entorno dedicado con aprobación/identidad de operación adecuada. No se toca un proceso por parecido de nombre, un puerto conocido de otro proyecto, el cluster de CONACHE ni un servicio compartido.

La desaparición del lock de propietario significa que terminó esa sesión de control, **no** que todos sus hijos/queries terminaron. El reemplazo obtiene epoch nuevo sólo bajo control de recuperación; conserva tickets no liberados, bloquea nuevos trabajos incompatibles y rechaza reportes tardíos del dueño anterior. Restaurar backup no restaura autoridad vieja como vigente: requiere epoch/fingerprint de entorno nuevo y reconciliación; otro gate debe aprobar restauración.

Esta elección sacrifica disponibilidad ante incertidumbre. Puede atascar la demo hasta intervención, sin violar el límite admitiendo más trabajo. La prueba G53/G54 debe medirlo y permitir mejorar el supervisor mediante cambio revisado, nunca timeout-reap silencioso.

**Estado de B04:** mecanismo local documental especificado para revisión; runtime NOT_RUN. B04 histórico no queda cerrado globalmente. El perfil cloud distribuido y su equivalencia permanecen pendientes; no basta llevar un contador a otro servicio.

## 7. Catálogo, permisos y estados

El catálogo adjunto enumera doce lecturas R01–R12, tres cálculos puros X01–X03, veinticuatro comandos C01–C24, un export E01 y cuatro operaciones de sesión A01–A04. Toda operación se liga a requisitos B1/B2 y a pruebas futuras.

| Capacidad | Principal funcional autorizado, además de grant contextual |
| --- | --- |
| Necesidad, cotización y comparación | Comercial |
| Expediente, evidencias y firmas D6 | Operaciones/formalización |
| Evaluación | Riesgo |
| Decisión | Aprobador |
| Reserva, solicitud de liberación, programación y prórroga documentada | Tesorería maker |
| Confirmación de desembolso/liberación y registro de servicio de deuda | Tesorería checker |
| Recibo, aplicación y reverso de aplicación | Cartera |
| Lectura/evidencia/export | Proyecciones concedidas a perfiles; export requiere grant adicional |
| Reloj/reset | Capacidad técnica presenter demo.control, sin autoridad financiera |

C11 exige checker diferente del maker solicitante; C13 exige distinto del maker del movimiento. C09 rechaza déficit de recursos: residual exactamente cero tras reserva/buffer no es déficit si todo lo demás cumple. C17 sólo registra la extensión original D30→D40 una vez, sin cadenas de diez días; C18 liquida una sola vez el préstamo pendiente completo al vencimiento vigente D30/D40/D61, sin parcialidad, prepago, fecha o importe arbitrarios.

C15 separa EXPLICIT y PRO_RATA. El primero recibe hojas únicas right_id/importe y las conserva si válidas; el segundo recibe derechos y total, y calcula ALLOC52-1 con saldos actuales bajo el mismo lock, sin aceptar hojas calculadas por cliente. Son payloads excluyentes. C16 APPLICATION_REVERSE revierte **aplicación de pago**, nunca solicitud financiera ni caja. C06 toma perfiles de firma exactos de producto/programa: dos perfiles B1, requisitos versionados propios al activar B2. C22 vincula elección a quote_version_id exacta; cambios materiales invalidan su vigencia sin borrar la elección histórica. C21/C22 no crean programas arbitrarios. CASH52 se incorpora como precisión de ingeniería candidata de PE-02, pendiente de aceptación G52 y lectura de las correcciones. U es el total confirmado aún no aplicado, derivado de recibos y aplicaciones netas. Asignable inmediato = caja − reserva de caja ocupada − buffer − U, antes de otros compromisos fechados deducidos una sola vez. Recibir aumenta caja y U por igual; aplicar disminuye U sin cambiar caja; reversar restaura U/cartera sin cambiar caja ni deuda ya servida. Reserva, confirmación y servicio revalidan recursos/compromisos atomizados, sin doble resta del movimiento y su reserva. Una corrección válida puede revelar asignable negativo: se conserva, se muestra déficit y se bloquean nuevas salidas insuficientes; reaplicación correctiva válida sigue permitida. R06/R07 muestran las magnitudes separadas. No hay clasificación libre, liberación de U, devolución o reverso de caja. U no es capital propio, utilidad ni retención H; esto no determina propiedad jurídica institucional. Véase [revisión de dominio](DOMAIN-REVIEW.md), §3.

C19 sólo avanza reloj D6 con motivo, de forma monotónica y bajo run lock. C20 sustituye generación bajo el protocolo anterior. No hay endpoint público para aprobar automáticamente, cambiar cupos, marcar READY, fijar FAILED/UNKNOWN, inventar efecto cero o escribir saldo. RELEASE_REQUESTED y CONFIRMED continúan separados; vencimiento no libera.

Errores HTTP se distinguen de estado financiero:

| HTTP / code | Uso |
| --- | --- |
| 401 AUTHENTICATION_REQUIRED | Token inválido/vencido; retirar datos protegidos |
| 403 ACTION_DENIED | Acción denegada en contexto propio ya conocido |
| 404 UNAVAILABLE | Objeto ajeno/inexistente indistinguible, sin consulta global previa |
| 409 CONTEXT_STALE / REVISION_CONFLICT / IDEMPOTENCY_CONFLICT | Contexto, generación, revisión o intención incompatibles |
| 422 VALIDATION_FAILED | Input o precondición de acción fuera de contrato, incluyendo NUMERIC_LIMIT y CASH_UNAVAILABLE; sin clamp |
| 429 RATE_LIMITED | Cuota conocida excedida; sin retry automático de mutación |
| 503 AUTHORITY_UNAVAILABLE / DEPENDENCY_UNAVAILABLE | Autoridad, DB, precisión o control no disponible; sin cifra utilizable |
| 504 DEADLINE_EXCEEDED | Venció respuesta; en comando puede acompañar outcome UNKNOWN |
| 500 INTERNAL_ERROR | Invariante inesperada; no encubrir como error del usuario |

Una medida N/D válida viaja en representación 200 autorizada con null/motivo. Una caída de Auth o SQL no se traduce en N/D financiero. R10 sólo revela referencias/recibos propios al actor vigente; auditoría de terceros requiere R09 y grant explícito. Una lectura desconocida no afirma efecto cero.

## 8. Exportación, observabilidad y seguridad de salida

E01 reconstruye una proyección permitida desde datos/contratos actuales, recalcula las magnitudes que correspondan y coteja digest/versiones. Buffer completo antes de recheck final. Límite conjunto de 1.000 registros y 1.048.576 bytes UTF-8 del archivo completo, incluidos envelope, escapes y metadatos. El byte siguiente o registro adicional falla íntegramente; nunca recorte silencioso.

Las respuestas protegidas no exportadas también se limitan a 1.048.576 bytes completos, sin truncado; una proyección excesiva falla con VALIDATION_FAILED/PROJECTION_TOO_LARGE. Query completa máxima 4.096 bytes; esto no autoriza un payload o contexto nuevo.

Descriptor de descarga separado contiene nombre seguro, SHA-256, cantidad de bytes/registros y contexto; no se incluye un hash autorreferencial dentro de los bytes que identifica. JSON tipado, no CSV, enlace público ni importación de resultados. Desconexión/truncamiento no acredita archivo válido. Todo contenido protegido usa no-store; ETag no reemplaza revalidación.

Auditoría mínima: evento/command/ticket IDs, actor ficticio, contexto, versiones, decisión/código, instantes, digests y transición permitida. Sin token, secret, credencial, payload Auth, query SQL, cuerpo rechazado o datos de otra ejecución. Registro técnico de rechazos puede persistir aunque el dominio quede sin efecto. Retención y export autorizados se fijan en el contrato PE-08; la aplicación no borra trazas para limpiar la demo.

La UI elimina estado de memoria/DOM/árbol accesible/anuncios/blob al cambiar autoridad; foco, historial y reconexión revalidan. Cancelación lógica evita presentar una respuesta vieja, pero no certifica cese servidor. Se escapan textos y no se ejecutan links/HTML de fixtures o explicaciones.

## 9. Pruebas técnicas futuras y criterios de suficiencia

Todas las siguientes son **NOT_RUN** y no se suman a comprobaciones documentales como software probado:

| ID | Oráculo técnico futuro |
| --- | --- |
| ARCH52-Q01 | Eludir API vía DB/REST/RPC/GraphQL/Storage no devuelve hechos ni metadatos del ámbito |
| ARCH52-Q02 | Principal/role/contexto falsificados no cambian autoridad ni llaman hechos tras deny |
| ARCH52-Q03 | Token/epoch/grant revocado antes de snapshot nuevo deniega; restauración de principal no revive sesión |
| ARCH52-Q04 | Dos sesiones ordenan revocación/locks/commit/recheck; documentar efecto ya confirmado y respuesta retenida |
| ARCH52-Q05 | Maker=checker, firma vieja, reserva vencida o cupo/fondos insuficientes bloquean confirmación |
| ARCH52-Q06 | Dos comandos sobre mismo derecho: un solo efecto; idempotencia igual retorna recibo histórico; digest distinto409 |
| ARCH52-Q07 | ACK perdido tras commit → UNKNOWN cliente → recibo confirmado; cero segundo movimiento |
| ARCH52-Q08 | Ausencia de recibo con query activa no permite nuevo efecto ni libera hold |
| ARCH52-Q09 | Ocho tickets activos y Auth inválido no admiten noveno trabajo; límites globales antes de Auth |
| ARCH52-Q10 | R1 supera diez/doce segundos, sigue activo: ticket ocupado; R2 no aprovecha caducidad |
| ARCH52-Q11 | Callback tardío de R1 no libera ticket/generación R2 |
| ARCH52-Q12 | Child exit sin backend ausente, o backend ausente sin child exit: quarantine, nunca release |
| ARCH52-Q13 | Supervisor reinicia/pierde lock; dueño anterior vivo, spawn gap y PID reutilizado no provocan señal ajena ni readmisión |
| ARCH52-Q14 | Ocho cuarentenas: control privado sigue acotado; no bypass financiero y no reap por edad |
| ARCH52-Q15 | Reset concurrente con comando/UNKNOWN espera o rechaza; generación antigua no actúa/exporta sobre nueva |
| ARCH52-Q16 | Export exactamente en límites válido; registro1001/byte1048577 falla íntegro; cambio de permiso descarta buffer |
| ARCH52-Q17 | Sesión A→B y error/rollback: cero contexto residual; principal exchange ACK perdido no revive A |
| ARCH52-Q18 | Texto multibyte/escapes, claves duplicadas, orden y números fuera de contrato validan CAN52/DEC52 de forma independiente |
| ARCH52-Q19 | Startup con fingerprint ajeno, exposición no-loopback, schema desconocido o control no recuperado permanece CLOSED |
| ARCH52-Q20 | Cloud/provider profile no puede activarse reutilizando bandera LOCAL-D6; falta de equivalencia bloquea |
| ARCH52-Q21 | Inserción/eliminación concurrente de grant/ACL o cambio de publicación toma la guardia estable exclusiva; ninguna decisión cruza autoridad obsoleta por ausencia de fila |
| ARCH52-Q22 | Recarga sin command_id: R01 sin contexto previo y R10 propio por objeto recuperan pendiente o commit; no muestran otra identidad ni producen un nuevo efecto |
| ARCH52-Q23 | CASH52 candidato: recibo/aplicación/reverso conservan caja y U; corrección tras servicio puede revelar déficit sin reabrir deuda; nuevas salidas insuficientes fallan |

La trazabilidad completa de 28 requisitos y 56 criterios está en el contrato UI y catálogo adjunto. Pruebas de DB, Auth local, concurrencia, procesos y red necesitan el entorno autorizado real; dobles de UI o revisión de MD no sustituyen esa evidencia.

## 10. Fuentes, lectura y cierre

Se recuperaron completos y cotejaron Git blobs de PE05 #34, SA13 #23, SA14 #29, SA20 #26 y PE07 #15, a los SHAs de [PE05-SOURCES.json](evidence/PE05-SOURCES.json). Lectura sustantiva focalizada en arquitectura, autoridad, revocación, límites, API y dictamen vigente; no se afirma auditoría nueva de cada fila histórica. G51 se consumió en las secciones de alcance/requisitos, estados, invariantes financieros, Codex y revisión.

Fuentes técnicas primarias consultadas el 2026-12-07:

- EXT01: [Node 24, child_process](https://nodejs.org/docs/latest-v24.x/api/child_process.html). Recuperada versión documental24.23.0; entorno observado24.22.3. Señal, exit y close son conceptos distintos; equivalencia exacta de patch pendiente de pruebas.
- EXT02: [PostgreSQL18, administración](https://www.postgresql.org/docs/18/functions-admin.html). Señal/cancelación/terminación y sus retornos; no se ejecutaron.
- EXT03: [PostgreSQL18, locking](https://www.postgresql.org/docs/18/explicit-locking.html). Locks y duración; no prueba nuestro orden ni ausencia de deadlock.
- EXT04: [node-postgres, transacciones](https://node-postgres.com/features/transactions). Un cliente por transacción; ninguna dependencia instalada.
- EXT05: [Cloudflare, PostgreSQL](https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/). Destino y requisitos de integración; no provisión ni compatibilidad FOI comprobada.
- EXT06: [Supabase, token hook](https://supabase.com/docs/guides/auth/auth-hooks/custom-access-token-hook). Perfil futuro separado.
- EXT07: [PostgreSQL18, actividad y snapshots](https://www.postgresql.org/docs/18/monitoring-stats.html). Observación fresca y campos de identidad del backend.

**Cierre propuesto:** aceptar o modificar estas ADR y contratos en G52, conservando su alcance LOCAL-D6 y condiciones de ejecución. La salida histórica de G52 también exige autorización expresa de programación local: sigue ausente. B04 local es diseño candidato, B04 runtime y cloud siguen pendientes. Ninguna app, SQL ejecutable, Codex, Figma, servicio, infraestructura, credencial ni operación financiera se creó o ejecutó aquí.
