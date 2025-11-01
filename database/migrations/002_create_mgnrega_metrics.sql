-- Migration: Create mgnrega_metrics table
-- Created: 2025-01-01

CREATE TABLE IF NOT EXISTS mgnrega_metrics (
  id SERIAL PRIMARY KEY,
  district_id INT REFERENCES districts(id) ON DELETE CASCADE,
  year INT NOT NULL CHECK (year >= 2000 AND year <= 2100),
  month INT NOT NULL CHECK (month >= 1 AND month <= 12),
  person_days BIGINT DEFAULT 0,
  wages_paid BIGINT DEFAULT 0,
  active_projects INT DEFAULT 0,
  households_assigned INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  source VARCHAR(20) DEFAULT 'manual',
  raw_json JSONB,
  UNIQUE(district_id, year, month)
);

CREATE INDEX IF NOT EXISTS idx_metrics_district ON mgnrega_metrics(district_id);
CREATE INDEX IF NOT EXISTS idx_metrics_date ON mgnrega_metrics(year, month);
CREATE INDEX IF NOT EXISTS idx_metrics_district_date ON mgnrega_metrics(district_id, year, month);

COMMENT ON TABLE mgnrega_metrics IS 'Monthly MGNREGA performance metrics by district';
COMMENT ON COLUMN mgnrega_metrics.person_days IS 'Total person-days of employment generated';
COMMENT ON COLUMN mgnrega_metrics.wages_paid IS 'Total wages paid in INR';
COMMENT ON COLUMN mgnrega_metrics.source IS 'Data source: api, seed, or manual';

