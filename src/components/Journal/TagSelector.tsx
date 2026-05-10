import { useState } from 'react';

const PRESET_TAGS = ['work', 'life', 'hobby', 'interests', 'knowledge'];

const TAG_COLORS: Record<string, string> = {
  work: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100',
  life: 'bg-green-50 text-green-600 border-green-100 hover:bg-green-100',
  hobby: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100',
  interests: 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100',
  knowledge: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100',
};

const TAG_COLORS_ACTIVE: Record<string, string> = {
  work: 'bg-blue-600 text-white border-blue-600',
  life: 'bg-green-600 text-white border-green-600',
  hobby: 'bg-purple-600 text-white border-purple-600',
  interests: 'bg-pink-600 text-white border-pink-600',
  knowledge: 'bg-amber-600 text-white border-amber-600',
};

interface Props {
  selected: string[];
  onChange: (tags: string[]) => void;
  onConfirm: () => void;
}

export default function TagSelector({ selected, onChange, onConfirm }: Props) {
  const [customInput, setCustomInput] = useState('');

  const toggleTag = (tag: string) => {
    const lower = tag.toLowerCase();
    onChange(
      selected.some(t => t.toLowerCase() === lower)
        ? selected.filter(t => t.toLowerCase() !== lower)
        : [...selected, lower]
    );
  };

  const addCustomTag = () => {
    if (customInput.trim() && !selected.some(t => t.toLowerCase() === customInput.toLowerCase())) {
      onChange([...selected, customInput.toLowerCase()]);
      setCustomInput('');
    }
  };

  const removeTag = (tag: string) => {
    onChange(selected.filter(t => t !== tag));
  };

  const getTagColor = (tag: string, isSelected: boolean) => {
    const base = 'px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer';
    if (isSelected) {
      return `${base} ${TAG_COLORS_ACTIVE[tag] || 'bg-slate-600 text-white border-slate-600'}`;
    }
    return `${base} ${TAG_COLORS[tag] || 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
        Tag This Entry
      </h2>
      <p className="text-slate-400 text-sm mb-4">Select topics or create custom tags.</p>

      {/* Preset Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {PRESET_TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={getTagColor(tag, selected.some(t => t.toLowerCase() === tag))}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Custom Tag Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={customInput}
          onChange={e => setCustomInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') addCustomTag(); }}
          placeholder="Add custom tag..."
          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300 text-sm"
        />
        <button
          onClick={addCustomTag}
          disabled={!customInput.trim()}
          className="px-4 py-2 bg-slate-600 text-white rounded-xl text-sm hover:bg-slate-700 transition-colors disabled:opacity-40"
        >
          Add
        </button>
      </div>

      {/* Selected Tags Display */}
      {selected.length > 0 && (
        <div className="mb-4 p-3 bg-slate-50 rounded-xl">
          <p className="text-xs text-slate-500 mb-2">Selected:</p>
          <div className="flex flex-wrap gap-2">
            {selected.map(tag => (
              <div
                key={tag}
                className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-700 flex items-center gap-2"
              >
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onConfirm}
        disabled={selected.length === 0}
        className="w-full px-5 py-2.5 bg-slate-700 text-white text-sm rounded-xl hover:bg-slate-600 transition-colors disabled:opacity-40"
      >
        Continue →
      </button>
    </div>
  );
}
