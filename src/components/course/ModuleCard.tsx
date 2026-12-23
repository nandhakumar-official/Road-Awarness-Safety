import React from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  CloudRain,
  Compass,
  GitFork,
  Lock,
  Mountain,
  Radio,
  Route,
  School,
  Signpost,
  Truck,
} from 'lucide-react';
import { CourseModuleMeta, ScenarioData } from '../../types/scenario';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';

interface ModuleCardProps {
  module: CourseModuleMeta;
  scenarios: ScenarioData[];
  onSelectScenario: (scenarioId: string) => void;
}

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  Route,
  GitFork,
  Radio,
  School,
  Mountain,
  Compass,
  CloudRain,
  Signpost,
  Truck,
};

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  scenarios,
  onSelectScenario,
}) => {
  const { language, progress } = useApp();
  const Icon = ICONS[module.iconName] || Route;

  const isAvailable = module.status === 'available' && scenarios.length > 0;
  const completedInModule = scenarios.filter(
    (s) => progress[s.id]?.completed
  ).length;
  const allDone = isAvailable && completedInModule === scenarios.length;

  return (
    <section
      className={`rounded-xl border p-5 sm:p-6 transition-colors ${
        isAvailable
          ? 'bg-white dark:bg-[#181B22] border-stone-200 dark:border-stone-800 shadow-sm'
          : 'bg-stone-100/70 dark:bg-[#15181E] border-stone-200/80 dark:border-stone-800/70'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
              allDone
                ? 'bg-[#0D6E46] text-white border-[#0D6E46]'
                : isAvailable
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-[#0D6E46] dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-500 border-stone-300 dark:border-stone-700'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {language === 'ta'
                  ? `பிரிவு ${module.order}`
                  : `Module ${module.order}`}
              </span>
              {!isAvailable && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-semibold">
                  <Lock className="w-3 h-3" />
                  {t(UI_STRINGS.comingNext, language)}
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
              {t(module.title, language)}
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
              {t(module.description, language)}
            </p>
          </div>
        </div>

        {isAvailable && (
          <div className="shrink-0 text-left sm:text-right">
            <span className="font-mono text-sm font-bold text-[#0D6E46] dark:text-emerald-400 tabular-nums">
              {completedInModule} / {scenarios.length}
            </span>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t(UI_STRINGS.lessonsCompleted, language)}
            </p>
          </div>
        )}
      </div>

      {isAvailable && (
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((sc, idx) => {
            const done = progress[sc.id]?.completed;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onSelectScenario(sc.id)}
                className={`text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 group ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/35 hover:border-emerald-400'
                    : 'bg-stone-50 dark:bg-[#111317] border-stone-200 dark:border-stone-800 hover:bg-white dark:hover:bg-stone-800/70 hover:border-stone-400 dark:hover:border-stone-600'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400 mb-0.5">
                    <span>
                      {language === 'ta'
                        ? `பாடம் ${idx + 1}`
                        : `Lesson ${idx + 1}`}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {sc.estimatedMinutes}m
                    </span>
                  </div>
                  <p className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-[#0D6E46] dark:group-hover:text-emerald-400 transition-colors">
                    {t(sc.title, language)}
                  </p>
                </div>

                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-[#0D6E46] dark:text-emerald-400 shrink-0" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#0D6E46] dark:group-hover:text-emerald-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
