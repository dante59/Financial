# XEP-RESEARCH-012 — R04-D | Teoría de colas, capacidad y simulación operacional
**Versión:** V1.0 · **Fecha:** 2026-11-30 · **OLA:** 02 · **Estado:** investigación y laboratorio entregados para revisión; aceptación pendiente.  
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1 · **Baseline:** main @ 812387239c1f3b288b10f54bba61b8cba2642e93.  
**Configuración recomendada:** GPT-6.2 razonamiento muy alto, ChatGPT + web + GitHub; Pro reservado para auditorías/decisiones críticas, cuota exacta desconocida. Solo R04-D: no iniciar R05-A, software, infraestructura, bases de datos, despliegue, pilotos ni operaciones reales.

## 1. Resumen ejecutivo
La capacidad media no basta para garantizar nivel de servicio. Una cola con utilización cercana a 1 es vulnerable a variabilidad, picos y rework. Se desarrolla teoría de colas, Little, capacidad, backlog, throughput, SLA, productividad, simulación de eventos discretos (DES), dimensionamiento y evaluación económica. Se conserva TDABC base de 3 analistas, 24.000 min prácticos/mes, mix 80% estándar 12 min y 20% complejo 30 min. Laboratorio FOI-QUEUE-LAB-001 usa una cola FCFS, 9 escenarios × 100 réplicas finitas, más 100 réplicas M/M/3 de validación analítica. Datos D6, resultados D5. A demanda uniforme esperada 1.400 casos, SLA interno de 60 min sube de 71,69% a 92,26% con reducción de tiempo estándar para 60% de elegibles, y a 98,30% con cuarto analista; objetivo pedagógico 95%. En picos la automatización aislada y el cuarto analista aislado pueden no bastar. No son datos de empresa ni garantizan ingresos. La comparación debe incluir seguridad, costos, demanda, fondeo y restricciones de todas las etapas. No confundir cerrar trabajo hoy en vez de mañana con ventas incrementales permanentes.

## 2. Continuidad y protocolo de evidencia
HEAD confirmado y documentos canónicos consultados; dependencias 009/010/011, lab RESULTS, índice BPMN y 006–008 recuperadas. OLA1 conserva 8 fichas parciales, sin originales íntegros certificados. R04-C BPI 2017/2019 metadatos solamente, acceso a microdatos/licencias pendiente; PM4Py no ejecutado en 011. No se rehace ni se cierra ese bloqueo. R04-D se ejecuta con JS independiente sin dependencias, no SimPy ni PM4Py. Literatura académica y documentación técnica consultada por web; algunas fuentes por resumen/ficha, no revisión sistemática ni texto íntegro universal. D1: sin nuevas afirmaciones corporativas Xepelin; D2: sin nuevos datos oficiales; D3: sin datos operativos reales; D4: teoría/estándares metodológicos; D5: cálculo; D6: simulaciones y supuestos; D7: llegadas, tiempos, staffing, SLA, productividad, comisiones y costos internos reales. No se atribuye ningún resultado a Credyt, Xepelin u otro factoring. Sin datos privados; Commercial Intelligence & Growth sigue candidato para R13, no nuevo módulo.

## 3. Fundamentos: unidad, frontera y notación
Kendall (1953; DATA-140) sustenta notación A/S/c y clasificación de sistemas. A: distribución entre llegadas; S: duración servicio; c: servidores. M = Markoviano (llegadas Poisson/intervalos exponenciales o servicio exponencial según posición), D = determinístico, G = general, GI = intervalos generales iid. Extensión A/S/c/K/N/DISC indica capacidad total K, población N, disciplina; defaults habituales infinitos y FCFS. No confundir tiempo activo con intervalo de eventos. Un servidor es un recurso intercambiable de capacidad 1 en el modelo, no necesariamente toda persona/función real.
| Modelo | Supuestos | Uso |
|---|---|---|
| M/M/1 | Poisson, exponencial, servidor único | ejercicio de punto único |
| M/M/c | Poisson, exponencial, c paralelos homogéneos | referencia analítica de staffing |
| M/G/1 | Poisson, servicio general, un servidor | efecto de variabilidad, fórmula exacta bajo condiciones |
| GI/G/1 | intervalos iid generales y servicio general | aproximación Kingman |
| M/G/c | Poisson, mezcla general, c recursos | simulación del pool |
| M(t)/G/c | tasa de llegada variable, mezcla general | picos estacionales |
| M/M/c/K o Erlang B (K=c) | capacidad finita, bloqueo | no equivale a rechazo por riesgo |
| Erlang A M/M/c+M | paciencia exponencial, abandono | hipótesis futura si existe medición |
No usar fórmulas estacionarias para cola sobrecargada o calendario discontinuo. Gans et al. (2003; DATA-143) explican valor y límites de modelos de servicio, dotación, demanda variable, abandono y habilidades; evidencia en call centers, no datos del factoring. FIFO/FCFS es supuesto base, no obligación contractual. Prioridades podrían proteger vencimientos críticos pero producir inanición de otras clases; medir por cohorte y respetar política, capacidad, equidad y revisiones independientes.

