# XEP-RESEARCH-017 — R06-B | SQL y PostgreSQL aplicado a factoring, confirming y fintech B2B
**Versión:** 1.0 · **Fecha:** 2026-11-30 · **OLA:** 02 · **Estado:** entregado con reserva técnica, aceptación pendiente.
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1 · **Baseline:** main @ 9c864940f0e04f9043876bb0e9728a4074899c81.
**Configuración recomendada:** GPT-6.2 razonamiento muy alto; Pro reservado para gates críticos/R13, cuota desconocida. Solo R06-B, investigación y ejercicios descartables. No R06-C, aplicación, infraestructura, migraciones productivas, Supabase/Cloudflare.

## 1. Resumen ejecutivo
SQL es una interfaz declarativa para obtener evidencia financiera y operacional sin confundir grano, flujo, saldo, escenario y período. Se recuperaron FOI-DATA-CONCEPT-001 (48 conceptos, 21 familias), FOI-KPI-MASTER-001 (184), FOI-BI-CROSSWALK-001 y FOI-KPI-DATA-MAP-001, modelos financieros y BPMN/PM/estadística vía resultados y mapas previos. FOI-SQL-LAB-001 ejecutó 42/42 comprobaciones en SQLite 3.46.1, 1.000 operaciones y fixture índice 50.000 registros; P&L 34,8M, EL9,5125M, HHI2250, PAR30 proxy50%/PAR90 proxy15%, caja contingente63/125M, reconciliación neto0/gross2,02M, cobros14M no24M, C2 852.240. Laboratorio PG con NUMERIC, generate_series, ventanas, índice parcial, EXPLAIN ANALYZE, restricciones, roles/RLS y dos sesiones preparado, NO ejecutado en PostgreSQL: no binarios/driver instalados, apt-get update falló por DNS. Resultados SQLite no certifican PostgreSQL ni seguridad. Mapa 184/184 y 21/21 familias: 20 ejemplos ejecutados de KPI en contexto D6, 24 componentes ejecutados y 140 diseños; no 184 KPI implementados. 

## 2. Continuidad, alcance, protocolo D1–D7
Consultados HEAD, árbol y 13 archivos canónicos, incluidos README, AGENTS, STATE, contrato V2.1, RESUME, AUDIT, contrato V1 reconstruido, continuidad, índices, BASELINE, SOURCES y PRODUCT-VISION; catálogo, crosswalk, modelo, mapa de datos, resultados R04-C/R05-B/C/R06-A. Se conserva el mapa de los 109 nodos BPMN de R06-A, no se modifica ni revalida XML. OLA1 8 fichas parciales, 0 originales íntegros, DATA001–049 incompletos. BPI datos/licencia, PM4Py, BPMN/OCEL formal pendientes. D1 sin nuevos hechos Xepelin, D2 sin microdatos nuevos, D3 ninguno real, D4 metodología y documentación oficial/academia, D5 cálculos, D6 fixtures, D7 datos, políticas, permisos, latencia y arquitectura reales desconocidos. No publicar datos privados. No contactar empresas ni provisionar. Documentación PostgreSQL 18 es referencia, no elección final de versión; fuentes por HTML/resumen, no revisión sistemática ni papers íntegros. Datos sintéticos separados, no estados de empresa, no prueba regulatoria. 
Ejecución local Python sqlite3, base :memory:, PRAGMA foreign_keys=ON, SQL real. Se verificó SHA256 del código fuente e informes locales; blobs exactos de lab.py y QA-SUMMARY.json: d6f776568abc2d67df9fe196e1e44be36931bc7d y 030efc84388d2744ca57f8488ac7376eb0330838. Código fuente emite JSON completo de consultas, actual/esperado y pruebas; resumen guarda resultados y estado de cada test. 42 selectivas, no certificación universal. Se preparó PostgreSQL SQL reproducible y guion de concurrencia, no ejecución, no verificación sintáctica por motor. 

