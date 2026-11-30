-- FOI-SQL-PG-001 / V1.0 / D6. NOT EXECUTED in PostgreSQL.
-- PostgreSQL 18 reference (15+ for security_invoker). ONLY disposable local DB.
-- psql -X -v ON_ERROR_STOP=1 -d <local_disposable_database> -f postgres-lab.sql
-- Run as disposable cluster admin authorized to create role/schema. Do NOT run in Supabase or production.
-- Unique names; existing objects cause failure rather than destructive replacement.
BEGIN;
CREATE SCHEMA foi_sql_r06b;
SET LOCAL search_path = foi_sql_r06b, pg_catalog;
CREATE TABLE op (
 id bigint PRIMARY KEY, channel text NOT NULL, complexity text NOT NULL,
 nominal numeric(20,2) NOT NULL CHECK(nominal>0),
 discount numeric(10,8) NOT NULL CHECK(discount BETWEEN 0 AND 1),
 days integer NOT NULL CHECK(days>0), active_min integer NOT NULL CHECK(active_min>=0)
);
INSERT INTO op
SELECT n,CASE WHEN n<=600 OR n BETWEEN 801 AND 900 THEN 'Digital' ELSE 'Directo' END,
CASE WHEN n<=800 THEN 'standard' ELSE 'complex' END,10000000,.02,30,CASE WHEN n<=800 THEN 12 ELSE 30 END
FROM generate_series(1,1000) AS s(n);
CREATE VIEW margin AS
WITH a AS (SELECT *,nominal*discount AS income,nominal*(1-discount) AS disb,nominal*.01*.4 AS el FROM op),
b AS (SELECT *,disb*.8 AS debt FROM a)
SELECT *,debt*.12*days/360 AS funding,12000::numeric AS variable_cost,
income-debt*.12*days/360-el-12000 AS mc1,active_min*200::numeric AS tdabc FROM b;
SELECT channel,count(*) AS operations,sum(mc1),sum(tdabc),sum(mc1-tdabc) FROM margin GROUP BY channel HAVING count(*)>=300 ORDER BY channel;
SELECT count(*),sum(nominal),sum(income),sum(funding),sum(el),sum(mc1),sum(tdabc),sum(mc1)-34800000 AS expected_result FROM margin;
DO $$ BEGIN
 IF (SELECT sum(mc1)-34800000 FROM margin) <> 34800000 THEN RAISE EXCEPTION 'PL mismatch'; END IF;
 IF (SELECT sum(tdabc) FROM margin) <> 3120000 THEN RAISE EXCEPTION 'TDABC mismatch'; END IF;
