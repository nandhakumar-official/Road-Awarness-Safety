import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Mail } from 'lucide-react';
import { ScenarioData } from '../types/scenario';
import { useApp } from '../context/AppContext';
import { t, UI_STRINGS } from '../data/i18n';
import { SITE_CONFIG } from '../data/siteConfig';
import { ScenarioPlayer } from '../components/scenario/ScenarioPlayer';
import { QuizSection } from '../components/scenario/QuizSection';

interface ScenarioPageProps {
  scenario: ScenarioData;
  nextScenario?: ScenarioData;
  onSelectScenario: (id: string) => void;
  onBackToCourse: () => void;
  onBackToHome: () => void;
}

export const ScenarioPage: React.FC<ScenarioPageProps> = ({
  scenario,
  nextScenario,
  onSelectScenario,
  onBackToCourse,
  onBackToHome,
}) => {
  const { language } = useApp();

  const mailHref = `mailto:${SITE_CONFIG.reportEmail}?subject=${encodeURIComponent(
    `Road Sense India Report — ${scenario.id} (${scenario.title.en})`
  )}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t(UI_STRINGS.backToHome, language)}
            </button>
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <button
              type="button"
              onClick={onBackToCourse}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D6E46] dark:text-emerald-400 hover:underline transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              {t(UI_STRINGS.backToCourse, language)}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={mailHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 dark:text-stone-400 hover:text-[#0D6E46] dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Report wrong info</span>
            </a>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-stone-400">
              <Clock className="w-3.5 h-3.5" />
              {scenario.estimatedMinutes} {t(UI_STRINGS.minRead, language)}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="inline-block text-xs font-bold text-[#0D6E46] dark:text-emerald-400">
            {t(scenario.category, language)}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white tracking-tight">
            {t(scenario.title, language)}
          </h1>
        </div>
      </div>

      <ScenarioPlayer scenario={scenario} />

      <QuizSection scenarioId={scenario.id} questions={scenario.quiz} />

      {nextScenario && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => onSelectScenario(nextScenario.id)}
            className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white font-bold text-sm sm:text-base transition-colors text-left"
          >
            <span className="truncate">
              {t(UI_STRINGS.nextLesson, language)}:{' '}
              {t(nextScenario.title, language)}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