## 3. SQL relacional: fundamentos y semántica
DML SELECT/INSERT/UPDATE/DELETE; DDL CREATE/ALTER; control transaccional BEGIN/COMMIT/ROLLBACK/SAVEPOINT; autorización GRANT/REVOKE. Lenguaje declarativo: resultado esperado no algoritmo físico. Selinger et al. (237) fundamentan selección de caminos de acceso mediante optimización en System R; no inferir que PostgreSQL replica exactamente algoritmo. SELECT (222): FROM/JOIN, WHERE, GROUP BY y agregados, HAVING, ventanas/SELECT, DISTINCT, ORDER BY, LIMIT/OFFSET; simplificación conceptual, no orden de ejecución física. ORDER BY explícito y desempate único para paginación estable. No SELECT * en informes de permisos; proyectar columnas necesarias. Alias, expresiones CASE, CAST, COALESCE, NULLIF. SQL usa lógica ternaria; NULL no equivale a 0 ni cadena vacía, WHERE descarta UNKNOWN. IS NULL / IS NOT NULL, IS DISTINCT FROM en PG; COUNT(*) incluye filas, COUNT(col) solo valores conocidos; SUM sobre vacío NULL; no usar COALESCE(SUM,0) sin comprobar universo/cobertura. 
WHERE filtra filas antes de agrupar; HAVING filtra grupos. Ejemplo por canal: SELECT channel, COUNT(*), SUM(mc1) FROM op_margin GROUP BY channel HAVING COUNT(*)>=300 ORDER BY channel; 700 digital, 300 directo. Para filtros de fecha usar rango [inicio,fin) y timezone/corte; no aplicar función a columna indexada si rango directo equivalente; no ignorar feriados/calendario. Parámetros tipados/bindings, jamás concatenar texto de usuario; identificadores dinámicos con allowlist, no parámetro de valor. Ejercicio en lab.py usa binding '?'; PostgreSQL driver usa placeholders según API, psql variables distinta sintaxis, no copiar '?' como PG SQL. 
UNION ALL conserva multiplicidad; UNION elimina duplicados de filas completas; INTERSECT/EXCEPT para conjuntos compatibles; ninguna elimina doble contabilización por identidad de negocio automáticamente. DISTINCT sobre importes no sustituye deduplicación por clave: dos cobros iguales pueden ser legítimos. 
### Joins
INNER: coincidencias; LEFT: preserva lado izquierdo; RIGHT: lado derecho; FULL: ambos lados para conciliación; CROSS: producto cartesiano controlado (ej. escenarios/horizontes, denominador singleton). SELF JOIN para versiones o relaciones históricas; LATERAL en PG para subconsulta dependiente por fila, revisar cardinalidad. Relacionar tenant, moneda, clave, escenario y fecha aplicables; nunca solo ID si es scoped. Un filtro sobre lado derecho de LEFT JOIN en WHERE puede eliminar no coincidencias; ON para condición de asociación, WHERE para filtro del resultado. Anti-join NOT EXISTS robusto ante NULL frente a NOT IN con NULL. Semi-join EXISTS evita multiplicidad. Subconsulta escalar debe devolver <=1 fila; si no existe devuelve NULL en PG; correlacionada no siempre lenta (planner). Preagregar hechos de distinta granularidad antes de join; no sumar movimientos tras join N:M. 
### CTE
WITH define conjuntos lógicos por etapa, facilita revisión (224). No garantiza materialización ni orden; PG puede plegar CTE no recursiva, sin efectos y de una referencia; MATERIALIZED/NOT MATERIALIZED según condiciones y medición. Recursión ancla+UNION ALL+parte recursiva, condición de término, prevención de ciclos para grupos/relaciones; generate_series para calendarios PG sin recursión innecesaria. CTE del laboratorio genera1.000 operaciones y50.000 filas. CTE modificadores PG y RETURNING útiles, no construir workflows.
### Agregación y ventanas
COUNT, SUM, AVG, MIN/MAX, COUNT DISTINCT, FILTER (PG; CASE equivalente), GROUPING SETS/ROLLUP/CUBE para subtotales explícitos, evitar mezclar subtotal con detalle en dashboard. Ratio SUM(N)/NULLIF(SUM(D),0); 1/2 y90/100→91/102=89,2157% no70%. Exactitud financiera numeric/decimal, integer división trunca; tasas bps, base días y moneda. SQLite fixture integer CLP con divisiones exactas en esos valores, no motor monetario general; integer 64-bit y overflow/float conversion, verificar escala; PostgreSQL NUMERIC evita aproximación binaria pero redondeo, límites y convenciones siguen necesarios (234,210). No sumar CLP/MXN ni saldos diarios. 
Ventana mantiene filas, PARTITION BY, ORDER BY, frame ROWS/RANGE/GROUPS; SUM OVER para acumulado, LAG/LEAD para cambio entre cortes, ROW_NUMBER para versión/dedup con orden determinista, RANK/DENSE_RANK para ranking con empates, NTILE no garantiza clases iguales con ties. Frame por defecto puede incluir peers, LAST_VALUE requiere atención; especificar ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW para acumulados por orden total. Ventanas no en WHERE, filtrar en CTE/subconsulta (223). Percentile_cont ordenado en PG (ejercicio no ejecutado), distinguir percentil de media; no promediar P90 por canal. Para forecast comparar origen/horizonte/versión y datos disponibles, no leakage. 
### Vistas
Vista lógica encapsula query, no cache materializada por defecto; materialized view almacena resultado y requiere refresh con estrategia/frescura/consistencia; no adoptar aún. Seguridad de vista: security_invoker en PG >=15 aplica permisos/RLS del invocador en relaciones subyacentes; security_barrier limita reordenamiento relevante, no sustituto de RBAC/RLS; revisar dueño, privilegios, funciones, search_path y export. CHECK OPTION protege filas visibles para vistas actualizables según condiciones, no integridad global (230). 
   
