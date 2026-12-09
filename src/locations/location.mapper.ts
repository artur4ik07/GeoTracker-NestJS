export type LocationRow = {
  latitude: number;
  longitude: number;
  ts: Date;
};

export function formatObjectId(id: number): string {
  return 'object-' + String(id).padStart(5, '0');
}

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 19) + 'Z';
}

export function toPoint(row: LocationRow) {
  return {
    latitude: row.latitude,
    longitude: row.longitude,
    timestamp: toIso(row.ts),
  };
}