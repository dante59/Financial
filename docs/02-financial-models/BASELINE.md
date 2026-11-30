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
