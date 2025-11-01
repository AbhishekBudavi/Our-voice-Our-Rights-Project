import axios from 'axios';
import { query } from '../db/connection.js';
import { initializeDatabase } from '../db/connection.js';
import { logger } from '../utils/logger.js';
import fs from 'fs-extra';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Use environment variable or default path
// In Docker: /app/data/snapshots (mounted volume)
// Locally: ../data/snapshots from backend folder
const SNAPSHOTS_DIR = process.env.SNAPSHOTS_DIR || 
  (process.env.NODE_ENV === 'production' 
    ? '/app/data/snapshots'
    : join(process.cwd(), '..', 'data', 'snapshots'));
const API_BASE_URL = process.env.API_BASE_URL || 'https://api.data.gov.in/resource/';

/**
 * Create snapshots directory if it doesn't exist
 */
async function ensureSnapshotsDir() {
  await fs.ensureDir(SNAPSHOTS_DIR);
  logger.info(`Snapshots directory: ${SNAPSHOTS_DIR}`);
}

/**
 * Save API response as JSON snapshot
 */
async function saveSnapshot(data, filename) {
  await ensureSnapshotsDir();
  const filepath = join(SNAPSHOTS_DIR, filename);
  await fs.writeJSON(filepath, data, { spaces: 2 });
  logger.info(`Snapshot saved: ${filename}`);
  return filepath;
}

/**
 * Load last saved snapshot as fallback
 */
async function loadLastSnapshot() {
  try {
    const files = await fs.readdir(SNAPSHOTS_DIR);
    if (files.length === 0) return null;

    // Sort by filename (which includes timestamp) and get latest
    const sortedFiles = files.sort().reverse();
    const latestFile = sortedFiles[0];
    const filepath = join(SNAPSHOTS_DIR, latestFile);
    const data = await fs.readJSON(filepath);
    logger.info(`Loaded snapshot: ${latestFile}`);
    return data;
  } catch (error) {
    logger.error('Error loading snapshot:', error);
    return null;
  }
}

/**
 * Fetch data from data.gov.in API
 * Note: This is a placeholder - actual API endpoint and format may vary
 */
async function fetchAPIData() {
  const apiKey = process.env.DATA_GOV_API_KEY || '';
  const resourceId = process.env.MGNREGA_RESOURCE_ID || '';

  if (!resourceId) {
    logger.warn('MGNREGA_RESOURCE_ID not configured. Using mock data.');
    return null;
  }

  try {
    const url = `${API_BASE_URL}${resourceId}`;
    const params = {
      'api-key': apiKey,
      format: 'json',
      limit: 10000,
      offset: 0
    };

    logger.info(`Fetching data from: ${url}`);
    const response = await axios.get(url, { params, timeout: 30000 });
    return response.data;
  } catch (error) {
    logger.error('API fetch error:', error.message);
    throw error;
  }
}

/**
 * Parse and normalize API data into structured format
 * This function adapts to the actual API response structure
 */
function parseAPIData(apiData) {
  if (!apiData || !apiData.records) {
    logger.warn('Invalid API data structure');
    return [];
  }

  // Map API fields to our schema
  // Adjust field mapping based on actual API response
  return apiData.records.map(record => ({
    district_name: record.district || record.District || '',
    year: parseInt(record.year || record.Year || new Date().getFullYear()),
    month: parseInt(record.month || record.Month || new Date().getMonth() + 1),
    person_days: parseInt(record.person_days || record['Person Days'] || 0),
    wages_paid: parseInt(record.wages_paid || record['Wages Paid'] || 0),
    active_projects: parseInt(record.active_projects || record['Active Projects'] || 0),
    households_assigned: parseInt(record.households_assigned || record['Households'] || 0),
    raw_json: record
  }));
}

/**
 * Get district ID by name and state
 */
async function getDistrictId(districtName, state = 'Uttar Pradesh') {
  const result = await query(
    'SELECT id FROM districts WHERE name = $1 AND state = $2',
    [districtName, state]
  );
  return result.rows[0]?.id || null;
}

/**
 * Upsert metrics into database
 */
async function upsertMetrics(parsedData) {
  let inserted = 0;
  let updated = 0;

  for (const item of parsedData) {
    const districtId = await getDistrictId(item.district_name);

    if (!districtId) {
      logger.warn(`District not found: ${item.district_name}`);
      continue;
    }

    // Check if record exists
    const existing = await query(
      'SELECT id FROM mgnrega_metrics WHERE district_id = $1 AND year = $2 AND month = $3',
      [districtId, item.year, item.month]
    );

    if (existing.rows.length > 0) {
      // Update existing record
      await query(
        `UPDATE mgnrega_metrics 
         SET person_days = $1, wages_paid = $2, active_projects = $3, 
             households_assigned = $4, raw_json = $5, source = 'api'
         WHERE district_id = $6 AND year = $7 AND month = $8`,
        [
          item.person_days,
          item.wages_paid,
          item.active_projects,
          item.households_assigned,
          JSON.stringify(item.raw_json),
          districtId,
          item.year,
          item.month
        ]
      );
      updated++;
    } else {
      // Insert new record
      await query(
        `INSERT INTO mgnrega_metrics 
         (district_id, year, month, person_days, wages_paid, active_projects, households_assigned, raw_json, source)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'api')`,
        [
          districtId,
          item.year,
          item.month,
          item.person_days,
          item.wages_paid,
          item.active_projects,
          item.households_assigned,
          JSON.stringify(item.raw_json)
        ]
      );
      inserted++;
    }
  }

  logger.info(`ETL complete: ${inserted} inserted, ${updated} updated`);
  return { inserted, updated };
}

/**
 * Main ETL function
 */
export async function runETL() {
  try {
    logger.info('Starting ETL job...');
    await initializeDatabase();

    let apiData = null;
    let usedSnapshot = false;

    try {
      apiData = await fetchAPIData();
      if (apiData) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        await saveSnapshot(apiData, `snapshot-${timestamp}.json`);
      }
    } catch (error) {
      logger.warn('API fetch failed, using last snapshot:', error.message);
      apiData = await loadLastSnapshot();
      usedSnapshot = true;
    }

    if (!apiData) {
      logger.warn('No data available (API and snapshot both unavailable)');
      return { success: false, message: 'No data available' };
    }

    const parsedData = parseAPIData(apiData);
    if (parsedData.length === 0) {
      logger.warn('No valid data to process');
      return { success: false, message: 'No valid data' };
    }

    const result = await upsertMetrics(parsedData);

    return {
      success: true,
      inserted: result.inserted,
      updated: result.updated,
      usedSnapshot
    };
  } catch (error) {
    logger.error('ETL job failed:', error);
    throw error;
  }
}

// Run ETL if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runETL()
    .then(result => {
      logger.info('ETL result:', result);
      process.exit(0);
    })
    .catch(error => {
      logger.error('ETL error:', error);
      process.exit(1);
    });
}

