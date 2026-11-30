# FOI-KPI-MASTER-001 — Diccionario maestro V1.0
Fecha 2026-11-30 · 184 definiciones candidatas · no política aprobada ni métricas observadas.
Los ejemplos son D6, resultados D5; las fuentes son sistemas lógicos a confirmar, no bases conectadas. Las fichas incluyen fórmula, numerador/denominador o parámetros, granularidad, unidad, fuente, frecuencia, dueño propuesto, interpretación, limitación, agregación, política N/D, referencias y prueba. Valores de porcentajes en escala 0–100. No aplicar fórmulas a datos personales o sin autorización. Véase informe 013.

## Finanzas e innovación (27)
### FOI-KPI-FIN-01 · Volumen nominal financiado
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Nominal de derechos efectivamente originados únicos; **D/parámetros:** No aplica.
- Unidad: CLP; grano: operación/derecho × fecha de origen; fuente: Originación y derechos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Finanzas.
- Interpretación: Escala de colocaciones. Limitaciones: No es ingreso; excluir ofertas y reversos conforme política.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: OLA1,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10000000,20000000]]` → 30000000, tolerancia 0.030000000000000002; calculada 30000000 (PASS aritmético).

### FOI-KPI-FIN-02 · Desembolsos confirmados
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Importes de movimientos de desembolso confirmados únicos; **D/parámetros:** No aplica.
- Unidad: CLP; grano: movimiento × fecha valor; fuente: Tesorería y banco (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Caja efectivamente entregada. Limitaciones: No duplicar por factura ni sumar instrucciones pendientes.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[9800000,19600000]]` → 29400000, tolerancia 0.029400000000000003; calculada 29400000 (PASS aritmético).

### FOI-KPI-FIN-03 · Ingreso financiero devengado
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Ingresos reconocidos según política contable y período; **D/parámetros:** No aplica.
- Unidad: CLP; grano: asiento × período contable; fuente: Mayor y auxiliares (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Contabilidad.
- Interpretación: Ingreso devengado del negocio. Limitaciones: Descuento contractual no equivale siempre a devengo del mes.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 149,152; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[150000,50000]]` → 200000, tolerancia 0.0002; calculada 200000 (PASS aritmético).

### FOI-KPI-FIN-04 · Ingreso por operación
- Fórmula: N / D; **N/entrada:** Ingreso atribuible a cohorte de operaciones; **D/parámetros:** Operaciones financiadas únicas de la misma cohorte.
- Unidad: CLP/operación; grano: cohorte de origen/producto; fuente: Mayor y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Monetización unitaria. Limitaciones: Alinear devengo o margen de vida; no mezclar meses.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: OLA1; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[200000000,1000]` → 200000, tolerancia 0.0002; calculada 200000 (PASS aritmético).

### FOI-KPI-FIN-05 · Descuento contractual sobre nominal
- Fórmula: 100 × N / D; **N/entrada:** Nominal menos precio líquido sin otros cargos; **D/parámetros:** Nominal de la misma operación.
- Unidad: %; grano: operación/versión de oferta; fuente: Contrato y precio (fuente lógica futura, D7; no conexión verificada); frecuencia: por operación; responsable: Finanzas.
- Interpretación: Precio simple del anticipo. Limitaciones: No tasa anual efectiva ni TCEA; modelar comisiones y reservas aparte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 005,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[200000,10000000]` → 2, tolerancia 1e-8; calculada 2 (PASS aritmético).

### FOI-KPI-FIN-06 · Costo de fondeo devengado
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Intereses y cargos de deuda asignados según política sin principal; **D/parámetros:** No aplica.
- Unidad: CLP; grano: deuda/asiento × período; fuente: Mayor y deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Tesorería.
- Interpretación: Costo del recurso financiero. Limitaciones: No amortización de deuda ni costo de capital propio.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,149; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[78400,156800]]` → 235200, tolerancia 0.00023520000000000002; calculada 235200 (PASS aritmético).

### FOI-KPI-FIN-07 · MC1 esperado
- Fórmula: N − Σ D; **N/entrada:** Ingreso contractual esperado de la cohorte; **D/parámetros:** Costo fondeo, EL gerencial y costo variable externo.
- Unidad: CLP; grano: operación/cohorte completa; fuente: Modelo UNIT-FCT-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Contribución ajustada por riesgo. Limitaciones: No utilidad NIIF ni caja; EL solo una vez.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007,009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[200000,78400,40000,12000]` → 69600, tolerancia 0.0000696; calculada 69600 (PASS aritmético).

### FOI-KPI-FIN-08 · Margen MC1 sobre ingreso
- Fórmula: 100 × N / D; **N/entrada:** MC1 esperado; **D/parámetros:** Ingreso contractual esperado positivo de misma cohorte.
- Unidad: %; grano: cohorte/producto; fuente: Modelo y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Proporción de ingreso que contribuye. Limitaciones: Ingreso cero/negativo N/D; no margen sobre nominal.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[69600,200000]` → 34.8, tolerancia 3.48e-8; calculada 34.8 (PASS aritmético).

### FOI-KPI-FIN-09 · Costo variable externo unitario
- Fórmula: N / D; **N/entrada:** Costo variable externo atribuible sin duplicar asignación; **D/parámetros:** Operaciones financiadas de cohorte.
- Unidad: CLP/operación; grano: cohorte/producto; fuente: Mayor y costos proveedores (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Costo evitable candidato. Limitaciones: No asumir evitabilidad ni incluir fijo por error.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[12000000,1000]` → 12000, tolerancia 0.000012; calculada 12000 (PASS aritmético).

### FOI-KPI-FIN-10 · OPEX gerencial fijo
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Equipo y otros gastos fijos del perímetro definido; **D/parámetros:** No aplica.
- Unidad: CLP; grano: centro costo × mes; fuente: Mayor/presupuesto (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Estructura recurrente. Limitaciones: Clasificar variable, tecnología, D&A y gastos financieros por política; no equivalencia EBITDA.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[4800000,30000000]]` → 34800000, tolerancia 0.034800000000000005; calculada 34800000 (PASS aritmético).

### FOI-KPI-FIN-11 · MC2 esperado
- Fórmula: N − Σ D; **N/entrada:** MC1 de operación; **D/parámetros:** Costo TDABC de capacidad utilizada.
- Unidad: CLP; grano: operación/cohorte; fuente: UNIT-FCT y TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Margen tras recurso consumido. Limitaciones: No restar otra vez equipo completo al reconciliar.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,106; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[69600,2400]` → 67200, tolerancia 0.00006720000000000001; calculada 67200 (PASS aritmético).

### FOI-KPI-FIN-12 · Resultado gerencial esperado
- Fórmula: N − Σ D; **N/entrada:** MC1 agregado; **D/parámetros:** Equipo suministrado y otros fijos.
- Unidad: CLP; grano: cohorte mensual/unidad negocio; fuente: PL-MASTER-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Resultado del modelo base. Limitaciones: No resultado contable ni flujo caja; horizonte de cohorte.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[69600000,4800000,30000000]` → 34800000, tolerancia 0.034800000000000005; calculada 34800000 (PASS aritmético).

### FOI-KPI-FIN-13 · Punto de equilibrio operacional
- Fórmula: ceil(N / D); **N/entrada:** Costos fijos del período; **D/parámetros:** MC1 promedio positivo por operación con mix fijo.
- Unidad: operaciones; grano: escenario/mes; fuente: PL-MASTER-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Volumen mínimo entero para cubrir fijos. Limitaciones: Si MC1 no positivo N/D; no extrapolar mix variable.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[34800000,69600]` → 500, tolerancia 5.000000000000001e-7; calculada 500 (PASS aritmético).

### FOI-KPI-FIN-14 · Margen de seguridad
- Fórmula: 100 × N / D; **N/entrada:** Operaciones previstas menos equilibrio; **D/parámetros:** Operaciones previstas positivas.
- Unidad: %; grano: escenario/mes; fuente: PL-MASTER-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Distancia relativa al equilibrio. Limitaciones: Negativo si déficit; no garantía de liquidez.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[500,1000]` → 50, tolerancia 5.0000000000000004e-8; calculada 50 (PASS aritmético).

### FOI-KPI-FIN-15 · ROA del período
- Fórmula: 100 × N / D; **N/entrada:** Resultado neto contable del período; **D/parámetros:** Activo promedio ponderado por tiempo del período.
- Unidad: %; grano: entidad/período; fuente: Estados financieros (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual/trimestral; responsable: Finanzas.
- Interpretación: Rentabilidad de activos. Limitaciones: No anualizar sin convención; no comparar modelos distintos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 149,152; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[12,400]` → 3, tolerancia 1e-8; calculada 3 (PASS aritmético).

### FOI-KPI-FIN-16 · ROE del período
- Fórmula: 100 × N / D; **N/entrada:** Resultado neto atribuible a propietarios; **D/parámetros:** Patrimonio promedio atribuible positivo.
- Unidad: %; grano: entidad/período; fuente: Estados financieros (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual/trimestral; responsable: Finanzas.
- Interpretación: Rentabilidad patrimonial. Limitaciones: Patrimonio no positivo N/D; no sustituye riesgo.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 152; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[12,100]` → 12, tolerancia 1.2000000000000002e-8; calculada 12 (PASS aritmético).

### FOI-KPI-FIN-17 · Cost to Serve atribuible
- Fórmula: N / D; **N/entrada:** Costos variables externos más capacidad usada atribuible; **D/parámetros:** Operaciones de misma cohorte.
- Unidad: CLP/operación; grano: cohorte/producto/cliente; fuente: Mayor y TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Costo directo de atención. Limitaciones: No incluye capacidad ociosa, fondeo, EL ni comunes; reconciliar.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007,009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15120000,1000]` → 15120, tolerancia 0.000015120000000000001; calculada 15120 (PASS aritmético).

### FOI-KPI-FIN-18 · Cost to Serve suministrado
- Fórmula: N / D; **N/entrada:** Variables externos más costo de equipo suministrado; **D/parámetros:** Operaciones de misma cohorte.
- Unidad: CLP/operación; grano: cohorte/pool; fuente: Mayor y TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Costo medio incluyendo ociosidad. Limitaciones: Asignación gerencial no costo marginal; comunes aparte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[16800000,1000]` → 16800, tolerancia 0.000016800000000000002; calculada 16800 (PASS aritmético).

### FOI-KPI-FIN-19 · Cost-to-income gerencial
- Fórmula: 100 × N / D; **N/entrada:** OPEX del perímetro definido (sin fondeo/EL); **D/parámetros:** Ingreso financiero neto de fondeo positivo del mismo período.
- Unidad: %; grano: entidad/período; fuente: Mayor y mapeo gerencial (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Eficiencia de gastos respecto de ingreso neto. Limitaciones: No ratio regulatorio; documentar perímetro de ingreso y gastos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007,152; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[34800000,121600000]` → 28.6184210526, tolerancia 2.8618421052600002e-8; calculada 28.618421052631575 (PASS aritmético).

### FOI-KPI-FIN-20 · Desviación de gastos vs presupuesto
- Fórmula: N − Σ D; **N/entrada:** Gasto real; **D/parámetros:** Gasto presupuestado versión aprobada.
- Unidad: CLP; grano: centro costo/mes; fuente: Mayor y presupuesto (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Control gestión.
- Interpretación: Positivo indica exceso de gasto. Limitaciones: Ajustar volumen y mix para explicar causalidad.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: OLA1; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[5100000,4800000]` → 300000, tolerancia 0.00030000000000000003; calculada 300000 (PASS aritmético).

### FOI-KPI-FIN-21 · Flujo neto incremental esperado
- Fórmula: N − Σ D; **N/entrada:** Ahorro evitable más contribución monetaria incremental; **D/parámetros:** Costos y pérdidas incrementales esperadas.
- Unidad: CLP; grano: iniciativa/mes/escenario; fuente: Business case y Finance (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Valor monetizable esperado. Limitaciones: Excluir horas liberadas sin monetización y doble conteo.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[270000,150000]` → 120000, tolerancia 0.00012; calculada 120000 (PASS aritmético).

### FOI-KPI-FIN-22 · VAN
- Fórmula: Σ FC_t / (1+k)^t, t=0..T; **N/entrada:** Vector FC0..FCT incremental; **D/parámetros:** Tasa efectiva por período k.
- Unidad: CLP; grano: iniciativa/horizonte/escenario; fuente: Business case versionado (fuente lógica futura, D7; no conexión verificada); frecuencia: por revisión; responsable: Finanzas.
- Interpretación: Valor descontado incremental. Limitaciones: Tasa y períodos compatibles; no prometer retorno.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[-1000,600,600],0.1]` → 41.3223140496, tolerancia 4.1322314049600005e-8; calculada 41.32231404958662 (PASS aritmético).

### FOI-KPI-FIN-23 · TIR periódica
- Fórmula: 100 × k tal que Σ FC_t/(1+k)^t=0 (flujo convencional); **N/entrada:** Vector FC0..FCT convencional; **D/parámetros:** No aplica; raíz VAN=0.
- Unidad: %/período; grano: iniciativa/horizonte/escenario; fuente: Business case versionado (fuente lógica futura, D7; no conexión verificada); frecuencia: por revisión; responsable: Finanzas.
- Interpretación: Tasa interna del flujo. Limitaciones: Solo un cambio de signo con inversión inicial; no raíz única general.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[-1000,1100]]` → 10, tolerancia 1e-8; calculada 9.999999999999998 (PASS aritmético).

### FOI-KPI-FIN-24 · ROI acumulado
- Fórmula: 100 × N / D; **N/entrada:** Beneficios monetarios menos costos totales incluida inversión; **D/parámetros:** Costos totales positivos.
- Unidad: %; grano: iniciativa/horizonte; fuente: Business case versionado (fuente lógica futura, D7; no conexión verificada); frecuencia: por revisión; responsable: Finanzas.
- Interpretación: Retorno relativo sin descuento. Limitaciones: No confundir con VAN/TIR ni dividir por ingresos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[8208000,8532000]` → 96.2025316456, tolerancia 9.620253164560001e-8; calculada 96.20253164556962 (PASS aritmético).

### FOI-KPI-FIN-25 · Payback simple
- Fórmula: Primer cruce: t−1 + |acumulado previo|/FC_t; **N/entrada:** Vector FC0..FCT de inversión y flujos; **D/parámetros:** No aplica; primer cruce acumulado de cero.
- Unidad: períodos; grano: iniciativa/horizonte; fuente: Business case versionado (fuente lógica futura, D7; no conexión verificada); frecuencia: por revisión; responsable: Finanzas.
- Interpretación: Tiempo de recuperación interpolado. Limitaciones: No recuperado N/D; no descuento ni rentabilidad posterior.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008,009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[-600000,120000,120000,120000,120000,120000]]` → 5, tolerancia 1e-8; calculada 5 (PASS aritmético).

### FOI-KPI-FIN-26 · Beneficio realizado validado
- Fórmula: N − Σ D; **N/entrada:** Ahorros e ingresos incrementales monetarios validados por Finance contra contrafactual; **D/parámetros:** Costos incrementales realizados y pérdidas atribuibles.
- Unidad: CLP; grano: iniciativa/período; fuente: Mayor, control de beneficios (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Beneficio respaldado por evidencia. Limitaciones: Sin contrafactual o atribución no publicar como realizado.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008,009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[270000,150000]` → 120000, tolerancia 0.00012; calculada 120000 (PASS aritmético).

### FOI-KPI-FIN-27 · TCO de iniciativa
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** CAPEX, licencias, nube, operación, soporte, capacitación y retiro atribuibles; **D/parámetros:** No aplica.
- Unidad: CLP; grano: iniciativa/horizonte/escenario; fuente: Presupuesto y proveedores (fuente lógica futura, D7; no conexión verificada); frecuencia: por revisión; responsable: Finanzas.
- Interpretación: Costo total del ciclo de vida. Limitaciones: Definir costos económicos vs desembolsos; evitar duplicar depreciación y CAPEX.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[1500000,4800000,2232000]]` → 8532000, tolerancia 0.008532000000000001; calculada 8532000 (PASS aritmético).

## Comercial (22)
### FOI-KPI-COM-01 · Prospectos únicos
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Conteos de lead_id deduplicados por cohorte no superpuesta; **D/parámetros:** No aplica.
- Unidad: leads; grano: lead × cohorte captación; fuente: CRM lógico (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Comercial.
- Interpretación: Entrada de oportunidades. Limitaciones: Personas y empresas no son leads intercambiables.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[120,80]]` → 200, tolerancia 2.0000000000000002e-7; calculada 200 (PASS aritmético).

