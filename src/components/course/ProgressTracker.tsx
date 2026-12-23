import React from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';

interface ProgressTrackerProps {
  completedCount: number;
  totalAvailable: number;
  totalModules: number;
  completedModules: number;
  showReset?: boolean;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  completedCount,
  totalAvailable,
  totalModules,
  completedModules,
  showReset = false,
}) => {
  const { language, resetProgress } = useApp();
  const pct =
    totalAvailable > 0 ? Math.round((completedCount / totalAvailable) * 100) : 0;

  return (
    <div className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#0D6E46] dark:text-emerald-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white">
              {t(UI_STRINGS.courseProgressTitle, language)}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              <span className="font-bold text-[#0D6E46] dark:text-emerald-400">
                {completedCount}
              </span>{' '}
              / {totalAvailable} {t(UI_STRINGS.lessonsCompleted, language)} •{' '}
              <span className="font-semibold text-stone-800 dark:text-stone-200">
                {completedModules}/{totalModules}
              </span>{' '}
              {language === 'ta' ? 'பிரிவுகள்' : 'modules'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-sm sm:text-base font-bold text-[#0D6E46] dark:text-emerald-400 tabular-nums">
            {pct}%
          </span>
          {showReset && completedCount > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t(UI_STRINGS.resetProgress, language)}
            </button>
          )}
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t(UI_STRINGS.courseProgressTitle, language)}
        className="w-full h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden"
      >
        <div
          className="h-full bg-[#0D6E46] dark:bg-emerald-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
