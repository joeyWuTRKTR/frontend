const ACCENT_COLOR: Record<string, string> = {
  Work:    '#6366f1',
  Finance: '#10b981',
  Emotion: '#f59e0b',
};

interface Props {
  categories: string[];
  scores: Record<string, number>;
  onChange: (scores: Record<string, number>) => void;
  onAnalyze: () => void;
  loading: boolean;
  disabled: boolean;
}

export default function CategoryScoring({ categories, scores, onChange, onAnalyze, loading, disabled }: Props) {
  const setScore = (cat: string, value: number) => {
    if (disabled) return;
    onChange({ ...scores, [cat]: value });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
        Rate Your Day
      </h2>
      <p className="text-slate-400 text-sm mb-5">
        1 = struggling &nbsp;·&nbsp; 10 = thriving
      </p>

      <div className="space-y-6">
        {categories.map(cat => (
          <div key={cat}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">{cat}</span>
              <span
                className="text-lg font-semibold tabular-nums w-8 text-right"
                style={{ color: ACCENT_COLOR[cat] ?? '#64748b' }}
              >
                {scores[cat] ?? 5}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={scores[cat] ?? 5}
              onChange={e => setScore(cat, Number(e.target.value))}
              disabled={disabled}
              style={{ accentColor: ACCENT_COLOR[cat] ?? '#64748b' }}
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between mt-0.5">
              <span className="text-xs text-slate-300">1</span>
              <span className="text-xs text-slate-300">10</span>
            </div>
          </div>
        ))}
      </div>

      {!disabled && (
        <button
          onClick={onAnalyze}
          disabled={loading}
          className="mt-6 px-5 py-2 bg-slate-700 text-white text-sm rounded-xl hover:bg-slate-600 transition-colors disabled:opacity-40"
        >
          {loading ? 'Generating insights…' : 'Get Insights →'}
        </button>
      )}
    </div>
  );
}
