import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';
import { LinkedInIcon } from '../ui/LinkedInIcon';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';
import { SITE_CONFIG } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  const { language } = useApp();

  const mailHref = `mailto:${SITE_CONFIG.reportEmail}?subject=${encodeURIComponent(
    'Road Sense India — Issue / Correction Report'
  )}`;

  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-white/70 dark:bg-[#0D0F13] mt-16">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs sm:text-sm text-stone-600 dark:text-stone-400">
        <div className="flex items-center justify-center sm:justify-start gap-2 font-semibold text-stone-800 dark:text-stone-200">
          <ShieldCheck className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0" />
          <span>
            {t(UI_STRINGS.brandName, language)} — By {SITE_CONFIG.creatorName}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2">
          <span className="text-stone-500 dark:text-stone-400 font-medium">
            {t(UI_STRINGS.leftHandNotice, language)}
          </span>
          <a
            href={SITE_CONFIG.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-[#0A66C2] dark:hover:text-sky-400 transition-colors"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={mailHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:text-[#0D6E46] dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>
              {t(
                {
                  en: 'Report issue or wrong info',
                  ta: 'தவறான தகவலைப் புகாரளி',
                  hi: 'गलती या समस्या रिपोर्ट करें',
                  ml: 'തെറ്റ് റിപ്പോർട്ട് ചെയ്യുക',
                  kn: 'ತಪ್ಪು ವರದಿ ಮಾಡಿ',
                  te: 'తప్పు సమాచారం నివేదించండి',
                },
                language
              )}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