## 4. FOI-SQL-LAB-001 — L1 reporting y TDABC
1.000 operaciones D6 de PL-MASTER-001, nominal10M, q200bps, D9,8M, deuda80%, tasa1200bps 30/360, PD100bps, LGD4000bps, CV12k, 800 estándar 12min/200 complejo30min. 200 CLP/min. View op_margin separa ingreso, desembolso, EL, fondeo, MC1 y TDABC. 
| Medida | CLP / cantidad |
|---|---:|
| Operaciones | 1.000 |
| Nominal | 10.000.000.000 |
| Desembolso esperado | 9.800.000.000 |
| Ingreso contractual esperado | 200.000.000 |
| Fondeo esperado | 78.400.000 |
| EL | 40.000.000 |
| CV | 12.000.000 |
| MC1 | 69.600.000 |
| TDABC consumido | 3.120.000 |
| MC2 | 66.480.000 |
| Fijos suministrados (4,8M+30M) | 34.800.000 |
| Resultado gerencial esperado | 34.800.000 |
Activo15.600, ocioso8.400 min, utilización65%, costo ocioso1,68M. MC1/ingreso34,8%, punto equilibrio500 operaciones con unit economics homogéneo. Digital700/MC1 48,72M/TDABC2,04M; Directo300/20,88M/1,08M. Clasificación arbitraria, no causalidad, no contabilidad NIIF. No restar TDABC y equipo completo dos veces. Desembolso esperado no FIN02 confirmado. 
Fórmulas: ingreso=F*q; D=F(1-q); deuda=.8D; interés=deuda*r*30/360; EL=PD×LGD×EAD; MC1=ingreso−fondeo−EL−CV; resultado=MC1−fijos. L1_pl verifica todos; grupo y HAVING, DENSE_RANK y subconsulta de equilibrio. SQL literal reproducible en lab.py.

## 5. L2 conciliación bancaria y aplicaciones
Fixture R06-A: recibos scoped A/CLP B01 10M, B02 4M, derechos R01 6M/R02 4M/R03 5M; aplicaciones A1 6M/A2 4M/A3 3,5M. Dos otros recibos con ID B01 en otros scopes; FK compuesta y filtro. 
```sql
WITH a AS (
 SELECT tenant,currency,receipt_id,SUM(amount) AS applied
 FROM application GROUP BY tenant,currency,receipt_id
)
SELECT r.id,r.amount,COALESCE(a.applied,0) AS applied,
 r.amount-COALESCE(a.applied,0) AS unapplied
FROM receipt r LEFT JOIN a
 ON (r.tenant,r.currency,r.id)=(a.tenant,a.currency,a.receipt_id)
WHERE r.tenant='A' AND r.currency='CLP';
```
Join ingenuo24M; preagregar14M, 13,5M aplicados, 0,5M sin aplicar, saldo derechos1,5M. Cobro y aplicación grano distinto. NOT EXISTS detecta recibo de B sin aplicaciones. No concluir ausencia fuera de scope real; filtro no seguridad. El ejemplo no modela reversos firmados (R06-A sí), no sustituye ledger.
Conciliación independiente del laboratorio BI: bank/book ocho registros únicos cada uno, ambos totales7.069.600 CLP. FULL OUTER JOIN conserva no coincidencias; neto0, gross Σ|delta_i|2.020.000, cuatro excepciones: B04 −10k, B05 +10k, B08 banco-only +1M, B09 book-only −1M; 9 IDs, 5 matches. El gross no es pérdida ni KPI TEC20 (abs del total=0). Publicación afectada bloqueada hasta revisión; no usar importe como clave. Antes del FULL JOIN validar unicidad, cobertura, moneda y fecha valor; fixture aislado y pre-normalizado. COALESCE de ausencia solo para residual de presencia, estado y valor null conservados. Si fuente completa faltante: N/D, no cierre. 

