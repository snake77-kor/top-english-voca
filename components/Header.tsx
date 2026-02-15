import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  return (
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
        <a 
          href="#" 
          className="text-slate-500 hover:text-brand-600 transition-colors hidden sm:flex items-center space-x-1 text-sm font-medium"
        >
          <BookOpen size={16} />
          <span>Study Guide</span>
        </a>
      </div>
    </header>
  );
};

export default Header;