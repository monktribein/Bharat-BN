-- ============================================================================
-- BharatBN™ P3 — Jobs & Used Industrial Equipment Marketplace Schema
-- ============================================================================

-- 1. JOB POSTINGS (Gated by Premium Business Entitlements)
CREATE TABLE IF NOT EXISTS job_postings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  department TEXT,
  employment_type TEXT NOT NULL DEFAULT 'full_time'
    CHECK (employment_type IN ('full_time', 'part_time', 'contract', 'internship')),
  location_text TEXT NOT NULL,
  experience_min INTEGER DEFAULT 0,
  qualification TEXT,
  description TEXT NOT NULL,
  closing_date DATE,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('draft', 'active', 'paused', 'closed', 'expired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_jobs_entity_status ON job_postings (entity_id, status);

-- 2. USED INDUSTRIAL EQUIPMENT & B2B SURPLUS LISTINGS
CREATE TABLE IF NOT EXISTS b2b_equipment_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  category TEXT NOT NULL,
  condition TEXT NOT NULL DEFAULT 'used'
    CHECK (condition IN ('new_surplus', 'used', 'refurbished')),
  manufacture_year INTEGER,
  quantity INTEGER NOT NULL DEFAULT 1,
  asking_price_inr NUMERIC(12, 2),
  enquiry_only BOOLEAN NOT NULL DEFAULT FALSE,
  location_text TEXT NOT NULL,
  specifications JSONB NOT NULL DEFAULT '{}'::jsonb,
  media_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('draft', 'active', 'sold', 'withdrawn')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_equipment_entity_status ON b2b_equipment_listings (entity_id, status);