## 6. L3 cartera, pérdida esperada, HHI, Aging y Vintage
Cartera R02-B independiente: EAD200/300/100/250/150M, PD1/2/5/1,5/4%, LGD30/40/50/35/45%. SQL suma EAD1.000M, EL9.512.500, HHI2250 (0–10000); no promediar HHI, agrupar primero por grupo económico al corte. Nuevo fixture Aging asume saldo de derecho=EAD para 5 exposiciones, fecha corte30/11/2026, vencimientos 5/12,15/11,31/10,1/10,1/9; DPD=max(0,corte−due): 0,15,30,60,90. No deuda observada.
| Tramo DPD | Saldo supuesto CLP M | Participación |
|---|---:|---:|
| 0 | 200 | 20% |
| 1–29 | 300 | 30% |
| 30–59 | 100 | 10% |
| 60–89 | 250 | 25% |
| 90+ | 150 | 15% |
PAR30 proxy=50%, PAR90 proxy=15% con umbrales internos >=30,>=90; no NPL/NPE normativo. RSK12/13 se marcan componente/proxy por supuesto saldo=EAD. Real requerirá saldo vigente positivo, due vigente y corte, moneda, contrato, exclusiones, versión. Aging query agrupa importes; participaciones derivadas. SQLite julianday con fechas ISO; PG date-date devuelve días, greatest(0,...) (PG script pendiente); timezone no incluido en fixture fecha pura.
Vintage R05-B: C1 100→2/4/6/8 defaults acumulados, C2 120→3/6/9/N-D, C3 80→1/3/N-D/N-D. SQL agrega únicamente cohortes maduras:
| MOB | Elegibles | Default | Tasa |
|---|---:|---:|---:|
| 1 | 300 | 6 | 2,00% |
| 2 | 300 | 13 | 4,33% |
| 3 | 220 | 15 | 6,82% |
| 4 | 100 | 8 | 8,00% |
Tres celdas inmaduras NULL; composición cambia, no evolución de misma población. No inferir default individual, no usar ausencia como cero. Granularidad cohorte-MOB, no duplicar exposiciones; roll rate futuro matriz por transición, estado inicial y cobertura. 

## 7. L4 fondeo y tesorería
Stress R02-B: apertura caja50M, deuda800M, amortiza380/250/170M, OPEX5M/mes, base12% anual/12 y adverso15%/12, cobros300/400/350 y240/460/315M. SQL ventana por escenario y mes: closing=50M+SUM(collections−principal−interest−opex) OVER(PARTITION BY scenario ORDER BY m ROWS UNBOUNDED PRECEDING). Interés=deuda apertura×tasa anual/12; no mezclar con deuda30/360 fuera de fixture.
| Mes | Caja base M | Caja adversa M | Interés base M | Interés adverso M |
|---|---:|---:|---:|---:|
| 1 | -43 | -105 | 8 | 10 |
| 2 | 97,8 | 94,75 | 4,2 | 5,25 |
| 3 | 271,1 | 232,625 | 1,7 | 2,125 |
Amortización acumulada800M ambos; interés13,9/17,375M. Reserva20M, necesidad max(0,reserva−min(caja_t incl apertura))=63/125M; apertura50M no afecta mínimo en este fixture. No financiación efectiva ni decisión de giro, no intradía/costo de contingencia, no sumar gaps. LAG compara caja final y apertura anterior: −93/+140,8/+173,3M en base. Escenarios separados, no agregar. 
   
