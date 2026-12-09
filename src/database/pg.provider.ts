import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

interface DbConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  poolMax: number;
}

export const pgPoolProvider: Provider = {
  provide: PG_POOL,
  inject: [ConfigService],
  useFactory: (config: ConfigService): Pool => {
    const db = config.getOrThrow<DbConfig>('db');
    const pool = new Pool({
      host: db.host,
      port: db.port,
      user: db.user,
      password: db.password,
      database: db.database,
      max: db.poolMax,
    });
    pool.on('error', (err) => {
      console.error('pg pool idle client error:', err.message);
    });
    return pool;
  },
};