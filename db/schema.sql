-- ============================================================================
-- Mitjen Interiors — Leads Table Schema (PostgreSQL & MySQL Compatible)
-- Run the section matching your SQL database.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- OPTION A: PostgreSQL (Neon / Supabase / RDS / Self-hosted Postgres)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_leads (
  id BIGSERIAL PRIMARY KEY,
  source VARCHAR(80) NOT NULL DEFAULT 'Website Form',
  scope VARCHAR(120) DEFAULT '',
  name VARCHAR(160) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(60) NOT NULL,
  city VARCHAR(120) DEFAULT '',
  subject VARCHAR(240) DEFAULT '',
  message TEXT NOT NULL,
  ip_address VARCHAR(80) DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_leads_created_at
  ON contact_leads (created_at DESC);

-- ----------------------------------------------------------------------------
-- OPTION B: MySQL / MariaDB (cPanel / Hostinger / PlanetScale / RDS MySQL)
-- ----------------------------------------------------------------------------
-- CREATE TABLE IF NOT EXISTS contact_leads (
--   id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
--   source VARCHAR(80) NOT NULL DEFAULT 'Website Form',
--   scope VARCHAR(120) DEFAULT '',
--   name VARCHAR(160) NOT NULL,
--   email VARCHAR(200) NOT NULL,
--   phone VARCHAR(60) NOT NULL,
--   city VARCHAR(120) DEFAULT '',
--   subject VARCHAR(240) DEFAULT '',
--   message TEXT NOT NULL,
--   ip_address VARCHAR(80) DEFAULT '',
--   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
--   INDEX idx_contact_leads_created_at (created_at)
-- );