## 8. L5 comercial, temporalidad y seguridad analítica
Leads200 por alternativa C2, 54 financiadas base27%, 70 candidata35%; delta16, contribución neta=16×(69.600−6.960)−150.000=852.240. Cohortes independientes hipotéticas, no ensayo ni remuneración real; p=.0837 e IC95 cruza0 de R05-B; no atribuir causalidad ni aprobar crédito. 
Consulta bitemporal R06-A: valid_from<=t AND (valid_to IS NULL OR t<valid_to) AND known_from<=k AND (known_to IS NULL OR k<known_to). Límite al15/11 según15/11=10M; reconstruido según25/11=12M. Preservar versiones y registros originales; no aprobar retroactivamente. NULLIF denominador0 produce NULL, COUNT sobre vacío0; no N/D a cero. 
Process Mining/colas: patrón lógico CTE case projection → LEAD(activity) OVER(PARTITION BY instance ORDER BY occurred_at, sequence, event_id), no inferir causalidad por empate; recuento transiciones solo proyección, no multiplicar importe por E2O; R04-C 1130 eventos/100 casos→1030 transiciones y 85 financiadas, SLA70/85 a180 corridos, R04-D SLA60 prácticos por réplica no comparable. No se ejecutaron consultas de evento/cola en este laboratorio; mapa F10/F11 design-only. R04-B cuatro BPMN y 109 nodos heredados: solicitud/expediente, oferta/cesión/control/instrucción, confirming programa y obligación sin anticipo, cartera aplicación/cierre, conservar separación. 
   
## 9. L6 restricciones y transacciones
PK, UNIQUE, NOT NULL, CHECK, FK compuesta, EXCLUDE (PG intervalos), DEFAULT no restricción de integridad, ON DELETE RESTRICT/NO ACTION según política; CHECK acepta UNKNOWN en PG, usar NOT NULL si obligatorio. FK no evita importe acumulado excesivo (233); índice de FK referencing puede ser necesario, no automático en PG. CHECK entre filas no soportado como garantía continua. Invariante cross-row mediante diseño transaccional/locks/serialización y todos escritores con regla; triggers solo con prueba concurrencia y restauración. 
Resultados SQLite: duplicado, negativo, huérfano y moneda incompatible rechazados; BEGIN+inserción válida0,5M, luego FK inválida, ROLLBACK restaura 0,5M sin aplicar; SAVEPOINT/ROLLBACK TO preserva estado. Inserción 0,6M válida por fila genera −0,1M sin aplicar; se revierte. PRAGMA foreign_key_check sin filas. Estas son pruebas de SQLite, no PG ACID. SQLite difiere en afinidad de tipos, concurrencia, SQL y seguridad; no existe RLS nativa PostgreSQL en este motor. 
PG MVCC (232): Read Uncommitted se comporta como Read Committed; RC snapshot por sentencia, RR por transacción (snapshot isolation en PG), Serializable usa SSI; requiere reintentar unidad completa ante 40001. Dirty/nonrepeatable/phantom, lost update, write skew; no asumir RR equivalente a serializable. FOR UPDATE bloquea filas contra escritores/lockers, no lectores ordinarios, locks hasta cierre; adquirir orden estable, deadlock40P01, NOWAIT55P03, SKIP LOCKED para colas no cartera íntegra (231). 
Ejemplo reserva10M: dos peticiones7M pueden producir14M. UPDATE ... SET available=available−7000000 WHERE id='L1' AND available>=7000000 RETURNING available bajo RC; segunda espera, re-evalúa condición y debe devolver0 filas; reservar en misma transacción solo si UPDATE válida. Guion de dos sesiones incluye RR write skew vs Serializable; no ejecutado. Idempotencia con clave+scope+hash, misma carga repetida devuelve resultado previo; carga diferente conflicto; reintento externo incierto requiere reconciliación, no repetir pago ciegamente. No existe transacción ACID distribuida automática con banco.
   
