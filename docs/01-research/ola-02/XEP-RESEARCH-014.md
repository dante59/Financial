# XEP-RESEARCH-014 — R05-B | Estadística aplicada, experimentación y causalidad financiera
**Versión:** 1.1 · **Fecha:** 2026-11-30 · **OLA:** 02 · **Estado:** investigación y laboratorios entregados para revisión; aceptación pendiente.  
**Contrato:** FOI-RESEARCH-MASTER-002 V2.1 · **Baseline:** main @ e1e98d48742a4d51462b63ff5d9485da42da3a01.  
**Configuración recomendada:** GPT-6.2 razonamiento muy alto; reservar Pro para gates críticos, cuota exacta desconocida. Solo R05-B: no R05-C, arquitectura/dashboards, entrenamiento productivo, implementación, infraestructura, datos privados ni transacciones.

## 1. Resumen ejecutivo
Se desarrolla una metodología reproducible para interpretar FOI-KPI-MASTER-001 (184 definiciones), cuantificar incertidumbre, identificar anomalías, estudiar cohortes, construir regresiones, controlar variabilidad, evaluar experimentos y validar pronósticos. Se recuperaron 006–013 y laboratorios anteriores. Se ejecutó FOI-STAT-LAB-001 con siete bloques: (1) descripción de R04-C y tickets D6; (2) cohortes/censura; (3) regresión y paradoja de Simpson; (4) anomalías congeladas por segmento; (5) control estadístico; (6) A/B, potencia y sensibilidad económica; (7) pronóstico temporal rolling origin. 44/44 aserciones selectivas satisfactorias, no prueba de validez externa. Hallazgos: 27→35% del escenario C2 no constituye evidencia causal ni significación asegurada; contraste pedagógico independiente arroja p=0,0837 y diferencia 8,00 pp IC95 [-1,06, 16,89] pp. La segmentación por complejidad cambia la detección de anomalías inyectadas; deben analizarse tanto falsos negativos como falsos positivos. El pronóstico se selecciona en validación y se informa holdout cronológico sin mirar datos futuros. Todos los números nuevos son D5 sobre D6, no resultados de Xepelin/Credyt ni otra empresa.
 
## 2. Continuidad, evidencia y diseño
HEAD, árbol, documentos canónicos, catálogo KPI, índices, baseline y dependencias recuperados. No PR abiertos reportados. 8 fichas parciales OLA1; cero originales íntegros verificados, DATA-001–049 incompletos. R04-C conserva bloqueo BPI DOI/licencias/microdatos, PM4Py no ejecutado y formal BPMN/OCEL pendiente. R04-D DES independiente, sin calibración real. D1: sin nuevo dato corporativo de Xepelin; D2: sin microdatos regulatorios; D3: sin nuevos datos operacionales reales; D4: literatura, páginas académicas, estándares y documentación técnica; D5: cálculo; D6: datasets simulados; D7: disponibilidad, población, comportamiento, efectos, políticas y metas institucionales reales. No mezclar fuentes institucionales ni datos de empresas. Literatura consultada por HTML/fichas/resúmenes; no revisión sistemática ni lectura universal íntegra. Dos enlaces Penn State de lecciones devolvieron timeout; se utilizaron otras fuentes de las mismas materias. No se abrió ni analizó PDF íntegro. No contacto ni piloto real. Se conservan datos D6 generados, código JS independiente y referencias de insumos previos. Node CLI no fue ejecutado por separado; funciones sí se ejecutaron en entorno JS aislado. 
Plan de análisis: definir población, unidad, corte y objetivo antes de observar; preservar extracto/versiones, separar exploración de confirmación, identificar censura, sesgos y dependencia, preespecificar exclusiones, métricas primarias y guardrails, registrar hipótesis y todos los resultados, estimar efecto/IC y relevancia económica, validar temporalmente, revisar independientemente. Este laboratorio es pedagógico; no preregistro externo ni ensayo prospectivo real.

## 3. Fundamentos estadísticos
Población, muestra, unidad de observación, parámetro y estimador. Distinguir censo de operaciones registradas vs universo no observado (selección, representatividad y calidad). Un lead, solicitud, empresa, oferta, derecho, exposición, evento y pago no son intercambiables. Medida nominal (moneda/categoría), ordinal (rating/aging), discreta (casos) y continua (tiempo/importe). Escala y unidad condicionan operación. Descriptiva resume muestra; inferencial cuantifica incertidumbre bajo modelo/diseño; predictiva estima resultados nuevos; causal estima contrafactual. No confundir.
Probabilidad condicional P(A|B)=P(A∩B)/P(B), Bayes P(A|B)=P(B|A)P(A)/P(B). Ejemplo fraude D6 prevalencia1%, sensibilidad90%, especificidad95%: PPV=.009/(.009+.0495)=15,38%, no acusación automática. Bernoulli/binomial para resultados binarios independientes; Poisson para conteos con intensidad constante y supuestos; normal para errores aproximadamente simétricos; lognormal/gamma para duraciones positivas, no imponer normalidad; t de Student para medias con σ desconocida y condiciones; χ² para conteos/contrastes apropiados; distribución empírica/bootstrap para casos adecuados. CLT no vuelve normales los datos; dependencia de empresas, deudores, lotes o analistas requiere diseño/errores agrupados. Sin datos autorizados no calibrar distribuciones de factoring.

