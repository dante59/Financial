# G52 — Contrato de construcción y preparación Codex

**ID:** FOI-BUILD-CODEX-CONTRACT-002 · **Versión:** BUILD52-1 CANDIDATE.  
**TASK_ID:** SR001-G52-PE08-BUILD-PREP · **AGENT_ID:** PE-08 · **Superior:** PE-00.  
**Fecha:** 2026-12-07, America/Santiago · **Issue:** [#9](https://github.com/dante59/Financial/issues/9).  
**Autoridad documental:** [decisión y despacho registrados](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875).  
**G51 aceptado:** `624f9ac8e4c53f1cf018d25900c1b41ec3e78c82`.  
**Estado:** DOCUMENTED_CANDIDATE; revisión especializada/integrada identificada por separado. **IMPLEMENTATION_AUTHORIZED=false; CODEX_READY=false; CODEX_DISPATCH=NOT_SENT.**

## 1. Resultado previsto y autoridad

Este contrato especifica cómo empezar la construcción local del producto aceptado, conservar su reproducibilidad y distinguir cada prueba de su expectativa. El primer lote será **CDX-B1-01, fundamento local**: contratos, materialización sintética, esquema, autoridad, supervisor, admisión y pruebas técnicas acotadas. No es el recorrido completo B1 ni demuestra G53 por existir un servidor o una tabla. La interfaz y el flujo financiero se integran en lotes posteriores.

La aceptación G51 no autoriza programación. CASH52-UNAPPLIED es una precisión conservadora candidata de G52: U deriva de recibos confirmados menos aplicaciones netas, y se protege frente a nuevas salidas. No está aceptada por el propietario antes de su decisión G52 ni determina propiedad jurídica institucional. El registro histórico de G52 exige contratos técnicos y autorización expresa de programación local; esa condición no se elimina. Esta entrega presenta la propuesta revisable y los ocho prompts completos en [DISPATCH-CANDIDATES](evidence/DISPATCH-CANDIDATES.json). Ninguno fue enviado a Codex. La autorización de documentos en PR DRAFT tampoco permite publicar código.

Se conservan los ocho IDs preparados en G51, el plan de construcción y los contratos PE-08/SA-PE-22/23/24 recuperados por SHA. Se reutilizan su CLAIM de escritor único, integración por evidencia, separación de rollback/restauración, observabilidad acotada y prohibición de promover un resultado sin autorización. La evolución concreta es LOCAL-D6 y la persistencia sintética aceptada, no una reescritura de los antecedentes. Las fuentes y profundidad de lectura están en [PE08-SOURCES](evidence/PE08-SOURCES.json).

## 2. Perfil de ejecución y aislamiento

LOCAL-D6 comprende navegador, API TypeScript supervisada y PostgreSQL dedicado. Un supervisor conserva el dueño/epoch técnico y admite como máximo ocho trabajos de datos/Auth más una operación privada de control serializada; máximo diez conexiones PG, ocho dedicadas y dos privadas. No hay pool entre hijos. Un hijo reutiliza su cliente para una transacción **nueva** de revalidación final y lo cierra. Cese de hijo y ausencia fresca del backend son pruebas distintas; timeout no libera capacidad. Toda decisión adquiere primero la guardia estable `authority_guard(environment_id)` compartida; toda mutación de principal/sesión/grant/ACL/publicación, incluidas altas y filas ausentes, exige esa misma guardia exclusiva desde el inicio. La revalidación final vuelve a adquirirla en transacción nueva; no basta bloquear grants ya existentes. Estos contratos proceden de [arquitectura](ARCHITECTURE-AUTHORITY.md), no de una supuesta garantía de Node.

Cloudflare Worker y Supabase PostgreSQL siguen siendo destino futuro. Auth institucional, hook, admisión distribuida, pooling y cancelación requieren equivalencia específica. No se declara cerrado AUTH14/B04 cloud por ejecutar un perfil local.

La observación de esta sesión pertenece al **ejecutor ChatGPT**, no al computador de Dante: Linux, kernel6.18.64, x86_64, glibc2.41 y UID efectivo1000 no privilegiado; Node24.22.3, npm11.19.1, pnpm11.25.0 y Git2.56.1. Se vio una ruta Codex, sin consultar su autenticación, versión efectiva ni capacidad de tareas. PostgreSQL y Docker no estaban en PATH: no se afirma ausencia global. La lectura de metadatos encontró Playwright1.62.1 en un runtime compartido; no es la dependencia propuesta1.65.2 ni prueba sus navegadores. No se inspeccionaron procesos, clusters o credenciales ajenos.

El primer perfil propuesto es Linux x86_64/glibc. Al despachar, PE-00 identificará el entorno autorizado, usuario no privilegiado, rutas absolutas, sistema/libc, binarios y permisos reales. Si el destino es Windows, WSL, macOS, otro CPU o runtime, se requiere un delta de entorno comprobado antes de instalar; no se promete portabilidad por copiar el prompt. Tampoco se concede acceso al escritorio porque exista una conversación Codex.

Dentro del worktree exclusivo se proponen estas rutas no versionadas: `.foi-local/` para entorno, datos PG, sockets, credenciales, logs y evidencia cruda; `.foi-tools/` para herramientas adquiridas expresamente; `.foi-cache/` para paquetes, `node_modules/` para dependencias del worktree y `.foi-build/` para salidas compiladas. Deben resolverse a rutas reales dentro del worktree, sin symlinks hacia otros proyectos. Permisos privados, Git ignore comprobado y fingerprint de entorno/cluster son condiciones anteriores a cualquier inicio. Nunca se reutiliza PG, secretos, puertos ocupados, sesiones ni configuración de CONACHE u otro proyecto.

Puertos candidatos fijos: API127.0.0.1:43170, UI127.0.0.1:43171 y PG127.0.0.1:55473, además de socket privado cuando corresponda. Host/origen exactos; no LAN, túnel o Internet. Si están ocupados se detiene el inicio y se propone otro manifiesto: no se mata el proceso ocupante ni se cambia silenciosamente de puerto. Runtime PG sin owner/superuser/BYPASSRLS; mantenimiento y control separados. Un usuario OS privilegiado bloquea `initdb` hasta contar con un entorno no privilegiado autorizado; no se crea otro usuario por inferencia.

## 3. Dependencias concretas y estrategia de versiones

Las versiones siguientes son **candidatas verificadas en metadatos primarios**, salvo Node/npm observados. No hay instalación, lock, resolución transitiva ni compatibilidad ejecutada. Las fuentes exactas y límites están en ENVIRONMENT-CONTRACT y PE08-SOURCES.

| Dependencia directa | Versión candidata | Uso y condición |
| --- | --- | --- |
| Node / npm | 24.22.3 / 11.19.1 | Runtime observado; volver a comprobar en el entorno futuro. npm es el único gestor propuesto |
| PostgreSQL | 18.7 | Minor soportado de la línea18; no es la versión mayor más nueva. Cluster nuevo y exclusivo |
| pg / @types/pg | 8.23.1 / 8.23.1 | Driver JavaScript, sin pg-native; un cliente por transacción |
| TypeScript / @types/node | 7.0.2 / 24.19.4 | Compilación CLI; no plugins internos del compilador. Los tipos Node se mantienen en la línea24 |
| React / react-dom | 19.3.1 / 19.3.1 | Presentación; sin SSR ni React Compiler adicional |
| @types/react / @types/react-dom | 19.3.3 / 19.3.0 | Tipos, sujetos a resolución estricta de peers |
| Vite / @vitejs/plugin-react | 8.4.1 / 6.3.1 | Desarrollo/build local de UI; no despliegue |
| Vitest | 5.1.2 | Pruebas puras y harness local; no licencia para sustituir PG con mocks |
| @playwright/test | 1.65.2 | Navegador futuro de pruebas UI/integración; dependencia playwright1.65.2 y revisión de Chromium coincidentes |

No se añaden ORM, microservicios, Redis, cola externa, CSS framework, fuentes remotas, Zod, tsx, SDK de IA o SDK cloud para este fundamento. CSS y fuente de sistema. La validación cerrada requiere rechazo de claves JSON duplicadas antes del parseo ordinario, tamaño/profundidad y dominios exactos; `JSON.parse` aislado no cumple CAN52. La huella incluye principal efectivo derivado, tipo, contexto, revisiones, contrato/política y payload; excluye sesión/epoch/grants/tokens/request_id/tiempo de red. command_id es clave separada ligada al actor y huella. Sólo se ordenan los conjuntos explícitos economic_right_ids/condition_ids/financial_snapshot_ids y las hojas allocations/partial_allocations por right_id después de rechazar duplicados; las demás matrices conservan orden. Si la implementación demuestra necesidad de otra dependencia, presenta propósito, pin/fuente/licencia/superficie y delta revisado antes de adquirirla.

Los campos engines de Vite, Vitest y Playwright consultados admiten la línea de Node propuesta; esa concordancia de metadatos no certifica la combinación. TypeScript7 y los binarios opcionales por plataforma hacen especialmente necesario materializar y revisar el lock en el entorno elegido. Ninguna vulnerabilidad ausente se deduce de una página npm.

### 3.1 Lock inicial y reproducción posterior

Primero se construyen los manifiestos con versiones directas exactas, sin rangos `^`, `~` ni etiquetas `latest`. La etapa autorizada de **resolución inicial** usa `npm install --package-lock-only --ignore-scripts --no-audit --no-fund --strict-peer-deps`, en el worktree vacío de dependencias y con red acotada al registry. Produce bytes reales de `package-lock.json`; no se inventa hoy su hash. PE-08 y PE-07 revisan árbol, integridad, licencias, URLs, scripts, paquetes nativos/optativos y peer conflicts. No se permite `--force` o `--legacy-peer-deps` para obtener éxito aparente.

Después de esa revisión se usa `npm ci --ignore-scripts --no-audit --no-fund --strict-peer-deps`. npm documenta que ci exige lock concordante y no lo actualiza; también elimina node_modules existente, por lo que sólo puede ejecutarse en la copia FOI identificada [NPM-CI]. Versiones transitivas y sus integridades pertenecen al lock; cualquier cambio posterior produce nuevo diff/lock y repite sólo las comprobaciones afectadas. La documentación consultada corresponde a npm11.21.3 y el observado a11.19.1: el preflight comprueba los flags utilizados, sin asumir características nuevas.

Los scripts de instalación están deshabilitados por defecto. Si un binario nativo requiere un lifecycle script, se inspeccionan los bytes/versiones del paquete y su red/archivos, se registra la excepción estrecha y se ejecuta sólo ese caso bajo la autoridad de setup explícitamente concedida. Una dependencia no inspeccionada o una exigencia de privilegios/sitios adicionales detiene esa etapa. No `curl|sh`, instalación global, cambios de HOME/CODEX_HOME, auditoría remota automática ni publicación npm.

### 3.2 Adquisición futura de PostgreSQL y navegador

Se prefiere un binario18.7 ya disponible y de procedencia comprobada en el entorno autorizado, con dependencias/versiones registradas. Si falta, la propuesta de primer lote permite **compilación local no privilegiada de la distribución oficial18.7**, sólo cuando ya exista toolchain adecuado: archivo `postgresql-18.7.tar.bz2`, SHA-256 publicado `441dfae4280cae3e0425e5f876f80559fb0731c140f1aae22b3e5a54d0411bfd`, leído desde el directorio oficial [PG-SRC]. Descargar no acredita integridad hasta cotejar bytes. Se revisa el archivo y se usa prefijo exclusivo `.foi-tools/postgresql/18.7/`; `configure`, `make` y `make install` sólo sobre esos fuentes y destino. La guía oficial permite prefijo propio [PG-BUILD]. Se registran compilador, flags y librerías; si faltan, se detiene sin apt/sudo/Docker ni cambios de sistema. No se modifica un cluster existente.

Inicializar e iniciar PG local es una acción nueva que requiere la aprobación de primer lote, no está cubierta por documentación. La configuración elegida liga encoding UTF8, locale, timezone, roles, permisos, puertos y fingerprint. Las credenciales sólo se generan después de autorización, permanecen fuera de Git y nunca se envían en logs. El supervisor queda cerrado hasta comprobar schema/manifest/control válidos.

El primer lote **no necesita instalar un navegador**. En CDX-B1-06/07 una autorización posterior deberá cubrir la descarga del Chromium correspondiente a Playwright1.65.2, URL/revisión/hash y cache exclusiva. No se invoca `npx` descargando implícitamente ni `install --with-deps` para modificar el OS. Las librerías de sistema faltantes bloquean esas pruebas; el Playwright compartido1.62.1 no es sustituto silencioso.

## 4. Contrato de comandos futuros

Los nombres siguientes son interfaz prevista de los scripts que deberá crear el fundamento. **No existen ni se ejecutaron en G52.** Cada script validará entorno/paths y sólo operará sobre FOI. Un nombre en esta tabla no autoriza cualquier contenido que se esconda detrás de él.

| Comando candidato | Efecto permitido bajo el lote futuro pertinente |
| --- | --- |
| `npm run env:check` | Inventario acotado y comprobación de rutas, versiones, privilegios, puertos y capacidad; sin credenciales en salida |
| `npm run db:prepare` | Crear exclusivamente cluster nuevo, roles y esquema aprobados, por migrador aislado; nunca sobre DB desconocida |
| `npm run fixture:verify` / `fixture:load` | Comprobar manifiesto D6 y cargarlo atómicamente sólo en generación autorizada; nunca aceptar archivos privados |
| `npm run typecheck` / `build:api` | Compilar contratos/API del lote; `build:web` sólo cuando exista UI autorizada |
| `npm run test:platform` | Identidad, contexto, persistencia, reset, RLS y admisión con PG real y harness de dos sesiones |
| `npm run test:money` | Oráculos exactos de motor, redondeo, ALLOC52, signos, límites y casos negativos |
| `npm run test:origination`, `test:treasury`, `test:portfolio` | Familias de dominio acotadas por sus lotes y datos |
| `npm run test:confirming` | Oráculos del lote B2 y derechos compartidos; requiere orden propia |
| `npm run test:ui` / `test:e2e` | Estado/accesibilidad y recorrido real respectivamente; dobles etiquetados, navegador versionado |
| `npm run test:security` / `test:integration` | Matriz negativa, concurrencia y recorrido ensamblado, con oráculos independientes |
| `npm run local:start` / `local:stop` | Iniciar/cerrar sólo procesos/cluster identificados del lote; stop no borra datos ni demuestra rollback |
| `npm run evidence:collect` | Copiar evidencia allowlist, retirar secretos y verificar contexto/commit; no autoaprobar resultados |

Las herramientas PG futuras (`initdb`, `pg_ctl`, `psql`, `createdb`) se limitan al cluster propio y SQL revisado del lote; psql no es puerta a clusters descubiertos. No se concede `pg_terminate_backend` por PID redescubierto ni kill genérico. Si se pierde identidad, CLOSED/QUARANTINED y recuperación controlada con evidencia. Dump/restore y destrucción de cluster no forman parte del primer lote; se proponen aparte.

## 5. Rutas, escritores y secuencia

El primer lote es dueño exclusivo de estos archivos raíz: `package.json`, `package-lock.json`, `.npmrc`, `.nvmrc`, `.gitignore`, `tsconfig.base.json`, `tsconfig.api.json`, `tsconfig.web.json`, `tsconfig.test.json`, `vitest.config.ts`, `playwright.config.ts`, `vite.config.ts`. No se modifica AGENTS.md ni contratos históricos. Un único manifiesto raíz administra dependencias inicialmente; no se crean ocho locks/workspaces competidores. Configuración de Codex no se escribe ni se permite auto-setup al abrir worktree.

| Unidad / responsable | Rutas exclusivas de código y evidencia propuestas | Dependencia y frontera |
| --- | --- | --- |
| CDX-B1-01 / PE-08 | Raíz enumerada; `packages/contracts/**`, `packages/fixtures/**`, `db/schema/**`, `db/migrations/**`, `apps/api/platform/**`, `tests/platform/**`, `docs/07-delivery/b1/foundation/**` | Primer lote; rutas runtime ignoradas separadas; no negocio financiero completo |
| CDX-B1-02 / PE-05 | `packages/financial-engine/**`, `tests/financial-engine/**` | Fundamento revisado; cálculos puros, sin llamadas financieras |
| CDX-B1-03 / PE-05 | `apps/api/modules/origination/**`, `tests/origination/**` | Fundamento e interfaz del motor fijada; dobles declarados hasta integrar02 |
| CDX-B1-04 / PE-05 | `apps/api/modules/treasury/**`, `apps/api/modules/disbursement/**`, pruebas homónimas | 02+03 revisados; reservas, deuda, movimientos y decisiones separadas |
| CDX-B1-05 / PE-05 | `apps/api/modules/portfolio/**`, `tests/portfolio/**` | 04 revisado y disposición financiera de no aplicado aceptada en ingeniería |
| CDX-B1-06 / PE-06 | `apps/web/**`, `tests/ui/**` | 01; presentación con dobles posible, no prueba de backend |
| CDX-B1-07 / PE-08 | `apps/api/composition/**`, `tests/integration/**`, `tests/security/**`, `tests/e2e/**`, `docs/07-delivery/b1/integration/**` | 02…06 revisados e integrables; PE-07 independiente |
| CDX-B2-01 / PE-05 | `apps/api/modules/confirming/**`, `apps/web/features/confirming/**`, `tests/confirming/**`, `docs/07-delivery/b2/**` | 07, nueva orden y cierre de escritores UI/B1 antes de transferir sus rutas |

Cada worktree conserva su propia allowlist de salidas generadas no versionadas; instalar desde lock en un lote posterior también exige que su orden incluya setup. Los puertos del primer perfil no habilitan instancias paralelas: PE-00 asignará y registrará manifiestos de entornos separados antes de esa tanda. Los prompts contienen los 28 campos obligatorios y los criterios específicos. Un contrato compartido, esquema o manifiesto que requiera cambio vuelve a su dueño mediante delta registrado; no se amplía una ruta por necesidad técnica. Las tandas02/03/06 pueden paralelizarse sólo con escritores/rutas y entradas fijados. Dos unidades del mismo rol siguen siendo unidades distintas; no se inventa un agente permanente por cada prompt.

**BASE_SHA no es el SHA del producto por defecto.** En el despacho real, PE-00 resuelve el commit de ingeniería **publicado y aceptado por el propietario**, verifica su árbol y registra el SHA en un recibo externo de activación. Para lotes posteriores usa el commit de integración revisado y expresamente autorizado. El futuro SHA no se inserta de manera autorreferencial en el archivo que lo determina. Los candidatos llevan null/UNRESOLVED y continúan NOT_SENT; eso es una condición factual previa a ejecución, no evidencia verde.

## 6. Propuesta precisa de primera autorización

**Estado: FIRST_LOT_PREPARED_NOT_SENT.** Después de publicar y revisar el paquete, PE-00 puede presentar esta decisión sobre su SHA exacto:

> Acepto el contrato de ingeniería FOI-ENGINEERING-CONTRACT-002 en el commit publicado indicado, incluidos LOCAL-D6, guardia estable de autoridad, CAN52 y la precisión CASH52-UNAPPLIED de fondos protegidos. Autorizo exclusivamente CDX-B1-01 con Codex en un entorno Linux no privilegiado identificado por PE-00: crear una rama y worktree locales exclusivos desde ese commit; programar únicamente las rutas del primer lote; resolver/revisar/fijar dependencias y ejecutar su instalación acotada sin scripts no revisados; si se necesita, compilar PostgreSQL18.7 oficial en prefijo local sin modificar el sistema; crear e iniciar un cluster FOI sintético exclusivo; materializar D6 y ejecutar las comprobaciones del fundamento. Autorizo commits locales de esa rama y el registro administrativo de resultados por PE-00. No autorizo push de código, PR de código, merge, cambios a main, workflows alojados, otros lotes, Figma, infraestructura cloud, servicios de pago, datos privados ni operaciones reales. Un cambio de entorno, permisos, dependencias o alcance fuera de este contrato vuelve a revisión.

La autorización propuesta comprende **setup local concreto**, no sólo escribir archivos. Si el propietario prefiere no permitir adquisición o cluster local, el lote quedará limitado y no podrá declarar las pruebas PG PASS. G52 documental y ese permiso se registran como decisiones distinguibles. La publicación Git de código se solicitará sobre un diff/commit concreto una vez disponible; el mandato documental actual no la sustituye.

Antes de cualquier mutación futura, PE-00 registra: aprobación, commit exacto de ingeniería, HEAD main vigente, rama destino y head esperado, PR/CLAIM equivalentes, escritores, rutas, entorno y permisos efectivos, fuentes/fixtures/políticas, comando permitido, revisión financiera, revisor independiente y condiciones de parada. Sin contradicciones ni rutas concurrentes se activa sólo01. Codex elegido no implica cuenta autenticada o capacidad verificadas.

Orden de ejecución futuro: preflight de sólo lectura → registro de activación → worktree/rama local exclusivos sin auto-setup → manifiesto directo y resolución de lock → revisión de scripts/árbol → instalación autorizada → PG aislado y esquema/seed → fundamento/negativos → diff y evidencia → revisión independiente. Las acciones Git permitidas serán lectura, fetch del repo canónico si la red lo permite, creación de rama/worktree nuevos y add/commit locales con archivos enumerados. No `git add .`, force-push, reset --hard, clean, rebase destructivo, cambio de rama ajena, merge o cherry-pick de trabajos no aprobados.

OpenAI documenta que worktrees comparten metadatos Git y que setup puede ejecutarse automáticamente; por eso se comprueba esa configuración antes de abrir uno [OAI-WORKTREE, OAI-LOCAL]. Las capas de sandbox, red y aprobación del entorno siguen vigentes [OAI-SECURITY]. Si una capacidad falta o una política rechaza una acción, se conserva el resultado parcial, se comunica el rechazo/causa y se propone una alternativa materialmente más segura; nunca se cambia una regla para eludirla. Estos documentos no prueban acceso a otro computador ni conversaciones permanentes creadas.

## 7. Evidencia, integración y criterio de suficiencia

Cada ejecución futura conservará manifiesto con producto/ingeniería/implementación por SHA, lock hash real, sistema/libc/binarios/build flags, fixture bytes/hash, fórmula/calendario/política, contexto y principales sintéticos, comando revisado, input, expected independiente, observado, resultado, duración, logs seguros, defecto y revisor. Hash de un Markdown no se declara hash de un seed inexistente. Captura de pantalla no demuestra atomicidad; tests con doubles no acreditan RLS.

El fundamento debe demostrar arranque limpio y segunda reproducción, schema/fixture íntegros, aislamiento de contextos, permisos efectivos mínimos, revocación y cambio de principal, reset que conserva historia y no revive sesiones, inserción/eliminación concurrente de grants/ACL bajo guardia estable (ARCH52-Q21), recuperación propia tras recarga sin command_id (Q22), cese versus timeout, límite8+1 y reinicio con cuarentena. Las intercalaciones usan PostgreSQL real, dos sesiones y barreras determinísticas. No se sustituye con SQLite ni sólo con promesas/fakes. El alcance exacto de pruebas ARCH52-Q/DM52 y requisitos se fija en los catálogos: una familia relacionada no exige que01 implemente todo el producto.

02 verificará dinero exacto y fuentes independientes; 04 atomicidad/reservas/UNKNOWN y servicio íntegro único al vencimiento vigente, con extensión original D30→D40 una sola vez;05 aplicaciones/reversos/recuperación y CASH52 (ARCH52-Q23);06 estados accesibles/protección de U;07 recorrido completo, negativos y export. C15 distingue EXPLICIT y PRO_RATA con campos excluyentes; ningún total cero crea nueva aplicación. B2 liga elección a cotización/programa/obligación exactos y conserva firmas según versión del programa. B2 espera su orden propia y regresión B1. Integrar ramas requiere autorización y objeto de integración fijados, no se da por permitido mediante un prompt futuro. PE-07 revisa por hash separado; el productor no aprueba su propia salida ni acepta gates.

## 8. Operación local, recuperación y costos

La política candidata es para D6, no una retención legal: logs técnicos allowlist, 10MiB por segmento y100MiB agregados, hasta siete días después del cierre del lote; limpieza explícita sólo de segmentos propios ya verificados/exportados. Si el presupuesto se agota, se bloquea nueva admisión que no pueda auditarse, sin borrar silenciosamente evidencia. Auditoría empresarial/recibos permanecen en PG durante la vida de la demostración; reset no los borra. Export saneado del lote se conserva con revisión en su evidencia, separado de logs crudos y secretos. No se registra token, cookie, cadena PG, secret, SQL completo, cuerpo rechazado ni dato ajeno.

Presupuesto local candidato: máximo1GiB para DB D6+logs/evidencia cruda y6GiB para toolchain/cache por entorno; disponibilidad y performance deben medirse. CASH52 separa caja de U protegido, reservas, buffer y compromisos fechados contados una vez. Recibir aumenta caja y U por igual; aplicar libera U sin mover caja; un reverso válido restaura U y cartera sin reabrir deuda servida. Puede revelar asignable negativo: se conserva la corrección y se bloquean nuevas salidas insuficientes, permitiendo reaplicación válida. C09 acepta residual exactamente cero cuando el resto cumple. Los límites de datos son los de DM52/API52 y pueden detener antes. Sin contratación ni cuotas de proveedor asumidas; el uso de la cuenta Codex requiere capacidad/política real. Costos, tiempos o rendimiento no se garantizan por seleccionar versiones.

Parar procesos propios conservando datos, revertir código, revertir esquema y restaurar un backup son operaciones distintas. El primer lote no autoriza eliminar el cluster ni restaurar snapshots. Una fase posterior deberá ensayar backup/restore en destino dedicado con aprobación propia; seed reproducible no equivale a recuperación. Restore no puede resucitar sesiones, grants, epochs ni tickets antiguos: crea fingerprint/epoch y reconcilia según el contrato de autoridad. No se promete RPO/RTO.

## 9. Estado de cierre documental

Esta entrega conserva ocho unidades candidatas; no instala ni ejecuta software y no crea chats permanentes. Los registros de versiones son metadatos y los criterios son futuros. `ENVIRONMENT_VERIFIED_FOR_BUILD=false`, `LOCK_MATERIALIZED=false`, `APPLICATION_TESTS=NOT_RUN`.

El próximo gate es la revisión de este conjunto exacto y la decisión del propietario sobre G52 y CDX-B1-01. Toda observación financiera material de PE-02 y hallazgo P0/P1 de PE-07 debe tener disposición antes de activar el lote afectado. La vigencia se determina por publicación/lectura posterior y aceptación del objeto; nunca por la existencia del prompt.

**Retorno de productor:** RETURNED_FOR_INDEPENDENT_REVIEW. Lecturas finales de PE-03/05/06 y dictamen PE-02 registradas en PE08-SOURCES. DREV52-4 cierra documentalmente los cinco hallazgos financieros, incluido program_id obligatorio/no nulo de supplier_election exclusivoB2. Se conserva la historia de los snapshots previos sin presentarlos como estado actual. La matriz UI final mantiene28 requisitos,56 criterios y12 pruebas transversales previstas; ninguna ejecutada. La revisión integrada PE-07 permanece pendiente sobre este objeto. G52, CASH52 y autorización de construcción todavía requieren decisión del propietario; CODEX_READY=false y NOT_SENT.
