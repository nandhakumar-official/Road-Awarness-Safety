import React from 'react';
import { ArrowRight, Camera, FileWarning, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';

interface RoadReportBannerProps {
  onOpenReport: () => void;
}

export const RoadReportBanner: React.FC<RoadReportBannerProps> = ({
  onOpenReport,
}) => {
  const { language } = useApp();

  return (
    <section
      aria-labelledby="road-report-banner-heading"
      className="rounded-2xl bg-gradient-to-br from-amber-500/10 via-white to-emerald-500/10 dark:from-amber-500/10 dark:via-[#181B22] dark:to-emerald-500/10 border border-amber-300/60 dark:border-amber-500/30 p-5 sm:p-7 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/30 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>
              {t(
                {
                  en: 'Citizen Road Tax Rights • Report With Proof',
                  ta: 'சாலை வரி செலுத்தும் உரிமை • ஆதாரத்துடன் புகார்',
                  hi: 'रोड टैक्स नागरिक अधिकार • सबूत के साथ शिकायत',
                  ml: 'റോഡ് നികുതി പൗരാവകാശം • തെളിവോടെ പരാതി',
                  kn: 'ರಸ್ತೆ ತೆರಿಗೆ ನಾಗರಿಕ ಹಕ್ಕು • ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ದೂರು',
                  te: 'రోడ్డు పన్ను పౌర హక్కు • ఆధారాలతో ఫిర్యాదు',
                },
                language
              )}
            </span>
          </div>

          <h2
            id="road-report-banner-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: 'Spot a Missing Road Divider or Signalless Crossroad? Raise a Complaint With Proof',
                ta: 'சாலைத் தடுப்பான் அல்லது சிக்னல் இல்லாத ஆபத்தான சந்திப்பைக் கண்டீர்களா? ஆதாரத்துடன் புகார் செய்யுங்கள்',
                hi: 'क्या कहीं रोड डिवाइडर या चौराहे पर सिग्नल की कमी से दुर्घटना का खतरा है? सबूत के साथ शिकायत दर्ज करें',
                ml: 'ഡിവൈഡറോ സിഗ്നലോ ഇല്ലാത്ത അപകടകരമായ കവലകൾ ശ്രദ്ധയിൽപ്പെട്ടോ? തെളിവോടെ പരാതി നൽകൂ',
                kn: 'ರಸ್ತೆ ಡಿವೈಡರ್ ಅಥವಾ ಸಿಗ್ನಲ್ ಇಲ್ಲದ ಅಪಾಯಕಾರಿ ಜಂಕ್ಷನ್ ಕಂಡಿರಾ? ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ದೂರು ನೀಡಿ',
                te: 'డివైడర్ లేదా సిగ్ನల్ లేని ప్రమాదకర కూడలిని చూశారా? ఆధారాలతో ఫిర్యాదు చేయండి',
              },
              language
            )}
          </h2>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {t(
              {
                en: 'You pay Road Tax, Fuel Cess, and Tolls for safe roads. Find the exact authority (Traffic Police, Municipal Corp, State PWD/DRSC, or NHAI 1033), attach photos & GPS pin, and generate a ready-to-send official complaint draft.',
                ta: 'நீங்கள் செலுத்தும் சாலை வரிக்குப் பாதுகாப்பான சாலைகள் உங்கள் உரிமை. சரியான அதிகாரியைக் கண்டறிந்து, புகைப்படம் & GPS ஆதாரத்துடன் புகார் கடிதத்தை உடனே உருவாக்குங்கள்.',
                hi: 'आप सुरक्षित सड़कों के लिए रोड टैक्स और टोल चुकाते हैं। सही विभाग (ट्रैफ़िक पुलिस, नगर निगम, PWD या NHAI 1033) खोजें और फ़ोटो व GPS प्रमाण के साथ औपचारिक शिकायत तैयार करें।',
                ml: 'സുരക്ഷിതമായ റോഡുകൾക്കായി നിങ്ങൾ റോഡ് നികുതി അടയ്ക്കുന്നു. ശരിയായ അധികാരിയെ കണ്ടെത്തി ഫോട്ടോയും GPS ലൊക്കേഷനും സഹിതം പരാതി തയ്യാറാക്കൂ.',
                kn: 'ಸುರಕ್ಷಿತ ರಸ್ತೆಗಳಿಗಾಗಿ ನೀವು ರಸ್ತೆ ತೆರಿಗೆ ಪಾವತಿಸುತ್ತೀರಿ. ಸರಿಯಾದ ಇಲಾಖೆಯನ್ನು ಹುಡುಕಿ, ಫೋಟೋ ಮತ್ತು GPS ಪಿನ್ ಜೊತೆ ದೂರು ಪತ್ರವನ್ನು ತಯಾರಿಸಿ.',
                te: 'సురಕ್ಷಿತ రోడ్ల కోసం మీరు రోడ్డు పన్ను చెల్లిస్తున్నారు. సరైన అధికారిని గుర్తించి, ఫొటోలు & GPS పిన్‌తో అధికారిక ఫిర్యాదును రూపొందించండి.',
              },
              language
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D6E46] hover:bg-[#0B5A39] text-white font-bold text-sm transition-colors shadow-sm"
          >
            <FileWarning className="w-4 h-4 shrink-0" />
            <span>
              {t(
                {
                  en: 'Where & How to Report',
                  ta: 'எங்கே & எப்படி புகாரளிப்பது',
                  hi: 'कहाँ और कैसे शिकायत करें',
                  ml: 'എവിടെ, എങ്ങനെ പരാതിപ്പെടാം',
                  kn: 'ಎಲ್ಲಿ ಮತ್ತು ಹೇಗೆ ದೂರು ನೀಡುವುದು',
                  te: 'ఎక్కడ & ఎలా ఫిర్యాదు చేయాలి',
                },
                language
              )}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
            <Camera className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>
              {t(
                {
                  en: 'Includes Proof Checklist & Draft Generator',
                  ta: 'ஆதாரப் பட்டியல் & புகார் கடித உருவாக்கி',
                  hi: 'सबूत चेकलिस्ट और शिकायत ड्राफ़्ट टूल शामिल',
                  ml: 'തെളിവ് ചെക്ക്‌ലിസ്റ്റും പരാതി ഡ്രാഫ്റ്റും ലഭ്യമാണ്',
                  kn: 'ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿ ಮತ್ತು ದೂರು ಡ್ರಾಫ್ಟ್ ಒಳಗೊಂಡಿದೆ',
                  te: 'ఆధారాల జాబితా & ఫిర్యాదు డ్రాఫ్ట్ టూల్ ఉంది',
                },
                language
              )}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
