import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createHash } from 'node:crypto';
import type { Client } from 'pg';
import { from as copyFrom } from 'pg-copy-streams';
import {
  ObjectWalker,
  POINTS_PER_OBJECT,
  STEP_SECONDS,
  buildTimestampTable,
} from './walk';

export interface SeedOptions {
  objects: number;
  /** First object index to emit (default 1); objects from..objects form one interleaved batch. */
  from?: number;
  seed: number;
  t0: string;
  /** Rows per chunk handed to the COPY stream. */
  chunkRows: number;
}

/**
 * Interleaved row stream: outer loop over steps k = 0..99, inner loop over
 * objects i = from..N. Neighbouring rows therefore belong to different objects.
 * Yields text chunks in COPY text format: object_id, latitude, longitude, ts.
 */
export function* rowChunks(opts: SeedOptions): Generator<string> {
  const { objects, seed, t0, chunkRows } = opts;
  const table = buildTimestampTable(t0);
  const from = opts.from ?? 1;
  const walkers: ObjectWalker[] = [];
  for (let i = from; i <= objects; i++) walkers.push(new ObjectWalker(seed, i));

  let buf: string[] = [];
  for (let k = 0; k < POINTS_PER_OBJECT; k++) {
    const base = k * STEP_SECONDS;
    for (const w of walkers) {
      const i = w.index;
      const p = w.next();
      buf.push(
        `${i}\t${p.latitude.toFixed(6)}\t${p.longitude.toFixed(6)}\t${table[base + w.offsetSeconds]}\n`,
      );
      if (buf.length >= chunkRows) {
        yield buf.join('');
        buf = [];
      }
    }
  }
  if (buf.length > 0) yield buf.join('');
}

/** COPY into locations. Readable.from + pipeline give backpressure for free. */
export async function copyDataset(client: Client, opts: SeedOptions): Promise<number> {
  const sink = client.query(
    copyFrom('COPY locations (object_id, latitude, longitude, ts) FROM STDIN'),
  );
  await pipeline(Readable.from(rowChunks(opts), { objectMode: false }), sink);
  return sink.rowCount ?? 0;
}

/** Dry run: SHA-256 over the whole stream, no database needed. */
export function hashDataset(opts: SeedOptions): { sha256: string; rows: number } {
  const hash = createHash('sha256');
  let rows = 0;
  for (const chunk of rowChunks(opts)) {
    hash.update(chunk);
    for (let p = chunk.indexOf('\n'); p !== -1; p = chunk.indexOf('\n', p + 1)) rows++;
  }
  return { sha256: hash.digest('hex'), rows };
}