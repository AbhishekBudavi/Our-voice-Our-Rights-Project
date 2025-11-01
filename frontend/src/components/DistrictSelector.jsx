import { useTranslation } from 'react-i18next';
import { MapPin } from 'lucide-react';

export default function DistrictSelector({ districts, selectedDistrict, onDistrictChange, loading, showState = false }) {
  const { t } = useTranslation();

  if (loading && districts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <label htmlFor="district-select" className="block text-lg font-semibold mb-3 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-primary-600" />
        {t('selectDistrict')}
      </label>
      <select
        id="district-select"
        value={selectedDistrict?.id || ''}
        onChange={(e) => {
          const district = districts.find(d => d.id === parseInt(e.target.value));
          onDistrictChange(district);
        }}
        className="w-full md:w-64 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-600 focus:outline-none text-lg"
        disabled={loading || districts.length === 0}
      >
        {districts.length === 0 && <option value="">{t('noData')}</option>}
        {districts.map(district => (
          <option key={district.id} value={district.id}>
            {showState ? `${district.name}, ${district.state}` : district.name}
          </option>
        ))}
      </select>
    </div>
  );
}

