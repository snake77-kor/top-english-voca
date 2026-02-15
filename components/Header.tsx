import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Key, X } from 'lucide-react';

const Header: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [apiKey, setApiKey] = useState('');

  // Load key on mount
  useEffect(() => {
    const stored = localStorage.getItem('gemini_api_key');
    if (stored) setApiKey(stored);
  }, []);

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      alert("API Key Saved Successfully!");
      setShowModal(false);
    } else {
      alert("Please enter a valid key.");
    }
  };

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-600 p-2 rounded-lg text-white shadow-lg shadow-brand-200">
              <GraduationCap size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">TOP ENGLISH ACADEMY VOCA</h1>
              <p className="text-xs text-slate-500 font-medium">CSAT & TOEFL Prep</p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <button
              onClick={() => setShowModal(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors
                  ${apiKey ? "bg-green-50 text-green-700 border border-green-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              title={apiKey ? "API Key Set" : "Click to set API Key"}
            >
              <Key size={14} className={apiKey ? "text-green-600" : "text-slate-400"} />
              {apiKey ? "API Key Set" : "Set API Key"}
            </button>
            <a
              href="#"
              className="text-slate-500 hover:text-brand-600 transition-colors hidden sm:flex items-center space-x-1 text-sm font-medium"
            >
              <BookOpen size={16} />
              <span>Study Guide</span>
            </a>
          </div>
        </div>
      </header>

      {/* API Key Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Key className="text-blue-600" size={20} />
                Set Gemini API Key
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              To activate the AI vocabulary extraction, please enter your Google Gemini API Key.
              <br />
              <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-600 font-medium hover:underline inline-flex items-center gap-1 mt-1">
                Get a free key here ↗
              </a>
            </p>

            <div className="mb-6">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your key here (starts with AIza...)"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                autoFocus
              />
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                Save API Key
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;