## 4. Estadística descriptiva y percentiles
Media x̄=Σx/n; varianza muestral s²=Σ(x−x̄)²/(n−1); desviación s; CV=s/x̄ solo con escala de razón y media positiva/estable. Mediana Q.5; cuantiles tipo7 índice cero-based (n−1)p interpolado entre observaciones ordenadas; preserve OPS-08/09 de 013 (DATA-166/167). IQR=Q.75−Q.25, MAD=median(|x−median x|), fences Q1−1,5IQR y Q3+1,5IQR (168); no límites de control ni prueba fraude. Media ponderada Σw_ix_i/Σw_i para EAD o montos positivos compatibles. No promediar percentiles/tasas: unir microdatos autorizados o recomputar numerador/denominador; ponderación por n no recupera percentil global. Histogramas con bins declarados, ECDF, boxplot, scatter y cuantiles; medir n, faltantes, moneda, reloj y mezcla.
**Laboratorio L1 — descriptiva (evidencia D6):** datos casos de R04-C, solo 85 con outcome funded. 
| n | media min | s | P25 | P50 | P75 | P90 | P95 | IQR | MAD |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 85 | 162,94 | 49,85 | 140,00 | 140,00 | 140,00 | 270,00 | 270,00 | 0,00 | 0,00 |
SLA 70/85=82,35%, reloj corrido 180 min. Todos 100 casos incluyen rechazados/expirados y no son mismo denominador. IQR/MAD cero por repetición de tiempos de generación; no aplicar umbral robusto automáticamente a muestra degenerada. Rework V03 permitido a nivel solicitud; no censura ni aleatoriedad empresarial. Este laboratorio confirma 011, no hace inferencia de población. Muestra sintética independiente de tickets CLP [2,3,4,5,6,8,10,12,15,80] millones: total 145.000.000, media 14.500.000, mediana 7.000.000, P90 21.500.000; excluyendo 80M la media sería 7.222.222 (sensibilidad, no eliminación). Ticket alto puede ser válido y material; verificar concentración y contrato, mantener originales. No winsorizar saldos monetarios para conciliación; si se usa transformación en modelo, separar dato original y derivado.

## 5. Cohortes, madurez, vintage y supervivencia
Cohorte = grupo definido por evento de entrada y ventana (COM-08/14/15, RSK-02/19, OPS-11). Matriz MOB (mes desde origen) compara madurez equivalente, no meses calendario. Fijar denominador original elegible, política de default, primera financiación histórica, reaperturas y unidades repetidas; cohortes inmaduras N/D. Para un indicador acumulado de recurrencia = clientes con al menos una repetición hasta MOB/n inicial, distinto de retención puntual. Para default acumulado con seguimiento completo = casos default hasta MOB/n inicial; no tasa anual ni PD de una persona. 
| Cohorte | n | Default MOB1 | MOB2 | MOB3 | MOB4 |
|---|---:|---:|---:|---:|---:|
| C1 | 100 | 2,00% | 4,00% | 6,00% | 8,00% |
| C2 | 120 | 2,50% | 5,00% | 7,50% | N/D |
| C3 | 80 | 1,25% | 3,75% | N/D | N/D |
| Agregado maduro | variable | 2,00% | 4,33% | 6,82% | 8,00% |
Denominadores agregados por MOB=300/300/220/100; la composición cambia, no inferir deterioro del mismo grupo. En JSON se conserva matriz de recurrencia. No tratar N/D como cero, ni promediar porcentajes de n distintos.
**Censura:** si fecha de observación acaba antes de evento, no se conoce resultado futuro; no descartar casos abiertos ni etiquetar no-default sin madurez. Kaplan-Meier S(t)=Π_{t_j≤t}(1−d_j/n_j), con n_j en riesgo antes del evento, censura a igual instante después de eventos (174/175); requiere censura no informativa y condiciones de población. Greenwood Var(S)=S²Σ d/[n(n−d)] cuando definido; CI usualmente transformado log-log. Ejercicio diez sujetos artificiales, tiempo días a evento o censura: 
| Día | En riesgo | Eventos | Censura | S(t) |
|---:|---:|---:|---:|---:|
| 10 | 10 | 1 | 0 | 90,00% |
| 15 | 9 | 0 | 1 | 90,00% |
| 20 | 8 | 1 | 1 | 78,75% |
| 25 | 6 | 1 | 0 | 65,63% |
| 30 | 5 | 0 | 1 | 65,63% |
| 35 | 4 | 1 | 0 | 49,22% |
| 40 | 3 | 0 | 1 | 49,22% |
| 45 | 2 | 0 | 1 | 49,22% |
| 50 | 1 | 0 | 1 | 49,22% |
A día30 riesgo acumulado1−S=34,38% vs 3/10=30% observado ingenuo. No hay certeza de evento más allá del último seguimiento. En factoring, pago anticipado/cierre sin default puede ser riesgo competitivo, no censura independiente; usar incidencia acumulada de riesgos competitivos si procede. Kaplan-Meier no sustituye calibración NIIF9 ni análisis actuarial. No estimar LTV causal a partir de estas cohortes; integrar con 007 solo cuando unidad/margen/retención coinciden.

