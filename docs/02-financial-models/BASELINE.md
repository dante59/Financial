# Financial models baseline — v0.1.0
Todos los casos son D6, no resultados reales de Xepelin ni de otra entidad. Precisión decimal y convenciones deben mantenerse; este documento no es motor de software ni Excel construido.
## PL-MASTER-001
1000 operaciones mensuales, nominal10.000.000 CLP, q=2%, plazo30d base360, desembolso9.800.000, deuda80%=7.840.000, tasa fondeo12% anual simple, PD horizonte1%, LGD40%, EAD nominal10M, variable externo12.000, equipo4.800.000/mes, otros fijos30.000.000. Ingreso nominal*q=200.000; fondeo=78400; EL=40000; MC1=69600. P&L esperado mensual=200M-78,4M-40M-12M-4,8M-30M=34,8M. Punto equilibrio=34,8M/69.600=500. MC1 y EL no equivalen a beneficio contable NIIF.
## TDABC
3 analistas; capacidad24.000min/400h; costo4,8M→200/min. 800 estándar*12 +200 complejo*30=15600min (260h); consumido3,12M, no utilizado1,68M; capacidad ociosa140h; utilización65%. MC2 agregado66,48M; 66,48-1,68-30=34,8M. No contar horas como ahorro de caja. Costo caso estándar2400, complejo6000.
## Cartera R02-B
EAD 200/300/100/250/150 millones, PD 1/2/5/1,5/4%, LGD30/40/50/35/45%; EL 0,6+2,4+2,5+1,3125+2,7=9,5125M. HHI=2250 (escala 0–10000). ECL escenarios0,2*300k+0,6*800k+0,2*3,3M=1,2M.
## Stress test R02-B
CLP M: caja50, cartera1000, deuda800, patrimonio250. Cobro contractual1050. Amortización380/250/170. Interés sobre deuda inicio800/420/170, OPEX5/mes. Base tasa12%/12, cobros300/400/350 → caja acumulada -43/97,8/271,1. Adverso tasa15%/12, cobros240/460/315 → -105/94,75/232,625. Resultado final=caja final-patrimonio inicial (deuda y cartera extinguidas). Brechas43/105; reserva mínima20 → necesidades63/125. Caja negativa es brecha teórica, no financiación efectiva. No incluye costo contingente/intrames.
## LTV
CAC120000, margen50000 mensual, r=.9, k=.01, horizonte12. LTV=sum_{t=1..12}50000*.9^(t-1)/1.01^t =340617,330299; perpetuo=50000/(1+.01-.9)=454545,45. Valor neto 220617,33.
## XEP-FIN-INNOV-001
N_eligible=800, N_A1=480 (60%), N_A2=640 (80%). A1 I=1.5M, tiempo8, s1500, v100, p=.001, L100000, fijo200000. A2 I=3M, tiempo4, s2000, v200, p=.005, L100000, fijo350000. Ramp a_t=.5,.75,1 para t1,2,3..24. FC0=-I; FC_t=N*a_t*(s-v-p*L)-fijo. k=(1.15)^(1/12)-1=.01171491691985338. VAN=FC0+sum_{t=1..24}FC_t/(1+k)^t. ROI=(sum FC_t-I)/(I+costos recurrentes y pérdidas esperadas). Horas liberadas=N*(12-tiempo)/60, ahorro laboral no incluido.
| variable | A1 | A2 |
|---|---:|---:|
| FC0 |-1500000|-3000000|
| FC1 |112000|66000|
| FC2 |268000|274000|
| FC3..24 |424000|482000|
| neto acumulado |8208000|7944000|
| VAN recalculado |6865138.675488416|6418861.368927108|
| horas liberadas |32|85.333333|
Comprobación en bootstrap: evaluación independiente de los flujos a 24 períodos y LTV/ECL/HHI mediante aritmética numérica. Coinciden con resultados previos a redondeo. No se comprobó cada cálculo heredado. Próxima auditoría: replicar escenarios, sensibilidad, TIR, payback y umbrales; conservar fórmulas y tests.
## Reglas de futura implementación
Decimal para dinero, moneda/escala y período obligatorios, tasa/convención explícitas, principal separado de devengo, reconciliar cartera/tesorería, EL gerencial vs gasto contable, capacidad vs ahorro, versiones de supuestos/fórmulas, tests de identidades. Las explicaciones IA no sustituyen un cálculo determinístico.

