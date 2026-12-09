import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { loadConfig } from './config/configuration';

async function bootstrap(): Promise<void> {
  try {
    process.loadEnvFile(resolve('.env'));
  } catch {
    // .env is optional: real environment variables are used as is
  }
  const config = loadConfig();

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({
      https: {
        key: readFileSync(resolve(config.tlsKeyPath)),
        cert: readFileSync(resolve(config.tlsCertPath)),
      },
    }),
    { logger: false },
  );
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();

  await app.listen(config.port, config.host);
  console.log(`GeoTracker listening on https://${config.host}:${config.port}/api`);
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});