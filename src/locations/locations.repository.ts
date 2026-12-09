import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { PG_POOL } from '../database/pg.provider';
import { LocationRow } from './location.mapper';

const LATEST_SQL =
  'SELECT latitude, longitude, ts FROM locations WHERE object_id = $1 ORDER BY ts DESC LIMIT 1';
const TRACK_SQL =
  'SELECT latitude, longitude, ts FROM locations WHERE object_id = $1 ORDER BY ts';
const INSERT_SQL =
  'INSERT INTO locations (object_id, latitude, longitude, ts) VALUES ($1, $2, $3, $4::timestamptz) ' +
  'ON CONFLICT DO NOTHING RETURNING latitude, longitude, ts';

@Injectable()
export class LocationsRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findLatest(objectId: number): Promise<LocationRow | undefined> {
    const res = await this.pool.query<LocationRow>({
      name: 'location_latest',
      text: LATEST_SQL,
      values: [objectId],
    });
    return res.rows[0];
  }

  async findTrack(objectId: number): Promise<LocationRow[]> {
    const res = await this.pool.query<LocationRow>({
      name: 'location_track',
      text: TRACK_SQL,
      values: [objectId],
    });
    return res.rows;
  }

  async insert(
    objectId: number,
    latitude: number,
    longitude: number,
    tsIso: string,
  ): Promise<LocationRow | undefined> {
    const res = await this.pool.query<LocationRow>({
      name: 'location_insert',
      text: INSERT_SQL,
      values: [objectId, latitude, longitude, tsIso],
    });
    return res.rows[0];
  }
}