END $$;
-- Windows and exact percentile; do not average per-group percentiles.
SELECT percentile_cont(.9) WITHIN GROUP (ORDER BY active_min) AS p90 FROM margin;
WITH g AS (SELECT channel,sum(mc1) AS v FROM margin GROUP BY channel)
SELECT channel,v,dense_rank() OVER(ORDER BY v DESC) FROM g ORDER BY channel;
CREATE TABLE receipt(tenant text NOT NULL,currency text NOT NULL,id text NOT NULL,amount numeric(20,2) NOT NULL CHECK(amount>0),PRIMARY KEY(tenant,currency,id));
CREATE TABLE claim(tenant text NOT NULL,currency text NOT NULL,id text NOT NULL,face numeric(20,2) NOT NULL CHECK(face>0),PRIMARY KEY(tenant,currency,id));
CREATE TABLE application(tenant text NOT NULL,currency text NOT NULL,id text NOT NULL,receipt_id text NOT NULL,claim_id text NOT NULL,amount numeric(20,2) NOT NULL CHECK(amount>0),PRIMARY KEY(tenant,currency,id),FOREIGN KEY(tenant,currency,receipt_id) REFERENCES receipt,FOREIGN KEY(tenant,currency,claim_id) REFERENCES claim);
INSERT INTO receipt VALUES('A','CLP','B01',10000000),('A','CLP','B02',4000000),('B','CLP','B01',900000);
INSERT INTO claim VALUES('A','CLP','R01',6000000),('A','CLP','R02',4000000),('A','CLP','R03',5000000),('B','CLP','R01',900000);
INSERT INTO application VALUES('A','CLP','A1','B01','R01',6000000),('A','CLP','A2','B01','R02',4000000),('A','CLP','A3','B02','R03',3500000);
CREATE VIEW receipt_recon AS WITH a AS
(SELECT tenant,currency,receipt_id,sum(amount) AS applied FROM application GROUP BY tenant,currency,receipt_id)
SELECT r.*,coalesce(a.applied,0) AS applied,r.amount-coalesce(a.applied,0) AS unapplied
FROM receipt r LEFT JOIN a ON (r.tenant,r.currency,r.id)=(a.tenant,a.currency,a.receipt_id);
SELECT sum(amount),sum(applied),sum(unapplied) FROM receipt_recon WHERE tenant='A' AND currency='CLP';
DO $$ BEGIN
 IF (SELECT sum(amount) FROM receipt_recon WHERE tenant='A' AND currency='CLP') <> 14000000 THEN RAISE EXCEPTION 'receipt mismatch'; END IF;
 IF (SELECT sum(unapplied) FROM receipt_recon WHERE tenant='A' AND currency='CLP') <> 500000 THEN RAISE EXCEPTION 'application mismatch'; END IF;
