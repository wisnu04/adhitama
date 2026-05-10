// ─── Module ──────────────────────────────────────────────────
export { ConfigModule } from './config.module';

// ─── Config Factories ─────────────────────────────────────────
export { appConfig } from './app.config';
export { databaseConfig } from './database.config';
export { redisConfig } from './redis.config';

// ─── Config Interfaces (typed access) ────────────────────────
export type { AppConfig } from './app.config';
export type { DatabaseConfig } from './database.config';
export type { RedisConfig } from './redis.config';
