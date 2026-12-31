import React from 'react';
import { GraduationCap, Search, Upload, Shield, ShieldCheck, Sun, Moon } from 'lucide-react';

export default function Navbar({
  searchQuery,
  onSearchChange,
  onUploadClick,
  isAdmin = false,
  onToggleAdmin,
  isDark = false,
  onToggleTheme,
}) {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Left: Indigo Graduation Cap Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-xs">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
              RK<span className="text-indigo-600 dark:text-indigo-400">Studypoint</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
              Classes 8th–12th Open Study Portal
            </div>
          </div>
        </div>

        {/* Center: Global Search Input */}
        <div className="relative flex-1 max-w-xl hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search chapter, topic, video, or paper..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-400 focus:outline-none transition"
          />
        </div>

        {/* Right: Upload CTA, Dark/Light Toggle & Admin Shield */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onUploadClick}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-2 rounded-xl shadow-xs cursor-pointer transition"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Upload Handmade Notes</span>
            <span className="sm:hidden">Upload</span>
          </button>

          {/* Dark / Bright Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? 'Switch to Bright Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Admin Mode Button */}
          <button
            type="button"
            onClick={onToggleAdmin}
            title={isAdmin ? 'Admin Mode Active (Click to Lock)' : 'Admin Mode'}
            className={`p-2 rounded-xl border transition cursor-pointer ${
              isAdmin
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search chapter, topic, video, or paper..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-400 focus:outline-none"
          />
        </div>
      </div>
    </header>
  );
}
