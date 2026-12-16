-- BharatBN™ Stage 0–3 Consolidated Migration (Idempotent)
-- Safe to run in Supabase SQL Editor

-- 1. Universal Entity Relationships (Stage 1)
CREATE TABLE IF NOT EXISTS entity_relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_entity_id TEXT NOT NULL,
  target_entity_id TEXT NOT NULL,
  relation_type TEXT NOT NULL,
  role_title TEXT,
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Immutable Audit Logs (Stage 0)
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  action TEXT NOT NULL,
  diff JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_entity ON audit_logs(entity_id, created_at DESC);

-- 3. BharatBN Connect: Follows & Notifications (Stage 4)
CREATE TABLE IF NOT EXISTS entity_follows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_user_id TEXT NOT NULL,
  target_entity_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(follower_user_id, target_entity_id)
);

CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_user_id TEXT NOT NULL,
  actor_user_id TEXT,
  entity_id TEXT,
  event_type TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Monetization Engine: Products, Orders, Invoices, Commissions (Stage 3)
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  revenue_stream TEXT NOT NULL,
  base_price_paise BIGINT NOT NULL,
  gst_rate_pct NUMERIC(5,2) NOT NULL DEFAULT 18.00,
  sac_code TEXT DEFAULT '998314',
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS promo_codes (
  code TEXT PRIMARY KEY,
  discount_type TEXT NOT NULL,
  discount_value BIGINT NOT NULL,
  valid_until TIMESTAMPTZ,
  max_uses INT,
  used_count INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  product_id UUID REFERENCES products(id),
  promo_code TEXT REFERENCES promo_codes(code),
  subtotal_paise BIGINT NOT NULL,
  discount_paise BIGINT NOT NULL DEFAULT 0,
  gst_paise BIGINT NOT NULL,
  total_paise BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'created',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_no TEXT UNIQUE NOT NULL,
  order_id UUID NOT NULL REFERENCES orders(id),
  gstin TEXT,
  cgst_paise BIGINT DEFAULT 0,
  sgst_paise BIGINT DEFAULT 0,
  igst_paise BIGINT DEFAULT 0,
  pdf_url TEXT,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS partner_wallets (
  partner_user_id TEXT PRIMARY KEY,
  partner_type TEXT NOT NULL,
  balance_paise BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS commission_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_user_id TEXT NOT NULL,
  order_id UUID NOT NULL REFERENCES orders(id),
  commission_paise BIGINT NOT NULL,
  tds_paise BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