## 4. Little y balances de flujo
Little (1961/2011; DATA-137/138) y Stidham (1974; DATA-139) relacionan L=λW, Lq=λWq si promedios, perímetro y condiciones de límite son coherentes. Unidades: λ casos/min, W minutos/caso, L casos; λ efectiva que cruza frontera, no prospectos si cola solo contiene solicitudes elegibles. Ejemplo 50 cierres/día y 2 días medios en sistema estable → WIP promedio 100, no 100 vencidos.
Para período finito: B_f=B_i+A−C−X, donde C cierres válidos y X abandonos/cancelaciones exclusivos (si rechazo forma parte de C no restarlo otra vez). Ejemplo B_i=40, A=1.000, C=960, X=20 → B_f=60. Separar espera/in service, no confundir WIP promedio y stock final. Para sistema vacío al inicio, área ∫N(t)dt=sum[min(d_i,H)−a_i] sobre llegadas hasta H, L=área/H= (A/H)×W_recortado; W_recortado no es duración final. Si hay saldo inicial, incluir intervalos de casos previos; si se usa duración completa de cohorte, puede exceder H, por eso no imponer igualdad con L finito. En estado estacionario, balance de largo plazo y Little; para cola Lq y espera, mismo criterio.
**R04-C:** 100 solicitudes cerradas D6, media 162,94 min de 85 financiadas, mediana140, p90 270 y SLA82,35% ≤180 min corridos. No hay tasa de llegada operativa representativa ni horas de analista suficientes para inferir capacidad con esos datos artificiales. 1.800 min-caso de espera por correcciones no son 30 horas-persona; 6 min activos/rework sería supuesto separado. No mezclar SLA 180 de 011 con SLA 60 de esta unidad.

## 5. Capacidad, productividad y TDABC
Capacidad nominal=c×horas calendario; práctica=c×min disponibles tras pausas, capacitación, ausencia y tareas no asignables (no descontar dos veces). Pool TDABC 3×8.000 min/mes=24.000; 20 días ×400 min prácticos/analista. Equipo CLP4.800.000 → tasa=200/min. Para mezcla E[S]=Σp_i s_i=.8×12+.2×30=15,6; carga esperada Q×15,6. Utilización ofrecida ρ=λE[S]/c=Q×E[S]/capacidad; utilización realizada = min activos efectivamente consumidos en período / capacidad. No confundir ambas cuando existe backlog o ρ>1.
| Demanda mensual | Carga min | ρ ofrecida | Saldo capacidad teórica |
|---:|---:|---:|---:|
| 1.000 | 15.600 | 65% | 8.400 |
| 1.400 | 21.840 | 91% | 2.160 |
| 1.700 | 26.520 | 110,5% | −2.520 |
Capacidad teórica 24.000/15,6=1.538,46 casos/mes (no garantía). A 1.000, 260h usadas/140h ociosas, 3,846 casos/h activa y 2,5 casos/h suministrada. Con objetivo pedagógico ρ≤80%, techo 24.000×.8/15,6=1.230,77; c mínimo=ceil(Q×15,6/(8000×.8))=4 para Q1400; no tratar 80% como umbral universal. c=4 capacidad32.000 min, costo supuesto6,4M, tasa200/min. Costos asignados estándar2400, complejo6000, promedio3120; no equivale a costo de caja marginal. Si baja tiempo por caso con sueldo fijo, aumenta ociosidad; ahorro salarial automático cero.
Reducción tipo A1 para 60% de estándar: mezcla .48×8+.32×12+.20×30=13,68 min. Q=1400, carga19.152, ρ=.798, 2.688 min liberados (44,8h), valor TDABC537.600, no ahorro de caja. Q1000 →1.920min/32h, consistente con 009/008. Capacidad práctica de especialistas independientes no es intercambiable por definición; modelo agregado requiere validación.