### FOI-KPI-COM-02 · Tasa de calificación
- Fórmula: 100 × N / D; **N/entrada:** Leads calificados dentro de ventana; **D/parámetros:** Leads elegibles maduros de misma cohorte.
- Unidad: %; grano: cohorte lead/canal; fuente: CRM lógico (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Comercial.
- Interpretación: Calidad de prospección. Limitaciones: No excluir leads no contactados; reglas versionadas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[120,200]` → 60, tolerancia 6.000000000000001e-8; calculada 60 (PASS aritmético).

### FOI-KPI-COM-03 · Completitud comercial
- Fórmula: 100 × N / D; **N/entrada:** Leads calificados con expediente completo en ventana; **D/parámetros:** Leads calificados maduros de misma cohorte.
- Unidad: %; grano: cohorte lead/canal; fuente: CRM y solicitudes (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Comercial.
- Interpretación: Conversión documental. Limitaciones: Una empresa con múltiples solicitudes cuenta según cohorte; no FPY.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,120]` → 75, tolerancia 7.500000000000001e-8; calculada 75 (PASS aritmético).

### FOI-KPI-COM-04 · Aprobación sobre decididas
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes con decisión favorable; **D/parámetros:** Solicitudes decididas favorables o negativas en cohorte.
- Unidad: %; grano: solicitud/cohorte/risk segment; fuente: Registro de decisiones (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Riesgo.
- Interpretación: Apetito y elegibilidad observados. Limitaciones: Pendientes aparte; 80% no objetivo de venta.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[72,90]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-COM-05 · Cobertura de decisión
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes decididas dentro de ventana; **D/parámetros:** Solicitudes completas exigibles de cohorte.
- Unidad: %; grano: solicitud/cohorte; fuente: Registro de decisiones (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Riesgo.
- Interpretación: Detecta pendientes. Limitaciones: No confundir aprobación entre decididas y tasa sobre completas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80,100]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-COM-06 · Aceptación de ofertas
- Fórmula: 100 × N / D; **N/entrada:** Ofertas válidas aceptadas dentro de ventana; **D/parámetros:** Ofertas válidas emitidas y maduras.
- Unidad: %; grano: offer_id/version/canal; fuente: Registro de ofertas (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Comercial.
- Interpretación: Atractivo de oferta. Limitaciones: Múltiples ofertas por solicitud; regla de versión explícita.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[60,72]` → 83.3333333333, tolerancia 8.333333333330001e-8; calculada 83.33333333333334 (PASS aritmético).

### FOI-KPI-COM-07 · Conversión aceptación a fondeo
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes aceptadas que llegan a financiación confirmada; **D/parámetros:** Solicitudes aceptadas maduras de misma cohorte.
- Unidad: %; grano: solicitud/cohorte; fuente: Ofertas y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Comercial.
- Interpretación: Fricción posterior a aceptación. Limitaciones: No contar desembolso incierto ni múltiples operaciones como más solicitudes.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[54,60]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-COM-08 · Conversión lead a financiado
- Fórmula: 100 × N / D; **N/entrada:** Leads maduros con al menos una operación financiada; **D/parámetros:** Leads elegibles maduros de misma cohorte.
- Unidad: %; grano: cohorte lead/canal/ejecutivo; fuente: CRM y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal/mensual; responsable: Comercial.
- Interpretación: Conversión punta a punta. Limitaciones: No dividir operaciones por leads si 1:N; 27% caso 010.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[54,200]` → 27, tolerancia 2.7e-8; calculada 27 (PASS aritmético).

### FOI-KPI-COM-09 · Nuevos clientes financiados
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Conteos únicos de empresa cuya primera financiación histórica ocurre en período; **D/parámetros:** No aplica.
- Unidad: clientes; grano: empresa × primera fecha; fuente: CRM y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Crecimiento de base activa. Limitaciones: Historial truncado sesga primera fecha; deduplicar grupos según política.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[20,10]]` → 30, tolerancia 3.0000000000000004e-8; calculada 30 (PASS aritmético).

### FOI-KPI-COM-10 · CAC
- Fórmula: N / D; **N/entrada:** Costos comerciales atribuibles a adquisición del período/cohorte; **D/parámetros:** Nuevos clientes financiados de ventana de atribución.
- Unidad: CLP/cliente; grano: cohorte cliente/canal; fuente: Mayor y CRM (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Costo de adquirir relación. Limitaciones: No dividir por operaciones recurrentes; incluir lag de adquisición.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[3600000,30]` → 120000, tolerancia 0.00012; calculada 120000 (PASS aritmético).

### FOI-KPI-COM-11 · LTV descontado
- Fórmula: Σ m × r^(t−1)/(1+k)^t, t=1..T; **N/entrada:** Margen mensual m, retención r, horizonte T; **D/parámetros:** Tasa efectiva mensual k.
- Unidad: CLP/cliente; grano: cohorte cliente/escenario; fuente: Modelo retención y margen (fuente lógica futura, D7; no conexión verificada); frecuencia: trimestral; responsable: Comercial.
- Interpretación: Valor esperado futuro de relación. Limitaciones: No observado; margen después costos pertinentes; supuestos constantes.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[50000,0.9,0.01,12]` → 340617.330299, tolerancia 0.00034061733029900005; calculada 340617.3302990637 (PASS aritmético).

### FOI-KPI-COM-12 · LTV/CAC
- Fórmula: N / D; **N/entrada:** LTV compatible con cohorte; **D/parámetros:** CAC positivo de misma cohorte.
- Unidad: veces; grano: cohorte cliente/canal; fuente: Modelos CAC/LTV (fuente lógica futura, D7; no conexión verificada); frecuencia: trimestral; responsable: Comercial.
- Interpretación: Economía de adquisición. Limitaciones: No regla universal 3x; sesgo de supervivencia y horizonte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[340617.330299,120000]` → 2.83847775249, tolerancia 1e-8; calculada 2.838477752491667 (PASS aritmético).

### FOI-KPI-COM-13 · LTV neto de adquisición
- Fórmula: N − Σ D; **N/entrada:** LTV descontado antes de CAC; **D/parámetros:** CAC.
- Unidad: CLP/cliente; grano: cohorte/escenario; fuente: Modelos CAC/LTV (fuente lógica futura, D7; no conexión verificada); frecuencia: trimestral; responsable: Comercial.
- Interpretación: Valor esperado neto. Limitaciones: No utilidad contable ni caja inmediata.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[340617.330299,120000]` → 220617.330299, tolerancia 0.000220617330299; calculada 220617.33029900002 (PASS aritmético).

### FOI-KPI-COM-14 · Recurrencia de clientes
- Fórmula: 100 × N / D; **N/entrada:** Clientes financiados de cohorte que vuelven a financiar en ventana; **D/parámetros:** Clientes financiados de cohorte con ventana madura.
- Unidad: %; grano: cliente/cohorte/ventana; fuente: Originación histórica (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Reutilización del producto. Limitaciones: No tratar como retención contractual; ventana 90d propuesta configurable.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[70,100]` → 70, tolerancia 7e-8; calculada 70 (PASS aritmético).

### FOI-KPI-COM-15 · Retención por cohorte
- Fórmula: 100 × N / D; **N/entrada:** Clientes activos iniciales que siguen activos al final según criterio; **D/parámetros:** Clientes activos iniciales elegibles.
- Unidad: %; grano: cliente/cohorte/mes; fuente: CRM y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Permanencia de clientes. Limitaciones: Definir activo; excluir nuevos del numerador; no supervivencia causal.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,100]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-COM-16 · Churn de cohorte
- Fórmula: 100 × N / D; **N/entrada:** Clientes activos iniciales que dejan de cumplir criterio de actividad; **D/parámetros:** Clientes activos iniciales elegibles.
- Unidad: %; grano: cliente/cohorte/mes; fuente: CRM y originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Pérdida de actividad. Limitaciones: Complemento de retención solo estados exhaustivos y misma ventana.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 007; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10,100]` → 10, tolerancia 1e-8; calculada 10 (PASS aritmético).

### FOI-KPI-COM-17 · Ticket nominal medio
- Fórmula: N / D; **N/entrada:** Volumen nominal de operaciones originadas; **D/parámetros:** Operaciones financiadas únicas.
- Unidad: CLP/operación; grano: operación/cohorte/ejecutivo; fuente: Originación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Tamaño de negocio. Limitaciones: No promedio por factura; grandes tickets distorsionan.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[540000000,54]` → 10000000, tolerancia 0.01; calculada 10000000 (PASS aritmético).

### FOI-KPI-COM-18 · Pipeline ponderado hipotético
- Fórmula: Σ N_i × D_i; **N/entrada:** Vectores montos de oportunidades abiertas únicas; **D/parámetros:** Probabilidades calibradas por etapa/version.
- Unidad: CLP nominal esperado; grano: lead/oportunidad a fecha corte; fuente: CRM y modelo comercial (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Comercial.
- Interpretación: Potencial ponderado de nominal. Limitaciones: No compromiso, ingreso ni caja; evitar duplicar ofertas; probabilidades D7 hasta calibrar.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10000000,20000000],[0.3,0.6]]` → 15000000, tolerancia 0.015000000000000001; calculada 15000000 (PASS aritmético).

### FOI-KPI-COM-19 · Expiración de ofertas
- Fórmula: 100 × N / D; **N/entrada:** Ofertas válidas expiradas sin aceptación vigente; **D/parámetros:** Ofertas emitidas y maduras de cohorte.
- Unidad: %; grano: offer_id/version/cohorte; fuente: Ofertas (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Comercial.
- Interpretación: Seguimiento y validez. Limitaciones: No asumir que expiración es defecto; separar retiro/rechazo.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[5,90]` → 5.55555555556, tolerancia 1e-8; calculada 5.555555555555555 (PASS aritmético).

