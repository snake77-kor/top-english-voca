import React from 'react';
import { VocabularyItem } from '../types';
import { Check, Copy, FileText, Download } from 'lucide-react';

interface VocabularyListProps {
  items: VocabularyItem[];
}

const VocabularyList: React.FC<VocabularyListProps> = ({ items }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyMarkdown = () => {
    // Generate Markdown Table
    const header = "| Word/Idiom | Meaning (Korean) |\n|---|---|\n";
    const body = items.map(item => `| ${item.word} | ${item.meaning} |`).join('\n');
    const table = header + body;
    
    navigator.clipboard.writeText(table);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHtml = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TOP ENGLISH ACADEMY VOCA</title>
    <style>
        body { font-family: 'Malgun Gothic', 'Noto Sans KR', sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; line-height: 1.6; }
        h1 { text-align: center; color: #1e3a8a; margin-bottom: 30px; border-bottom: 2px solid #1e3a8a; padding-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        th, td { border: 1px solid #e2e8f0; padding: 12px 16px; text-align: left; }
        th { background-color: #f8fafc; color: #475569; font-weight: bold; width: 40%; }
        tr:nth-child(even) { background-color: #f8fafc; }
        td { color: #1e293b; }
        .editable-hint { text-align: center; font-size: 0.9em; color: #64748b; margin-bottom: 20px; font-style: italic; }
    </style>
</head>
<body>
    <h1 contenteditable="true">TOP ENGLISH ACADEMY VOCA</h1>
    <p class="editable-hint">Tip: You can edit the list below directly before printing.</p>
    <table contenteditable="true">
        <thead>
            <tr>
                <th>Word/Idiom</th>
                <th>Meaning (Korean)</th>
            </tr>
        </thead>
        <tbody>
            ${items.map(item => `
            <tr>
                <td>${item.word}</td>
                <td>${item.meaning}</td>
            </tr>`).join('')}
        </tbody>
    </table>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Top_English_Academy_Voca.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (items.length === 0) return null;

  return (
    <div className="w-full animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full text-sm font-extrabold">
            {items.length}
          </span>
          Vocabulary List
        </h2>
        
        <div className="flex gap-2">
            <button 
            onClick={handleCopyMarkdown}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-brand-600 transition-colors shadow-sm"
            title="Copy as Markdown"
            >
            {copied ? <Check size={16} className="text-green-500" /> : <FileText size={16} />}
            {copied ? 'Copied' : 'Copy MD'}
            </button>
            <button 
            onClick={handleDownloadHtml}
            className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white border border-transparent rounded-lg text-sm font-medium hover:bg-brand-700 hover:shadow-md transition-all shadow-sm"
            title="Download Editable HTML"
            >
            <Download size={16} />
            Download HTML
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/3">
                  Word/Idiom
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Meaning (Korean)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {items.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-base font-bold text-slate-900">
                    {item.word}
                  </td>
                  <td className="px-6 py-4 text-base text-slate-700 font-medium font-sans-kr">
                    {item.meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VocabularyList;