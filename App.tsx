import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import VocabularyList from './components/VocabularyList';
import { extractVocabulary } from './services/geminiService';
import { AnalysisState } from './types';
import { AlertCircle, BookOpenCheck } from 'lucide-react';

const App: React.FC = () => {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    error: null,
  });

  const handleAnalyze = async (text: string) => {
    setAnalysisState({ status: 'loading', data: null, error: null });
    try {
      const data = await extractVocabulary(text);
      setAnalysisState({ status: 'success', data, error: null });
    } catch (err: any) {
      setAnalysisState({ 
        status: 'error', 
        data: null, 
        error: err.message || "Something went wrong while analyzing the text." 
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      <Header />

      <main className="flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            TOP ENGLISH ACADEMY VOCA
          </h2>
          <p className="text-lg text-slate-600">
             Extracts <strong>ALL</strong> essential Tier 2 & Tier 3 vocabulary for CSAT & TOEFL.<br/>
             <span className="text-sm text-slate-500">Filters out basic words automatically. No limit on word count.</span>
          </p>
        </div>

        <InputSection onAnalyze={handleAnalyze} isLoading={analysisState.status === 'loading'} />

        {analysisState.status === 'error' && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg flex items-start gap-3">
            <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={20} />
            <div>
              <h3 className="text-red-800 font-bold text-sm uppercase mb-1">Analysis Failed</h3>
              <p className="text-red-700 text-sm">{analysisState.error}</p>
            </div>
          </div>
        )}

        {analysisState.status === 'success' && analysisState.data && (
           <VocabularyList items={analysisState.data} />
        )}

        {analysisState.status === 'idle' && (
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <BookOpenCheck size={32} />
            </div>
            <p className="font-medium">Ready to extract.</p>
            <p className="text-sm mt-1">Paste your text above.</p>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            Powered by Google Gemini • TOP ENGLISH ACADEMY
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;