## 6. Fórmulas analíticas
M/M/1 estable con ρ=λ/μ<1, P0=1−ρ; L=ρ/(1−ρ), Lq=ρ²/(1−ρ), W=1/(μ−λ), Wq=ρ/(μ−λ). Ejemplo λ=3/h, μ=4/h: ρ=.75, W=1h, Wq=.75h, L=3, Lq=2,25. Si ρ→1, espera diverge; ρ≥1 sin abandono/bloqueo no tiene equilibrio de media finita en modelo estándar.
M/M/c: a=λ/μ; ρ=a/c<1. P0=[Σ_{n=0..c−1}a^n/n!+a^c/(c!(1−ρ))]⁻¹. C=P(wait)=P0 a^c/[c!(1−ρ)]. Wq=C/(cμ−λ), W=Wq+1/μ; Lq=λWq, L=λW. Probabilidad P(Wq≤t)=1−C exp[−(cμ−λ)t] para t≥0 (incluye masa en cero). No sustituir Wq por W; SLA de tiempo total requiere distribución de servicio y espera, y aquí se calcula con simulación. Erlang B bloquea sin cola: B=a^c/c! /Σ_{n=0..c}a^n/n! (bajo hipótesis de pérdida); no modela políticas de crédito. Referencia material docente DATA-144.
| Escenario aproximación M/M/c | ρ | P espera | Wq min | W min | P(Wq≤15) |
|---|---:|---:|---:|---:|---:|
| S0 | 65,00% | 42,12% | 6,26 | 21,86 | 84,65% |
| S1 | 91,00% | 83,48% | 48,23 | 63,83 | 35,61% |
| S2 | 79,80% | 64,39% | 14,54 | 28,22 | 66,87% |
| S3 | 68,25% | 40,19% | 4,94 | 20,54 | 88,15% |
| S6 | 110,50% | n/a | inestable | n/a | n/a |
Estas son referencias exponenciales con media igual a mezcla, no solución exacta M/G/c. No usar para picos. M/G/1 FCFS estable con segundo momento finito: Wq=λE[S²]/(2(1−ρ)). Si E[S]=15 min y λ=.04/min (ρ=.6), servicio determinístico E[S²]=225 → Wq=11,25min; exponencial E[S²]=450 →22,5 min. Kingman aproximación GI/G/1: Wq≈(ρ/(1−ρ))×(Ca²+Cs²)/2×E[S]; Ca/Cs coeficientes de variación, ej. ρ=.8, E[S]=15 min, Ca²=1.2, Cs²=.8→60min. Referencias 141–144; aproximación no exacta ni generalización automática a c>1. Variación de mix, picos y fallas impactan espera aun con promedio fijo.

## 7. Backlog, SLA, throughput y administración
| Indicador | Definición/uso operativo |
|---|---|
| Throughput | cierres válidos/tiempo; separar financiados, rechazados y abandonados |
| Arrival rate | entradas nuevas al perímetro/tiempo; reingreso trazable |
| Backlog | pendientes al corte = espera + en servicio (más estados definidos) |
| Aging | edad desde recepción o completitud, por clase; censura explícita |
| Productividad | cierres por hora activa o suministrada, reportar denominador |
| SLA | casos elegibles exigibles cerrados en plazo / casos elegibles exigibles; abiertos vencidos incumplen |
| Lead time | fin−inicio; distinguir corrido, hábil y activo |
| Utilización | ocupación real/capacidad práctica, no volumen vendido |
| Calidad | FPY, rework, incidentes críticos, COPQ de R04-A |
| Eficacia comercial | conversión cohorte lead→financiado; no confundir con throughput interno |
No contabilizar como SLA exitoso el caso cerrado sin control obligatorio. En simulación todos los work items elegibles tienen servicio, no abandono ni rechazos; SLA interno de duración total≤60 minutos de reloj práctico; solo casos con llegada+60≤H (madurados) en denominador, abierto vencido incumple, últimos 60 min no maduros separados. Duración final de toda cohorte se observa por drenaje después de H; cierres mensuales se cuentan exclusivamente hasta H. Percentil 90 por interpolación lineal y media de percentiles por réplica (no p90 de datos agrupados). Para operación real medir por producto, complejidad, horario, aging, riesgo y SLA contractual; los indicadores aquí son definiciones de trabajo, no R05-A.

## 8. Integración BPMN y Process Mining
R04-A: TOC FOI-TOC-001 70/45/60/55 capacidades diarias y demanda50; documental100 no aumenta throughput si Risk45; elevar Risk a55 permite50 si demanda/fondeo/controles. No sumar esa capacidad con el pool TDABC. VSM 312→128 min corridos de subproceso estándar, no equivalentes a 12→8 activos. DMAIC: medir variación, no optimizar solo media; COPQ y calidad antes de automatizar.
R04-B: BPMN 001 secuencial, 002 paralelo doc/DDC con join, 003 confirming, 004 cartera/cobranza. El pool actual representa trabajo agregado asignable, no simula los cuatro grafos completos ni sustituye segregación. En futura red de colas, nodos serían comercial/expediente, doc/DDC, Risk, formalización, Treasury/Checker y conciliación. Ramas, reingreso, dependencias, recursos no homogéneos, disponibilidad y prioridades deben parametrizarse. AND de verificaciones puede reducir lead time a máximo de duraciones solo si verdaderamente paralelas e independientes; suma de trabajo no disminuye por eso. Confirming puede originar lotes por comprador y vencimientos comunes, potencial pico de operaciones; cobranza tiene demanda por vencimientos y partidas de pago, no idéntica a originación.
R04-C: event log observado futuro debe contener llegada, START/COMPLETE con task_instance_id, recursos, calendario, ingreso/salida de cola, pausas, motivos, revisiones, resultado, versión y objeto. Deduplicar retransmisión, conservar rework y tiempos censurados. DFG y percentiles por cohorte permiten estimar distribución y validar modelo, pero faltan microdatos autorizados. El 90% exact-fit de 011 no es fitness de Petri; 10 flags de autorización requieren revisión, no acelerar el checker. SLA y capacidad no anulan controles; no permitir pago sin autorización ni crédito automático. BPI y PM4Py siguen con reservas; no usarlos como calibración inventada.

