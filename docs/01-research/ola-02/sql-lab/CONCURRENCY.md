# FOI-SQL-PG-CONCURRENCY-001 — ejercicios pendientes de ejecución
D6; PostgreSQL real no disponible. Ejecutar exclusivamente en una base local descartable separada, nunca en Supabase ni con datos reales. Dos sesiones independientes psql; observar SQLSTATE, tiempos de espera, versiones y resultados; no afirmar PASS hasta ejecutar. El script postgres-lab.sql hace ROLLBACK, por eso crear este fixture aparte. 
```sql
CREATE SCHEMA foi_concurrency_demo;
CREATE TABLE foi_concurrency_demo.limits(id text PRIMARY KEY, available numeric(20,2) NOT NULL CHECK(available>=0));
INSERT INTO foi_concurrency_demo.limits VALUES('L1',10000000);
CREATE TABLE foi_concurrency_demo.reservation(id text PRIMARY KEY, amount numeric(20,2) NOT NULL CHECK(amount>0));
```
## C1. Reserva atómica (Read Committed)
A: BEGIN; UPDATE foi_concurrency_demo.limits SET available=available-7000000 WHERE id='L1' AND available>=7000000 RETURNING available;
B (mientras A no confirma): BEGIN; ejecutar exactamente la misma UPDATE. Debería esperar por el mismo registro.
A: si RETURNING contiene 3000000, INSERT INTO foi_concurrency_demo.reservation VALUES('A',7000000); COMMIT.
B: comprobar que RETURNING devuelve cero filas tras re-evaluar condición; ROLLBACK. Si devuelve fila, insertar solo si monto válido dentro de la misma transacción y revisar el resultado (fallo esperado del diseño si sobrerreserva).
Resultado esperado 3M disponible, 7M reservado, suma 10M. No liberar antes de confirmación, no reintentar pago externo.
Alternativa: SELECT ... FOR UPDATE seguido de comprobación y actualización de la fila bloqueada. Todos los escritores deben usar misma regla; transacción corta. 
## C2. Write skew bajo snapshot
Fixture nuevo: TRUNCATE de la tabla de reservas SOLO en DB descartable; disponible10M constante. A y B comienzan REPEATABLE READ, cada uno consulta SUM(amount)=0, insertan IDs distintos de 7M, luego intentan COMMIT. Si ambos confirman, total14M, invariante violado: el CHECK por fila no basta. Repetir desde fixture vacío con SERIALIZABLE, haciendo ambas lecturas antes de escrituras: esperar al menos un aborto 40001 para patrón de dependencias, no elegir cuál. Reintentar toda transacción de forma idempotente, re-evaluar regla y no insertar si excede. Documentar interleaving exacto. El ejemplo no es una política implementada.
## C3. Lecturas y concurrencia
Read Committed: dos SELECT de A separados por COMMIT de B pueden ver valores distintos. Repeatable Read: mismo snapshot en A; no prueba de serializabilidad general. Probar SELECT FOR UPDATE, NOWAIT (55P03), SAVEPOINT/ROLLBACK TO, deadlock (40P01) con dos filas y locks en orden contrario, documentar error y repetir en orden consistente. SKIP LOCKED es candidato para cola de trabajo; no usar como lectura de cartera completa. No enviar transacciones externas. Para limpieza, terminar las sesiones y eliminar la base descartable completa solo después de confirmar que es el entorno de prueba autorizado. No automatizar creación ni limpieza de infra.
## C4. Matriz de aceptación pendiente
Dos escritores, reserva total<=límite, rollback de ambas partes, reintentos 40001/40P01, idempotencia misma clave/misma carga, conflicto distinta carga, pago incierto sin reintento, RLS directa/vista/joins/export/cache y roles reales. No validar seguridad o persistencia con SQLite. Crash recovery, restore y múltiples tenants pendientes de OLA5/6.