## 10. L7 índices, planes, optimización
Planificador compara costos estimados/estadísticas y caminos de acceso (237/225). Seq Scan no es defecto si consulta recupera gran parte; Index Scan, Index Only Scan (visibilidad/INCLUDE), Bitmap Heap/Index Scan, Nested Loop, Hash Join, Merge Join, Sort, HashAggregate/GroupAggregate, Materialize, Append; leer árbol desde hojas, estimated rows/cost vs actual rows/time/loops, buffers hit/read/temp, rows removed, cardinalidad, memoria/spill; tiempo total no suma ingenua nodos; costos no milisegundos. EXPLAIN estima, EXPLAIN ANALYZE ejecuta consulta (incluye DML si se solicita), no ejecutar cambios reales solo por medir; transaction rollback no revierte todas consecuencias externas. 
B-tree igualdad/rango/orden; Hash igualdad; GIN invertido para colecciones/JSONB según operadores; GiST/SP-GiST según operador/dominio, BRIN rangos de bloques correlacionados, no índice mágico. Índice compuesto orden selectividad/igualdad/rango y ORDER BY; PG18 skip scan posible según plan, no regla absoluta de prefijo; parcial predicado implicado, puede no usarse con parámetros genéricos; covering INCLUDE, expression indexes, UNIQUE parcial según negocio. Costos: almacenamiento, escritura, locks/mantenimiento, autovacuum, estadísticas ANALYZE, evitar indexar todo. PostgreSQL VACUUM recupera espacio reutilizable y mantiene visibilidad/congelación, ANALYZE estadísticas muestreadas (236). No cambiar parámetros globales ni force index. 
SQLite laboratorio 50.000 registros, estado open cada101, tenant A pares, day n%365, monto1000, filtro tenant A/open/day 10–60. Antes plan real SCAN idx_demo; luego CREATE INDEX idx_demo_open ON idx_demo(tenant,day) WHERE status='open'; ANALYZE; plan real SEARCH idx_demo USING INDEX idx_demo_open (tenant=? AND day>? AND day<?). Resultado idéntico35.000 CLP (35 filas por 1.000). No benchmark de tiempo, CPU, buffers PostgreSQL ni ahorro productivo. EXPLAIN QUERY PLAN de SQLite no es EXPLAIN PostgreSQL, salida puede variar (238). PG fixture similar, EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) antes/después, verificar resultado35k, no forzar plan ni afirmar mejora sin medir. 
Metodología: baseline de consulta y parámetros representativos, definir objetivo p50/p95, comprobar resultados idénticos, evaluar cardinalidad/sargabilidad/índice/selectividad/stats, plan antes/después y costo escritura, repetición con caché controlada, monitor y rollback. Evitar N+1, predicados no sargables, funciones sobre llave, offset profundo; keyset con orden estable, paginar detalle sin sumar página como total. No diseñar infra ni optimizar carga productiva.
   
## 11. Roles, permisos y Row Level Security
Autorización = privilegio objeto + filas/columnas + contexto. PG roles/login/no-login, membresía, INHERIT/SET ROLE, propietario distinto de rol runtime; GRANT/REVOKE, USAGE schema, SELECT/INSERT/UPDATE/DELETE mínimos, PUBLIC/default privileges, separación maker/checker y auditoría. RLS ENABLE; sin política default deny; USING filtra filas existentes, WITH CHECK valida nuevas/modificadas; combinar permisivas OR y restrictivas AND según comandos; RLS no otorga privilegio objeto. Superuser/BYPASSRLS siempre evade, dueño normalmente evade salvo FORCE (229); TRUNCATE y REFERENCES no sujetos RLS; FK/unique pueden revelar existencia indirecta, diseñar keys scope y errores. Vistas/funciones security definer deben revisarse, no exponer rol privilegiado o aceptar tenant de cliente sin vincular identidad autorizada. API también autoriza, filtros UI no control. No usar GUC editable por usuario como única seguridad. 
PostgreSQL script pendiente crea roles NOLOGIN, grants por schema/tabla, política A/B de lectura/escritura con USING/WITH CHECK y default-deny sin política, vista security_invoker y tests lectura propia, bloqueo INSERT/UPDATE a otro tenant, DELETE sin grant, lectura B y cero para rol sin policy. Datos solo D6, transacción ROLLBACK final, nombres nuevos; ejecutar únicamente DB local descartable por admin autorizado. No credenciales, JWT, Supabase Auth, RLS productiva ni prueba del motor. Probar adicionalmente bypass/owner, membresía, SECURITY DEFINER/search_path, cache, export, query maliciosa parametrizada, agregados, small groups, logs y acceso indirecto; revisión OLA5. Registros de datos personales fuera de repo. 
   
## 12. Integración 184 KPI y 21 familias
FOI-SQL-FAMILY-MAP-001 y FOI-KPI-SQL-COVERAGE-001. Los 184 IDs y orden coinciden con catálogo, crosswalk y mapa R06-A. 20 ejemplos ejecutados (contexto D6 específico), 24 componentes/proxy ejecutados, 140 diseños. Cobertura no equivale a 184 consultas, no implementación. Todos tienen referencia a grano, unidad, fórmula, familia primaria/dependencias, vista, regla de agregación y fuente; 21 familias con patrón lógico; algunas familias no ejecutadas. Los conteos no certifican fidelidad semántica universal, revisar dato/indicador y política. 
F03 asiento/devengo no ejecutado; F06 VAN/TIR/ROI: VAN=Σ FC_t/(1+k)^t, preservar cash flows, A1/A2 VAN6,865/6,419M heredados no recalculados aquí; LTV340.617,33 heredado, no query ejecutada; F08/09 versionado oferta/programa, F10/11 eventos/colas, F12 CTQ, F18/19 telemetría/calidad, F20/21 IA/ML futuros según mapa. No avanzar OLA3 ni diseñar ETL. KPI computables solo cuando fuente compatible y corte versionado. 
   