## 9. Simulación de eventos discretos: diseño
DES avanza por eventos (llegada, inicio, fin), no por pasos temporales fijos. Sargent (2013; DATA-145): verificar lógica e implementación, validar modelo conceptual, entradas y correspondencia operacional. Law (2015; DATA-146): diseño de experimentos, réplicas independientes, análisis de salida y calentamiento; evitar tratar casos dependientes como réplicas. SimPy (DATA-147/148) ofrece recursos limitados y FIFO en Python, pero no es motor usado ni seleccionado. 
**FOI-QUEUE-LAB-001**: 8000 minutos de reloj práctico común, equivalente simplificado a 20×400 (sin noches, pausas, feriados ni turnos explícitos). Inicio vacío, c servidores iguales, cola infinita FCFS sin preemption; cada llegada es work item elegible, un caso máx., no se modelan rechazos, riesgos, desembolsos, cash ni abandono. Tiempos de servicio Gamma forma4, escala media/4; elección D6, no ajuste de datos. 20% complejos media30, 80% estándar media12; en adopción 60% estándar media8 (misma variabilidad relativa). Servicio no interrumpido. Llegadas Poisson por segmentos de intensidad constante con intervalos exponenciales; tasa .125/min=1000 esperadas, .175=1400, .2125=1700. Pico: .15 durante 6000 y .25 durante últimos2000 →900+500=1400 esperadas, no exactamente 1400 cada réplica. Misma semilla por réplica y corrientes separadas de llegadas, tipo, adopción y servicio; números aleatorios comunes para comparar capacidad/adopción bajo misma demanda. Semillas y algoritmo deterministas no criptográficos. 100 réplicas por escenario con semillas diferentes; IC aproximado 95% de media entre réplicas: mean±1,984 s/√100, no predicción real ni intervalo por caso. Comparaciones pareadas por réplica bajo mismo patrón. No seleccionar n mediante potencia, no garantizar independencia perfecta del PRNG; no multiplicidad ajustada.
Mecanismo: ordenar llegadas, asignar al servidor con menor tiempo libre; inicio=max(llegada, disponible), fin=inicio+servicio. Registrar duración y espera, contar cierres hasta H, distinguir pendientes, medir ocupación mediante solapamiento de intervalos con [0,H]. Drenaje posterior solo para conocer duración final de cohorte, no computar cierres futuros como del mes. Identidades por réplica: llegadas=cierres+espera al corte+en servicio; maduros=on-time+late; área sistema=área cola+tiempo ocupado; uso≤capacidad. En backlog real inicial no cero, arrastre entre períodos obligatorio; el experimento es mes hipotético vacío, no estimación de estado estacionario para picos o sobrecarga. No hay optimizador de staffing, skills ni calendario real.

