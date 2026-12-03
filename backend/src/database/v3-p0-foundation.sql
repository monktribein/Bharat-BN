-- ============================================================================
-- BharatBN™ V3 — P0 Foundation Schema (PostgreSQL / Supabase)
-- Contextual RBAC, Locations, Categories, Audit Logs & URL Registry
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. CONTEXTUAL ROLE ASSIGNMENTS (Replaces single users.role)
CREATE TABLE IF NOT EXISTS user_role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN (
    'super_admin', 'platform_admin', 'qc_executive', 'seo_executive',
    'social_media_executive', 'district_partner', 'authorized_centre',
    'deo', 'acquisition_associate', 'business_owner', 'professional',
    'association_admin', 'institution_admin', 'enterprise_admin', 'registered_user'
  )),
  scope_type TEXT NOT NULL DEFAULT 'global' CHECK (scope_type IN ('global', 'territory', 'entity')),
  scope_id UUID,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role, scope_type, scope_id)
);

CREATE INDEX IF NOT EXISTS idx_role_assign_user ON user_role_assignments (user_id, is_active);

-- 2. HIERARCHICAL LOCATIONS (State -> District -> City -> Locality)
CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES locations(id) ON DELETE SET NULL,
  level TEXT NOT NULL CHECK (level IN ('country', 'state', 'district', 'city', 'locality')),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. HIERARCHICAL CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  entity_type TEXT NOT NULL DEFAULT 'business',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. IMMUTABLE AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_table TEXT NOT NULL DEFAULT '',
  target_id TEXT NOT NULL DEFAULT '',
  diff JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS target_table TEXT NOT NULL DEFAULT '';
ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS target_id TEXT NOT NULL DEFAULT '';
ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS diff JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_audit_target ON audit_logs (target_table, target_id);
CREATE INDEX IF NOT EXISTS idx_audit_actor ON audit_logs (actor_user_id);

-- 5. URL REGISTRY & REDIRECT HISTORY (Hybrid WordPress Cutover)
CREATE TABLE IF NOT EXISTS url_registry (
  path TEXT PRIMARY KEY,
  owner TEXT NOT NULL CHECK (owner IN ('wordpress', 'nextjs')),
  entity_id TEXT,
  migration_status TEXT NOT NULL DEFAULT 'legacy' CHECK (migration_status IN ('legacy', 'migrated', 'redirected')),
  redirect_target TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS url_redirect_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  old_path TEXT NOT NULL,
  new_path TEXT NOT NULL,
  status_code INTEGER NOT NULL DEFAULT 301 CHECK (status_code IN (301, 308)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
