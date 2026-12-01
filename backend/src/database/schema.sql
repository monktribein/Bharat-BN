-- ============================================================================
-- BharatBN™ Phase 1 Foundation Schema (PostgreSQL / Supabase)
-- Universal Entity Engine + Authentication & RBAC + Profile + SEO + Search
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USERS & RBAC (Strictly non-AI)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user'
    CHECK (role IN ('user', 'owner', 'partner', 'admin', 'super_admin')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (LOWER(email));
CREATE INDEX IF NOT8 EXISTS idx_users_phone ON users (phone);

-- 2. UNIVERSAL ENTITIES (Businesses, People, Associations, Institutions, Government)
CREATE TABLE IF NOT EXISTS entities (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL
    CHECK (type IN ('business', 'person', 'association', 'institution', 'government')),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'pending_review', 'approved', 'suspended')),
  owner_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_claimed BOOLEAN NOT NULL DEFAULT FALSE,
  city_slug TEXT,
  category_slug TEXT,
  views_count BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_entities_type ON entities (type);
CREATE INDEX IF NOT EXISTS idx_entities_status ON entities (status);
CREATE INDEX IF NOT EXISTS idx_entities_city_category ON entities (city_slug, category_slug);
CREATE INDEX IF NOT EXISTS idx_entities_owner ON entities (owner_user_id);

-- 3. ENTITY PROFILES (Unified profile payload for every entity type)
CREATE TABLE IF NOT EXISTS entity_profiles (
  entity_id TEXT PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  headline TEXT,
  badge TEXT,
  about_text TEXT,
  avatar_url TEXT,
  cover_url TEXT,
  email TEXT,
  phone TEXT,
  whatsapp TEXT,
  website TEXT,
  address_line TEXT,
  pincode TEXT,
  location TEXT,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  services JSONB NOT NULL DEFAULT '[]'::jsonb,
  sections JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ENTITY RELATIONSHIPS (Graph connecting Businesses, People, Associations, etc.)
CREATE TABLE IF NOT EXISTS entity_relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  to_entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL
    CHECK (relationship_type IN (
      'founder_of',
      'works_at',
      'member_of',
      'partner_of',
      'branch_of',
      'endorsed_by',
      'follows'
    )),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (from_entity_id, to_entity_id, relationship_type)
);

CREATE INDEX IF NOT EXISTS idx_rel_from ON entity_relationships (from_entity_id);
CREATE INDEX IF NOT EXISTS idx_rel_to ON entity_relationships (to_entity_id);

-- 5. SEO METADATA & URL REGISTRY
CREATE TABLE IF NOT EXISTS seo_metadata (
  entity_id TEXT PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  canonical_url TEXT NOT NULL,
  meta_title TEXT,
  meta_description TEXT,
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  json_ld JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_indexed BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
