import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { journalApi } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import type { JournalEntry } from '../types';

interface ExpandedEntry {
  id: number;
  expanded: boolean;
}

const TAG_COLORS: Record<string, string> = {
  work: 'bg-blue-100 text-blue-700',
  life: 'bg-green-100 text-green-700',
  hobby: 'bg-purple-100 text-purple-700',
  interests: 'bg-pink-100 text-pink-700',
  knowledge: 'bg-amber-100 text-amber-700',
};

export default function JournalListPage() {
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<ExpandedEntry[]>([]);
  const [filterTag, setFilterTag] = useState<string>('');

  useEffect(() => {
    journalApi.getJournals()
      .then(res => {
        setEntries(res.data);
        setExpanded(res.data.map(e => ({ id: e.id, expanded: false })));
      })
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleExpanded = (id: number) => {
    setExpanded(exp =>
      exp.map(e => e.id === id ? { ...e, expanded: !e.expanded } : e)
    );
  };

  const filtered = filterTag
    ? entries.filter(e => e.tags.some(t => t.toLowerCase() === filterTag.toLowerCase()))
    : entries;

  const allTags = Array.from(
    new Set(entries.flatMap(e => e.tags).map(t => t.toLowerCase()))
  ).sort();

  const getTagColor = (tag: string) => {
    const base = 'px-2.5 py-1 rounded-full text-xs font-medium';
    const color = TAG_COLORS[tag] || 'bg-slate-100 text-slate-600';
    return `${base} ${color}`;
  };

  const getEntryPreview = (content: string, length = 120) => {
    return content.length > length ? content.substring(0, length) + '…' : content;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-light text-slate-700">Growth Lens — Archive</h1>
            <p className="text-xs text-slate-400 mt-0.5">{entries.length} entries</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              New Entry
            </button>
            <button
              onClick={handleLogout}
              className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Filter Tags */}
        {allTags.length > 0 && (
          <div className="mb-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <p className="text-xs text-slate-500 mb-3">Filter by tag:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterTag('')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filterTag === ''
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    filterTag === tag
                      ? 'bg-slate-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tag} ({entries.filter(e => e.tags.some(t => t.toLowerCase() === tag)).length})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Entries List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading entries…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">
              {entries.length === 0 ? 'No entries yet.' : 'No entries match this filter.'}
            </p>
            {entries.length === 0 && (
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 bg-slate-700 text-white text-sm rounded-xl hover:bg-slate-600"
              >
                Start journaling →
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(entry => {
              const isExpanded = expanded.find(e => e.id === entry.id)?.expanded;
              return (
                <div
                  key={entry.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpanded(entry.id)}
                    className="w-full text-left p-6 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <p className="text-xs text-slate-400 mb-2">
                          {formatDate(entry.createdAt)}
                        </p>
                        <p className="text-slate-700 text-sm leading-relaxed">
                          {getEntryPreview(entry.content)}
                        </p>
                      </div>
                      <span className="text-slate-300 ml-4 shrink-0">
                        {isExpanded ? '▼' : '▶'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map(tag => (
                        <span key={tag} className={getTagColor(tag)}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-100 px-6 py-4 bg-slate-50 space-y-4">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                          Full Entry
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {entry.content}
                        </p>
                      </div>

                      {entry.aiFeedback && (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white rounded-xl p-3">
                              <h4 className="text-xs font-semibold text-emerald-600 mb-2">Wins</h4>
                              <ul className="space-y-1">
                                {entry.aiFeedback.pros.map((pro, i) => (
                                  <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                                    <span className="text-emerald-400 shrink-0">✓</span>
                                    {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="bg-white rounded-xl p-3">
                              <h4 className="text-xs font-semibold text-amber-600 mb-2">Watch Out</h4>
                              <ul className="space-y-1">
                                {entry.aiFeedback.cons.map((con, i) => (
                                  <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                                    <span className="text-amber-400 shrink-0">!</span>
                                    {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="bg-white rounded-xl p-3">
                            <h4 className="text-xs font-semibold text-slate-600 mb-2">Psychologist</h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {entry.aiFeedback.perspectives.psychologist}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
