import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import { ROAD_SIGNS, RoadSignCategory, RoadSignItem } from '../data/roadSigns';
import { ROAD_MARKINGS } from '../data/roadMarkings';
import {
  BIKER_GROUP_SIGNALS,
  BikerSignalCategory,
} from '../data/bikerSignals';
import { HelplinesSection } from '../components/layout/HelplinesSection';
import { RoadReportBanner } from '../components/layout/RoadReportBanner';
import { BikerSignalSceneSvg } from '../components/signs/BikerSignalSceneSvg';
import { RoadMarkingSvg } from '../components/signs/RoadMarkingSvg';

const SignSvg: React.FC<{ sign: RoadSignItem }> = ({ sign }) => {
  const renderSymbol = () => {
    switch (sign.symbol) {
      case 'stop':
        return <text x="50" y="56" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">STOP</text>;
      case 'give-way':
        return <text x="50" y="47" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">GIVE WAY</text>;
      case 'no-entry':
        return <rect x="24" y="44" width="52" height="12" rx="2" fill="#FFFFFF" />;
      case 'one-way':
        return (
          <g>
            <path d="M50 72 L50 28 M40 38 L50 28 L60 38" stroke="#0F172A" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#DC2626" strokeWidth="6" />
          </g>
        );
      case 'no-u-turn':
        return (
          <g>
            <path d="M38 68 L38 42 A12 12 0 0 1 62 42 L62 62 M56 56 L62 64 L68 56" stroke="#0F172A" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#DC2626" strokeWidth="6" />
          </g>
        );
      case 'no-overtaking':
        return (
          <g>
            <rect x="26" y="42" width="18" height="18" rx="3" fill="#DC2626" />
            <rect x="54" y="42" width="18" height="18" rx="3" fill="#0F172A" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#DC2626" strokeWidth="6" />
          </g>
        );
      case 'speed-40':
        return <text x="50" y="61" textAnchor="middle" fontSize="30" fontWeight="900" fill="#0F172A">40</text>;
      case 'no-horn':
        return (
          <g>
            <path d="M32 54 L46 54 L62 42 L62 62 L46 54 Z" fill="#0F172A" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#DC2626" strokeWidth="6" />
          </g>
        );
      case 'no-parking':
        return (
          <g>
            <text x="50" y="62" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0F172A">P</text>
            <line x1="25" y1="25" x2="75" y2="75" stroke="#DC2626" strokeWidth="6" />
          </g>
        );
      case 'keep-left':
        return <path d="M64 36 L38 62 M38 44 L38 62 L56 62" stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      case 'school':
        return (
          <g fill="#0F172A">
            <circle cx="43" cy="50" r="4" />
            <path d="M39 55 L47 55 L48 72 L38 72 Z" />
            <circle cx="57" cy="52" r="3.5" />
            <path d="M53 57 L61 57 L62 72 L52 72 Z" />
          </g>
        );
      case 'zebra':
        return (
          <g fill="#0F172A">
            <circle cx="50" cy="45" r="4" />
            <path d="M46 51 L54 51 L56 68 L44 68 Z" />
            <rect x="30" y="72" width="8" height="4" />
            <rect x="46" y="72" width="8" height="4" />
            <rect x="62" y="72" width="8" height="4" />
          </g>
        );
      case 'bump':
        return <path d="M26 70 L36 70 Q50 52 64 70 L74 70" stroke="#0F172A" strokeWidth="6" fill="#0F172A" />;
      case 'curve':
        return <path d="M42 74 L42 54 Q42 42 58 42 M52 36 L60 42 L52 48" stroke="#0F172A" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      case 'men-at-work':
        return (
          <g fill="#0F172A">
            <circle cx="48" cy="47" r="4" />
            <path d="M42 53 L54 53 L58 68 L40 68 Z" />
            <polygon points="56,74 68,74 62,62" />
          </g>
        );
      case 'railway':
        return (
          <g stroke="#0F172A" strokeWidth="4">
            <line x1="36" y1="54" x2="36" y2="74" />
            <line x1="64" y1="54" x2="64" y2="74" />
            <line x1="32" y1="60" x2="68" y2="60" />
            <line x1="32" y1="68" x2="68" y2="68" />
          </g>
        );
      case 'hospital':
        return (
          <g>
            <rect x="36" y="28" width="28" height="44" rx="2" fill="#FFFFFF" opacity="0.2" />
            <rect x="46" y="34" width="8" height="32" fill="#DC2626" />
            <rect x="34" y="46" width="32" height="8" fill="#DC2626" />
          </g>
        );
      case 'fuel':
        return (
          <g>
            <rect x="34" y="32" width="24" height="38" rx="3" fill="#0F172A" />
            <rect x="38" y="36" width="16" height="12" rx="1" fill="#BAE6FD" />
            <path d="M58 40 L66 44 L66 64 L58 64" stroke="#0F172A" strokeWidth="4" fill="none" />
          </g>
        );
      case 'food':
        return (
          <g fill="#0F172A" stroke="#0F172A" strokeLinecap="round" strokeLinejoin="round">
            <line x1="38" y1="30" x2="38" y2="70" strokeWidth="4" />
            <path d="M33 30 V43 C33 47 43 47 43 43 V30" fill="none" strokeWidth="3" />
            <line x1="60" y1="45" x2="60" y2="70" strokeWidth="4" />
            <ellipse cx="60" cy="36" rx="5.5" ry="7.5" />
          </g>
        );
      case 'tea':
        return (
          <g>
            <path d="M33 44 H61 V57 C61 63 55 67 47 67 C39 67 33 63 33 57 Z" fill="#0F172A" />
            <path d="M61 47 H66 C69 47 70 50 70 52 C70 55 68 57 61 57" stroke="#0F172A" strokeWidth="3.5" fill="none" />
            <line x1="30" y1="71" x2="66" y2="71" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <path d="M41 37 Q43 32 41 28 M48 37 Q50 32 48 28 M55 37 Q57 32 55 28" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'rest-area':
        return (
          <g fill="#0F172A">
            <rect x="28" y="54" width="44" height="6" rx="2" />
            <line x1="30" y1="46" x2="30" y2="68" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <line x1="70" y1="50" x2="70" y2="68" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <circle cx="38" cy="46" r="4.5" />
            <path d="M44 46 H65 C68 46 70 49 70 52 H44 Z" />
          </g>
        );
      case 'first-aid':
        return (
          <g>
            <rect x="30" y="34" width="40" height="32" rx="4" fill="#DC2626" />
            <rect x="47" y="40" width="6" height="20" fill="#FFFFFF" />
            <rect x="40" y="47" width="20" height="6" fill="#FFFFFF" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
      {sign.shape === 'octagon' && (
        <polygon points="30,8 70,8 92,30 92,70 70,92 30,92 8,70 8,30" fill="#DC2626" stroke="#FFFFFF" strokeWidth="4" />
      )}
      {sign.shape === 'inv-triangle' && (
        <polygon points="10,16 90,16 50,88" fill="#FFFFFF" stroke="#DC2626" strokeWidth="9" strokeLinejoin="round" />
      )}
      {sign.shape === 'circle-red' && (
        <circle
          cx="50"
          cy="50"
          r="40"
          fill={sign.symbol === 'no-entry' ? '#DC2626' : '#FFFFFF'}
          stroke={sign.symbol === 'no-entry' ? '#FFFFFF' : '#DC2626'}
          strokeWidth={sign.symbol === 'no-entry' ? 4 : 9}
        />
      )}
      {sign.shape === 'circle-blue' && (
        <circle cx="50" cy="50" r="40" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="4" />
      )}
      {sign.shape === 'triangle' && (
        <polygon points="50,10 91,84 9,84" fill="#FFFFFF" stroke="#DC2626" strokeWidth="9" strokeLinejoin="round" />
      )}
      {sign.shape === 'rect-blue' && (
        <>
          <rect x="12" y="10" width="76" height="80" rx="8" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3.5" />
          <rect x="22" y="20" width="56" height="60" rx="4" fill="#FFFFFF" />
        </>
      )}
      {renderSymbol()}
    </svg>
  );
};

interface RoadSignsPageProps {
  onOpenReport?: () => void;
}

export const RoadSignsPage: React.FC<RoadSignsPageProps> = ({ onOpenReport }) => {
  const { language } = useApp();
  const [filter, setFilter] = useState<'all' | RoadSignCategory>('all');
  const [bikerFilter, setBikerFilter] = useState<'all' | BikerSignalCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const q = searchQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    return ROAD_SIGNS.filter((s) => {
      if (filter !== 'all' && s.category !== filter) return false;
      if (!q) return true;
      return [s.id, s.title.en, t(s.title, language), s.meaning.en, t(s.meaning, language)]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [filter, q, language]);

  const filteredMarkings = useMemo(() => {
    if (!q) return ROAD_MARKINGS;
    return ROAD_MARKINGS.filter((m) =>
      [m.id, m.title.en, t(m.title, language), m.meaning.en, t(m.meaning, language), m.badge.en, t(m.badge, language)]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [q, language]);

  const filteredBikerSignals = useMemo(() => {
    return BIKER_GROUP_SIGNALS.filter((s) => {
      if (bikerFilter !== 'all' && s.category !== bikerFilter) return false;
      if (!q) return true;
      return [
        s.id,
        s.title.en,
        t(s.title, language),
        s.howToSignal.en,
        t(s.howToSignal, language),
        s.teamAction.en,
        t(s.teamAction, language),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [bikerFilter, q, language]);

  const categories: Array<{ id: 'all' | RoadSignCategory; label: Record<string, string> }> = [
    { id: 'all', label: { en: `All Signs (${ROAD_SIGNS.length})`, ta: `அனைத்து குறியீடுகள் (${ROAD_SIGNS.length})`, hi: `सभी चिह्न (${ROAD_SIGNS.length})`, ml: `എല്ലാ ചിഹ്നങ്ങളും (${ROAD_SIGNS.length})`, kn: `ಎಲ್ಲಾ ಚಿಹ್ನೆಗಳು (${ROAD_SIGNS.length})`, te: `అన్ని గుర్తులు (${ROAD_SIGNS.length})` } },
    { id: 'mandatory', label: { en: 'Mandatory (Circles)', ta: 'கட்டாய (வட்டம்)', hi: 'अनिवार्य (गोला)', ml: 'നിർബന്ധിത (വൃത്തം)', kn: 'ಕಡ್ಡಾಯ (ವೃತ್ತ)', te: 'తప్పనిసరి (వృత్తం)' } },
    { id: 'cautionary', label: { en: 'Cautionary (Triangles)', ta: 'எச்சரிக்கை (முக்கோணம்)', hi: 'चेतावनी (त्रिभुज)', ml: 'മുന്നറിയിപ്പ് (ത്രികോണം)', kn: 'ಎಚ್ಚರಿಕೆ (ತ್ರಿಕೋನ)', te: 'హెచ్చరిక (త్రిభుజం)' } },
    { id: 'informatory', label: { en: 'Informatory (Blue/Green)', ta: 'தகவல் (நீலம்)', hi: 'सूचना (नीला)', ml: 'വിവരം (നീല)', kn: 'ಮಾಹಿತಿ (ನೀಲಿ)', te: 'సమాచారం (నీలం)' } },
  ];

  const bikerCategories: Array<{ id: 'all' | BikerSignalCategory; label: Record<string, string> }> = [
    { id: 'all', label: { en: `All Signals (${BIKER_GROUP_SIGNALS.length})`, ta: `அனைத்தும் (${BIKER_GROUP_SIGNALS.length})`, hi: `सभी संकेत (${BIKER_GROUP_SIGNALS.length})`, ml: `എല്ലാം (${BIKER_GROUP_SIGNALS.length})`, kn: `ಎಲ್ಲಾ (${BIKER_GROUP_SIGNALS.length})`, te: `అన్నీ (${BIKER_GROUP_SIGNALS.length})` } },
    { id: 'formation', label: { en: 'Riding & Turns', ta: 'வரிசை & திருப்பம்', hi: 'राइडिंग और मोड़', ml: 'യാത്ര & തിരിവ്', kn: 'ರೈಡಿಂಗ್ & ತಿರುವು', te: 'రైడింగ్ & మలుపులు' } },
    { id: 'break', label: { en: 'Break, Food & Fuel', ta: 'உணவு, தேநீர் & இடைவேளை', hi: 'ब्रेक, खाना और ईंधन', ml: 'ഭക്ഷണം, ചായ & ബ്രേക്ക്', kn: 'ಊಟ, ಚಹಾ & ಇಂಧನ', te: 'భోజనం, టీ & బ్రేక్' } },
    { id: 'alert', label: { en: 'Hazards & Alerts', ta: 'ஆபத்து & எச்சரிக்கை', hi: 'खतरा और अलर्ट', ml: 'അപകട മുന്നറിയിപ്പ്', kn: 'ಅಪಾಯ & ಎಚ್ಚರಿಕೆ', te: 'ప్రమాద & హెచ్చరికలు' } },
  ];

  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white tracking-tight">
              {t(
                {
                  en: 'Indian Road Signs, Markings & Biker Signals',
                  ta: 'இந்திய சாலைக் குறியீடுகள், கோடுகள் & பைக் சைகைகள்',
                  hi: 'भारतीय सड़क चिह्न, मार्किंग और बाइकर संकेत',
                  ml: 'ഇന്ത്യൻ റോഡ് ചിഹ്നങ്ങൾ, വരകൾ & ബൈക്കർ സിഗ്നലുകൾ',
                  kn: 'ಭಾರತೀಯ ರಸ್ತೆ ಚಿಹ್ನೆಗಳು, ಗುರುತುಗಳು & ಬೈಕರ್ ಸಂಜ್ಞೆಗಳು',
                  te: 'భారతీయ రోడ్డు గుర్తులు, మార్కింగ్‌లు & బైకర్ సంజ్ఞలు',
                },
                language
              )}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Visual reference following Indian Roads Congress (IRC) standards.
            </p>
          </div>

          <div className="relative w-full sm:w-72 md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search signs, markings, or biker signals"
              placeholder={t(
                {
                  en: 'Search signs, lines, food, break...',
                  ta: 'தேடுக (எ.கா: உணவு, கோடு, இடைவேளை)...',
                  hi: 'खोजें (जैसे: चिह्न, लाइन, खाना, ब्रेक)...',
                  ml: 'തിരയുക (ഉദാ: വര, ഭക്ഷണം, ബ്രേക്ക്)...',
                  kn: 'ಹುಡುಕಿ (ಉದಾ: ರೇಖೆ, ಊಟ, ವಿರಾಮ)...',
                  te: 'వెతకండి (ఉదా: లైన్, భోజనం, బ్రేక్)...',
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

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                filter === cat.id
                  ? 'bg-stone-900 dark:bg-emerald-600 text-white border-stone-900 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#181B22] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {cat.label[language] || cat.label.en}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sign) => (
            <article
              key={sign.id}
              className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-4 flex items-center gap-4 shadow-sm"
            >
              <SignSvg sign={sign} />
              <div className="space-y-1 min-w-0">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
                  {sign.category}
                </span>
                <h2 className="text-base font-bold text-stone-900 dark:text-white leading-snug">
                  {t(sign.title, language)}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(sign.meaning, language)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Road Surface Markings Card Grid */}
      <section aria-labelledby="road-markings-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2
            id="road-markings-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white"
          >
            {t(
              {
                en: 'Road Surface Markings & Cat’s-Eye Reflectors',
                ta: 'சாலை மேற்பரப்புக் கோடுகள் & இரவு ஒளிப்பான்கள்',
                hi: 'सड़क की सतह की मार्किंग और कैट्स-आई रिफ्लेक्टर',
                ml: 'റോഡ് മാർക്കിംഗുകളും കാറ്റ്സ്-ഐ റിഫ്ലെക്ടറുകളും',
                kn: 'ರಸ್ತೆ ಮೇಲ್ಮೈ ಗುರುತುಗಳು ಮತ್ತು ಕ್ಯಾಟ್ಸ್-ಐ ಪ್ರತಿಫಲಕಗಳು',
                te: 'రోడ్డు ఉపరితల మార్కింగ్‌లు & క్యాట్స్-ఐ రిఫ్లెక్టర్లు',
              },
              language
            )}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
            {t(
              {
                en: 'Understand what painted white/yellow lines, yellow box grids, rumble strips, and reflective studs mean before crossing or overtaking.',
                ta: 'சாலைகளில் வரையப்பட்ட வெள்ளை/மஞ்சள் கோடுகள், மஞ்சள் கட்டம் மற்றும் ஒளிப்பான் நிறங்களின் அர்த்தத்தைத் தெரிந்துகொள்ளுங்கள்.',
                hi: 'ओवरटेक या क्रॉस करने से पहले सड़क पर बनी सफेद/पीली लाइनों, येलो बॉक्स और रिफ्लेक्टर स्टड्स का मतलब समझें।',
                ml: 'വെള്ള/മഞ്ഞ വരകൾ, യെല്ലോ ബോക്സ്, റംബിൾ സ്ട്രിപ്പുകൾ എന്നിവയുടെ അർത്ഥം മനസ്സിലാക്കുക.',
                kn: 'ಬಿಳಿ/ಹಳದಿ ಗೆರೆಗಳು, ಯೆಲ್ಲೋ ಬಾಕ್ಸ್, ರಂಬಲ್ ಸ್ಟ್ರಿಪ್ಸ್ ಮತ್ತು ಪ್ರತಿಫಲಕಗಳ ಅರ್ಥವನ್ನು ತಿಳಿಯಿರಿ.',
                te: 'ఓవర్‌టేక్ లేదా క్రాస్ చేసే ముందు రోడ్డుపై గీసిన తెలుపు/పసుపు గీతలు, యెల్లో బాక్స్ & రిఫ్లెక్టర్ల అర్థం తెలుసుకోండి.',
              },
              language
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMarkings.map((mark) => (
            <article
              key={mark.id}
              className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-4 flex items-center gap-4 shadow-sm"
            >
              <RoadMarkingSvg id={mark.id} />
              <div className="space-y-1 min-w-0">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  {t(mark.badge, language)}
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-white leading-snug">
                  {t(mark.title, language)}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(mark.meaning, language)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="biker-signals-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2
            id="biker-signals-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white"
          >
            {t(
              {
                en: 'Motorcycle Group Trip Signals (Lead Biker → Team)',
                ta: 'பைக் குழுப் பயண சைகைகள் (முன்னணி ஓட்டுநர் → குழு)',
                hi: 'बाइक ग्रुप राइड संकेत (लीड राइडर → टीम)',
                ml: 'മോട്ടോർസൈക്കിൾ ഗ്രൂപ്പ് യാത്രാ സിഗ്നലുകൾ',
                kn: 'ಬೈಕ್ ಗುಂಪು ಪ್ರಯಾಣ ಸಂಜ್ಞೆಗಳು (ಮುಂದಿನ ಸವಾರ → ತಂಡ)',
                te: 'బైక్ గ్రూప్ ట్రిప్ సంజ్ఞలు (లీడ్ బైకర్ → టీమ్)',
              },
              language
            )}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
            {t(
              {
                en: 'Signals are shown with the LEFT arm/hand so your RIGHT hand stays safely on the throttle and front brake. Every rider passes the signal down to riders behind.',
                ta: 'வலது கை எப்போதும் ஆக்சிலரேட்டர்/பிரேக்கில் இருக்க இடது கையால் சைகை காட்டப்படும்; பின்னால் வருவோருக்கும் கடத்த வேண்டும்.',
                hi: 'संकेत बाएँ हाथ से दिए जाते हैं ताकि दायाँ हाथ थ्रॉटल व ब्रेक पर रहे। हर राइडर इसे पीछे वाले साथी तक पहुँचाए।',
                ml: 'വലതു കൈ ആക്സിലറേറ്ററിലും ബ്രേക്കിലും തുടരാൻ ഇടതു കൈ കൊണ്ടാണ് സിഗ്നലുകൾ കാണിക്കുന്നത്.',
                kn: 'ಬಲಗೈ ಥ್ರಾಟಲ್ ಮತ್ತು ಬ್ರೇಕ್ ಮೇಲೆ ಇರುವಂತೆ ಎಡಗೈಯಿಂದ ಸಂಜ್ಞೆಗಳನ್ನು ನೀಡಲಾಗುತ್ತದೆ.',
                te: 'కుడి చేయి థ్రాటిల్ మరియు బ్రేక్‌పై ఉండేలా ఎడమ చేతితో సంజ్ఞలు ఇస్తారు. ప్రతి రైడర్ వెనుక వారికి పాస్ చేయాలి.',
              },
              language
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {bikerCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setBikerFilter(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                bikerFilter === cat.id
                  ? 'bg-stone-900 dark:bg-emerald-600 text-white border-stone-900 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#181B22] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {cat.label[language] || cat.label.en}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBikerSignals.map((sig) => (
            <article
              key={sig.id}
              className="group bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden flex flex-col shadow-sm"
            >
              <div className="border-b border-stone-200 dark:border-stone-800">
                <BikerSignalSceneSvg pose={sig.pose} />
              </div>
              <div className="p-4 space-y-1.5 flex-1">
                <h3 className="text-base font-bold text-stone-900 dark:text-white leading-snug">
                  {t(sig.title, language)}
                </h3>
                <p className="text-xs text-[#0D6E46] dark:text-emerald-400 font-semibold leading-relaxed">
                  {t(sig.howToSignal, language)}
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(sig.teamAction, language)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {onOpenReport && <RoadReportBanner onOpenReport={onOpenReport} />}

      <HelplinesSection />
    </div>
  );
};