## 10. Escenarios ejecutados
| ID | Demanda esperada | Recursos | Adopción estándar | Patrón |
|---|---:|---:|---:|---|
| S0 | 1000 | 3 | 0% | uniforme |
| S1 | 1400 | 3 | 0% | uniforme |
| S2 | 1400 | 3 | 60% | uniforme |
| S3 | 1400 | 4 | 0% | uniforme |
| S4 | 1400 | 3 | 0% | pico último cuarto |
| S5 | 1400 | 3 | 60% | pico |
| S6 | 1700 | 3 | 0% | uniforme, sobrecarga |
| S7 | 1400 | 4 | 0% | pico |
| S8 | 1400 | 4 | 60% | pico |
Objetivo pedagógico SLA≥95%, no contractual. Se adopta temporalmente umbral de diseño 80% solo para ejercicio de capacidad media; no confundir con SLA. 900 réplicas finitas ejecutadas, 100 réplicas de validación adicionales, todas con comprobaciones de identidades. 
| ID | Llegadas | Cierres H | Backlog H | Utilización real | Espera media | Duración media | p90 duración | SLA ± IC95 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S0 | 994,29 | 991,94 | 2,35 | 64,46% | 4,60 | 20,19 | 39,28 | 97,76% ± 0,28 pp |
| S1 | 1.395,39 | 1.386,87 | 8,52 | 90,08% | 33,40 | 48,98 | 99,54 | 71,69% ± 2,94 pp |
| S2 | 1.395,39 | 1.390,98 | 4,41 | 79,22% | 12,20 | 25,87 | 55,07 | 92,26% ± 1,10 pp |
| S3 | 1.395,39 | 1.392,19 | 3,20 | 67,82% | 3,69 | 19,27 | 37,02 | 98,30% ± 0,22 pp |
| S4 | 1.395,45 | 1.274,73 | 120,72 | 82,83% | 119,81 | 135,40 | 462,26 | 63,02% ± 0,84 pp |
| S5 | 1.395,45 | 1.325,53 | 69,92 | 75,53% | 62,38 | 76,05 | 245,53 | 70,00% ± 1,26 pp |
| S6 | 1.695,49 | 1.529,60 | 165,89 | 99,39% | 433,10 | 448,69 | 787,71 | 6,99% ± 1,08 pp |
| S7 | 1.395,45 | 1.378,09 | 17,36 | 67,14% | 15,67 | 31,25 | 76,97 | 86,44% ± 1,83 pp |
| S8 | 1.395,45 | 1.388,80 | 6,65 | 59,33% | 5,42 | 19,08 | 42,46 | 96,34% ± 0,69 pp |
Todos son medias por réplica; minutos prácticos, no calendario. Llegadas menores al esperado por muestreo de 100 rep, no error de conservación. S1/S2/S3 mismas llegadas por réplica; S4/S5/S7/S8 mismas por réplica. S1 alta utilización 91% ofrecida, SLA≈71,69%. S2 mejora, pero no llega al objetivo; S3 lo supera bajo supuestos uniformes. S4 y S1 igual demanda esperada, pero S4 backlog alto y uso observado menor por holgura al principio y saturación final: promedio oculta picos. Intensidad pico .25/min frente a capacidad media .1923/min para c3, .2193/min con A1-like, .2564/min con c4; saturación local o proximidad genera espera. S6 ofrecida110,5%, mes finito con backlog≈165,89; no existe equilibrio M/M/3 y extrapolar mes vacío subestima acumulación. S8 combina recursos y adopción, SLA 96,34%; no constituye elección comercial. 
| Comparación pareada | Delta SLA ± IC95 | Delta espera min ± IC95 | Delta cierres H ± IC95 | Delta backlog ± IC95 |
|---|---:|---:|---:|---:|
| S2−S1 | 20,56 ± 2,15 pp | -21,20 ± 3,35 | 4,11 ± 1,06 | -4,11 ± 1,06 |
| S3−S1 | 26,61 ± 2,82 pp | -29,71 ± 3,97 | 5,32 ± 1,37 | -5,32 ± 1,37 |
| S5−S4 | 6,99 ± 1,12 pp | -57,44 ± 1,81 | 50,80 ± 1,64 | -50,80 ± 1,64 |
| S7−S4 | 23,42 ± 1,68 pp | -104,14 ± 4,72 | 103,36 ± 4,17 | -103,36 ± 4,17 |
| S8−S4 | 33,32 ± 0,87 pp | -114,40 ± 5,72 | 114,07 ± 5,30 | -114,07 ± 5,30 |
Diferencias de cierres son efecto temporal al corte porque no hay abandono y todos terminan al drenar. No son incremento permanente de ventas. Evitar multiplicar esos deltas por margen y 24 meses sin modelo de demanda perdida/renovación. 
**Little finito:** S1 L medio=8,5425, Lq=5,8401, W_recortado=48,7261. Identidad por réplica usando área, no multiplicar productos de medias entre réplicas como igualdad exacta. W completo=48,9787 incluye cola después del corte; la diferencia es esperable.

## 11. Verificación contra M/M/3 y reproducibilidad
Experimento independiente de escenarios: 100 réplicas de horizonte 200.000 min con warm-up 20.000 min, λ=.125/min, servicio exponencial media15,6, c=3. Usar llegadas posteriores al warm-up para W/Wq completos y ocupación recortada [warm,H] para Lq. Comparar referencias analíticas y media MC. 
| Variable | Teoría | Simulación | IC95 semiancho |
|---|---:|---:|---:|
| Wq min | 6,2584 | 6,2572 | 0,0759 |
| W min | 21,8584 | 21,8478 | 0,0869 |
| Lq casos | 0,7823 | 0,7819 | 0,0100 |
Tres referencias dentro de intervalos; prueba de consistencia numérica, no demostración universal. No se valida empíricamente factoring ni se seleccionó warm-up por estudio sistemático. Código JS ejecutado en entorno aislado con funciones reproducibles; archivo .mjs reproduce resultados y assertions, no app ni sistema financiero. Ver carpeta queue-lab, resultados, réplicas CSV. Se conservan full precision y redondeos solo en presentación. Reproducción Node ≥18; script no ejecutado en Node local en esta sesión, mismas funciones ejecutadas en JS aislado; no atribuir ejecución a SimPy. No paquetes ni infraestructura provisionados.

