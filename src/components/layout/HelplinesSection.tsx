import React, { useState } from 'react';
import { MapPin, PhoneCall } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';
import {
  HelplineItem,
  INDIA_HELPLINES,
  STATE_WISE_HELPLINES,
} from '../../data/helplines';
import { SelectMenu } from '../ui/SelectMenu';

const TONE_BADGE: Record<HelplineItem['tone'], string> = {
  red: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  emerald:
    'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
  amber:
    'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
  sky: 'bg-sky-50 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-500/30',
};

export const HelplinesSection: React.FC = () => {
  const { language } = useApp();
  const [selectedStateId, setSelectedStateId] = useState<string>('all-india');

  const activeState =
    STATE_WISE_HELPLINES.find((s) => s.id === selectedStateId) ||
    STATE_WISE_HELPLINES[0];

  const displayedHelplines: HelplineItem[] = [
    ...activeState.localHelplines,
    ...INDIA_HELPLINES,
  ];

  const stateOptions = STATE_WISE_HELPLINES.map((st) => ({
    value: st.id,
    label: t(st.name, language),
    sublabel:
      st.localHelplines.length > 0
        ? `+${st.localHelplines.length} state number(s)`
        : 'National Toll-Free',
  }));

  return (
    <section
      aria-labelledby="helplines-heading"
      className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-5 sm:p-7 shadow-sm space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2
            id="helplines-heading"
            className="text-lg sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: 'Emergency & State-Wise Traffic Helplines',
                ta: 'அவசர & மாநில வாரியான போக்குவரத்து உதவி எண்கள்',
                hi: 'आपातकालीन और राज्यवार ट्रैफ़िक हेल्पलाइन नंबर',
                ml: 'എമർജൻസി & സംസ്ഥാനതല ട്രാഫിക് ഹെൽപ്പ്‌ലൈൻ',
                kn: 'ತುರ್ತು ಮತ್ತು ರಾಜ್ಯವಾರು ಸಂಚಾರ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು',
                te: 'అత్యవసర & రాష్ట్రాల వారీ ట్రాఫిక్ హెల్ప్‌లైన్ నంబర్లు',
              },
              language
            )}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
            {t(
              {
                en: 'Tap any number to call directly. 112 and 1033 work across every state in India.',
                ta: 'நேரடியாக அழைக்க எண்ணைத் தொடவும். 112 மற்றும் 1033 இந்தியா முழுவதும் செயல்படும்.',
                hi: 'सीधे कॉल करने के लिए नंबर पर टैप करें। 112 और 1033 पूरे भारत में काम करते हैं।',
                ml: 'നേരിട്ട് വിളിക്കാൻ നമ്പറിൽ ടാപ്പ് ചെയ്യുക. 112, 1033 ഇന്ത്യയിലുടനീളം ലഭ്യമാണ്.',
                kn: 'ನೇರವಾಗಿ ಕರೆ ಮಾಡಲು ಸಂಖ್ಯೆಯನ್ನು ಒತ್ತಿರಿ. 112 ಮತ್ತು 1033 ಭಾರತದಾದ್ಯಂತ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.',
                te: 'నేరుగా కాల్ చేయడానికి నంబర్‌పై నొక్కండి. 112 మరియు 1033 భారతదేశమంతటా పనిచేస్తాయి.',
              },
              language
            )}
          </p>
        </div>

        <SelectMenu
          value={selectedStateId}
          options={stateOptions}
          onChange={setSelectedStateId}
          ariaLabel="Select Indian State or Union Territory"
          headerTitle="State / Region"
          mobileAlign="left"
          fullWidthOnMobile
          menuWidthClass="w-64"
          icon={<MapPin className="w-3.5 h-3.5 text-[#0D6E46] dark:text-emerald-400 shrink-0" />}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {displayedHelplines.map((item, idx) => (
          <a
            key={`${activeState.id}-${item.number}-${idx}`}
            href={`tel:${item.number.replace(/[^+\d]/g, '')}`}
            className="rounded-xl bg-stone-50/80 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 p-4 transition-colors flex items-start justify-between gap-3 group"
          >
            <div className="space-y-1 min-w-0">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-md border font-mono text-base sm:text-lg font-bold tabular-nums ${TONE_BADGE[item.tone]}`}
              >
                {item.number}
              </span>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 pt-0.5">
                {t(item.title, language)}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {t(item.description, language)}
              </p>
            </div>
            <span className="p-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 group-hover:text-[#0D6E46] dark:group-hover:text-emerald-400 shrink-0 transition-colors">
              <PhoneCall className="w-4 h-4" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};
