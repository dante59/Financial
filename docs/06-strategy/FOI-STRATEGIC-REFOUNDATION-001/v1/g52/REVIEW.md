# G52 — Dictamen independiente integrado PE-07

**TASK_ID:** SR001-G52-PE07-REVIEW · **AGENT_ID:** PE-07 · **PARENT:** PE-00.  
**Fecha:** 2026-12-07, America/Santiago · **Objeto:** FOI-ENGINEERING-CONTRACT-002, candidato LOCAL-D6.  
**Estado:** REVIEWED_DOCUMENTARY. **Dictamen:** SUFICIENTE_DOCUMENTAL_PARA_DECISION_G52.  
**Hallazgos nuevos:** un P2, cerrado tras lectura de la corrección; cero P0/P1/P2/P3 abiertos.  
**Aceptación G52 y autorización de programación:** OWNER_DECISION_PENDING. Aplicación, PostgreSQL, concurrencia, accesibilidad, instalación y Codex: **NOT_RUN / NOT_SENT**.

## 1. Conclusión y autoridad

El paquete ofrece una base documental suficiente para que Dante decida G52 y, separadamente dentro de esa decisión, el alcance concreto de la primera construcción local. Especifica arquitectura, datos, dinero, autoridad, API, interfaz, límites, entorno, dependencias y criterios verificables. La revisión encontró una discrepancia entre cuatro representaciones API/modelo, solicitó su corrección al productor y la cerró únicamente después de releer los bytes corregidos.

Este dictamen **no acepta G52**, no autoriza programación y no acredita funcionamiento de los mecanismos descritos. La salida histórica de G52 incluye autorización expresa de programación local; permanece pendiente. La aceptación del producto G51 tampoco autoriza por sí misma código, instalaciones, un cluster, lanzamiento Codex, publicación de código o infraestructura.

