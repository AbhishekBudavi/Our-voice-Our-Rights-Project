import cron from 'node-cron';
import { runETL } from './etl.js';
import { logger } from '../utils/logger.js';

/**
 * Schedule ETL job to run every 6 hours
 * Cron expression runs at minute 0 of every 6th hour
 */
export function scheduleETLJob() {
  // Run ETL every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    logger.info('Scheduled ETL job starting...');
    try {
      const result = await runETL();
      logger.info('Scheduled ETL job completed:', result);
    } catch (error) {
      logger.error('Scheduled ETL job failed:', error);
    }
  });

  // Also run immediately on startup (if not in test mode)
  if (process.env.NODE_ENV !== 'test') {
    setTimeout(async () => {
      logger.info('Running initial ETL job on startup...');
      try {
        const result = await runETL();
        logger.info('Initial ETL job completed:', result);
      } catch (error) {
        logger.error('Initial ETL job failed:', error);
      }
    }, 5000); // Wait 5 seconds for DB to be ready
  }
}