## 13. Ejercicios de evaluación profesional
1. Seleccionar cartera de tenant A CLP por corte, explicar diferencia WHERE y HAVING. 2. ¿Por qué LEFT JOIN con filtro lado derecho en WHERE puede perder recibos sin aplicación? Mover condición de asociación a ON. 3. ¿Por qué SUM DISTINCT amount no corrige duplicados? Importes iguales pueden ser movimientos distintos. 4. Preagregar aplicaciones y reconciliar14M=13,5+.5M. 5. Calcular MC1/MC2/resultado sin doble TDABC. 6. HHI2250 y EL9,5125M: conservar grupo/corte/horizonte. 7. PAR30 proxy50%, fronteras DPD30/60/90, no NPE. 8. Vintage MOB3 15/220=6,82%, no 15/300 ni N/D a0. 9. Caja adversa −105M, reserva20M→125M contingente; no sumar gaps. 10. LAG base delta140,8M mes2. 11. Consultar límite 15/11 con conocimiento 15/11 vs25/11,10/12M. 12. ¿CHECK/FK garantiza aplicaciones acumuladas? No, prueba −100k, requiere invariante transaccional. 13. Diseñar dos sesiones reserva y retry40001. 14. Interpretar SCAN/SEARCH y explicar por qué sin tiempo no hay benchmark. 15. Proponer índice parcial y probar predicado/plan. 16. ¿RLS sin grant da acceso? No; owner/superuser bypass y vista invoker. 17. Diferenciar RLS, filtro UI, seguridad API y pruebas negativas. 18. ¿Cómo registrar p90/eventos con múltiples objetos? Grano, ventana y proyección; no multiplicar monto. Respuestas desarrolladas en secciones y código, no certificación personal. 
   
## 14. Research Quality Gate
| Criterio | Estado |
|---|---|
| Investigación SQL/PostgreSQL y literatura | 17 fuentes nuevas D4, entregada |
| Consultas ejecutadas | SQLite 3.46.1, 42/42 aserciones |
| P&L, TDABC, conciliación, EL, HHI, Aging, Vintage, tesorería | verificados en fixtures, proxies/limitaciones explícitos |
| Índices/plan | SQLite real antes/después, sin benchmark |
| Transacción | rollback/savepoint SQLite real, no ACID PostgreSQL |
| PostgreSQL NUMERIC/planes/RLS/concurrencia | scripts y guion preparados, NO ejecutados, reserva técnica |
| 184 KPI, 21 familias | mapa 184/184; cobertura parcial de ejecución |
| Validación real, datos, seguridad, producto | pendientes |
| Publicación | verificar HEAD y blobs |
| Aceptación | pendiente responsable |
No confundir pruebas de SQL compatible con certificación PostgreSQL. Sin infraestructura, app, migraciones, R06-C o datasets reales. No se recalcularon todos los modelos previos, no cambios materiales. 
   
