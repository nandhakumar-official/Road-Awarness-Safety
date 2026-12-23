import React, { createContext, useContext, useEffect, useState } from 'react';
import { CourseProgressMap, Language, LessonProgress } from '../types/scenario';
import { SUPPORTED_LANGUAGES } from '../data/i18n';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  progress: CourseProgressMap;
  markLessonComplete: (
    scenarioId: string,
    quizScore: number,
    totalQuestions: number
  ) => void;
  resetProgress: () => void;
}

const LANG_STORAGE_KEY = 'road_sense_india_lang';
const PROGRESS_STORAGE_KEY = 'road_sense_india_progress';
const VALID_LANGS = new Set<Language>(SUPPORTED_LANGUAGES.map((l) => l.code));

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      return saved && VALID_LANGS.has(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [progress, setProgress] = useState<CourseProgressMap>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CourseProgressMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage failures
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage failures
    }
  }, [progress]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const markLessonComplete = (
    scenarioId: string,
    quizScore: number,
    totalQuestions: number
  ) => {
    setProgress((prev) => {
      const existing: LessonProgress | undefined = prev[scenarioId];
      const bestScore = existing
        ? Math.max(existing.quizScore, quizScore)
        : quizScore;

      return {
        ...prev,
        [scenarioId]: {
          completed: true,
          quizScore: bestScore,
          totalQuestions,
          completedAt: new Date().toISOString(),
        },
      };
    });
  };

  const resetProgress = () => {
    setProgress({});
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        progress,
        markLessonComplete,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