## Addendum R04-A — v0.2.0 (2026-11-30)
Conserva baseline original; ver XEP-RESEARCH-009, secciones 9–18. Recalculados MC1 69.600, PL34,8M, equilibrio 500, TDABC 200/min, 15.600 min usados/8.400 ociosos, EL 9,5125M, HHI 2.250, LTV 340.617,330299. A1/A2 VAN 6.865.138,675488/6.418.861,368927; ROI 96,2025316%/36,4136414%; TIR mensual 22,6491963%/12,9073055%; payback simple 4,641509/7,518672 y descontado 4,783289/7,895204 meses. Sin corrección material en resultados utilizados.
- FOI-OPS-QA-001/C1 D6: N1000, o5, defectos 150→75, casos afectados 120→60; DPMO 30k→15k, FPY88%→94%; FI eventos140→70, FE10→5, rework 6min×200, proveedor1000/evento, FE40k/evento. COPQ708k→354k, capacidad liberada7h/84k (no caja), gasto evitable270k supuesto; prevención adicional150k, FC120k/mes, inversión600k, 24 meses, k=1.15^(1/12)−1, VAN1.897.905,89, ROI54,2857%, payback5m. Independiente de A1/A2, no sumar sin conciliación.
- FOI-VSM-001 D6: subproceso estándar activo12→8, espera300→120, lead312→128 min corridos; reducción58,9744%; ratio activo3,846→6,25%; no equivale a VA. Tiempo activo compatible A1, espera no monetizada.
- FOI-TOC-001 D6: 20 días, demanda50/día, etapas70/45/60/55; documental100 no mejora throughput; risk55 permite50/día, +100 casos/mes potenciales, MC1 incremental6,96M antes de costos adicionales; 100 simultáneos exigen deuda784M y recursos propios196M bajo supuestos. No sumar capacidad agrupada.
- Sensibilidad: 2 días de deuda adicional=5.226,67 CLP/caso; PD 1,00%→1,01% en Q1000 aumenta EL400k/mes; A1 residual24k. No confundir pérdida operacional y EL, demora previa a originación y plazo de deuda.

## Addendum R04-B — v0.3.0 (2026-11-30)
Ver XEP-RESEARCH-010 §§12,15,17. Datos D6 independientes, resultados D5.
- FOI-FLOW-FCT-001: conserva UNIT-FCT-001 F10M, D9,8M, deuda7,84M, propios1,96M, 30/360 a12%, interés78.400, EL40k, CV12k, MC1 69.600, MC2 67.200/63.600. Cobro íntegro día30, pago deuda/interés/CV: caja final2.069.600 incluyendo propios; excedente realizado109.600 sin default. Sin otras fuentes, brecha7.930.400 si deuda vence día30 y cobro día40; extensión hipotética10d al mismo costo suma26.133,33, MC1 43.466,67 si EL constante. No confundir EL con caja.
- FOI-FLOW-CNF-001: F10M, q1,5%, D9,85M, deuda7,88M, propios1,97M, interés78.800, PD0,5%, LGD40%, EL20k, CV8k, MC1 43.200, excedente sin default63.200. Caso diferente del confirming R03-A, no sustituye.
- FOI-COM-FUNNEL-001: cohorte200 leads, base120/90/72/60/54; candidato130/110/88/75/70. Conversión27→35%, +16 operaciones; nominal160M, D156,8M, deuda125,44M, propios31,36M si simultáneas; MC1 incremental1.113.600; comisión ilustrativa10% MC1 adicional a CV=6.960/caso, delta111.360; fijo incremental150k, contribución neta852.240. Comisión base375.840/candidata487.200, no plan real. Equilibrio incremental3 operaciones; 16 casos×15,6min=249,6min/4,16h, no atribuir a automatización. No sumar a otros modelos sin conciliación.

## Addendum R04-C — v0.4.0 (2026-11-30)
FOI-PM-LAB-001 independent D6: 100 requests, 1130 clean events, 85 funded-label cases, 90/100 exact trace-fit, 10 flags of authorization precedence (10/85 funded); no causal claims. 15 reworks×120 elapsed min=1800 min-case, not work. Assumed 6 active min/rework×15×200=18.000 CLP capacity value, no salary savings. Flagged nominal 100M, disbursement 98M if funded, not loss. 85×69.600=5.916.000 expected MC1 before common costs, not P&L or collected cash. Additional funding 2 days ×7.84M×.12/360=5.226,67/case only if debt outstanding. FOI-OCEL-001 illustrates unique 10M payment on invoices6M+4M; do not duplicate amounts across event relationships. Do not aggregate with PL, C2, C1 or A1/A2. See 011.

