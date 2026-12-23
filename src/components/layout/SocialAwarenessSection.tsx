import React from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';
import { LocalizedText } from '../../types/scenario';

interface AwarenessItem {
  id: string;
  tag: string;
  accentClass: string;
  title: LocalizedText;
  body: LocalizedText;
}

const AWARENESS_ITEMS: AwarenessItem[] = [
  {
    id: 'good-samaritan',
    tag: '01',
    accentClass: 'border-l-[#0D6E46] dark:border-l-emerald-500',
    title: {
      en: 'Good Samaritan Law (Sec. 134A)',
      ta: 'நல்ல சமாரியன் சட்டம் (பிரிவு 134A)',
      hi: 'गुड समैरिटन कानून (धारा 134A)',
      ml: 'ഗുഡ് സമരിറ്റൻ നിയമം (സെക്ഷൻ 134A)',
      kn: 'ಗುಡ್ ಸಮರಿಟನ್ ಕಾಯ್ದೆ (ಸೆಕ್ಷನ್ 134A)',
      te: 'గుడ్ సమరిటన్ చట్టం (సెక్షన్ 134A)',
    },
    body: {
      en: 'You have full legal protection when helping an accident victim in India. Call 112 or 108 immediately during the Golden Hour.',
      ta: 'விபத்தில் சிக்கியவர்களுக்கு உதவும்போது உங்களுக்கு முழு சட்டப் பாதுகாப்பு உள்ளது. உடனே 112 அல்லது 108-க்கு அழைத்து உதவுங்கள்.',
      hi: 'सड़क दुर्घटना पीड़ित की मदद करने पर आपको पूरा कानूनी संरक्षण मिलता है। गोल्डन ऑवर में 112 या 108 पर कॉल करें।',
      ml: 'അപകടത്തിൽപ്പെട്ടവരെ സഹായിക്കുന്നവർക്ക് നിയമപരമായ സംരക്ഷണമുണ്ട്. ഉടൻ 112 അല്ലെങ്കിൽ 108 വിളിക്കുക.',
      kn: 'ಅಪಘಾತಕ್ಕೊಳಗಾದವರಿಗೆ ಸಹಾಯ ಮಾಡುವವರಿಗೆ ಸಂಪೂರ್ಣ ಕಾನೂನು ರಕ್ಷಣೆ ಇದೆ. ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      te: 'ప్రమాద బాధితులకు సహాయం చేసేవారికి పూర్తి చట్టపరమైన రక్షణ ఉంటుంది. వెంటనే 112 లేదా 108 కు కాల్ చేయండి.',
    },
  },
  {
    id: 'ambulance',
    tag: '02',
    accentClass: 'border-l-rose-600 dark:border-l-rose-500',
    title: {
      en: 'Give Way to Every Ambulance',
      ta: 'ஒவ்வொரு ஆம்புலன்ஸுக்கும் வழிவிடுங்கள்',
      hi: 'हर एम्बुलेंस को तुरंत रास्ता दें',
      ml: 'ഓരോ ആംബുലൻസിനും വഴിയൊരുക്കുക',
      kn: 'ಪ್ರತಿ ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೂ ದಾರಿ ಬಿಡಿ',
      te: 'ప్రతి అంబులెన్స్‌కు వెంటనే దారి ఇవ్వండి',
    },
    body: {
      en: 'When you hear a siren, signal left, pull calmly toward the edge, and never race behind the ambulance to beat traffic.',
      ta: 'சைரன் கேட்டவுடன் இடது இண்டிகேட்டர் போட்டு ஓரமாக ஒதுங்குங்கள்; ஆம்புலன்ஸுக்குப் பின்னால் துரத்திச் செல்லாதீர்கள்.',
      hi: 'सायरन सुनते ही बायाँ इंडिकेटर देकर किनारे हटें और कभी एम्बुलेंस के पीछे न दौड़ें।',
      ml: 'സൈറൺ കേൾക്കുമ്പോൾ ഇടത്തേക്ക് ഒതുങ്ങുക; ആംബുലൻസിന് പിന്നാലെ പോകരുത്.',
      kn: 'ಸೈರನ್ ಕೇಳಿದಾಗ ಎಡಕ್ಕೆ ಸರಿದು ನಿಲ್ಲಿ ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಹಿಂದೆ ಓಡಬೇಡಿ.',
      te: 'సైరన్ వినగానే ఎడమకు తప్పుకొని ఆగండి మరియు అంబులెన్స్ వెనుకే వెళ్ళకండి.',
    },
  },
  {
    id: 'helmets-seatbelts',
    tag: '03',
    accentClass: 'border-l-sky-600 dark:border-l-sky-500',
    title: {
      en: 'Helmets & Seatbelts for Everyone',
      ta: 'அனைவருக்கும் ஹெல்மெட் & சீட்பெல்ட்',
      hi: 'सभी के लिए हेलमेट और सीटबेल्ट',
      ml: 'എല്ലാവർക്കും ഹെൽമെറ്റും സീറ്റ്ബെൽറ്റും',
      kn: 'ಎಲ್ಲರಿಗೂ ಹೆಲ್ಮೆಟ್ ಮತ್ತು ಸೀಟ್‌ಬೆಲ್ಟ್',
      te: 'అందరికీ హెల్మెట్ & సీట్‌బెల్ట్',
    },
    body: {
      en: 'Both rider and pillion need strapped BIS helmets; back-seat passengers need seatbelts just as much as the driver.',
      ta: 'இருசக்கர வாகனத்தில் இருவரும் ஹெல்மெட் அணிய வேண்டும்; காரில் பின் இருக்கையிலும் சீட்பெல்ட் அவசியம்.',
      hi: 'दोपहिया पर दोनों सवार हेलमेट पहनें और कार की पिछली सीट पर भी सीटबेल्ट जरूर लगाएँ।',
      ml: 'ബൈക്കിൽ ഇരുവരും ഹെൽമെറ്റും കാറിൽ പിൻസീറ്റിലും സീറ്റ്ബെൽറ്റും ധരിക്കുക.',
      kn: 'ಬೈಕ್‌ನಲ್ಲಿ ಇಬ್ಬರೂ ಹೆಲ್ಮೆಟ್ ಮತ್ತು ಕಾರಿನಲ್ಲಿ ಹಿಂದಿನ ಸೀಟಿನಲ್ಲೂ ಸೀಟ್‌ಬೆಲ್ಟ್ ಧರಿಸಿ.',
      te: 'బైక్‌పై ఇద్దరూ హెల్మెట్ మరియు కారులో వెనుక సీటులోనూ సీట్‌బెల్ట్ తప్పనిసరిగా వేసుకోండి.',
    },
  },
  {
    id: 'no-shortcuts',
    tag: '04',
    accentClass: 'border-l-amber-600 dark:border-l-amber-500',
    title: {
      en: 'Skip Wrong-Side Shortcuts',
      ta: 'எதிர்த்திசை குறுக்கு வழிகளைத் தவிருங்கள்',
      hi: 'रॉन्ग-साइड शॉर्टकट से बचें',
      ml: 'റോംഗ്-സൈഡ് എളുപ്പവഴികൾ ഒഴിവാക്കുക',
      kn: 'ರಾಂಗ್-ಸೈಡ್ ಶಾರ್ಟ್‌ಕಟ್ ಬೇಡ',
      te: 'రాంగ్-సైడ్ షార్ట్‌కట్‌లు వద్దు',
    },
    body: {
      en: 'Driving 2 minutes further to a safe U-turn protects lives. Respect zebra crossings, school zones, and cyclists.',
      ta: 'பாதுகாப்பான U-திருப்பத்திற்காக 2 நிமிடம் கூடுதலாகச் செல்வது உயிரைக் காக்கும். பாதசாரிகளுக்கும் மதிப்பளியுங்கள்.',
      hi: 'सुरक्षित यू-टर्न के लिए 2 मिनट आगे जाना जान बचाता है। ज़ेबरा क्रॉसिंग और साइकिल चालकों का सम्मान करें।',
      ml: 'സുരക്ഷിതമായ യു-ടേണിനായി 2 മിനിറ്റ് അധികം പോകുന്നത് ജീവൻ രക്ഷിക്കും.',
      kn: 'ಸುರಕ್ಷಿತ ಯು-ಟರ್ನ್‌ಗಾಗಿ 2 ನಿಮಿಷ ಮುಂದೆ ಹೋಗುವುದು ಪ್ರಾಣ ಉಳಿಸುತ್ತದೆ.',
      te: 'సురక్షిత యు-టర్న్ కోసం 2 నిమిషాలు ముందుకు వెళ్ళడం ప్రాణాలను కాపాడుతుంది.',
    },
  },
];

