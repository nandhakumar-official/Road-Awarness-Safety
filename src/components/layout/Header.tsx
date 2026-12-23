import React from 'react';
import { BookOpen, Compass, FileWarning, ShieldCheck, Signpost } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (hash: string) => void;
  completedCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  completedCount,
  totalCount,
}) => {
  const { language } = useApp();

  const isHome = currentRoute === '/' || currentRoute === '';
  const isCourse = currentRoute.startsWith('/course');
  const isSigns = currentRoute.startsWith('/signs');
  const isReport = currentRoute.startsWith('/report');

  return (
    <header className="sticky top-0 z-40 bg-[#111317]/95 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0D6E46] text-white flex items-center justify-center shadow-sm group-hover:bg-[#0B5A39] transition-colors">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-display font-bold text-stone-900 dark:text-white text-sm sm:text-base tracking-tight">
              {t(UI_STRINGS.brandName, language)}
            </span>
            <span className="hidden md:block text-[11px] font-medium text-stone-500 dark:text-stone-400">
              {t(UI_STRINGS.leftHandNotice, language)}
            </span>
          </div>
        </a>

        {/* Navigation + Theme + Language */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1"
          >
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                isHome
                  ? 'bg-stone-200/80 dark:bg-stone-800 text-stone-950 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline">{t(UI_STRINGS.navHome, language)}</span>
            </a>

            <a
              href="#/signs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/signs');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                isSigns
                  ? 'bg-stone-200/80 dark:bg-stone-800 text-stone-950 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Signpost className="w-4 h-4" />
              <span className="hidden sm:inline">{t(UI_STRINGS.navSigns, language)}</span>
            </a>

            <a
              href="#/course"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/course');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                isCourse
                  ? 'bg-stone-200/80 dark:bg-stone-800 text-stone-950 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">{t(UI_STRINGS.navCourse, language)}</span>
              {totalCount > 0 && (
                <span className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded-md bg-emerald-700 text-white font-mono tabular-nums">
                  {completedCount}/{totalCount}
                </span>
              )}
            </a>

            <a
              href="#/report"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/report');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                isReport
                  ? 'bg-stone-200/80 dark:bg-stone-800 text-stone-950 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <FileWarning className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              <span className="hidden sm:inline">{t(UI_STRINGS.navReport, language)}</span>
            </a>
          </nav>

          <LanguageToggle />
        </div>
      </div>
    </header>
  );
};
