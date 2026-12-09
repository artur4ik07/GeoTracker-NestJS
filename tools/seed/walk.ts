import { hashSeed, Mulberry32 } from './prng';

// Bounding box of Ukraine (degrees).
export const LAT_MIN = 44.4;
export const LAT_MAX = 52.4;
export const LON_MIN = 22.1;
export const LON_MAX = 40.2;

export const POINTS_PER_OBJECT = 100;
export const STEP_SECONDS = 60;
export const DEFAULT_SEED = 42;
export const DEFAULT_T0 = '2026-10-27T10:00:00Z';

const METERS_PER_DEG_LAT = 111_320;
const SPEED_MIN = 5; // m/s
const SPEED_MAX = 20; // m/s
const MAX_TURN = 0.35; // rad per step (~20 degrees)
const MAX_ACCEL = 1.5; // m/s per step

export interface Point {
  latitude: number;
  longitude: number;
}

/** Rounds to 6 decimal places (~0.1 m). */
function round6(v: number): number {
  return Math.round(v * 1e6) / 1e6;
}

/**
 * Random walk of one object. Every value depends only on (globalSeed, index)
 * and the number of steps taken, never on other objects or on batching.
 */
export class ObjectWalker {
  readonly index: number;
  /** Seconds added to every timestamp of this object, in [0, 59]. */
  readonly offsetSeconds: number;

  private readonly rng: Mulberry32;
  private lat: number;
  private lon: number;
  private heading: number;
  private speed: number;
  private started = false;

  constructor(globalSeed: number, index: number) {
    this.index = index;
    this.rng = new Mulberry32(hashSeed(globalSeed, index));
    this.offsetSeconds = Math.floor(this.rng.next() * STEP_SECONDS);
    this.lat = this.rng.range(LAT_MIN, LAT_MAX);
    this.lon = this.rng.range(LON_MIN, LON_MAX);
    this.heading = this.rng.range(0, 2 * Math.PI);
    this.speed = this.rng.range(SPEED_MIN, SPEED_MAX);
  }

  /** Returns point k = 0, 1, 2, ... in order (first call gives the start point). */
  next(): Point {
    if (this.started) this.advance();
    this.started = true;
    return { latitude: round6(this.lat), longitude: round6(this.lon) };
  }

  private advance(): void {
    const rng = this.rng;
    this.heading += rng.range(-MAX_TURN, MAX_TURN);
    this.speed += rng.range(-MAX_ACCEL, MAX_ACCEL);
    if (this.speed < SPEED_MIN) this.speed = SPEED_MIN;
    if (this.speed > SPEED_MAX) this.speed = SPEED_MAX;

    const dist = this.speed * STEP_SECONDS;
    const dLat = (dist * Math.cos(this.heading)) / METERS_PER_DEG_LAT;
    const dLon =
      (dist * Math.sin(this.heading)) /
      (METERS_PER_DEG_LAT * Math.cos((this.lat * Math.PI) / 180));
    this.lat += dLat;
    this.lon += dLon;

    // Reflect from the bounding box; flip the matching heading component.
    if (this.lat < LAT_MIN) {
      this.lat = 2 * LAT_MIN - this.lat;
      this.heading = Math.PI - this.heading;
    } else if (this.lat > LAT_MAX) {
      this.lat = 2 * LAT_MAX - this.lat;
      this.heading = Math.PI - this.heading;
    }
    if (this.lon < LON_MIN) {
      this.lon = 2 * LON_MIN - this.lon;
      this.heading = -this.heading;
    } else if (this.lon > LON_MAX) {
      this.lon = 2 * LON_MAX - this.lon;
      this.heading = -this.heading;
    }
  }
}

/** Regenerates the full track of one object (used by verify-dataset). */
export function generateTrack(
  globalSeed: number,
  index: number,
  t0: string = DEFAULT_T0,
): Array<Point & { ts: string }> {
  const walker = new ObjectWalker(globalSeed, index);
  const table = buildTimestampTable(t0);
  const out: Array<Point & { ts: string }> = [];
  for (let k = 0; k < POINTS_PER_OBJECT; k++) {
    const p = walker.next();
    out.push({ ...p, ts: table[k * STEP_SECONDS + walker.offsetSeconds] });
  }
  return out;
}

/**
 * ISO strings for T0 + s seconds, s = 0 .. 99*60+59 = 5999.
 * ts = T0 + k*60 + offset_i, so the table is indexed by k*60 + offset_i.
 */
export function buildTimestampTable(t0: string): string[] {
  const base = Date.parse(t0);
  if (Number.isNaN(base)) throw new Error(`Invalid T0: ${t0}`);
  const size = (POINTS_PER_OBJECT - 1) * STEP_SECONDS + STEP_SECONDS;
  const table = new Array<string>(size);
  for (let s = 0; s < size; s++) {
    table[s] = new Date(base + s * 1000).toISOString().replace('.000Z', 'Z');
  }
  return table;
}