## 12. Dimensionamiento económico: P&L, TDABC y ROI
Baseline UNIT-FCT: F10M, ingreso200k, deuda7,84M, fondeo78.400 (12% 30/360), EL40k (PD1%, LGD40%), CV12k, MC1=69.600. PL-MASTER: Q1000, MC1 total69,6M menos equipo4,8M y otros fijos30M →34,8M, equilibrio500. Si **efectivamente** se financian 1.400 operaciones con mismo margen y fijos, resultado gerencial esperado=62,64M; con cuarto analista a costo incremental1,6M=61,04M. Los 400 adicionales son supuesto comercial/financiero separado, no output demostrado de DES; no sumar con C2/TOC. Para justificar contratación por contribución recurrente, ceil(1,6M/69.600)=23 operaciones verdaderamente incrementales mensuales, antes de comisiones/costos escalonados y capital. Si solo cambia timing, no asumir ingreso incremental. P&L no igual a caja.
**FOI-QUEUE-ROI-001** sensibilidad A1-like a volumen 1400 operaciones elegibles efectivamente tratables, adopción672 casos estabilizada; hereda costos de 008/009 (no reemplaza A1/A2). I1,5M; ahorro externo evitable s=1500/caso supuesto; v100, p=.001, L100k→100 pérdida operativa incremental esperada/caso (no EL crédito); fijo200k/mes. 24 meses, ramp .5,.75,1...; k=1.15^(1/12)−1, sin impuestos, inflación, residual, capital adicional ni cambios de mix. FC0=−I; FCt=672×a_t×(s−v−pL)−200k. Sin ahorro verificado, s=0. Costos incluyen inversión, fijo, variable y pérdida esperada; ROI=(beneficios−costos)/costos; VAN=ΣFCt/(1+k)^t. No doble contar ahorro A1, C1, horas TDABC o contratación evitada. 
| Concepto | s1500 hipotético | s0 sin ahorro externo |
|---|---:|---:|
| Beneficio esperado neto estabilizado | 673.600 | -334.400 |
| FC1 | 236.800 | -267.200 |
| FC2 | 455.200 | -300.800 |
| VAN | 11.876.464,74 | -8.361.582,82 |
| ROI | 148,66% | -100,00% |
| Payback simple | 3,200 meses | no recupera |
Ahorro evitable mínimo por caso adoptado para VAN≥0 = 619,7423 CLP, redondear hacia arriba (ceil=620). Derivación: s_min=v+pL+(I+fΣdiscount)/(NΣ a_t discount). Si s=0, costo esperado estabilizado334.400/mes; ceil(334.400/69.600)=5 operaciones adicionales permanentes para cubrir solo costo recurrente, no CAPEX ni plazo; con inversión considerar VAN y riesgo. A1-like mejora SLA S2, pero no alcanza 95%; VAN positivo hipotético no autoriza escogerla como solución ni incumplir SLA. S3 cumple uniforme, no pico; S8 desempeño alto con mayor costo y mismas reservas. Comparar frente a alternativas de redistribución autorizada de carga/turnos, priorización, simplificación y demanda; no presupuestar despidos ni contratación sin evidencia.
Recalcular A1 base N480: FC3=424k, VAN6.865.138,68; A2 N640 FC3=482k, VAN6.418.861,37, según 008/009. Se preservan estos números; 1400 es sensibilidad independiente. ROI C1 54,29% no se suma. Beneficio comercial C2 16 adicionales, comisión hipotética111.360, neto852.240: requiere causalidad, riesgo y fondeo; no convertir reducción de cola en comisiones reales.

## 13. Riesgo, fondeo y liquidez
Alto throughput no implica que todos los casos sean elegibles, aprobados ni financiables. No reducir tiempos saltando DDC, derecho/cesión, aprobación independiente, maker-checker o conciliación. Si PD sube 0,01 pp global en Q1400, ΔEL=1400×10M×.0001×.4=560.000/mes, consume gran parte del beneficio estabilizado hipotético de 673.600, residual113.600; no tolerancia de riesgo. A1-like no implica ese aumento ni reducción. Cost of delay: 2 días de deuda adicional =7,84M×.12×2/360=5.226,67/caso, solo si deuda efectivamente outstanding; demora preoriginación no genera automáticamente ese costo. 100 operaciones nuevas simultáneas necesitan 980M desembolso, 784M deuda, 196M propios; demanda y fondos condicionan la restricción. No inferir uso promedio a partir de simultaneidad. Cartera EL/HHI y stress R02-B conservados; si deuda vence día30 y cobro día40 sin renovación, brecha unitaria7.930.400 bajo supuestos 010. Caja y P&L separados. No sumar nominal como ingresos, ni capacidad como ahorro. Incentivos comerciales deben preservar calidad y autorización; no prometer remuneración o crecimiento.

