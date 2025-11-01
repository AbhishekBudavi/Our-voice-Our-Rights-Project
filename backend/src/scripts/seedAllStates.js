import { query, initializeDatabase } from '../db/connection.js';
import { logger } from '../utils/logger.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Seed database with districts from all Indian states
 * This includes major districts from each state
 */
async function seedAllStates() {
  try {
    await initializeDatabase();
    logger.info('Seeding database with all states data...');

    // Comprehensive list of districts from all Indian states
    // Including major districts from each state
    const allDistricts = [
      // Uttar Pradesh
      { name: 'Lucknow', state: 'Uttar Pradesh', code: 'UP-LKO', lat: 26.8467, lon: 80.9462 },
      { name: 'Kanpur', state: 'Uttar Pradesh', code: 'UP-KNP', lat: 26.4499, lon: 80.3319 },
      { name: 'Agra', state: 'Uttar Pradesh', code: 'UP-AGR', lat: 27.1767, lon: 78.0081 },
      { name: 'Varanasi', state: 'Uttar Pradesh', code: 'UP-VNS', lat: 25.3176, lon: 82.9739 },
      { name: 'Allahabad', state: 'Uttar Pradesh', code: 'UP-ALD', lat: 25.4358, lon: 81.8463 },
      { name: 'Meerut', state: 'Uttar Pradesh', code: 'UP-MRT', lat: 28.9845, lon: 77.7064 },
      { name: 'Ghaziabad', state: 'Uttar Pradesh', code: 'UP-GZB', lat: 28.6692, lon: 77.4538 },
      { name: 'Noida', state: 'Uttar Pradesh', code: 'UP-NOIDA', lat: 28.5355, lon: 77.3910 },
      
      // Maharashtra
      { name: 'Mumbai', state: 'Maharashtra', code: 'MH-MUM', lat: 19.0760, lon: 72.8777 },
      { name: 'Pune', state: 'Maharashtra', code: 'MH-PUN', lat: 18.5204, lon: 73.8567 },
      { name: 'Nagpur', state: 'Maharashtra', code: 'MH-NAG', lat: 21.1458, lon: 79.0882 },
      { name: 'Nashik', state: 'Maharashtra', code: 'MH-NSK', lat: 19.9975, lon: 73.7898 },
      { name: 'Aurangabad', state: 'Maharashtra', code: 'MH-AUR', lat: 19.8762, lon: 75.3433 },
      { name: 'Thane', state: 'Maharashtra', code: 'MH-THN', lat: 19.2183, lon: 72.9781 },
      
      // Bihar
      { name: 'Patna', state: 'Bihar', code: 'BR-PTN', lat: 25.5941, lon: 85.1376 },
      { name: 'Gaya', state: 'Bihar', code: 'BR-GYA', lat: 24.7955, lon: 84.9994 },
      { name: 'Muzaffarpur', state: 'Bihar', code: 'BR-MZF', lat: 26.1209, lon: 85.3647 },
      { name: 'Bhagalpur', state: 'Bihar', code: 'BR-BGP', lat: 25.2445, lon: 87.0101 },
      { name: 'Darbhanga', state: 'Bihar', code: 'BR-DBR', lat: 26.1539, lon: 85.8995 },
      
      // West Bengal
      { name: 'Kolkata', state: 'West Bengal', code: 'WB-KOL', lat: 22.5726, lon: 88.3639 },
      { name: 'Howrah', state: 'West Bengal', code: 'WB-HWR', lat: 22.5958, lon: 88.2636 },
      { name: 'Siliguri', state: 'West Bengal', code: 'WB-SLG', lat: 26.7271, lon: 88.3953 },
      { name: 'Durgapur', state: 'West Bengal', code: 'WB-DGP', lat: 23.5204, lon: 87.3119 },
      { name: 'Asansol', state: 'West Bengal', code: 'WB-ASN', lat: 23.6739, lon: 86.9524 },
      
      // Madhya Pradesh
      { name: 'Bhopal', state: 'Madhya Pradesh', code: 'MP-BPL', lat: 23.2599, lon: 77.4126 },
      { name: 'Indore', state: 'Madhya Pradesh', code: 'MP-IDR', lat: 22.7196, lon: 75.8577 },
      { name: 'Gwalior', state: 'Madhya Pradesh', code: 'MP-GWL', lat: 26.2183, lon: 78.1828 },
      { name: 'Jabalpur', state: 'Madhya Pradesh', code: 'MP-JBP', lat: 23.1815, lon: 79.9864 },
      { name: 'Ujjain', state: 'Madhya Pradesh', code: 'MP-UJJ', lat: 23.1765, lon: 75.7885 },
      
      // Rajasthan
      { name: 'Jaipur', state: 'Rajasthan', code: 'RJ-JPR', lat: 26.9124, lon: 75.7873 },
      { name: 'Jodhpur', state: 'Rajasthan', code: 'RJ-JDH', lat: 26.2389, lon: 73.0243 },
      { name: 'Udaipur', state: 'Rajasthan', code: 'RJ-UDR', lat: 24.5854, lon: 73.7125 },
      { name: 'Kota', state: 'Rajasthan', code: 'RJ-KTA', lat: 25.2138, lon: 75.8648 },
      { name: 'Ajmer', state: 'Rajasthan', code: 'RJ-AJM', lat: 26.4499, lon: 74.6399 },
      
      // Gujarat
      { name: 'Ahmedabad', state: 'Gujarat', code: 'GJ-AMD', lat: 23.0225, lon: 72.5714 },
      { name: 'Surat', state: 'Gujarat', code: 'GJ-SRT', lat: 21.1702, lon: 72.8311 },
      { name: 'Vadodara', state: 'Gujarat', code: 'GJ-VAD', lat: 22.3072, lon: 73.1812 },
      { name: 'Rajkot', state: 'Gujarat', code: 'GJ-RJT', lat: 22.3039, lon: 70.8022 },
      { name: 'Gandhinagar', state: 'Gujarat', code: 'GJ-GND', lat: 23.2156, lon: 72.6369 },
      
      // Karnataka
      { name: 'Bangalore', state: 'Karnataka', code: 'KA-BLR', lat: 12.9716, lon: 77.5946 },
      { name: 'Mysore', state: 'Karnataka', code: 'KA-MYS', lat: 12.2958, lon: 76.6394 },
      { name: 'Hubli', state: 'Karnataka', code: 'KA-HBL', lat: 15.3647, lon: 75.1240 },
      { name: 'Mangalore', state: 'Karnataka', code: 'KA-MGL', lat: 12.9141, lon: 74.8560 },
      { name: 'Belagavi', state: 'Karnataka', code: 'KA-BLG', lat: 15.8497, lon: 74.4977 },
      
      // Tamil Nadu
      { name: 'Chennai', state: 'Tamil Nadu', code: 'TN-CHE', lat: 13.0827, lon: 80.2707 },
      { name: 'Coimbatore', state: 'Tamil Nadu', code: 'TN-CBE', lat: 11.0168, lon: 76.9558 },
      { name: 'Madurai', state: 'Tamil Nadu', code: 'TN-MAD', lat: 9.9252, lon: 78.1198 },
      { name: 'Tiruchirappalli', state: 'Tamil Nadu', code: 'TN-TRI', lat: 10.7905, lon: 78.7047 },
      { name: 'Salem', state: 'Tamil Nadu', code: 'TN-SLM', lat: 11.6643, lon: 78.1460 },
      
      // Andhra Pradesh
      { name: 'Hyderabad', state: 'Andhra Pradesh', code: 'AP-HYD', lat: 17.3850, lon: 78.4867 },
      { name: 'Vijayawada', state: 'Andhra Pradesh', code: 'AP-VJW', lat: 16.5062, lon: 80.6480 },
      { name: 'Visakhapatnam', state: 'Andhra Pradesh', code: 'AP-VSP', lat: 17.6868, lon: 83.2185 },
      { name: 'Tirupati', state: 'Andhra Pradesh', code: 'AP-TPT', lat: 13.6288, lon: 79.4192 },
      { name: 'Guntur', state: 'Andhra Pradesh', code: 'AP-GNT', lat: 16.3067, lon: 80.4365 },
      
      // Telangana
      { name: 'Hyderabad', state: 'Telangana', code: 'TG-HYD', lat: 17.3850, lon: 78.4867 },
      { name: 'Warangal', state: 'Telangana', code: 'TG-WGL', lat: 17.9689, lon: 79.5941 },
      { name: 'Nizamabad', state: 'Telangana', code: 'TG-NZB', lat: 18.6725, lon: 78.0941 },
      { name: 'Karimnagar', state: 'Telangana', code: 'TG-KRN', lat: 18.4386, lon: 79.1288 },
      
      // Odisha
      { name: 'Bhubaneswar', state: 'Odisha', code: 'OD-BBS', lat: 20.2961, lon: 85.8245 },
      { name: 'Cuttack', state: 'Odisha', code: 'OD-CTK', lat: 20.4625, lon: 85.8829 },
      { name: 'Rourkela', state: 'Odisha', code: 'OD-RKL', lat: 22.2492, lon: 84.8828 },
      { name: 'Sambalpur', state: 'Odisha', code: 'OD-SBP', lat: 21.4700, lon: 83.9700 },
      
      // Punjab
      { name: 'Ludhiana', state: 'Punjab', code: 'PB-LDH', lat: 30.9010, lon: 75.8573 },
      { name: 'Amritsar', state: 'Punjab', code: 'PB-ASR', lat: 31.6340, lon: 74.8723 },
      { name: 'Jalandhar', state: 'Punjab', code: 'PB-JLD', lat: 31.3260, lon: 75.5762 },
      { name: 'Patiala', state: 'Punjab', code: 'PB-PTA', lat: 30.3398, lon: 76.3869 },
      { name: 'Chandigarh', state: 'Punjab', code: 'PB-CHD', lat: 30.7333, lon: 76.7794 },
      
      // Haryana
      { name: 'Gurgaon', state: 'Haryana', code: 'HR-GGN', lat: 28.4089, lon: 77.0378 },
      { name: 'Faridabad', state: 'Haryana', code: 'HR-FBD', lat: 28.4089, lon: 77.3178 },
      { name: 'Panipat', state: 'Haryana', code: 'HR-PNP', lat: 29.3909, lon: 76.9635 },
      { name: 'Karnal', state: 'Haryana', code: 'HR-KNL', lat: 29.6857, lon: 76.9905 },
      
      // Kerala
      { name: 'Thiruvananthapuram', state: 'Kerala', code: 'KL-TVM', lat: 8.5241, lon: 76.9366 },
      { name: 'Kochi', state: 'Kerala', code: 'KL-KOC', lat: 9.9312, lon: 76.2673 },
      { name: 'Kozhikode', state: 'Kerala', code: 'KL-KZK', lat: 11.2588, lon: 75.7804 },
      { name: 'Thrissur', state: 'Kerala', code: 'KL-TSR', lat: 10.5276, lon: 76.2144 },
      
      // Assam
      { name: 'Guwahati', state: 'Assam', code: 'AS-GUW', lat: 26.1445, lon: 91.7362 },
      { name: 'Silchar', state: 'Assam', code: 'AS-SIL', lat: 24.8333, lon: 92.7789 },
      { name: 'Dibrugarh', state: 'Assam', code: 'AS-DBR', lat: 27.4728, lon: 94.9120 },
      { name: 'Jorhat', state: 'Assam', code: 'AS-JRH', lat: 26.7570, lon: 94.2030 },
      
      // Jharkhand
      { name: 'Ranchi', state: 'Jharkhand', code: 'JH-RNC', lat: 23.3441, lon: 85.3096 },
      { name: 'Jamshedpur', state: 'Jharkhand', code: 'JH-JSR', lat: 22.8046, lon: 86.2029 },
      { name: 'Dhanbad', state: 'Jharkhand', code: 'JH-DHB', lat: 23.7957, lon: 86.4304 },
      { name: 'Bokaro', state: 'Jharkhand', code: 'JH-BKR', lat: 23.6693, lon: 86.1511 },
      
      // Chhattisgarh
      { name: 'Raipur', state: 'Chhattisgarh', code: 'CG-RPR', lat: 21.2514, lon: 81.6296 },
      { name: 'Bhilai', state: 'Chhattisgarh', code: 'CG-BHL', lat: 21.2092, lon: 81.4285 },
      { name: 'Bilaspur', state: 'Chhattisgarh', code: 'CG-BSP', lat: 22.0796, lon: 82.1391 },
      { name: 'Durg', state: 'Chhattisgarh', code: 'CG-DRG', lat: 21.1900, lon: 81.2849 },
      
      // Uttarakhand
      { name: 'Dehradun', state: 'Uttarakhand', code: 'UK-DDN', lat: 30.3165, lon: 78.0322 },
      { name: 'Haridwar', state: 'Uttarakhand', code: 'UK-HDW', lat: 29.9457, lon: 78.1642 },
      { name: 'Nainital', state: 'Uttarakhand', code: 'UK-NTL', lat: 29.3919, lon: 79.4542 },
      
      // Himachal Pradesh
      { name: 'Shimla', state: 'Himachal Pradesh', code: 'HP-SML', lat: 31.1048, lon: 77.1734 },
      { name: 'Dharamshala', state: 'Himachal Pradesh', code: 'HP-DRM', lat: 32.2190, lon: 76.3234 },
      { name: 'Solan', state: 'Himachal Pradesh', code: 'HP-SOL', lat: 30.9045, lon: 77.0967 },
      
      // Delhi
      { name: 'New Delhi', state: 'Delhi', code: 'DL-NDL', lat: 28.6139, lon: 77.2090 },
      { name: 'Delhi Central', state: 'Delhi', code: 'DL-DLC', lat: 28.6562, lon: 77.2410 },
      
      // Jammu and Kashmir
      { name: 'Srinagar', state: 'Jammu and Kashmir', code: 'JK-SRG', lat: 34.0837, lon: 74.7973 },
      { name: 'Jammu', state: 'Jammu and Kashmir', code: 'JK-JMU', lat: 32.7266, lon: 74.8570 },
      
      // Goa
      { name: 'Panaji', state: 'Goa', code: 'GA-PNJ', lat: 15.4909, lon: 73.8278 },
      { name: 'Margao', state: 'Goa', code: 'GA-MRG', lat: 15.2733, lon: 73.9579 },
      
      // Manipur
      { name: 'Imphal', state: 'Manipur', code: 'MN-IML', lat: 24.8170, lon: 93.9368 },
      
      // Meghalaya
      { name: 'Shillong', state: 'Meghalaya', code: 'ML-SHL', lat: 25.5788, lon: 91.8933 },
      
      // Mizoram
      { name: 'Aizawl', state: 'Mizoram', code: 'MZ-AZW', lat: 23.7271, lon: 92.7176 },
      
      // Nagaland
      { name: 'Kohima', state: 'Nagaland', code: 'NL-KHM', lat: 25.6750, lon: 94.1086 },
      
      // Tripura
      { name: 'Agartala', state: 'Tripura', code: 'TR-AGT', lat: 23.8315, lon: 91.2868 },
      
      // Sikkim
      { name: 'Gangtok', state: 'Sikkim', code: 'SK-GTK', lat: 27.3389, lon: 88.6065 },
      
      // Arunachal Pradesh
      { name: 'Itanagar', state: 'Arunachal Pradesh', code: 'AR-ITG', lat: 27.0844, lon: 93.6053 },
      
      // Puducherry
      { name: 'Puducherry', state: 'Puducherry', code: 'PY-PDY', lat: 11.9416, lon: 79.8083 },
    ];

    const districtIds = [];
    let inserted = 0;
    let skipped = 0;

    for (const district of allDistricts) {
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
          [district.name, district.state, district.code, district.lat, district.lon]
        );
        districtIds.push(result.rows[0].id);
        inserted++;
        logger.info(`Inserted district: ${district.name}, ${district.state}`);
      } else {
        districtIds.push(existing.rows[0].id);
        skipped++;
        logger.info(`District already exists: ${district.name}, ${district.state}`);
      }
    }

    logger.info(`Total districts: ${allDistricts.length}, Inserted: ${inserted}, Skipped: ${skipped}`);

    // Insert sample metrics for the last 12 months for all districts
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    let metricsInserted = 0;

    for (let i = 0; i < districtIds.length; i++) {
      const districtId = districtIds[i];
      const district = allDistricts[i];

      // Generate base multiplier based on district size (rough estimate)
      // Major cities get higher numbers
      const isMajorCity = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata'].includes(district.name);
      const baseMultiplier = isMajorCity ? 1500 : 800 + Math.floor(Math.random() * 400);

      for (let j = 0; j < 12; j++) {
        let year = currentYear;
        let month = currentMonth - j;

        if (month <= 0) {
          month += 12;
          year -= 1;
        }

        // Generate realistic sample data with variation
        const variation = 0.8 + Math.random() * 0.4; // 80-120% variation

        const person_days = Math.floor(baseMultiplier * variation * 1000);
        const wages_paid = Math.floor(person_days * 200 * variation); // ~200 INR per person-day
        const active_projects = Math.floor(30 + Math.random() * 120);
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
          metricsInserted++;
        }
      }
    }

    logger.info(`Database seeding completed: ${metricsInserted} metric records inserted`);
    logger.info(`Total districts seeded: ${districtIds.length} across all states`);
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedAllStates();

