-- Migration: Create districts table
-- Created: 2025-01-01

CREATE TABLE IF NOT EXISTS districts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  state VARCHAR(100) NOT NULL,
  code VARCHAR(20) UNIQUE,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_districts_state ON districts(state);
CREATE INDEX IF NOT EXISTS idx_districts_code ON districts(code);

COMMENT ON TABLE districts IS 'Stores district information with geographic coordinates';
COMMENT ON COLUMN districts.code IS 'Unique district code (e.g., UP-LKO)';

