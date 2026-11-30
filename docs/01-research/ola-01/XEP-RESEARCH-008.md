# XEP-RESEARCH-008 — R03-B: escenarios y ROI de innovación
Corte original 2026-11-30. Síntesis técnica detallada, no transcripción íntegra. OLA1 entregada 8/8; aceptación pendiente.

## Evidencia y metodología
Generative AI at Work, Brynjolfsson/Li/Raymond (2025), 5.172 agentes atención, +15% casos/hora medio; Noy/Zhang (2023), 453 profesionales escritura, -40% tiempo/+18% calidad; METR 2025 16 desarrolladores/246 tareas, +19% tiempo, actualización feb2026 sesgos/estimación incierta. D4, no transferir porcentajes causalmente a factoring. Green Book 2026: contrafactual, sensibilidad, optimismo, switching values; no adoptar tasa pública para empresa privada.
Valor: gasto evitado, capacidad liberada, contribución adicional, pérdida evitada; no doble contar. Comparar A0 no invertir, simplificar/reglas, híbrida. DeltaFC=FC proyecto-base; VAN=-I0+sum(FC_t/(1+k)^t), TIR tasa VAN=0, ROI=(beneficios-costos)/costos, payback acumulado simple/descontado. 15% TEA D6 → mensual 1,1714917%. No es WACC real. Excel VNA con I0 separado, TIR, VNA.NO.PER/TIR.NO.PER fechas. Flujo vs CAPEX/OPEX/amortización; NIC38 requisitos capitalización, SaaS configuración específica.
INE sept2026 (boletín336, 5/11): remuneración hora ordinaria CLP7650, costo laboral hora total8853, variación anual costo medio8,9%, índice8,4%; D2 reportado, validar. Eurocapital 1T26 personal3315,876M de adm4870,389M (68,08%); hipotético 0,5/1/2/5% = 16,57938/33,15876/66,31752/165,7938M trimestre, no ahorro observado. Referencias tasas en 006. TCO incluye diseño, desarrollo, infraestructura, licencias, IA, capacitación, supervisión, mantenimiento, seguridad, continuidad y retiro. Tarifa n8n previa €20/50/667 (planes/ejecuciones y facturación anual por verificar), modelo Google Cloud reportado $1,5/M entrada $7,5/M salida, nombre y tarifa no revalidados: no usar como cotización vigente. D6 tokens 4000/1000, 768 llamadas, $0,0135/llamada, US$10,368, TC950 → CLP9849,6. Excluye OCR, infra, impuestos, seguridad.

## Modelo financiero heredado
PL-MASTER-001: MC1 69.600; CF34,8M; punto equilibrio500 operaciones; 1000 base resultado34,8M, margen seguridad50%. Capacidad24.000min/15,6=1538,46 operaciones teóricas, no extrapolar CF por encima.
MC1=F*q-alpha*F*(1-q)*i*d/360-F*PD*LGD-CV. D6 base F10M, q2%, alpha80%, tasa12%, d30, PD1%, LGD40%, CV12k. Sensibilidad unitaria/mensual 1000: PD+1pp -40k/-40M; fondeo+3pp -19,6k/-19,6M; precio -0,2pp -20,16k/-20,16M; CV+1k -1k/-1M. Umbrales resultado cero individuales: q≈1,655%, PD1,87%, fondeo≈17,33%, Q500.
| Escenario | Q | q | fondeo | PD | LGD | MC1 | resultado CLP M |
|---|---:|---:|---:|---:|---:|---:|---:|
| adverso |800|1,8%|15%|2%|50%|-30.200|-58,96|
| base |1000|2%|12%|1%|40%|69.600|34,8|
| favorable |1200|2,1%|10%|0,7%|35%|108.233 aprox|95,08|
CV12k y CF34,8M constantes. D6 no predicciones. MC1 negativa: mayor volumen empeora resultado.

