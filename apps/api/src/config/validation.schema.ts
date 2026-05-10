import Joi from 'joi';

/**
 * Environment Validation Schema — Adhitama ERP
 *
 * Dijalankan saat bootstrap oleh ConfigModule.
 * Jika ada variable yang missing atau invalid, app GAGAL START
 * dengan pesan error yang jelas (fail-fast strategy).
 *
 * Sesuai SECURITY_DESIGN.md:
 *   - Semua credential wajib dari environment variable
 *   - Tidak ada secret hardcoded
 *
 * Sesuai MASTER_IMPLEMENTATION_PLAN.md:
 *   - Hanya variable yang aktif dipakai di phase ini yang divalidasi
 *   - JWT vars ditambahkan di Phase 2 (Auth)
 */
export const validationSchema = Joi.object({
  // ─── Application ───────────────────────────────────────────
  NODE_ENV: Joi.string()
    .valid('development', 'staging', 'production', 'test')
    .default('development')
    .description('Application runtime environment'),

  PORT: Joi.number()
    .integer()
    .min(1024)
    .max(65535)
    .default(3000)
    .description('HTTP server port'),

  // ─── Database ──────────────────────────────────────────────
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql', 'postgres'] })
    .required()
    .description('PostgreSQL connection string'),

  // ─── Redis ─────────────────────────────────────────────────
  REDIS_HOST: Joi.string()
    .hostname()
    .default('localhost')
    .description('Redis server hostname'),

  REDIS_PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(6379)
    .description('Redis server port'),

  REDIS_PASSWORD: Joi.string()
    .min(8)
    .required()
    .description('Redis authentication password'),
})
  // Allow unknown keys — OS may inject additional env vars
  // abortEarly: false → show ALL validation errors at once, not just first
  .options({ allowUnknown: true, abortEarly: false });