## 14. Aplicación operativa y validación futura
Propuesta conceptual: medir llegadas por 15/30/60 minutos hábiles, no solo meses; separar calendario, clases y cola externa/interna. Medir tiempos activos por recurso/actividad, pausas, rework, covarianza y dependencia de complejidad. Identificar restricciones reales con BPMN/Process Mining (si autorizado); considerar red multi-etapa, skills, batching, turnos, vacaciones, contingencias, reintentos, rechazo y abandono, picos al vencimiento. Calibrar distribuciones por cohorte y período, comparar holdout temporal p50/p90/SLA/backlog/throughput y costos; no usar datos futuros para decisiones. Definir objetivos, guardrails y métricas a priori, discutir con Ops/Risk/Treasury/Finance y responsables comerciales. Validación conceptual, verificación, validez de datos y operacional (Sargent). Pilotear solo con aprobación, datos autorizados y control humano; no se inicia aquí. Para confirming o cartera, incorporar dependencia comprador/programa y batch de vencimientos. FOI debe ser complementario, no afirmar necesidades internas de empresas.
 
## 15. Evaluación profesional: ejercicios y soluciones
1. Q1000, 3×8000, mix12/30: 15,6 min, 65%, 8400 ociosos, tasa200, no salario ahorrado.  
2. Q1400 y objetivo 80%: ceil(21840/6400)=4; con adopción media13,68, ρ79,8%, 3 bastan para carga media, no SLA.  
3. M/M/1 λ3/h μ4/h: W1h, Wq45min, L3, Lq2,25.  
4. Ejercicio Little: λ50/d y W2d →100 WIP, no backlog final. Stock 40+1000−960−20=60.  
5. ¿Por qué S4 produce más backlog que S1 con demanda esperada igual? Saturación local y capacidad no almacenada; final de mes/picos.  
6. ¿Por qué S2 no genera 4,11 ventas mensuales permanentes demostradas? Todas las llegadas drenan; delta cierre a H es temporal. Medir abandono y contrafactual si existe.  
7. 672×4min=2688min,44,8h, valor537.600; ahorro salario cero sin acción presupuestaria.  
8. PD adicional0,01 pp en1400→560k EL; no usar como límite de riesgo.  
9. Compare S3/S8 bajo patrón correcto, costo de contratación, costo tech y restricciones; elegir solo con evidencia y objetivo aprobado.  
10. Defensa: explique por qué 1000 réplicas no validan datos reales; presente IC MC, modelo conceptual, supuestos y requerimientos de validación. R11 evaluación individual privada posterior; no certificación.

## 16. Research Quality Gate
| Gate | Estado |
|---|---|
| Continuidad, fuentes y alcance | verificado |
| Teoría de colas, Little, capacidad, backlog, throughput, SLA, productividad | desarrollado |
| DES reproducible | 9×100 +100 validación; funciones ejecutadas |
| Verificación analítica | 3 comparaciones M/M/3 dentro de IC; identidades por réplica |
| Integración R04-A/B/C y OLA1 | desarrollada; límites de perímetro explícitos |
| Evaluación financiera | recalculada para nuevos supuestos y dependencias |
| D1–D7, bibliografía, ejercicios | incorporados |
| Validación empresarial/empírica | pendiente, sin datos reales |
| Software/PM4Py/BPI | no iniciado/no resuelto de 011 |
| Publicación | verificar commit y lectura |
| Aceptación | pendiente del responsable |
Gate documental/laboratorio completado para revisión, no PASS empírico ni de producto. Sin R05-A, sin otras olas, sin MVP.

