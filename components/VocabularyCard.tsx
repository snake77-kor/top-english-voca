import React from 'react';
import { VocabularyItem } from '../types';
import { Volume2 } from 'lucide-react';

interface VocabularyCardProps {
  item: VocabularyItem;
  index: number;
}

const VocabularyCard: React.FC<VocabularyCardProps> = ({ item, index }) => {
  const speakWord = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="group bg-white rounded-xl border border-slate-200 p-4 hover:border-brand-300 hover:shadow-md transition-all duration-300 flex items-center justify-between">
      <div>
        <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-300">#{String(index + 1).padStart(2, '0')}</span>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">{item.word}</h3>
        </div>
        <p className="text-brand-600 font-medium font-sans-kr mt-1">{item.meaning}</p>
      </div>
      
      <button 
        onClick={() => speakWord(item.word)}
        className="text-slate-400 hover:text-brand-600 transition-colors p-2 rounded-full hover:bg-slate-50"
        title="Listen"
      >
        <Volume2 size={18} />
      </button>
    </div>
  );
};

export default VocabularyCard;