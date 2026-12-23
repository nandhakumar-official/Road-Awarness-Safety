import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../../types/scenario';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';

interface QuizSectionProps {
  scenarioId: string;
  questions: QuizQuestion[];
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  scenarioId,
  questions,
}) => {
  const { language, markLessonComplete, progress } = useApp();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    setSelected({});
    setSubmitted(false);
  }, [scenarioId]);

  const allAnswered = questions.every((q) => selected[q.id] !== undefined);

  const score = questions.reduce((acc, q) => {
    return acc + (selected[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    markLessonComplete(scenarioId, score, questions.length);
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  const existingProgress = progress[scenarioId];

  return (
    <section
      aria-labelledby="quiz-heading"
      className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 shadow-sm space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 dark:border-stone-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-400 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2
              id="quiz-heading"
              className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white"
            >
              {t(UI_STRINGS.quizTitle, language)}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              {t(UI_STRINGS.quizSubtitle, language)}
            </p>
          </div>
        </div>

        {existingProgress?.completed && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#0D6E46] dark:text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {t(UI_STRINGS.lessonCompletedBadge, language)} (
            {existingProgress.quizScore}/{existingProgress.totalQuestions})
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = selected[q.id];
          const isCorrect = chosen === q.correctIndex;

          return (
            <fieldset key={q.id} className="space-y-2.5">
              <legend className="text-base font-bold text-stone-900 dark:text-stone-100">
                <span className="text-[#0D6E46] dark:text-emerald-400 mr-1.5">
                  {qIdx + 1}.
                </span>
                {t(q.question, language)}
              </legend>

              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let style =
                    'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-[#111317] hover:bg-stone-100 dark:hover:bg-stone-800/70 text-stone-800 dark:text-stone-200';
                  if (!submitted && isSelected) {
                    style =
                      'border-[#0D6E46] dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-stone-950 dark:text-white';
                  } else if (submitted) {
                    if (isRightOption) {
                      style =
                        'border-[#0D6E46] dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold';
                    } else if (isSelected && !isRightOption) {
                      style =
                        'border-rose-400 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-950 dark:text-rose-200';
                    } else {
                      style =
                        'border-stone-200 dark:border-stone-800/70 bg-white dark:bg-[#111317]/60 text-stone-400 dark:text-stone-500';
                    }
                  }

                  return (
                    <label
                      key={optIdx}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${style}`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={optIdx}
                        checked={isSelected}
                        disabled={submitted}
                        onChange={() =>
                          setSelected((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className="mt-1 accent-[#0D6E46]"
                      />
                      <span className="text-sm sm:text-base flex-1">
                        {t(opt, language)}
                      </span>
                      {submitted && isRightOption && (
                        <CheckCircle2 className="w-5 h-5 text-[#0D6E46] dark:text-emerald-400 shrink-0" />
                      )}
                      {submitted && isSelected && !isRightOption && (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                    </label>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`p-3 rounded-lg text-sm font-medium ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-500/30'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-500/30'
                  }`}
                >
                  {t(q.explanation, language)}
                </div>
              )}
            </fieldset>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {!submitted ? (
            <button
              type="submit"
              disabled={!allAnswered}
              className="px-6 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] disabled:bg-stone-200 dark:disabled:bg-stone-800 disabled:text-stone-400 dark:disabled:text-stone-500 text-white font-bold text-sm sm:text-base transition-colors"
            >
              {t(UI_STRINGS.submitQuiz, language)}
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-4 w-full justify-between bg-stone-900 dark:bg-[#111317] border border-stone-800 text-white p-4 rounded-xl">
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                  {language === 'ta' ? 'உங்கள் மதிப்பெண்' : 'Your Score'}
                </p>
                <p className="text-xl font-bold text-emerald-400 font-mono">
                  {score} / {questions.length}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                {t(UI_STRINGS.retakeQuiz, language)}
              </button>
            </div>
          )}
        </div>
      </form>
    </section>
  );
};
