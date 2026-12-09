/** Minimal CLI parser: `--name value` options and bare `--flag` switches. */
export function parseArgs(
  argv: string[],
  valueNames: string[],
  flagNames: string[] = [],
): { values: Map<string, string>; flags: Set<string> } {
  const values = new Map<string, string>();
  const flags = new Set<string>();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (flagNames.includes(a)) flags.add(a);
    else if (valueNames.includes(a) && i + 1 < argv.length) values.set(a, argv[++i]);
    else throw new Error(`Unknown or incomplete argument: ${a}`);
  }
  return { values, flags };
}

export function intValue(values: Map<string, string>, name: string, def?: number): number {
  const raw = values.get(name);
  if (raw === undefined) {
    if (def === undefined) throw new Error(`Missing ${name}`);
    return def;
  }
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) throw new Error(`Invalid ${name}: ${raw}`);
  return n;
}