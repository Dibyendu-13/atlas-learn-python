<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 6: Databases and SQL

Design, query and maintain databases behind real applications.

**5 sections · 35 lectures · 6h 08m**

## S46 Relational Thinking and SQL with SQLite

**After this section you can:** Model data as tables and query it with SQL.  
**Prerequisites:** S20 Phase 2 Projects.  
**Duration:** 1h 11m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S46-L01 | Why databases instead of files | 7 | concept | Name the problems a database solves | S20 |
| S46-L02 | Tables, rows, keys and constraints | 10 | concept | Design a table that rejects bad data | S46-L01 |
| S46-L03 | SELECT, WHERE and ORDER BY | 10 | live-coding | Filter and sort rows | S46-L02 |
| S46-L04 | INSERT, UPDATE and DELETE without regret | 9 | live-coding | Change data safely | S46-L03 |
| S46-L05 | SQLite from Python | 10 | live-coding | Run queries from Python | S46-L04 |
| S46-L06 | SQL injection: see it, then stop it | 9 | live-coding | Use parameters for every value | S46-L05 |
| S46-L07 | M20 Movie Library: SQLite with a clean interface | 16 | project | Build a searchable library behind a repository class | S46-L06 |

## S47 PostgreSQL, Relationships and Queries

**After this section you can:** Use a production database and its strengths.  
**Prerequisites:** S46 Relational Thinking and SQL with SQLite.  
**Duration:** 1h 41m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S47-L01 | Running PostgreSQL: one Docker command or a native install | 10 | live-coding | Start PostgreSQL and connect to it | S46 |
| S47-L02 | Data types and constraints in PostgreSQL | 9 | live-coding | Choose types that protect data | S47-L01 |
| S47-L03 | One-to-many and many-to-many relationships | 10 | live-coding | Model relationships with foreign keys | S47-L02 |
| S47-L04 | Normalization in plain language | 9 | concept | Remove duplication from a table design | S47-L03 |
| S47-L05 | Joins, drawn and typed | 12 | live-coding | Combine tables and choose the correct join | S47-L04 |
| S47-L06 | Aggregations, GROUP BY and HAVING | 10 | live-coding | Summarize data by group | S47-L05 |
| S47-L07 | Subqueries and common table expressions | 10 | live-coding | Break a complex query into steps | S47-L06 |
| S47-L08 | Window functions | 10 | live-coding | Rank and compare rows without collapsing them | S47-L07 |
| S47-L09 | Transactions: all or nothing | 10 | live-coding | Keep data correct when a step fails | S47-L08 |
| S47-L10 | Indexes and EXPLAIN | 11 | live-coding | Speed up a query and prove it | S47-L09 |

## S48 SQLAlchemy and Alembic

**After this section you can:** Work with databases through typed Python models.  
**Prerequisites:** S47 PostgreSQL, Relationships and Queries.  
**Duration:** 1h 10m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S48-L01 | What an ORM does, and costs | 7 | concept | Decide between ORM and raw SQL | S47 |
| S48-L02 | Declaring models with type hints | 10 | live-coding | Define tables as typed classes | S48-L01 |
| S48-L03 | Sessions and the unit of work | 11 | live-coding | Explain when changes reach the database | S48-L02 |
| S48-L04 | Querying with select | 10 | live-coding | Write ORM queries with filters and joins | S48-L03 |
| S48-L05 | Relationships and the N+1 problem | 11 | live-coding | Detect and fix N+1 queries | S48-L04 |
| S48-L06 | Migrations with Alembic | 11 | live-coding | Evolve a schema with reviewed migrations | S48-L05 |
| S48-L07 | Migrating a table that already has data | 10 | live-coding | Make a breaking change in safe steps | S48-L06 |

## S49 MongoDB and Redis

**After this section you can:** Know what non-relational databases offer.  
**Prerequisites:** S48 SQLAlchemy and Alembic.  
**Duration:** 0h 48m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S49-L01 | Documents instead of rows | 9 | concept | Compare embedding with referencing | S48 |
| S49-L02 | CRUD with PyMongo | 10 | live-coding | Store and query documents | S49-L01 |
| S49-L03 | Aggregation pipelines in MongoDB | 9 | live-coding | Summarize documents in stages | S49-L02 |
| S49-L04 | Redis: data structures in memory | 10 | live-coding | Use strings, hashes and sorted sets | S49-L03 |
| S49-L05 | Caching with expiry | 10 | live-coding | Cache a query and invalidate it correctly | S49-L04 |

## S50 Database Performance, Security and Project

**After this section you can:** Run a database responsibly and build on it.  
**Prerequisites:** S48 SQLAlchemy and Alembic, S49 MongoDB and Redis.  
**Duration:** 1h 18m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S50-L01 | Connection pools and slow queries | 10 | live-coding | Size a pool and find the slowest queries | S48, S49 |
| S50-L02 | Least privilege, secrets and backups | 10 | live-coding | Limit access and restore a backup | S50-L01 |
| S50-L03 | I03 Inventory Backend: schema and migrations | 15 | project | Design a movement-based inventory schema | S50-L02 |
| S50-L04 | I03 Inventory Backend: services and transactions | 16 | project | Prevent overselling under concurrent orders | S50-L03 |
| S50-L05 | I03 Inventory Backend: reports and indexes | 13 | project | Answer business questions efficiently | S50-L04 |
| S50-L06 | I03 Inventory Backend: testing against a real database | 14 | project | Test with isolated transactions | S50-L05 |
