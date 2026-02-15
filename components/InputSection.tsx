import React, { useState } from 'react';
import { Search, Sparkles, XCircle } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleClear = () => {
    setText('');
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 transition-all duration-300 focus-within:shadow-md focus-within:border-brand-300">
      <form onSubmit={handleSubmit}>
        <div className="mb-4 flex items-center justify-between">
          <label htmlFor="passage" className="block text-sm font-semibold text-slate-700">
            English Passage
          </label>
          {text.length > 0 && (
             <button 
             type="button" 
             onClick={handleClear}
             className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
           >
             <XCircle size={14} /> Clear
           </button>
          )}
        </div>
        <div className="relative">
          <textarea
            id="passage"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading}
            placeholder="Paste your English reading passage here (e.g., from a mock exam or textbook)..."
            className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all resize-none text-slate-700 placeholder-slate-400 text-base leading-relaxed"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200
              ${isLoading || !text.trim() 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-brand-600 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-200 active:transform active:scale-95'
              }
            `}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Extract Vocabulary</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputSection;