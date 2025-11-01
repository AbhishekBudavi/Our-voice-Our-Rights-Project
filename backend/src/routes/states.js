import express from 'express';
import { query } from '../db/connection.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

/**
 * GET /api/states
 * Returns list of all states that have districts
 */
router.get('/', async (req, res, next) => {
  try {
    const result = await query(
      'SELECT DISTINCT state FROM districts ORDER BY state'
    );

    res.json({
      success: true,
      count: result.rows.length,
      states: result.rows.map(row => row.state)
    });
  } catch (error) {
    logger.error('Error fetching states:', error);
    next(error);
  }
});

export default router;

