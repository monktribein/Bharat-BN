import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private supabase: SupabaseClient | null = null;
  private pgPool: Pool | null = null;

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    if (
      supabaseUrl &&
      supabaseKey &&
      !supabaseUrl.includes('your-project.supabase.co')
    ) {
      this.supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false },
      });
      this.logger.log('Supabase client initialized.');
    }

    if (process.env.DATABASE_URL) {
      this.pgPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl:
          process.env.NODE_ENV === 'production'
            ? { rejectUnauthorized: false }
            : undefined,
      });
      this.logger.log('PostgreSQL connection pool initialized.');
    }

    if (!this.supabase && !this.pgPool) {
      this.logger.warn(
        'No SUPABASE_URL or DATABASE_URL configured; running with in-memory store.',
      );
    }
  }

  getSupabase(): SupabaseClient | null {
    return this.supabase;
  }

  getPool(): Pool | null {
    return this.pgPool;
  }

  isPersistent(): boolean {
    return Boolean(this.supabase || this.pgPool);
  }

  async onModuleDestroy() {
    if (this.pgPool) {
      await this.pgPool.end();
    }
  }
}
