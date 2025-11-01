import express from 'express';
import { query } from '../db/connection.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

/**
 * GET /api/districts
 * Returns list of all districts (filtered by state if provided)
 * If no state is provided, returns all districts
 */
router.get('/', async (req, res, next) => {
  try {
    const state = req.query.state;
    
    let result;
    if (state) {
      result = await query(
        'SELECT id, name, state, code, latitude, longitude FROM districts WHERE state = $1 ORDER BY name',
        [state]
      );
    } else {
      // Return all districts if no state specified
      result = await query(
        'SELECT id, name, state, code, latitude, longitude FROM districts ORDER BY state, name'
      );
    }

    res.json({
      success: true,
      count: result.rows.length,
      districts: result.rows
    });
  } catch (error) {
    logger.error('Error fetching districts:', error);
    next(error);
  }
});

/**
 * GET /api/districts/:id
 * Returns details for a specific district
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT id, name, state, code, latitude, longitude FROM districts WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'District not found' });
    }

    res.json({
      success: true,
      district: result.rows[0]
    });
  } catch (error) {
    logger.error('Error fetching district:', error);
    next(error);
  }
});

export default router;