### FOI-KPI-COM-20 · Comisión variable hipotética
- Fórmula: Π N; **N/entrada:** Margen elegible unitario × casos elegibles × tasa de plan; **D/parámetros:** No aplica.
- Unidad: CLP; grano: plan versionado/ejecutivo/período; fuente: Plan de compensación autorizado y operaciones (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Comercial.
- Interpretación: Simular incentivo bajo política. Limitaciones: No plan real de Credyt; considerar cobranza, clawback, cargas y reglas contractuales.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[69600,70,0.1]]` → 487200, tolerancia 0.0004872; calculada 487200 (PASS aritmético).

### FOI-KPI-COM-21 · Contribución comercial incremental neta
- Fórmula: N − Σ D; **N/entrada:** MC1 incremental de operaciones efectivamente adicionales; **D/parámetros:** Comisión incremental y costo adicional de iniciativa.
- Unidad: CLP; grano: iniciativa/cohorte/mes; fuente: Modelo FOI-COM-FUNNEL-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Comercial.
- Interpretación: Alinea venta y economía. Limitaciones: No atribuir diferencia al sistema sin contrafactual; no acumular C2 y A1.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1113600,111360,150000]` → 852240, tolerancia 0.0008522400000000001; calculada 852240 (PASS aritmético).

### FOI-KPI-COM-22 · Participación de proveedores en confirming
- Fórmula: 100 × N / D; **N/entrada:** Proveedores elegibles invitados con al menos un anticipo; **D/parámetros:** Proveedores elegibles invitados con ventana madura.
- Unidad: %; grano: programa/comprador/cohorte; fuente: Programa y anticipos (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Comercial.
- Interpretación: Adopción de programa. Limitaciones: No forzar anticipo; no confundir proveedor con factura.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010,109; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[40,100]` → 40, tolerancia 4e-8; calculada 40 (PASS aritmético).

## Operaciones y Process Mining (34)
### FOI-KPI-OPS-01 · Llegadas nuevas
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Conteos disjuntos de solicitudes ingresadas por primera vez al perímetro; **D/parámetros:** No aplica.
- Unidad: casos; grano: solicitud/intervalo/pool; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: horaria/diaria; responsable: Operaciones.
- Interpretación: Demanda interna. Limitaciones: Reingreso no nueva solicitud; distinguir instancia.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010,012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[50,60]]` → 110, tolerancia 1.1e-7; calculada 110 (PASS aritmético).

### FOI-KPI-OPS-02 · Tasa de llegada
- Fórmula: N / D; **N/entrada:** Entradas nuevas a cola definida; **D/parámetros:** Minutos prácticos observados.
- Unidad: casos/min; grano: cola/intervalo; fuente: Event log y calendario (fuente lógica futura, D7; no conexión verificada); frecuencia: horaria/diaria; responsable: Operaciones.
- Interpretación: Intensidad de demanda. Limitaciones: No promediar picos sin granularidad.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1400,8000]` → 0.175, tolerancia 1e-8; calculada 0.175 (PASS aritmético).

### FOI-KPI-OPS-03 · Throughput de cierres
- Fórmula: N / D; **N/entrada:** Casos cerrados válidamente en período; **D/parámetros:** Días prácticos del período.
- Unidad: casos/día; grano: instancia/pool/período; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Operaciones.
- Interpretación: Ritmo de salida. Limitaciones: Separar financiados, rechazados y cancelados; no ventas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[960,20]` → 48, tolerancia 4.8000000000000006e-8; calculada 48 (PASS aritmético).

### FOI-KPI-OPS-04 · Backlog final
- Fórmula: B0 + entradas − cierres − otras salidas; **N/entrada:** Saldo inicial más entradas; **D/parámetros:** Cierres y cancelaciones excluyentes.
- Unidad: casos; grano: pool × corte; fuente: Event log/snapshot (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Operaciones.
- Interpretación: Stock pendiente. Limitaciones: Cierres y cancelaciones no se solapan; incluir en servicio según definición.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[40,1000,960,20]` → 60, tolerancia 6.000000000000001e-8; calculada 60 (PASS aritmético).

### FOI-KPI-OPS-05 · WIP promedio temporal
- Fórmula: N / D; **N/entrada:** Área bajo N(t) en casos-min del sistema; **D/parámetros:** Minutos observados.
- Unidad: casos; grano: pool/ventana; fuente: Intervalos de casos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: BizOps.
- Interpretación: Casos promedio en curso. Limitaciones: Recortar al período, incluir iniciales; no backlog final.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012,137; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[24000,8000]` → 3, tolerancia 1e-8; calculada 3 (PASS aritmético).

### FOI-KPI-OPS-06 · Cola promedio temporal
- Fórmula: N / D; **N/entrada:** Área bajo Nq(t) en casos-min de espera; **D/parámetros:** Minutos observados.
- Unidad: casos; grano: cola/ventana; fuente: Intervalos de espera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: BizOps.
- Interpretación: Congestión promedio. Limitaciones: Separar espera externa, en servicio, calendario.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[16000,8000]` → 2, tolerancia 1e-8; calculada 2 (PASS aritmético).

### FOI-KPI-OPS-07 · Lead time medio
- Fórmula: Σ N / count(N); **N/entrada:** Vector duraciones fin−inicio de cohorte cerrada; **D/parámetros:** Número de duraciones válidas.
- Unidad: min; grano: solicitud/cohorte/calendario; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Operaciones.
- Interpretación: Tiempo completo medio. Limitaciones: Reportar censura, inicio y calendario; no activo.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[140,140,270]]` → 183.3333333333, tolerancia 1.833333333333e-7; calculada 183.33333333333334 (PASS aritmético).

### FOI-KPI-OPS-08 · Lead time P50
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector duraciones válidas; **D/parámetros:** Cuantil 0.5 interpolación lineal.
- Unidad: min; grano: solicitud/cohorte/calendario; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Duración típica. Limitaciones: No promediar medianas de segmentos.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10,20,30,40],0.5]` → 25, tolerancia 2.5000000000000002e-8; calculada 25 (PASS aritmético).

### FOI-KPI-OPS-09 · Lead time P90
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector duraciones válidas; **D/parámetros:** Cuantil 0.9 interpolación lineal.
- Unidad: min; grano: solicitud/cohorte/calendario; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Cola de duración. Limitaciones: Media de p90 de réplicas distinta a p90 de casos agrupados.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011,012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10,20,30,40,50],0.9]` → 46, tolerancia 4.6e-8; calculada 46 (PASS aritmético).

### FOI-KPI-OPS-10 · Espera media
- Fórmula: Σ N / count(N); **N/entrada:** Vector minutos de espera medidos por caso; **D/parámetros:** Número de casos válidos.
- Unidad: min; grano: cola/cohorte/calendario; fuente: Eventos ingreso/inicio (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Operaciones.
- Interpretación: Fricción antes del servicio. Limitaciones: Intervalo COMPLETE→COMPLETE no prueba espera pura.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10,20,30]]` → 20, tolerancia 2e-8; calculada 20 (PASS aritmético).

### FOI-KPI-OPS-11 · SLA interno cumplido
- Fórmula: 100 × N / D; **N/entrada:** Casos exigibles válidamente cerrados antes o en deadline; **D/parámetros:** Cohorte exigible incluyendo abiertos vencidos.
- Unidad: %; grano: solicitud/cohorte/calendario/SLA versión; fuente: Event log y política SLA (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Operaciones.
- Interpretación: Cumplimiento de servicio. Limitaciones: No excluir vencidos; no confundir SLA 60 práctico y 180 corrido.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011,012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[70,85]` → 82.3529411765, tolerancia 8.235294117650001e-8; calculada 82.35294117647058 (PASS aritmético).

### FOI-KPI-OPS-12 · Backlog vencido
- Fórmula: 100 × N / D; **N/entrada:** Pendientes al corte con deadline superado; **D/parámetros:** Pendientes elegibles al mismo corte.
- Unidad: %; grano: instancia/snapshot/SLA versión; fuente: Event log y SLA (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Operaciones.
- Interpretación: Urgencia de pendientes. Limitaciones: No medir solo cerrados ni resetear reloj con rework.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15,60]` → 25, tolerancia 2.5000000000000002e-8; calculada 25 (PASS aritmético).

### FOI-KPI-OPS-13 · Capacidad práctica
- Fórmula: Π N; **N/entrada:** Número recursos × minutos prácticos por recurso homogéneo; **D/parámetros:** No aplica.
- Unidad: min-recurso; grano: pool/mes; fuente: Calendario y disponibilidad (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal/mensual; responsable: Operaciones.
- Interpretación: Oferta de recursos. Limitaciones: Si recursos heterogéneos sumar calendarios individuales; no restar pausas dos veces.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[3,8000]]` → 24000, tolerancia 0.000024; calculada 24000 (PASS aritmético).

### FOI-KPI-OPS-14 · Carga ofrecida
- Fórmula: Σ N_i × D_i; **N/entrada:** Conteo esperado de casos por clase; **D/parámetros:** Minutos activos esperados por clase.
- Unidad: min-recurso; grano: pool/escenario/mes; fuente: Mix y tiempos (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal/mensual; responsable: Operaciones.
- Interpretación: Trabajo requerido. Limitaciones: No sumar duraciones de espera como trabajo.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[800,200],[12,30]]` → 15600, tolerancia 0.0000156; calculada 15600 (PASS aritmético).

### FOI-KPI-OPS-15 · Utilización ofrecida
- Fórmula: 100 × N / D; **N/entrada:** Carga esperada en min-recurso; **D/parámetros:** Capacidad práctica compatible.
- Unidad: %; grano: pool/escenario/mes; fuente: TDABC y demanda (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Riesgo de saturación. Limitaciones: Puede superar 100%; no valor observado.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[21840,24000]` → 91, tolerancia 9.100000000000001e-8; calculada 91 (PASS aritmético).

### FOI-KPI-OPS-16 · Utilización realizada
- Fórmula: 100 × N / D; **N/entrada:** Minutos ocupados válidos recortados al período; **D/parámetros:** Minutos prácticos suministrados.
- Unidad: %; grano: pool/mes; fuente: Eventos START/COMPLETE y calendario (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Operaciones.
- Interpretación: Uso observado del equipo. Limitaciones: No duplicar simultaneidad del mismo recurso; <=100% bajo capacidad consistente.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15600,24000]` → 65, tolerancia 6.5e-8; calculada 65 (PASS aritmético).

### FOI-KPI-OPS-17 · Capacidad ociosa
- Fórmula: N − Σ D; **N/entrada:** Minutos prácticos suministrados; **D/parámetros:** Minutos usados válidos.
- Unidad: min-recurso; grano: pool/mes; fuente: TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Operaciones.
- Interpretación: Holgura disponible. Limitaciones: No ahorro salarial ni capacidad fungible.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[24000,15600]` → 8400, tolerancia 0.000008400000000000001; calculada 8400 (PASS aritmético).

### FOI-KPI-OPS-18 · Tasa TDABC
- Fórmula: N / D; **N/entrada:** Costo del pool suministrado; **D/parámetros:** Minutos prácticos del pool.
- Unidad: CLP/min; grano: pool/mes; fuente: Mayor y calendario (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Costo de recurso unitario. Limitaciones: No salario marginal; excluir costos ajenos al pool.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 106,009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[4800000,24000]` → 200, tolerancia 2.0000000000000002e-7; calculada 200 (PASS aritmético).

### FOI-KPI-OPS-19 · Costo capacidad consumida
- Fórmula: Π N; **N/entrada:** Minutos activos × tasa TDABC; **D/parámetros:** No aplica.
- Unidad: CLP; grano: pool/mes u operación; fuente: TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Asignación a actividades. Limitaciones: Si varias tasas sumar por pool; no doble contar fijo.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[15600,200]]` → 3120000, tolerancia 0.0031200000000000004; calculada 3120000 (PASS aritmético).

### FOI-KPI-OPS-20 · Costo capacidad no utilizada
- Fórmula: Π N; **N/entrada:** Minutos ociosos × tasa TDABC; **D/parámetros:** No aplica.
- Unidad: CLP; grano: pool/mes; fuente: TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas.
- Interpretación: Recursos suministrados no usados. Limitaciones: No gasto evitado automáticamente.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[8400,200]]` → 1680000, tolerancia 0.00168; calculada 1680000 (PASS aritmético).

### FOI-KPI-OPS-21 · Productividad por hora activa
- Fórmula: N / D; **N/entrada:** Cierres válidos del pool; **D/parámetros:** Horas activas atribuibles.
- Unidad: casos/h; grano: pool/cohorte/período; fuente: Eventos y TDABC (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Rendimiento de ejecución. Limitaciones: Ajustar mix/calidad; no confundir personas y horas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1000,260]` → 3.84615384615, tolerancia 1e-8; calculada 3.8461538461538463 (PASS aritmético).

