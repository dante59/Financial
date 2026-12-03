import sqlite3, json

def run():
    db = sqlite3.connect(':memory:')
    db.executescript('''CREATE TABLE invoices(tenant TEXT, invoice TEXT, nominal INTEGER, due TEXT, PRIMARY KEY(tenant,invoice));
    CREATE TABLE receipts(tenant TEXT, invoice TEXT, receipt TEXT, amount INTEGER, confirmed INTEGER, booked TEXT, PRIMARY KEY(tenant,receipt));
    INSERT INTO invoices VALUES ('A','I1',1000000,'2026-11-15'),('A','I2',2000000,'2026-12-20'),('A','I3',500000,'2026-11-01'),('B','I1',9000000,'2026-11-01');
    INSERT INTO receipts VALUES ('A','I1','R1',200000,1,'2026-11-20'),('A','I1','R2',300000,1,'2026-11-25'),('A','I2','R3',100000,0,'2026-11-26'),('A','I3','R4',500000,1,'2026-12-05'),('B','I1','R1',9000000,1,'2026-11-28');''')
    query = '''WITH confirmed AS (SELECT tenant, invoice, SUM(amount) AS paid FROM receipts WHERE tenant = :tenant AND confirmed = 1 AND booked <= :cut GROUP BY tenant,invoice)
    SELECT i.invoice,i.nominal,COALESCE(c.paid,0) AS paid,i.nominal-COALESCE(c.paid,0) AS outstanding,CASE WHEN i.due < :cut AND i.nominal-COALESCE(c.paid,0)>0 THEN 'OVERDUE' ELSE 'OTHER' END AS aging
    FROM invoices i LEFT JOIN confirmed c ON i.tenant=c.tenant AND i.invoice=c.invoice WHERE i.tenant=:tenant ORDER BY i.invoice'''
    rows = db.execute(query, {'tenant':'A','cut':'2026-12-03'}).fetchall()
    total = sum(r[3] for r in rows)
    overdue = sum(r[3] for r in rows if r[4]=='OVERDUE')
    b = db.execute(query, {'tenant':'B','cut':'2026-12-03'}).fetchall()
    checks = {'rows': rows == [('I1',1000000,500000,500000,'OVERDUE'),('I2',2000000,0,2000000,'OTHER'),('I3',500000,0,500000,'OVERDUE')], 'total': total==3000000, 'overdue': overdue==1000000, 'separate_tenant': b==[('I1',9000000,9000000,0,'OTHER')], 'no_future_receipts': rows[2][2]==0, 'no_unconfirmed': rows[1][2]==0}
    db.close()
    return {'engine': 'SQLite in memory, not PostgreSQL/RLS', 'rows': rows, 'outstanding_CLP':total,'overdue_CLP':overdue,'other_tenant_rows':b,'checks':checks,'pass':sum(checks.values()),'total':len(checks)}
if __name__ == '__main__':
    a,b=run(),run()
    assert a==b and a['pass']==a['total']
    print(json.dumps(a,indent=2))
