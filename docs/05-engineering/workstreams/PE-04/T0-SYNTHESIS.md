# FOI-PE-04-T0 — Síntesis UX/UI y Design System de M01

**V1.0-CANDIDATE · 2026-12-04 · PE-04 → PE-00 · [issue #5](https://github.com/dante59/Financial/issues/5)**

BASE_SHA `187fcc4ea6dc274d2a9870cc0c02aff51816befd`. Rama exclusiva `draft/ola5-pe-04-t0`; ruta exclusiva `docs/05-engineering/workstreams/PE-04/T0-SYNTHESIS.md`. [CLAIM 7418908264][claim] publicado y releído.

**DRAFT_READY / REVIEW_REQUESTED; G51 IN_PREPARATION, congelación BLOCKED.** [G50][g50] y [DISPATCH-002][dispatch] autorizan esta síntesis Markdown y su PR DRAFT. G52–G55/OLA6 permanecen bloqueados; no aceptación retrospectiva de R13. Propietario acepta; PE-07 conserva revisión independiente. Todos los criterios de aplicación son **NOT_RUN**.

## 1. Alcance, insumos y compatibilidad

La propuesta conecta revisión operacional, explicación financiera y evidencia D6 de factoring Chile en tres vistas. D5 conserva origen sintético; demanda, causalidad y beneficio real siguen D7. No crea una interfaz ni prueba utilidad. Mantiene 32 KPI/11 familias/30 nodos candidatos, sin ampliar M01 a otros módulos.

Se leyeron íntegros SA10/11/12, las síntesis PE01/02/03 y SA15 incorporado al cierre; SA03 para trazabilidad, y sólo las secciones pertinentes de SA14/20 sobre autoridad, sesión, respuestas, edición y exportación. Cada documento sigue siendo candidato. Los especialistas conservan sus archivos.

| Entrada / PR | Commit consumido | Aporte |
|---|---|---|
| [SA10 #22][I10] | `9ede3f5c4dffb4664430015805dfcd050c30b64d` | Navegación, seis recorridos, contexto y estados |
| [SA11 #30][I11] | `af544dbc7c40d13e8f2a95d19d6fa24370b40676` | Tokens, C11-01–12 y VIS11-01–12 |
| [SA12 #24][I12] | `1995c205155420a1b1faede323c1f89b09288d53` | A12-01–18, tareas T12 y evidencia E12 |
| [PE01 #28][P01] | `c9ed1788c33a2380c5b5e138da413b8d64af17ce` | PRD01-D01–10, ocho JTBD, catorce Must |
| [PE02 #14 reconciliado][P02] | `543f56ca3d5214436e39db636408c746151558c3` | DEC02-01–08, grano y políticas candidatas |
| [PE03 #18 reconciliado][P03] | `b036587230f2849c8136b0749e102bf3559c11ee` | CORE, particiones, puentes y publicación |
| [SA14 #29][I14] | `9eb9099654031bceacf83d302a08360a1104d799` | AUTH14, errores, edición y exportación |
| [SA20 #26][I20] | `ecfdbb88f29b381d01e27c0713517ca5be5cacd6` | AUTH20/REV20 y retiro de contenido |
| [SA15 #31][I15] | `82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e` | Motor, PAR15-0.1 y ciclo de cálculo |
| [SA03 #19][I03] | `8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd` | AC03-01–14, DEMO-00–09 y E03 |

Leídos HEAD, maestro/área, AGENTS, FOI V2.1, STATE final, AGENT-REGISTER/PLAN/LAUNCH y continuidad pertinente en BASE. Se reutiliza investigación ya sintetizada; no se repiten laboratorios.

**Deltas explícitos:** SA10 y AC03-01 anteriores dicen casos/casos únicos para cierres; PRD01-D01, DEC02-01 y PE03 precisan episodios, conservando IDs y versiones históricas. SA10 dejaba duración DRAFT/formato pendientes; PRD01-D06/07/09 y SA14 aportan memoria, reautenticación y JSON. A12-G05 era condicional; AUTH14 incorpora login al proceso evaluable. SA14 aún menciona reconciliación PE02/03 pendiente: ambos retornos ya están consumidos aquí, pero revisión independiente y decisión siguen pendientes. SA15 ya propone PAR15-0.1 de edición libre acotada y NUM15 de precisión; desaparece la ausencia del especialista, pero falta consolidación PE05 y revisión de esas propuestas. Ningún delta cierra un gate.

## 2. Decisiones UX propuestas para revisión

Estado común **RECOMMENDED_PENDING_REVIEW_AND_OWNER**. Estas decisiones concretan presentación y comportamiento; no conceden permisos, definen fórmulas ni sustituyen la autoridad de dominio.

| ID | Decisión y compatibilidad | Dueño de cierre |
|---|---|---|
| UX04-D01 | V1 Resumen, V2 Caso y V3 Simulación. EVID es panel/sección interno; autenticación transversal, sin cuarta vista de negocio. Conserva FLOW10 y PRD01. | PE04/PE01 |
| UX04-D02 | Contexto visible, filtros editados/aplicados distintos, Aplicar/Restablecer y retorno contextual. Selección incompatible se retira con explicación. | PE04/PE03/PE06 |
| UX04-D03 | Adoptar para presentación DEC02 y particiones PE03: episodios/día, FIN03/06 N/D, neto/bruto/partidas y CORE separado. No recalcular finanzas en componentes. | PE02/PE03/PE05 |
| UX04-D04 | C11-01–12 y tokens VIS11 como catálogo candidato; nombres funcionales propios y mensajes españoles. Colores/medidas sin contraste probado. | PE04/PE06 |
| UX04-D05 | Separar autoridad, carga, integridad y vigencia. Denegación/autoridad no comprobable retira contenido; error de permiso no es ausencia de dato. | PE05/PE06/SA20 |
| UX04-D06 | PRD01-D06: DRAFT sólo memoria, sesión vigente y contexto compatible. Recargar/cerrar pierde borrador y sesión; no guardar/share/import ni baseline editable. | PE01/PE04/PE05 |
| UX04-D07 | Editar sólo campos admitidos por esquema de modelo, rangos y versión; PAR15-0.1 es candidato. Presets son ejemplos de compatibilidad; no reducen las catorce historias a presets. | PE02/SA15/PE05 |
| UX04-D08 | PRD01-D07: export JSON tipado mínimo, acotado y revalidado; CSV diferido/UNSUPPORTED. Descargar evidencia no guarda ni aprueba un escenario. | SA14/SA18/SA20 |
| UX04-D09 | PRD01-D09: admisión futura local por contraseña de identidades ficticias preaprovisionadas, tokens en memoria y cierre de alcance explícito. Sin cuentas creadas ahora. | PE05/SA14/SA20 |
| UX04-D10 | PRD01-D08: WCAG 2.2 AA como objetivo futuro de proceso completo, incluido login; teclado, foco, lectura, responsive y movimiento reducido. Sin conformidad declarada. | PE04/PE07/SA21 |

## 3. Wireframes documentales y recorridos

Orden compartido: propósito/contexto → aviso material → resultado → población/registro → evidencia. “Datos sintéticos”, escenario, corte y unidad acompañan la interpretación; información técnica completa se abre en EVID. Un aviso que invalida una cifra permanece junto a ella, sin depender de tooltip. P01 BizOps, P02 finanzas y P03 auditoría son perspectivas de tarea, no grants. P04 sponsor revisa la misma evidencia fuera de una pantalla de aprobación. [P01] [I10]

| Vista / orden de zonas | Información y controles | Recorrido y salida |
|---|---|---|
| **V1 Resumen**: encabezado; filtros; calidad; backlog/SLA; margen esperado; cola; capacidad | Contexto autorizado; filtros por estado/vencimiento/excepción/ID; chips aplicados; síntesis con población; tabla con caso, estado, tiempo/SLA, motivo y calidad. MC1 y resultado mensual identifican grano propio. | FLOW10-01/02: revisar corte → aplicar filtro → inspeccionar denominador → abrir caso o evidencia. Filtro vacío permite restablecer filtros; no cambia contexto ni infiere ingreso cero. |
| **V2 Caso**: retorno/ID; excepción; eventos; economía asociada; conciliación; evidencia | Cronología con ocurrencia/conocimiento y reloj; solicitud, episodio, derecho, movimiento y aplicación distintos. Economía sólo con puente válido; neto y partidas visibles juntos. No acciones de resolver/aprobar/pagar. | FLOW10-03/04: abrir caso autorizado → inspeccionar evento/control o partida → EVID → cerrar → volver a fila. Sin selección se indica elegir caso; no se elige otro automáticamente. |
| **V3 Simulación**: origen/modelo; baseline; supuestos; resultados; explicación; export | Baseline inmutable; campos tipados con unidad/ayuda/error; Validar/Calcular/Descartar. Base/alternativa/delta recibidos del motor, flujos y versiones. Export sólo de resultado vigente permitido. | FLOW10-05/06: elegir modelo → editar → invalidar resultado → validar/calcular → comparar → revisar evidencia/export. Sin puente desde V2, acción “Abrir ejemplo independiente” cambia contexto expresamente. |

La propuesta Aplicar/Calcular es una decisión de interacción, no una exigencia universal WCAG. Navegar dentro de la sesión puede conservar DRAFT compatible. Al abandonar cambios, ofrecer continuar editando o descartarlos con consecuencia clara; no añadir guardado. El recorrido de explicación de una excepción termina en observación, nunca en una operación financiera. [I10] [I12] [I14]

| Transición | Regla de contexto/foco |
|---|---|
| Editar filtros → Aplicar | Distinguir selección local de consulta aplicada. Ninguna cifra anterior se presenta bajo etiquetas nuevas; nueva generación invalida respuestas tardías. |
| V1 → V2 → Volver | Conservar filtros, orden, página y fila si siguen válidos; revalidar autoridad. Foco al disparador o encabezado de resultados si desapareció. |
| Abrir/cerrar EVID | Título y salida identificables; cerrar devuelve foco al disparador/sucesor documentado. No se presupone modal ni trampa. |
| Cambiar corte/manifest/escenario | Retirar selecciones/resultados incompatibles y explicar pérdida. No sumar snapshots, monedas o alternativas; volver no restaura un permiso. |
| Nueva publicación | Avisar y cargar explícitamente; versión anterior sólo mientras siga autorizada/disponible y rotulada con su contexto original. |
| Foco, reconexión o historial restaurado | Revalidar antes de volver a mostrar contenido protegido. Fallo de autoridad impide rescatar la última pantalla. |

## 4. Contexto de cifras, tablas y sistema visual

C11-01/02 gestionan navegación/filtros; C11-03/04 KPI/tablas; C11-05/06 eventos/conciliación; C11-07 comparación; C11-08/09 supuestos/resultados; C11-10 evidencia; C11-11 estados; C11-12 export. Reciben dato/estado, contexto autorizado y evidencia; emiten intención. **No autorizan, agregan dinero, inventan cohortes, aplican redondeo financiero ni calculan deltas.** SA15/PE05 conserva el motor con semántica PE02 y revisión SA19. [I11] [P02]

Toda tabla/KPI mantiene etiqueta, valor o motivo, unidad/moneda/escala, grano, población, corte/período y versión. Tasas añaden numerador/denominador; duración añade reloj/calendario; totales indican universo completo frente a página. EVID expone fuente/D-clase, versiones de manifest/modelo/fórmula/política, corte efectivo/conocimiento, cobertura y huella real cuando exista. No se inventan hash, seed o datos para CORE SPEC_ONLY. [P03] [I14]

| Grupo / IDs FOI-KPI- conservados | Lectura de producto obligatoria |
|---|---|
| V1 OPS-01/03/04/08/09/11/12 | Llegadas únicas, cierres de episodios/día práctico, backlog al corte y SLA/cohortes separados; P50/P90 con reloj y n. OPS12 es porcentaje del backlog elegible, no conteo. |
| V1/V2 FIN-01/03/06/07/11/12 | Nominal, esperado, devengo y caja no intercambiables; FIN03/06 “N/D — falta política de reconocimiento o asientos sintéticos”. Sin ledger añadido. |
| V1/V3 FIN-17/18; OPS-16/18/23/24/27 | CLP/operación, utilización, CLP/min y calidad con pool/población. Minutos-persona distintos de días de servicio; capacidad no ahorro salarial; COPQ no segunda deducción. |
| V2 OPS-30/33; TEC-20 | Precedencia no autoriza; conciliación presenta neto, bruto diagnóstico, partidas y cobertura. Neto cero no acredita conciliado; OPS33 exige exigibilidad o N/D. |
| EVID TEC-14/15/16/17/21 | Completitud/dedup/cuarentena/FK/traza con universos explícitos; no calidad universal deducida de un porcentaje. |
| V3 FIN-21/22/24/25 | Flujos, VAN, ROI y payback simple por alternativa/horizonte/tasa; sin recuperación N/D. No beneficio causal demostrado. |

**Prueba de interpretación prevista:** una solicitud cierra, reabre y vuelve a cerrar en dos días: C=2, únicas=1, OPS03=1 cierre de servicio/día; Bf=B0+A+R+Tentrada−C−X−Tsalida conserva la reapertura. La UI muestra las unidades recibidas, sin implementar ese balance. Para H08-RECON, neto0/bruto2.020.000 CLP/cuatro excepciones no es conciliado y OPS33=N/D sin exigibilidad. Son referencias documentales; ninguna ejecución nueva. [P01] [P02]

CORE es D6-PROPOSED/SPEC_ONLY/NOT_MATERIALIZED. Sus expected no son cifras observadas. H08-PL/APP/RECON/R13/A1/A2 conservan contextos separados; seis casos CORE no explican el VAN R13 ni volumen480/mes. La UI futura no presenta una respuesta operativa de una publicación todavía no materializada. [P03]

VIS11-D01 aporta superficies #F6F7FB/#FFFFFF, texto #17212F, acción #174EA6 y foco #7C3AED como candidatos, con fuente de sistema, cifras tabulares, espacios4–32px y objetivos preferidos44×44px. Se conserva el catálogo completo en SA11, **sin medición de contraste ni aprobación**. Preferencia44px y foco plenamente visible son decisiones FOI, no equivalencias automáticas al mínimo AA. Estado, signo y serie se distinguen también con texto/trazo. [I11] [I12]

Formato español legible conserva valor exacto contractual y signo; abreviación lleva escala y acceso al importe íntegro. No redondear componentes visibles para forzar un total. Gráficos tienen resumen/tabla equivalente, huecos N/D sin interpolación inventada y comparación compatible; delta positivo no recibe favorabilidad automática. Tabla mantiene encabezados y relaciones, sin transformar filas en tarjetas que las pierdan. [I11]

## 5. Estados, pérdida de sesión y seguridad comprensible

Los códigos siguientes son etiquetas de contrato; el usuario recibe español comprensible. Cada medida conserva causas propias y sólo bloques declarados independientes pueden sobrevivir a un bloqueo de datos. [I10] [I11] [I12] [I14]

| Estado | Mensaje/comportamiento propuesto | Recuperación |
|---|---|---|
| LOADING | “Cargando este contexto”; estructura y aviso, nunca cero provisional | Foco estable; error seguro si falla |
| READY / cero válido | Valor y cobertura/contexto; cero recibido como válido, no sustitución de ausencia | Evidencia disponible; listo no significa aceptado |
| EMPTY | “No hay casos para estos filtros en este corte”, sólo con consulta cubierta | Revisar/restablecer filtros |
| N/D | Motivo específico de dato, política, cobertura o denominador faltante; sin valor reutilizable | Consultar evidencia/requisito faltante |
| N/A | No aplica según regla/versiones explícitas | Consultar regla; no esconder dato perdido |
| PROVISIONAL / BLOCKED | Candidato con motivo frente a medida inutilizable; no subtotal como total completo | Evidencia autorizada, sin resolver operación |
| ERROR | Error de campo asociado o fallo técnico seguro; no vacío/éxito ni SQL/secretos | Corregir o reintentar sólo si contrato permite |
| DENIED / UNAVAILABLE | “Este contenido no está disponible en tu contexto”; ajeno/inexistente indistinguibles | Volver a ámbito permitido, sin metadatos ajenos |
| STALE | Resultado anterior con contexto original y motivo, sólo con autoridad vigente | Cargar/recalcular explícitamente; export vigente bloqueado |
| DIRTY | “Los supuestos cambiaron; vuelve a calcular” | Validar/calcular o descartar; respuesta anterior descartada |
| INCOMPATIBLE | Explicar diferencias de contexto propio; no consolidar | Elegir contexto permitido compatible |
| AUTH_REQUIRED / autoridad indisponible | Retirar contenido y DRAFT; distinguir necesidad de iniciar sesión de indisponibilidad sin revelar cuenta | Autenticar nuevamente cuando proceda; ningún modo invitado |

Antes de editar: “Este borrador sólo dura durante esta sesión. Al recargar o cerrar perderás los cambios y tendrás que iniciar sesión nuevamente”. En navegación compatible se conserva sólo memoria; no persistencia, compartir, importar, enlaces guardados o historial. Recarga/cierre pierde también tokens; la pérdida se explica sin prometer poder interceptar siempre el cierre del navegador. Baseline nunca se sobrescribe. [P01 D06/D09][P01] [I14]

Login futuro transversal: campos etiquetados, errores seguros, foco/ayuda accesibles y credenciales dirigidas al proveedor, sin incluirlas en API de negocio. AUTH14 propone identidades ficticias locales preaprovisionadas, sin signup, invitaciones, correo/OTP/recuperación, OAuth/social, redirección ni administración de usuarios. No se crean cuentas ni implementación en T0. Tokens sólo memoria; arquetipo o autenticación por sí solos no conceden acceso. [I14] [I20]

“Cerrar esta sesión” debe expresar su alcance; no anunciar cierre global sin haberlo solicitado y confirmado. Si falla remoto: “Se cerró la sesión en este navegador; el cierre remoto no pudo confirmarse”. Al conocer revocación, pérdida de autoridad, cambio de principal o fallo de sesión, retirar datos del DOM/árbol accesible, tablas, detalle, evidencia, resultados, borrador, anuncios pendientes y URLs blob; invalidar consultas en vuelo. No conservar último contenido protegido. [I14] [I20]

La limpieza de UI no acredita revocación del servidor ni recupera bytes entregados. REV20 deniega nuevas decisiones posteriores al commit autoritativo; solicitudes anteriores y carrera final tienen límites. No prometer revocación instantánea. Una negativa de acción en contexto propio puede conservar sólo la lectura que continúe autorizada; indisponibilidad de autoridad exige retirar la memoria protegida. [I14] [I20]

## 6. Edición y exportación de escenarios

C11-08 sólo habilita campos cuando el esquema de modelo autorizado fija tipo, unidad, rango finito, interdependencias, precisión y versión. Sin esquema, explicar “Edición no disponible para esta versión”, conservando sólo lectura permitida. No fórmula libre, clamp, default0 ni conversión de desconocido a resultado. Las ocho variantes históricas R13 son referencias; PAR15-0.1 propone edición libre acotada para UNIT-FCT/capacidad y CUSTOM R13, sin reducir alcance Must ni ampliar fórmulas por iniciativa UX. PE01/PE02/PE04 deben revisar amplitud y recorrido; NUM15/ALLOC15/DISC15 requieren revisión PE02/SA19. Los rangos candidatos no son límites aceptados ni se habilitan por existir en Markdown. [I14 §7.2][I14] [I15] [P01]

Cada edición cambia revisión de inputs; resultado previo pierde vigencia. Calcular produce base/alternativa/delta bajo versión compatible; respuesta tardía no reemplaza supuestos nuevos. El formateador no es motor. **DEP-UX04-01:** SA15 #31 ya consumido en `82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e`, propuesta pendiente de ratificación; síntesis PE05=PENDING_RETURN al corte. Se exige su SHA y compatibilidad antes de congelar integración. CALC/validación/export no añaden reintento automático; reintento explícito vuelve a autorizar. [I15]

Export inicial C11-12: JSON tipado mínimo D6/D5, contexto/manifest/modelo, proyección/filtros, valores/estados/unidades, motivos y evidencia autorizada. Resumen previo explica contenido y alcance. Servidor reconstruye/recalcula, fija manifest y revalida autoridad/resultado antes de entregar; cliente no proporciona una tabla autoritativa. Límites finitos y canonicalización/digest pertenecen al contrato técnico. No inventar hash actual. [I14]

Resultado obsoleto, cambio de permiso/manifest, exceso de límite o descarga incompleta produce fallo explícito; no “exportado” ni archivo parcial presentado como completo. URLs temporales en memoria se invalidan al perder autoridad. CSV sigue diferido/UNSUPPORTED; no dump/raw/cuarentena global, enlace público duradero ni importación posterior. Descargar evidencia no impide que alguien copie datos que ya leyó. [I14] [I20]

## 7. Accesibilidad y traza de aceptación — todo NOT_RUN

A12-01–18, T12-01–10 y E12 siguen vigentes como selección inicial. Objetivo WCAG2.2AA incluye páginas/procesos completos y autenticación, con revisión de 3.3.8 y A12-G05; no basta la lista de18 filas para declarar conformidad. Etiquetas persistentes, nombres accesibles, errores asociados y resumen navegable; anuncios agregados de carga/cálculo/export sin saltar foco ni leer cada celda. [I12] [I20]

Responsive conserva orden semántico y advertencias. Los anchos candidatos de SA11 no están aprobados; probar reflow320px, zoom/texto/espaciado y contenido largo conforme A12. Tabla2D puede tener desplazamiento local accesible, sin arrastrar toda la página. Foco visible, retorno definido, controles sin dependencia de arrastre/hover/color; preferir snapshot sin refresco y reducir movimiento no esencial. Medición de contraste, teclado, lector y usuarios permanece NOT_RUN. [I11] [I12]

La tabla conserva **SA02-R01–14 ↔ AC03-01–14**, todas Must según PE01; severidad de defecto P0/P1 es independiente de prioridad y de niveles A/AA. No se copian ni sustituyen sus textos. J01–J08 y DEMO-00–09 quedan cubiertos por referencia; DEMO-09 es batería negativa independiente, no narrativa de éxito. UX04-Cxx son criterios de esta integración, todos NOT_RUN. [P01] [I03]

| Requisito / AC03 | JTBD / demo | Componente → criterio observable | Dueño / revisión |
|---|---|---|---|
| SA02-R01 / AC03-01 | J01 / 01 | C11-03/04 → UX04-C01: episodios/días, únicas auxiliares y backlog con reapertura distinguibles | PE02/03/06; SA21 |
| SA02-R02 / AC03-02 | J01/02 / 01/03 | C11-03/05 → UX04-C02: cohorte, reloj, n y deadline; abierto exigible no éxito; N/D motivado | PE02/03/06; SA19/21 |
| SA02-R03 / AC03-03 | J04 / 02 | C11-03/10 → UX04-C03: nominal/esperado/devengo/caja y FIN03/06 N/D conservados | PE02/05/06; SA19 |
| SA02-R04 / AC03-04 | J02/03 / 03/06 | C11-05/07 → UX04-C04: rework/retry separados, capacidad sin ahorro ficticio/COPQ duplicado | PE02/03/06; SA19/21 |
| SA02-R05 / AC03-05 | J02/08 / 03 | C11-01/04/05 → UX04-C05: caso/retorno/foco y contexto válido, negativa segura | PE04/05/06; SA20/21 |
| SA02-R06 / AC03-06 | J06 / 04 | C11-06/10 → UX04-C06: neto0 no conciliado sin bruto/partidas/cobertura; sin duplicar movimientos | PE02/03/06; SA19 |
| SA02-R07 / AC03-07 | J07 / 05 | C11-10/11 → UX04-C07: faltante/cuarentena/cero/vacío separados, origen y alcance | PE03/06; SA21 |
| SA02-R08 / AC03-08 | J03/04 / 06 | C11-08/09 → UX04-C08: esquema/rango/versiones, baseline inmutable, DRAFT y resultado inválido tras edición | PE02/SA15/PE06; SA19/21 |
| SA02-R09 / AC03-09 | J05 / 07 | C11-07/09 → UX04-C09: flujos/tasa/horizonte y alternativas independientes, payback N/D | PE02/SA15/PE06; SA19 |
| SA02-R10 / AC03-10 | J07/08 / 00/05 | C11-03/10 → UX04-C10: toda cifra rastreable con grano/unidad/corte/población/versiones | PE03/05/06; SA21 |
| SA02-R11 / AC03-11 | J08 / 09 | C11-01/11 → UX04-C11: login/revocación y retiro visual/accesible; servidor probado separadamente | PE05/06; SA20/PE07 |
| SA02-R12 / AC03-12 | J08 / 08 | C11-12 → UX04-C12: JSON completo/versionado, negativa y revalidación; error no export exitoso | SA14/18; SA20/21 |
| SA02-R13 / AC03-13 | J01/02/05/08 / 01–08 | Todos → UX04-C13: A12/T12, login, teclado/foco/tabla/estados/zoom y lectura equivalentes | PE04/06; SA12/21 |
| SA02-R14 / AC03-14 | J04/05/08 / 06/09 | C11-01/07/09/11 → UX04-C14: sin mezcla de contextos ni vigencia falsa, exactitud de presentación y descarte tardío | PE02/03/05/06; SA19/21 |

E03/E12 futuros registran requisito/criterio, SHA de contratos/producto, fixture/hash real/contexto, entorno/configuración, pasos, esperado independiente, observado, evidencia, defecto y revisor. Una captura no prueba cálculo, autorización o RLS. Sin ejecución no hay PASS.

## 8. Riesgos, dependencias y gates

| ID / severidad potencial | Riesgo y cierre requerido |
|---|---|
| UX04-B01 / P0 | Grano/devengo/neto o CORE/históricos engañosos. PE02/03/04/06 alinean D03; PE07/SA19/21 revisan los SHAs y criterios C01–10/14. No declarar GAP cerrado sólo por este texto. |
| UX04-B02 / P0 | Datos retenidos o anuncio accesible tras pérdida de autoridad. PE05/06/SA20 consolidan D05/D09 y prueban negativas posteriormente; UI sola insuficiente. |
| UX04-B03 / P0 | Motor oculto en UI o rangos sin contrato. DEP-UX04-01 exige síntesis PE05 por SHA y ratificación de PAR15/NUM15 ya disponibles; PE02/SA19 revisan; controles dependientes bloqueados. |
| UX04-B04 / P1, P0 si fuga | Export parcial/obsoleto, persistencia implícita o pérdida inexplicable. SA14/18/20 revisan D06/D08 y límites; PE04 valida mensajes/tareas. |
| UX04-B05 / P1 | Color, densidad, foco o login bloquean tareas. PE04/06/SA12/21 fijan inventario aplicable y entorno; medir después, sin conformidad ahora. |
| UX04-B06 / P0 gobierno | Falta dictamen independiente sobre versiones finales y decisión. PE07/SA21 revisan; PE00 prepara paquete; propietario acepta. |

**G51 documental:** revisar decisiones UX04, compatibilidad con PRD01/DEC02/PE03/SA14 y traza, sin exigir runtime inexistente ni aceptar por conteo. **G52:** fijar contrato técnico de componentes/API/motor/auth, rangos/versiones/límites, publicación y plan de pruebas; requiere permiso separado para código. **G53/G54:** materialización, implementación y pruebas reales con observados. G55/OLA6 y Figma requieren sus autorizaciones; este documento no las concede.

Reservas preservadas: originales OLA1/DATA001–049, R07-C original/hashes/12 de13, R11 privado pendiente, R12 adquisición/licencias, PG/RLS/CDC/concurrencia, BPMN/OCEL/PM4Py, seguridad/restore/proveedores, revisión jurídica y demanda/causalidad/beneficio D7. No resueltas por diseño.

QA de esta unidad: lectura por SHA, reconciliación documental de tres vistas/diez decisiones/catorce trazas, estados y fronteras. Readback exacto, diff exclusivo, PR abierto DRAFT/no merged y main se verifican al publicar y quedan en el retorno #5 con SHA/blob reales. Sin código, Figma, imágenes, infraestructura, datos privados, operaciones, pruebas UI/financieras/seguridad ni usuarios.

**NEXT:** PE00 recibe el PR para habilitar el plan documental PE06; éste consume C11/UX04/A12 y SA15 por SHA; espera consolidación PE05 y revisión para congelar integración. PE07/SA21 revisan independientemente. Cambios de entradas requieren comparar SHA y delta; entrega no equivale a aceptación.

[claim]: https://github.com/dante59/Financial/issues/5#issuecomment-7418908264
[g50]: https://github.com/dante59/Financial/issues/1#issuecomment-7415938881
[dispatch]: https://github.com/dante59/Financial/issues/1#issuecomment-7417696416
[I10]: https://github.com/dante59/Financial/blob/9ede3f5c4dffb4664430015805dfcd050c30b64d/docs/05-engineering/workstreams/PE-04/SA-PE-10/T0.md
[I11]: https://github.com/dante59/Financial/blob/af544dbc7c40d13e8f2a95d19d6fa24370b40676/docs/05-engineering/workstreams/PE-04/SA-PE-11/T0.md
[I12]: https://github.com/dante59/Financial/blob/1995c205155420a1b1faede323c1f89b09288d53/docs/05-engineering/workstreams/PE-04/SA-PE-12/T0.md
[P01]: https://github.com/dante59/Financial/blob/c9ed1788c33a2380c5b5e138da413b8d64af17ce/docs/05-engineering/workstreams/PE-01/T0-SYNTHESIS.md
[P02]: https://github.com/dante59/Financial/blob/543f56ca3d5214436e39db636408c746151558c3/docs/05-engineering/workstreams/PE-02/T0-SYNTHESIS.md
[P03]: https://github.com/dante59/Financial/blob/b036587230f2849c8136b0749e102bf3559c11ee/docs/05-engineering/workstreams/PE-03/T0-SYNTHESIS.md
[I14]: https://github.com/dante59/Financial/blob/9eb9099654031bceacf83d302a08360a1104d799/docs/05-engineering/workstreams/PE-05/SA-PE-14/T0.md
[I20]: https://github.com/dante59/Financial/blob/ecfdbb88f29b381d01e27c0713517ca5be5cacd6/docs/05-engineering/workstreams/PE-07/SA-PE-20/T0.md
[I15]: https://github.com/dante59/Financial/blob/82e3e112d9789d2ea1e6c95bab65eb9f18b6dc7e/docs/05-engineering/workstreams/PE-05/SA-PE-15/T0.md
[I03]: https://github.com/dante59/Financial/blob/8b02693eed1d31c5c7cc15110c4adb5d7ba5dadd/docs/05-engineering/workstreams/PE-01/SA-PE-03/T0.md
