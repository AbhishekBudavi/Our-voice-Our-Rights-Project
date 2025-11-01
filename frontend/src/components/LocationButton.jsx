import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin } from 'lucide-react';

export default function LocationButton({ onLocationFound }) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onLocationFound(latitude, longitude);
        setLoading(false);
      },
      (err) => {
        setError('Location access denied');
        setLoading(false);
        console.error('Geolocation error:', err);
      },
      { timeout: 10000 }
    );
  };

  return (
    <button
      onClick={handleGetLocation}
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
      aria-label={t('useMyLocation')}
    >
      <MapPin className="w-4 h-4" />
      <span>{loading ? t('loading') : t('useMyLocation')}</span>
    </button>
  );
}

