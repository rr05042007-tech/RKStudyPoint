import React, { useState, useMemo } from 'react';
import { FileSpreadsheet, Calendar, Sparkles } from 'lucide-react';
import PdfSplitView from '../components/PdfSplitView';

const YEARS = ['ALL', '2026', '2025', '2024', '2023', '2022'];

export default function PyqPapersView({
  items = [],
  loading = false,
  isAdmin = false,
  onDelete,
}) {
  const [selectedYear, setSelectedYear] = useState('ALL');

  const yearFilteredItems = useMemo(() => {
    if (selectedYear === 'ALL') return items;
    return items.filter((item) => {
      const haystack = `${item.topic_name || ''} ${item.pdf_name || ''} ${item.description || ''}`;
      return haystack.includes(selectedYear);
    });
  }, [items, selectedYear]);

  return (
    <div className="space-y-4">
      {/* Top PYQ Info & Year Filter Strip */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-2.5">
          <div className="bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 p-2 rounded-xl border border-amber-100 dark:border-amber-900/50">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-1.5">
              Previous-Year Board Question Papers
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> Exam Ready
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Read board exam papers and step-by-step PDF solutions directly in your browser
            </p>
          </div>
        </div>

        {/* Year Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
            <Calendar className="w-3.5 h-3.5" /> Year:
          </span>
          {YEARS.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                selectedYear === yr
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {yr === 'ALL' ? 'All Years' : yr}
            </button>
          ))}
        </div>
      </div>

      {/* Split-Screen PYQ List + Live PDF Reader */}
      <PdfSplitView
        items={yearFilteredItems}
        loading={loading}
        sectionTitle={
          selectedYear === 'ALL'
            ? 'Filtered PYQ Question Papers'
            : `Board Papers (${selectedYear})`
        }
        isAdmin={isAdmin}
        onDelete={onDelete}
      />
    </div>
  );
}