## 6. Correlación, regresión y diagnóstico
Covarianza muestral Σ(x−x̄)(y−ȳ)/(n−1); Pearson r=cov/(s_x s_y), mide relación lineal, [-1,1], no definido con varianza cero. Spearman = Pearson sobre rangos promedio en empates, mide asociación monótona; Kendall τ otra medida ordinal. r≈0 no excluye relación no lineal; r alto puede venir de tendencia, mezcla o outlier. No usar contemporáneos correlacionados como prueba de efecto ni compartir datos personales.
OLS minimiza SSE=Σ(y−Xβ)²; simple b1=cov(x,y)/var(x), b0=ȳ−b1x̄; múltiple β=(X'X)^−1X'y si rango completo. En producción preferir QR/SVD por estabilidad. R²=1−SSE/SST, puede ser negativo fuera de muestra; no causalidad. Residual e=y−ŷ; verificar forma funcional, heterocedasticidad, autocorrelación, dependencia por cliente, multicolinealidad (VIF=1/(1−R_j²)), influencia/leverage y estabilidad; inferencia clásica requiere condiciones, no solo R². HC3: cov(β)=(X'X)^−1 Σ x_i x_i' e_i²/(1−h_i)² (X'X)^−1; robusta a heterocedasticidad bajo independencia, no autocorrelación ni clúster. Se usa aproximación normal 95% con n=300, no garantía finita. Logistic: logit(p)=β0+Σβ_jx_j; exp(β) odds ratio condicional, no cambio lineal en probabilidad; calibrar PD por horizonte y cohortes maduras. Poisson/neg-bin para conteos, survival para tiempo a evento; no entrenar scoring en esta unidad.
**L3 regresión D6:** 400 casos en orden artificial, 300 train y 100 holdout, backlog a recepción y clase de complejidad conocida antes de analizar; y=60+3,5 backlog+42 complejo+error normal de sd8/16 por clase. Asociación backlog-complejidad diseñada; no usar tiempo futuro ni outcome como feature. 
Pearson=0,7621, Spearman=0,7935 (train). 
| Modelo | Intercepto | β backlog | β complejo | R² train | MAE holdout min | RMSE holdout min |
|---|---:|---:|---:|---:|---:|---:|
| Simple | 50,94 | 5,82 | N/A | 0,5808 | 16,08 | 20,08 |
| Múltiple | 60,05 | 3,40 | 43,59 | 0,8828 | 8,32 | 11,69 |
IC95 HC3 coeficiente backlog múltiple [3,078; 3,730], complejidad [39,975; 47,203]. Residual sd estándar/complejo 7,82/15,80, coherente con heterocedasticidad diseñada. Se verifica Σe≈0 y X'e≈0; modelo ajustado no sustituye colas DES ni causalidad. Los coeficientes verdaderos son conocidos por construcción, validación interna. Holdout temporal artificial, no drift real ni clúster. No seleccionar modelo en holdout; comparación predefinida ilustrativa, sin validación externa.
**Paradoja de Simpson D6:** 
| Segmento | A | B |
|---|---:|---:|
| standard | 160/200 = 80,00% | 85/100 = 85,00% |
| complex | 10/20 = 50,00% | 110/200 = 55,00% |
Crudo A=77,27%, B=65,00%, delta -12,27 pp; estandarizando a 50/50 segmentos A=65,00%, B=70,00%, delta 5,00 pp. Ambos segmentos mejoran B, el agregado cae por composición. La estandarización no es causal sin supuestos. Aplicación: no comparar ejecutivos, canales o proveedores sin mix, elegibilidad, cobertura y política; no usar ajuste para ocultar riesgo.

## 7. Inferencia estadística y pruebas de hipótesis
Estimand y H0/H1 antes de datos. Error tipo I α = rechazar H0 verdadera; tipo II β = no rechazar bajo alternativa específica; potencia 1−β. p-valor = probabilidad bajo H0 y supuestos de un estadístico al menos tan extremo, no P(H0 verdadera) ni probabilidad de que el resultado se deba al azar (170/171). IC95 frecuentista: procedimiento con cobertura de largo plazo bajo supuestos, no probabilidad posterior de parámetro fijo. Diferencia absoluta en pp, relativa, intervalo y relevancia económica. No rechazar H0 no demuestra igualdad; equivalencia/no inferioridad exige margen preespecificado y diseño.
| Pregunta | Método candidato | Supuestos/precaución |
|---|---|---|
| media de tiempo vs objetivo | t una muestra; bootstrap de media | independientes, estabilidad, asimetría y n |
| dos medias independientes | Welch t, t=(x̄1−x̄2)/sqrt(s1²/n1+s2²/n2); df Welch-Satterthwaite | no asumir varianzas iguales; clúster |
| antes/después mismos casos | t pareada sobre diferencias / Wilcoxon | pares comparables; no causal por tiempo |
| 2 proporciones | z pooled bajo H0; Fisher exacta si conteos bajos | muestras independientes, madurez |
| asociación categórica | χ² o Fisher | frecuencias esperadas, no causalidad |
| >2 grupos | ANOVA/Welch ANOVA o Kruskal-Wallis | distribución/heterogeneidad; post-hoc ajustado |
| ranking/diferencia distribución | Mann-Whitney | no prueba universal de mediana; forma distribución |
| múltiples KPI | Holm FWER o Benjamini-Hochberg FDR | familia predefinida, dependencias y objetivo |
Para diferencias de proporción: p̂=x/n, z=(pB−pA)/sqrt(p_pool(1−p_pool)(1/nA+1/nB)); IC por Wilson de cada proporción (173) y combinación Newcombe híbrida: delta−sqrt((pB−LB)²+(UA−pA)²), delta+sqrt((UB−pB)²+(pA−LA)²). Implementación normal CDF aproximada; no extremos ni exactitud regulatoria. Wilson centro (p+z²/(2n))/(1+z²/n), semiancho z sqrt(p(1−p)/n+z²/(4n²))/(1+z²/n). Bootstrap: re-muestrear unidades/clúster/blocks según dependencia, no filas repetidas, calcular estadístico por réplica, reportar método (percentil/BCa) y semilla; no ejecutado para todas las pruebas. Monte Carlo mide variación del simulador, no incertidumbre de datos reales. R04-D pareado S2−S1 (100 réplicas): delta SLA 20,56 pp ± 2,15 pp, intervalo por diferencias pareadas, no comparar dos muestras independientes ni interpretarlo como causalidad observada.

## 8. Anomalías y gestión de excepciones
Outlier vs error vs fraude vs evento legítimo. IQR, z=(x−μ)/s, z robusto .67449(x−mediana)/MAD cuando MAD>0; si dispersión cero, regla de dominio o N/D, no división por cero. Umbral congelado, segmento/mix, período, revisión, feedback y capacidad humana. Isolation Forest, LOF, robust covariance y novelty detection (184) son candidatos posteriores; no ejecutados ni seleccionados. No entrenar con datos de futuro/etiquetas de prueba; si referencia contaminada, examinar robustez. 
**L4 D6:** 240 referencia (mezcla normal positiva aproximada estándar12±2,5 y complejo30±5 min truncada a1), 120 holdout con 12 anomalías inyectadas, 6 estándar (+16 min) y 6 complejas (+22 min). La versión 1.0 concentraba accidentalmente las 12 inyecciones en complejos por la periodicidad de la regla de generación. V1.1 alterna el desplazamiento de inyección entre ambos estratos, conserva semillas, referencia y tamaño, y añade dos aserciones de balance por clase. Etiquetas inyectadas solo para evaluación; no representan fraude. Umbrales global y por clase estimados exclusivamente en referencia. IQR bilateral 1,5; MAD bilateral |zrob|>3,5.
| Detector | TP | FP | TN | FN | Precision | Recall | FPR |
|---|---:|---:|---:|---:|---:|---:|---:|
| globalIQR | 4 | 0 | 108 | 8 | 100,00% | 33,33% | 0,00% |
| segmentIQR | 12 | 0 | 108 | 0 | 100,00% | 100,00% | 0,00% |
| segmentMAD | 11 | 0 | 108 | 1 | 100,00% | 91,67% | 0,00% |
Fences global [-13,39,53,41], estándar [5,39,18,74], complejo [15,01,45,29]. Población artificial y 10% anomalía intencional; precision depende prevalencia, no trasladar a fraude raro. La comparación es evaluación única ilustrativa, no selección de detector para producto. Alerta no es infracción: contrastar documentación, eventos, autorización y materialidad. Costos FP = tiempo de revisión × TDABC si activo medido; FN requiere severidad y riesgo, no tratar todo nominal como pérdida. Usar AIM-05/06/08/09/10 y OPS-30, con matriz de confusión y control humano. 

## 9. Statistical Process Control (SPC)
Control estadístico distingue causas comunes y especiales; límites de control estimados no son SLA, tolerancias de crédito, metas ni límites regulatorios. Elegir carta: I-MR para individuos continuos, Xbar-R/S para subgrupos racionales, p/np para unidades no conformes, c/u para defectos con exposición constante/variable, CUSUM/EWMA para desplazamientos pequeños (176–178). p-chart: p̄=Σd/Σn; UCL_i=min(1,p̄+3sqrt(p̄(1−p̄)/n_i)); LCL_i=max(0,p̄−3sqrt(...)); independencia y probabilidad estable por unidad, sobre-dispersión/clúster y mezcla pueden requerir segmentación u otro modelo. DPMO no sustituye fracción no conforme. Para probabilidades muy pequeñas/n bajo, aproximación normal inadecuada; usar límites exactos/alternativas. 
**L5 D6:** 20 subgrupos fase I n variable, 236/4040 casos con defecto, p̄=5,84%; se congela referencia. Fase I flags ninguno (no prueba de estabilidad); 8 semanas fase II n200, señal inyectada de deterioro. Se computa p-chart, EWMA sobre z_i=(p_i−p̄)/SE_i con λ=.2, inicio0, límites ±3 sqrt[λ/(2−λ)(1−(1−λ)^(2t))], aproximación normal estandarizada. CUSUM tabular C+=max(0,C+prev+z−.5), C−=max(0,C−prev−z−.5), h=5; límites pedagógicos sin calibración ARL. 
| Semana | n | Casos defectuosos | % | LCL | UCL | p señal | EWMA | CUSUM |
|---:|---:|---:|---:|---:|---:|---|---|---|
| 21 | 200 | 12 | 6,00% | 0,87% | 10,82% | No | No | No |
| 22 | 200 | 13 | 6,50% | 0,87% | 10,82% | No | No | No |
| 23 | 200 | 16 | 8,00% | 0,87% | 10,82% | No | No | No |
| 24 | 200 | 30 | 15,00% | 0,87% | 10,82% | Sí | Sí | Sí |
| 25 | 200 | 23 | 11,50% | 0,87% | 10,82% | Sí | Sí | Sí |
| 26 | 200 | 25 | 12,50% | 0,87% | 10,82% | Sí | Sí | Sí |
| 27 | 200 | 24 | 12,00% | 0,87% | 10,82% | Sí | Sí | Sí |
| 28 | 200 | 26 | 13,00% | 0,87% | 10,82% | Sí | Sí | Sí |
p señales 24, 25, 26, 27, 28; EWMA 24, 25, 26, 27, 28; CUSUM 24, 25, 26, 27, 28. No reset tras señal para ilustrar evolución; en operación investigación, corrección, aprobación y nueva fase I antes de rebase. No calcular Cp/Cpk si proceso no estable, distribución/CTQ no adecuados: Cp=(USL−LSL)/(6σ), Cpk=min(USL−μ,μ−LSL)/(3σ), especificaciones independientes del proceso. Aplicar DMAIC, Pareto, Ishikawa y SOP de 009. Nunca bajar control por velocidad. Múltiples cartas elevan falsas alertas; preespecificar regla y monitorear ARL/carga.

## 10. Experimentación A/B y causalidad
Intervención candidata no decisoria: mejorar completitud/recordatorios de expediente comercial, conservar políticas de elegibilidad, Risk, Treasury y maker-checker. RCT: aleatorizar por empresa/grupo o ejecutivo si contaminación, no por evento repetido; evitar spillover por cola compartida y capacidad, usar cluster randomization/ajuste si necesario. Definir población, unidad, estimand ITT, fecha asignación, ventana 30 días pedagógica, elegibilidad preasignación, resultado primario COM-08, guardrails FPY, alertas de autorización, EL/mora madura, quejas, SLA, fondeo y seguridad. Versiones, tracking, no peeking, corrección multiplicidad, plan de stop por incidentes de seguridad independiente, análisis de ausencias y pérdidas. SRM (180): χ²=Σ(O−E)²/E como diagnóstico, investigar logging/asignación; no ignorar desbalance. Diseño fijo, no detener por p<.05; métodos secuenciales requieren regla predefinida. 
**Contraste C2 (escenarios heredados, no ensayo):** A54/200=27,00%, B70/200=35,00%; delta 8,00 pp, relativo 29,63%, z=1,7298, p bilateral=0,0837, IC95 Wilson-Newcombe [-1,06; 16,89] pp. Si fueran dos muestras independientes aleatorias, no rechaza a α=.05; en realidad C2 es contraste hipotético sin muestreo, p/IC son solo ilustración de diseño. 
**Tamaño muestra:** igualdad de asignación, pA=.27, pB=.35, α=.05 bilateral, potencia objetivo .8, p̄=.31: n/arm≈ceil[(z_.975 sqrt(2p̄(1−p̄))+z_.8 sqrt(pA(1−pA)+pB(1−pB)))²/(pB−pA)²]=524. Si 10% pérdidas previstas dividir por .9 →583 por brazo, pero corregir seguimiento no solo aumentar n. Para cluster, DE≈1+(m−1)ICC con tamaños iguales, usar metodología apropiada; tamaño insuficiente para incidentes raros. No usar 200 por brazo para declarar ausencia de efecto.
**L6 ensayo sintético independiente:** 1200 pseudo-empresas únicas, 600 por brazo por permutación aleatoria de labels semilla, asignación independiente de potenciales resultados y guardrail. U uniforme, Y0=1(U<.27), Y1=1(U<.35), sin pérdida ni interferencia, outcome financiado dentro ventana hipotética. Análisis ITT, one lead/empresa. Solo labels de simulador permiten conocer contrafactual; en datos reales no observar ambos. A=160/600 (26,67%), B=202/600 (33,67%), delta=7,00 pp, IC95 [1,81; 12,14] pp, p=0,0083. ATE finito conocido por simulación 8,42 pp, no estimador observable real. SRM χ²=0, balance impuesto por diseño, no prueba de ausencia de sesgo. Guardrail crítico inyectado A=1/600 B=1/600 (probabilidades .002/.003), Wilson 95% A [0,03%; 0,94%] B [0,03%; 0,94%]; no equivalencia/no inferioridad demostrada, evento requiere revisión. Incluso 0/600 límite exacto unilateral 95%=1−.05^(1/600)=0,50%. Nunca declarar seguridad por falta de significación.
**Monte Carlo de potencia:** 2.000 repeticiones por n bajo alternativa y nulo, Bernoulli independientes; se cuenta p<.05 con z pooled; semilla fija, error MC sqrt(p(1−p)/R), no inferencia de empresa.
| n/brazo | Potencia simulada | MCSE | Tipo I simulado | MCSE |
|---:|---:|---:|---:|---:|
| 200 | 39,90% | 1,09% | 5,10% | 0,49% |
| 524 | 80,90% | 0,88% | 4,50% | 0,46% |
| 600 | 86,50% | 0,76% | 5,40% | 0,51% |
Potencia de conversión no prueba guardrails ni negocio. Los n aproximados pueden variar con método exacto, continuidad y cluster. 
**Causalidad:** potenciales Y(1),Y(0); ATE=E[Y(1)−Y(0)], ITT por asignación; confusor Z influye exposición y resultado; mediador no controlar si efecto total; collider puede abrir ruta espuria. Identificación: consistencia, intercambiabilidad (condicional), positividad, no interferencia según diseño, medición y modelo (181). DAG, no ajuste automático; propensity/IPW requiere overlap y confusores medidos; RDD continuidad/no manipulación; IV relevancia/exclusión/independencia y supuestos; DiD tendencias paralelas, no anticipación, composición y ausencia de shocks diferenciales (182). Dos períodos ilustrativos: tratado 27→35%, control30→33%, DiD=(35−27)−(33−30)=5 pp; sin series pretratamiento ni evidencia no atribuir causalidad. Before/after simple, correlación y regresión no bastan. Evitar conditioning post-treatment (solo expedientes completos si intervención afecta completitud). No usar datos de empleadores sin autorización.

## 11. Integración financiera del experimento
C2 de 010: MC1 69.600, comisión hipotética6.960 por op, fijo150k. Para 200 leads y delta conversión d con a lo sumo una operación adicional por lead: beneficio mensual esperado B(d)=200d(69.600−6.960)−150.000. Punto equilibrio continuo d=1,1973 pp (entero 3 nuevas operaciones); 8 pp→16 op, $852.240. Propagar IC del contraste pedagógico C2 manteniendo todo lo demás fijo: [-283.216, 1.965.481] CLP; no IC del VAN completo, no evidencia de retorno ni comisiones reales. ITT simulado independiente proyectado a 200 leads bajo transferencia hipotética: punto 726.960, rango de sensibilidad [76.253, 1.371.257]; no sumar C2 ni interpretar como ingresos permanentes. Verificar demanda, fondos, calidad, incrementalidad, costos, lag y capacidad restrictiva. 
OLA1: si efecto adicional permanente real, ΔFC=Δoperaciones×MC1 neto comisión − costos incrementales − pérdidas incrementales no incluidas; VAN=ΣΔFC/(1+k)^t−I, k coherente. No sumar TDABC liberado como ahorro salarial; rework espera no activo; no doble EL. A1/A2 VAN 6.865.138,68/6.418.861,37 y R04-D sensibilidad s1500 vs s0 conservados; esta unidad no redefine retorno. PD adicional0,01pp global Q1400, EAD10M LGD.4→560k EL incremental; guardrail requiere decisión independiente y muestra madura. 16 simultáneas nuevas ops D6 deuda125,44M/propios31,36M; no prometer financiación ni liquidez. P&L esperado y caja distintos. Sin pruebas de ahorro real, caso financiero sigue D6.

## 12. Series temporales y forecasting
Serie con frecuencia definida, fecha/corte, zona, moneda, revisiones y faltantes. Tendencia, estacionalidad, ciclo, autocorrelación, shocks y drift; no correlacionar niveles tendenciales sin diagnóstico. ACF lag k; descomposición aditiva y_t=T_t+S_t+e_t o multiplicativa positiva; diferenciación Δy=y_t−y_{t−1}, estacional Δ_m; no estacionariedad automática. Métodos naive, seasonal naive, drift, moving average, ETS, ARIMA/SARIMA, dynamic regression, forecast por vencimientos; no afirmar que ML supera naive. Regresores futuros solo si conocidos/pronosticados ex ante; separar cobro programado/efectivo, deuda y saldo. 
Errores e=forecast−real (sesgo positivo sobreestimación), MAE mean|e|, RMSE sqrt(mean e²), WAPE Σ|e|/Σ|real|, MASE MAE/MAE naive estacional train; denominadores 0 N/D. MAPE falla en cero. Intervalo de predicción distinto IC de media; cuantiles/probabilidad, backtest cobertura por horizonte; residuales autocorrelados invalidan supuestos simples (183). Rolling-origin: entrenamiento pasado, validación para seleccionar, test temporal posterior, no random split. Para 13 semanas forecast multi-horizonte recalcular con mismo lead time, no usar resultados one-step para trece pasos. 
**L7 D6:** 72 meses consecutivos 2020-01 a 2025-12; cobros CLP millones y=150+1,7t+estacionalidad conocida de 12 meses+ruido normal sd5, shock −35 en t66 (2025-07). Train36, validación18 (meses37–54), test18 (55–72). Comparación un paso, historial disponible hasta t−1, método elegido exclusivamente por MAE validación. Naive y_{t−1}, seasonal naive y_{t−12}, MA3 media últimos3, seasonal drift y_{t−12}+media de 12 diferencias interanuales anteriores (mínimo24); todos rolling, actualización con real previo permitido, no fit con futuro. 
| Modelo | MAE val | MAE test | RMSE test | WAPE test | MASE test | Bias test |
|---|---:|---:|---:|---:|---:|---:|
| naive | 12,89 | 15,44 | 20,10 | 5,96% | 0,773 | -2,99 |
| seasonal_naive | 19,86 | 19,91 | 20,87 | 7,69% | 0,997 | -18,97 |
| ma3 | 12,77 | 15,46 | 18,65 | 5,98% | 0,774 | -5,28 |
| seasonal_drift | 5,33 | 5,77 | 9,14 | 2,23% | 0,289 | 1,00 |
Seleccionado **seasonal_drift** por validación; informe de test de todos los benchmarks no cambia selección. Radio empírico q.9 de 18 errores absolutos de validación=12,25 M; banda simétrica, cobertura test 88,89% (n18). No intervalo probabilístico calibrado 90%, muestra pequeña/serial y shock; no afirmar cobertura de producción. Shock julio2025 real sintético 231,21 M, forecast 261,91 M, banda [249,65; 274,16]. Próximo one-step hipotético 247,28 M, no forecast real. Para tesorería construir escenarios conservadores de cobro, estrés de tasa, vencimiento y reserva, no usar banda como financiación aprobada; priorizar pago con calendario y evidencia. R02-B stress caja−43/−105M con reserva20→63/125M se conserva separado. 
No inferir estacionalidad real de estas fechas ni de Credyt. Series independientes de DES y demás escenarios. CSV conserva train/val/test, pronósticos por origen y resultados. No entrenar ARIMA/ML ni implementar pipeline.

## 13. Integración trazable con FOI-KPI-MASTER-001
Se preservan 184 definiciones; no se altera diccionario, no se crean nuevos KPI aprobados. Métodos enriquecen evidencia y contrato:
| IDs FOI-KPI | Método | Control |
|---|---|---|
| FIN-01/04/07/12/21–27 | descriptiva, sensibilidad y evaluación económica | no mezclar devengo/flujo, horizonte |
| COM-02/04/05/06/08/10–16/20/21 | cohortes, Wilson, ITT, Simpson | unidad lead vs oferta vs cliente, madurez, atribución |
| OPS-07/08/09/10/11/12/15/16/23/24/26/27/29/30/34 | percentiles, SPC, anomalías, paired DES | calendario, calidad, control, no eliminar extremos |
| RSK-02/03/05/06/07/12/13/17/19/20/21 | PD madura, cohortes, survival, concentración | EAD, censura, no confundir EL/ECL/PAR/NPE |
| TRY-01/05/06/15/20 | backtesting, WAPE/MAE y escenarios | snapshot forecast congelado, moneda y fechas |
| TEC-01/02/03/04/07/08/14/15/16/18/20 | binomial, cuantiles, SPC, revisión de datos | SLI/SLO no SLA, evidencia/conciliación |
| AIM-04–16/17/18/20/23/24/26/27/28/30/32/33 | matriz, AUC/Brier/calibración, drift y experimentos | holdout temporal, etiquetas, no decisiones autónomas |
Cada observación futura debe acompañar n, ventana, cohorte, entidad/moneda, fuente/versión, filtros, missing_reason, método de incertidumbre, fecha cálculo, cobertura y calidad. No promediar ratios/percentiles; separar intervalo de medición y objetivo. Guardrails obligatorios independientes de p. 
R04-A DMAIC y COPQ: analizar causa antes de monetizar y medir defectos por oportunidad. R04-B BPMN/RACI: no comparar actividades fuera de perímetro; joins OCEL por movimiento único, no 20M de un pago10M. R04-C: variantes legítimas y flags diferentes; timestamps faltantes requieren revisión. R04-D: SLA 60 min prácticos y medias por réplica distintos del 180 corrido financiado; comparación pareada en simulador no efecto observado. 

## 14. Ejercicios profesionales y soluciones
1. Ticket 80M atípico: no borrarlo, conciliar y revisar concentración, informar sensibilidad de media y mediana. 
2. Cohorte C3 MOB4 N/D, no cero; agregado maduro n100. 
3. ¿Por qué Kaplan-Meier 1−S a30 no equivale a 3/10? Censura modifica conjunto en riesgo; verificar riesgo competitivo. 
4. ¿Por qué B mejora en cada segmento y cae crudo? Composición Simpson; 50/50 estandarizado mejora 5 pp, no causal sin supuestos.
5. ¿Qué hace HC3? Corrige estimación varianza por heterocedasticidad bajo independencia, no corrige confusión ni dependencia clúster.
6. Si 54/200 vs 70/200, 8 pp; p=0,0837. No concluir ausencia de efecto; evaluar tamaño e IC y no tratar escenarios como muestra real.
7. Potencia 80% para .27→.35: n≈524/brazo, no garantiza incidentes raros ni resultados económicos.
8. Distinguir límites SPC y SLA: primero variación del proceso; segundo compromiso/objetivo.
9. WAPE cero denominador N/D; escoger modelo por validación cronológica, no mirar test para elegir. 
10. DiD 5 pp bajo tendencias paralelas; dos períodos no identifican por sí solos. 
11. Calcular C2 $852.240; 16 ops requieren fondeo y margen, no afirmar ventas ni salarios. 
12. Diseñar piloto con responsable de riesgo, ITT, población, ventana, guardrails, revisión independiente y permisos. R11 evaluación personal privada posterior, no certificación.

## 15. Reproducibilidad y Quality Gate
Código [lab.mjs](statistics-lab/lab.mjs) ejecuta las mismas funciones con Node >=18, lectura JSON 011/012 de repositorio. En esta ejecución JS aislado, no CLI Node separado; no SciPy, R, PM4Py ni scikit-learn ejecutados. [RESULTS.json](statistics-lab/RESULTS.json) contiene resultados sin redondear, [QA](statistics-lab/QA.json) 44 aserciones, CSV D6 por bloque. Semillas reproducibles, sin datos reales ni paquetes. Numeración fuentes DATA-165–184, no duplicar 149–164. Aritmética doble precisión para estadística, no motor monetario de producto; futura moneda Decimal y conciliación. Las aserciones comprueban identidades, conteos, casos conocidos y algunos resultados; no validación universal de rutinas, inferencia exacta, equidad o producción. HC3 normal aproximado, z y MC aproximados, CUSUM no calibrado, selección y evaluación sintéticas. 
| Gate | Resultado |
|---|---|
| Continuidad y KPI baseline | recuperados |
| Fundamentos descriptivos/inferenciales, cohortes, regresión | desarrollado y ejercicios ejecutados |
| Anomalías y SPC | ejecutados, D6 |
| A/B, potencia y causalidad | ejecutado en D6, hipótesis no empíricas |
| Forecast y validación temporal | ejecutado, 36/18/18 |
| Aserciones | 44/44 selectivas |
| Calibración y datos reales | pendiente |
| Aplicabilidad jurídica, sesgo y seguridad real | pendiente |
| Publicación | verificar commit y lectura |
| Aceptación | pendiente responsable |
No R05-C, OLA3–6 ni software. Resultado documental y estadístico sintético entregado para revisión, no PASS de producto ni demostración causal empresarial.

## 16. Bibliografía APA 7
Consulta 2026-11-30; referencias heredadas 087/094 ASQ, 106 TDABC, 120/121 Process Mining, 137–148 DES, 149–164 KPI/IA/SRE, 006–013. Nuevas (D4, páginas/fichas, no datasets):
- **DATA-165.** NIST/SEMATECH. (s. f.-a). *e-Handbook of statistical methods*. National Institute of Standards and Technology. https://www.nist.gov/programs-projects/nistsematech-engineering-statistics-handbook — Índice y enfoque de estadística industrial.
- **DATA-166.** Hyndman, R. J., & Fan, Y. (1996). Sample quantiles in statistical packages. *The American Statistician, 50*(4), 361–365. https://doi.org/10.1080/00031305.1996.10473566 — Ficha Monash; variedad de cuantiles, no lectura integral.
- **DATA-167.** R Core Team. (s. f.). *Sample quantiles*. R documentation. https://search.r-project.org/R/refmans/stats/help/quantile.html — Tipo 7 y otras convenciones.
- **DATA-168.** NIST/SEMATECH. (s. f.-b). *Box plot*. e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm — IQR y fences.
- **DATA-169.** NIST/SEMATECH. (s. f.-c). *Linear least squares regression*. e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm — OLS, supuestos y limitaciones.
- **DATA-170.** Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. *The American Statistician, 70*(2), 129–133. https://doi.org/10.1080/00031305.2016.1154108 — Principios de interpretación y transparencia.
- **DATA-171.** Greenland, S., Senn, S. J., Rothman, K. J., Carlin, J. B., Poole, C., Goodman, S. N., & Altman, D. G. (2016). Statistical tests, P values, confidence intervals, and power: A guide to misinterpretations. *European Journal of Epidemiology, 31*, 337–350. https://doi.org/10.1007/s10654-016-0149-3 — Ficha editorial y resumen.
- **DATA-172.** Pennsylvania State University. (s. f.). *STAT 500: Applied statistics*. https://online.stat.psu.edu/statprogram/stat500 — Temario; lección de intervalos https://online.stat.psu.edu/stat500/Lesson05 accesible por índice; lección 9 timeout.
- **DATA-173.** NIST/SEMATECH. (s. f.-d). *Confidence intervals for proportions*. e-Handbook of Statistical Methods. https://itl.nist.gov/div898/handbook/prc/section2/prc241.htm — Wilson y límites de aproximaciones.
- **DATA-174.** Columbia University Mailman School of Public Health. (s. f.). *Time-to-event data analysis*. https://www.publichealth.columbia.edu/research/population-health-methods/time-event-data-analysis — Kaplan-Meier y censura.
- **DATA-175.** Aragón, T. (s. f.). *Implements product-limit (Kaplan-Meier) method*. epitools R documentation. https://search.r-project.org/CRAN/refmans/epitools/html/kapmeier.html — Fórmula y convención eventos antes de censura.
- **DATA-176.** NIST/SEMATECH. (s. f.-e). *Proportions control charts*. e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc332.htm — p chart binomial.
- **DATA-177.** NIST/SEMATECH. (s. f.-f). *EWMA control charts*. e-Handbook of Statistical Methods. https://itl.nist.gov/div898/handbook/pmc/section3/pmc314.htm — Suavizado y sensibilidad a cambios.
- **DATA-178.** NIST/SEMATECH. (s. f.-g). *CUSUM control charts*. e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm — Suma acumulada y cambios pequeños.
- **DATA-179.** Kohavi, R., Tang, D., & Xu, Y. (2020). *Trustworthy online controlled experiments: A practical guide to A/B testing*. Cambridge University Press. https://doi.org/10.1017/9781108653985 — Ficha editorial; no texto integral.
- **DATA-180.** Fabijan, A., Gupchup, J., Gupta, S., Omhover, J., Qin, W., Vermeer, L., & Dmitriev, P. (2019). Diagnosing sample ratio mismatch in online controlled experiments: A taxonomy and rules of thumb for practitioners. *Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining*. https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/ — Resumen institucional; ver ficha para metadatos finales.
- **DATA-181.** Hernán, M. A., & Robins, J. M. (2020). *Causal inference: What if*. Chapman & Hall/CRC. https://miguelhernan.org/whatifbook — Cita sugerida por autores y alcance; no lectura integral del libro.
- **DATA-182.** Cunningham, S. (2021). *Causal inference: The mixtape*. Yale University Press. https://mixtape.scunning.com/09-difference_in_differences — Capítulo DiD, tendencias paralelas.
- **DATA-183.** Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3.ª ed.). OTexts. https://otexts.com/fpp3/toolbox.html — Métodos ingenuos, precisión, intervalos, validación temporal.
- **DATA-184.** Scikit-learn developers. (s. f.). *Novelty and outlier detection*. https://scikit-learn.org/stable/modules/outlier_detection.html — Distinción novelty/outlier y técnicas; no librería ejecutada.

## 17. State Packet
- ID XEP-RESEARCH-014 · R05-B · OLA02 · V1.1 · fecha2026-11-30 · main baseline e1e98d48742a4d51462b63ff5d9485da42da3a01; SHA publicación en historial.
- Estado entregado para revisión; aceptación pendiente; 14/28 agrupadas=50% documental, OLA2 6/10, 0/10 aceptadas explícitamente; E04 4/4 entregadas, E05 184 KPI preservados. OLA1 8 fichas parciales, 0 originales íntegros verificados.
- Fuentes DATA-165–184 D4; D5 sobre D6; D7 efectos/datos/objetivos reales. No D3. Modelos FOI-STAT-LAB-001 y FOI-STAT-COM-001 sensibilidad C2; no sustituir OLA1/R04.
- Hallazgos: descriptiva 85 financiadas P90 270, censura y Simpson, regresión 300/100, anomalías 240/120, SPC20/8, A/B 1200 y MC 2000 por condición/n, n por brazo 524, forecasting 72 meses 36/18/18, 44 aserciones. C2 8pp no evidencia causal. 
- Decisiones: JS sin dependencias; percentiles tipo7, Wilson-Newcombe, HC3 aproximado, p-chart/EWMA/CUSUM, selección forecast por validación; límites pedagógicos, no reglas aprobadas. Corrección V1.1: balance de inyección de anomalías (6 por clase), texto de hallazgo y etiqueta L1; no cambia modelos heredados ni demás experimentos. BPI/PM4Py y documentos OLA1 pendientes.
- Entregables informe, lab, QA, resultados, CSV, README, INDEX, STATE, AUDIT, BASELINE, SOURCES, RESUME, README repo. Dependencias R05-C solo previa autorización (no iniciar); R06 y R13 posteriores. Cloudflare+Supabase PostgreSQL+GitHub preservados; MVP no seleccionado; inteligencia comercial candidata. No datos privados, contacto, transacciones, app ni infraestructura.

### Registro de corrección V1.1
V1.0 quedó publicada en 46b50caac958e0a37f3b9b24557f5aa3b2a974f1. La auditoría de diseño detectó que el patrón modular inyectaba anomalías únicamente a la clase compleja. V1.1 corrige a 6/6, repite el bloque L4 y conserva sin cambios los otros bloques y sus resultados; las seis comprobaciones de matriz se recalcularon y se añadieron dos de balance. El texto previo sobre falsos positivos era impreciso: el resultado observado debe leerse desde la matriz de confusión actualizada. No es una validación empírica de detectores ni evaluación aleatoria representativa de anomalías.
