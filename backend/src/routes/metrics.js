import express from 'express';
import { query } from '../db/connection.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

/**
 * GET /api/metrics/districts/:id/metrics
 * Returns monthly MGNREGA metrics for a specific district
 * Query params: from (YYYY-MM), to (YYYY-MM)
 */
router.get('/districts/:id/metrics', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { from, to } = req.query;

    // Build query with optional date filtering
    let sql = `
      SELECT 
        id, 
        year, 
        month,
        person_days,
        wages_paid,
        active_projects,
        households_assigned,
        created_at,
        source
      FROM mgnrega_metrics
      WHERE district_id = $1
    `;
    const params = [id];

    // Add date filters if provided
    if (from) {
      const [fromYear, fromMonth] = from.split('-').map(Number);
      sql += ` AND (year > $${params.length + 1} OR (year = $${params.length + 1} AND month >= $${params.length + 2}))`;
      params.push(fromYear, fromMonth);
    }

    if (to) {
      const [toYear, toMonth] = to.split('-').map(Number);
      const startIdx = params.length;
      sql += ` AND (year < $${startIdx + 1} OR (year = $${startIdx + 1} AND month <= $${startIdx + 2}))`;
      params.push(toYear, toMonth);
    }

    sql += ' ORDER BY year DESC, month DESC LIMIT 24'; // Last 24 months

    const result = await query(sql, params);

    // Format response with date strings
    const metrics = result.rows.map(row => ({
      ...row,
      date: `${row.year}-${String(row.month).padStart(2, '0')}`,
      person_days: row.person_days ? Number(row.person_days) : 0,
      wages_paid: row.wages_paid ? Number(row.wages_paid) : 0,
      active_projects: row.active_projects || 0,
      households_assigned: row.households_assigned || 0
    }));

    res.json({
      success: true,
      count: metrics.length,
      metrics
    });
  } catch (error) {
    logger.error('Error fetching metrics:', error);
    next(error);
  }
});

/**
 * GET /api/metrics/latest
 * Returns the most recent update timestamp
 */
router.get('/latest', async (req, res, next) => {
  try {
    const result = await query(
      'SELECT MAX(created_at) as last_updated FROM mgnrega_metrics'
    );

    res.json({
      success: true,
      last_updated: result.rows[0]?.last_updated || null
    });
  } catch (error) {
    logger.error('Error fetching latest metrics:', error);
    next(error);
  }
});

export default router;

