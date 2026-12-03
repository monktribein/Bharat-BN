-- ============================================================================
-- BharatBN™ Phase 2 Commercial MVP Schema (PostgreSQL / Supabase)
-- Configurable Plans, Commissions, Orders, Partner Centres & AI Logs
-- ============================================================================

-- 1. CONFIGURABLE PLANS (No hardcoded pricing)
CREATE TABLE IF NOT EXISTS plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL
    CHECK (category IN ('listing', 'membership', 'promotion', 'pay_as_you_rank', 'enterprise')),
  price_inr NUMERIC(10, 2) NOT NULL DEFAULT 0,
  gst_percent NUMERIC(5, 2) NOT NULL DEFAULT 18.00,
  billing_cycle TEXT NOT NULL DEFAULT 'one_time'
    CHECK (billing_cycle IN ('free', 'one_time', 'annual', 'per_campaign', 'milestone')),
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default plans from BharatBN Briefing (configurable anytime)
INSERT INTO plans (code, name, category, price_inr, billing_cycle, features)
VALUES
  ('FREE_LISTING', 'Self-Service Business Listing', 'listing', 0, 'free', '["Dedicated webpage", "Contact & location", "Customer enquiries"]'::jsonb),
  ('ASSISTED_INTRO', 'Assisted Listing — Introductory', 'listing', 151, 'one_time', '["AI-assisted profile", "Operator review", "HQ approval", "SEO-ready page"]'::jsonb),
  ('ASSISTED_STD', 'Assisted Listing — Standard', 'listing', 251, 'one_time', '["AI-assisted profile", "Operator review", "HQ approval", "SEO-ready page", "Priority indexing"]'::jsonb),
  ('PREMIUM_ANNUAL', 'Premium Business Membership', 'membership', 999, 'annual', '["Extended gallery", "Job vacancies", "Industrial exchange", "Advanced analytics", "Priority support"]'::jsonb),
  ('SOCIAL_LAUNCH', 'Social Launch', 'promotion', 99, 'per_campaign', '["AI social creative", "City/National page post"]'::jsonb),
  ('BHARATBN_REACH', 'BharatBN Reach', 'promotion', 2000, 'per_campaign', '["Targeted paid campaign", "Audience reach"]'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- 2. CONFIGURABLE COMMISSION RULES (No hardcoded splits)
CREATE TABLE IF NOT EXISTS commission_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
  beneficiary_role TEXT NOT NULL
    CHECK (beneficiary_role IN ('acquisition_partner', 'data_entry_operator', 'district_partner', 'headquarters')),
  amount_inr NUMERIC(10, 2) NOT NULL DEFAULT 0,
  effective_from TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (plan_id, beneficiary_role, effective_from)
);

-- 3. AUTHORIZED DIGITAL SERVICE CENTRES (Partners)
CREATE TABLE IF NOT EXISTS partner_centres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  centre_name TEXT NOT NULL,
  centre_code TEXT NOT NULL UNIQUE,
  district TEXT NOT NULL,
  state TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PAYMENT ORDERS (Strictly non-AI)
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  entity_id TEXT REFERENCES entities(id) ON DELETE SET NULL,
  plan_id UUID NOT NULL REFERENCES plans(id),
  partner_centre_id UUID REFERENCES partner_centres(id) ON DELETE SET NULL,
  base_amount_inr NUMERIC(10, 2) NOT NULL,
  gst_amount_inr NUMERIC(10, 2) NOT NULL DEFAULT 0,
  total_amount_inr NUMERIC(10, 2) NOT NULL,
  payment_gateway TEXT DEFAULT 'razorpay',
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  status TEXT NOT NULL DEFAULT 'created'
    CHECK (status IN ('created', 'paid', 'failed', 'refunded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_entity ON orders (entity_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);

-- 5. COMMISSION LEDGER (Approval-based earnings & settlements)
CREATE TABLE IF NOT EXISTS commission_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  beneficiary_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  beneficiary_role TEXT NOT NULL
    CHECK (beneficiary_role IN ('acquisition_partner', 'data_entry_operator', 'district_partner', 'headquarters')),
  amount_inr NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_approval'
    CHECK (status IN ('pending_approval', 'credited', 'settled', 'reversed')),
  settled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_commission_user ON commission_ledger (beneficiary_user_id);
CREATE INDEX IF NOT EXISTS idx_commission_status ON commission_ledger (status);

-- 6. AI PROFILE GENERATION LOGS (Content drafting & operator review)
CREATE TABLE IF NOT EXISTS ai_generation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  requested_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  input_payload JSONB NOT NULL,
  generated_output JSONB NOT NULL,
  review_status TEXT NOT NULL DEFAULT 'draft'
    CHECK (review_status IN ('draft', 'operator_reviewed', 'hq_approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
