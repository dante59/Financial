// FOI-DATA-LAB-001. Conceptual D6 research only. Node >=18; no database or dependencies.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const raw=p=>fs.readFileSync(path.join(here,p),'utf8');const read=p=>JSON.parse(raw(p));
function run(cat,bi,prior,pm,queue,stat,bpmn){
 const sum=x=>x.reduce((a,b)=>a+b,0),clone=x=>JSON.parse(JSON.stringify(x)),ratio=(a,b)=>b>0?a/b:null;
 // Conceptual catalogue: names only, no schema/DDL, candidate scope.
 const entityDefs=[
 ["E01","Perímetro","entidad financiera/tenant y escenario","tenant_id + scenario_id","Aísla contexto; no representa autorización real"],
 ["E02","Parte","persona jurídica o contraparte","party_id","Identidad durable; identificador legal separado, roles contextuales"],
 ["E03","Identificador de parte","parte × jurisdicción × tipo × identificador","identifier_id","Unicidad válida según régimen/tiempo; sin RUT real"],
 ["E04","Rol de parte","parte × contexto × rol × vigencia","role_id","Cedente, deudor, proveedor, comprador, fondeador; no duplicar identidad"],
 ["E05","Grupo económico histórico","grupo × miembro × vigencia","membership_id","HHI al corte; reglas de grupo y evidencia versionadas"],
 ["E06","Prospecto/oportunidad","lead comercial","lead_id","Cohorte captación, no solicitud ni cliente financiado"],
 ["E07","Solicitud","caso durable","request_id","Una oportunidad puede generar varias solicitudes"],
 ["E08","Versión de expediente","solicitud × versión","request_id + version","Reingreso, documentos y huella de evidencia"],
 ["E09","Documento y revisión","documento × versión; revisión separada","document_version_id","Integridad/validación, tipo, origen y resultado"],
 ["E10","Factura/obligación","documento tributario u obligación identificable","invoice_id","Clave de negocio candidata: jurisdicción, emisor, tipo, folio; estado no es titularidad"],
 ["E11","Derecho de cobro","derecho económico identificable","right_id","Valor nominal y condiciones, relación factura no implica propiedad actual"],
 ["E12","Cesión/transferencia del derecho","derecho × acto/versión","assignment_id","Evidencia, titular, vigencia y fracción; legalidad D7"],
 ["E13","Programa confirming","programa × comprador × versión","program_version_id","Condiciones del programa y límite; no confundir aceptación de factura con anticipo"],
 ["E14","Elegibilidad de proveedor","programa × proveedor × vigencia","eligibility_id","Participación y cobertura"],
 ["E15","Evaluación y decisión de riesgo","decisión × versión/política","decision_id","Datos conocidos al decidir, resultado y responsable"],
 ["E16","Límite y reserva","límite × reserva/movimiento","reservation_id","Límite vigente, exposición y reservas no duplicadas"],
 ["E17","Oferta","oferta × versión","offer_id + version","Precio, plazo, vigencia; aceptación referencia versión exacta"],
 ["E18","Respuesta a oferta","evento de respuesta a versión","response_id","Aceptación, rechazo, expiración y actor"],
 ["E19","Contrato","contrato × versión","contract_version_id","Condiciones y evidencia formal; no mutar historia"],
 ["E20","Operación financiada","operación/originación","operation_id","Una operación puede agrupar derechos, no igual a desembolso"],
 ["E21","Asignación operación-derecho","operación × derecho × tramo","allocation_id","Nominal/importe atribuible y conservación por unidad"],
 ["E22","Instrucción de desembolso","instrucción única","instruction_id","Idempotency key contextual, maker/checker y referencia externa"],
 ["E23","Autorización/control","control × objeto × versión","control_id","Actor, evidencia, vigencia; separación de funciones"],
 ["E24","Movimiento monetario","movimiento confirmado único","movement_id","Importe firmado, moneda, fecha valor, fuente y referencia; intentos separados"],
 ["E25","Aplicación monetaria","movimiento × derecho × aplicación","application_id","Parcialidades/reversos, no repetir importe bruto del movimiento"],
 ["E26","Exposición","posición crediticia/instrumento","exposure_id","EAD y saldo distintos; snapshot separado, política y horizonte"],
 ["E27","Estado cartera al corte","derecho/exposición × corte × versión","snapshot_id","Saldo, DPD, aging, cobertura y versión"],
 ["E28","Default y recuperación","episodio de default × hecho de recuperación","default_episode_id / recovery_id","Evento y flujo; madurez y pérdida neta"],
 ["E29","Línea de fondeo","línea × versión","facility_version_id","Límite comprometido y condiciones, disponibilidad condicionada"],
 ["E30","Deuda/tramo y calendario","draw_id × vencimiento/tramo","debt_id / installment_id","Principal, intereses, base días, moneda"],
 ["E31","Registro contable","asiento × línea","journal_id + line_no","Debe/haber y período; reverso explícito, contabilidad separada"],
 ["E32","Conciliación y excepción","corte × partida × revisión","recon_case_id","Neto, residual, evidencia, responsable y resolución"],
 ["E33","Instancia de proceso","instancia × modelo/versión","instance_id","No equivale al caso durable ni al derecho"],
 ["E34","Evento operacional","evento único","event_id","Actividad, ocurrencia, registro, lifecycle, fuente y secuencia"],
 ["E35","Relación evento-objeto","evento × objeto × calificador","event_id + object_id + qualifier","OCEL E2O; no duplicar monto"],
 ["E36","Relación objeto-objeto","objeto origen × destino × rol × vigencia","relationship_id","OCEL O2O, evidencia y temporalidad"],
 ["E37","Recursos/capacidad","pool × período × versión","capacity_id","Minutos prácticos suministrados, costo y calendario"],
 ["E38","Trabajo y defecto","actividad × registro activo; defecto por oportunidad","work_id / defect_id","Tiempo activo y espera, CTQ versionado"],
 ["E39","Costos y presupuesto","centro/partida × período × versión","cost_id / budget_id","Fijo/variable, real/plan y asignación explícita"],
 ["E40","Iniciativa y escenarios","iniciativa × alternativa × horizonte/versión","scenario_version_id","FC incremental, beneficios, supuestos y TCO"],
 ["E41","Pronóstico/plan congelado","serie × emisión × objetivo × versión","forecast_id","Fecha de origen y horizonte; evitar leakage"],
 ["E42","Telemetría y entrega","evento técnico/deployment/ventana","telemetry_id / deployment_id","SLI, incidentes y SLO versionados"],
 ["E43","Evaluación de calidad de datos","lote/registro/campo × regla × versión","quality_check_id","Cobertura, cuarentena, conciliación y lineage"],
 ["E44","Ejecución de automatización/IA","tarea × ejecución × modelo/workflow versión","run_id","Entradas autorizadas, costo, tiempo, salida, excepción"],
 ["E45","Evaluación y revisión humana IA","ejemplo/tarea/campo/afirmación × criterio × versión","evaluation_id","Etiqueta, holdout, umbral, revisión, evidencia"],
 ["E46","Incidente y alerta","regla × objeto × episodio","incident_id / alert_id","Apertura, ACK, investigación, recuperación, cierre"],
 ["E47","Observación de KPI","métrica versión × contexto × corte × ejecución","observation_id","Valor, componentes, estado, procedencia y definición"],
 ["E48","Bitácora de evidencia","registro/actividad/agente × versión","audit_id","Quién/cuándo/qué/por qué, sin datos privados públicos"]
 ];
 const entities=entityDefs.map(([id,name,grain,key,rule])=>({id,name,grain,key,rule,status:"candidato documental; E01 contexto en toda relación; no esquema físico"}));
 // Conceptual fact families; some contain separately grained subfacts, never one mixed-grain table.
 const factsRaw=[
 ["F01","Originación y margen esperado","transacción","operación-derecho asignado × versión origen","E20 E21 E17 E26 E38","nominal asignado, ingreso esperado, EL, costo variable; operación única para conteo"],
 ["F02","Movimientos monetarios","transacción","movimiento confirmado × fecha valor × moneda","E24","importe firmado; clasificar flujo sin duplicar"],
 ["F03","Registro contable","transacción","línea contable × período × moneda","E31 E39","debe/haber, categoría y devengo; no igual a caja"],
 ["F04","Costos/capacidad","snapshot periódico / subhechos","pool o centro costo × período × versión; trabajo por actividad separado","E37 E38 E39","minutos, costo suministrado/consumido, gasto, presupuesto"],
 ["F05","Resultados financieros y escenarios","observación derivada","perímetro × período/cohorte × escenario × versión","E47 E40 E31 E39","componentes reconciliados; ratios no aditivos"],
 ["F06","Innovación","transacción / proyección","iniciativa × escenario × período de flujo × versión","E40 E39","FC, costos, beneficios realizados separados de supuestos"],
 ["F07","Comercial/cohortes","hecho sin medida / acumulativo","lead × cohorte; empresa × primera financiación; recurrencia cliente-ventana separada","E06 E07 E20 E02","cobertura, hitos, flags; distinct count"],
 ["F08","Decisiones y ofertas","transacción / acumulativo","decisión; oferta × versión; respuesta; solicitud × hito (separados)","E15 E17 E18 E07","elegibilidad y aceptación; no sumar versiones"],
 ["F09","Pipeline, programa y elegibilidad","snapshot / cobertura sin medida","oportunidad-corte; programa-proveedor-vigencia separados","E06 E13 E14 E17","probabilidad supuesta, nominal potencial, cobertura"],
 ["F10","Proceso y eventos","transacción / acumulativo","evento; caso/instancia × versión de proyección; hitos separados","E07 E33 E34 E35 E36","duraciones, SLA, variante, transiciones, precedencia"],
 ["F11","Cola y backlog","snapshot / intervalos","pool × corte; estado de cola × intervalo","E33 E34 E37","WIP/cola, tiempo ponderado, cierres"],
 ["F12","Calidad y controles","transacción / cobertura","defecto-oportunidad; control-objeto; excepción (subhechos)","E23 E32 E38 E46","numeradores, denominadores CTQ, costo y evidencia"],
 ["F13","Exposición y riesgo al corte","snapshot periódico","exposición × corte × política × horizonte × escenario","E26 E27 E15 E05 E16","EAD/PD/LGD/EL; ECL contable aparte"],
 ["F14","Default, vintage y cobranza","transacción / cohortes","default/recuperación; derecho-vencimiento; cohorte-MOB derivados","E28 E25 E27","evento maduro, recuperación, saldo elegible"],
 ["F15","Aplicaciones y conciliación","transacción","aplicación; caso reconciliación × partida × revisión separados","E25 E32 E24","importe aplicado, residual, estado, no duplicar cobro"],
 ["F16","Caja, deuda y límites al corte","snapshot periódico","cuenta/contrato/línea/exposición × corte × moneda (hechos separados)","E24 E29 E30 E16 E31","saldo, deuda, reservas, headroom; semiaditivo"],
 ["F17","Calendario y pronósticos","proyección","serie × emisión × bucket objetivo × escenario × versión","E30 E41 E40 E24","cobros/egresos proyectados, brecha, error con real compatible"],
 ["F18","Telemetría y entregas","transacción / ventana","solicitud técnica; deployment; recurso-ventana (subhechos)","E42 E46","éxitos, error, latencia, incidentes, restauración"],
 ["F19","Calidad y auditoría de datos","transacción / cobertura","regla × lote/registro/campo/control × versión","E43 E48 E32","checks, faltantes, frescura, trazabilidad"],
 ["F20","Automatización e IA","transacción","tarea × run × modelo/workflow/versión","E44 E23 E46","uso, costo, latencia, revisión, resultado"],
 ["F21","Evaluación IA/ML","transacción / holdout","unidad de evaluación (ejemplo/campo/afirmación/test) × criterio/versión","E45 E44 E41","etiqueta y score, prueba, k/umbral, no mezclar unidades"]
 ];
 const facts=factsRaw.map(([id,name,type,grain,refs,measures])=>({id,name,type,grain,entities:refs.split(" "),measures,status:"familia conceptual; subhechos separados, no tabla física"}));
 const groups=[
 ["F01","FIN-01 FIN-04 FIN-05 FIN-07 FIN-08 FIN-09 FIN-11 FIN-17 COM-17"],
 ["F02","FIN-02 TRY-02 TRY-03 TRY-04"],
 ["F03","FIN-03 FIN-06 RSK-08 RSK-23"],
 ["F04","FIN-10 FIN-18 FIN-20 OPS-13 OPS-14 OPS-15 OPS-16 OPS-17 OPS-18 OPS-19 OPS-20 OPS-21 OPS-22 OPS-27 OPS-28 OPS-34"],
 ["F05","FIN-12 FIN-13 FIN-14 FIN-15 FIN-16 FIN-19"],
 ["F06","FIN-21 FIN-22 FIN-23 FIN-24 FIN-25 FIN-26 FIN-27 COM-11 COM-12 COM-13 COM-20 COM-21 AIM-32"],
 ["F07","COM-01 COM-02 COM-03 COM-08 COM-09 COM-10 COM-14 COM-15 COM-16"],
 ["F08","COM-04 COM-05 COM-06 COM-07 COM-19"],
 ["F09","COM-18 COM-22"],
 ["F10","OPS-01 OPS-03 OPS-07 OPS-08 OPS-09 OPS-10 OPS-11 OPS-24 OPS-29 OPS-30 OPS-31 OPS-32"],
 ["F11","OPS-02 OPS-04 OPS-05 OPS-06 OPS-12"],
 ["F12","OPS-23 OPS-25 OPS-26"],
 ["F13","RSK-01 RSK-03 RSK-05 RSK-06 RSK-07 RSK-09 RSK-10 RSK-11 RSK-12 RSK-13 RSK-14 RSK-15 RSK-16 RSK-17 RSK-18 RSK-24"],
 ["F14","RSK-02 RSK-04 RSK-19 RSK-20 RSK-21 RSK-22"],
 ["F15","OPS-33 TEC-20"],
 ["F16","TRY-01 TRY-08 TRY-09 TRY-10 TRY-11 TRY-12 TRY-13 TRY-14 TRY-16 TRY-18 TRY-19"],
 ["F17","TRY-05 TRY-06 TRY-07 TRY-15 TRY-17 TRY-20 TRY-21 AIM-14 AIM-15"],
 ["F18","TEC-01 TEC-02 TEC-03 TEC-04 TEC-05 TEC-06 TEC-07 TEC-08 TEC-09 TEC-10 TEC-11 TEC-12 TEC-13 TEC-22 TEC-23"],
 ["F19","TEC-14 TEC-15 TEC-16 TEC-17 TEC-18 TEC-19 TEC-21"],
 ["F20","AIM-01 AIM-02 AIM-03 AIM-19 AIM-24 AIM-25 AIM-28 AIM-29 AIM-30 AIM-31 AIM-33"],
 ["F21","AIM-04 AIM-05 AIM-06 AIM-07 AIM-08 AIM-09 AIM-10 AIM-11 AIM-12 AIM-13 AIM-16 AIM-17 AIM-18 AIM-20 AIM-21 AIM-22 AIM-23 AIM-26 AIM-27"]
 ];
 const mappairs=groups.flatMap(([f,s])=>s.split(" ").map(k=>["FOI-KPI-"+k,f])),map=new Map(mappairs),supp={
 "FIN-04":"F03","FIN-07":"F13 F04","FIN-11":"F04","FIN-17":"F04","FIN-18":"F01","FIN-12":"F01 F04","FIN-13":"F01 F04","FIN-14":"F01 F04","FIN-15":"F03 F16","FIN-16":"F03 F16","FIN-19":"F03 F04","COM-03":"F12","COM-07":"F01 F02","COM-08":"F01 F08","COM-10":"F04","COM-11":"F07 F01","COM-12":"F07 F01 F04","COM-13":"F07 F01 F04","COM-20":"F01 F04","COM-21":"F01 F04 F07","OPS-02":"F10","OPS-10":"F11","OPS-11":"F10","OPS-19":"F10","OPS-21":"F10","OPS-22":"F10","OPS-27":"F12","OPS-28":"F12","OPS-30":"F12","OPS-34":"F06","RSK-04":"F15 F02","RSK-08":"F13","RSK-09":"F03","RSK-10":"F15","RSK-18":"F16","RSK-19":"F13","RSK-20":"F13","RSK-21":"F15 F02","RSK-22":"F15 F02","RSK-23":"F14","RSK-24":"F03","TRY-01":"F02","TRY-05":"F16 F02","TRY-06":"F16","TRY-07":"F16","TRY-10":"F03","TRY-11":"F03","TRY-16":"F13 F17","TRY-17":"F16","TRY-18":"F13 F17","TRY-19":"F13 F17","TRY-20":"F02 F16","TEC-20":"F02 F19","TEC-21":"F12","AIM-14":"F21","AIM-15":"F21","AIM-24":"F12 F21","AIM-25":"F21","AIM-28":"F18 F12","AIM-30":"F21","AIM-32":"F20 F21"
 };
 const bw=new Map(bi.rows.map(r=>[r.id,r]));
 const cross=cat.metrics.map(m=>{const short=m.id.slice(8),primary=map.get(m.id),f=facts.find(x=>x.id===primary),b=bw.get(m.id);return {id:m.id,version:m.version,name:m.name,kpiGrain:m.grain,unit:m.unit,primaryFamily:primary,dependentFamilies:supp[short]||"",factGrain:f?.grain,conceptualSources:f?.entities.join(" "),page:b?.primaryPage,tier:b?.tier,guardrail:b?.guardrail,aggregation:m.aggregation,source:m.source,formulaRef:"FOI-KPI-MASTER-001/"+m.id,rule:"D7 fuentes reales; validar grano/alcance/versión, no unir hechos sin preagregar; no KPI implementado"}});
 // Trace every named process node in the four XML files, by semantic stage. Scoped IDs since XML IDs recur.
 const rules=[
 [/concili|confirmaci|confirmado|registrar movimiento bancario/i,"E24 E32 E31 E46"],
 [/aplicar importe|saldo cero|parcial|actualizar saldo|cerrar exposición|liquidado|cartera|vencimiento o mora|exposición abierta|disputa|deterioro/i,"E25 E26 E27 E28 E32"],
 [/programa|comprador y beneficiarios/i,"E13 E14 E15 E16"],
 [/proveedor|anticipo voluntario|anticipo aceptado|no anticipado/i,"E13 E14 E17 E18"],
 [/revalidar|fondos|liquidez|instrucción|checker|revisión independiente|autorizaci|ret[eé]n|desembolsar/i,"E16 E22 E23 E29 E30"],
 [/cesión|formalizar|derecho|obligación/i,"E10 E11 E12 E19 E21"],
 [/oferta|respuesta|acepta|declina|expira|plazo vencido|plazo/i,"E17 E18 E16"],
 [/crédito|riesgo|límite|decisión favorable|aprobado|rechazado/i,"E15 E16 E23"],
 [/DDC|KYB|controles conformes|ambas conformes|verificaciones|esperar ambas|factura|duplicidad|elegibilidad/i,"E02 E04 E09 E10 E23"],
 [/complet|expediente|antecedent|correcci|suspendido|solicitud|caso único|preclasificar|oportunidad|reingreso/i,"E06 E07 E08 E09"],
 [/bloque|excepción|investigar|pendiente/i,"E23 E32 E46"],
 ];
 const bpmnMap=[];bpmn.forEach((xml,i)=>{const model=`FOI-BPMN-00${i+1}`;for(const m of xml.matchAll(/<bpmn:([A-Za-z]+)\s+([^>]+)>/g)){const kind=m[1];if(!/(Task|Event|Gateway)$/.test(kind)&&kind!=="task")continue;const attrs=m[2],id=attrs.match(/\bid="([^"]+)"/)?.[1],name=attrs.match(/\bname="([^"]+)"/)?.[1];if(!id)continue;const rule=rules.find(([re])=>re.test(name||""));let refs=[...new Set(["E33","E34",...(rule?rule[1].split(" "):["E07","E23","E46"])])];bpmnMap.push({model,node:id,kind,name:name||"(sin nombre)",entities:refs.join(" "),basis:rule?"asociación por etapa/nombre; revisar semántica de cada objeto":"contexto genérico; requiere revisión manual",status:"traza conceptual; no prueba XSD ni equivalencia ejecutable"})}});
 // Normalization sample. Composite key (request, invoice); no repeated multivalue columns.
 const flat=[{req:"Q1",party:"P1",partyName:"Empresa A",invoice:"I1",issuer:"P1",face:6000000,requested:6000000},{req:"Q1",party:"P1",partyName:"Empresa A",invoice:"I2",issuer:"P1",face:4000000,requested:4000000},{req:"Q2",party:"P1",partyName:"Empresa A",invoice:"I1",issuer:"P1",face:6000000,requested:2000000},{req:"Q3",party:"P2",partyName:"Empresa B",invoice:"I3",issuer:"P2",face:5000000,requested:5000000}];
 const unique=(rs,ks)=>[...new Map(rs.map(r=>[JSON.stringify(ks.map(k=>r[k])),Object.fromEntries(ks.map(k=>[k,r[k]]))])).values()];
 const fd=(rs,x,y)=>{const seen=new Map();for(const r of rs){const k=JSON.stringify(x.map(k=>r[k])),v=JSON.stringify(y.map(k=>r[k]));if(seen.has(k)&&seen.get(k)!==v)return false;seen.set(k,v)}return true};
 const parties=unique(flat,["party","partyName"]),requests=unique(flat,["req","party"]),invoices=unique(flat,["invoice","issuer","face"]),requestInvoice=unique(flat,["req","invoice","requested"]);
 const rebuilt=requestInvoice.map(r=>{const q=requests.find(x=>x.req===r.req),a=parties.find(x=>x.party===q.party),i=invoices.find(x=>x.invoice===r.invoice);return {req:r.req,party:q.party,partyName:a.partyName,invoice:r.invoice,issuer:i.issuer,face:i.face,requested:r.requested}});
 const flatCorrupt=flat.map((r,i)=>i===1?{...r,partyName:"Nombre contradictorio"}:r);
 const norm={flat,parties,requests,invoices,requestInvoice,rebuilt,fd:{requestParty:fd(flat,["req"],["party"]),partyName:fd(flat,["party"],["partyName"]),invoiceFace:fd(flat,["invoice"],["issuer","face"]),requestInvoiceAmount:fd(flat,["req","invoice"],["requested"]),invoiceAmountNotDetermined:fd(flat,["invoice"],["requested"]),conflictDetected:!fd(flatCorrupt,["party"],["partyName"])},naiveFace:sum(flat.map(r=>r.face)),uniqueFace:sum(invoices.map(r=>r.face))};
 // Same party in two roles, distinct invoice keys by issuer and tenant. Demo keys, not legal validation.
 const businessInvoices=[{tenant:"A",country:"CL",issuer:"P1",type:"DTE-DEMO",folio:"0007"},{tenant:"A",country:"CL",issuer:"P2",type:"DTE-DEMO",folio:"0007"},{tenant:"B",country:"CL",issuer:"P1",type:"DTE-DEMO",folio:"0007"}];
 const invoiceKey=r=>JSON.stringify([r.tenant,r.country,r.issuer,r.type,r.folio]);
 const roles=[{party:"P1",context:"FCT-01",role:"cedente"},{party:"P1",context:"CNF-02",role:"comprador"},{party:"P2",context:"FCT-01",role:"deudor"}];
 // Independent receipt/application state machine. Integer CLP; never interacts with a bank or real account.
 const rights=[{id:"R01",tenant:"A",currency:"CLP",face:6000000},{id:"R02",tenant:"A",currency:"CLP",face:4000000},{id:"R03",tenant:"A",currency:"CLP",face:5000000},{id:"R04",tenant:"B",currency:"CLP",face:1000000},{id:"R05",tenant:"A",currency:"MXN",face:1000000}];
 const movements=[{id:"B01",tenant:"A",currency:"CLP",amount:10000000,valueDate:"2026-11-05"},{id:"B02",tenant:"A",currency:"CLP",amount:4000000,valueDate:"2026-11-10"}];
 const start={version:0,apps:[],committed:[]};const appliedRight=(s,id)=>sum(s.apps.filter(a=>a.right===id).map(a=>a.amount)),appliedMove=(s,id)=>sum(s.apps.filter(a=>a.movement===id).map(a=>a.amount));
 const stateBalance=s=>rights.filter(r=>r.tenant==="A"&&r.currency==="CLP").map(r=>({right:r.id,face:r.face,applied:appliedRight(s,r.id),balance:r.face-appliedRight(s,r.id)}));
 function tx(s,cmd){const signature=JSON.stringify({tenant:cmd.tenant,lines:cmd.lines});const existing=s.committed.find(c=>c.key===cmd.key&&c.tenant===cmd.tenant);if(existing)return {state:s,status:existing.signature===signature?"IDEMPOTENT":"KEY_CONFLICT"};if(cmd.expected!==s.version)return {state:s,status:"STALE_VERSION"};const staged=clone(s);try{for(const a of cmd.lines){const m=movements.find(x=>x.id===a.movement),r=rights.find(x=>x.id===a.right);if(!m||!r)throw Error("ORPHAN");if(m.tenant!==cmd.tenant||r.tenant!==cmd.tenant||m.currency!==r.currency)throw Error("SCOPE");if(!Number.isSafeInteger(a.amount)||a.amount===0||staged.apps.some(x=>x.id===a.id))throw Error("BAD_AMOUNT_OR_ID");if(a.amount<0){const orig=staged.apps.find(x=>x.id===a.reverses&&x.amount>0&&x.movement===a.movement&&x.right===a.right);if(!orig||sum(staged.apps.filter(x=>x.reverses===orig.id).map(x=>-x.amount))-a.amount>orig.amount)throw Error("BAD_REVERSAL")}else if(a.reverses)throw Error("BAD_REVERSAL");
 staged.apps.push(a);if(appliedMove(staged,m.id)>m.amount||appliedMove(staged,m.id)<0||appliedRight(staged,r.id)>r.face||appliedRight(staged,r.id)<0)throw Error("OVER_APPLICATION");}
 if(cmd.fail)throw Error("INJECTED_FAILURE");staged.version++;staged.committed.push({key:cmd.key,tenant:cmd.tenant,signature});return {state:staged,status:"COMMIT"};}catch(e){return {state:s,status:e.message}}}
 const cmds=[
 {key:"K1",tenant:"A",expected:0,lines:[{id:"A1",movement:"B01",right:"R01",amount:6000000},{id:"A2",movement:"B01",right:"R02",amount:4000000}]},
 {key:"K1",tenant:"A",expected:0,lines:[{id:"A1",movement:"B01",right:"R01",amount:6000000},{id:"A2",movement:"B01",right:"R02",amount:4000000}]},
 {key:"K1",tenant:"A",expected:1,lines:[{id:"A3",movement:"B02",right:"R03",amount:1}]},
 {key:"K2",tenant:"A",expected:1,lines:[{id:"A3",movement:"B02",right:"R03",amount:3500000}],fail:true},
 {key:"K2",tenant:"A",expected:1,lines:[{id:"A3",movement:"B02",right:"R03",amount:3500000}]},
 {key:"K3",tenant:"A",expected:1,lines:[{id:"A4",movement:"B02",right:"R03",amount:100000}]},
 {key:"K4",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"R03",amount:100000},{id:"A5",movement:"B02",right:"R03",amount:500001}]},
 {key:"K5",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"R04",amount:100000}]},
 {key:"K6",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"R05",amount:100000}]},
 {key:"K7",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"NO-SUCH",amount:100000}]},
 {key:"K8",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"R03",amount:-4000000,reverses:"A3"}]},
 {key:"K9",tenant:"A",expected:2,lines:[{id:"A4",movement:"B02",right:"R03",amount:-500000,reverses:"A3"}]},
 {key:"K10",tenant:"A",expected:3,lines:[{id:"A5",movement:"B02",right:"R03",amount:500000}]}
 ];
 let state=start;const traces=[];const states=[clone(start)];for(const cmd of cmds){const before=clone(state),r=tx(state,cmd);state=r.state;traces.push({key:cmd.key,status:r.status,version:state.version,unchanged:JSON.stringify(before)===JSON.stringify(state),applied:sum(state.apps.map(a=>a.amount)),portfolio:sum(stateBalance(state).map(r=>r.balance))});if(r.status==="COMMIT")states.push(clone(state))}
 const dates=["2026-11-01","2026-11-05","2026-11-10","2026-11-12","2026-11-15"];const snapshots=states.map((s,i)=>({date:dates[i],version:s.version,balance:sum(stateBalance(s).map(r=>r.balance)),applied:sum(s.apps.map(a=>a.amount)),cashReceived:sum(movements.filter(m=>m.valueDate<=dates[i]).map(m=>m.amount))}));
 const initialApps=states[2].apps;const finalCash=sum(movements.map(m=>m.amount)),wrongJoin=sum(initialApps.map(a=>movements.find(m=>m.id===a.movement).amount));
 const txLab={rights,movements,commands:cmds,traces,final:state,snapshots,finalBalances:stateBalance(state),cash:finalCash,netApplied:sum(state.apps.map(a=>a.amount)),unapplied:finalCash-sum(state.apps.map(a=>a.amount)),wrongJoin,invalidSnapshotSum:sum(snapshots.map(s=>s.balance)),closingBalance:snapshots.at(-1).balance};
 // Ledger teaching fixture for cash receipt + application; not legal accounting template.
 const ledger=[{journal:"J01",line:1,account:"Caja",debit:10000000,credit:0},{journal:"J01",line:2,account:"Cobros pendientes de aplicación",debit:0,credit:10000000},{journal:"J02",line:1,account:"Cobros pendientes de aplicación",debit:10000000,credit:0},{journal:"J02",line:2,account:"Derecho R01",debit:0,credit:6000000},{journal:"J02",line:3,account:"Derecho R02",debit:0,credit:4000000}];
 // SCD2 + bitemporal: half-open intervals; no future information in original reports.
 const scd=[{sk:101,party:"P1",segment:"Pequeña",from:"2026-01-01",to:"2026-11-10"},{sk:102,party:"P1",segment:"Mediana",from:"2026-11-10",to:null}];
 const locate=(rs,party,date)=>rs.filter(r=>r.party===party&&r.from<=date&&(r.to===null||date<r.to));
 const originFacts=[{id:"O1",party:"P1",eventDate:"2026-11-05",recordedAt:"2026-11-20",nominal:10000000},{id:"O2",party:"P1",eventDate:"2026-11-10",recordedAt:"2026-11-10",nominal:20000000}];
 const factSCD=originFacts.map(r=>({...r,sk:locate(scd,r.party,r.eventDate)[0]?.sk??null,segment:locate(scd,r.party,r.eventDate)[0]?.segment??null}));
 const limitHistory=[{id:"H1",validFrom:"2026-11-01",validTo:null,knownFrom:"2026-11-01",knownTo:"2026-11-20",limit:10000000},{id:"H2",validFrom:"2026-11-01",validTo:"2026-11-10",knownFrom:"2026-11-20",knownTo:null,limit:10000000},{id:"H3",validFrom:"2026-11-10",validTo:null,knownFrom:"2026-11-20",knownTo:null,limit:12000000}];
 const bitemp=(valid,known)=>limitHistory.filter(x=>x.validFrom<=valid&&(x.validTo===null||valid<x.validTo)&&x.knownFrom<=known&&(x.knownTo===null||known<x.knownTo));
 const temporal={scd,factSCD,limitHistory,original:bitemp("2026-11-15","2026-11-15")[0].limit,restated:bitemp("2026-11-15","2026-11-25")[0].limit,earlier:bitemp("2026-11-05","2026-11-25")[0].limit,overlapDetected:locate([...scd,{sk:103,party:"P1",segment:"X",from:"2026-11-08",to:"2026-11-12"}],"P1","2026-11-10").length>1};
 // Object-centric event relation, qualifiers, parallel events and unique amount.
 const objects=[{id:"Q1",type:"request"},{id:"I1",type:"invoice"},{id:"I2",type:"invoice"},{id:"B01",type:"movement"},{id:"D1",type:"decision"}];
 const events=[{id:"EV1",activity:"request_received",at:"2026-11-01T12:00:00Z",known:"2026-11-01T12:01:00Z"},{id:"EV2",activity:"document_checked",at:"2026-11-01T12:15:00Z",known:"2026-11-01T12:16:00Z"},{id:"EV3",activity:"kyb_checked",at:"2026-11-01T12:15:00Z",known:"2026-11-01T12:17:00Z"},{id:"EV4",activity:"risk_decision",at:"2026-11-01T12:30:00Z",known:"2026-11-01T12:31:00Z"},{id:"EV5",activity:"receipt_confirmed",at:"2026-11-05T12:00:00Z",known:"2026-11-05T12:01:00Z",amount:10000000}];
 const e2o=[["EV1","Q1","case"],["EV2","Q1","case"],["EV2","I1","validated"],["EV2","I2","validated"],["EV3","Q1","case"],["EV4","Q1","case"],["EV4","D1","decision"],["EV5","B01","movement"],["EV5","I1","applied_to"],["EV5","I2","applied_to"]].map(([event,object,qualifier])=>({event,object,qualifier}));
 const o2o=[{from:"Q1",to:"I1",qualifier:"contains"},{from:"Q1",to:"I2",qualifier:"contains"},{from:"B01",to:"I1",qualifier:"applies_to"},{from:"B01",to:"I2",qualifier:"applies_to"}];
 const projected=e2o.filter(r=>r.object==="Q1").map(r=>events.find(e=>e.id===r.event));
 const oc={objects,events,e2o,o2o,projected,uniqueAmount:sum(events.filter(e=>e.amount).map(e=>e.amount)),naiveAllLinks:sum(e2o.map(r=>events.find(e=>e.id===r.event).amount||0)),naiveInvoiceLinks:sum(e2o.filter(r=>r.qualifier==="applied_to").map(r=>events.find(e=>e.id===r.event).amount||0)),parallelTie:events[1].at===events[2].at,prior:{cases:pm.metrics.cases,events:pm.metrics.clean,transitions:pm.metrics.transitions,funded:pm.metrics.funded,sla:pm.metrics.slaFunded}};
 // Dimensional reconstruction from earlier baseline, no mixing distinct scenarios.
 const origin=Array.from({length:1000},(_,i)=>({id:"O"+(i+1),complex:i>=800,nominal:10000000,disb:9800000,interest:78400,el:40000,variable:12000,income:200000,active:i>=800?30:12}));
 const roll={n:origin.length,nominal:sum(origin.map(r=>r.nominal)),disbursement:sum(origin.map(r=>r.disb)),income:sum(origin.map(r=>r.income)),funding:sum(origin.map(r=>r.interest)),el:sum(origin.map(r=>r.el)),variable:sum(origin.map(r=>r.variable)),active:sum(origin.map(r=>r.active))};roll.mc1=roll.income-roll.funding-roll.el-roll.variable;roll.tdabc=roll.active*200;roll.mc2=roll.mc1-roll.tdabc;roll.result=roll.mc1-4800000-30000000;roll.idle=4800000-roll.tdabc;
 const portfolio=[{group:"G1",ead:200000000,pd:.01,lgd:.3},{group:"G2",ead:300000000,pd:.02,lgd:.4},{group:"G3",ead:100000000,pd:.05,lgd:.5},{group:"G4",ead:250000000,pd:.015,lgd:.35},{group:"G5",ead:150000000,pd:.04,lgd:.45}].map(r=>({...r,el:r.ead*r.pd*r.lgd}));const risk={portfolio,ead:sum(portfolio.map(r=>r.ead)),el:sum(portfolio.map(r=>r.el))};risk.hhi=sum(portfolio.map(r=>(100*r.ead/risk.ead)**2));
 const funding={baseNeed:Math.max(0,20-Math.min(50,-43,97.8,271.1)),adverseNeed:Math.max(0,20-Math.min(50,-105,94.75,232.625))};
 const k=1.15**(1/12)-1,npv=(N,s,v,p,L,f,I)=>-I+sum(Array.from({length:24},(_,i)=>(N*([.5,.75][i]??1)*(s-v-p*L)-f)/(1+k)**(i+1)));const roi={a1:npv(480,1500,100,.001,100000,200000,1500000),a2:npv(640,2000,200,.005,100000,350000,3000000)};
 const dim={roll,risk,funding,roi,conversion:54/200,incremental:16*(69600-6960)-150000,priorContext:{pm:pm.metrics.slaFunded,des:queue.summary.find(s=>s.id==="S1").metrics.sla.mean,forecast:stat.forecast.test[stat.forecast.selected].mae,recGross:prior.reconciliation.initial.grossDifference}};
 const tests=[];function check(name,actual,expected,tol=1e-8){const pass=typeof expected==="number"?typeof actual==="number"&&Math.abs(actual-expected)<=tol:JSON.stringify(actual)===JSON.stringify(expected);tests.push({name,actual,expected,pass});if(!pass)throw Error(name+" "+JSON.stringify(actual)+" != "+JSON.stringify(expected))}
 check("entities unique",new Set(entities.map(e=>e.id)).size,48);check("families unique",new Set(facts.map(f=>f.id)).size,21);check("family entity references",facts.every(f=>f.entities.every(id=>entities.some(e=>e.id===id))),true);
 check("catalog size",cat.metrics.length,184);check("BI size",bi.rows.length,184);check("primary definitions unique",mappairs.length,map.size);check("primary mapping 184",map.size,184);check("IDs in exact order",cross.map(x=>x.id),bi.rows.map(x=>x.id));check("all KPI assigned",cross.every(x=>x.primaryFamily&&x.factGrain&&x.page&&x.tier),true);check("all supplements exist",cross.every(x=>x.dependentFamilies.split(" ").filter(Boolean).every(id=>facts.some(f=>f.id===id))),true);
 check("four models",new Set(bpmnMap.map(r=>r.model)).size,4);check("scoped node unique",new Set(bpmnMap.map(r=>r.model+":"+r.node)).size,bpmnMap.length);check("BPMN node refs",bpmnMap.every(r=>r.entities.split(" ").every(id=>entities.some(e=>e.id===id))),true);
 check("FD request party",norm.fd.requestParty,true);check("FD party name",norm.fd.partyName,true);check("FD invoice face",norm.fd.invoiceFace,true);check("FD composite",norm.fd.requestInvoiceAmount,true);check("not invoice requested FD",norm.fd.invoiceAmountNotDetermined,false);check("detect inconsistency",norm.fd.conflictDetected,true);check("lossless reconstruction fixture",rebuilt,flat);check("flat repeated face",norm.naiveFace,21000000);check("unique nominal",norm.uniqueFace,15000000);check("same folio distinct scoped keys",new Set(businessInvoices.map(invoiceKey)).size,3);check("party P1 multiple roles",roles.filter(r=>r.party==="P1").length,2);
 check("transaction statuses",traces.map(r=>r.status),["COMMIT","IDEMPOTENT","KEY_CONFLICT","INJECTED_FAILURE","COMMIT","STALE_VERSION","OVER_APPLICATION","SCOPE","SCOPE","ORPHAN","BAD_REVERSAL","COMMIT","COMMIT"]);check("noncommit unchanged",traces.filter(r=>r.status!=="COMMIT").every(r=>r.unchanged),true);check("four commits",state.version,4);check("five application entries including reversal",state.apps.length,5);check("initial app receipt total",sum(initialApps.map(a=>a.amount)),13500000);check("cash receipt total",txLab.cash,14000000);check("wrong joined receipt",wrongJoin,24000000);check("unapplied",txLab.unapplied,500000);check("application conservation",txLab.netApplied+txLab.unapplied,txLab.cash);check("right conservation",txLab.closingBalance+txLab.netApplied,15000000);check("snapshot balances",snapshots.map(s=>s.balance),[15000000,5000000,1500000,2000000,1500000]);check("invalid sum snapshots",txLab.invalidSnapshotSum,25000000);check("all balances nonnegative",txLab.finalBalances.every(r=>r.balance>=0),true);check("prior reconciliation receipt",txLab.cash,prior.reconciliation.uniqueReceiptCash);check("prior join trap",wrongJoin,prior.reconciliation.wrongJoinedCash);
 for(const id of ["J01","J02"]){const rs=ledger.filter(r=>r.journal===id);check("ledger balanced "+id,sum(rs.map(r=>r.debit)),sum(rs.map(r=>r.credit)))}check("cash not double counted on application",sum(ledger.filter(r=>r.account==="Caja").map(r=>r.debit-r.credit)),10000000);
 check("late arrival maps old key",factSCD[0].sk,101);check("boundary maps new key",factSCD[1].sk,102);check("no coverage before start",locate(scd,"P1","2025-12-31").length,0);check("overlap detected",temporal.overlapDetected,true);check("as known",temporal.original,10000000);check("restated",temporal.restated,12000000);check("prior effective date",temporal.earlier,10000000);check("no future knowledge",bitemp("2026-11-15","2026-11-15").length,1);check("restatement unique",bitemp("2026-11-15","2026-11-25").length,1);
 check("event referential integrity",e2o.every(r=>events.some(e=>e.id===r.event)&&objects.some(o=>o.id===r.object)),true);check("O2O referential integrity",o2o.every(r=>objects.some(o=>o.id===r.from)&&objects.some(o=>o.id===r.to)),true);check("events have object",events.every(e=>e2o.some(r=>r.event===e.id)),true);check("qualified link unique",new Set(e2o.map(r=>JSON.stringify(r))).size,e2o.length);check("case projection 4 events",projected.length,4);check("parallel tie",oc.parallelTie,true);check("one event amount",oc.uniqueAmount,10000000);check("all links amount wrong",oc.naiveAllLinks,30000000);check("invoice links amount wrong",oc.naiveInvoiceLinks,20000000);check("prior transitions",pm.metrics.clean-pm.metrics.cases,pm.metrics.transitions);
 for(const [k,v] of [["nominal","nominal"],["disbursement","disbursement"],["income","income"],["funding","fundingCost"],["el","el"],["variable","variable"],["active","activeMin"],["mc1","mc1"],["tdabc","tdabc"],["mc2","mc2"]])check("PL "+k,roll[k],prior.pl.total[v]);check("PL total result",roll.result,34800000);check("TDABC reconciliation",roll.mc2-roll.idle-30000000,roll.result);check("risk EAD",risk.ead,1000000000);check("risk EL",risk.el,9512500);check("risk HHI",risk.hhi,2250);check("liquidity base",funding.baseNeed,63);check("liquidity adverse",funding.adverseNeed,125);check("VAN A1",roi.a1,6865138.675488416,1e-5);check("VAN A2",roi.a2,6418861.368927108,1e-5);check("C2 conversion",dim.conversion,stat.experiment.historic.p);check("C2 contribution",dim.incremental,stat.experiment.econHistoric.point,1e-5);check("independent SLA definitions differ",dim.priorContext.pm!==dim.priorContext.des,true);check("R05-C gross",dim.priorContext.recGross,2020000);check("nonadditive ratio",ratio(91,102),91/102);check("empty denominator",ratio(0,0),null);
 return {entities,facts,cross,bpmnMap,normalization:norm,identity:{businessInvoices,roles},txLab,ledger,temporal,oc,dim,tests};
}
const r=run(read('../kpi-catalog/KPI-MASTER.json'),read('../bi-lab/KPI-CROSSWALK.json'),read('../bi-lab/RESULTS.json'),read('../lab/RESULTS.json'),read('../queue-lab/RESULTS.json'),read('../statistics-lab/RESULTS.json'),["../bpmn/FOI-BPMN-001-Factoring-ASIS-REF.bpmn","../bpmn/FOI-BPMN-002-Factoring-TOBE-REF.bpmn","../bpmn/FOI-BPMN-003-Confirming-REF.bpmn","../bpmn/FOI-BPMN-004-Cartera-Cobranza-REF.bpmn"].map(raw));console.log(JSON.stringify(r,null,2));
