import { envClient } from './db';
import { copyDataset, hashDataset, type SeedOptions } from './copy-loader';
import { DEFAULT_SEED, DEFAULT_T0, POINTS_PER_OBJECT } from './walk';

const USAGE = `Usage: tsx tools/seed/cli.ts --objects N [--seed 42] [--t0 ISO] [--chunk-rows 50000] [--truncate] [--dry-run]
  --objects     number of objects (1..N, 100 points each)
  --seed        global seed (default ${DEFAULT_SEED})
  --t0          start time, ISO-8601 UTC (default ${DEFAULT_T0})
  --chunk-rows  rows per COPY chunk (default 50000)
  --truncate    TRUNCATE locations before loading (otherwise the table must be empty)
  --dry-run     no database: print row count and SHA-256 of the generated stream`;

function parseArgs(argv: string[]) {
  const flags = new Set(['--truncate', '--dry-run', '--help']);
  const values = new Map<string, string>();
  const on = new Set<string>();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (flags.has(a)) on.add(a);
    else if (a.startsWith('--') && i + 1 < argv.length) values.set(a, argv[++i]);
    else throw new Error(`Unknown argument: ${a}\n${USAGE}`);
  }
  const int = (name: string, def?: number): number => {
    const raw = values.get(name);
    if (raw === undefined) {
      if (def === undefined) throw new Error(`Missing ${name}\n${USAGE}`);
      return def;
    }
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 0) throw new Error(`Invalid ${name}: ${raw}`);
    return n;
  };
  const opts: SeedOptions = {
    objects: int('--objects'),
    seed: int('--seed', DEFAULT_SEED),
    t0: values.get('--t0') ?? DEFAULT_T0,
    chunkRows: int('--chunk-rows', 50_000),
  };
  if (opts.objects < 1) throw new Error('--objects must be >= 1');
  if (opts.chunkRows < 1) throw new Error('--chunk-rows must be >= 1');
  return { opts, truncate: on.has('--truncate'), dryRun: on.has('--dry-run'), help: on.has('--help') };
}

async function main(): Promise<void> {
  if (process.argv.includes('--help')) {
    console.log(USAGE);
    return;
  }
  const { opts, truncate, dryRun } = parseArgs(process.argv.slice(2));
  const expected = opts.objects * POINTS_PER_OBJECT;

  if (dryRun) {
    const t = Date.now();
    const { sha256, rows } = hashDataset(opts);
    console.log(`dry-run objects=${opts.objects} seed=${opts.seed} rows=${rows} sha256=${sha256} (${Date.now() - t} ms)`);
    return;
  }

  const client = envClient();
  await client.connect();
  try {
    if (truncate) {
      await client.query('TRUNCATE locations');
    } else {
      const r = await client.query('SELECT EXISTS (SELECT 1 FROM locations) AS has_rows');
      if (r.rows[0].has_rows) throw new Error('locations is not empty; use --truncate');
    }
    // Keep synchronous commit: async commit leaves xmin hint bits unset and VACUUM then cannot mark pages all-visible.
    await client.query('SET synchronous_commit = on');
    const t = Date.now();
    const copied = await copyDataset(client, opts);
    const sec = (Date.now() - t) / 1000;
    console.log(`copied ${copied} rows (expected ${expected}) in ${sec.toFixed(1)} s, ${Math.round(copied / sec)} rows/s`);
    if (copied !== expected) throw new Error('Row count mismatch');
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});