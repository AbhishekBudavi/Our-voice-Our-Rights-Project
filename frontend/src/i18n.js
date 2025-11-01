import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      title: 'Our Voice, Our Rights',
      subtitle: 'MGNREGA District Performance Dashboard',
      selectState: 'Select State',
      allStates: 'All States',
      selectDistrict: 'Select District',
      compareDistricts: 'Compare Districts',
      metrics: {
        personDays: 'Person-days Generated',
        wagesPaid: 'Wages Paid (₹)',
        activeProjects: 'Active Projects',
        householdsAssigned: 'Households Assigned'
      },
      lastUpdated: 'Last Updated',
      loading: 'Loading...',
      error: 'Error loading data',
      useMyLocation: 'Use My Location',
      language: 'Language',
      viewTrend: 'View Trend',
      back: 'Back',
      noData: 'No data available'
    }
  },
  hi: {
    translation: {
      title: 'हमारी आवाज, हमारे अधिकार',
      subtitle: 'मनरेगा जिला प्रदर्शन डैशबोर्ड',
      selectState: 'राज्य चुनें',
      allStates: 'सभी राज्य',
      selectDistrict: 'जिला चुनें',
      compareDistricts: 'जिलों की तुलना करें',
      metrics: {
        personDays: 'व्यक्ति-दिवस उत्पन्न',
        wagesPaid: 'मजदूरी का भुगतान (₹)',
        activeProjects: 'सक्रिय परियोजनाएं',
        householdsAssigned: 'आवंटित परिवार'
      },
      lastUpdated: 'अंतिम अपडेट',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड करने में त्रुटि',
      useMyLocation: 'मेरा स्थान उपयोग करें',
      language: 'भाषा',
      viewTrend: 'रुझान देखें',
      back: 'वापस',
      noData: 'कोई डेटा उपलब्ध नहीं'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

