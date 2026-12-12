import type { Client } from 'pg';
import { hashSeed } from '../seed/prng';
import {
  LAT_MAX,
  LAT_MIN,
  LON_MAX,
  LON_MIN,
  POINTS_PER_OBJECT,
  STEP_SECONDS,
  generateTrack,
} from '../seed/walk';

export interface VerifyOptions {
  objects: number;
  seed: number;
  t0: string;
  /** Number of objects compared against regeneration. */
  sample: number;
  /** Database filled in several appended batches (grow mode): interleaving holds per batch. */
  grown?: boolean;
  /** Objects present before the last appended batch; both sides of the boundary are sampled. */
  boundary?: number;
}

export interface CheckResult {
  name: string;
  ok: boolean;
  detail: string;
}

/** Deterministic sample: first object, last object and hash-picked ones in between. */
export function sampleIds(objects: number, seed: number, sample: number): number[] {
  const target = Math.min(sample, objects);
  const ids = new Set<number>([1, objects]);
  for (let j = 0; ids.size < target; j++) {
    ids.add(1 + (hashSeed((seed ^ 0x5bd1e995) >>> 0, j) % objects));
  }
  return [...ids].sort((a, b) => a - b);
}

interface PlanNode {
  'Node Type': string;
  'Heap Fetches'?: number;
  Plans?: PlanNode[];
}

function findNode(node: PlanNode, type: string): PlanNode | undefined {
  if (node['Node Type'].startsWith(type)) return node;
  for (const child of node.Plans ?? []) {
    const hit = findNode(child, type);
    if (hit) return hit;
  }
  return undefined;
}

const PAGE_OF_CTID = '(ctid::text::point)[0]';

