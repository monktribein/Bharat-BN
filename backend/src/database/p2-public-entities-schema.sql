-- ============================================================================
-- BharatBN™ P2 — GovConnect, Institutions & Associations Schema
-- ============================================================================

-- 1. GOVERNMENT OFFICE PROFILES (With mandatory non-endorsement disclaimer)
CREATE TABLE IF NOT EXISTS gov_office_profiles (
  entity_id TEXT PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  department_name TEXT NOT NULL,
  jurisdiction TEXT,
  official_portal_url TEXT,
  helpline_number TEXT,
  disclaimer_text TEXT NOT NULL DEFAULT 'Informational listing compiled from public/official sources. Not an official government portal or endorsement.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. DESIGNATION TENURE HISTORY (Separates office from current holder)
CREATE TABLE IF NOT EXISTS entity_tenures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  office_entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  person_entity_id TEXT REFERENCES entities(id) ON DELETE SET NULL,
  holder_name TEXT NOT NULL,
  designation_title TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  source_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tenures_office ON entity_tenures (office_entity_id, is_current);

-- 3. ASSOCIATIONS, CLUBS & NGO PROFILES
CREATE TABLE IF NOT EXISTS association_profiles (
  entity_id TEXT PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  registration_number TEXT,
  objectives TEXT,
  office_bearers JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