## 15. Bibliografía APA 7
Consulta 2026-11-30. D4 documentos y ficha académica, fuentes heredadas DATA203–221 y modelos R02/R04/R05/R06-A.
- **DATA-222.** PostgreSQL Global Development Group. (s. f.-a). SELECT. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/sql-select.html — Sintaxis/orden lógico, joins, agrupación.
- **DATA-223.** PostgreSQL Global Development Group. (s. f.-b). Window functions. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/tutorial-window.html — Ventanas y marcos.
- **DATA-224.** PostgreSQL Global Development Group. (s. f.-c). WITH queries (common table expressions). En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/queries-with.html — CTE, recursión y materialización.
- **DATA-225.** PostgreSQL Global Development Group. (s. f.-d). Using EXPLAIN. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/using-explain.html — Planes, estimaciones y ejecución.
- **DATA-226.** PostgreSQL Global Development Group. (s. f.-e). Multicolumn indexes. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/indexes-multicolumn.html — Índices compuestos.
- **DATA-227.** PostgreSQL Global Development Group. (s. f.-f). Partial indexes. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/indexes-partial.html — Predicados y selectividad.
- **DATA-228.** PostgreSQL Global Development Group. (s. f.-g). Privileges. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/ddl-priv.html — GRANT/REVOKE, PUBLIC, propietario.
- **DATA-229.** PostgreSQL Global Development Group. (s. f.-h). Row security policies. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/ddl-rowsecurity.html — USING/WITH CHECK, default-deny, bypass.
- **DATA-230.** PostgreSQL Global Development Group. (s. f.-i). CREATE VIEW. En PostgreSQL documentation. https://www.postgresql.org/docs/current/sql-createview.html — Vista, security_invoker/barrier, permisos.
- **DATA-231.** PostgreSQL Global Development Group. (s. f.-j). Explicit locking. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/explicit-locking.html — Bloqueos, deadlocks, consistencia.
- **DATA-232.** PostgreSQL Global Development Group. (s. f.-k). Transaction isolation. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/transaction-iso.html — MVCC, niveles, SSI, reintentos.
- **DATA-233.** PostgreSQL Global Development Group. (s. f.-l). Constraints. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/ddl-constraints.html — Restricciones de fila y FK.
- **DATA-234.** PostgreSQL Global Development Group. (s. f.-m). Data types. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/datatype.html — Tipos numeric, fecha, interval, JSONB.
- **DATA-235.** PostgreSQL Global Development Group. (s. f.-n). Index types. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/indexes-types.html — B-tree, Hash, GiST, SP-GiST, GIN, BRIN.
- **DATA-236.** PostgreSQL Global Development Group. (s. f.-o). Routine vacuuming. En PostgreSQL 18 documentation. https://www.postgresql.org/docs/18/routine-vacuuming.html — Estadísticas, MVCC, mantenimiento.
- **DATA-237.** Selinger, P. G., Astrahan, M. M., Chamberlin, D. D., Lorie, R. A., & Price, T. G. (1979). Access path selection in a relational database management system. En Proceedings of the 1979 ACM SIGMOD international conference on management of data (pp. 23–34). ACM. https://doi.org/10.1145/582095.582099 — Ficha/resumen académico, no lectura PDF íntegro.
- **DATA-238.** SQLite. (s. f.). EXPLAIN QUERY PLAN. https://www.sqlite.org/eqp.html — Plan real SQLite; no extrapolar a PostgreSQL.
   
## 16. State Packet
- XEP-RESEARCH-017 · R06-B · OLA02 · V1.0 · 2026-11-30 · baseline main 9c864940f0e04f9043876bb0e9728a4074899c81; commit publicación en historial. Estado entregado con reserva PostgreSQL, aceptación humana pendiente.
- OLA1 8 fichas parciales, 0 originales íntegros. OLA2 9/10 entregadas (0/10 aceptadas explícitamente), R04 4/4, R05 3/3, R06 2/3. Total 17/28=60,7143% documental, no app.
- FOI-SQL-LAB-001 SQLite3.46.1 42/42, 7 bloques, 1.000 ops, 50.000 plan; P&L34,8M, TDABC3,12/1,68M, EL9,5125M, HHI2250, Aging proxy, Vintage, stress63/125M; cobros14M vs join24M, neto0/gross2,02M. SQLite rollback/FK, cross-row negativo revertido, SCAN→SEARCH índice, resultado35k. PG pendiente por DNS/binarios; FOI-SQL-PG-001 y concurrency no ejecutados.
- 184/184 mapa KPI, 21 familias, {"EXECUTED_D6_EXAMPLE":20,"EXECUTED_COMPONENT_ONLY":24,"DESIGN_ONLY":140}; no implementación, modelos anteriores intactos. DATA222–238 D4, D5/D6, D7 fuentes/políticas reales. AUD-090–099. 
- Decisiones: SQLite fallback por bloqueo, saldo=EAD solo proxy Aging, fechas corte D6, índices/roles de laboratorio, cobertura conservadora, PostgreSQL18 referencia. Limitaciones sin PG real, RLS/concurrencia/planes PG no ejecutados, sin benchmarks/seguridad, fuentes parciales, BPI/PM4Py/BPMN/OCEL formal pendientes.
- Entregables informe, lab.py, QA-SUMMARY.json, postgres-lab.sql, CONCURRENCY.md, mapa familia y KPI JSON/CSV, README/INDEX/STATE/AUDIT/BASELINE/SOURCES/RESUME. Próxima XEP-RESEARCH-018 R06-C solo autorización expresa. No iniciar siguiente unidad ni OLA3–6, no Supabase/Cloudflare, producto o ETL.
