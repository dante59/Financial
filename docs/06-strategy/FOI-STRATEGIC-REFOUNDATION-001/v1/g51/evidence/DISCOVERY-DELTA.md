# H-CREDYT-03b.1 — competencia, precio y antecedentes de riesgo

**Responsable:** PE-00 · **Consulta:** 2026-12-07, America/Santiago.  
**Unidad:** SR001-G51-001 · **Modo:** investigación pública focalizada y especificación documental.  
**Origen:** aclaración del propietario durante la preparación del nuevo contrato G51, [registrada y releída en el maestro](https://github.com/dante59/Financial/issues/1#issuecomment-7487101772). Complementa H-CREDYT-03b; no reemplaza investigaciones anteriores.

## 1. Qué quedó aclarado y qué sigue sin demostrarse

El propietario confirmó que se refiere a **otras financieras**, identificando a Xepelin como referencia percibida de tasas más bajas. También transmitió una percepción de diferencias entre Xepelin y Tanner respecto de los antecedentes crediticios/comerciales y tributarios de sus clientes.

Por tanto, la identidad del proveedor de referencia pasa de UNIDENTIFIED a **REFERENCE_PROVIDER_IDENTIFIED**. Las condiciones de oferta, universo de operaciones, riesgo, monto, plazo, precio total y criterios internos siguen **UNKNOWN / NO_INSTITUTIONAL_VALIDATION**. No se aportaron contratos o cotizaciones comparables y no se solicitaron datos privados.

La afirmación «menor tasa implica mayor riesgo» no se deduce del precio por sí solo. Es una inferencia a contrastar. Diferencias de fondeo, costo operativo, plazo, pagador, recurso, garantías, pérdidas esperadas, concentración y estrategia comercial pueden producir precios diferentes. La comparación exige controlar esas condiciones; este razonamiento no atribuye cuál de ellas explica los precios de una empresa concreta.

Tampoco se interpreta «DICOM bajo» como un score de escala y sentido conocidos. Puede aludir a monto, puntaje o antecedentes; no hay una definición ni un reporte identificados. Se conserva la incertidumbre. TGR es una institución y la información tributaria tiene dimensiones de deuda, pagos, convenios y vigencia; «sin TGR» no es una variable técnica suficiente.

## 2. Contraste primario acotado

| Fuente primaria y consulta | Contenido útil recuperado | Clasificación y límite |
| --- | --- | --- |
| [Xepelin, explicación pública de tasas por factura](https://xepelin.com/blog/fintech/como-se-determinan-las-tasas-de-factoring-en-xepelin) | Describe asignación por factura y relación con riesgo y producto; distingue financiamiento directo y convenio previo con pagador | D1, descripción corporativa pública. No es un tarifario contractual vigente, auditoría de su modelo ni prueba de menor precio que Credyt |
| [Centro de ayuda Xepelin, Mis solicitudes](https://ayuda.xepelin.com/mis-solicitudes) | Índice Chile con artículos sobre tasas, rechazo y antecedentes TGR | D1, índice recuperado. Los tres artículos enlazados no fueron accesibles mediante la herramienta; no se inventa su contenido ni sus umbrales |
| [Xepelin, tasas y comisiones](https://xepelin.com/tasas-y-comisiones) | URL localizada desde el sitio, pero la extracción no obtuvo cuerpo legible | NO_CONTENT_RECOVERED. No se usa como evidencia de tasas actuales ni como comparación de precio |
| [Tanner, campaña OC del Estado 2.0](https://tanner.cl/terminos-y-condiciones-campana) | Condiciones de una campaña de prefactoring que incluyen antecedentes de cliente/aval y evaluación; el texto fija vigencia de 2023 | D4, HISTORICAL_REFERENCE. No se extrapola a todos los clientes, productos o políticas vigentes de Tanner en 2026. La presencia actual de la página no renueva su vigencia |
| [Tanner, preguntas frecuentes](https://tanner.cl/servicio-al-cliente/preguntas-frecuentes) | El resultado indexado menciona revisión de DICOM en un contexto de financiamiento automotriz; el cuerpo completo no se recuperó en la extracción directa | PARTIAL_RETRIEVAL / OUTSIDE_FACTORING_SCOPE. No se usa para afirmar un veto general de factoring o deuda tributaria |
| [TGR, cartola fiscal](https://portal-ayuda.tgr.cl/ayuda/mis-datos-y-claves-en-tgr/que-es-la-cartola-fiscal) | Define información sobre deudas, pagos y convenios de un contribuyente y sus condiciones de acceso | D2. Se consultó la explicación pública, no una cartola, cuenta o dato de contribuyente |
| [TGR, convenios de pago](https://portal-ayuda.tgr.cl/ayuda/convenios-de-pago/que-es-un-convenio-de-pago-y-tipos-de-convenios) | Explica la existencia de convenios para deudas y condiciones aplicables | D2. Un convenio, su vigencia y su cumplimiento son estados distintos de ausencia de deuda. No se certifica la situación de ninguna empresa |

La búsqueda devolvió también material histórico de brokers con precios y condiciones. No se usó como tarifa actual de Chile ni se incorporaron sus cifras al fixture. No se descargaron informes comerciales, no se iniciaron sesiones y no se consultaron RUT o credenciales.

**Conclusión de evidencia:** la documentación pública respalda evaluar precio con producto y riesgo, y distinguir antecedentes comerciales de información tributaria. No permite acreditar las comparaciones generales de tasas o las políticas universales de aceptación/rechazo señaladas informalmente. La ausencia de prueba pública no demuestra que la observación profesional sea falsa; limita el alcance de lo que FOI puede afirmar.

## 3. Consecuencia para el contrato, sin ampliar B1

- **B1-R06:** referencias con proveedor identificado pueden seguir siendo NOT_COMPARABLE. Se requieren monto, moneda, fechas, líquido, cargos, recurso, garantías y demás condiciones materiales; se conservan fuente y corte. Una tasa aislada no dispara ranking ni recomendación automática.
- **B1-R09:** antecedentes comerciales y tributarios se representan separadamente con fuente D6, fecha, estado, faltantes y revisión humana. No consultar DICOM/TGR ni implementar scoring real. No hardcodear «Xepelin permite» o «Tanner rechaza».
- **B1-R11/R18:** mostrar costo de fondeo, recursos, contribución y restricciones junto con precio. Bajar el precio no crea capital ni elimina controles.
- **B2-R02:** la comparación de factoring con confirming necesita elegibilidad y diferencias contractuales explícitas; un convenio con comprador no se presume disponible para todos.

En la demo se proponen estados de evidencia como UNKNOWN, REPORT_AVAILABLE_FOR_REVIEW y REVIEW_RECORDED, junto con atributos sintéticos de observación adversa, controversia o convenio si el caso lo requiere. La suficiencia de la revisión deriva de la política D6 identificada, nunca de un booleano «cliente limpio». El schema exacto y los permisos se fijarán en G52; la decisión de aprobación permanece humana.

## 4. Casos de aceptación derivados

1. Un ejecutivo registra una referencia de proveedor conocida pero sin comisiones/plazo: el resultado es **NOT_COMPARABLE**, con campos faltantes visibles.
2. Un antecedente comercial no está disponible: el sistema muestra desconocido, no ausencia de deuda; no completa evaluación automáticamente.
3. Se registra un convenio tributario sintético: se conservan deuda, convenio, fecha y estado de revisión; no se cambia a «sin deuda» por la existencia del convenio.
4. Dos alternativas D6 comparables tienen diferentes costos: se muestra el diferencial contractual y su efecto sobre líquido/contribución sin atribuirlos a Xepelin, Tanner o Credyt.
5. Un asistente recibe la afirmación de una política de competidor sin fuente suficiente: la conserva como observación y se abstiene de aplicarla como regla financiera.

Estos son criterios documentales propuestos, **NOT_RUN**. Su incorporación aprovecha los requisitos de cotización/evaluación ya incluidos; no abre un conector, otro módulo ni una unidad de implementación.
