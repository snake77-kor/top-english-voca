import React, { useState } from 'react';
import { Search, Sparkles, XCircle, Upload } from 'lucide-react';
import { extractTextFromPdf } from '../services/pdfProcessor';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleClear = () => {
    setText('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file.');
      return;
    }

    setIsExtracting(true);
    try {
      const extracted = await extractTextFromPdf(file);
      setText(extracted);
    } catch (error) {
      alert('Failed to read PDF. Please try copying the text manually.');
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 transition-all duration-300 focus-within:shadow-md focus-within:border-brand-300">
      <form onSubmit={handleSubmit}>
        <div className="mb-4 flex items-center justify-between">
          <label htmlFor="passage" className="block text-sm font-semibold text-slate-700">
            English Passage
          </label>
          <div className="flex gap-2 items-center">
            {text.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors mr-2"
              >
                <XCircle size={14} /> Clear
              </button>
            )}

            <label className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all
              ${isExtracting ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50'}
            `}>
              {isExtracting ? (
                <span className="animate-spin mr-1">⏳</span>
              ) : (
                <Upload size={14} />
              )}
              {isExtracting ? 'Extracting...' : 'Upload PDF'}
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                disabled={isExtracting || isLoading}
              />
            </label>
          </div>
        </div>
        <div className="relative">
          <textarea
            id="passage"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading || isExtracting}
            placeholder={isExtracting ? "Extracting text from PDF..." : "Paste your English reading passage here, or click 'Upload PDF' to load a file..."}
            className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all resize-none text-slate-700 placeholder-slate-400 text-base leading-relaxed"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !text.trim() || isExtracting}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200
              ${isLoading || !text.trim() || isExtracting
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:transform active:scale-95'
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