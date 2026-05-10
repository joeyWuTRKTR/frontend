import { useMemo, type ChangeEvent } from 'react';

const MAX_WORDS = 1000;

function countWords(text: string): number {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}

interface Props {
  text: string;
  onChange: (text: string) => void;
  onNext: () => void;
  loading: boolean;
  disabled: boolean;
}

export default function JournalEntry({ text, onChange, onNext, loading, disabled }: Props) {
  const wordCount = useMemo(() => countWords(text), [text]);
  const isOverLimit = wordCount > MAX_WORDS;

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 pt-6 pb-2">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Today's Brain Dump
        </h2>
        <textarea
          value={text}
          onChange={handleChange}
          disabled={disabled}
          placeholder="What happened today? What's on your mind? Write freely — no judgment here."
          className="w-full h-56 resize-none text-slate-700 text-[15px] leading-relaxed focus:outline-none placeholder-slate-300 disabled:opacity-60 bg-transparent"
        />
      </div>
      <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between">
        <span className={`text-sm tabular-nums ${isOverLimit ? 'text-red-400 font-medium' : 'text-slate-300'}`}>
          {wordCount} / {MAX_WORDS}
        </span>
        {!disabled && (
          <button
            onClick={onNext}
            disabled={loading || text.trim().length < 10 || isOverLimit}
            className="px-5 py-2 bg-slate-700 text-white text-sm rounded-xl hover:bg-slate-600 transition-colors disabled:opacity-40"
          >
            {loading ? 'Loading…' : 'Tag & Continue →'}
          </button>
        )}
      </div>
    </div>
  );
}
