import React, { useMemo, useState } from 'react';
import { Bike, Car, Check, ClipboardCheck, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';
import {
  PRE_TRIP_CHECKLIST,
  PreTripVehicleMode,
} from '../../data/preTripChecklist';

export const PreTripChecklistSection: React.FC = () => {
  const { language } = useApp();
  const [vehicleMode, setVehicleMode] = useState<PreTripVehicleMode>('bike');
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(
    () => PRE_TRIP_CHECKLIST.filter((item) => item.vehicles.includes(vehicleMode)),
    [vehicleMode]
  );

  const completedCount = visibleItems.filter(
    (item) => checked[`${vehicleMode}:${item.id}`]
  ).length;
  const allReady =
    visibleItems.length > 0 && completedCount === visibleItems.length;

  const toggleItem = (id: string) => {
    const key = `${vehicleMode}:${id}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetCurrent = () => {
    setChecked((prev) => {
      const next = { ...prev };
      for (const item of visibleItems) {
        delete next[`${vehicleMode}:${item.id}`];
      }
      return next;
    });
  };

  return (
    <section
      aria-labelledby="pre-trip-heading"
      className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-5 sm:p-7 shadow-sm space-y-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
            <ClipboardCheck className="w-4 h-4" />
            <span>
              {t(
                {
                  en: '60-Second Safety Check Before You Start',
                  ta: 'பயணம் தொடங்கும் முன் 60-வினாடி பாதுகாப்புச் சரிபார்ப்பு',
                  hi: 'यात्रा शुरू करने से पहले 60-सेकंड सुरक्षा जाँच',
                  ml: 'യാത്ര തുടങ്ങുന്നതിന് മുമ്പ് 60-സെക്കൻഡ് സുരക്ഷാ പരിശോധന',
                  kn: 'ಪ್ರಯಾಣಕ್ಕೆ ಮುನ್ನ 60-ಸೆಕೆಂಡ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ',
                  te: 'ప్రయాణం ముందు 60-సెకన్ల భద్రతా తనిఖీ',
                },
                language
              )}
            </span>
          </div>
          <h2
            id="pre-trip-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: 'Pre-Trip Vehicle Safety Checklist',
                ta: 'பயணத்திற்கு முந்தைய வாகனப் பாதுகாப்புப் பட்டியல்',
                hi: 'प्री-ट्रिप वाहन सुरक्षा चेकलिस्ट',
                ml: 'പ്രീ-ട്രിപ്പ് വാഹന സുരക്ഷാ ചെക്ക്‌ലിസ്റ്റ്',
                kn: 'ಪ್ರಯಾಣದ ಮುಂಚಿನ ವಾಹನ ಸುರಕ್ಷತಾ ಪಟ್ಟಿ',
                te: 'ప్రీ-ట్రిప్ వాహన భద్రతా చెక్‌లిస్ట్',
              },
              language
            )}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Choose vehicle type for pre-trip check"
            className="inline-flex rounded-lg bg-stone-100 dark:bg-[#111317] p-1 border border-stone-200 dark:border-stone-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={vehicleMode === 'bike'}
              onClick={() => setVehicleMode('bike')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                vehicleMode === 'bike'
                  ? 'bg-[#0D6E46] text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Bike className="w-3.5 h-3.5" />
              <span>
                {t(
                  {
                    en: 'Bike / Scooter',
                    ta: 'பைக் / ஸ்கூட்டர்',
                    hi: 'बाइक / स्कूटर',
                    ml: 'ബൈക്ക് / സ്കൂട്ടർ',
                    kn: 'ಬೈಕ್ / ಸ್ಕೂಟರ್',
                    te: 'బైక్ / స్కూటర్',
                  },
                  language
                )}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vehicleMode === 'car'}
              onClick={() => setVehicleMode('car')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                vehicleMode === 'car'
                  ? 'bg-[#0D6E46] text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>
                {t(
                  {
                    en: 'Car / SUV',
                    ta: 'கார் / SUV',
                    hi: 'कार / SUV',
                    ml: 'കാർ / SUV',
                    kn: 'ಕಾರ್ / SUV',
                    te: 'కారు / SUV',
                  },
                  language
                )}
              </span>
            </button>
          </div>

          <span
            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold tabular-nums border ${
              allReady
                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400/60 text-emerald-800 dark:text-emerald-300'
                : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
            }`}
          >
            {completedCount}/{visibleItems.length}
          </span>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetCurrent}
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const isChecked = Boolean(checked[`${vehicleMode}:${item.id}`]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`rounded-xl p-4 text-left border transition-all flex items-start gap-3 ${
                isChecked
                  ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-400/70 dark:border-emerald-500/40'
                  : 'bg-stone-50 dark:bg-[#111317] border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isChecked
                    ? 'bg-[#0D6E46] border-[#0D6E46] text-white'
                    : 'border-stone-400 dark:border-stone-600 bg-white dark:bg-stone-900'
                }`}
              >
                {isChecked && <Check className="w-3.5 h-3.5" />}
              </span>
              <div className="space-y-1 min-w-0">
                <span className="block text-sm font-bold text-stone-900 dark:text-white leading-snug">
                  {t(item.title, language)}
                </span>
                <span className="block text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(item.detail, language)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
