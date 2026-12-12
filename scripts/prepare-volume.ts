import type { Client } from 'pg';
import { envClient } from '../tools/seed/db';
import { copyDataset } from '../tools/seed/copy-loader';
import { DEFAULT_SEED, DEFAULT_T0, POINTS_PER_OBJECT } from '../tools/seed/walk';
import { runChecks } from '../tools/verify/checks';
import { intValue, parseArgs } from '../tools/common/args';

const USAGE =
  'Usage: tsx scripts/prepare-volume.ts --objects N [--seed 42] [--t0 ISO] [--maintenance-work-mem 256MB] [--skip-verify] [--grow [--reset]]';

async function timed<T>(label: string, fn: () => Promise<T>): Promise<T> {
  const t = Date.now();
  const result = await fn();
  console.log(`  ${label}: ${((Date.now() - t) / 1000).toFixed(1)} s`);
  return result;
}

/**
 * Appends the objects that are missing up to opts.objects. The data already stored is not touched,
 * the primary key stays in place. Returns the number of objects present before the call.
 */
async function growTo(
  client: Client,
  opts: { objects: number; seed: number; t0: string },
  reset: boolean,
): Promise<number> {
  if (reset) await client.query('TRUNCATE locations');
  const state = (
    await client.query('SELECT COALESCE(max(object_id), 0)::int AS objects, count(*)::int AS total FROM locations')
  ).rows[0];
  const before: number = state.objects;
  if (state.total !== before * POINTS_PER_OBJECT) {
    throw new Error(`Inconsistent data: ${state.total} rows for ${before} objects; use --reset`);
  }
  if (before > opts.objects) {
    throw new Error(`Database already holds ${before} objects, cannot shrink to ${opts.objects}; use --reset`);
  }
  if (opts.objects - before === 1) throw new Error('A batch of one object cannot be interleaved');

  // Same definition as db/002_primary_key.sql; a no-op when the key exists.
  const pk = await client.query(
    "SELECT 1 FROM pg_constraint WHERE conname = 'locations_pkey' AND conrelid = 'locations'::regclass",
  );
  if (pk.rowCount === 0) {
    await client.query(
      'ALTER TABLE locations ADD CONSTRAINT locations_pkey PRIMARY KEY (object_id, ts) INCLUDE (latitude, longitude)',
    );
  }

  if (before < opts.objects) {
    console.log(`  appending objects ${before + 1}..${opts.objects}`);
    // Keep synchronous commit, see the full load below.
    await client.query('SET synchronous_commit = on');
    const copied = await copyDataset(client, { ...opts, from: before + 1, chunkRows: 50_000 });
    if (copied !== (opts.objects - before) * POINTS_PER_OBJECT) {
      throw new Error(`COPY row count mismatch: ${copied}`);
    }
  } else {
    console.log(`  ${before} objects already loaded, nothing to append`);
  }
  await client.query('VACUUM (ANALYZE) locations');
  return before;
}

async function main(): Promise<void> {
  const { values, flags } = parseArgs(
    process.argv.slice(2),
    ['--objects', '--seed', '--t0', '--maintenance-work-mem'],
    ['--skip-verify', '--grow', '--reset'],
  );
  const grow = flags.has('--grow');
  if (flags.has('--reset') && !grow) throw new Error('--reset is only valid with --grow');
  if (!values.has('--objects')) throw new Error(USAGE);
  const objects = intValue(values, '--objects');
  const seed = intValue(values, '--seed', DEFAULT_SEED);
  const t0 = values.get('--t0') ?? DEFAULT_T0;
  const mwm = values.get('--maintenance-work-mem') ?? '256MB';
  if (!/^\d+(kB|MB|GB)$/.test(mwm)) throw new Error(`Invalid --maintenance-work-mem: ${mwm}`);

  console.log(`prepare-volume: objects=${objects}, seed=${seed}, t0=${t0}, points=${objects * POINTS_PER_OBJECT}`);
  const client = envClient();
  await client.connect();
  try {
    let before = 0;
    if (grow) {
      before = await timed('grow', () => growTo(client, { objects, seed, t0 }, flags.has('--reset')));
    } else {
      await timed('TRUNCATE + drop PK', async () => {
        await client.query('TRUNCATE locations');
        await client.query('ALTER TABLE locations DROP CONSTRAINT IF EXISTS locations_pkey');
      });
      // Keep synchronous commit: async commit leaves xmin hint bits unset and VACUUM then cannot mark pages all-visible.
      await client.query('SET synchronous_commit = on');
      const copied = await timed('COPY', () => copyDataset(client, { objects, seed, t0, chunkRows: 50_000 }));
      if (copied !== objects * POINTS_PER_OBJECT) throw new Error(`COPY row count mismatch: ${copied}`);
      await client.query(`SET maintenance_work_mem = '${mwm}'`);
      await timed(`ADD PRIMARY KEY (maintenance_work_mem=${mwm})`, () =>
        client.query(
          'ALTER TABLE locations ADD CONSTRAINT locations_pkey PRIMARY KEY (object_id, ts) INCLUDE (latitude, longitude)',
        ),
      );
      await timed('VACUUM (ANALYZE)', () => client.query('VACUUM (ANALYZE) locations'));
    }

    const size = (
      await client.query(
        `SELECT pg_size_pretty(pg_relation_size('locations')) AS heap,
                pg_size_pretty(pg_relation_size('locations_pkey')) AS idx`,
      )
    ).rows[0];
    console.log(`  sizes: heap=${size.heap}, index=${size.idx}`);

    if (flags.has('--skip-verify')) {
      console.log('verify skipped');
      return;
    }
    console.log('verify:');
    const boundary = before > 0 && before < objects ? before : undefined;
    const results = await timed('verify', () =>
      runChecks(client, { objects, seed, t0, sample: 50, grown: grow, boundary }),
    );
    for (const r of results) console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.name}: ${r.detail}`);
    const failed = results.filter((r) => !r.ok).length;
    console.log(failed === 0 ? 'PREPARE-VOLUME PASSED' : `PREPARE-VOLUME FAILED (${failed} checks)`);
    if (failed > 0) process.exitCode = 1;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});