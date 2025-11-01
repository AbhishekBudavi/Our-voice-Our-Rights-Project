import { useTranslation } from 'react-i18next';
import { Map } from 'lucide-react';

export default function StateSelector({ states, selectedState, onStateChange, loading }) {
  const { t } = useTranslation();

  if (loading && states.length === 0) {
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
      <label htmlFor="state-select" className="block text-lg font-semibold mb-3 flex items-center gap-2">
        <Map className="w-5 h-5 text-primary-600" />
        {t('selectState')}
      </label>
      <select
        id="state-select"
        value={selectedState || ''}
        onChange={(e) => onStateChange(e.target.value || null)}
        className="w-full md:w-80 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-600 focus:outline-none text-lg"
        disabled={loading || states.length === 0}
      >
        <option value="">{t('allStates')}</option>
        {states.map(state => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>
    </div>
  );
}

