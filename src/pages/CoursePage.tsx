import React from 'react';
import { CourseModuleMeta, ScenarioData } from '../types/scenario';
import { useApp } from '../context/AppContext';
import { t, UI_STRINGS } from '../data/i18n';
import { ProgressTracker } from '../components/course/ProgressTracker';
import { ModuleCard } from '../components/course/ModuleCard';

interface CoursePageProps {
  modules: CourseModuleMeta[];
  scenarios: ScenarioData[];
  onSelectScenario: (id: string) => void;
}

export const CoursePage: React.FC<CoursePageProps> = ({
  modules,
  scenarios,
  onSelectScenario,
}) => {
  const { language, progress } = useApp();

  const completedCount = scenarios.filter(
    (s) => progress[s.id]?.completed
  ).length;

  const completedModules = modules.filter((m) => {
    const modScenarios = scenarios.filter((s) => s.moduleId === m.id);
    return (
      modScenarios.length > 0 &&
      modScenarios.every((s) => progress[s.id]?.completed)
    );
  }).length;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white tracking-tight">
          {t(UI_STRINGS.courseSyllabusHeading, language)}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl leading-relaxed">
          {t(UI_STRINGS.courseSyllabusSubtitle, language)}
        </p>
      </div>

      <ProgressTracker
        completedCount={completedCount}
        totalAvailable={scenarios.length}
        totalModules={modules.length}
        completedModules={completedModules}
        showReset
      />

      <div className="space-y-4">
        {modules.map((mod) => {
          const modScenarios = scenarios
            .filter((s) => s.moduleId === mod.id)
            .sort((a, b) => a.order - b.order);

          return (
            <ModuleCard
              key={mod.id}
              module={mod}
              scenarios={modScenarios}
              onSelectScenario={onSelectScenario}
            />
          );
        })}
      </div>
    </div>
  );
};
