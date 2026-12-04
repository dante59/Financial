# FOI OLA5 — Inicio de conversaciones T0
No ejecuta agentes automáticamente. Estado PREPARED_NOT_DISPATCHED. T0 sólo READ_ONLY, incluso si se abre una conversación ahora; escritura documental en rama aislada solo tras autorización registrada en issue maestro. Formal G50 pendiente. 
## Prompt único (cambiar AGENT_ID; si hay Issue de área indicado, abrirlo)
```
FOI PRODUCT ENGINEERING — FOI-OLA05-ORCHESTRATOR-001 V1.0
AGENT_ID: [PE-00 / PE-01..PE-08 / SA-PE-01..SA-PE-24]
Repositorio canónico: https://github.com/dante59/Financial
Abre main y consulta HEAD real. Lee AGENTS.md, docs/00-governance/STATE.md (última sección), FOI-RESEARCH-MASTER-002 V2.1, docs/01-research/ola-04/OLA04-CLOSE.md y XEP-RESEARCH-028.md, docs/05-engineering/FOI-OLA05-PLAN.md y AGENT-REGISTER.json. Abre el issue maestro https://github.com/dante59/Financial/issues/1 y localiza tu issue de área en AGENT-REGISTER.json por AGENT_ID/parent; lee estado, últimos comentarios, autorizaciones y dependencias. Si ya existe evidencia de tu rol, recupera y verifica, no dupliques.
T0 READ_ONLY: identifica tu contrato, revisa fuentes FOI relevantes, elabora gap map y propuesta de contrato de tu especialidad con evidencia y reservas. No edites main, código, Figma ni infraestructura; no uses datos privados, contactos, proveedores ni acciones financieras; no despaches Codex ni agentes. No supongas M01 aceptado ni G50 aprobado. Si issue autoriza explícitamente escritura documental, usa solamente tu ruta y rama exacta del registro, PR DRAFT, sin merge; informa al issue de área por comentario (no publicar información sensible). Si no, devuelve T0 preparado sin escritura. 
Salida: AGENT_ID, parent, issue, HEAD/base, fuentes/rutas, alcance in/out, requisitos/entregables, dependencias, criterios, QA, riesgos, preguntas/decisiones pendientes, estado y siguiente gate. PE-00 coordina, propietario acepta. No repetir investigación general ni pasar a G51/G52 por cuenta propia.
```
## Tanda inicial (si 4 PC disponibles)
| PC | Conversaciones iniciales |
|---|---|
| PC01 | PE-00, PE-01, SA-PE-01, SA-PE-02 |
| PC02 | PE-02, SA-PE-04, SA-PE-05 |
| PC03 | PE-03, SA-PE-07, SA-PE-08 |
| PC04 | PE-07, SA-PE-19, SA-PE-20 |
Rotar subagentes restantes según dependencias. PE-04/05/06/08 no iniciar implementación; sus T0 se pueden preparar cuando PE-00 valide entradas. PE-07 revisión temprana independiente. El issue maestro enlaza áreas y recoge estado. GitHub no lanza chats; abrir manualmente y reactivar desde cada conversación.

## Issues verificados
PE-00 [#1](https://github.com/dante59/Financial/issues/1); PE-01..08 [#2–#9](https://github.com/dante59/Financial/issues). Cada SA utiliza el issue de su superior; 9 issues abiertos, 33 roles no despachados. El maestro tiene índice operativo.
