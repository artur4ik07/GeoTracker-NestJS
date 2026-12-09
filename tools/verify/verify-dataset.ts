import { envClient } from '../seed/db';
import { intValue, parseArgs } from '../common/args';
import { DEFAULT_SEED, DEFAULT_T0 } from '../seed/walk';
import { runChecks } from './checks';

const USAGE =
  'Usage: tsx tools/verify/verify-dataset.ts --objects N [--seed 42] [--t0 ISO] [--sample 50]';

async function main(): Promise<void> {
  const { values } = parseArgs(process.argv.slice(2), ['--objects', '--seed', '--t0', '--sample']);
  if (!values.has('--objects')) throw new Error(USAGE);
  const opts = {
    objects: intValue(values, '--objects'),
    seed: intValue(values, '--seed', DEFAULT_SEED),
    t0: values.get('--t0') ?? DEFAULT_T0,
    sample: intValue(values, '--sample', 50),
  };
  const client = envClient();
  await client.connect();
  try {
    const results = await runChecks(client, opts);
    for (const r of results) console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.name}: ${r.detail}`);
    const failed = results.filter((r) => !r.ok).length;
    console.log(failed === 0 ? 'VERIFY PASSED' : `VERIFY FAILED (${failed} checks)`);
    if (failed > 0) process.exitCode = 1;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});