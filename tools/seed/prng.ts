// Deterministic hashing and PRNG helpers (no external dependencies).

/** 32-bit avalanche mix (murmur3 finalizer). */
function fmix32(h: number): number {
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** seed_i = hash(globalSeed, i). Independent of the total number of objects. */
export function hashSeed(globalSeed: number, index: number): number {
  let h = fmix32((globalSeed >>> 0) ^ 0x9e3779b9);
  h = fmix32(h ^ Math.imul(index >>> 0, 0x85ebca6b));
  return fmix32(h + 0x6a09e667);
}

/** Small per-object PRNG (mulberry32). Returns floats in [0, 1). */
export class Mulberry32 {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0;
  }

  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Uniform float in [min, max). */
  range(min: number, max: number): number {
    return min + (max - min) * this.next();
  }
}