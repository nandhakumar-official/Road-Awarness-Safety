import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { LinkedInIcon } from '../ui/LinkedInIcon';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';
import { SITE_CONFIG } from '../../data/siteConfig';

export const AboutSection: React.FC = () => {
  const { language } = useApp();

  const mailHref = `mailto:${SITE_CONFIG.reportEmail}?subject=${encodeURIComponent(
    'Road Sense India — Feedback / Wrong Information Report'
  )}`;

  const heading = {
    en: 'Why I Built Road Sense India',
    ta: 'நான் ஏன் Road Sense India-வை உருவாக்கினேன்',
    hi: 'मैंने रोड सेंस इंडिया क्यों बनाया',
    ml: 'ഞാൻ എന്തിനാണ് റോഡ് സെൻസ് ഇന്ത്യ നിർമ്മിച്ചത്',
    kn: 'ನಾನು ರೋಡ್ ಸೆನ್ಸ್ ಇಂಡಿಯಾವನ್ನು ಏಕೆ ನಿರ್ಮಿಸಿದೆ',
    te: 'నేను రోడ్ సెన్స్ ఇండియాను ఎందుకు రూపొందించాను',
  };

  const quote = {
    en: '“Everybody needs to know road sense in an easy way.”',
    ta: '“ஒவ்வொருவரும் சாலை உணர்வை எளிமையான முறையில் கற்றுக்கொள்ள வேண்டும்.”',
    hi: '“हर किसी को सड़क की समझ आसान तरीके से सीखने की ज़रूरत है।”',
    ml: '“എല്ലാവർക്കും റോഡ് നിയമങ്ങൾ എളുപ്പത്തിൽ മനസ്സിലാക്കാൻ കഴിയണം.”',
    kn: '“ಪ್ರತಿಯೊಬ್ಬರೂ ರಸ್ತೆ ಜ್ಞಾನವನ್ನು ಸುಲಭವಾಗಿ ತಿಳಿದುಕೊಳ್ಳಬೇಕು.”',
    te: '“ప్రతి ఒక్కరూ రోడ్డు అవగాహనను సులభమైన రీతిలో తెలుసుకోవాలి.”',
  };

  const story = {
    en: 'Traffic rulebooks are often long and hard to picture in real life. Every day on Indian roads we face tricky moments — slow construction lanes near theatre or hotel gates, vehicles turning without early indicators, wrong-side shortcuts, or steep hill curves. I built this project so anyone — students, bike riders, car drivers, and families — can see both the right way and the wrong way in minutes, in their own language, and build safer habits together.',
    ta: 'போக்குவரத்து விதிப் புத்தகங்கள் படிப்பதற்குக் கடினமாக இருக்கலாம். தினமும் இந்திய சாலைகளில் நாம் சந்திக்கும் சாலைப் பணி, தியேட்டர்/ஹோட்டல் கேட் வெளியேற்றம், திடீர் திருப்பங்கள் மற்றும் மலைப்பாதை வளைவுகளை அனைவரும் எளிதாகப் புரிந்துகொள்ளவே இந்தத் தளத்தை உருவாக்கினேன்.',
    hi: 'किताबी यातायात नियम कई बार असल सड़क पर समझना कठिन होता है। निर्माण क्षेत्र के पास धीमी लेन, थिएटर/होटल गेट से निकलते वाहन, अचानक मोड़ या पहाड़ी रास्ते — मैंने यह प्रोजेक्ट इसलिए बनाया ताकि कोई भी व्यक्ति अपनी भाषा में सही और गलत तरीका देखकर कुछ मिनटों में सुरक्षित ड्राइविंग सीख सके।',
    ml: 'ദൈനംദിന ഇന്ത്യൻ റോഡുകളിലെ സാഹചര്യങ്ങൾ — റോഡ് നിർമ്മാണം, ഗേറ്റ് എക്സിറ്റുകൾ, വളവുകൾ — എല്ലാവർക്കും സ്വന്തം ഭാഷയിൽ എളുപ്പത്തിൽ കണ്ടു മനസ്സിലാക്കാനാണ് ഞാൻ ഈ വെബ്സൈറ്റ് നിർമ്മിച്ചത്.',
    kn: 'ದೈನಂದಿನ ಭಾರತೀಯ ರಸ್ತೆ ಸನ್ನಿವೇಶಗಳಾದ ಕಾಮಗಾರಿ, ಗೇಟ್ ಪ್ರವೇಶ, ತಿರುವುಗಳು ಮತ್ತು ಹೆದ್ದಾರಿ ನಿಯಮಗಳನ್ನು ಎಲ್ಲರೂ ತಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಸುಲಭವಾಗಿ ಕಲಿಯಬೇಕೆಂದು ನಾನು ಈ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಿಸಿದೆ.',
    te: 'రోజువారీ భారతీయ రోడ్డు పరిస్థితులు — రోడ్డు నిర్మాణం, గేట్ నిష్క్రమణలు, మలుపులు మరియు హైవే నియమాలు — అందరూ తమ స్వంత భాషలో సులభంగా చూసి నేర్చుకోవాలనే ఉద్దేశ్యంతో నేను ఈ వెబ్‌ಸైట్‌ను రూపొందించాను.',
  };

  return (
    <section
      aria-labelledby="about-heading"
      className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-stone-900 dark:bg-emerald-600 text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
              N
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Built by <span className="text-stone-900 dark:text-white font-bold">{SITE_CONFIG.creatorName}</span>
              </p>
              <h2
                id="about-heading"
                className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
              >
                {t(heading, language)}
              </h2>
            </div>
          </div>

          <p className="border-l-4 border-[#0D6E46] dark:border-emerald-500 pl-4 py-0.5 text-base sm:text-lg font-semibold text-stone-800 dark:text-emerald-300">
            {t(quote, language)}
          </p>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            {t(story, language)}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <LinkedInIcon className="w-4 h-4 shrink-0" />
              <span>LinkedIn — {SITE_CONFIG.creatorName}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>

        {/* Direct Email Box (no popup modal) */}
        <div className="md:w-72 shrink-0 rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-4 space-y-2.5">
          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
            {t(
              {
                en: 'Spot an issue or wrong info?',
                ta: 'தவறான தகவல் அல்லது பிழை உள்ளதா?',
                hi: 'कोई गलती या गलत जानकारी दिखी?',
                ml: 'തെറ്റായ വിവരമോ പ്രശ്നമോ കണ്ടോ?',
                kn: 'ತಪ್ಪು ಮಾಹಿತಿ ಅಥವಾ ಸಮಸ್ಯೆ ಕಂಡುಬಂದಿದೆಯೇ?',
                te: 'తప్పు సమాచారం లేదా సమస్య కనిపించిందా?',
              },
              language
            )}
          </h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            {t(
              {
                en: 'Send corrections, broken animations, or new scenario ideas directly by email:',
                ta: 'திருத்தங்கள் அல்லது புதிய காட்சிப் பரிந்துரைகளை நேரடியாக மின்னஞ்சலில் அனுப்புங்கள்:',
                hi: 'सुधार या नए सुझाव सीधे ईमेल पर भेजें:',
                ml: 'തിരുത്തലുകളും നിർദ്ദേശങ്ങളും നേരിട്ട് ഇമെയിൽ ചെയ്യുക:',
                kn: 'ತಿದ್ದುಪಡಿ ಅಥವಾ ಸಲಹೆಗಳನ್ನು ನೇರವಾಗಿ ಇಮೇಲ್ ಮಾಡಿ:',
                te: 'సవరణలు లేదా కొత్త సూచనలను నేరుగా ఈమెయిల్ చేయండి:',
              },
              language
            )}
          </p>
          <a
            href={mailHref}
            className="inline-flex items-center gap-2 w-full justify-center px-3.5 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white text-xs font-bold transition-colors"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{SITE_CONFIG.reportEmail}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
