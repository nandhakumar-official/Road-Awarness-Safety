import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Play, Search, X } from 'lucide-react';
import { CourseModuleMeta, ScenarioData } from '../types/scenario';
import { useApp } from '../context/AppContext';
import { t, UI_STRINGS } from '../data/i18n';
import { ProgressTracker } from '../components/course/ProgressTracker';
import { ScenarioCard } from '../components/course/ScenarioCard';
import { AboutSection } from '../components/layout/AboutSection';
import { HelplinesSection } from '../components/layout/HelplinesSection';
import { PreTripChecklistSection } from '../components/layout/PreTripChecklistSection';
import { RoadReportBanner } from '../components/layout/RoadReportBanner';
import { SocialAwarenessSection } from '../components/layout/SocialAwarenessSection';

interface HomePageProps {
  modules: CourseModuleMeta[];
  scenarios: ScenarioData[];
  onSelectScenario: (id: string) => void;
  onOpenCourse: () => void;
  onOpenReport: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  modules,
  scenarios,
  onSelectScenario,
  onOpenCourse,
  onOpenReport,
}) => {
  const { language, progress } = useApp();
  const [activeModuleFilter, setActiveModuleFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const completedCount = scenarios.filter(
    (s) => progress[s.id]?.completed
  ).length;

  const availableModules = modules.filter((m) =>
    scenarios.some((s) => s.moduleId === m.id)
  );

  const completedModules = availableModules.filter((m) => {
    const modScenarios = scenarios.filter((s) => s.moduleId === m.id);
    return (
      modScenarios.length > 0 &&
      modScenarios.every((s) => progress[s.id]?.completed)
    );
  }).length;

  const filteredScenarios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scenarios.filter((s) => {
      if (activeModuleFilter !== 'all' && s.moduleId !== activeModuleFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        s.id,
        s.title.en,
        t(s.title, language),
        s.rule.en,
        t(s.rule, language),
        s.category.en,
        t(s.category, language),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [scenarios, activeModuleFilter, searchQuery, language]);

  return (
    <div className="space-y-10">
      {/* Grounded Editorial Hero */}
      <section className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-6 sm:p-9 shadow-sm">
        <div className="grid lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
              {t(UI_STRINGS.leftHandNotice, language)}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-stone-900 dark:text-white leading-[1.15]">
              {t(UI_STRINGS.heroTitle, language)}
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
              {t(UI_STRINGS.heroSubtitle, language)}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenCourse}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white font-bold text-sm sm:text-base transition-colors"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{t(UI_STRINGS.startCourseBtn, language)}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onSelectScenario('theatre-gate-construction-merge')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 font-semibold text-sm transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#0D6E46] dark:text-emerald-400 fill-current shrink-0" />
                <span className="truncate">
                  {language === 'ta'
                    ? 'தியேட்டர் கேட் & சாலைப் பணி'
                    : 'Featured: Theatre Gate & Construction'}
                </span>
              </button>
            </div>
          </div>

          {/* Practical Indian Road Quick Reference Box */}
          <div className="lg:col-span-5 rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {t(
                {
                  en: '4 Quick Rules Before You Drive',
                  ta: 'ஓட்டும் முன் 4 முக்கிய விதிகள்',
                  hi: 'ड्राइविंग से पहले 4 मुख्य नियम',
                  ml: 'യാത്രയ്ക്ക് മുമ്പ് 4 പ്രധാന നിയമങ്ങൾ',
                  kn: 'ಚಾಲನೆಗೆ ಮುನ್ನ 4 ಮುಖ್ಯ ನಿಯಮಗಳು',
                  te: 'డ్రైవింగ్ ముందు 4 ముఖ్య నియమాలు',
                },
                language
              )}
            </p>
            <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {t(
                    {
                      en: 'Strap BIS helmets (rider & pillion) and wear seatbelts (front & rear).',
                      ta: 'இருசக்கர வாகனத்தில் இருவரும் ஹெல்மெட், காரில் அனைவரும் சீட்பெல்ட் அணியுங்கள்.',
                      hi: 'दोपहिया पर दोनों सवार हेलमेट (स्ट्रैप सहित) और कार में सभी सीटबेल्ट पहनें।',
                      ml: 'ബൈക്കിൽ ഇരുവരും ഹെൽമെറ്റും കാറിൽ എല്ലാവരും സീറ്റ്ബെൽറ്റും ധരിക്കുക.',
                      kn: 'ಬೈಕ್‌ನಲ್ಲಿ ಇಬ್ಬರೂ ಹೆಲ್ಮೆಟ್ ಮತ್ತು ಕಾರಿನಲ್ಲಿ ಎಲ್ಲರೂ ಸೀಟ್‌ಬೆಲ್ಟ್ ಧರಿಸಿ.',
                      te: 'బైక్‌పై ఇద్దరూ హెల్మెట్ (స్ట్రాప్‌తో) మరియు కారులో అందరూ సీట్‌బెల్ట్ వేసుకోండి.',
                    },
                    language
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {t(
                    {
                      en: 'Drive in the left lane; overtake only from the right.',
                      ta: 'இடது வழித்தடத்தில் ஓட்டுங்கள்; வலதுபுறம் மட்டுமே முந்துங்கள்.',
                      hi: 'बाईं लेन में चलें; केवल दाईं ओर से ओवरटेक करें।',
                      ml: 'ഇടത് ലെയ്നിൽ ഓടിക്കുക; വലതുവശത്തുകൂടി മാത്രം ഓവർടേക്ക് ചെയ്യുക.',
                      kn: 'ಎಡ ಲೇನ್‌ನಲ್ಲಿ ಚಲಿಸಿ; ಬಲದಿಂದ ಮಾತ್ರ ಓವರ್‌ಟೇಕ್ ಮಾಡಿ.',
                      te: 'ఎడమ లేన్‌లో నడపండి; కుడివైపు నుండే ఓవర్‌టేక్ చేయండి.',
                    },
                    language
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {t(
                    {
                      en: '4-way hazards mean car fault/stopped — keep OFF to go straight.',
                      ta: '4-வழி ஹசார்ட் பழுதிற்கு மட்டுமே — நேராகச் செல்ல அணைத்து வையுங்கள்.',
                      hi: '4-वे हैज़र्ड कार खराबी के लिए है — सीधे जाने पर बंद रखें।',
                      ml: '4-വേ ഹസാർഡ് തകരാറിന് മാത്രമാണ് — നേരെ പോകാൻ ഓഫ് ആക്കുക.',
                      kn: '4-ವೇ ಹಜಾರ್ಡ್ ವಾಹನ ದೋಷಕ್ಕೆ ಮಾತ್ರ — ನೇರ ಹೋಗಲು ಆಫ್ ಇಡಿ.',
                      te: '4-వే హజార్డ్ కారు లోపానికి మాత్రమే — నేరుగా వెళ్ళేటప్పుడు ఆఫ్ ఉంచండి.',
                    },
                    language
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {t(
                    {
                      en: 'Check mirrors + signal 3 seconds early before shifting lanes.',
                      ta: 'வழித்தடம் மாறும் 3 வினாடி முன் கண்ணாடி பார்த்து இண்டிகேட்டர் போடுங்கள்.',
                      hi: 'लेन बदलने से 3 सेकंड पहले शीशा देखें और इंडिकेटर दें।',
                      ml: 'ലെയ്ൻ മാറുന്നതിന് 3 സെക്കൻഡ് മുമ്പ് കണ്ണാടി നോക്കി ഇൻഡിക്കേറ്റർ ഇടുക.',
                      kn: 'ಲೇನ್ ಬದಲಾಯಿಸುವ 3 ಸೆಕೆಂಡ್ ಮೊದಲು ಕನ್ನಡಿ ನೋಡಿ ಇಂಡಿಕೇಟರ್ ಹಾಕಿ.',
                      te: 'లేన్ మారే 3 సెకండ్ల ముందు అద్దం చూసి ఇండికేటర్ వేయండి.',
                    },
                    language
                  )}
                </span>
              </li>
            </ul>
            <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 font-medium">
              <span>9 Modules • {scenarios.length} Lessons</span>
              <span>6 Indian Languages</span>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Tracker */}
      <ProgressTracker
        completedCount={completedCount}
        totalAvailable={scenarios.length}
        totalModules={modules.length}
        completedModules={completedModules}
      />

      {/* Scenario Cards Grid */}
      <section aria-labelledby="scenarios-heading" className="space-y-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2
              id="scenarios-heading"
              className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
            >
              {t(UI_STRINGS.exploreScenariosHeading, language)}
            </h2>

            {/* Search Bar */}
            <div className="relative w-full sm:w-72 md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search scenarios"
                placeholder={t(
                  {
                    en: 'Search scenarios (e.g. door, bus, tyre)...',
                    ta: 'தேடுக (எ.கா: கார் கதவு, பேருந்து, டயர்)...',
                    hi: 'दृश्य खोजें (जैसे: डोरिंग, बस, टायर)...',
                    ml: 'തിരയുക (ഉദാ: ബസ്, ടയർ, ഡോർ)...',
                    kn: 'ಹುಡುಕಿ (ಉದಾ: ಬಸ್, ಟೈರ್, ಡೋರ್)...',
                    te: 'వెతకండి (ఉదా: బస్సు, టైర్, డోర్)...',
                  },
                  language
                )}
                className="w-full rounded-xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 pl-9 pr-8 py-2 text-xs sm:text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveModuleFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                activeModuleFilter === 'all'
                  ? 'bg-stone-900 dark:bg-emerald-600 text-white border-stone-900 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#181B22] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {t(UI_STRINGS.allCategories, language)} ({scenarios.length})
            </button>
            {availableModules.map((mod) => {
              const active = activeModuleFilter === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleFilter(mod.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                    active
                      ? 'bg-stone-900 dark:bg-emerald-600 text-white border-stone-900 dark:border-emerald-600'
                      : 'bg-white dark:bg-[#181B22] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {t(mod.title, language)}
                </button>
              );
            })}
          </div>
        </div>

        {filteredScenarios.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredScenarios.map((scenario) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                onSelect={onSelectScenario}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">
              No scenarios match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveModuleFilter('all');
              }}
              className="text-xs font-bold text-[#0D6E46] dark:text-emerald-400 hover:underline"
            >
              Show all {scenarios.length} scenarios
            </button>
          </div>
        )}
      </section>

      {/* Pre-Trip Vehicle Safety Checklist */}
      <PreTripChecklistSection />

      {/* Social Awareness */}
      <SocialAwarenessSection />

      {/* Road Tax & Infrastructure Complaint Guide */}
      <RoadReportBanner onOpenReport={onOpenReport} />

      {/* State-Wise & National Emergency Helplines */}
      <HelplinesSection />

      {/* About Nandhakumar & Direct Email */}
      <AboutSection />
    </div>
  );
};