## XEP-FIN-INNOV-001 (D6)
Población base 1000, 800 estándar12min y 200 complejos30min; 400h, 260h utilizadas, 140h ociosas; equipo4,8M, 200/min. A1 reglas: inversión1,5M, adopción60% de800=480, tiempo8min, ahorro externo 1500/caso, variable tech100, fijo200k/mes, error adicional0,1%, severidad100k. A2 híbrida: inversión3M, adopción80%=640, tiempo4min, ahorro externo2000, variable200, fijo350k, error0,5%, severidad100k. Tiempos incluyen revisión humana. Ahorro externo debe probarse evitable dentro de CV12k. Pérdida operacional adicional no duplica EL crediticia. Curva adopción 50% M1,75% M2,100% M3–24; costos fijos completos.
Horas liberadas A1=32, A2=85,333. Valor de capacidad a12k/h=384k/1,024M; INE 8853/h=283.296/755.456; sueldo ahorro 0. Horas usadas228/174,667. Beneficio esperado mensual N*(s-v-p*L)-f; A1 bruto720k, variable48k, fijo200k, error48k →424k; A2 bruto1280k, variable128k, fijo350k, error320k →482k. P&L gerencial estabilizado 35,224/35,282M vs34,8M. No incluye inversión ni impuestos/amortización.
| Flujo | A1 | A2 |
|---|---:|---:|
| M0 |-1500000|-3000000|
| M1 |112000|66000|
| M2 |268000|274000|
| M3–24 cada mes |424000|482000|
| beneficios acumulados |16740000|29760000|
| costos acumulados |8532000|21816000|
| neto |8208000|7944000|
| VAN |6865138,68|6418861,37|
| ROI |96,20%|36,41%|
| TIR mensual aproximada |22,6%|12,9%|
| payback simple interpolado |4,64|7,52|
| payback descontado interpolado |4,78|7,90|
Flujos esperados preimpuesto, sin inflación/residual/nuevo capital trabajo. Payback discreto M5/M8. A1 VAN mayor por446.277,31 pese A2 más capacidad. No seleccionar tecnología por moda.
Escenarios A1/A2: adverso volumen800, estándar80%, adopción45/50%, ahorro/caso1200/1500, error0,3/1%, severidad150k: VAN -1.904.682/-11.570.514. Base arriba. Favorable volumen1200, adopción75/90%, ahorro1700/2300, error0,05/0,2%, severidad100k: VAN16.743.233/22.673.547. Mantener costos y ramp. No pesos arbitrarios. Verificar cálculos antes de uso.
Umbral recurrente con contribución1300/caso: ceil(200k/1300)=154, ceil(350k/1300)=270. VAN>=0 casos estabilizados217/395; adopción teórica27,12/49,26%; ahorro mínimo por caso788/1500,46; error máximo económico0,8124%/0,9995%; inversión máxima8,365/9,419M. A2 iguala VAN A1 con adopción≈82,14% o error≈0,4653% individualmente. No convertir límites económicos a tolerancias regulatorias. Sensibilidad A2 VAN (CLP M), columnas error0,2/0,5/1/1,5%:
40% adopción -0,006/-1,933/-5,146/-8,358; 60% 5,134/2,243/-2,576/-7,394; 80% 10,274/6,419/-0,006/-6,431; 100% 15,414/10,595/2,564/-5,467. Recalcular con fórmula y ramp.
100 nuevas operaciones simultáneas: nominal1000M, desembolso980M, deuda784M, recursos propios196M, MC1 6,96M, 20h estándar; capacidad previa ociosa140h, no atribuir incremento a IA; requiere demanda, fondeo, riesgo y capital. No contar capacidad como ahorro y contribución simultáneamente.

## Gobierno, medición y piloto
NIST AI RMF perfil GenAI, Basilea terceros 2025; calidad, seguridad, privacidad, autorización, continuidad, costo de proveedor y salida. Pérdida operacional esperada=sum N*p*L no cubre riesgos intolerables. No aceptar fuga datos o transferencias no autorizadas aunque VAN positivo. CMF cap20-7 externalización bancaria; propuesta 7/4/2026 no tratar como norma definitiva sin verificación.
KPIs adopción casos/usuarios, automatización, escalamiento, latencia, costo ejecución/caso válido, errores críticos, disponibilidad, capacidad, ahorro realizado, ROI observado, desviación. Piloto: A0/control, A1/A2, población elegible, aleatorización si viable, segmentación, tiempo incluye rework/revisión, verdad de referencia, costos y pérdidas. Binomial cero errores en299 independientes → límite superior unilateral aprox1% a95%; no demuestra riesgo cero, ni distingue pequeñas diferencias. Criterios calidad, seguridad, VAN, adopción, reversibilidad, aprobación. No ejecutado.

## Cierre OLA1
8 unidades conversacionales, E01–03 contenidos, E11/E15 preliminares. Auditoría selectiva confirmada en BASELINE.md/AUDIT.md. Referencias prioritarias BPI2017 y 2019, UCI, ChileCompra, estados Eurocapital, macro oficiales; no descargados ni combinados. R04–R13 pendientes, software no autorizado. Evaluación: VAN/TIR/ROI/payback, equilibrio, tasa equivalente, error esperado, MC1 negativa, ahorro vs capacidad, contrafactual.
## Referencias
https://doi.org/10.1093/qje/qjae044 ; https://doi.org/10.1126/science.adh2586 ; https://arxiv.org/abs/2507.09089 ; https://metr.org/blog/2026-02-24-uplift-update/ ; https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026 ; https://www.hbs.edu/ris/Publication%20Files/04-045_d62528d4-7931-4ea1-a205-d9683c639d6e.pdf ; https://www.ine.gob.cl/estadisticas-por-tema/mercado-laboral/remuneraciones-y-costos-laborales ; https://doi.org/10.6028/NIST.AI.600-1 ; https://www.bis.org/publications/202512-guidelines-principles-sound-management-third-party-risk ; https://www.ifrs.org/projects/completed-projects/2021/configuration-or-customisation-costs-in-a-cloud-computing-arrangement-ias-38/ ; https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/ ; https://cloud.google.com/model-garden/pricing ; https://n8n.io/pricing/ ; https://support.microsoft.com/es-es/excel/functions/npv-function .
