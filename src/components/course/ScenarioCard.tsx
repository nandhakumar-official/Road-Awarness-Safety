import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ScenarioData } from '../../types/scenario';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';
import { ScenarioThumbnail } from '../scenario/ScenarioThumbnail';

interface ScenarioCardProps {
  scenario: ScenarioData;
  onSelect: (scenarioId: string) => void;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  scenario,
  onSelect,
}) => {
  const { language, progress } = useApp();
  const done = progress[scenario.id]?.completed;

  return (
    <article className="group bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-sm hover:border-stone-400 dark:hover:border-stone-600 transition-colors flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(scenario.id)}
        className="text-left flex-1 flex flex-col focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#0D6E46]"
      >
        <div className="relative w-full border-b border-stone-200 dark:border-stone-800">
          <ScenarioThumbnail scenario={scenario} />
          {done && (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#0D6E46] text-white text-xs font-bold shadow">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t(UI_STRINGS.lessonCompletedBadge, language)}
            </span>
          )}
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 w-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0D6E46] dark:text-emerald-400">
                {t(scenario.category, language)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-stone-400">
                <Clock className="w-3.5 h-3.5" />
                {scenario.estimatedMinutes} {t(UI_STRINGS.minRead, language)}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white group-hover:text-[#0D6E46] dark:group-hover:text-emerald-400 transition-colors leading-snug">
              {t(scenario.title, language)}
            </h3>

            <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
              {t(scenario.rule, language)}
            </p>
          </div>

          <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200 group-hover:text-[#0D6E46] dark:group-hover:text-emerald-400">
            <span>
              {done
                ? t(UI_STRINGS.reviewLesson, language)
                : t(UI_STRINGS.startLesson, language)}
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </button>
    </article>
  );
};