export async function runChecks(client: Client, opts: VerifyOptions): Promise<CheckResult[]> {
  const { objects, seed, t0 } = opts;
  const results: CheckResult[] = [];
  const add = (name: string, ok: boolean, detail: string) => results.push({ name, ok, detail });
  const one = async (sql: string, params: unknown[] = []) => (await client.query(sql, params)).rows[0];

  await client.query("SET work_mem = '128MB'");

  // 1. Totals.
  const tot = await one(
    'SELECT count(*)::int AS total, count(DISTINCT object_id)::int AS objs, min(object_id) AS lo, max(object_id) AS hi FROM locations',
  );
  const expected = objects * POINTS_PER_OBJECT;
  add(
    'total rows',
    tot.total === expected,
    `count=${tot.total}, expected=${expected} (${objects} x ${POINTS_PER_OBJECT})`,
  );
  add(
    'object ids',
    tot.objs === objects && tot.lo === 1 && tot.hi === objects,
    `distinct=${tot.objs}, min=${tot.lo}, max=${tot.hi}, expected 1..${objects}`,
  );

  // 2. Exactly 100 rows per object.
  const bad = await one(
    `SELECT count(*)::int AS n FROM (SELECT 1 FROM locations GROUP BY object_id HAVING count(*) <> ${POINTS_PER_OBJECT}) x`,
  );
  add('100 rows per object', bad.n === 0, `objects with a different count: ${bad.n}`);

  // 3. ts grows by exactly 60 s per step; first ts lies in [T0, T0+60 s).
  const steps = await one(
    `SELECT count(*)::int AS n FROM (
       SELECT ts - lag(ts) OVER (PARTITION BY object_id ORDER BY ts) AS d FROM locations
     ) x WHERE d IS NOT NULL AND d <> interval '${STEP_SECONDS} seconds'`,
  );
  const firsts = await one(
    `SELECT count(*)::int AS n FROM (SELECT min(ts) AS m FROM locations GROUP BY object_id) x
     WHERE m < $1::timestamptz OR m >= $1::timestamptz + interval '${STEP_SECONDS} seconds'`,
    [t0],
  );
  add(
    'ts strictly increasing',
    steps.n === 0 && firsts.n === 0,
    `steps != ${STEP_SECONDS} s: ${steps.n}, first ts outside [T0, T0+${STEP_SECONDS}s): ${firsts.n}`,
  );

  // 4. Coordinate bounds.
  const oob = await one(
    `SELECT count(*)::int AS n FROM locations
     WHERE latitude NOT BETWEEN ${LAT_MIN} AND ${LAT_MAX} OR longitude NOT BETWEEN ${LON_MIN} AND ${LON_MAX}`,
  );
  add('coordinate bounds', oob.n === 0, `rows outside lat ${LAT_MIN}..${LAT_MAX}, lon ${LON_MIN}..${LON_MAX}: ${oob.n}`);

  // 5. Sample equals regeneration by seed.
  const extra = opts.boundary ? [opts.boundary, opts.boundary + 1].filter((i) => i <= objects) : [];
  const ids = [...new Set([...sampleIds(objects, seed, opts.sample), ...extra])].sort((a, b) => a - b);
  let mismatches = 0;
  let firstMismatch = '';
  for (const id of ids) {
    const expectedTrack = generateTrack(seed, id, t0);
    const { rows } = await client.query(
      'SELECT latitude, longitude, ts FROM locations WHERE object_id = $1 ORDER BY ts',
      [id],
    );
    let diff = rows.length !== expectedTrack.length;
    for (let k = 0; !diff && k < rows.length; k++) {
      const e = expectedTrack[k];
      const r = rows[k];
      if (r.latitude !== e.latitude || r.longitude !== e.longitude || r.ts.getTime() !== Date.parse(e.ts)) {
        diff = true;
      }
    }
    if (diff) {
      mismatches++;
      if (!firstMismatch) firstMismatch = ` first mismatch: object ${id}`;
    }
  }
  add('sample equals regeneration', mismatches === 0, `${ids.length} objects compared, mismatches: ${mismatches}.${firstMismatch}`);

  // 6. Interleaving in the heap.
  const { pages } = await one('SELECT (pg_relation_size(\'locations\') / 8192)::int AS pages');
  if (objects < 2) {
    add('heap interleaving', true, 'single object, nothing to interleave');
  } else if (opts.grown) {
    // Appended batches: the whole heap must still never hold two neighbouring rows of one object.
    const adj = await one(
      `SELECT count(*)::int AS n FROM (
         SELECT object_id = lag(object_id) OVER (ORDER BY ctid) AS same FROM locations
       ) x WHERE same`,
    );
    add(
      'heap interleaving (per appended batch)',
      adj.n === 0,
      `adjacent same-object row pairs in the whole heap (${pages} pages): ${adj.n}`,
    );
  } else {
    const head = await client.query(
      "SELECT object_id FROM locations WHERE ctid >= '(0,1)'::tid AND ctid < '(40,1)'::tid ORDER BY ctid LIMIT 2000",
    );
    let adjacentSame = 0;
    const distinct = new Set<number>();
    for (let i = 0; i < head.rows.length; i++) {
      distinct.add(head.rows[i].object_id);
      if (i > 0 && head.rows[i].object_id === head.rows[i - 1].object_id) adjacentSame++;
    }
    const span = await one(
      `SELECT min(${PAGE_OF_CTID})::int AS lo, max(${PAGE_OF_CTID})::int AS hi, count(DISTINCT ${PAGE_OF_CTID})::int AS n
       FROM locations WHERE object_id = 1`,
    );
    const spreads = pages <= 1 || span.hi - span.lo >= 0.9 * (pages - 1);
    add(
      'heap interleaving',
      adjacentSame === 0 && spreads,
      `first ${head.rows.length} heap rows: ${distinct.size} distinct objects, adjacent same-object pairs: ${adjacentSame}; ` +
        `object 1 spans heap pages ${span.lo}..${span.hi} of ${pages} (${span.n} distinct pages)`,
    );
  }

  // 7. Index-only scans really avoid the heap (visibility map is complete for the sampled objects).
  // 10 ids spread over the whole range, so both old and newly appended objects are checked.
  const n = Math.min(10, ids.length);
  const planIds = [...new Set(Array.from({ length: n }, (_, j) => ids[Math.round((j * (ids.length - 1)) / Math.max(n - 1, 1))]))];
  const problems: string[] = [];
  for (const id of planIds) {
    for (const [label, sql] of [
      ['latest', 'SELECT latitude, longitude, ts FROM locations WHERE object_id = $1 ORDER BY ts DESC LIMIT 1'],
      ['track', 'SELECT latitude, longitude, ts FROM locations WHERE object_id = $1 ORDER BY ts'],
    ] as const) {
      const { rows } = await client.query(`EXPLAIN (ANALYZE, FORMAT JSON) ${sql.replace('$1', String(id))}`);
      const node = findNode(rows[0]['QUERY PLAN'][0].Plan, 'Index Only Scan');
      if (!node) problems.push(`${label}#${id}: no Index Only Scan`);
      else if (node['Heap Fetches'] !== 0) problems.push(`${label}#${id}: Heap Fetches=${node['Heap Fetches']}`);
    }
  }
  const vm = await one("SELECT relallvisible, (pg_relation_size('locations') / 8192)::int AS pages FROM pg_class WHERE oid = 'locations'::regclass");
  add(
    'index-only scans, Heap Fetches 0',
    problems.length === 0,
    `${planIds.length} objects x 2 queries, problems: ${problems.length === 0 ? 'none' : problems.join('; ')} (relallvisible=${vm.relallvisible}, heap pages=${vm.pages})`,
  );
  return results;
}