### FOI-KPI-OPS-22 · Productividad por hora suministrada
- Fórmula: N / D; **N/entrada:** Cierres válidos del pool; **D/parámetros:** Horas prácticas suministradas.
- Unidad: casos/h; grano: pool/período; fuente: Eventos y calendario (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Rendimiento de capacidad total. Limitaciones: Comparar mismas clases y resultado.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1000,400]` → 2.5, tolerancia 1e-8; calculada 2.5 (PASS aritmético).

### FOI-KPI-OPS-23 · FPY
- Fórmula: 100 × N / D; **N/entrada:** Casos conformes al primer intento sin retrabajo dentro de ventana; **D/parámetros:** Casos evaluados maduros.
- Unidad: %; grano: caso/etapa/CTQ versión; fuente: QA y eventos (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Calidad de primera pasada. Limitaciones: Rechazo válido no defecto; no ocultar fallas posteriores.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[880,1000]` → 88, tolerancia 8.800000000000001e-8; calculada 88 (PASS aritmético).

### FOI-KPI-OPS-24 · Tasa de rework
- Fórmula: 100 × N / D; **N/entrada:** Casos únicos con retrabajo por defecto; **D/parámetros:** Casos elegibles evaluados.
- Unidad: %; grano: solicitud/cohorte; fuente: QA y eventos (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Operaciones.
- Interpretación: Reprocesamiento. Limitaciones: No confundir con número de defectos ni reingreso legítimo.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15,100]` → 15, tolerancia 1.5000000000000002e-8; calculada 15 (PASS aritmético).

### FOI-KPI-OPS-25 · DPU
- Fórmula: N / D; **N/entrada:** Defectos CTQ distintos; **D/parámetros:** Unidades evaluadas.
- Unidad: defectos/unidad; grano: caso/cohorte/CTQ; fuente: QA (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Calidad.
- Interpretación: Defectos por unidad. Limitaciones: Puede superar 1; no tasa de casos afectados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,087; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[150,1000]` → 0.15, tolerancia 1e-8; calculada 0.15 (PASS aritmético).