## 17. Bibliografía APA 7
Consulta 2026-11-30. Fuentes previas reutilizadas DATA-081/106/107/120/121 (referencias en catálogo; no atribuir nuevas lecturas íntegras). Nuevas:
- **DATA-137 [D4].** Little, J. D. C. (1961). A proof for the queuing formula: L = λW. *Operations Research, 9*(3), 383–387. https://doi.org/10.1287/opre.9.3.383 — Teorema y condiciones; resumen editorial.
- **DATA-138 [D4].** Little, J. D. C. (2011). OR forum—Little's law as viewed on its 50th anniversary. *Operations Research, 59*(3), 536–549. https://doi.org/10.1287/opre.1110.0940 — Perspectiva teórica y práctica; ficha editorial.
- **DATA-139 [D4].** Stidham, S., Jr. (1974). Technical note—A last word on L = λW. *Operations Research, 22*(2), 417–421. https://doi.org/10.1287/opre.22.2.417 — Condiciones de límites finitos; resumen.
- **DATA-140 [D4].** Kendall, D. G. (1953). Stochastic processes occurring in the theory of queues and their analysis by the method of the imbedded Markov chain. *The Annals of Mathematical Statistics, 24*(3), 338–354. https://doi.org/10.1214/aoms/1177728975 — Modelos de colas y clasificación; ficha y resumen.
- **DATA-141 [D4].** Kingman, J. F. C. (1961). The single server queue in heavy traffic. *Mathematical Proceedings of the Cambridge Philosophical Society, 57*(4), 902–904. https://doi.org/10.1017/S0305004100036094 — Referencia clásica, acceso a ficha; no texto íntegro.
- **DATA-142 [D4].** Kingman, J. F. C. (1962). On queues in heavy traffic. *Journal of the Royal Statistical Society: Series B, 24*(2), 383–392. https://doi.org/10.1111/j.2517-6161.1962.tb00465.x — Resumen: tráfico intenso, supuestos.
- **DATA-143 [D4].** Gans, N., Koole, G., & Mandelbaum, A. (2003). Telephone call centers: Tutorial, review, and research prospects. *Manufacturing & Service Operations Management, 5*(2), 79–141. https://doi.org/10.1287/msom.5.2.79.16071 — Servicios, capacidad, Erlang, demanda variable; no benchmark financiero.
- **DATA-144 [D4].** Universitat Politècnica de València. (2026). *Queueing theory*. https://allabur.webs.upv.es/en/sheet-queueing.html — Material docente consultado: fórmulas M/M/c y M/G/1.
- **DATA-145 [D4].** Sargent, R. G. (2013). Verification and validation of simulation models. *Journal of Simulation, 7*(1), 12–24. https://doi.org/10.1057/jos.2012.20 — Verificación, validez conceptual, de datos y operacional; resumen.
- **DATA-146 [D4].** Law, A. M. (2015). Statistical analysis of simulation output data: The practical state of the art. En *Proceedings of the 2015 Winter Simulation Conference* (pp. 1810–1819). IEEE. https://doi.org/10.1109/WSC.2015.7408297 — Replicaciones, calentamiento, análisis; referencia y resumen; https://www.informs-sim.org/wsc15papers/188.pdf
- **DATA-147 [D4 técnica].** SimPy Team. (s. f.). *Overview*. SimPy documentation. https://simpy.readthedocs.io/en/latest/ — Framework Python por eventos; no se usa en este laboratorio.
- **DATA-148 [D4 técnica].** SimPy Team. (s. f.). *Shared resources*. SimPy documentation. https://simpy.readthedocs.io/en/stable/simpy_intro/shared_resources.html — Resource FIFO y capacidad limitada; referencia conceptual.

## 18. State Packet
- ID XEP-RESEARCH-012, OLA02, R04-D, V1.0, fecha2026-11-30. main baseline 812387239c1f3b288b10f54bba61b8cba2642e93; SHA publicación identificable en historial (no autorreferencia).
- Estado entregado para revisión, aceptación pendiente; autorización de nueva unidad no equivale a aceptación anterior.
- Fuentes DATA-137–148, D4; sin D1/D2/D3 nuevos; D5 sobre D6; D7 datos internos y calibración. 
- Modelos FOI-QUEUE-LAB-001 (9 escenarios, 100 réplicas cada uno, validación M/M/3 100), FOI-QUEUE-ROI-001 (sensibilidad 1400 A1-like); UNIT-FCT/PL/TDABC/TOC/VSM/COPQ/C2/A1/A2/EL preservados. Hallazgos: capacidad media≠SLA; picos y variabilidad; cierres al corte≠ventas nuevas; capacidad≠caja.
- Correcciones: no corrección material identificada en modelos reutilizados; se distinguen 60 min prácticos de 180 min corridos; no sustituir 011; no aplicar M/M/c estacionario a sobrecarga/pico.
- Entregables: informe, lab.mjs, resultados JSON, replications CSV, README, actualizaciones índice, STATE, AUDIT, SOURCES, BASELINE, README y RESUME.
- Limitaciones: modelo agregado sin abandono/rechazo/calendario real, inicio vacío, supuestos distribucionales no calibrados, simulación no predicción; fuentes por resúmenes/fichas; BPI/PM4Py anteriores pendientes; OLA1 originales faltantes.
- E04 manual operacional R04 A–D 4/4 entregadas, no aceptadas; OLA2 4/10, OLA1 8/8 fichas entregadas; 12/28 unidades agrupadas=42,8571%, no avance de aplicación. OLA3/4 no iniciadas, OLA5/6 no autorizadas.
- Stack Cloudflare + Supabase PostgreSQL + GitHub preservado; inteligencia comercial candidata, no MVP; próxima XEP-RESEARCH-013 R05-A únicamente tras autorización expresa. No iniciar ahora.
