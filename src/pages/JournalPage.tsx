import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { journalApi } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import type { AiFeedback } from '../types';
import JournalEntry from '../components/Journal/JournalEntry';
import TagSelector from '../components/Journal/TagSelector';
import ReflectionPanel from '../components/Journal/ReflectionPanel';

type Step = 'write' | 'tag' | 'reflect';

export default function JournalPage() {
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [step, setStep] = useState<Step>('write');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<AiFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleProceedToTag = () => {
    setStep('tag');
  };

  const handleTagConfirm = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await journalApi.analyze(text, selectedTags);
      setFeedback(res.data.feedback);
      setStep('reflect');
    } catch {
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setText('');
    setStep('write');
    setSelectedTags([]);
    setFeedback(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-light text-slate-700">Growth Lens</h1>
            <p className="text-xs text-slate-400 mt-0.5">{email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/journals')}
              className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              Archive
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

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-5">
        <JournalEntry
          text={text}
          onChange={setText}
          onNext={handleProceedToTag}
          loading={false}
          disabled={step !== 'write'}
        />

        {step !== 'write' && (
          <TagSelector
            selected={selectedTags}
            onChange={setSelectedTags}
            onConfirm={handleTagConfirm}
          />
        )}

        {step === 'reflect' && feedback && (
          <ReflectionPanel feedback={feedback} onNewEntry={handleReset} />
        )}

        {error && (
          <div className="bg-red-50 text-red-500 text-sm rounded-xl px-4 py-3 border border-red-100">
            {error}
          </div>
        )}

        {loading && (
          <div className="bg-slate-100 text-slate-600 text-sm rounded-xl px-4 py-3 text-center">
            Analyzing your entry…
          </div>
        )}
      </main>
    </div>
  );
}
