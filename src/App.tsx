import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { COURSE_MODULES } from './data/modules';
import { SCENARIOS, getScenarioById } from './data/scenarios';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CoursePage } from './pages/CoursePage';
import { ScenarioPage } from './pages/ScenarioPage';
import { RoadSignsPage } from './pages/RoadSignsPage';
import { RoadReportPage } from './pages/RoadReportPage';

function parseHashRoute(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw || '/';
}

const AppShell: React.FC = () => {
  const { progress } = useApp();
  const [route, setRoute] = useState<string>(() => parseHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  const completedCount = SCENARIOS.filter(
    (s) => progress[s.id]?.completed
  ).length;

  const scenarioMatch = route.match(/^\/scenario\/([^/]+)$/);
  const activeScenario = scenarioMatch
    ? getScenarioById(scenarioMatch[1])
    : undefined;

  const activeIndex = activeScenario
    ? SCENARIOS.findIndex((s) => s.id === activeScenario.id)
    : -1;
  const nextScenario =
    activeIndex >= 0 && activeIndex + 1 < SCENARIOS.length
      ? SCENARIOS[activeIndex + 1]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#111317] text-stone-100 overflow-x-clip">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        completedCount={completedCount}
        totalCount={SCENARIOS.length}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {route === '/course' ? (
              <CoursePage
                modules={COURSE_MODULES}
                scenarios={SCENARIOS}
                onSelectScenario={(id) => navigate(`/scenario/${id}`)}
              />
            ) : route === '/signs' ? (
              <RoadSignsPage onOpenReport={() => navigate('/report')} />
            ) : route === '/report' ? (
              <RoadReportPage />
            ) : activeScenario ? (
              <ScenarioPage
                scenario={activeScenario}
                nextScenario={nextScenario}
                onSelectScenario={(id) => navigate(`/scenario/${id}`)}
                onBackToCourse={() => navigate('/course')}
                onBackToHome={() => navigate('/')}
              />
            ) : (
              <HomePage
                modules={COURSE_MODULES}
                scenarios={SCENARIOS}
                onSelectScenario={(id) => navigate(`/scenario/${id}`)}
                onOpenCourse={() => navigate('/course')}
                onOpenReport={() => navigate('/report')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
