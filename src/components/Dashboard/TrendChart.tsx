import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import type { TrendData } from '../../types';
import { CATEGORY_COLORS } from '../../types';

interface Props {
  trends: TrendData;
}

export default function TrendChart({ trends }: Props) {
  const chartData = trends.daily.map(d => ({
    date: String(d.date).slice(5),
    ...d.scores,
  }));

  const presentCategories = Object.keys(CATEGORY_COLORS).filter(cat =>
    trends.daily.some(d => cat in d.scores)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-5">
        Life Trends (30 days)
      </h2>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: '7-day avg', data: trends.sevenDayAverage },
          { label: '30-day avg', data: trends.thirtyDayAverage },
        ].map(({ label, data }) => (
          <div key={label} className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">{label}</p>
            <div className="space-y-1.5">
              {Object.entries(data).map(([cat, avg]) => (
                <div key={cat} className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">{cat}</span>
                  <span className="text-sm font-semibold tabular-nums" style={{ color: CATEGORY_COLORS[cat] }}>
                    {(avg as number).toFixed(1)}
                  </span>
                </div>
              ))}
              {Object.keys(data).length === 0 && (
                <span className="text-xs text-slate-300">No data yet</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {chartData.length > 1 ? (
        <ResponsiveContainer width="100%" height={210}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis domain={[1, 10]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            {presentCategories.map(cat => (
              <Line
                key={cat}
                type="monotone"
                dataKey={cat}
                stroke={CATEGORY_COLORS[cat]}
                strokeWidth={2}
                dot={{ r: 3, fill: CATEGORY_COLORS[cat] }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-sm text-slate-300 py-8">
          Add more entries to see your trend line
        </p>
      )}
    </div>
  );
}
