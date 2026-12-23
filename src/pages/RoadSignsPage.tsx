import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import { ROAD_SIGNS, RoadSignCategory, RoadSignItem } from '../data/roadSigns';
import { BIKER_GROUP_SIGNALS, BikerGroupSignal } from '../data/bikerSignals';
import { HelplinesSection } from '../components/layout/HelplinesSection';
import { RoadReportBanner } from '../components/layout/RoadReportBanner';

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

const BikerPoseSvg: React.FC<{ pose: BikerGroupSignal['pose'] }> = ({ pose }) => {
  const prefersReduced = useReducedMotion();

  const armAnimate = (() => {
    if (prefersReduced) return undefined;
    switch (pose) {
      case 'slow-down':
        return { rotate: [-12, 16, -12] };
      case 'follow-me':
        return { rotate: [-16, 12, -16] };
      case 'hazard-left':
        return { y: [0, 3.5, 0] };
      case 'pull-off':
        return { x: [0, 3, 0] };
      case 'single-file':
      case 'double-file':
        return { y: [0, -2.5, 0] };
      case 'stop':
        return { rotate: [0, 6, 0] };
      case 'left-turn':
        return { x: [0, -2.5, 0] };
      case 'right-turn':
        return { y: [0, -2, 0] };
      default:
        return undefined;
    }
  })();

  const renderLeftArm = () => {
    const inner = (() => {
      switch (pose) {
        case 'single-file':
          return (
            <g>
              <path d="M40 46 L22 36 L22 14" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="22" y1="14" x2="22" y2="5" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          );
        case 'double-file':
          return (
            <g>
              <path d="M40 46 L22 36 L22 16" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="19" y1="15" x2="17" y2="6" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
              <line x1="25" y1="15" x2="27" y2="6" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        case 'slow-down':
          return (
            <g>
              <path d="M40 46 L14 48" stroke="#34D399" strokeWidth="6" strokeLinecap="round" fill="none" />
              <motion.path
                d="M12 56 L12 68 M8 64 L12 69 L16 64"
                stroke="#FBBF24"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </g>
          );
        case 'stop':
          return (
            <g>
              <path d="M40 46 L20 46 L20 68" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <motion.circle
                cx="20"
                cy="70"
                r="4.5"
                fill="#F87171"
                animate={prefersReduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 1.3, repeat: Infinity }}
              />
            </g>
          );
        case 'left-turn':
          return (
            <g>
              <path d="M40 46 L10 46" stroke="#34D399" strokeWidth="6" strokeLinecap="round" fill="none" />
              <motion.path
                d="M16 38 L8 46 L16 54"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                animate={prefersReduced ? undefined : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            </g>
          );
        case 'right-turn':
          return (
            <g>
              <path d="M40 46 L20 46 L20 22" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <motion.path
                d="M14 27 L20 19 L26 27"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                animate={prefersReduced ? undefined : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            </g>
          );
        case 'hazard-left':
          return (
            <g>
              <path d="M40 46 L16 68" stroke="#34D399" strokeWidth="6" strokeLinecap="round" fill="none" />
              <motion.circle
                cx="14"
                cy="74"
                r="5"
                fill="#F59E0B"
                animate={prefersReduced ? undefined : { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.1, repeat: Infinity }}
              />
            </g>
          );
        case 'follow-me':
          return (
            <g>
              <path d="M40 46 L26 22 L40 12" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M35 8 L45 12 L37 18" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
          );
        case 'pull-off':
          return (
            <g>
              <path d="M40 46 L24 58 L38 62" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <motion.circle
                cx="44"
                cy="63"
                r="4"
                fill="#38BDF8"
                animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            </g>
          );
      }
    })();

    return (
      <motion.g
        style={{ transformOrigin: '40px 46px' }}
        animate={armAnimate}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {inner}
      </motion.g>
    );
  };

  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg bg-[#1A2230] border border-stone-700 p-1" aria-hidden="true">
      <rect x="46" y="70" width="8" height="22" rx="3" fill="#475569" />
      <rect x="42" y="64" width="16" height="8" rx="3" fill={pose === 'stop' || pose === 'slow-down' ? '#FF2E2E' : '#EF4444'} />
      {(pose === 'left-turn' || pose === 'pull-off') && (
        <motion.circle
          cx="37"
          cy="68"
          r="2.8"
          fill="#FBBF24"
          animate={prefersReduced ? undefined : { opacity: [1, 0.15, 1] }}
          transition={{ duration: 0.55, repeat: Infinity }}
        />
      )}
      {pose === 'right-turn' && (
        <motion.circle
          cx="63"
          cy="68"
          r="2.8"
          fill="#FBBF24"
          animate={prefersReduced ? undefined : { opacity: [1, 0.15, 1] }}
          transition={{ duration: 0.55, repeat: Infinity }}
        />
      )}
      <line x1="30" y1="42" x2="70" y2="42" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="39" y="42" width="22" height="24" rx="7" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <circle cx="50" cy="29" r="10.5" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
      <path d="M60 46 L68 43" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
      {renderLeftArm()}
    </svg>
  );
};

interface RoadSignsPageProps {
  onOpenReport?: () => void;
}

export const RoadSignsPage: React.FC<RoadSignsPageProps> = ({ onOpenReport }) => {
  const { language } = useApp();
  const [filter, setFilter] = useState<'all' | RoadSignCategory>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return ROAD_SIGNS;
    return ROAD_SIGNS.filter((s) => s.category === filter);
  }, [filter]);

  const categories: Array<{ id: 'all' | RoadSignCategory; label: Record<string, string> }> = [
    { id: 'all', label: { en: 'All Signs (18)', ta: 'அனைத்து குறியீடுகள் (18)', hi: 'सभी चिह्न (18)', ml: 'എല്ലാ ചിഹ്നങ്ങളും (18)', kn: 'ಎಲ್ಲಾ ಚಿಹ್ನೆಗಳು (18)', te: 'అన్ని గుర్తులు (18)' } },
    { id: 'mandatory', label: { en: 'Mandatory (Circles)', ta: 'கட்டாய (வட்டம்)', hi: 'अनिवार्य (गोला)', ml: 'നിർബന്ധിത (വൃത്തം)', kn: 'ಕಡ್ಡಾಯ (ವೃತ್ತ)', te: 'తప్పనిసరి (వృత్తం)' } },
    { id: 'cautionary', label: { en: 'Cautionary (Triangles)', ta: 'எச்சரிக்கை (முக்கோணம்)', hi: 'चेतावनी (त्रिभुज)', ml: 'മുന്നറിയിപ്പ് (ത്രികോണം)', kn: 'ಎಚ್ಚರಿಕೆ (ತ್ರಿಕೋನ)', te: 'హెచ్చరిక (త్రిభుజం)' } },
    { id: 'informatory', label: { en: 'Informatory (Blue/Green)', ta: 'தகவல் (நீலம்)', hi: 'सूचना (नीला)', ml: 'വിവരം (നീല)', kn: 'ಮಾಹಿತಿ (ನೀಲಿ)', te: 'సమాచారం (నీలం)' } },
  ];

  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white tracking-tight">
            {t(
              {
                en: 'Indian Road Signs & Biker Group Signals',
                ta: 'இந்திய சாலைக் குறியீடுகள் & பைக் குழு சைகைகள்',
                hi: 'भारतीय सड़क चिह्न और बाइकर ग्रुप संकेत',
                ml: 'ഇന്ത്യൻ റോഡ് ചിഹ്നങ്ങളും ബൈക്കർ ഗ്രൂപ്പ് സിഗ്നലുകളും',
                kn: 'ಭಾರತೀಯ ರಸ್ತೆ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಬೈಕರ್ ಗುಂಪು ಸಂಜ್ಞೆಗಳು',
                te: 'భారతీయ రోడ్డు గుర్తులు & బైకర్ గ్రూప్ సంజ్ఞలు',
              },
              language
            )}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Visual reference following Indian Roads Congress (IRC) standards.
          </p>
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIKER_GROUP_SIGNALS.map((sig) => (
            <article
              key={sig.id}
              className="group bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-4 flex items-start gap-3.5 shadow-sm"
            >
              <BikerPoseSvg pose={sig.pose} />
              <div className="space-y-1 min-w-0">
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
