import { Client } from 'pg';

/** Client configured like src/ (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME); reads .env from cwd. */
export function envClient(): Client {
  try {
    process.loadEnvFile('.env');
  } catch {
    /* .env optional: environment variables may already be set */
  }
  return new Client({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
}