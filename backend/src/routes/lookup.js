import express from 'express';
import { query } from '../db/connection.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

/**
 * GET /api/lookup
 * Finds nearest district from coordinates using Haversine formula
 * Query params: lat, lon
 */
router.get('/', async (req, res, next) => {
  try {
    const lat = parseFloat(req.query.lat);
    const lon = parseFloat(req.query.lon);

    if (!lat || !lon || isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({
        error: 'Invalid coordinates. Provide lat and lon query parameters.'
      });
    }

    // Haversine formula to calculate distance
    // Returns distance in kilometers
    const sql = `
      SELECT 
        id, 
        name, 
        state, 
        code,
        latitude,
        longitude,
        (
          6371 * acos(
            cos(radians($1)) * 
            cos(radians(latitude)) * 
            cos(radians(longitude) - radians($2)) + 
            sin(radians($1)) * 
            sin(radians(latitude))
          )
        ) AS distance_km
      FROM districts
      WHERE latitude IS NOT NULL AND longitude IS NOT NULL
      ORDER BY distance_km
      LIMIT 1
    `;

    const result = await query(sql, [lat, lon]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'No districts found with location data'
      });
    }

    res.json({
      success: true,
      district: {
        ...result.rows[0],
        distance_km: parseFloat(result.rows[0].distance_km).toFixed(2)
      }
    });
  } catch (error) {
    logger.error('Error in district lookup:', error);
    next(error);
  }
});

export default router;

