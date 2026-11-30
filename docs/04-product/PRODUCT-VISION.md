# Financial Operations Intelligence & AI — visión conceptual
Versión v0.1.0, 2026-11-30. Propuesta, no MVP aprobado ni software.
## Propósito
Demo independiente de innovación financiera y operaciones para factoring, confirming, SCF y fintech B2B, útil como portafolio ante varias instituciones. Extensión futura a trade finance/commodities solo si evidencia y alcance lo justifican. No copiar marcas/diseños propietarios ni afirmar afiliación.
## Universo de módulos (seleccionar MVP en R13)
1. Executive Financial Intelligence: P&L, unit economics, rentabilidad cliente/producto, cost to serve, escenarios.
2. Financial Operations: solicitudes, estados, event logs, SLA, backlog, Process Mining, excepciones.
3. Risk Intelligence: cartera, concentración, aging/vintage, PD/LGD/EAD, EL, scoring ilustrativo, alertas.
4. Treasury & Funding: fondeo, tasa, vencimientos, caja, descalces, líneas, estrés.
5. AI Automation Lab: reglas vs híbrido, clasificación documental de prueba, revisión humana, precisión/costos.
6. AI Financial Copilot: consulta autorizada, explicaciones con fuentes, indicadores y escenarios, no aprobar crédito ni ejecutar pagos.
7. Governance & Audit: roles, permisos, D1–D7, lineage, versiones, registro ejecuciones, incidentes.
8. Innovation & ROI: iniciativas, baseline/alternativas, TCO, VAN/TIR/ROI/payback, ahorro y capacidad.
Priorizar caso demostrable con datos, costo, riesgo, retorno, relevancia y simplicidad. No construir los ocho de golpe.
## Decisiones
Obligatorio: publicar en Cloudflare, base PostgreSQL en Supabase, GitHub dante59/Financial. Candidatos: React+TS+Vite, Tailwind y librería visual; Cloudflare Workers + Static Assets y API REST TS (Hono si aporta); Supabase Auth/RLS, migraciones y restricciones SQL; Hyperdrive solo si se justifica SQL directo/optimización; no reemplazar por D1. Python/Pandas/NumPy/scikit-learn/PM4Py para analítica reproducible fuera del runtime si necesario, no asumir compatibilidad directa. Evaluar IA APIs/Workers AI/AI Gateway/n8n/MCP por costo, seguridad y necesidad. Verificar docs, precios, regiones, límites antes de implementar: https://developers.cloudflare.com/workers/ ; https://developers.cloudflare.com/hyperdrive/ ; https://supabase.com/docs ; https://www.postgresql.org/docs/ . No contratar/activar recursos sin aprobación.
## Flujo
Usuario -> Cloudflare interfaz/API -> autorización -> motor determinístico de cálculos, analítica y automatización controlada -> Supabase PostgreSQL. Python analítica/notebooks offline o servicio justificado. GitHub versiona código, docs, migraciones y tests. Decidir conexión por API de Supabase o SQL directo; RLS y autorización coherentes con el método. No exponer credenciales privilegiadas. No prometer plan gratuito suficiente.
## Datos y seguridad
Demo pública solo lectura sobre datasets públicos autorizados y sintéticos identificados, sin datos privados. Demo autenticada opcional, escenarios aislados, RBAC/RLS, mínimo privilegio, rate limits, secret management, validación, registros auditoría, restricciones consumo IA, protección prompt injection, HTTPS, backup/restauración. Prohibido ejecución real de pagos/créditos/cesiones y asesoramiento automatizado no validado. Etiquetas de evidencia, fuente, fecha, moneda, período, fórmulas reproducibles; privacidad y licencia revisadas. Control de acceso debe verificarse también en API, no solo UI.
## Ingeniería posterior
OLA5: PRD, UX/UI Figma, ER/API, ADR, presupuesto, desarrollo incremental y gates. OLA6: deploy demo Cloudflare+Supabase, URL comprobada, migraciones, seeds, CI, unit/integration/E2E/financial/security tests, rollback/restauración, observabilidad y costo operativo. Informe, Excel, repositorio, presentación y demo defendible. Aprobación del responsable antes de implementación/despliegue.