## Addendum R04-D — v0.5.0 (2026-11-30)
FOI-QUEUE-LAB-001 D6: 3×8000 min práctica, mix 80%12/20%30, E[S]15,6, ρ1000=65%, ρ1400=91%, ρ1700=110,5%; A1-like 60% estándar con 8min, media13,68, ρ1400=79,8%, 44,8h liberadas (valor537.600, no caja). 9 escenarios ×100 réplicas DES +100 M/M/3 validación; SLA interno 60 min prácticos, no 180 corridos de 011. S1 SLA 71,69%, S2 92,26%, S3 98,30%; pico S4 63,02%, S5 70,00%, S7 86,44%, S8 96,34%; no datos reales, cierres fin de mes no ventas adicionales. FOI-QUEUE-ROI-001 D6 independiente: 1400 operaciones efectivamente financiadas supuesto, MC1 69600, P&L62,64M si fijos34,8M; cuarto analista1,6M adicional→61,04M, 23 op incrementales para cubrir recurrente. A1-like N672 I1,5M, s1500,v100,p.001,L100k,f200k, ramp heredado, VAN 11.876.464,74, ROI 148,66%, payback 3,200m; s0 VAN -8.361.582,82, mínimo s por caso 619,7423. Sin doble conteo con A1/A2/C1/C2. ΔPD global0,01pp en1400→EL560k. No selección MVP ni evidencia causal. Ver 012.

## Addendum R05-A — v0.6.0 (2026-11-30)
FOI-KPI-MASTER-001, 184 definiciones semánticas candidatas; ver ../01-research/ola-02/kpi-catalog/KPI-MASTER.md. Se conservaron modelos originales y conciliaron selectivamente PL/MC1/MC2/TDABC, EL/HHI, A1/A2/C1, C2, BPI-free lab R04-C y R04-D, stress y fondeo. No sustituye modelos ni crea datos reales. Métricas clave: MC1 69.600; PL34,8M; capacidad usada3,12M+ociosa1,68M=4,8M; EL9,5125M/EAD1.000M=.95125%; HHI2250; conversión27→35% hipotética; SLA 70/85 a180 min corridos 011 vs SLA media por réplica 60 min prácticos 012; no comparables sin normalizar. A1/A2 VAN6.865.138,68/6.418.861,37; R04-D sensibilidad VAN11.876.464,74 vs -8.361.582,82 sin ahorro. No corregir resultados por diferencias de perímetro. Definir grano, fecha, moneda, evidencia, denominador y versión. N/D no cero; flujos vs stock, ratios recomputados, no promediar percentiles/HHI. Fórmulas de referencia prudencial solo si aplica. QA 228 aritméticas; no implementación financiera ni aceptación.

## Addendum R05-B — v0.7.0 (2026-11-30)
FOI-STAT-LAB-001 D6/D5, ver 014 y statistics-lab. C2 contraste pedagógico 54/200 vs70/200, delta8pp, p=0,0837, IC95 Wilson-Newcombe [-1,06;16,89] pp, n aprox 524/brazo para 80% potencia/5% bilateral. No ensayo ni evidencia causal. FOI-STAT-COM-001 B(d)=200d×(69600−6960)−150000, punto852240, sensibilidad [-283.216;1.965.481] CLP solo incertidumbre delta hipotética, no IC VAN ni ingresos personales. Umbral continuo 1,1973pp/3 ops enteras. Separar trial sintético y C2, no sumar. Forecast D6 mensual independiente seleccionado seasonal_drift, test MAE 5,77 M, no forecast caja real; conservar stress 006. KPI catálogo184 intacto. TDABC, EL/MC1, A1/A2/C1/C2, queue ROI preservados. No corrección material; 44 aserciones selectivas, no producción.

R05-B V1.1 corrige solo diseño de anomalías L4 (6 estándar/6 complejas), no altera resultados financieros ni otros experimentos.

