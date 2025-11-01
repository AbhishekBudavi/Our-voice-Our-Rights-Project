import { initializeDatabase } from '../db/connection.js';
import { logger } from '../utils/logger.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Simple script to check database connection
 */
async function checkDatabase() {
  try {
    logger.info('Checking database connection...');
    logger.info(`DATABASE_URL: ${process.env.DATABASE_URL || 'Using defaults'}`);
    logger.info(`DB_HOST: ${process.env.DB_HOST || 'localhost'}`);
    
    await initializeDatabase();
    logger.info('✅ Database connection successful!');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Database connection failed:', error.message);
    logger.info('\n💡 Tips:');
    logger.info('   - If using Docker: run "docker compose exec backend npm run migrate"');
    logger.info('   - If running locally: check your .env file has correct PostgreSQL credentials');
    process.exit(1);
  }
}

checkDatabase();