END $$;
-- FK/CHECK alone permits aggregate overapplication; rollback deliberate negative test.
SAVEPOINT bad_apply;
INSERT INTO application VALUES('A','CLP','A4','B02','R03',600000);
SELECT unapplied FROM receipt_recon WHERE tenant='A' AND currency='CLP' AND id='B02'; -- expected -100000
ROLLBACK TO bad_apply;
RELEASE bad_apply;
-- Risk and dates, independent snapshot.
CREATE TABLE risk(g text PRIMARY KEY,ead numeric(20,2) NOT NULL,pd numeric(10,8) NOT NULL CHECK(pd BETWEEN 0 AND 1),lgd numeric(10,8) NOT NULL CHECK(lgd BETWEEN 0 AND 1),due date NOT NULL);
INSERT INTO risk VALUES('G1',200000000,.01,.3,'2026-12-05'),('G2',300000000,.02,.4,'2026-11-15'),('G3',100000000,.05,.5,'2026-10-31'),('G4',250000000,.015,.35,'2026-10-01'),('G5',150000000,.04,.45,'2026-09-01');
WITH x AS (SELECT *,greatest(0,DATE '2026-11-30'-due) AS dpd FROM risk),t AS (SELECT sum(ead) AS total FROM x)
SELECT sum(ead),sum(ead*pd*lgd),sum(10000*(ead/t.total)^2),100*sum(ead) FILTER (WHERE dpd>=30)/nullif(max(t.total),0) AS par30_proxy
FROM x CROSS JOIN t;
-- PostgreSQL plan experiment: compare actual row counts/buffers and results, not force index.
CREATE TABLE idx_demo(id bigint PRIMARY KEY,tenant text NOT NULL,status text NOT NULL,day integer NOT NULL,amount bigint NOT NULL);
INSERT INTO idx_demo SELECT n,CASE WHEN n%2=0 THEN 'A' ELSE 'B' END,CASE WHEN n%101=0 THEN 'open' ELSE 'closed' END,n%365,1000 FROM generate_series(1,50000) AS s(n);
ANALYZE idx_demo;
EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) SELECT sum(amount) FROM idx_demo WHERE tenant='A' AND status='open' AND day BETWEEN 10 AND 60;
CREATE INDEX idx_demo_open ON idx_demo(tenant,day) WHERE status='open';
ANALYZE idx_demo;
EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) SELECT sum(amount) FROM idx_demo WHERE tenant='A' AND status='open' AND day BETWEEN 10 AND 60;
DO $$ BEGIN IF (SELECT sum(amount) FROM idx_demo WHERE tenant='A' AND status='open' AND day BETWEEN 10 AND 60) <> 35000 THEN RAISE EXCEPTION 'index fixture mismatch'; END IF; END $$;
-- Role/RLS fixture: fixed named roles, no credentials, NOT user-supplied session variables.
CREATE ROLE foi_r06b_a NOLOGIN NOSUPERUSER NOCREATEROLE NOBYPASSRLS;
CREATE ROLE foi_r06b_b NOLOGIN NOSUPERUSER NOCREATEROLE NOBYPASSRLS;
CREATE ROLE foi_r06b_none NOLOGIN NOSUPERUSER NOCREATEROLE NOBYPASSRLS;
REVOKE ALL ON SCHEMA foi_sql_r06b FROM PUBLIC;
GRANT USAGE ON SCHEMA foi_sql_r06b TO foi_r06b_a,foi_r06b_b,foi_r06b_none;
CREATE TABLE scoped_cash(tenant text NOT NULL,id text NOT NULL,amount numeric(20,2) NOT NULL CHECK(amount>0),PRIMARY KEY(tenant,id));
INSERT INTO scoped_cash VALUES('A','X1',1000),('B','X1',2000);
REVOKE ALL ON scoped_cash FROM PUBLIC;
GRANT SELECT,INSERT,UPDATE ON scoped_cash TO foi_r06b_a,foi_r06b_b;
GRANT SELECT ON scoped_cash TO foi_r06b_none;
ALTER TABLE scoped_cash ENABLE ROW LEVEL SECURITY;
ALTER TABLE scoped_cash FORCE ROW LEVEL SECURITY;
CREATE POLICY scope_a ON scoped_cash TO foi_r06b_a USING(tenant='A') WITH CHECK(tenant='A');
CREATE POLICY scope_b ON scoped_cash TO foi_r06b_b USING(tenant='B') WITH CHECK(tenant='B');
CREATE VIEW cash_invoker WITH (security_invoker=true) AS SELECT tenant,id,amount FROM scoped_cash;
GRANT SELECT ON cash_invoker TO foi_r06b_a,foi_r06b_b,foi_r06b_none;
SET LOCAL ROLE foi_r06b_a;
DO $$ BEGIN
 IF (SELECT count(*) FROM foi_sql_r06b.scoped_cash) <> 1 OR (SELECT sum(amount) FROM foi_sql_r06b.cash_invoker) <> 1000 THEN RAISE EXCEPTION 'RLS A read failed'; END IF;
 BEGIN INSERT INTO foi_sql_r06b.scoped_cash VALUES('B','X2',1); RAISE EXCEPTION 'RLS insert unexpectedly allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN UPDATE foi_sql_r06b.scoped_cash SET tenant='B' WHERE tenant='A'; RAISE EXCEPTION 'RLS update unexpectedly allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN DELETE FROM foi_sql_r06b.scoped_cash WHERE tenant='A'; RAISE EXCEPTION 'delete unexpectedly allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 INSERT INTO foi_sql_r06b.scoped_cash VALUES('A','X2',100);
 IF (SELECT count(*) FROM foi_sql_r06b.scoped_cash) <> 2 THEN RAISE EXCEPTION 'own insert missing'; END IF;
END $$;
RESET ROLE;
SET LOCAL ROLE foi_r06b_b;
DO $$ BEGIN IF (SELECT sum(amount) FROM foi_sql_r06b.cash_invoker) <> 2000 THEN RAISE EXCEPTION 'RLS B read failed'; END IF; END $$;
RESET ROLE;
SET LOCAL ROLE foi_r06b_none;
DO $$ BEGIN IF (SELECT count(*) FROM foi_sql_r06b.cash_invoker) <> 0 THEN RAISE EXCEPTION 'default deny failed'; END IF; END $$;
RESET ROLE;
ROLLBACK;
-- All fixture schema and roles created in transaction rolled back. Not a deployed policy.
