"""FOI-SQL-LAB-001. D6 isolated SQLite exercise, no PostgreSQL certification."""
import sqlite3, json, math, tempfile
from pathlib import Path

db=sqlite3.connect(':memory:', isolation_level=None)
db.execute('PRAGMA foreign_keys=ON')
def sql(q, p=()): return db.execute(q,p).fetchall()
checks=[]; results={}; queries={}
def test(name,q,expected,params=()):
    got=sql(q,params); expected=[tuple(r) for r in expected]
    ok=len(got)==len(expected) and all(len(a)==len(b) and all((math.isclose(x,y,rel_tol=1e-9,abs_tol=1e-7) if isinstance(x,(int,float)) and isinstance(y,(int,float)) else x==y) for x,y in zip(a,b)) for a,b in zip(got,expected))
    queries[name]=q; results[name]=got; checks.append({'name':name,'pass':ok,'actual':got,'expected':expected}); assert ok,(name,got,expected)
def reject(name,q):
    try: sql(q)
    except sqlite3.IntegrityError as e: checks.append({'name':name,'pass':True,'error':str(e)}); return
    raise AssertionError(name)

db.executescript('''
CREATE TABLE op(id INTEGER PRIMARY KEY,channel TEXT NOT NULL,complexity TEXT NOT NULL,nominal INTEGER NOT NULL CHECK(nominal>0),discount_bp INTEGER NOT NULL,days INTEGER NOT NULL,active_min INTEGER NOT NULL);
WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<1000)
INSERT INTO op SELECT n,CASE WHEN n<=600 OR n BETWEEN 801 AND 900 THEN 'Digital' ELSE 'Directo' END,CASE WHEN n<=800 THEN 'standard' ELSE 'complex' END,10000000,200,30,CASE WHEN n<=800 THEN 12 ELSE 30 END FROM seq;
CREATE VIEW op_margin AS WITH a AS (SELECT *,nominal*discount_bp/10000 AS income,nominal-nominal*discount_bp/10000 AS disb,nominal*100*4000/100000000 AS el FROM op), b AS (SELECT *,disb*80/100 AS debt FROM a) SELECT *,debt*1200*days/3600000 AS funding,12000 AS variable_cost,income-debt*1200*days/3600000-el-12000 AS mc1,active_min*200 AS tdabc FROM b;
CREATE TABLE receipt(tenant TEXT NOT NULL,currency TEXT NOT NULL,id TEXT NOT NULL,amount INTEGER NOT NULL CHECK(amount>0),PRIMARY KEY(tenant,currency,id));
CREATE TABLE right_claim(tenant TEXT NOT NULL,currency TEXT NOT NULL,id TEXT NOT NULL,face INTEGER NOT NULL CHECK(face>0),PRIMARY KEY(tenant,currency,id));
CREATE TABLE application(tenant TEXT NOT NULL,currency TEXT NOT NULL,id TEXT NOT NULL,receipt_id TEXT NOT NULL,right_id TEXT NOT NULL,amount INTEGER NOT NULL CHECK(amount>0),PRIMARY KEY(tenant,currency,id),FOREIGN KEY(tenant,currency,receipt_id) REFERENCES receipt,FOREIGN KEY(tenant,currency,right_id) REFERENCES right_claim);
INSERT INTO receipt VALUES('A','CLP','B01',10000000),('A','CLP','B02',4000000),('B','CLP','B01',900000),('A','MXN','B01',1000000);
INSERT INTO right_claim VALUES('A','CLP','R01',6000000),('A','CLP','R02',4000000),('A','CLP','R03',5000000),('B','CLP','R01',900000),('A','MXN','R01',1000000);
INSERT INTO application VALUES('A','CLP','A1','B01','R01',6000000),('A','CLP','A2','B01','R02',4000000),('A','CLP','A3','B02','R03',3500000);
CREATE VIEW receipt_recon AS WITH a AS (SELECT tenant,currency,receipt_id,SUM(amount) AS applied FROM application GROUP BY tenant,currency,receipt_id) SELECT r.*,COALESCE(a.applied,0) AS applied,r.amount-COALESCE(a.applied,0) AS unapplied FROM receipt r LEFT JOIN a ON (r.tenant,r.currency,r.id)=(a.tenant,a.currency,a.receipt_id);
CREATE VIEW claim_balance AS WITH a AS (SELECT tenant,currency,right_id,SUM(amount) AS applied FROM application GROUP BY tenant,currency,right_id) SELECT r.*,r.face-COALESCE(a.applied,0) AS balance FROM right_claim r LEFT JOIN a ON (r.tenant,r.currency,r.id)=(a.tenant,a.currency,a.right_id);
CREATE TABLE bank(id TEXT PRIMARY KEY,amount INTEGER NOT NULL);CREATE TABLE book(id TEXT PRIMARY KEY,amount INTEGER NOT NULL);
INSERT INTO bank VALUES('B01',10000000),('B02',4000000),('B03',-7840000),('B04',-78400),('B05',-12000),('B06',500000),('B07',-500000),('B08',1000000);
INSERT INTO book VALUES('B01',10000000),('B02',4000000),('B03',-7840000),('B04',-68400),('B05',-22000),('B06',500000),('B07',-500000),('B09',1000000);
CREATE VIEW recon AS SELECT COALESCE(b.id,l.id) AS id,b.amount AS bank,l.amount AS book,COALESCE(b.amount,0)-COALESCE(l.amount,0) AS delta,CASE WHEN b.id IS NULL THEN 'BOOK_ONLY' WHEN l.id IS NULL THEN 'BANK_ONLY' WHEN b.amount=l.amount THEN 'MATCH' ELSE 'MISMATCH' END AS status FROM bank b FULL OUTER JOIN book l ON b.id=l.id;
CREATE TABLE risk(g TEXT PRIMARY KEY,ead INTEGER NOT NULL,pd_bp INTEGER NOT NULL CHECK(pd_bp BETWEEN 0 AND 10000),lgd_bp INTEGER NOT NULL CHECK(lgd_bp BETWEEN 0 AND 10000),due TEXT NOT NULL);
INSERT INTO risk VALUES('G1',200000000,100,3000,'2026-12-05'),('G2',300000000,200,4000,'2026-11-15'),('G3',100000000,500,5000,'2026-10-31'),('G4',250000000,150,3500,'2026-10-01'),('G5',150000000,400,4500,'2026-09-01');
CREATE VIEW aging AS SELECT *,MAX(0,CAST(julianday('2026-11-30')-julianday(due) AS INTEGER)) AS dpd FROM risk;
CREATE TABLE vintage(cohort TEXT NOT NULL,mob INTEGER NOT NULL,n INTEGER NOT NULL,d INTEGER,PRIMARY KEY(cohort,mob),CHECK(d IS NULL OR d BETWEEN 0 AND n));
INSERT INTO vintage VALUES('C1',1,100,2),('C1',2,100,4),('C1',3,100,6),('C1',4,100,8),('C2',1,120,3),('C2',2,120,6),('C2',3,120,9),('C2',4,120,NULL),('C3',1,80,1),('C3',2,80,3),('C3',3,80,NULL),('C3',4,80,NULL);
CREATE TABLE funding(scenario TEXT NOT NULL,m INTEGER NOT NULL,collections INTEGER NOT NULL,principal INTEGER NOT NULL,opening_debt INTEGER NOT NULL,annual_bp INTEGER NOT NULL,opex INTEGER NOT NULL,PRIMARY KEY(scenario,m));
INSERT INTO funding VALUES('base',1,300000000,380000000,800000000,1200,5000000),('base',2,400000000,250000000,420000000,1200,5000000),('base',3,350000000,170000000,170000000,1200,5000000),('adverse',1,240000000,380000000,800000000,1500,5000000),('adverse',2,460000000,250000000,420000000,1500,5000000),('adverse',3,315000000,170000000,170000000,1500,5000000);
CREATE VIEW cash AS SELECT *,opening_debt*annual_bp/120000 AS interest,50000000+SUM(collections-principal-opening_debt*annual_bp/120000-opex) OVER(PARTITION BY scenario ORDER BY m ROWS UNBOUNDED PRECEDING) AS closing FROM funding;
CREATE TABLE history(id TEXT PRIMARY KEY,valid_from TEXT NOT NULL,valid_to TEXT,known_from TEXT NOT NULL,known_to TEXT,credit_limit INTEGER NOT NULL);
INSERT INTO history VALUES('H1','2026-11-01',NULL,'2026-11-01','2026-11-20',10000000),('H2','2026-11-01','2026-11-10','2026-11-20',NULL,10000000),('H3','2026-11-10',NULL,'2026-11-20',NULL,12000000);
CREATE TABLE leads(scenario TEXT NOT NULL,id INTEGER NOT NULL,funded INTEGER NOT NULL CHECK(funded IN (0,1)),PRIMARY KEY(scenario,id));
WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<200) INSERT INTO leads SELECT 'base',n,n<=54 FROM seq UNION ALL SELECT 'candidate',n,n<=70 FROM seq;
CREATE TABLE idx_demo(id INTEGER PRIMARY KEY,tenant TEXT NOT NULL,status TEXT NOT NULL,day INTEGER NOT NULL,amount INTEGER NOT NULL);
WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<50000) INSERT INTO idx_demo SELECT n,CASE WHEN n%2=0 THEN 'A' ELSE 'B' END,CASE WHEN n%101=0 THEN 'open' ELSE 'closed' END,n%365,1000 FROM seq;
''')
test('L1_pl','SELECT COUNT(*),SUM(nominal),SUM(disb),SUM(income),SUM(funding),SUM(el),SUM(variable_cost),SUM(mc1),SUM(tdabc),SUM(mc1-tdabc),SUM(mc1)-34800000 FROM op_margin',[(1000,10000000000,9800000000,200000000,78400000,40000000,12000000,69600000,3120000,66480000,34800000)])
test('L1_tdabc','SELECT SUM(active_min),24000-SUM(active_min),4800000-SUM(tdabc),100.0*SUM(active_min)/24000 FROM op_margin',[(15600,8400,1680000,65)])
test('L1_group_having','SELECT channel,COUNT(*),SUM(mc1),SUM(tdabc) FROM op_margin GROUP BY channel HAVING COUNT(*)>=300 ORDER BY channel',[('Digital',700,48720000,2040000),('Directo',300,20880000,1080000)])
test('L1_where','SELECT COUNT(*) FROM op WHERE complexity=?',[ (200,) ],('complex',))
test('L1_be','SELECT 34800000/(SELECT MIN(mc1) FROM op_margin)',[(500,)])
test('L1_margin_ratio','SELECT 100.0*SUM(mc1)/SUM(income) FROM op_margin',[(34.8,)])
test('L1_rank','WITH x AS (SELECT channel,SUM(mc1) mc1 FROM op_margin GROUP BY channel) SELECT channel,DENSE_RANK() OVER(ORDER BY mc1 DESC) FROM x ORDER BY channel',[('Digital',1),('Directo',2)])
test('L2_wrong_join','SELECT SUM(r.amount) FROM receipt r JOIN application a ON (r.tenant,r.currency,r.id)=(a.tenant,a.currency,a.receipt_id) WHERE r.tenant=\'A\' AND r.currency=\'CLP\'',[(24000000,)])
test('L2_receipt','SELECT SUM(amount),SUM(applied),SUM(unapplied) FROM receipt_recon WHERE tenant=\'A\' AND currency=\'CLP\'',[(14000000,13500000,500000)])
test('L2_balance','SELECT id,balance FROM claim_balance WHERE tenant=\'A\' AND currency=\'CLP\' ORDER BY id',[('R01',0),('R02',0),('R03',1500000)])
test('L2_anti','SELECT r.id FROM receipt_recon r WHERE r.tenant=\'B\' AND NOT EXISTS(SELECT 1 FROM application a WHERE (a.tenant,a.currency,a.receipt_id)=(r.tenant,r.currency,r.id))',[('B01',)])
test('L2_recon','SELECT COUNT(*),SUM(delta),SUM(ABS(delta)),SUM(CASE WHEN status<>\'MATCH\' THEN 1 ELSE 0 END) FROM recon',[(9,0,2020000,4)])
test('L2_same_total','SELECT (SELECT SUM(amount) FROM bank),(SELECT SUM(amount) FROM book)',[(7069600,7069600)])
test('L2_residuals','SELECT id,delta FROM recon WHERE status<>\'MATCH\' ORDER BY id',[('B04',-10000),('B05',10000),('B08',1000000),('B09',-1000000)])
test('L3_el','SELECT SUM(ead),SUM(ead*pd_bp*lgd_bp/100000000) FROM risk',[(1000000000,9512500)])
test('L3_hhi','WITH t AS (SELECT SUM(ead) total FROM risk) SELECT SUM(10000.0*ead/t.total*ead/t.total) FROM risk CROSS JOIN t',[(2250,)])
test('L3_dpd','SELECT g,dpd FROM aging ORDER BY g',[('G1',0),('G2',15),('G3',30),('G4',60),('G5',90)])
test('L3_aging','WITH a AS (SELECT CASE WHEN dpd=0 THEN 0 WHEN dpd<30 THEN 1 WHEN dpd<60 THEN 2 WHEN dpd<90 THEN 3 ELSE 4 END bucket,ead FROM aging) SELECT bucket,SUM(ead) FROM a GROUP BY bucket ORDER BY bucket',[(0,200000000),(1,300000000),(2,100000000),(3,250000000),(4,150000000)])
test('L3_par','SELECT 100.0*SUM(CASE WHEN dpd>=30 THEN ead ELSE 0 END)/SUM(ead),100.0*SUM(CASE WHEN dpd>=90 THEN ead ELSE 0 END)/SUM(ead) FROM aging',[(50,15)])
test('L3_vintage','SELECT mob,SUM(CASE WHEN d IS NOT NULL THEN n ELSE 0 END),SUM(d),100.0*SUM(d)/NULLIF(SUM(CASE WHEN d IS NOT NULL THEN n ELSE 0 END),0) FROM vintage GROUP BY mob ORDER BY mob',[(1,300,6,2),(2,300,13,100*13/300),(3,220,15,100*15/220),(4,100,8,8)])
test('L3_immature','SELECT COUNT(*) FROM vintage WHERE d IS NULL',[(3,)])
test('L4_cash','SELECT scenario,m,interest,closing FROM cash ORDER BY scenario,m',[('adverse',1,10000000,-105000000),('adverse',2,5250000,94750000),('adverse',3,2125000,232625000),('base',1,8000000,-43000000),('base',2,4200000,97800000),('base',3,1700000,271100000)])
test('L4_gap','SELECT scenario,MAX(0,20000000-MIN(closing)) FROM cash GROUP BY scenario ORDER BY scenario',[('adverse',125000000),('base',63000000)])
test('L4_debt','SELECT scenario,SUM(principal),SUM(interest) FROM cash GROUP BY scenario ORDER BY scenario',[('adverse',800000000,17375000),('base',800000000,13900000)])
test('L4_lag','SELECT m,closing-LAG(closing,1,50000000) OVER(ORDER BY m) FROM cash WHERE scenario=\'base\' ORDER BY m',[(1,-93000000),(2,140800000),(3,173300000)])
test('L5_conversion','SELECT scenario,COUNT(*),SUM(funded),100.0*SUM(funded)/COUNT(*) FROM leads GROUP BY scenario ORDER BY scenario',[('base',200,54,27),('candidate',200,70,35)])
test('L5_contribution','WITH x AS (SELECT scenario,SUM(funded) n FROM leads GROUP BY scenario) SELECT ((SELECT n FROM x WHERE scenario=\'candidate\')-(SELECT n FROM x WHERE scenario=\'base\'))*(69600-6960)-150000',[(852240,)])
asof="SELECT credit_limit FROM history WHERE valid_from<=? AND (valid_to IS NULL OR ?<valid_to) AND known_from<=? AND (known_to IS NULL OR ?<known_to)"
test('L5_as_known',asof,[(10000000,)],('2026-11-15','2026-11-15','2026-11-15','2026-11-15'))
test('L5_restated',asof,[(12000000,)],('2026-11-15','2026-11-15','2026-11-25','2026-11-25'))
test('L5_null','SELECT 1.0/NULLIF(0,0),COUNT(*) FROM leads WHERE scenario=\'none\'',[(None,0)])
reject('L6_duplicate',"INSERT INTO receipt VALUES('A','CLP','B01',1)")
reject('L6_negative',"INSERT INTO receipt VALUES('A','CLP','B99',-1)")
reject('L6_orphan',"INSERT INTO application VALUES('A','CLP','AX','B99','R01',1)")
reject('L6_currency_scope',"INSERT INTO application VALUES('A','MXN','AX','B02','R01',1)")
sql('BEGIN');sql("INSERT INTO application VALUES('A','CLP','A4','B02','R03',500000)");test('L6_inside_tx',"SELECT SUM(unapplied) FROM receipt_recon WHERE tenant='A' AND currency='CLP'",[(0,)])
try: sql("INSERT INTO application VALUES('A','CLP','AX','B99','R01',1)")
except sqlite3.IntegrityError: sql('ROLLBACK')
else: raise AssertionError('expected rollback')
test('L6_rollback',"SELECT SUM(unapplied) FROM receipt_recon WHERE tenant='A' AND currency='CLP'",[(500000,)])
sql('BEGIN');sql('SAVEPOINT s');sql("INSERT INTO application VALUES('A','CLP','A4','B02','R03',500000)");sql('ROLLBACK TO s');sql('RELEASE s');sql('COMMIT')
test('L6_savepoint',"SELECT COUNT(*) FROM application WHERE id='A4'",[(0,)])
# A row-level FK/CHECK alone does not prevent aggregate overapplication.
sql('BEGIN');sql("INSERT INTO application VALUES('A','CLP','AX','B02','R03',600000)");test('L6_cross_row_gap',"SELECT unapplied FROM receipt_recon WHERE tenant='A' AND currency='CLP' AND id='B02'",[(-100000,)]);sql('ROLLBACK')
test('L6_foreign_key_check','PRAGMA foreign_key_check',[])
q="SELECT SUM(amount) FROM idx_demo WHERE tenant='A' AND status='open' AND day BETWEEN 10 AND 60"
plans={'before':sql('EXPLAIN QUERY PLAN '+q)}; val=sql(q)
sql("CREATE INDEX idx_demo_open ON idx_demo(tenant,day) WHERE status='open'");sql('ANALYZE');plans['after']=sql('EXPLAIN QUERY PLAN '+q)
test('L7_index_same_result',q,val)
for name,ok in [('L7_scan',any('SCAN idx_demo' in x[3] for x in plans['before'])),('L7_index_used',any('idx_demo_open' in x[3] for x in plans['after']))]: checks.append({'name':name,'pass':ok});assert ok,name
out={'engine':'SQLite '+sqlite3.sqlite_version,'evidence':'D6/D5; PostgreSQL-specific tests not run','total':len(checks),'passed':sum(t['pass'] for t in checks),'results':results,'plans':plans,'checks':checks,'queries':queries}
print(json.dumps(out,ensure_ascii=False,indent=2))
