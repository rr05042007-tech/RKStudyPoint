import React, { useState, useEffect } from 'react';
import {
  SlidersHorizontal,
  BookOpen,
  ClipboardList,
  PlayCircle,
  FileSpreadsheet,
  Upload,
} from 'lucide-react';
import { CLASS_SUBJECTS, STREAM_SUBJECTS } from '../data/subjectsData';
import { INDIA_BOARDS } from '../data/boardsData';

const CLASSES = [8, 9, 10, 11, 12];
const MEDIUMS = ['ALL', 'English', 'Hindi'];
const STREAMS = ['ALL', 'Science', 'Commerce', 'Arts'];

const TABS = [
  { id: 'NOTES', label: 'Notes PDF & Reader', icon: BookOpen },
  { id: 'SYLLABUS', label: 'Syllabus & Curriculum', icon: ClipboardList },
  { id: 'VIDEOS', label: 'Video Lectures', icon: PlayCircle },
  { id: 'PYQ', label: 'Previous-Year Papers (PYQs)', icon: FileSpreadsheet },
  { id: 'UPLOAD', label: 'Upload Handmade Notes', icon: Upload },
];

export default function FilterBar({
  selectedClass,
  onClassChange,
  selectedBoard,
  onBoardChange,
  selectedMedium,
  onMediumChange,
  selectedSubject,
  onSubjectChange,
  availableSubjects = [],
  activeTab,
  onTabChange,
}) {
  const [selectedStream, setSelectedStream] = useState('ALL');
  const isSeniorSecondary = selectedClass === 11 || selectedClass === 12;

  useEffect(() => {
    setSelectedStream('ALL');
  }, [selectedClass]);

  const baseSubjects = isSeniorSecondary
    ? STREAM_SUBJECTS[selectedStream] || CLASS_SUBJECTS[selectedClass]
    : CLASS_SUBJECTS[selectedClass] || [];

  const mergedSubjects = Array.from(new Set([...baseSubjects, ...availableSubjects]));

  const summaryParts = [
    `Class ${selectedClass}th`,
    isSeniorSecondary && selectedStream !== 'ALL' ? `${selectedStream}` : null,
    selectedBoard === 'ALL' ? 'All Boards' : selectedBoard,
    selectedMedium === 'ALL' ? 'All Mediums' : `${selectedMedium} Medium`,
    selectedSubject === 'ALL' ? 'All Subjects' : selectedSubject,
  ].filter(Boolean);

  return (
    <div className="space-y-4 mb-6">
      {/* Top Card: Filter Your Study Material */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xs transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm sm:text-base">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Filter Your Study Material</span>
          </div>

          <span className="text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/60 px-3 py-1 rounded-full">
            {summaryParts.join(' • ')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* Class Pills (8th to 12th) */}
          <div className="lg:col-span-5">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Class
            </label>
            <div className="flex flex-wrap gap-2">
              {CLASSES.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => onClassChange(cls)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    selectedClass === cls
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500'
                  }`}
                >
                  {cls}th
                </button>
              ))}
            </div>
          </div>

          {/* All-India Board Dropdown */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Board
            </label>
            <select
              value={selectedBoard}
              onChange={(e) => onBoardChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-400 focus:outline-none"
            >
              <option value="ALL">All Boards</option>
              {INDIA_BOARDS.map((grp) => (
                <optgroup key={grp.group} label={grp.group}>
                  {grp.boards.map((b) => (
                    <option key={b.code} value={b.code}>
                      {b.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Medium Dropdown */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Medium
            </label>
            <select
              value={selectedMedium}
              onChange={(e) => onMediumChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-400 focus:outline-none"
            >
              {MEDIUMS.map((med) => (
                <option key={med} value={med}>
                  {med === 'ALL' ? 'All Mediums' : `${med} Medium`}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Dropdown */}
          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => onSubjectChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-400 focus:outline-none"
            >
              <option value="ALL">All Subjects</option>
              {mergedSubjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stream Filter Strip (Class 11th & 12th) */}
        {isSeniorSecondary && (
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              Stream:
            </span>
            {STREAMS.map((stream) => (
              <button
                key={stream}
                type="button"
                onClick={() => {
                  setSelectedStream(stream);
                  onSubjectChange('ALL');
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  selectedStream === stream
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                {stream === 'ALL' ? 'All Streams' : stream}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Row: 5 Main Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
