import { query, initializeDatabase } from '../db/connection.js';
import { logger } from '../utils/logger.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Run database migrations to create tables
 */
async function runMigrations() {
  try {
    await initializeDatabase();
    logger.info('Running database migrations...');

    // Create districts table
    await query(`
      CREATE TABLE IF NOT EXISTS districts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        state VARCHAR(100) NOT NULL,
        code VARCHAR(20) UNIQUE,
        latitude DOUBLE PRECISION,
        longitude DOUBLE PRECISION,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    logger.info('Created districts table');

    // Create mgnrega_metrics table
    await query(`
      CREATE TABLE IF NOT EXISTS mgnrega_metrics (
        id SERIAL PRIMARY KEY,
        district_id INT REFERENCES districts(id) ON DELETE CASCADE,
        year INT NOT NULL,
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
      )
    `);
    logger.info('Created mgnrega_metrics table');

    // Create indexes for better query performance
    await query(`
      CREATE INDEX IF NOT EXISTS idx_metrics_district ON mgnrega_metrics(district_id)
    `);
    await query(`
      CREATE INDEX IF NOT EXISTS idx_metrics_date ON mgnrega_metrics(year, month)
    `);
    await query(`
      CREATE INDEX IF NOT EXISTS idx_districts_state ON districts(state)
    `);
    logger.info('Created indexes');

    logger.info('Migrations completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigrations();

