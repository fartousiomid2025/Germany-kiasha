import React, { useState } from 'react';
import { BookA, Download, Menu, X } from 'lucide-react';
import { TabId } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenOffline: () => void;
  dictEnabled: boolean;
  onToggleDict: () => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'خانه' },
  { id: 'lessons', label: 'دروس' },
  { id: 'gallery', label: 'گالری' },
  { id: 'dictionary', label: 'دیکشنری' },
  { id: 'quiz', label: 'آزمون' },
  { id: 'library', label: 'کتابخانه' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenOffline,
  dictEnabled,
  onToggleDict,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: TabId) => {
    onSelectTab(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single-line Brand Wordmark spotlighting German & English equally */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-baseline gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <span>کیاشا</span>
          <span className="font-de font-bold text-blue-700 dark:text-blue-400">DE</span>
          <span className="text-slate-300 dark:text-slate-600 font-normal">/</span>
          <span className="font-en font-bold text-emerald-700 dark:text-emerald-400">EN</span>
        </button>

        {/* Zone 2: Dictionary Toggle (immediately to the RIGHT of «خانه» in RTL) + Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6" aria-label="ناوبری اصلی">
          <button
            type="button"
            onClick={onToggleDict}
            title={
              dictEnabled
                ? 'دیکشنری کلیکی روشن است (روی هر کلمه بزنید ترجمه می‌آید) — برای خاموش کردن کلیک کنید'
                : 'دیکشنری کلیکی خاموش است — برای روشن کردن کلیک کنید'
            }
            aria-pressed={dictEnabled}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              dictEnabled
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-200'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookA className="h-4 w-4 shrink-0" />
            <span>{dictEnabled ? 'روشن' : 'خاموش'}</span>
          </button>

          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                  isActive
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-blue-700 dark:bg-blue-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Offline & Install action + mobile quick toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleDict}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border cursor-pointer ${
              dictEnabled
                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
            title={dictEnabled ? 'خاموش کردن دیکشنری کلیکی' : 'روشن کردن دیکشنری کلیکی'}
            aria-label="دیکشنری کلیکی"
          >
            <BookA className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onOpenOffline}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">آفلاین و نصب</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            aria-label="منو"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1117] px-4 py-3 flex flex-wrap gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