Se consultaron directamente en GitHub `main` y el [registro de aceptación y despacho](https://github.com/dante59/Financial/issues/1#issuecomment-7487651875). `main` sigue en **187fcc4ea6dc274d2a9870cc0c02aff51816befd**, árbol **373bfd839e33487e86dc2498db1d8f3f0358515a**. G51 está aceptado para **624f9ac8e4c53f1cf018d25900c1b41ec3e78c82**, con B1 factoring CLP/30 días/H=0 y B2 confirming posterior. El comentario autoriza esta ingeniería documental y excluye todavía la programación. Se releyeron AGENTS, el gate histórico y las reservas relevantes de STATE/FOI; no se trató el estado antiguo de un documento como revocación de una decisión posterior registrada.

PE-07 no produjo los contratos revisados ni modificó archivos de productores. La independencia es de función dentro del mismo equipo de agentes, no una certificación institucional o auditoría externa. PE-00 conserva la publicación GitHub; este informe sólo acredita la revisión local identificada.

## 2. Objeto exacto e integridad

El objeto final es [REVIEW-INPUT-MANIFEST.json](evidence/REVIEW-INPUT-MANIFEST.json), SHA256 **e78ebfadaf7f9a55816f823d6efd6ef056f845e78f9672d7b9c36751c9a66f76**: **27 entradas y 817.265 bytes**. Se recalcularon longitud, SHA256 y Git blob SHA1 de cada entrada: **27/27 coinciden**. El manifiesto excluye su propio contenido, este informe, QA-FINDINGS y el recibo posterior de publicación; evita identificadores autorreferenciales.

El primer objeto revisado tenía 26 entradas/795.213 bytes. Su manifiesto exacto se conserva como [REVIEW-INPUT-MANIFEST-R1.json](evidence/REVIEW-INPUT-MANIFEST-R1.json), SHA256 **3143e62d5fdae8ef49d177791db6d6e65b84689af0a7344482bc6a686658fa85**. Se verificó también ese conjunto inicial antes de solicitar la corrección. El manifiesto final identifica los ocho cambios: siete archivos actualizados y la adición del manifiesto anterior.

| Contrato corregido leído | SHA256 final |
| --- | --- |
| DATA-MONEY-CONTRACT.md | `9e0675eda2018f396bfc2cd1369e5c367f72f922c6cfed72a8440ceac5b58f9c` |
| evidence/MODEL-CATALOG.json | `22ad3eadae80a7984e4f959b53c39573a0946ec759255f532728e09b3fdebc27` |
| evidence/TRANSACTION-ORACLES.json | `db630ece0fd6e77503a4e9a9ab79cda995674647fe3933a113f249234045108b` |
| evidence/PE03-SOURCES.json | `20481a01186d41be723df2bfd2e8844c2f72564d43be0d1ce843a12426a48113` |

El inventario completo con hashes y alcance de lectura está en [QA-FINDINGS.json](evidence/QA-FINDINGS.json). Se leyeron íntegramente los seis Markdown sustantivos; en JSON, contratos transversales, entidades, operaciones, mapeos, casos y campos materiales de despacho. Se analizaron estructuralmente todos los JSON. Los registros de fuentes se usaron para procedencia y secuencia de lecturas, sin afirmar que esta revisión volvió a auditar cada investigación histórica o página externa.

Las referencias anteriores de PE-02/PE-08 son snapshots reales de sus lecturas. No se sustituyen sus hashes antiguos por los nuevos ni se afirma que revisaron un delta que aún no existía. STATE y EXECUTION-REGISTER describen el instante previo a este readback; el presente dictamen constituye el evento posterior. La preservación remota de los 63 archivos estratégicos/G51 y la publicación del nuevo commit corresponden al recibo futuro de PE-00, no se dan por ejecutadas aquí.

## 3. Hallazgos y disposición

Se empleó P0 para incumplimiento crítico de autoridad/integridad; P1 para incoherencia material financiera, de seguridad o de alcance que impide recomendar la decisión; P2 para ambigüedad contractual corregible sin cambiar el producto; P3 para defecto editorial menor. No se rebaja una prueba runtime pendiente a hallazgo cerrado.

**G52-INT-01 — P2 — CLOSED_DOCUMENTARY.** En el primer modelo, los estados de oportunidad no coincidían con C01; C05/C21 admitían NEEDS_INFORMATION sin representación persistida explícita; C08 prohibía un techo para REJECTED, mientras el modelo no declaraba su ausencia. El riesgo era que el implementador inventara conversiones, perdiera pendientes o almacenara un importe que aparentara autorización.

| Frontera | Corrección comprobada |
| --- | --- |
| C01 → oportunidad | SIGNAL y CONFIRMED_NEED se conservan exactamente; los alias antiguos se rechazan. Confirmar necesidad no aprueba crédito. |
| C05 → evidencia | NEEDS_INFORMATION se conserva con evento/versión y no satisface VERIFIED; RECEIVED sigue siendo recepción inicial. |
| C21 → obligación B2 | NEEDS_INFORMATION mantiene la aprobación pendiente; no se transforma en APPROVED ni en rechazo implícito. |
| C08 → decisión | APPROVED/CONDITIONAL requieren monto conocido positivo. REJECTED omite approved_ceiling en API y conserva max_nominal=null; nunca cero, techo previo o límite seed. |

La corrección está en **MAP52-INT01 v1**, las cuatro entidades, §6.0 de datos y **TX52-46**. El caso negativo rechaza incluso un null enviado como techo de REJECTED; el null persistido es una ausencia tipada distinta. Se leyeron todos esos cambios y su coincidencia con API52, cuyo hash permanece **59a118f5aff3e3d4502f584c9cf9abe638d574926ad905bfa13b954bfacd362a**. No cambió G51, la interfaz, las fórmulas ni los 45 casos transaccionales anteriores.

La revisión financiera especializada **DREV52-4** conserva cinco hallazgos previos cerrados: protección de no aplicado, servicio/prórroga únicos, modalidades de reparto, residual cero y referencias B2 exactas. Se cotejaron sus resoluciones con el paquete. Son cinco hallazgos de PE-02, no cinco hallazgos nuevos de PE-07. El cierre del P2 integrado tampoco convierte CASH52 en decisión aceptada por el propietario.

## 4. Coherencia técnica y financiera evaluada

### Autoridad, concurrencia y resultados inciertos

La guardia estable del entorno evita depender únicamente de grants encontrados. Toda decisión la toma compartida antes de leer autoridad; toda alta, modificación o eliminación de principal, sesión, grant, ACL o publicación la toma exclusiva desde el inicio. Incluye filas ausentes y A01/A03/A04. La serialización de escenario/run conserva orden explícito; el recheck de salida usa una transacción nueva en la misma conexión.

La propuesta distingue revocación anterior de revocación concurrente: la primera deniega; la segunda puede esperar a una unidad ya autorizada. Una revocación posterior no deshace un commit, aunque impida entregar la respuesta. CAN52 liga principal efectivo, contexto, contenido y versiones; no cambia la identidad por nueva sesión del mismo principal. La búsqueda del recibo precede al rechazo por revisión antigua en un replay autorizado.

UNKNOWN conserva incertidumbre y bloquea intenciones incompatibles. NOT_FOUND no demuestra cero. ZERO_EFFECT_CONFIRMED exige prueba de cese y ausencia fresca de commit; terminaliza la intención original. R01/R02/R05/R10 permiten recuperar referencias propias después de perder la memoria del navegador, sin generar una operación nueva. Reset archiva y preserva historia, no limpia incertidumbre ni revive sesiones. Son contratos coherentes que requieren pruebas de intercalación posteriores.

### Admisión y cese

El presupuesto declarado comprende ocho trabajos de datos/Auth, una operación privada de control y diez conexiones PG; no promete sólo ocho procesos o coste total del sistema. La admisión precede al trabajo de identidad, cuenta cuarentenas y no libera por deadline/lease. La capacidad privada de recuperación puede inspeccionar trabajo propio sin convertirse en actor financiero.

Liberar exige hijo registrado terminado/cerrado, ausencia fresca de su backend o prueba de no nacimiento/conexión, y coincidencia atómica de ticket/generación/epoch. Perder el lock del dueño no demuestra que sus hijos hayan terminado. La identidad ambigua conserva cuarentena; no autoriza señalizar un PID redescubierto. El sacrificio de disponibilidad está explícito: una demo puede quedar detenida hasta recuperación autorizada. **SEC20-B04 runtime sigue pendiente**, igual que la equivalencia cloud y AUTH14 del perfil institucional.

Se contrastaron primarias [PostgreSQL: locks](https://www.postgresql.org/docs/18/explicit-locking.html), [estadísticas y snapshots](https://www.postgresql.org/docs/18/monitoring-stats.html) y [señales administrativas](https://www.postgresql.org/docs/18/functions-admin.html). Respaldan las distinciones utilizadas; no prueban el protocolo FOI. La reconsulta de Node24 falló; la [documentación oficial accesible de Node26](https://nodejs.org/api/child_process.html) corroboró exit/close y que killed no demuestra terminación. No se atribuye esa lectura a compatibilidad comprobada de Node24.22.3.

### Dinero, fondos y versiones

DEC52 fija strings exactos, unidades, escalas, fracciones, fronteras de redondeo y límites; N/D, cero y error técnico no se confunden. Validar antes del cast es material porque [numeric puede redondear una entrada a la escala declarada](https://www.postgresql.org/docs/18/datatype-numeric.html). ALLOC52 conserva suma y remanentes; C15 separa EXPLICIT de PRO_RATA y rechaza payloads mixtos. C17 limita una prórroga original D30→D40; C18 exige servicio íntegro único al vencimiento vigente, con evento y movimientos únicos por préstamo.

CASH52 protege U derivado sin cambiar caja: recibir aumenta caja/U; aplicar reduce U; reversar restaura U/cartera sin reabrir deuda servida. Una corrección legítima puede revelar asignable negativo y debe conservarse. Reservas, compromisos y pagos se cuentan una vez. Esta precisión y LOCAL-D6 son decisiones explícitas propuestas para G52, no ampliaciones aceptadas tácitamente.

Se realizaron **diez recálculos documentales focalizados**, Decimal60/half-up, todos coincidentes. Incluyen descuento en empate de centavo, fondeo, redondeo de tramos, residual cero frente a −0,01, CASH52 y B2. Ejemplos discriminantes:

| Comprobación | Resultado |
| --- | --- |
| CF30 calculado sobre suma exacta de tramos | 78.400,00; redondear 1+1+28 días por separado da 78.399,99 y es el método rechazado |
| Caja3.528.000 − U3.000.000 − buffer500.000 | Asignable28.000 antes de otros compromisos fechados |
| Reverso válido tras servicio: caja2.609.600 − U3M − buffer500.000 | Asignable−890.400; deuda servida sigue0 |
| B2:45.000 − 23.640 − 6.000 − 8.000 | MC1=7.360,00; cierre de caja2.622.960 |

Estos diez ejercicios no se suman a los 43 recálculos PE-02 ni a los 60 del productor como pruebas independientes de software: hay ejemplos compartidos y ningún motor ejecutado. Se comprobó que las 18 invariantes y los 12 WF copiados son exactamente los aceptados en G51. El grafo B2 liga programa/obligación/elección/cotización/firma por versiones; la entidad exclusiva supplier_election exige programa no nulo.

### Interfaz y construcción

Se verificaron **28 requisitos, 56 GWT literales**, referencias API existentes, 12 comprobaciones UI transversales y 23 de arquitectura. Los **46 casos transaccionales** finales son especificaciones NOT_RUN. Los seis espacios mantienen contexto, estados, autoridad, recuperación y evidencia; la UI no calcula caja, elegibilidad o contribución. Una persona puede presentar personajes sintéticos distintos, sin afirmar segregación humana institucional.

Los ocho despachos conservan 28 campos, dependencias sin ciclos y cobertura del producto. Todos siguen desactivados, con SHA de ingeniería y recibo de activación sin resolver. Sólo se propone **CDX-B1-01**: fundamento, contratos, fixture y plataforma local. No entrega todavía B1 completo ni cierra G53. Los otros siete lotes, B2 y cualquier publicación de código requieren órdenes posteriores.

El entorno observado pertenece al ejecutor, no al computador del propietario. Versiones candidatas y metadatos no acreditan lock, instalación, compatibilidad o acceso Codex. La resolución inicial, revisión de scripts, instalación acotada y PostgreSQL exclusivo necesitan el permiso de setup propuesto. Los contratos separan commits locales de push/PR de código; tampoco autorizan alterar otros proyectos, main, Figma o infraestructura cloud.

## 5. Condiciones pendientes y próximo gate

El propietario puede aceptar o modificar el objeto de ingeniería publicado, incluidos LOCAL-D6 y CASH52, y decidir si autoriza únicamente CDX-B1-01 con su setup local enumerado. Antes de activarlo, PE-00 deberá verificar publicación y SHA exactos, registrar la decisión, resolver entorno/CLAIM/rutas y capacidades reales. El SHA del futuro commit no se inventa dentro de este informe.

Siguen pendientes pruebas reales de roles/RLS, transacciones, revocación, admisión/cese, recuperación, export, precisión implementada, interfaz/accesibilidad y reproducción. Backup/restore, promoción a Cloudflare/Supabase, datos privados y operaciones reales conservan gates propios. Permanecen las reservas OLA1, R07-C, R11, R12 y R13; esta revisión no acredita competencia profesional personal, validación institucional o aceptación retroactiva de investigaciones.

**Siguiente paso:** publicación documental y readback por PE-00, decisión del propietario sobre G52 y el primer lote. **Este dictamen habilita presentar esa decisión concreta; no ejecutar la construcción por inferencia.**
