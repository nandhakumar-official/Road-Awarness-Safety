import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  FileWarning,
  Signpost,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, UI_STRINGS } from '../data/i18n';

interface NotFoundPageProps {
  attemptedPath: string;
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  attemptedPath,
  onNavigate,
}) => {
  const { language } = useApp();

  return (
    <section
      aria-labelledby="not-found-heading"
      className="max-w-3xl mx-auto py-6 sm:py-10"
    >
      <div className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-6 sm:p-10 shadow-sm text-center space-y-6">
        {/* Road Dead-End / Wrong Turn 404 SVG */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 240 130"
            className="w-60 sm:w-72 h-auto"
            aria-hidden="true"
          >
            {/* Sky / night backdrop */}
            <rect
              x="0"
              y="0"
              width="240"
              height="130"
              rx="14"
              fill="#111317"
              stroke="#292524"
              strokeWidth="1.5"
            />
            {/* Perspective road ending at barrier */}
            <path d="M55 130 L96 64 H144 L185 130 Z" fill="#1E293B" />
            <line
              x1="120"
              y1="72"
              x2="120"
              y2="126"
              stroke="#FBBF24"
              strokeWidth="3"
              strokeDasharray="8 7"
            />

            {/* Red/White Road Barricade */}
            <rect x="82" y="56" width="76" height="12" rx="3" fill="#DC2626" />
            <path
              d="M90 56 L98 68 M106 56 L114 68 M122 56 L130 68 M138 56 L146 68"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <line x1="90" y1="68" x2="90" y2="78" stroke="#94A3B8" strokeWidth="3" />
            <line x1="150" y1="68" x2="150" y2="78" stroke="#94A3B8" strokeWidth="3" />

            {/* Two Traffic Cones */}
            <polygon points="74,78 82,78 78,64" fill="#F97316" />
            <polygon points="158,78 166,78 162,64" fill="#F97316" />

            {/* 404 Signboard */}
            <rect
              x="78"
              y="14"
              width="84"
              height="36"
              rx="7"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              x="120"
              y="38"
              textAnchor="middle"
              fontSize="20"
              fontWeight="900"
              fontFamily="monospace"
              fill="#FFFFFF"
            >
              404
            </text>
          </svg>
        </div>

        <div className="space-y-2.5">
          <span className="inline-block px-3 py-1 rounded-md bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            {t(
              {
                en: 'Dead End • Page Not Found',
                ta: 'முட்டுச்சந்தி • பக்கம் கிடைக்கவில்லை',
                hi: 'बंद रास्ता • पेज नहीं मिला',
                ml: 'ഡെഡ് എൻഡ് • പേജ് കണ്ടെത്തിയില്ല',
                kn: 'ಡೆಡ್ ಎಂಡ್ • ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ',
                te: 'డెడ్ ఎండ్ • పేజీ కనుగొనబడలేదు',
              },
              language
            )}
          </span>

          <h1
            id="not-found-heading"
            className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: "Wrong Turn! This Road Doesn't Exist.",
                ta: 'தவறான திருப்பம்! இந்தச் சாலை இல்லை.',
                hi: 'गलत मोड़! यह सड़क मौजूद नहीं है।',
                ml: 'തെറ്റായ തിരിവ്! ഈ വഴി നിലവിലില്ല.',
                kn: 'ತಪ್ಪು ತಿರುವು! ಈ ರಸ್ತೆ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ.',
                te: 'తప్పు మలుపు! ఈ రోడ్డు లేదు.',
              },
              language
            )}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-xl mx-auto leading-relaxed">
            {t(
              {
                en: 'Looks like you reached a dead-end route. Take a safe U-turn back to the main scenarios, driving course, or road signs.',
                ta: 'நீங்கள் முட்டுச்சந்தியில் உள்ளீர்கள். பாதுகாப்பாக U-திருப்பம் எடுத்து காட்சிகள், பாடத்திட்டம் அல்லது சாலைக் குறியீடுகளுக்குத் திரும்புங்கள்.',
                hi: 'लगता है आप बंद रास्ते पर आ गए हैं। सुरक्षित यू-टर्न लेकर मुख्य दृश्यों, कोर्स या सड़क चिह्नों पर वापस जाएँ।',
                ml: 'നിങ്ങൾ ഒരു അടഞ്ഞ വഴിയിലാണ് എത്തിയിരിക്കുന്നത്. സുരക്ഷിതമായി യു-ടേൺ എടുത്ത് പ്രധാന പേജിലേക്ക് മടങ്ങുക.',
                kn: 'ನೀವು ಮುಚ್ಚಿದ ರಸ್ತೆಗೆ ಬಂದಿದ್ದೀರಿ. ಸುರಕ್ಷಿತ ಯು-ಟರ್ನ್ ತೆಗೆದುಕೊಂಡು ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ.',
                te: 'మీరు మూసి ఉన్న రోడ్డులోకి వచ్చారు. సురక్షితంగా యు-టర్న్ తీసుకుని ప్రధాన దృశ్యాలు, కోర్సు లేదా గుర్తుల వద్దకు వెళ్ళండి.',
              },
              language
            )}
          </p>

          {attemptedPath && (
            <p className="text-xs font-mono text-stone-500 dark:text-stone-400 break-all">
              {attemptedPath}
            </p>
          )}
        </div>

        {/* Safe U-Turn Navigation Actions */}
        <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white font-bold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <Compass className="w-4 h-4" />
            <span>{t(UI_STRINGS.navHome, language)}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/course')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-sm transition-colors"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" />
            <span>{t(UI_STRINGS.navCourse, language)}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/signs')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-sm transition-colors"
          >
            <Signpost className="w-4 h-4 text-sky-400" />
            <span>{t(UI_STRINGS.navSigns, language)}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/report')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-sm transition-colors"
          >
            <FileWarning className="w-4 h-4 text-amber-400" />
            <span>{t(UI_STRINGS.navReport, language)}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
