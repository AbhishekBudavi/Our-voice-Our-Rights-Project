import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';

export default function TrendChart({ data }) {
  const { t } = useTranslation();

  // Prepare chart data (reverse to show oldest to newest)
  const chartData = [...data].reverse().map(item => ({
    date: item.date,
    month: new Date(`${item.date}-01`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    personDays: item.person_days,
    wagesPaid: item.wages_paid ? item.wages_paid / 1000000 : 0, // Convert to millions for readability
    activeProjects: item.active_projects
  }));

  const formatNumber = (num) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toFixed(0);
  };

  return (
    <div className="w-full" style={{ height: '400px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            yAxisId="left"
            tick={{ fontSize: 12 }}
            tickFormatter={formatNumber}
            label={{ value: t('metrics.personDays'), angle: -90, position: 'insideLeft' }}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `₹${(value).toFixed(1)}M`}
            label={{ value: t('metrics.wagesPaid'), angle: 90, position: 'insideRight' }}
          />
          <Tooltip
            formatter={(value, name) => {
              if (name === 'wagesPaid') return `₹${(value).toFixed(2)}M`;
              if (name === 'personDays') return formatNumber(value);
              return value;
            }}
          />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="personDays"
            stroke="#3b82f6"
            strokeWidth={2}
            name={t('metrics.personDays')}
            dot={{ r: 4 }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="wagesPaid"
            stroke="#10b981"
            strokeWidth={2}
            name={t('metrics.wagesPaid')}
            dot={{ r: 4 }}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="activeProjects"
            stroke="#8b5cf6"
            strokeWidth={2}
            name={t('metrics.activeProjects')}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

