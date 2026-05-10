import { Module } from '@nestjs/common';
import { ConfigModule } from '@config/index';
import { DatabaseModule } from '@core/database';

/**
 * AppModule — Root application module.
 *
 * Import order is SIGNIFICANT — follow this sequence:
 *
 *   1. ConfigModule    — MUST be first (validates env vars before anything connects)
 *   2. DatabaseModule  — depends on DATABASE_URL being validated
 *
 * Phase 1 (active):
 *   ✅ ConfigModule    — env validation + typed config (Task 2.2.3)
 *   ✅ DatabaseModule  — Prisma connection (Task 2.2.2.b)
 *
 * Phase 1 — upcoming:
 *   ⬜ RedisModule     — Redis connection (Task 2.2.4)
 *
 * Phase 2 — Auth & Security:
 *   ⬜ AuthModule
 *   ⬜ RbacModule
 *   ⬜ TenantModule
 *   ⬜ AuditModule
 *
 * Rules:
 *   - ConfigModule is @Global + isGlobal — do NOT re-import in feature modules
 *   - DatabaseModule is @Global — do NOT re-import in feature modules
 *   - Each module addition requires approval per MASTER_IMPLEMENTATION_PLAN.md
 */
@Module({
  imports: [
    // ─── 1. Config (always first) ───────────────────────────
    ConfigModule,

    // ─── 2. Core Infrastructure ─────────────────────────────
    DatabaseModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
