-- Usage: psql -h localhost -U geotracker -d geotracker -v object_id=123 -f db/explain.sql
-- Run it twice and keep the second (warm) output. Acceptance: Index Only Scan, Heap Fetches: 0.
\if :{?object_id}
\else
  \set object_id 1
\endif

\echo === table and index state ===
SELECT pg_size_pretty(pg_relation_size('locations'))      AS heap,
       pg_size_pretty(pg_relation_size('locations_pkey')) AS pkey,
       c.relpages, c.relallvisible, c.reltuples::bigint   AS reltuples
FROM pg_class c WHERE c.oid = 'locations'::regclass;

\echo === latest (object_id = :object_id) ===
EXPLAIN (ANALYZE, BUFFERS)
SELECT latitude, longitude, ts FROM locations
WHERE object_id = :object_id ORDER BY ts DESC LIMIT 1;

\echo === track (object_id = :object_id) ===
EXPLAIN (ANALYZE, BUFFERS)
SELECT latitude, longitude, ts FROM locations
WHERE object_id = :object_id ORDER BY ts;