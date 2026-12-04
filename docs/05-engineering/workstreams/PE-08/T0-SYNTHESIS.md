# FOI-PE-08-T0 — Síntesis DevEx, integración y release readiness

**V0.1-CANDIDATE · 2026-12-04 · PE-08 → PE-00 · [issue #9][AREA].**

BASE_SHA: `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Rama exclusiva: `draft/ola5-pe-08-t0`. Única ruta: `docs/05-engineering/workstreams/PE-08/T0-SYNTHESIS.md`. [CLAIM verificado][CLAIM].

**Recomendación:** conservar el conjunto documental por SHA, someterlo al dictamen independiente y a decisión G51, y preparar G52 mediante contratos verificables antes de cualquier ejecución. **NOT_ACCEPTED; ningún PR es elegible para merge hoy.** G51 IN_PREPARATION / OWNER_DECISION_PENDING; G52–G55/OLA6 BLOCKED. Esta síntesis no integra ramas, construye un RC ni acredita controles operativos.

## 1. Mandato y ledger de dependencias

[G50][G50] autoriza documentación M01/D6 y [DISPATCH-002][DISPATCH] delega ejecución en PE00. Se leyeron HEAD, maestro/área, AGENTS, FOI V2.1, STATE final, AGENT-REGISTER/PLAN/LAUNCH y el control vigente disponible. Main conserva el corte histórico; sus estados iniciales no anulan los permisos posteriores ni prueban aceptación actual. Sus catálogos no se actualizan desde esta ruta exclusiva.

| Fuente / PR | INPUT_SHA | Alcance consumido y aportación |
|---|---|---|
| [SA22 #32][S22] | `9be3b3268d1daa637284702ba60e30d90877d352` | Completo: ownership, pins, manifiesto y CI futura |
| [SA23 #41][S23] | `daa34bee7546f4e2bc24df039f2a76f9fa98ecc6` | Completo: inventario, compatibilidad, integración condicionada y RC |
| [SA24 #38][S24] | `46100a48a010dbea65ee1975efe58ef1b1e6d144` | Completo: OPS24, observabilidad, presupuesto y recuperación |
| [PE03 #18][P03] | `b036587230f2849c8136b0749e102bf3559c11ee` | §§3/5/9–11: contexto, CORE, autoridad y evidencia |
| [PE05 #34][P05] | `801aecd5c98b882d6c900bdb2eb008319999cb00` | Síntesis completa: arquitectura, motor/API y condiciones |
| [PE06 #39][P06] | `30b17e2f5ecdca9fd8d8d8d1adaf99874f224020` | Síntesis completa: tres vistas, estado y export |
| [SA19 #16][S19] | `2bdc658a1c43a77405c6e576544c6d3064a32142` | §13: cierre independiente REV19-02 |
| [SA20 #26][S20] | `cf07086210e9b76d088159343c4922bba18fd3a2` | §12: recomendación vigente, AUTH14/REV20 y LIMIT14 |
| [SA21 #40][S21] | `ee658bb9ac67e7f67b3434ebd1f68497e538ca1b` | Completo: catorce trazas y revisión de PE06 final |
| [PE07 #15 inicial][P07] | `236a27d7126f8169fd86ae9d1ebf14af8a51a9d2` | Completo: estrategia histórica; dictamen actualizado en preparación |
| [PE00 #10][C00] | `4026f9b2955acf8be12395ff7b4d2736a2993dc8` | Contrato PE08 y snapshot de coordinación; retornos posteriores en issues |

Las referencias finales dan rutas exactas. Se reutilizaron índice OLA1, BASELINE, visión, cierre OLA4 y secciones pertinentes R13/SOURCES/AUDIT; ningún laboratorio se reejecutó. Alcance: factoring Chile, tres vistas, D6 versionado/D5 derivado y 32 KPI/11 familias/30 nodos candidatos. No datos privados, microdatos externos, efectos financieros, código/configuración/CI ejecutable, fixtures, Figma, infraestructura, servicios, contactos, main/merge/force-push.

SA23 inventarió **31 PR #10–40 y 33 rutas únicas sin intersección a las 17:57:51 UTC**, antes de su publicación. PE00 es la excepción de tres rutas; cada otro rol conserva una. Es evidencia de ese corte, no garantía de cambios futuros. Esta síntesis incorpora SA23 y no vuelve a copiar su inventario completo. PE05/PE06/SA21 ya están disponibles: sus ausencias históricas no constituyen bloqueos actuales. [S23 §2][S23]

## 2. Decisiones candidatas PE08

| ID | Recomendación concreta | Dueño y condición |
|---|---|---|
| PE08-D01 | Una vía Worker→PostgreSQL mínimo; Data API de negocio inaccesible, sin fallback | PE05/PE03; SA20/PE07 revisan y propietario ratifica |
| PE08-D02 | Un escritor por rama/ruta y unidad; CLAIM más HEAD esperado; worktree exclusivo si luego se trabaja localmente | PE00/rol titular; detener colisión antes de mutar |
| PE08-D03 | Aceptar sólo el conjunto identificado por SHA y alcance; delta obliga a revisar consumidores afectados | Productores, SA23/PE08 y PE07; aceptación del propietario |
| PE08-D04 | Reproducción requiere bytes, versiones y resultados reales; UNKNOWN/NOT_CREATED nunca sustituidos por nombres plausibles | PE03/05/06/SA22; contratos G52 y evidencia G53–54 |
| PE08-D05 | CI alojada es alcance separado; futuro ejecutor aislado con privilegios mínimos y sin publicación automática | PE08/SA22/SA20; permiso expreso, aún no concedido |
| PE08-D06 | RC local y readiness se construyen después de gates correspondientes; G55 no habilita OLA6 | PE08/SA23, PE07 y propietario |
| PE08-D07 | No readmitir capacidad por lease vencido ni liberar reserva ajena; LIMIT14 permanece abierto | PE05/SA14/PE08/SA24; fijar mecanismo G52 |
| PE08-D08 | Recuperación preserva autoridad actual; rollback de app, esquema, configuración y datos se evalúan por separado | PE03/05/08; ensayo y recuperación humana autorizados |

D01 consolida **ADR13 original → DEC14-01 → respaldo PE03 → PE05-ADR02 → revisión SA20 §12**. El original se preserva; la supersesión sigue candidata hasta decisión. No se configura una segunda vía por comodidad. Runtime no es owner/superuser/BYPASSRLS/service_role; la UI no contiene credenciales DB ni un segundo motor monetario. [P05 §§2–5][P05] [S20 §12.2][S20]

AUTH14 separa proveedor Auth, principal/epoch, grants, sesión FOI, manifest/ACL y cuotas. Administración, hook, publicador, lector y reserva técnica tienen capacidades distintas. Hook admite sesión, nunca grants; refresh no crea/reabre/extiende; reactivar principal no revive sesiones. JWT, cursor, manifest y digest no conceden autoridad. REV20 exige decisión antes de hechos y comprobación final con snapshot nuevo; admite la carrera último check→emisión y bytes ya entregados irrecuperables. Esa garantía acotada debe permanecer en la documentación de release. [S20 §§12.3–12.4][S20]

## 3. Compatibilidad reconciliada y pendientes

“Compatible documental” permite revisar propuestas juntas; no demuestra integración técnica. La tabla enlaza los pins del ledger y asigna el pendiente al gate adecuado.

| Productor → consumidor | Regla compatible y delta vigente | Evidencia pendiente / dueño |
|---|---|---|
| PE03 → API/motor/UI/RC | Contexto, grano, cortes, manifest y particiones explícitos; CORE SPEC_ONLY/NOT_MATERIALIZED, históricos separados | Serialización/esquema G52; bytes, conteos, lineage/hashes y negativos G53–54; PE03 |
| PE05/SA20 → PE06/08 | Una vía, autoridad viva y escritores separados; B01/B02 RESUELTO_DOC_G51 | AUTH14-HOOK/ADAPTER, perfil, permisos/pins G52; PG/Auth y dos sesiones reales después; PE03/05 |
| SA15/PE05 → UI/QA/RC | Reverso final posterior a parciales cancela remanente; precisión no resuelta es fallo técnico sin export | NUM15/ALLOC15/DISC15/PAR15, algoritmo/presupuesto/canonicalización G52; SA15/SA19 |
| PE06 → SA21/PE08 | Tres vistas, catorce Must, estado por revisión/generación; UI presenta resultados, no recalcula dinero | Recorridos y a11y del proceso completo G53–54; PE04/06/SA21 |
| API/PE06 → export | JSON íntegro bufferizado, ≤1.000 registros y ≤1.048.576 bytes finales, autorización propia y recheck | Esquema/canonicalización/descriptor externo G52; truncamiento, UTF-8 y carreras después; PE05/06 |
| SA20 → DevEx/operación | B04 OPEN_G52: deadline10s/lease12s no acredita cese ni coste previo Auth | LIMIT14 y admisión global previa a Auth UNKNOWN; PE05/08 |
| SA22/24 → integración/recuperación | Pins y compatibilidad app/API/DB/config/fixture necesarios en ambas direcciones | Inventario y matriz G52; construcción, restore/rollback posteriores; PE08/03/05 |

**Delta financiero:** SA15 pasó de `82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e` a `3c81d31ba2aa5b37ee001e2f8329dca3f34e8caa`. SA19 §13 leyó el origen corregido y cerró REV19-02 como CLOSED_DOCUMENTARY. PE05 ya conservaba la regla aunque su ledger fijara el origen anterior. Esta síntesis usa el cierre independiente y la cadena SA23/PE06/SA21; no atribuye lectura retroactiva a PE05. ENG15-Q12 sigue NOT_RUN. [S19][S19] [S23 §3][S23]

**Delta de seguridad:** SA20 §12 reemplaza la preferencia histórica Data API y los esperados afectados, sin borrar §§1–11. B01/B02 resueltos documentalmente permiten presentar G51; no prueban controles ni cierran B04. REST/RPC, GraphQL, Realtime, Storage, SQL, funciones, metadata, HEAD/OPTIONS y objetos nuevos siguen requiriendo negativos; no son N/A por desuso. [S20][S20]

SA21 consumió PE06 final y no identificó contradicción material nueva en su alcance. Su recomendación alimenta PE07, sin sustituirlo. La revisión PE07 inicial no representa dictamen vigente sobre entregas posteriores; su actualización deberá fijar el conjunto final antes de freeze/integración. La dependencia no impide terminar este plan. [S21 §§1/6–7][S21]

## 4. Git, ownership y propuesta de integración

D02 aplica antes de cada escritura: leer main/issue/CLAIM/rama/PR; fijar BASE y HEAD esperado; recuperar trabajo existente; comprobar ruta exclusiva; registrar relevo cuando proceda. El lease documental no es bloqueo técnico ni expira por silencio. Otro escritor, HEAD inesperado o cruce de rutas produce CONFLICT: detener mutación, conservar ambos SHAs y coordinar con PE00. No rebase destructivo, reset, force-push ni adopción silenciosa de un main nuevo. [S22 §3][S22]

Para código futuro, PE05/08 asignarán módulos y worktrees por tarea con directorio registrado, base aceptada y propietario. Motor, transporte/API, UI y DB no comparten un árbol mutable como evidencia. Los archivos compartidos requieren titular y secuencia explícitos. Hoy no se crea worktree, ruta de implementación o configuración.

**Orden semántico propuesto**, ejecutable únicamente después de revisión, aceptación por SHA y permiso explícito de integración con destino/método/conjunto:

1. PE00 fija decisión, baseline, ledger y permisos; excluye commits posteriores no revisados.
2. Producto/dominio: SA01–06 y PE01/02 fijan historias, poblaciones, fórmulas y políticas.
3. Datos: SA07–09/PE03 fijan identidad, manifest, publicaciones y autoridad.
4. UX y backend: SA10–15/PE04/05 incorporan contratos, supersesión ADR y corrección de reversos.
5. Frontend: SA16–18/PE06 consume esas versiones; QA SA19–21/PE07 y DevEx SA22–24/PE08 revisan el conjunto.
6. PE00 comprueba árbol/ledger resultante y presenta cambios materiales al propietario.

La revisión puede avanzar en paralelo y devolver un hallazgo al productor. Rutas disjuntas o `mergeable` no prueban semántica, autorización, build ni integración. Antes y después de cada operación futura se verifican HEAD/tree/diff y pins; resolver un conflicto genera delta revisable. Una aceptación nunca se hereda automáticamente por commits nuevos. [S23 §§4/6][S23]

## 5. Reproducibilidad y matriz gate → evidencia → dueño → permiso

D04 requiere un manifiesto futuro con run_id, gate/permiso, BASE/HEAD/tree e inputs; fecha UTC; entorno/runtime/gestor/OS; lock e integridad; Worker/tools/flags; driver/pool y PG/extensiones/collation/zona; Auth/perfil; decimal; navegador; fixture/manifest/esquema/políticas; pasos, expected independiente, observed, tolerancia, artefactos saneados y revisor. Una versión de documentación no es pin instalado. [S22 §§4–5][S22]

Hoy versiones ejecutables son UNKNOWN/UNPINNED; lockfile, SBOM, generador, fixture/hash, build y manifiesto de ejecución son NOT_CREATED. El blob de este informe sólo acredita Markdown. Cambios de contrato, código, dependencia, fixture, configuración, política o entorno vuelven STALE la conclusión afectada; registrar delta, consumidores y verificaciones pertinentes, conservando el histórico.

| Gate / estado | Evidencia necesaria | Productor → revisión | Permiso y frontera |
|---|---|---|---|
| G51 pendiente | PRD/catorce historias, fórmula/grano, UX, D6/traza, amenazas y dictamen sobre SHAs finales | PE01–08 → PE07/propietario; PE00 coordina | G50 permite documentos; sólo propietario acepta freeze |
| G52 bloqueado | ADR/API/motor/UI/DB, autoridad HOOK/ADAPTER, LIMIT14, esquema/export/canonicalización, versiones y plan probatorio | PE02/03/05/06/08 → SA19/20/21 y PE07 | Decisión de contratos y autorización explícita local; no CI alojada implícita |
| G53 bloqueado | Slice D6→PG/API/motor→UI, construcción limpia, manifest real, negativos y oráculos | PE03/05/06 → QA independiente/SA22 | Alcance local autorizado; entorno ausente BLOCKED, no sustituto SQLite |
| G54 bloqueado | Tres vistas/catorce Must, finanzas, integración/E2E, seguridad/a11y y PG real con dos sesiones/barreras | Productores → SA19/20/21/PE07 | Criterios G54; defectos/waivers explícitos del propietario según vetos |
| G55 bloqueado | RC local, evidencia vigente, compatibilidad/recuperación, presupuesto y riesgos | PE08/SA23/24 → PE07/propietario | Readiness; no permiso de provisionamiento/publicación |
| OLA6 bloqueada | Evidencia del destino, permisos/gasto, operación y restore real antes de publicar | Responsables autorizados → PE07/propietario | Autorización separada de entorno, operación y publicación |

**CI futura:** DX22-DOC/CONTRACT/SUPPLY/BUILD/FIN/PG/UISEC/READY conservan eventos y predicados de SA22, todos NOT_RUN. Activar Actions exige alcance expreso. Propuesta: contenidos de lectura y demás scopes cerrados; sin secretos operativos, escritura, OIDC/deploy o recursos reales. No `pull_request_target` ni cadena privilegiada que ejecute contenido/artefactos no confiables. Instalación, dependencias directas/transitivas, licencias, avisos de vulnerabilidad e integridad se revisan con fecha y pins; un scanner limpio no acredita seguridad. No jobs/settings/secrets/bots activados. [S22 §§6–8][S22]

SA22 observó `protected:false`, `rulesets=[]` y 403 administrativo. Detalles de protección, permisos efectivos y enforcement permanecen UNKNOWN; no se infiere garantía completa ni se cambia configuración. [S22 §2][S22]

## 6. Checklist del futuro RC local

D06 exige un candidato concreto y evidencia del mismo conjunto. Todas las casillas permanecen pendientes; ninguna equivale a aceptación.

- [ ] **Fuente y permiso:** lista aceptada, HEAD/tree, diff, contratos, inputs y alcance local identificados; ningún cambio posterior absorbido sin revisión.
- [ ] **Construcción:** entorno limpio, versiones/lock/licencias/integridad; dos ejecuciones comparables y digest de bytes reales. Build NOT_RUN.
- [ ] **Datos y finanzas:** CORE materializado bajo autorización, manifest/lineage; históricos separados, oráculos independientes, precisión/residuos/reversos y N/D correctos. Fixture NOT_CREATED.
- [ ] **Autoridad/recursos:** PG/Auth/driver/pool reales, roles mínimos, dos sesiones, revocación/refresh/epoch, bypass/metadata, limpieza y LIMIT14 demostrados. Sin mocks presentados como equivalentes.
- [ ] **Experiencia:** catorce trazas, estados y carreras; login/teclado/lector/zoom; tokens/DRAFT sólo memoria, retirada de DOM/árbol accesible/blob, sin segundo motor.
- [ ] **Export:** servidor reconstruye/recalcula, manifest fijo, grant/recheck fresco, descriptor externo/hash real y fallo íntegro; sin CSV, almacenamiento, jobs o URL duradera.
- [ ] **Decisión:** defectos y vigencia revisados, planes operativos y recuperación compatibles, dictamen independiente y decisión explícita. RC/tag/release NOT_CREATED.

Cada comprobación conservará esperado/observado, contexto, entorno, permiso, SHA, evidencia y revisor. No sumar IDs, checks de labs históricos o capturas como pruebas de aplicación. E03/E12 de SA21 guían evidencia funcional y accesible. [S21 §§3/6][S21] [S23 §5][S23]

## 7. Readiness operativo y recuperación

D07 conserva B04: si la respuesta vence a10s y upstream sigue después de12s, el lease vencido no demuestra capacidad libre. Una liberación tardía tampoco puede liberar la reserva siguiente. G52 debe fijar identidad/generación, reloj/atomicidad, conteo de reintentos, condición verificable de cese y recuperación entre réplicas. Cuotas posteriores a getUser no prueban admisión global antes del coste Auth. El mecanismo y sus pins siguen UNKNOWN; no se añade infraestructura para cerrar el desconocido. [S20 §12.5][S20]

| Área / dueño | Propuesta concreta y evidencia futura |
|---|---|
| Señales · PE05/08/SA20 | Allowlist request_id opaco, acción/decisión, versiones, duración/bytes/filas/consumo agregados. Sin tokens, PII, cuerpos, SQL crudo o URLs sensibles; prueba con marcadores sintéticos y acceso restringido |
| Retención · PE08/SA24 | Fijar ubicación/región, lectores, capacidad, finalidad, Tdiag/Taudit, borrado y respuesta a colector fallido. Valores UNKNOWN; sin plazo legal ni sink público inventados |
| Presupuesto · PE08/propietario | D7: fijos+consumo por unidad/tramo+logs/copias/egress+ensayo/operación+reserva, misma moneda/periodo. Incluir intentos Auth inválidos y recuperación; precios/carga/capacidad UNKNOWN |
| Continuidad · PE03/08 | Copia autorizada real con manifest/bytes/checksum, alcance y recuperación de claves; restaurar aislado, conciliar conteos/lineage/oráculos y autoridad. Copia y ensayo NOT_CREATED/NOT_RUN |
| Rollback · PE03/05/08 | Matriz app/API/esquema/config/fixture forward/back; conservar datos/seguridad. Si downgrade es inseguro, mantener pausa y proponer corrección hacia delante autorizada |
| Incidentes · PE08/PE07 | Contener nuevas operaciones ante autoridad/integridad incierta, descartar pendientes, preservar metadata mínima, diagnosticar, corregir y verificar antes de recuperación humana aprobada |

Presupuesto máximo, umbrales y reserva requieren decisión y medición; aviso no garantiza tope de facturación por consumo iniciado o tardío. No contratación ni ampliación automática. RTO/RPO/SLA quedan UNKNOWN, sin compromisos ni inferencia desde deadline técnico. Las cantidades R13/N480 y el VAN D6 no prueban demanda, coste o ahorro operativo. [S24 §§4–5][S24]

D08 distingue reconstrucción del fixture y restore: regenerar datos prueba determinismo, no restauración de una copia. Copia disponible tampoco prueba recuperabilidad. Tombstones, epoch y revocaciones posteriores a la copia no retroceden; grants viejos no adquieren autoridad. Si la actualidad no puede demostrarse, mantener denegación y restablecer administrativamente bajo autorización, con sesiones nuevas. Rollback de aplicación no es restore de datos; Git revert no acredita recuperación. No reactivar Data API o roles amplios para recuperar servicio. [S24 §6][S24]

OPS24-01–10 y sus responsables/evidencias se conservan como checklist detallado, sin copiarlo íntegro. Comunicación a terceros queda fuera de esta unidad. G55 reúne readiness; publicación eventual exige permisos separados y restore real del ámbito autorizado antes de exponer la demo. [S24 §§3/7][S24]

## 8. Riesgos y siguiente decisión

| Riesgo | Dueño / cierre requerido |
|---|---|
| PE08-R01 P0 de gobierno: entrega confundida con aceptación | PE00/PE07/propietario: dictamen final, decisión y permiso por SHA |
| PE08-R02 P0 de autoridad/integridad: bypass, permiso resucitado o cifra/export falso | PE03/05/06, SA19/20/21: contratos G52 y negativos reales G53–54 |
| PE08-R03 P1; P0 ante fail-open: LIMIT14 o coste pre-Auth sin garantía | PE05/08/SA24: mecanismo y pins, después evidencia de carreras |
| PE08-R04 P1 local/veto publicación: reproducción, restore o enforcement desconocidos | PE08/SA22/23/24: artefactos, permisos efectivos, ensayo y revisión |

Reservas intactas: OLA1 originales/DATA001–049; R07-C original/12 de13; R11 práctica privada; R12 adquisición/licencias/BPI/ChileCompra; PG/RLS/CDC/concurrencia; BPMN/OCEL/PM4Py; seguridad/restore/proveedores; revisión jurídica; demanda/causalidad/beneficio D7. G50 reconoce alcance/reservas; R13 no queda aceptado retrospectivamente.

**NEXT concreto:** PE00 recibe este SHA; PE07 incorpora las entregas finales y su revisión; PE00 presenta G51 para aceptar, modificar o diferir el contrato de producto con condiciones G52 separadas. Si cambia un insumo, actualizar sólo la conclusión afectada mediante delta/lease. No se pide repetir G50 ni se inicia fase siguiente.

QA de esta unidad: contraste documental y referencias por SHA. El retorno en #9 registrará HEAD/blob, contenido íntegro releído, padre=BASE, diff exclusivo, PR abierto/DRAFT/unmerged y main intacto. Ningún test, build, CI, integración, RC, backup o restore se ejecutó; esas evidencias siguen NOT_RUN/NOT_CREATED.

[AREA]: https://github.com/dante59/Financial/issues/9
[CLAIM]: https://github.com/dante59/Financial/issues/9#issuecomment-7419766981
[G50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[DISPATCH]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[S22]: https://github.com/dante59/Financial/blob/9be3b3268d1daa637284702ba60e30d90877d352/docs/05-engineering/workstreams/PE-08/SA-PE-22/T0.md
[S23]: https://github.com/dante59/Financial/blob/daa34bee7546f4e2bc24df039f2a76f9fa98ecc6/docs/05-engineering/workstreams/PE-08/SA-PE-23/T0.md
[S24]: https://github.com/dante59/Financial/blob/46100a48a010dbea65ee1975efe58ef1b1e6d144/docs/05-engineering/workstreams/PE-08/SA-PE-24/T0.md
[P03]: https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md
[P05]: https://github.com/dante59/Financial/blob/801aecd5c98b882d6c900bdb2eb008319999cb00/docs/05-engineering/workstreams/PE-05/T0-SYNTHESIS.md
[P06]: https://github.com/dante59/Financial/blob/30b17e2f5ecdca9fd8d8d8d1adaf99874f224020/docs/05-engineering/workstreams/PE-06/T0-SYNTHESIS.md
[S19]: https://github.com/dante59/Financial/blob/2bdc658a1c43a77405c6e576544c6d3064a32142/docs/05-engineering/workstreams/PE-07/SA-PE-19/T0.md
[S20]: https://github.com/dante59/Financial/blob/cf07086210e9b76d088159343c4922bba18fd3a2/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[S21]: https://github.com/dante59/Financial/blob/ee658bb9ac67e7f67b3434ebd1f68497e538ca1b/docs/05-engineering/workstreams/PE-07/SA-PE-21/T0.md
[P07]: https://github.com/dante59/Financial/blob/236a27d7126f8169fd86ae9d1ebf14af8a51a9d2/docs/05-engineering/workstreams/PE-07/T0-SYNTHESIS.md
[C00]: https://github.com/dante59/Financial/blob/4026f9b2955acf8be12395ff7b4d2736a2993dc8/docs/05-engineering/PE-00-CONTROL-002.md