## Addendum R05-C — v0.8.0 (2026-11-30)
FOI-BI-LAB-001 / FOI-BI-CROSSWALK-001 D6/D5. 184 definiciones intactas, ocho vistas y niveles candidatos. PL-MASTER-001 reproducido a 1000 operaciones, 800 estándar/200 complejas, MC1 69,6M, MC2 66,48M, equipo 4,8M, resultado34,8M; nuevo presupuesto pedagógico 900 ops, q2,1%, D9,79M, deuda7,832M, costo78.320, EL36k, CV11k, MC1 84.680, fijos34M, resultado42,212M. Puente Δ−7,412M=+8,468M volumen−10M precio−.08M fondeo−4M EL−1M variable−.8M fijos; no causalidad ni contabilidad NIIF. Conciliación independiente: neto0/gross2,02M, 4 excepciones de unión9 IDs; corrección fixture 8/8, conflicto bloquea; cobros únicos14M/aplicaciones13,5M/pendiente.5M, join erróneo24M. No modificar modelos previos ni sumar escenarios. 94 aserciones selectivas. Ver 015, bi-lab. No implementación.

## Addendum R06-A — v0.9.0 (2026-11-30)
FOI-DATA-CONCEPT-001 / FOI-DATA-LAB-001 D6/D5, 48 conceptos, 21 familias, 184 KPI mapeados sin redefinir. Fixture independiente cobros14M=aplicado13,5M+pendiente.5M; derechos15M=aplicado13,5M+saldo1,5M. Reverso aplicación −.5M y reaplicación +.5M sin flujo bancario; suma cortes25M inválida; join24M. Bitemporal límite10M original/12M restated, no caja ni autorización retroactiva. Recalculados PL34,8M, MC1 69,6M, MC2 66,48M, TDABC3,12M+1,68M, EL9,5125M, HHI2250, brechas63/125M, VAN A1/A2, C2; independientes, no modificación de modelos originales. 86 aserciones selectivas, no SQL/DB/ACID real. Ver 016, data-model-lab.

## Addendum R06-B — v0.10.0 (2026-11-30)
FOI-SQL-LAB-001 D6/D5: SQL real SQLite3.46.1, 42/42; 1000 ops PL34,8M, MC1 69,6M/MC2 66,48M, TDABC3,12/1,68M, EL9,5125M, HHI2250, stress63/125M, C2 852240; cobranza14M/aplicado13,5M/.5M pendiente y saldo1,5M; reconciliación independiente neto0/gross2,02M. Nuevo Aging proxy saldo=EAD DPD0,15,30,60,90, PAR30/90 50/15%, no NPE; Vintage cohortes maduras de R05-B. Índice parcial SQLite resultado35k, no benchmark. PG no ejecutado, scripts/RLS/concurrencia pendientes. 184 KPI y 21 familias vinculadas, no alterar modelos originales. Ver 017 y sql-lab.
## Addendum R06-C — v0.11.0 (2026-11-30)
FOI-PIPELINE-LAB-001 D6/D5, 96/96 JS; originación1008→999 aceptables y bloqueados, 2 duplicados,5 cuarentena,2 scope; snapshot1000 corregido, nominal10.000M, PL34,8M/MC1 69,6M/MC2 66,48M, TDABC3,12/1,68M exactos contra QA SQLite 017 (no nuevo motor). Conciliación R05-C movimientos netos7.069.600 por fuente + apertura20M=27.069.600 saldo; neto0, bruto2,02M y 4 excepciones; no pérdida. No modificar modelos. As-known/restated10/12M, sin retroautorización. Otros modelos y escenarios independientes conservados por referencia. Ver 018 y OLA02-CLOSE.

## Addendum R07-A — v0.12.0 (2026-12-02)
FOI-AUTO-LAB-001 D6/D5 139/139 JS revalidado. A1/A2 VAN6.865.138,68/6.418.861,37, ROI96,20/36,41%, TIR mensual22,6492/12,9073%, 32/85,33h. C3-HITL hipotético N480, 20%×3min revisión en mismo pool, verificación externa500/caso revisado, p operacional .0005 vs .001 supuesto, v200, s1500, F200k, I1,5M: FC400k, VAN6.383.280,40, ROI84,16%, payback4,875m, 27,2h/326.400 valor capacidad. A1 s0 VAN−7.590.609,58; N240 VAN600.981,10/TIR mensual3,9165%; p=.01 VAN−1.808.310,28. A1 mínimo s787,639226 CLP/caso. Sin ahorro salarial ni causalidad; no sumar alternativas/EL/C1/C2. Modelos previos conservados.