export const SocialAwarenessSection: React.FC = () => {
  const { language } = useApp();

  return (
    <section aria-labelledby="awareness-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="awareness-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: 'Everyday Road Sense for Social Awareness',
                ta: 'சமூக விழிப்புணர்வுக்கான தினசரி சாலைப் பழக்கங்கள்',
                hi: 'सामाजिक जागरूकता के लिए रोज़मर्रा की सड़क समझ',
                ml: 'സാമൂഹിക ബോധവൽക്കരണത്തിനായുള്ള റോഡ് ശീലങ്ങൾ',
                kn: 'ಸಾಮಾಜಿಕ ಜಾಗೃತಿಗಾಗಿ ದೈನಂದಿನ ರಸ್ತೆ ಅಭ್ಯಾಸಗಳು',
                te: 'సామాజిక అవగాహన కోసం రోజువారీ రోడ్డు అలవాట్లు',
              },
              language
            )}
          </h2>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {AWARENESS_ITEMS.map((item) => (
          <article
            key={item.id}
            className={`rounded-xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 border-l-4 ${item.accentClass} p-4 sm:p-5 space-y-1.5 shadow-sm`}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-stone-400 dark:text-stone-500">
                {item.tag}
              </span>
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                {t(item.title, language)}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {t(item.body, language)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
