const CHIP_DEFAULT: Record<string, string> = {
  Work:    'bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100',
  Finance: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100',
  Emotion: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100',
};

const CHIP_ACTIVE: Record<string, string> = {
  Work:    'bg-indigo-600 text-white border-indigo-600',
  Finance: 'bg-emerald-600 text-white border-emerald-600',
  Emotion: 'bg-amber-500 text-white border-amber-500',
};

interface Props {
  categories: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  onNext: () => void;
  disabled: boolean;
}

export default function CategoryChips({ categories, selected, onChange, onNext, disabled }: Props) {
  const toggle = (cat: string) => {
    if (disabled) return;
    onChange(
      selected.includes(cat)
        ? selected.filter(c => c !== cat)
        : [...selected, cat]
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
        Life Categories
      </h2>
      <p className="text-slate-400 text-sm mb-4">AI detected these themes. Toggle to confirm.</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map(cat => {
          const isSelected = selected.includes(cat);
          const base = 'px-4 py-2 rounded-full text-sm font-medium border transition-all';
          const style = isSelected
            ? (CHIP_ACTIVE[cat] ?? 'bg-slate-700 text-white border-slate-700')
            : (CHIP_DEFAULT[cat] ?? 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100');
          return (
            <button
              key={cat}
              onClick={() => toggle(cat)}
              disabled={disabled}
              className={`${base} ${style} ${disabled ? 'opacity-60 cursor-default' : 'cursor-pointer'}`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {!disabled && (
        <button
          onClick={onNext}
          disabled={selected.length === 0}
          className="px-5 py-2 bg-slate-700 text-white text-sm rounded-xl hover:bg-slate-600 transition-colors disabled:opacity-40"
        >
          Rate these →
        </button>
      )}
    </div>
  );
}
