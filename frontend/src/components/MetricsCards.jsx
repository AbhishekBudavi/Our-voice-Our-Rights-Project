import { useTranslation } from 'react-i18next';
import { Users, IndianRupee, Briefcase, Home } from 'lucide-react';

export default function MetricsCards({ metrics }) {
  const { t } = useTranslation();

  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString('en-IN');
  };

  const cards = [
    {
      label: t('metrics.personDays'),
      value: formatNumber(metrics.person_days),
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      label: t('metrics.wagesPaid'),
      value: `₹${formatNumber(metrics.wages_paid)}`,
      icon: IndianRupee,
      color: 'bg-green-500',
      bgColor: 'bg-green-50'
    },
    {
      label: t('metrics.activeProjects'),
      value: formatNumber(metrics.active_projects),
      icon: Briefcase,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      label: t('metrics.householdsAssigned'),
      value: formatNumber(metrics.households_assigned),
      icon: Home,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className={`${card.bgColor} rounded-lg shadow-md p-6 border-2 border-gray-200 hover:shadow-lg transition-shadow`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`${card.color} p-3 rounded-full`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{card.label}</h3>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}

