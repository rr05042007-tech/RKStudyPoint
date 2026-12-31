import React, { useState, useEffect } from 'react';
import {
  FileText,
  Eye,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  BookOpen,
  User,
  Trash2,
  CheckCircle2,
  PenTool,
} from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

export default function PdfSplitView({
  items = [],
  loading = false,
  sectionTitle = 'Filtered Notes PDFs',
  isAdmin = false,
  onDelete,
}) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (items.length > 0) {
      const stillExists = selectedItem && items.some((i) => i.id === selectedItem.id);
      if (!stillExists) {
        setSelectedItem(items[0]);
      }
    } else {
      setSelectedItem(null);
    }
  }, [items]);

  const handleZoomOut = () => setZoom((z) => Math.max(70, z - 10));
  const handleZoomIn = () => setZoom((z) => Math.min(150, z + 10));

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-500 dark:text-slate-400 text-sm">
        Loading study materials...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
        <BookOpen className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
        <p className="text-slate-700 dark:text-slate-200 font-semibold">
          No PDFs available for this filter yet.
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Try selecting another Class/Subject or upload a new PDF via &ldquo;Upload Handmade Notes&rdquo;.
        </p>
      </div>
    );
  }

  const activePdfUrl = selectedItem ? resolveAssetUrl(selectedItem.pdf_url) : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Filtered PDF Cards List */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
            {sectionTitle}
          </h2>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">
            {items.length} PDF{items.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
          {items.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            const pdfUrl = resolveAssetUrl(item.pdf_url);
            const isVerified = (item.badge_type || '').toLowerCase() === 'verified';

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`bg-white dark:bg-slate-900 rounded-2xl border p-4 transition cursor-pointer ${
                  isSelected
                    ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500'
                }`}
              >
                {/* Top Row: Board • Subject + Badge + Admin Delete */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/50">
                    {item.board} • {item.subject_name}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isVerified
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <PenTool className="w-3 h-3" />
                      )}
                      {item.badge_type || 'Handmade'}
                    </span>

                    {isAdmin && onDelete && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item.id);
                        }}
                        title="Delete Unwanted PDF"
                        className="p-1.5 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 rounded-lg cursor-pointer transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug mb-1">
                  {item.topic_name}
                </h3>

                {item.description && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2.5 leading-relaxed">
                    {item.description}
                  </p>
                )}

                <div className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mb-3">
                  <User className="w-3 h-3" />
                  <span>By {item.uploaded_by_name || 'RKStudypoint'}</span>
                </div>

                {/* Bottom Row: Pages • Medium & Read PDF */}
                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.pages || 1} Pages • {item.medium}
                  </span>

                  {pdfUrl && (
                    <a
                      href={`${pdfUrl}#toolbar=0`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                      <Eye className="w-3.5 h-3.5" /> Read PDF
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Live In-Browser PDF Reader */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs sticky top-20">
        {selectedItem ? (
          <>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-800/60">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  Class {selectedItem.class_num}th • {selectedItem.board} • {selectedItem.subject_name}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate">
                  {selectedItem.topic_name}
                </h4>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  title="Zoom Out"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1.5">
                  {zoom}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  title="Zoom In"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {activePdfUrl && (
                  <a
                    href={`${activePdfUrl}#toolbar=0`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open PDF in New Window"
                    className="ml-1 flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open Window</span>
                  </a>
                )}
              </div>
            </div>

            <div className="bg-slate-100 dark:bg-slate-950 h-[72vh] overflow-auto">
              {activePdfUrl ? (
                <iframe
                  key={`${selectedItem.id}-${zoom}`}
                  src={`${activePdfUrl}#toolbar=0&zoom=${zoom}`}
                  title={selectedItem.topic_name}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                  <FileText className="w-10 h-10 mb-2 text-slate-300 dark:text-slate-600" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    No PDF file is attached to this topic.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="h-[72vh] flex items-center justify-center text-slate-400 text-sm">
            Select a PDF from the left list to preview
          </div>
        )}
      </div>
    </div>
  );
}
