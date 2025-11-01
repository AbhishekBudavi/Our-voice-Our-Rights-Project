import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import StateSelector from './components/StateSelector';
import DistrictSelector from './components/DistrictSelector';
import MetricsCards from './components/MetricsCards';
import TrendChart from './components/TrendChart';
import LanguageToggle from './components/LanguageToggle';
import LocationButton from './components/LocationButton';
import LastUpdated from './components/LastUpdated';
import { getStates, getDistricts, getDistrictMetrics, getLatestUpdate, lookupDistrict } from './services/api';

function App() {
  const { t } = useTranslation();
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [metrics, setMetrics] = useState([]);
  const [latestUpdate, setLatestUpdate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch states and districts on mount
  useEffect(() => {
    fetchStates();
    fetchLatestUpdate();
  }, []);

  // Fetch districts when state changes
  useEffect(() => {
    fetchDistricts(selectedState);
  }, [selectedState]);

  // Fetch metrics when district changes
  useEffect(() => {
    if (selectedDistrict) {
      fetchMetrics(selectedDistrict.id);
    }
  }, [selectedDistrict]);

  const fetchStates = async () => {
    try {
      const data = await getStates();
      setStates(data.states || []);
      setError(null);
    } catch (err) {
      setError(t('error'));
      console.error('Error fetching states:', err);
    }
  };

  const fetchDistricts = async (state = null) => {
    try {
      setLoading(true);
      const data = await getDistricts(state);
      setDistricts(data.districts || []);
      if (data.districts && data.districts.length > 0 && !selectedDistrict) {
        setSelectedDistrict(data.districts[0]);
      } else if (selectedDistrict && !data.districts.find(d => d.id === selectedDistrict.id)) {
        // If selected district is not in filtered list, clear selection
        setSelectedDistrict(null);
      }
      setError(null);
    } catch (err) {
      setError(t('error'));
      console.error('Error fetching districts:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMetrics = async (districtId) => {
    try {
      setLoading(true);
      const data = await getDistrictMetrics(districtId);
      setMetrics(data.metrics || []);
      setError(null);
    } catch (err) {
      setError(t('error'));
      console.error('Error fetching metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLatestUpdate = async () => {
    try {
      const data = await getLatestUpdate();
      setLatestUpdate(data.last_updated);
    } catch (err) {
      console.error('Error fetching latest update:', err);
    }
  };

  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
  };

  const handleLocationFound = async (lat, lon) => {
    try {
      const data = await lookupDistrict(lat, lon);
      if (data.district) {
        setSelectedDistrict(data.district);
      }
    } catch (err) {
      console.error('Error looking up district:', err);
    }
  };

  // Calculate current month metrics
  const currentMetrics = metrics.length > 0 ? metrics[0] : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{t('title')}</h1>
              <p className="text-primary-100 text-sm md:text-base">{t('subtitle')}</p>
            </div>
            <div className="flex gap-3 items-center">
              <LocationButton onLocationFound={handleLocationFound} />
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* State Selector */}
        <div className="mb-4">
          <StateSelector
            states={states}
            selectedState={selectedState}
            onStateChange={setSelectedState}
            loading={loading && states.length === 0}
          />
        </div>

        {/* District Selector */}
        <div className="mb-6">
          <DistrictSelector
            districts={districts}
            selectedDistrict={selectedDistrict}
            onDistrictChange={handleDistrictChange}
            loading={loading}
            showState={!selectedState}
          />
        </div>

        {/* Last Updated */}
        {latestUpdate && (
          <div className="mb-4">
            <LastUpdated timestamp={latestUpdate} />
          </div>
        )}

        {/* Metrics Cards */}
        {currentMetrics && (
          <div className="mb-6">
            <MetricsCards metrics={currentMetrics} />
          </div>
        )}

        {/* Trend Chart */}
        {metrics.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">{t('viewTrend')}</h2>
            <TrendChart data={metrics} />
          </div>
        )}

        {!loading && metrics.length === 0 && selectedDistrict && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
            {t('noData')}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-8">
        <p className="text-sm">
          {t('title')} - {t('subtitle')}
        </p>
      </footer>
    </div>
  );
}

export default App;

