export interface AppConfig {
  host: string;
  port: number;
  tlsKeyPath: string;
  tlsCertPath: string;
  db: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
    poolMax: number;
  };
}

export function loadConfig(): AppConfig {
  const env = process.env;
  return {
    host: env.HOST ?? '0.0.0.0',
    port: parseInt(env.PORT ?? '3443', 10),
    tlsKeyPath: 'certs/key.pem',
    tlsCertPath: 'certs/cert.pem',
    db: {
      host: env.DB_HOST ?? 'localhost',
      port: parseInt(env.DB_PORT ?? '5432', 10),
      user: env.DB_USER ?? 'geotracker',
      password: env.DB_PASSWORD ?? '',
      database: env.DB_NAME ?? 'geotracker',
      poolMax: parseInt(env.DB_POOL_MAX ?? '10', 10),
    },
  };
}