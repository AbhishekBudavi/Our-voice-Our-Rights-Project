import { query, initializeDatabase } from '../db/connection.js';
import { logger } from '../utils/logger.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Seed database with initial data for 3 districts in Uttar Pradesh
 */
async function seedDatabase() {
  try {
    await initializeDatabase();
    logger.info('Seeding database...');

    // Insert 3 sample districts
    const districts = [
      {
        name: 'Lucknow',
        state: 'Uttar Pradesh',
        code: 'UP-LKO',
        latitude: 26.8467,
        longitude: 80.9462
      },
      {
        name: 'Kanpur',
        state: 'Uttar Pradesh',
        code: 'UP-KNP',
        latitude: 26.4499,
        longitude: 80.3319
      },
      {
        name: 'Agra',
        state: 'Uttar Pradesh',
        code: 'UP-AGR',
        latitude: 27.1767,
        longitude: 78.0081
      }
    ];

    const districtIds = [];

    for (const district of districts) {
      // Check if district exists
      const existing = await query(
        'SELECT id FROM districts WHERE code = $1',
        [district.code]
      );

      if (existing.rows.length === 0) {
        const result = await query(
          `INSERT INTO districts (name, state, code, latitude, longitude)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id`,
          [district.name, district.state, district.code, district.latitude, district.longitude]
        );
        districtIds.push(result.rows[0].id);
        logger.info(`Inserted district: ${district.name}`);
      } else {
        districtIds.push(existing.rows[0].id);
        logger.info(`District already exists: ${district.name}`);
      }
    }

    // Insert sample metrics for the last 12 months
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    for (let i = 0; i < districtIds.length; i++) {
      const districtId = districtIds[i];
      const districtName = districts[i].name;

      for (let j = 0; j < 12; j++) {
        let year = currentYear;
        let month = currentMonth - j;

        if (month <= 0) {
          month += 12;
          year -= 1;
        }

        // Generate realistic sample data
        const baseMultiplier = [1200, 1000, 900][i]; // Different base for each district
        const variation = 0.8 + Math.random() * 0.4; // 80-120% variation

        const person_days = Math.floor(baseMultiplier * variation * 1000);
        const wages_paid = Math.floor(person_days * 200 * variation); // ~200 INR per person-day
        const active_projects = Math.floor(50 + Math.random() * 100);
        const households_assigned = Math.floor(person_days / 30); // Rough estimate

        // Check if record exists
        const existing = await query(
          'SELECT id FROM mgnrega_metrics WHERE district_id = $1 AND year = $2 AND month = $3',
          [districtId, year, month]
        );

        if (existing.rows.length === 0) {
          await query(
            `INSERT INTO mgnrega_metrics 
             (district_id, year, month, person_days, wages_paid, active_projects, households_assigned, source)
             VALUES ($1, $2, $3, $4, $5, $6, $7, 'seed')`,
            [districtId, year, month, person_days, wages_paid, active_projects, households_assigned]
          );
          logger.info(`Inserted metrics for ${districtName} - ${year}-${month}`);
        }
      }
    }

    logger.info('Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
