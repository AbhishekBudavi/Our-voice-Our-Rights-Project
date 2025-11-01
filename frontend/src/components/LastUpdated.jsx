import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';

export default function LastUpdated({ timestamp }) {
  const { t } = useTranslation();

  if (!timestamp) return null;

  const date = new Date(timestamp);
  const formattedDate = date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-lg">
      <Clock className="w-4 h-4" />
      <span>
        {t('lastUpdated')}: {formattedDate}
      </span>
    </div>
  );
}

