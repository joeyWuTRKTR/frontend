import { useState } from 'react';
import type { AiFeedback } from '../../types';

type Role = 'psychologist' | 'teacher' | 'parent';

const ROLE_LABELS: Record<Role, string> = {
  psychologist: 'Psychologist',
  teacher: 'Teacher',
  parent: 'Parent',
};

interface Props {
  feedback: AiFeedback;
  onNewEntry: () => void;
}

export default function ReflectionPanel({ feedback, onNewEntry }: Props) {
  const [activeRole, setActiveRole] = useState<Role>('psychologist');

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
        Your Reflection
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-emerald-50 rounded-xl p-4">
          <h3 className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-3">
            Wins Today
          </h3>
          <ul className="space-y-2">
            {feedback.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-emerald-800">
                <span className="text-emerald-400 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-amber-50 rounded-xl p-4">
          <h3 className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-3">
            Watch Out
          </h3>
          <ul className="space-y-2">
            {feedback.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-400 mt-0.5 shrink-0 font-bold">!</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Perspective
        </h3>
        <div className="flex gap-2 mb-4">
          {(Object.keys(ROLE_LABELS) as Role[]).map(role => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRole === role
                  ? 'bg-slate-700 text-white'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {ROLE_LABELS[role]}
            </button>
          ))}
        </div>
        <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 leading-relaxed">
          {feedback.perspectives[activeRole]}
        </div>
      </div>

      <button
        onClick={onNewEntry}
        className="w-full py-2.5 border border-slate-200 text-slate-500 text-sm rounded-xl hover:bg-slate-50 transition-colors"
      >
        + New Entry
      </button>
    </div>
  );
}