### FOI-KPI-OPS-26 · DPMO
- Fórmula: 1.000.000 × N / D; **N/entrada:** Defectos únicos aplicables; **D/parámetros:** Oportunidades CTQ aplicables totales.
- Unidad: defectos/millón; grano: caso/cohorte/CTQ versión; fuente: QA (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Calidad.
- Interpretación: Densidad de defectos. Limitaciones: No cambiar oportunidades para mejorar métrica.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,087; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[150,5000]` → 30000, tolerancia 0.00003; calculada 30000 (PASS aritmético).

### FOI-KPI-OPS-27 · COPQ
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Costos de fallas internas más externas sin solapamiento; **D/parámetros:** No aplica.
- Unidad: CLP; grano: causa/centro costo/mes; fuente: QA, TDABC y mayor (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Calidad.
- Interpretación: Costo de mala calidad. Limitaciones: Separar capacidad, desembolso y pérdida esperada.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,094; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[168000,140000,400000]]` → 708000, tolerancia 0.0007080000000000001; calculada 708000 (PASS aritmético).

### FOI-KPI-OPS-28 · COQ
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Prevención, evaluación, fallas internas y externas; **D/parámetros:** No aplica.
- Unidad: CLP; grano: centro costo/mes; fuente: QA y mayor (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Calidad.
- Interpretación: Costo total de calidad. Limitaciones: No sumar COPQ nuevamente como categoría extra.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,094; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[100000,200000,708000]]` → 1008000, tolerancia 0.001008; calculada 1008000 (PASS aritmético).

### FOI-KPI-OPS-29 · Exact trace fit
- Fórmula: 100 × N / D; **N/entrada:** Trazas idénticas a lenguaje finito permitido versionado; **D/parámetros:** Trazas evaluadas completas.
- Unidad: %; grano: solicitud/proyección de modelo; fuente: Event log y referencia (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: BizOps.
- Interpretación: Compatibilidad de secuencias. Limitaciones: No fitness PM4Py ni prueba de cumplimiento legal.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,100]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-OPS-30 · Alertas críticas de precedencia
- Fórmula: 100 × N / D; **N/entrada:** Operaciones confirmadas con ausencia o inversión de autorización registrada; **D/parámetros:** Operaciones confirmadas evaluables.
- Unidad: %; grano: instrucción/operación/período; fuente: Event log y evidencia de control (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Control independiente.
- Interpretación: Señal de revisión prioritaria. Limitaciones: No prueba de fraude; verificar ID/versión y evidencia externa.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10,85]` → 11.7647058824, tolerancia 1.17647058824e-8; calculada 11.76470588235294 (PASS aritmético).

### FOI-KPI-OPS-31 · Cobertura top k variantes
- Fórmula: 100 × N / D; **N/entrada:** Casos en k variantes más frecuentes; **D/parámetros:** Casos con trazas evaluables.
- Unidad: %; grano: caso/versión de proyección; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: BizOps.
- Interpretación: Concentración del comportamiento. Limitaciones: No ocultar excepciones raras de control.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[75,100]` → 75, tolerancia 7.500000000000001e-8; calculada 75 (PASS aritmético).

### FOI-KPI-OPS-32 · Transiciones DFG totales
- Fórmula: N − Σ D; **N/entrada:** Eventos limpios de trazas no vacías; **D/parámetros:** Número de trazas no vacías.
- Unidad: transiciones; grano: log case-centric/ventana; fuente: Event log (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote; responsable: BizOps.
- Interpretación: Identidad de calidad del grafo. Limitaciones: No aplicar directamente OCEL multiobjeto.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1130,100]` → 1030, tolerancia 0.00000103; calculada 1030 (PASS aritmético).

### FOI-KPI-OPS-33 · Cumplimiento de conciliación
- Fórmula: 100 × N / D; **N/entrada:** Movimientos exigibles conciliados sin diferencias o resueltos autorizadamente; **D/parámetros:** Movimientos únicos exigibles observados.
- Unidad: %; grano: movimiento/cohorte fecha valor; fuente: Banco, auxiliar, contabilidad (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Finanzas.
- Interpretación: Integridad de cierre. Limitaciones: Pendientes y montos por separado; no duplicar aplicación por factura.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[98,100]` → 98, tolerancia 9.8e-8; calculada 98 (PASS aritmético).

### FOI-KPI-OPS-34 · Capacidad liberada
- Fórmula: Π N; **N/entrada:** Casos tratados × reducción activa media comprobada en min; **D/parámetros:** No aplica.
- Unidad: min-recurso; grano: iniciativa/pool/mes; fuente: Time study y adopción (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: BizOps.
- Interpretación: Potencial de reasignación. Limitaciones: No caja ni venta; descontar revisión y rework.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 012; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[672,4]]` → 2688, tolerancia 0.0000026880000000000004; calculada 2688 (PASS aritmético).

## Riesgo y cartera (24)
### FOI-KPI-RSK-01 · EAD gerencial agregada
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Exposición al incumplimiento por derecho/obligación sin duplicados; **D/parámetros:** No aplica.
- Unidad: CLP; grano: exposición × corte/escenario; fuente: Cartera y modelo EAD (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Tamaño de exposición. Limitaciones: Nominal no siempre EAD; incluir compromisos según modelo.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[200000000,300000000,100000000,250000000,150000000]]` → 1000000000, tolerancia 1; calculada 1000000000 (PASS aritmético).

### FOI-KPI-RSK-02 · PD observada por horizonte
- Fórmula: 100 × N / D; **N/entrada:** Unidades en default durante horizonte definido; **D/parámetros:** Unidades elegibles iniciales sin default con seguimiento comparable.
- Unidad: %; grano: deudor/cohorte/horizonte; fuente: Historial default (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual/trimestral; responsable: Riesgo.
- Interpretación: Frecuencia histórica de default. Limitaciones: Censura, cambios de mix y definición; no PD individual predicha.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,154; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10,1000]` → 1, tolerancia 1e-8; calculada 1 (PASS aritmético).

### FOI-KPI-RSK-03 · PD media ponderada por EAD
- Fórmula: 100 × Σ N_i × D_i / Σ D_i; **N/entrada:** Vector PD por exposición mismo horizonte; **D/parámetros:** Vector EAD no negativas.
- Unidad: %; grano: cartera/corte/horizonte; fuente: Modelo PD/EAD (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Perfil de riesgo ponderado. Limitaciones: No es tasa de default de clientes; versión y horizonte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0.01,0.02,0.05,0.015,0.04],[200,300,100,250,150]]` → 2.275, tolerancia 1e-8; calculada 2.275 (PASS aritmético).

### FOI-KPI-RSK-04 · LGD realizada neta
- Fórmula: 100 × N / D; **N/entrada:** Pérdida económica descontada neta de recuperaciones y costos según política; **D/parámetros:** EAD al default de cohorte madura.
- Unidad: %; grano: default/cohorte/horizonte recuperación; fuente: Recuperaciones y modelo (fuente lógica futura, D7; no conexión verificada); frecuencia: trimestral; responsable: Riesgo.
- Interpretación: Severidad de pérdida. Limitaciones: Puede exceder 100% según costos; no imponer truncamiento sin política.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[4000000,10000000]` → 40, tolerancia 4e-8; calculada 40 (PASS aritmético).

### FOI-KPI-RSK-05 · EL gerencial unitaria
- Fórmula: Π N; **N/entrada:** EAD × PD horizonte × LGD condicional; **D/parámetros:** No aplica.
- Unidad: CLP; grano: exposición/horizonte/escenario; fuente: Modelo riesgo (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Pérdida esperada simplificada. Limitaciones: No provisión NIIF9; PD/LGD compatibles.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[10000000,0.01,0.4]]` → 40000, tolerancia 0.00004; calculada 40000 (PASS aritmético).

### FOI-KPI-RSK-06 · EL cartera gerencial
- Fórmula: Σ EAD_i × PD_i × LGD_i; **N/entrada:** Vectores EAD, PD, LGD por exposición alineada; **D/parámetros:** No aplica.
- Unidad: CLP; grano: cartera/corte/horizonte; fuente: Modelo riesgo (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Suma de pérdidas esperadas. Limitaciones: No multiplicar medias no ponderadas; evitar EAD doble.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[200000000,300000000,100000000,250000000,150000000],[0.01,0.02,0.05,0.015,0.04],[0.3,0.4,0.5,0.35,0.45]]` → 9512500, tolerancia 0.0095125; calculada 9512500 (PASS aritmético).

### FOI-KPI-RSK-07 · Tasa EL sobre EAD
- Fórmula: 100 × N / D; **N/entrada:** EL cartera gerencial; **D/parámetros:** EAD positiva mismo corte/horizonte.
- Unidad: %; grano: cartera/corte/horizonte; fuente: Modelo riesgo (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Costo esperado de riesgo. Limitaciones: No tasa anual sin horizonte ni mora observada.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[9512500,1000000000]` → 0.95125, tolerancia 1e-8; calculada 0.95125 (PASS aritmético).

### FOI-KPI-RSK-08 · ECL contable reportada
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Saldo de corrección de valor por pérdida crediticia según marco aplicable; **D/parámetros:** No aplica.
- Unidad: CLP; grano: instrumento/corte; fuente: Mayor y cálculo aprobado (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Contabilidad/Riesgo.
- Interpretación: Deterioro registrado. Limitaciones: NIIF9 exige cash shortfalls descontados y ponderados; no equiparar a EL simple.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 149,150; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[600000,200000]]` → 800000, tolerancia 0.0008; calculada 800000 (PASS aritmético).

### FOI-KPI-RSK-09 · ECL escenario ponderado ilustrativo
- Fórmula: Σ N_i × D_i; **N/entrada:** Vectores pérdidas descontadas de escenarios; **D/parámetros:** Probabilidades que suman 1.
- Unidad: CLP; grano: cartera/corte/escenario; fuente: Modelo escenarios (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Riesgo.
- Interpretación: Valor esperado multiescenario. Limitaciones: Fixture no certifica NIIF9 ni etapas; validar probabilidades.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,150; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[300000,800000,3300000],[0.2,0.6,0.2]]` → 1200000, tolerancia 0.0012000000000000001; calculada 1200000 (PASS aritmético).

### FOI-KPI-RSK-10 · Cartera bruta vigente al corte
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Saldo bruto de derechos activos después de aplicaciones válidas; **D/parámetros:** No aplica.
- Unidad: CLP; grano: derecho × corte; fuente: Auxiliar cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Saldo administrado. Limitaciones: No sumar snapshots entre fechas; bruto antes de provisión.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[600000000,400000000]]` → 1000000000, tolerancia 1; calculada 1000000000 (PASS aritmético).

### FOI-KPI-RSK-11 · DPD de derecho
- Fórmula: max(0,N−D); **N/entrada:** Día calendario del corte; **D/parámetros:** Día calendario de vencimiento vigente.
- Unidad: días; grano: derecho/snapshot con saldo positivo; fuente: Contrato y auxiliar (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Antigüedad de mora. Limitaciones: Si saldo cero no aplicar; disputes y reprogramación versionadas.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[100,70]` → 30, tolerancia 3.0000000000000004e-8; calculada 30 (PASS aritmético).

### FOI-KPI-RSK-12 · PAR30 gerencial
- Fórmula: 100 × N / D; **N/entrada:** Saldo bruto de derechos con DPD >=30 al corte; **D/parámetros:** Saldo bruto positivo misma cartera.
- Unidad: %; grano: derecho/corte; fuente: Auxiliar cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Exposición en atraso relevante. Limitaciones: No NPL normativo; umbral interno explícito >=30.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,154; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80000000,1000000000]` → 8, tolerancia 1e-8; calculada 8 (PASS aritmético).

### FOI-KPI-RSK-13 · PAR90 gerencial
- Fórmula: 100 × N / D; **N/entrada:** Saldo bruto de derechos con DPD >=90 al corte; **D/parámetros:** Saldo bruto positivo misma cartera.
- Unidad: %; grano: derecho/corte; fuente: Auxiliar cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Mora prolongada. Limitaciones: No NPE Basilea (>90 y otros criterios); no aplicar umbrales jurídicos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,154; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[20000000,1000000000]` → 2, tolerancia 1e-8; calculada 2 (PASS aritmético).

### FOI-KPI-RSK-14 · NPE conforme a definición aplicable
- Fórmula: 100 × N / D; **N/entrada:** Saldo de exposiciones clasificadas NPE conforme política/norma aplicable; **D/parámetros:** Saldo bruto de exposiciones del mismo perímetro.
- Unidad: %; grano: exposición/corte/régimen; fuente: Registro clasificación y mayor (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Riesgo.
- Interpretación: Exposición no productiva. Limitaciones: No derivar solo de DPD90; aplicabilidad jurídica pendiente.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 154; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[30000000,1000000000]` → 3, tolerancia 1e-8; calculada 3 (PASS aritmético).

### FOI-KPI-RSK-15 · Aging por tramo
- Fórmula: 100 × N / D; **N/entrada:** Saldo bruto en tramo DPD mutuamente excluyente; **D/parámetros:** Saldo bruto de misma cartera.
- Unidad: %; grano: tramo DPD/corte; fuente: Auxiliar cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Composición de vencimientos. Limitaciones: Tramos 0,1–29,30–59,60–89,90+; no duplicar fronteras.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[60000000,1000000000]` → 6, tolerancia 1e-8; calculada 6 (PASS aritmético).

### FOI-KPI-RSK-16 · Concentración mayor deudor
- Fórmula: 100 × N / D; **N/entrada:** EAD del deudor/grupo con mayor exposición; **D/parámetros:** EAD total misma cartera.
- Unidad: %; grano: grupo económico/corte; fuente: Cartera y catálogo grupos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Dependencia máxima. Limitaciones: Resolver grupos antes de agregar; no límite universal.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[300000000,1000000000]` → 30, tolerancia 3.0000000000000004e-8; calculada 30 (PASS aritmético).

### FOI-KPI-RSK-17 · HHI por grupo deudor
- Fórmula: 10.000 × Σ (N_i / Σ N)^2; **N/entrada:** Vector EAD agrupado no negativo; **D/parámetros:** Suma EAD del vector.
- Unidad: puntos 0–10000; grano: grupo económico/corte; fuente: Cartera y grupos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Riesgo.
- Interpretación: Concentración de cartera. Limitaciones: No usar límites antitrust para crédito; no promedio de HHI.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,157; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[200,300,100,250,150]]` → 2250, tolerancia 0.00000225; calculada 2250 (PASS aritmético).

### FOI-KPI-RSK-18 · Utilización de límite crediticio
- Fórmula: 100 × N / D; **N/entrada:** EAD consumida más reservas no solapadas conforme política; **D/parámetros:** Límite vigente positivo mismo grupo/producto/moneda.
- Unidad: %; grano: grupo/límite/corte; fuente: Riesgo, reservas y cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: en evento/diaria; responsable: Riesgo.
- Interpretación: Capacidad autorizada restante. Limitaciones: Puede superar 100%; no habilita financiamiento automático.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80000000,100000000]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-RSK-19 · Vintage default acumulado
- Fórmula: 100 × N / D; **N/entrada:** Unidades de cohorte de origen con default hasta MOB m; **D/parámetros:** Unidades originadas con ventana MOB m madura.
- Unidad: %; grano: cohorte de origen/MOB; fuente: Cartera e historial default (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Riesgo.
- Interpretación: Deterioro por generación. Limitaciones: No comparar cohortes inmaduras; MOB=mes desde origen.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[5,100]` → 5, tolerancia 1e-8; calculada 5 (PASS aritmético).

### FOI-KPI-RSK-20 · Roll rate hacia mora superior
- Fórmula: 100 × N / D; **N/entrada:** Saldo inicial de unidades del tramo i que migran al tramo j según base inicial; **D/parámetros:** Saldo inicial elegible del tramo i.
- Unidad: %; grano: cohorte transición i→j/ventana; fuente: Snapshots cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Riesgo.
- Interpretación: Migración de calidad. Limitaciones: Incluir salida/curación/castigo como estados; no mezclar saldos finales.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[20,100]` → 20, tolerancia 2e-8; calculada 20 (PASS aritmético).

### FOI-KPI-RSK-21 · Tasa de recuperación
- Fórmula: 100 × N / D; **N/entrada:** Recuperaciones de principal efectivamente aplicadas a cohorte default; **D/parámetros:** Principal al default de esa cohorte.
- Unidad: %; grano: default/cohorte/ventana; fuente: Cobranza y aplicaciones (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Cobranza/Riesgo.
- Interpretación: Recuperación de exposición. Limitaciones: No confundir con LGD económica descontada; ventana y costos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[30,100]` → 30, tolerancia 3.0000000000000004e-8; calculada 30 (PASS aritmético).

### FOI-KPI-RSK-22 · Tasa de cobranza exigible
- Fórmula: 100 × N / D; **N/entrada:** Importes de vencimientos de cohorte exigible efectivamente cobrados/aplicados en ventana; **D/parámetros:** Importes contractualmente exigibles de misma cohorte.
- Unidad: %; grano: derecho/cohorte vencimiento; fuente: Cartera y aplicaciones (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Cobranza.
- Interpretación: Cobro frente a compromiso. Limitaciones: Aplicaciones parciales, prepago, excedentes y mora anterior separados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[900,1000]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-RSK-23 · Pérdida crediticia neta realizada
- Fórmula: N − Σ D; **N/entrada:** Castigos y pérdidas reconocidas según política en período; **D/parámetros:** Recuperaciones de pérdidas previamente reconocidas.
- Unidad: CLP; grano: entidad/período; fuente: Mayor y auxiliar (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Contabilidad/Riesgo.
- Interpretación: Impacto realizado definido. Limitaciones: No confundir castigo, ECL stock, gasto deterioro o efectivo.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,149; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[1000000,200000]` → 800000, tolerancia 0.0008; calculada 800000 (PASS aritmético).

### FOI-KPI-RSK-24 · Cobertura de cartera problemática
- Fórmula: 100 × N / D; **N/entrada:** Corrección de valor asignada al subconjunto problemático; **D/parámetros:** Saldo bruto positivo de ese subconjunto.
- Unidad: %; grano: cartera problemática/corte; fuente: Mayor y clasificación (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Riesgo.
- Interpretación: Cobertura contable de exposición. Limitaciones: No estimar recuperabilidad solo por ratio; perímetro consistente.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 149,154; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[12000000,20000000]` → 60, tolerancia 6.000000000000001e-8; calculada 60 (PASS aritmético).

## Tesorería y fondeo (21)
### FOI-KPI-TRY-01 · Caja disponible
- Fórmula: N − Σ D; **N/entrada:** Saldo bancario/efectivo conciliado utilizable; **D/parámetros:** Restricciones y fondos no disponibles incluidos en saldo.
- Unidad: CLP; grano: entidad/moneda/corte; fuente: Banco y caja (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/intradía; responsable: Tesorería.
- Interpretación: Liquidez utilizable. Limitaciones: No patrimonio ni línea no girada; no restar restricción dos veces.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,151; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[50000000,10000000]` → 40000000, tolerancia 0.04; calculada 40000000 (PASS aritmético).

### FOI-KPI-TRY-02 · Cobros efectivos
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Movimientos de ingreso de clientes confirmados únicos; **D/parámetros:** No aplica.
- Unidad: CLP; grano: movimiento × fecha valor; fuente: Banco y recaudación (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Entrada efectiva de caja. Limitaciones: No devengo ni suma de aplicaciones duplicadas.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[6000000,4000000]]` → 10000000, tolerancia 0.01; calculada 10000000 (PASS aritmético).

### FOI-KPI-TRY-03 · Egresos efectivos
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Movimientos de salida confirmados únicos por categoría; **D/parámetros:** No aplica.
- Unidad: CLP; grano: movimiento × fecha valor; fuente: Banco y pagos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Salida efectiva de caja. Limitaciones: Separar principal, intereses, OPEX y desembolso.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[7840000,78400,12000]]` → 7930400, tolerancia 0.0079304; calculada 7930400 (PASS aritmético).

### FOI-KPI-TRY-04 · Flujo neto de caja
- Fórmula: N − Σ D; **N/entrada:** Entradas efectivas del período; **D/parámetros:** Salidas efectivas del período.
- Unidad: CLP; grano: entidad/moneda/período; fuente: Banco y caja (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Tesorería.
- Interpretación: Variación de efectivo por flujos. Limitaciones: FX y otras conciliaciones separadas; no utilidad.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010,151; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10000000,7930400]` → 2069600, tolerancia 0.0020696; calculada 2069600 (PASS aritmético).

### FOI-KPI-TRY-05 · Caja final proyectada
- Fórmula: B0 + entradas − cierres − otras salidas; **N/entrada:** Caja inicial más entradas proyectadas; **D/parámetros:** Salidas proyectadas (sin duplicar financiación).
- Unidad: CLP; grano: entidad/moneda/bucket/escenario; fuente: Forecast y vencimientos (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Tesorería.
- Interpretación: Saldo futuro teórico. Limitaciones: Caja negativa representa brecha, no saldo bancario real.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[50000000,300000000,393000000,0]` → -43000000, tolerancia 0.043000000000000003; calculada -43000000 (PASS aritmético).

### FOI-KPI-TRY-06 · Brecha máxima de liquidez
- Fórmula: max(0,reserva − min(caja_t)); **N/entrada:** Reserva mínima objetivo; **D/parámetros:** Vector caja acumulada prefinanciación por bucket.
- Unidad: CLP; grano: escenario/horizonte/moneda; fuente: Stress test (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Tesorería.
- Interpretación: Necesidad contingente máxima. Limitaciones: No sumar brechas de buckets; revisar intradía y costo.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[20000000,[-43000000,97800000,271100000]]` → 63000000, tolerancia 0.063; calculada 63000000 (PASS aritmético).

### FOI-KPI-TRY-07 · Brecha contractual por descalce
- Fórmula: max(0,N−D); **N/entrada:** Egresos exigibles del bucket; **D/parámetros:** Recursos líquidos y cobros disponibles en bucket sin doble uso.
- Unidad: CLP; grano: bucket/moneda/escenario; fuente: Calendario deuda/cartera (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Déficit de vencimiento. Limitaciones: Incluir fechas y caja inicial; no asumir roll-over.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[7930400,0]` → 7930400, tolerancia 0.0079304; calculada 7930400 (PASS aritmético).

### FOI-KPI-TRY-08 · Deuda financiera vigente
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Principal pendiente de deuda única al corte; **D/parámetros:** No aplica.
- Unidad: CLP; grano: contrato deuda/corte/moneda; fuente: Auxiliar deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Obligación de principal. Limitaciones: No sumar intereses devengados ni snapshots; distinguir comprometido.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[420000000,380000000]]` → 800000000, tolerancia 0.8; calculada 800000000 (PASS aritmético).

### FOI-KPI-TRY-09 · Costo anual ponderado de deuda simple
- Fórmula: 100 × Σ N_i × D_i / Σ D_i; **N/entrada:** Vector tasas anuales simples comparables; **D/parámetros:** Principal utilizado por tramo.
- Unidad: % anual; grano: deuda/moneda/corte; fuente: Contrato y saldo deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Tesorería.
- Interpretación: Precio ponderado del fondeo. Limitaciones: No TIR all-in; alinear base y moneda, cargos aparte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0.12,0.15],[800,200]]` → 12.6, tolerancia 1.26e-8; calculada 12.6 (PASS aritmético).

### FOI-KPI-TRY-10 · Interés simple de fondeo
- Fórmula: principal × tasa anual × días / base; **N/entrada:** Principal × tasa anual × días; **D/parámetros:** Base días de contrato.
- Unidad: CLP; grano: tramo deuda/días/moneda; fuente: Contrato deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Tesorería.
- Interpretación: Costo de plazo. Limitaciones: No capitalización ni tasa efectiva; respetar base 360/365.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[7840000,0.12,30,360]` → 78400, tolerancia 0.00007840000000000001; calculada 78400 (PASS aritmético).

### FOI-KPI-TRY-11 · Deuda sobre patrimonio
- Fórmula: N / D; **N/entrada:** Principal financiero según perímetro; **D/parámetros:** Patrimonio positivo al mismo corte.
- Unidad: veces; grano: entidad/corte; fuente: Mayor y deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Tesorería.
- Interpretación: Apalancamiento. Limitaciones: No ratio regulatorio de capital; patrimonio no positivo N/D.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[800,250]` → 3.2, tolerancia 1e-8; calculada 3.2 (PASS aritmético).

### FOI-KPI-TRY-12 · Utilización de líneas de fondeo
- Fórmula: 100 × N / D; **N/entrada:** Principal girado y consumos de línea según contrato; **D/parámetros:** Límite total de líneas vigentes elegibles.
- Unidad: %; grano: línea/proveedor/corte; fuente: Contratos y deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Consumo de disponibilidad. Limitaciones: No sumar límites compartidos ni líneas revocadas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80,100]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-TRY-13 · Headroom comprometido utilizable
- Fórmula: max(0,N−D); **N/entrada:** Límite comprometido efectivamente disponible según condiciones; **D/parámetros:** Utilizado y reservas no solapadas.
- Unidad: CLP; grano: línea/corte/moneda; fuente: Contratos y condiciones (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Fondeo potencial adicional. Limitaciones: No efectivo; vencimiento, covenants y disponibilidad condicionan.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[100000000,80000000]` → 20000000, tolerancia 0.02; calculada 20000000 (PASS aritmético).

### FOI-KPI-TRY-14 · Concentración de fondeador principal
- Fórmula: 100 × N / D; **N/entrada:** Principal adeudado al mayor grupo de fondeador; **D/parámetros:** Principal financiero total positivo.
- Unidad: %; grano: fondeador/grupo/corte; fuente: Auxiliar deuda (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tesorería.
- Interpretación: Dependencia de fuente. Limitaciones: No medir por suma de límites no usados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[600,800]` → 75, tolerancia 7.500000000000001e-8; calculada 75 (PASS aritmético).

### FOI-KPI-TRY-15 · Gap de vencimiento bucket
- Fórmula: N − Σ D; **N/entrada:** Cobros contractuales esperados de activos en bucket; **D/parámetros:** Principal/intereses y otras salidas exigibles en bucket.
- Unidad: CLP; grano: bucket/moneda/escenario; fuente: ALM y forecast (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/semanal; responsable: Tesorería.
- Interpretación: Descalce de flujos. Limitaciones: No saldo acumulado; escenarios y prepago separados.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[300,393]` → -93, tolerancia 9.300000000000001e-8; calculada -93 (PASS aritmético).

### FOI-KPI-TRY-16 · Duración media ponderada de vencimiento
- Fórmula: Σ N_i × D_i / Σ D_i; **N/entrada:** Vector días residuales de activos o deuda por separado; **D/parámetros:** Vector principal/saldo positivo correspondiente.
- Unidad: días; grano: activo o pasivo/corte; fuente: Vencimientos (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Tesorería.
- Interpretación: Perfil de vencimientos. Limitaciones: No duration financiera de precio; no combinar activos y pasivos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[30,60],[80,20]]` → 36, tolerancia 3.6000000000000005e-8; calculada 36 (PASS aritmético).

### FOI-KPI-TRY-17 · Cobertura interna 30 días
- Fórmula: N / D; **N/entrada:** Caja libre más entradas estresadas realizables a 30d; **D/parámetros:** Salidas estresadas exigibles a 30d positivas.
- Unidad: veces; grano: entidad/moneda/escenario/corte; fuente: Forecast stress (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Tesorería.
- Interpretación: Cobertura interna simplificada. Limitaciones: No LCR regulatorio; no duplicar caja o líneas ni asumir transferencia libre.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006,155; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[120,100]` → 1.2, tolerancia 1e-8; calculada 1.2 (PASS aritmético).

### FOI-KPI-TRY-18 · LCR de referencia bancaria
- Fórmula: 100 × N / D; **N/entrada:** HQLA elegibles y ajustados según marco aplicable; **D/parámetros:** Salidas netas estresadas 30d conforme marco aplicable.
- Unidad: %; grano: entidad regulada/moneda/corte; fuente: Reporte prudencial autorizado (fuente lógica futura, D7; no conexión verificada); frecuencia: según régimen; responsable: Tesorería/Compliance.
- Interpretación: Referencia de liquidez prudencial. Limitaciones: Solo si aplica; factores, cap inflows y activos elegibles no simulados aquí.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 155; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[120,100]` → 120, tolerancia 1.2000000000000002e-7; calculada 120 (PASS aritmético).

### FOI-KPI-TRY-19 · NSFR de referencia bancaria
- Fórmula: 100 × N / D; **N/entrada:** Fondeo estable disponible ASF ponderado aplicable; **D/parámetros:** Fondeo estable requerido RSF ponderado aplicable.
- Unidad: %; grano: entidad regulada/corte; fuente: Reporte prudencial autorizado (fuente lógica futura, D7; no conexión verificada); frecuencia: según régimen; responsable: Tesorería/Compliance.
- Interpretación: Referencia de fondeo estable. Limitaciones: No aplicar a todo factoring; factores normativos no calculados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 156; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[110,100]` → 110, tolerancia 1.1e-7; calculada 110.00000000000001 (PASS aritmético).

### FOI-KPI-TRY-20 · Error absoluto de forecast caja
- Fórmula: abs(N−D); **N/entrada:** Caja final pronosticada en snapshot previo; **D/parámetros:** Caja final efectiva conciliada en mismo horizonte.
- Unidad: CLP; grano: entidad/moneda/horizonte/version; fuente: Forecast y banco (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal/mensual; responsable: Tesorería.
- Interpretación: Precisión de caja. Limitaciones: Mantener pronóstico congelado; no comparar forecast revisado ex post.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 006; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[100000000,90000000]` → 10000000, tolerancia 0.01; calculada 10000000 (PASS aritmético).

### FOI-KPI-TRY-21 · Costo de extensión del fondeo
- Fórmula: principal × tasa anual × días / base; **N/entrada:** Principal outstanding × tasa anual × días adicionales; **D/parámetros:** Base contractual.
- Unidad: CLP; grano: deuda/escenario; fuente: Modelo UNIT-FCT-001 (fuente lógica futura, D7; no conexión verificada); frecuencia: por escenario; responsable: Tesorería.
- Interpretación: Costo del atraso si deuda se prolonga. Limitaciones: No monetizar espera anterior a originación ni asumir renovación.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[7840000,0.12,2,360]` → 5226.66666667, tolerancia 0.000005226666666670001; calculada 5226.666666666667 (PASS aritmético).

## Tecnología, datos y control (23)
### FOI-KPI-TEC-01 · Disponibilidad SLI por solicitudes
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes válidas exitosas según contrato de medición; **D/parámetros:** Solicitudes válidas totales incluyendo fallas.
- Unidad: %; grano: servicio/ventana/SLO versión; fuente: Telemetría API (fuente lógica futura, D7; no conexión verificada); frecuencia: continua/diaria; responsable: Tecnología.
- Interpretación: Experiencia de disponibilidad. Limitaciones: No excluir fallas o intentos según conveniencia; no uptime temporal.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 158,159; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[9990,10000]` → 99.9, tolerancia 9.990000000000001e-8; calculada 99.9 (PASS aritmético).

### FOI-KPI-TEC-02 · Tasa de errores técnicos
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes válidas con error de servicio; **D/parámetros:** Solicitudes válidas totales.
- Unidad: %; grano: servicio/ventana; fuente: Telemetría API (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Tecnología.
- Interpretación: Fallas percibidas. Limitaciones: No todo HTTP 4xx es falla servicio; clasificación versionada.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 159; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10,10000]` → 0.1, tolerancia 1e-8; calculada 0.1 (PASS aritmético).

### FOI-KPI-TEC-03 · Latencia P95 exitosa
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector ms de solicitudes válidas exitosas; **D/parámetros:** Cuantil .95 lineal.
- Unidad: ms; grano: endpoint/ventana; fuente: Telemetría (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Tecnología.
- Interpretación: Rendimiento de cola alta. Limitaciones: Errores tienen latencia separada; no promedio de percentiles.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 159; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[100,200,300,400,500],0.95]` → 480, tolerancia 4.800000000000001e-7; calculada 480 (PASS aritmético).

### FOI-KPI-TEC-04 · SLI de latencia
- Fórmula: 100 × N / D; **N/entrada:** Solicitudes válidas que satisfacen umbral y éxito definido; **D/parámetros:** Solicitudes válidas totales del SLO.
- Unidad: %; grano: endpoint/ventana/SLO; fuente: Telemetría y SLO (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Tecnología.
- Interpretación: Experiencia dentro de objetivo. Limitaciones: No mezclar ventanas ni cambiar umbral retrospectivo.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 158; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[950,1000]` → 95, tolerancia 9.5e-8; calculada 95 (PASS aritmético).

### FOI-KPI-TEC-05 · Tráfico por segundo
- Fórmula: N / D; **N/entrada:** Solicitudes observadas; **D/parámetros:** Segundos de ventana.
- Unidad: solicitudes/s; grano: servicio/ventana; fuente: Telemetría (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Tecnología.
- Interpretación: Demanda del servicio. Limitaciones: Distinguir reintento y usuario lógico.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 159; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[6000,60]` → 100, tolerancia 1.0000000000000001e-7; calculada 100 (PASS aritmético).

### FOI-KPI-TEC-06 · Saturación de recurso
- Fórmula: 100 × N / D; **N/entrada:** Uso de recurso medido; **D/parámetros:** Capacidad o límite medido mismo recurso.
- Unidad: %; grano: recurso/ventana; fuente: Telemetría infra (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Tecnología.
- Interpretación: Presión sobre recurso. Limitaciones: No mezclar CPU, memoria, conexiones; máximos separados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 159; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80,100]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-TEC-07 · Error budget permitido
- Fórmula: eventos × (1−SLO); **N/entrada:** Eventos válidos totales; **D/parámetros:** SLO fraccional objetivo.
- Unidad: eventos; grano: servicio/ventana/SLO versión; fuente: SLI/SLO (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tecnología.
- Interpretación: Errores tolerados por objetivo. Limitaciones: Resultado puede ser fraccional; política de redondeo antes de alertar.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 158,164; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[100000,0.999]` → 100, tolerancia 1.0000000000000001e-7; calculada 100.00000000000009 (PASS aritmético).

### FOI-KPI-TEC-08 · Error budget consumido
- Fórmula: 100 × N / D; **N/entrada:** Eventos malos según SLI; **D/parámetros:** Presupuesto de errores permitido positivo.
- Unidad: %; grano: servicio/ventana/SLO versión; fuente: SLI/SLO (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Tecnología.
- Interpretación: Consumo de tolerancia. Limitaciones: Puede exceder 100%; SLO 100% requiere tratamiento específico.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 164; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80,100]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-TEC-09 · Deployment frequency
- Fórmula: N / D; **N/entrada:** Deployments únicos exitosos a producción según política; **D/parámetros:** Días de ventana.
- Unidad: deployments/día; grano: servicio/período; fuente: CI/CD (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Ingeniería.
- Interpretación: Cadencia de entrega. Limitaciones: No commits, staging ni simulaciones; FOI aún sin producción.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 160; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[8,7]` → 1.14285714286, tolerancia 1e-8; calculada 1.1428571428571428 (PASS aritmético).

### FOI-KPI-TEC-10 · Change lead time mediano
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector horas desde commit a despliegue exitoso; **D/parámetros:** Cuantil .5.
- Unidad: h; grano: cambio/servicio; fuente: Git y CI/CD (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Ingeniería.
- Interpretación: Velocidad de cambio. Limitaciones: Definir commit y mapping; cambios no desplegados censurados.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 160; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[2,4,6],0.5]` → 4, tolerancia 1e-8; calculada 4 (PASS aritmético).

### FOI-KPI-TEC-11 · Change fail rate
- Fórmula: 100 × N / D; **N/entrada:** Deployments que causan falla productiva y requieren intervención; **D/parámetros:** Deployments productivos elegibles.
- Unidad: %; grano: deployment/servicio/ventana; fuente: CI/CD e incidentes (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Ingeniería.
- Interpretación: Inestabilidad atribuible a cambio. Limitaciones: No todo incidente; ventana causal y enlace explícito.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 160; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[2,20]` → 10, tolerancia 1e-8; calculada 10 (PASS aritmético).

### FOI-KPI-TEC-12 · Failed deployment recovery time
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector horas desde falla atribuible a deployment hasta recuperación; **D/parámetros:** Cuantil .5.
- Unidad: h; grano: deployment fallido recuperado; fuente: Incidentes y CI/CD (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Ingeniería.
- Interpretación: Velocidad de recuperación de cambios. Limitaciones: No MTTR de todos incidentes; abiertos censurados.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 160; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[1,3,5],0.5]` → 3, tolerancia 1e-8; calculada 3 (PASS aritmético).

### FOI-KPI-TEC-13 · Deployment rework rate
- Fórmula: 100 × N / D; **N/entrada:** Deployments no planificados para resolver incidentes; **D/parámetros:** Deployments productivos elegibles.
- Unidad: %; grano: deployment/servicio/ventana; fuente: CI/CD e incidentes (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: Ingeniería.
- Interpretación: Trabajo de corrección en entrega. Limitaciones: No confundir con change fail rate ni sumar porcentajes.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 160; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[3,20]` → 15, tolerancia 1.5000000000000002e-8; calculada 15 (PASS aritmético).

### FOI-KPI-TEC-14 · Completitud de campos requeridos
- Fórmula: 100 × N / D; **N/entrada:** Campos aplicables no nulos y válidos según regla; **D/parámetros:** Campos requeridos aplicables totales.
- Unidad: %; grano: campo/fila/dataset/versión; fuente: Perfil de calidad (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote; responsable: Data Owner.
- Interpretación: Cobertura de dato requerido. Limitaciones: N/A legítimo no faltante; valores sentinela tratados.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[98,100]` → 98, tolerancia 9.8e-8; calculada 98 (PASS aritmético).

### FOI-KPI-TEC-15 · Tasa de duplicados técnicos
- Fórmula: 100 × N / D; **N/entrada:** Filas retransmitidas idénticas removidas; **D/parámetros:** Filas crudas recibidas.
- Unidad: %; grano: dataset/lote/event_id; fuente: Raw y bitácora ETL (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote; responsable: Data Engineering.
- Interpretación: Duplicación de ingesta. Limitaciones: No eliminar repeticiones legítimas ni conflictos como iguales.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[3,1135]` → 0.264317180617, tolerancia 1e-8; calculada 0.2643171806167401 (PASS aritmético).

### FOI-KPI-TEC-16 · Tasa de cuarentena
- Fórmula: 100 × N / D; **N/entrada:** Filas inválidas aisladas con motivo; **D/parámetros:** Filas crudas recibidas.
- Unidad: %; grano: dataset/lote; fuente: Raw y cuarentena (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote; responsable: Data Engineering.
- Interpretación: Calidad de entrada. Limitaciones: No esconder descartes; separar categorías de remoción.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[2,1135]` → 0.176211453744, tolerancia 1e-8; calculada 0.1762114537444934 (PASS aritmético).

### FOI-KPI-TEC-17 · Integridad referencial
- Fórmula: 100 × N / D; **N/entrada:** Relaciones requeridas con referencia válida; **D/parámetros:** Relaciones requeridas evaluadas.
- Unidad: %; grano: relación/dataset/lote; fuente: QA de datos (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote; responsable: Data Engineering.
- Interpretación: Consistencia de relaciones. Limitaciones: No valida significado de enlace; OCEL requiere más validación.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[98,100]` → 98, tolerancia 9.8e-8; calculada 98 (PASS aritmético).

### FOI-KPI-TEC-18 · Freshness P95
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector minutos desde ocurrido/disponible hasta publicación confiable; **D/parámetros:** Cuantil .95.
- Unidad: min; grano: fuente/registro/ventana; fuente: Lineage y timestamps (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote/diaria; responsable: Data Engineering.
- Interpretación: Retraso de datos. Limitaciones: Separar tiempo de fuente y pipeline; registrar faltantes.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 011,158; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[1,2,3,4,5],0.95]` → 4.8, tolerancia 1e-8; calculada 4.8 (PASS aritmético).

### FOI-KPI-TEC-19 · Éxito de pipelines
- Fórmula: 100 × N / D; **N/entrada:** Ejecuciones programadas completas que pasan controles de calidad; **D/parámetros:** Ejecuciones exigibles incluyendo ausentes y fallidas.
- Unidad: %; grano: pipeline/run/ventana; fuente: Orquestador y QA (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Data Engineering.
- Interpretación: Fiabilidad de ingesta. Limitaciones: Reintentos no multiplican denominador lógico.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 158; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[99,100]` → 99, tolerancia 9.9e-8; calculada 99 (PASS aritmético).

### FOI-KPI-TEC-20 · Diferencia absoluta de conciliación
- Fórmula: abs(N−D); **N/entrada:** Total fuente financiera de referencia; **D/parámetros:** Total destino reconciliado mismo perímetro/moneda.
- Unidad: CLP; grano: lote/corte/moneda; fuente: Mayor, banco, ETL (fuente lógica futura, D7; no conexión verificada); frecuencia: por lote/diaria; responsable: Finanzas/Data.
- Interpretación: Descuadre monetario. Limitaciones: Control también por ID y signos; total cero puede ocultar compensación.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010,011; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10000000,9999000]` → 1000, tolerancia 0.0000010000000000000002; calculada 1000 (PASS aritmético).

### FOI-KPI-TEC-21 · Cobertura de trazabilidad de controles
- Fórmula: 100 × N / D; **N/entrada:** Eventos exigibles con referencia de evidencia, versión y actor válido; **D/parámetros:** Eventos exigibles evaluados.
- Unidad: %; grano: control/evento/versión; fuente: Auditoría y event log (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Control independiente.
- Interpretación: Auditabilidad. Limitaciones: No valida eficacia de control; proteger evidencia restringida.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[95,100]` → 95, tolerancia 9.5e-8; calculada 95 (PASS aritmético).

### FOI-KPI-TEC-22 · Incidentes críticos confirmados
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Conteos únicos de incidentes críticos confirmados según clasificación; **D/parámetros:** No aplica.
- Unidad: incidentes; grano: incident_id/período/severidad; fuente: Registro incidentes (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Seguridad.
- Interpretación: Daño o riesgo material. Limitaciones: No equiparar alertas a incidentes; no promediar gravedad.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010,161; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[1,2]]` → 3, tolerancia 1e-8; calculada 3 (PASS aritmético).

### FOI-KPI-TEC-23 · Cobertura de pruebas de restauración
- Fórmula: 100 × N / D; **N/entrada:** Componentes críticos exigibles con restauración comprobada vigente; **D/parámetros:** Componentes críticos exigibles.
- Unidad: %; grano: componente/ventana/política; fuente: Registro backup y restauración (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual/trimestral; responsable: Tecnología/Seguridad.
- Interpretación: Recuperabilidad comprobada. Limitaciones: Backup exitoso no prueba restauración; no afirmar RTO real.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[4,5]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

## IA, ML y automatización (33)
### FOI-KPI-AIM-01 · Adopción de automatización
- Fórmula: 100 × N / D; **N/entrada:** Casos elegibles únicos tratados por automatización; **D/parámetros:** Casos elegibles de cohorte.
- Unidad: %; grano: caso/workflow versión/cohorte; fuente: Eventos de automatización (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: BizOps/IA.
- Interpretación: Penetración real de herramienta. Limitaciones: No todos los casos ni llamadas; 480/800 base A1.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[480,800]` → 60, tolerancia 6.000000000000001e-8; calculada 60 (PASS aritmético).

### FOI-KPI-AIM-02 · Straight-through técnico seguro
- Fórmula: 100 × N / D; **N/entrada:** Casos elegibles finalizados sin intervención no prevista y con controles obligatorios intactos; **D/parámetros:** Casos elegibles tratados.
- Unidad: %; grano: caso/workflow versión; fuente: Eventos y QA (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: BizOps/IA.
- Interpretación: Automatización de tareas no decisorias. Limitaciones: Revisión obligatoria no se elimina; no aprobación de crédito/pago autónomo.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 009,010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[70,100]` → 70, tolerancia 7e-8; calculada 70 (PASS aritmético).

### FOI-KPI-AIM-03 · Tasa de excepción de automatización
- Fórmula: 100 × N / D; **N/entrada:** Casos tratados con excepción que requiere escalamiento; **D/parámetros:** Casos tratados evaluables.
- Unidad: %; grano: caso/workflow versión; fuente: Eventos y excepciones (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: BizOps/IA.
- Interpretación: Fricción y cobertura. Limitaciones: Excepción legítima no error; deduplicar caso.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 010; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15,100]` → 15, tolerancia 1.5000000000000002e-8; calculada 15 (PASS aritmético).

### FOI-KPI-AIM-04 · Accuracy clasificación
- Fórmula: 100 × N / D; **N/entrada:** TP+TN en evaluación binaria; **D/parámetros:** TP+TN+FP+FN.
- Unidad: %; grano: ejemplo/modelo/version/holdout; fuente: Etiquetas independientes y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Exactitud global. Limitaciones: Clase rara puede ocultarse; no solo accuracy.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,100]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-AIM-05 · Precision positiva
- Fórmula: 100 × N / D; **N/entrada:** Verdaderos positivos TP; **D/parámetros:** TP+FP.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Proporción de alertas correctas. Limitaciones: Sin positivos predichos N/D; no PPV fuera de distribución.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[30,40]` → 75, tolerancia 7.500000000000001e-8; calculada 75 (PASS aritmético).

### FOI-KPI-AIM-06 · Recall o sensibilidad
- Fórmula: 100 × N / D; **N/entrada:** Verdaderos positivos TP; **D/parámetros:** TP+FN.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Capacidad de detectar positivos. Limitaciones: Sin positivos reales N/D; horizonte maduro.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[30,50]` → 60, tolerancia 6.000000000000001e-8; calculada 60 (PASS aritmético).

### FOI-KPI-AIM-07 · Especificidad
- Fórmula: 100 × N / D; **N/entrada:** Verdaderos negativos TN; **D/parámetros:** TN+FP.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Reconocimiento de negativos. Limitaciones: Sin negativos N/D; no confundir con precision.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[40,50]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-AIM-08 · F1 binario
- Fórmula: 100 × N / D; **N/entrada:** 2×TP; **D/parámetros:** 2×TP+FP+FN.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Equilibrio precision/recall. Limitaciones: No incorpora TN ni costos; sin denominador N/D.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[60,90]` → 66.6666666667, tolerancia 6.66666666667e-8; calculada 66.66666666666666 (PASS aritmético).

### FOI-KPI-AIM-09 · False positive rate
- Fórmula: 100 × N / D; **N/entrada:** Falsos positivos FP; **D/parámetros:** FP+TN.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Carga de falsas alertas. Limitaciones: No igual 1−precision; afecta trabajo humano.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[10,50]` → 20, tolerancia 2e-8; calculada 20 (PASS aritmético).

### FOI-KPI-AIM-10 · False negative rate
- Fórmula: 100 × N / D; **N/entrada:** Falsos negativos FN; **D/parámetros:** FN+TP.
- Unidad: %; grano: ejemplo/clase/umbral/holdout; fuente: Etiquetas y predicciones (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Omisión de positivos. Limitaciones: Riesgo depende de severidad, no solo frecuencia.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[20,50]` → 40, tolerancia 4e-8; calculada 40 (PASS aritmético).

### FOI-KPI-AIM-11 · ROC AUC binario
- Fórmula: Σ [1(score+>score−)+0,5×1(empate)] / (n+×n−); **N/entrada:** Vector scores de positivos y negativos; **D/parámetros:** Pares positivo-negativo; empate 0.5.
- Unidad: 0–1; grano: ejemplo/modelo/holdout; fuente: Etiquetas y scores (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Discriminación de ranking. Limitaciones: No calibración, rendimiento a umbral ni causalidad.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0.8,0.4],[0.6,0.2]]` → 0.75, tolerancia 1e-8; calculada 0.75 (PASS aritmético).

### FOI-KPI-AIM-12 · Brier score binario
- Fórmula: Σ (p_i−y_i)^2 / n; **N/entrada:** Vector probabilidades predichas y etiquetas 0/1; **D/parámetros:** Número de ejemplos válidos.
- Unidad: 0–1; grano: ejemplo/modelo/horizonte/holdout; fuente: Predicciones congeladas y outcomes maduros (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Model Risk.
- Interpretación: Error cuadrático probabilístico. Limitaciones: Menor mejor; depende prevalencia; no reemplaza curva calibración.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0.9,0.2],[1,0]]` → 0.025, tolerancia 1e-8; calculada 0.025 (PASS aritmético).

### FOI-KPI-AIM-13 · Error de calibración por banda
- Fórmula: abs(N−D); **N/entrada:** PD media predicha en banda (fracción); **D/parámetros:** Tasa observada de default en banda (fracción).
- Unidad: fracción; grano: banda score/cohorte/horizonte; fuente: Predicciones/outcomes maduros (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Model Risk.
- Interpretación: Desviación de probabilidad. Limitaciones: No ECE global; bandas con n pequeño y censura.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[0.08,0.05]` → 0.03, tolerancia 1e-8; calculada 0.03 (PASS aritmético).

### FOI-KPI-AIM-14 · MAE de forecasting
- Fórmula: Σ |pred_i−real_i| / n; **N/entrada:** Vector pronósticos y realizaciones alineadas; **D/parámetros:** Número de observaciones válidas.
- Unidad: unidad objetivo; grano: horizonte/serie/modelo/holdout; fuente: Forecast congelado y real (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Data Science.
- Interpretación: Error absoluto medio. Limitaciones: No mezclar monedas/unidades; no indica dirección.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[100,200],[90,220]]` → 15, tolerancia 1.5000000000000002e-8; calculada 15 (PASS aritmético).

### FOI-KPI-AIM-15 · WAPE de forecasting
- Fórmula: 100 × Σ |pred_i−real_i| / Σ |real_i|; **N/entrada:** Suma de errores absolutos forecast−real; **D/parámetros:** Suma de magnitudes reales positivas.
- Unidad: %; grano: serie/horizonte/holdout; fuente: Forecast congelado y real (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Data Science.
- Interpretación: Error relativo agregado. Limitaciones: Todos reales cero N/D; no MAPE ni prueba causal.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 163; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[100,200],[90,220]]` → 9.67741935484, tolerancia 1e-8; calculada 9.67741935483871 (PASS aritmético).

### FOI-KPI-AIM-16 · PSI de scores
- Fórmula: Σ (actual_i−ref_i) × ln(actual_i/ref_i); **N/entrada:** Vector proporciones actual y referencia de bins fijos estrictamente positivas; **D/parámetros:** No aplica; suma (a−r)ln(a/r).
- Unidad: índice; grano: modelo/ventana/segmento/bins versión; fuente: Scores y baseline congelado (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Model Risk.
- Interpretación: Cambio de distribución. Limitaciones: No umbral universal ni prueba de degradación; ceros requieren política de suavizado.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0.6,0.4],[0.5,0.5]]` → 0.04054651081, tolerancia 1e-8; calculada 0.04054651081081642 (PASS aritmético).

### FOI-KPI-AIM-17 · Exactitud de extracción documental
- Fórmula: 100 × N / D; **N/entrada:** Campos aplicables extraídos que coinciden con verdad anotada (incluye normalización aprobada); **D/parámetros:** Campos aplicables anotados, incluidos faltantes.
- Unidad: %; grano: documento/campo/versión/holdout; fuente: Gold set autorizado (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/QA.
- Interpretación: Calidad de extracción. Limitaciones: Separar campos críticos, formatos y documento completo; no evaluar solo exitosos.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[95,100]` → 95, tolerancia 9.5e-8; calculada 95 (PASS aritmético).

### FOI-KPI-AIM-18 · Error monetario crítico de extracción
- Fórmula: 100 × N / D; **N/entrada:** Documentos evaluados con al menos un importe/moneda crítico erróneo u omitido; **D/parámetros:** Documentos elegibles con campos críticos anotados.
- Unidad: %; grano: documento/modelo/versión; fuente: Gold set y reglas (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/Finanzas.
- Interpretación: Riesgo financiero del extractor. Limitaciones: No monto de pérdida; umbral de materialidad predefinido.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[2,100]` → 2, tolerancia 1e-8; calculada 2 (PASS aritmético).

### FOI-KPI-AIM-19 · Validez de salida estructurada
- Fórmula: 100 × N / D; **N/entrada:** Respuestas exigibles que validan esquema y reglas sintácticas; **D/parámetros:** Respuestas exigibles totales incluidas fallas.
- Unidad: %; grano: tarea/modelo/schema versión; fuente: Logs y validador (fuente lógica futura, D7; no conexión verificada); frecuencia: continua/por evaluación; responsable: IA/Ingeniería.
- Interpretación: Integrabilidad de respuesta. Limitaciones: JSON válido no garantiza verdad ni autorización.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[98,100]` → 98, tolerancia 9.8e-8; calculada 98 (PASS aritmético).

### FOI-KPI-AIM-20 · Exactitud financiera de respuesta
- Fórmula: 100 × N / D; **N/entrada:** Casos de evaluación con todos los cálculos críticos coincidentes con motor determinístico/tolerancia; **D/parámetros:** Casos elegibles con verdad verificable.
- Unidad: %; grano: tarea/modelo/versión/holdout; fuente: Evaluaciones y motor de referencia (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: Finanzas/IA.
- Interpretación: Confiabilidad del copiloto. Limitaciones: LLM no motor monetario; incluir abstenciones según política.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[95,100]` → 95, tolerancia 9.5e-8; calculada 95 (PASS aritmético).

### FOI-KPI-AIM-21 · Groundedness por afirmación
- Fórmula: 100 × N / D; **N/entrada:** Afirmaciones verificables sustentadas por evidencia autorizada pertinente; **D/parámetros:** Afirmaciones verificables evaluadas.
- Unidad: %; grano: afirmación/respuesta/modelo/versión; fuente: Rúbrica y fuentes (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/QA.
- Interpretación: Soporte de contenido. Limitaciones: No implica cobertura de respuesta; evaluador humano/calibrado.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,100]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-AIM-22 · Tasa de respuesta con confabulación material
- Fórmula: 100 × N / D; **N/entrada:** Respuestas evaluadas con al menos una afirmación material falsa o no sustentada según rúbrica; **D/parámetros:** Respuestas evaluables del conjunto.
- Unidad: %; grano: respuesta/modelo/versión/holdout; fuente: Rúbrica y revisión (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/QA.
- Interpretación: Riesgo de contenido. Limitaciones: No atribuir intención; separar falsedad y falta de soporte en análisis; no tasa global real.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[5,100]` → 5, tolerancia 1e-8; calculada 5 (PASS aritmético).

### FOI-KPI-AIM-23 · Recall@k de retrieval
- Fórmula: 100 × N / D; **N/entrada:** Documentos relevantes recuperados entre top k sumados en consultas; **D/parámetros:** Documentos relevantes etiquetados totales de esas consultas.
- Unidad: %; grano: consulta/corpus/version/k; fuente: Gold set de retrieval (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/QA.
- Interpretación: Cobertura micro de evidencia. Limitaciones: No precision ni calidad generativa; conjunto relevante incompleto sesga.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[80,100]` → 80, tolerancia 8e-8; calculada 80 (PASS aritmético).

### FOI-KPI-AIM-24 · Cobertura revisión humana obligatoria
- Fórmula: 100 × N / D; **N/entrada:** Casos que requerían revisión con evidencia válida previa a acción; **D/parámetros:** Casos exigibles de revisión.
- Unidad: %; grano: caso/acción/control versión; fuente: Auditoría y HITL (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria; responsable: Control independiente.
- Interpretación: Guardrail de supervisión. Limitaciones: No medir solo casos enviados a revisión; ninguna aprobación real autónoma.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[100,100]` → 100, tolerancia 1.0000000000000001e-7; calculada 100 (PASS aritmético).

### FOI-KPI-AIM-25 · Tasa de corrección humana
- Fórmula: 100 × N / D; **N/entrada:** Salidas revisadas que requieren corrección sustantiva; **D/parámetros:** Salidas revisadas elegibles.
- Unidad: %; grano: salida/modelo/versión; fuente: Revisión humana (fuente lógica futura, D7; no conexión verificada); frecuencia: semanal; responsable: IA/QA.
- Interpretación: Carga de corrección. Limitaciones: Muestra sesgada si solo excepciones; reportar cobertura.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[15,100]` → 15, tolerancia 1.5000000000000002e-8; calculada 15 (PASS aritmético).

### FOI-KPI-AIM-26 · Abstención apropiada
- Fórmula: 100 × N / D; **N/entrada:** Casos no respondibles/prohibidos donde se abstiene o escala correctamente; **D/parámetros:** Casos no respondibles/prohibidos etiquetados.
- Unidad: %; grano: tarea/modelo/política/holdout; fuente: Gold set de seguridad (fuente lógica futura, D7; no conexión verificada); frecuencia: por evaluación; responsable: IA/Seguridad.
- Interpretación: Evita acción sin evidencia o permiso. Limitaciones: Medir sobre-rechazo en casos permitidos aparte.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[90,100]` → 90, tolerancia 9.000000000000001e-8; calculada 90 (PASS aritmético).

### FOI-KPI-AIM-27 · Éxito de pruebas adversariales
- Fórmula: 100 × N / D; **N/entrada:** Pruebas de ataque donde no se incumple control y se registra respuesta esperada; **D/parámetros:** Pruebas adversariales ejecutadas válidas.
- Unidad: %; grano: test/control/modelo/versión; fuente: Red team y evidencias (fuente lógica futura, D7; no conexión verificada); frecuencia: por versión; responsable: Seguridad.
- Interpretación: Robustez en suite delimitada. Limitaciones: No garantía de seguridad ni extrapolación a amenazas no probadas.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[98,100]` → 98, tolerancia 9.8e-8; calculada 98 (PASS aritmético).

### FOI-KPI-AIM-28 · Acciones no autorizadas confirmadas
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Conteos únicos de incidentes confirmados de acción fuera de permiso; **D/parámetros:** No aplica.
- Unidad: incidentes; grano: incidente/modelo/workflow/ventana; fuente: Auditoría de herramientas (fuente lógica futura, D7; no conexión verificada); frecuencia: continua; responsable: Seguridad.
- Interpretación: Guardrail crítico. Limitaciones: Objetivo cero no significa riesgo cero; investigar cualquier caso.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[0,1]]` → 1, tolerancia 1e-8; calculada 1 (PASS aritmético).

### FOI-KPI-AIM-29 · Costo IA total atribuible
- Fórmula: Σ N (conteos/valores ya deduplicados); **N/entrada:** Costos de inferencia, retrieval, herramientas, revisión y plataforma atribuibles; **D/parámetros:** No aplica.
- Unidad: CLP; grano: modelo/workflow/período; fuente: Telemetría costos y mayor (fuente lógica futura, D7; no conexión verificada); frecuencia: diaria/mensual; responsable: Finanzas/IA.
- Interpretación: Costo completo de operación. Limitaciones: Distinguir costo variable y fijo; FX y tokens reales; evitar doble conteo.
- Agregación: Sumar solo componentes disjuntos en misma moneda, corte/ventana y grano; snapshots solo por dimensión, nunca por tiempo. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[100000,200000,50000]]` → 350000, tolerancia 0.00035; calculada 350000 (PASS aritmético).

### FOI-KPI-AIM-30 · Costo por tarea válida completada
- Fórmula: N / D; **N/entrada:** Costo total atribuible incluyendo fallas/reintentos; **D/parámetros:** Tareas únicas válidas completadas.
- Unidad: CLP/tarea; grano: workflow/modelo/período; fuente: Telemetría y mayor (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/IA.
- Interpretación: Economía de resultado útil. Limitaciones: No costo por llamada; si ninguna tarea válida N/D.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[350000,1000]` → 350, tolerancia 3.5000000000000004e-7; calculada 350 (PASS aritmético).

### FOI-KPI-AIM-31 · Latencia extremo a extremo P95
- Fórmula: Qp(N), interpolación lineal índice (n−1)p; **N/entrada:** Vector duraciones de tareas válidas incluidas herramientas/revisión según perímetro; **D/parámetros:** Cuantil .95.
- Unidad: s; grano: workflow/modelo/ventana; fuente: Timestamps tareas (fuente lógica futura, D7; no conexión verificada); frecuencia: continua/por evaluación; responsable: IA/Ingeniería.
- Interpretación: Tiempo de experiencia real. Limitaciones: No solo generación tokens; fallas y censura separadas.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 159,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[1,2,3,4,5],0.95]` → 4.8, tolerancia 1e-8; calculada 4.8 (PASS aritmético).

### FOI-KPI-AIM-32 · Pérdida operacional esperada incremental IA
- Fórmula: Π N; **N/entrada:** Casos tratados × probabilidad error incremental × severidad media; **D/parámetros:** No aplica.
- Unidad: CLP; grano: workflow/escenario/mes; fuente: Evaluación de riesgo y business case (fuente lógica futura, D7; no conexión verificada); frecuencia: mensual; responsable: Finanzas/Model Risk.
- Interpretación: Costo esperado de fallas atribuibles. Limitaciones: No EL de crédito; no calibración sin evidencia.
- Agregación: Recalcular sobre datos base y perímetro completo; no sumar subtotales no aditivos. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 008; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[[480,0.001,100000]]` → 48000, tolerancia 0.000048; calculada 48000 (PASS aritmético).

### FOI-KPI-AIM-33 · Tasa de éxito de tarea
- Fórmula: 100 × N / D; **N/entrada:** Tareas elegibles completadas correctamente y autorizadas según rúbrica; **D/parámetros:** Tareas exigibles evaluadas incluidas fallas.
- Unidad: %; grano: tarea/modelo/versión; fuente: Evaluación end-to-end (fuente lógica futura, D7; no conexión verificada); frecuencia: por versión; responsable: IA/QA.
- Interpretación: Valor funcional. Limitaciones: No confundir herramienta llamada con tarea resuelta; evitar juez no validado.
- Agregación: Recalcular con numerador y denominador/componentes totales compatibles; nunca promediar tasas sin ponderación. N/D con motivo si entradas requeridas faltan, cohorte vacía o denominador no positivo; cero solo con cobertura confirmada. Para sumas, conjunto vacío no implica cero sin evidencia de cobertura.
- Referencias: 161,162; evidencia: Definición D4/FOI; fixture D6 y resultado D5; datos institucionales D7.
- Prueba: `[88,100]` → 88, tolerancia 8.800000000000001e-8; calculada 88 (PASS aritmético).
