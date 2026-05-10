import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { type AppConfig } from '@config/index';

/**
 * Bootstrap — NestJS application entry point.
 *
 * Startup sequence:
 *   1. NestFactory creates app + loads AppModule
 *   2. ConfigModule validates ALL env vars (fail-fast on missing/invalid)
 *   3. DatabaseModule connects to PostgreSQL
 *   4. app.listen() starts the HTTP server
 *
 * Phase 1 (active): Foundation Bootstrap.
 *   - Global prefix
 *   - Graceful shutdown hooks
 *   - Config-aware port binding
 *
 * Future phases add:
 *   - ValidationPipe        (Task 2.3 — Global Pipes & Filters)
 *   - GlobalExceptionFilter (Task 2.3)
 *   - ResponseInterceptor   (Task 2.3)
 *   - Helmet / CORS         (Phase 2 — Auth & Security)
 *   - Swagger               (Phase 2 — Auth & Security)
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // ─── API Prefix ──────────────────────────────────────────────
  // Sesuai API_STANDARD.md: all endpoints under /api/v1
  app.setGlobalPrefix('api/v1');

  // ─── Graceful Shutdown ───────────────────────────────────────
  // Required for PrismaService.onModuleDestroy to fire on
  // SIGTERM / SIGINT (Docker stop, Kubernetes pod eviction, etc.)
  app.enableShutdownHooks();

  // ─── Port from validated config ─────────────────────────────
  // ConfigService is available globally after ConfigModule loads.
  // We read from the validated 'app' namespace — never raw process.env.
  const configService = app.get(ConfigService);
  const port = configService.get<AppConfig>('app')?.port ?? 3000;

  await app.listen(port);

  const nodeEnv = configService.get<AppConfig>('app')?.nodeEnv ?? 'development';
  console.log(`[Adhitama] API running → http://localhost:${port}/api/v1`);
  console.log(`[Adhitama] Environment → ${nodeEnv}`);
}

void bootstrap();
