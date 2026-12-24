import { LocalizedText } from '../types/scenario';

export type RoadSignCategory = 'mandatory' | 'cautionary' | 'informatory';

export interface RoadSignItem {
  id: string;
  category: RoadSignCategory;
  shape: 'octagon' | 'inv-triangle' | 'circle-red' | 'circle-blue' | 'triangle' | 'rect-blue';
  symbol:
    | 'stop'
    | 'give-way'
    | 'no-entry'
    | 'one-way'
    | 'no-u-turn'
    | 'no-overtaking'
    | 'speed-40'
    | 'no-horn'
    | 'no-parking'
    | 'keep-left'
    | 'school'
    | 'zebra'
    | 'bump'
    | 'curve'
    | 'men-at-work'
    | 'railway'
    | 'hospital'
    | 'fuel'
    | 'food'
    | 'tea'
    | 'rest-area'
    | 'first-aid';
  title: LocalizedText;
  meaning: LocalizedText;
}

export const ROAD_SIGNS: RoadSignItem[] = [
  {
    id: 'stop',
    category: 'mandatory',
    shape: 'octagon',
    symbol: 'stop',
    title: { en: 'STOP', ta: 'நில் (STOP)', hi: 'रुकें (STOP)', ml: 'നിൽക്കുക (STOP)', kn: 'ನಿಲ್ಲಿಸಿ (STOP)', te: 'ఆగండి (STOP)' },
    meaning: {
      en: 'Come to a complete stop behind the white line before entering the main road or junction.',
      ta: 'சந்தியில் நுழையும் முன் வெள்ளை கோட்டிற்குப் பின்னால் முழுமையாக நிறுத்தவும்.',
      hi: 'चौराहे में प्रवेश करने से पहले सफेद लाइन के पीछे पूरी तरह रुकें।',
      ml: 'ജംഗ്ഷനിൽ പ്രവേശിക്കുന്നതിന് മുമ്പ് വെള്ള വരയ്ക്ക് പിന്നിൽ പൂർണ്ണമായി നിർത്തുക.',
      kn: 'ಜಂಕ್ಷನ್ ಪ್ರವೇಶಿಸುವ ಮೊದಲು ಬಿಳಿ ಗೆರೆಯ ಹಿಂದೆ ಸಂಪೂರ್ಣವಾಗಿ ನಿಲ್ಲಿ.',
      te: 'కూడలిలోకి ప్రవేశించే ముందు తెల్ల గీత వెనుక పూర్తిగా ఆగండి.',
    },
  },
  {
    id: 'give-way',
    category: 'mandatory',
    shape: 'inv-triangle',
    symbol: 'give-way',
    title: { en: 'Give Way', ta: 'வழிவிடுங்கள்', hi: 'रास्ता दें', ml: 'വഴികൊടുക്കുക', kn: 'ದಾರಿ ಬಿಡಿ', te: 'దారి ఇవ్వండి' },
    meaning: {
      en: 'Slow down and yield priority to vehicles on the main road or roundabout.',
      ta: 'வேகம் குறைத்து பிரதான சாலை அல்லது ரவுண்டானா வாகனங்களுக்கு வழிவிடுங்கள்.',
      hi: 'धीमे हों और मुख्य सड़क या गोलचक्कर के वाहनों को पहले जाने दें।',
      ml: 'വേഗത കുറച്ച് പ്രധാന റോഡിലോ റൗണ്ട്എബൗട്ടിലോ ഉള്ള വാഹനങ്ങൾക്ക് വഴികൊടുക്കുക.',
      kn: 'ನಿಧಾನಗೊಳಿಸಿ ಮತ್ತು ಮುಖ್ಯ ರಸ್ತೆ ಅಥವಾ ವೃತ್ತದ ವಾಹನಗಳಿಗೆ ದಾರಿ ಬಿಡಿ.',
      te: 'వేగం తగ్గించి ప్రధాన రోడ్డు లేదా రౌండ్అబౌట్ వాహనాలకు దారి ఇవ్వండి.',
    },
  },
  {
    id: 'no-entry',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'no-entry',
    title: { en: 'No Entry', ta: 'நுழையத் தடை', hi: 'प्रवेश निषेध', ml: 'പ്രവേശനമില്ല', kn: 'ಪ್ರವೇಶ ನಿಷೇಧ', te: 'ప్రవేశం లేదు' },
    meaning: {
      en: 'Vehicles are strictly prohibited from entering from this direction.',
      ta: 'இந்தத் திசையில் இருந்து வாகனங்கள் நுழையக் கண்டிப்பாகத் தடை.',
      hi: 'इस दिशा से वाहनों का प्रवेश सख्त मना है।',
      ml: 'ഈ ദിശയിൽ നിന്ന് വാഹനങ്ങൾ പ്രവേശിക്കുന്നത് കർശനമായി നിരോധിച്ചിരിക്കുന്നു.',
      kn: 'ಈ ದಿಕ್ಕಿನಿಂದ ವಾಹನಗಳ ಪ್ರವೇಶವನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ನಿಷೇಧಿಸಲಾಗಿದೆ.',
      te: 'ఈ దిశ నుండి వాహనాలు ప్రవేశించడం ఖచ్చితంగా నిషేధించబడింది.',
    },
  },
  {
    id: 'one-way',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'one-way',
    title: { en: 'One Way (No Opposite Entry)', ta: 'ஒரு வழிப் பாதை', hi: 'एकतरफ़ा रास्ता (वन-वे)', ml: 'വൺ-വേ (ഒറ്റ ദിശ)', kn: 'ಏಕಮುಖ ಸಂಚಾರ', te: 'వన్-వే (ఒకే దారి)' },
    meaning: {
      en: 'Traffic moves in only one direction; never drive against the permitted arrow.',
      ta: 'போக்குவரத்து ஒரே திசையில் மட்டுமே செல்லும்; எதிர்த்திசையில் ஓட்டாதீர்கள்.',
      hi: 'यातायात केवल एक ही दिशा में चलता है; विपरीत दिशा में न जाएँ।',
      ml: 'ഗതാഗതം ഒരു ദിശയിലേക്ക് മാത്രമാണ്; എതിർദിശയിൽ ഓടിക്കരുത്.',
      kn: 'ಸಂಚಾರ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಚಲಿಸುತ್ತದೆ; ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಹೋಗಬೇಡಿ.',
      te: 'ట్రాఫిక్ ఒకే దిశలో వెళ్తుంది; వ్యతిరేక దిశలో నడపకండి.',
    },
  },
  {
    id: 'no-u-turn',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'no-u-turn',
    title: { en: 'No U-Turn', ta: 'U-திருப்பம் தடை', hi: 'यू-टर्न मना है', ml: 'യു-ടേൺ നിരോധിച്ചിരിക്കുന്നു', kn: 'ಯು-ಟರ್ನ್ ನಿಷೇಧ', te: 'యు-టర్న్ నిషేధం' },
    meaning: {
      en: 'Do not make a U-turn at this junction or median gap; continue to the next permitted turn.',
      ta: 'இங்கே U-திருப்பம் எடுக்காதீர்கள்; அடுத்த அனுமதிக்கப்பட்ட இடத்தில் திரும்பவும்.',
      hi: 'इस स्थान पर यू-टर्न न लें; अगले वैध कट तक जाएँ।',
      ml: 'ഇവിടെ യു-ടേൺ എടുക്കരുത്; അടുത്ത അനുവദിച്ച സ്ഥലത്തേക്ക് പോകുക.',
      kn: 'ಇಲ್ಲಿ ಯು-ಟರ್ನ್ ಮಾಡಬೇಡಿ; ಮುಂದಿನ ಅನುಮತಿಸಿದ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ.',
      te: 'ఇక్కడ యు-టర్న్ తీసుకోకండి; తదుపరి అనుమతించబడిన మలుపు వద్ద తిరగండి.',
    },
  },
  {
    id: 'no-overtaking',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'no-overtaking',
    title: { en: 'No Overtaking', ta: 'முந்தத் தடை', hi: 'ओवरटेक निषेध', ml: 'ഓവർടേക്കിംഗ് നിരോധനം', kn: 'ಓವರ್‌ಟೇಕ್ ನಿಷೇಧ', te: 'ఓవర్‌టేకింగ్ నిషేధం' },
    meaning: {
      en: 'Stay behind the vehicle ahead on narrow bridges, curves, or danger stretches.',
      ta: 'குறுகிய பாலங்கள் மற்றும் வளைவுகளில் முன்னால் உள்ள வாகனத்தை முந்தாதீர்கள்.',
      hi: 'सँकरे पुलों या मोड़ों पर आगे वाले वाहन को ओवरटेक न करें।',
      ml: 'ഇടുങ്ങിയ പാലങ്ങളിലും വളവുകളിലും മുന്നിലുള്ള വാഹനത്തെ മറികടക്കരുത്.',
      kn: 'ಕಿರಿದಾದ ಸೇತುವೆ ಮತ್ತು ತಿರುವುಗಳಲ್ಲಿ ಮುಂದಿನ ವಾಹನವನ್ನು ದಾಟಬೇಡಿ.',
      te: 'ఇరుకైన వంతెనలు మరియు మలుపులలో ముందున్న వాహనాన్ని దాటకండి.',
    },
  },
  {
    id: 'speed-40',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'speed-40',
    title: { en: 'Speed Limit (40 km/h)', ta: 'வேக வரம்பு (40 கி.மீ)', hi: 'गति सीमा (40 किमी/घंटा)', ml: 'വേഗപരിധി (40 km/h)', kn: 'ವೇಗ ಮಿತಿ (40 ಕಿ.ಮೀ)', te: 'వేగ పరిమితి (40 కి.మీ)' },
    meaning: {
      en: 'Maximum legal speed allowed on this stretch is 40 km/h.',
      ta: 'இந்தப் பகுதியில் அதிகபட்ச அனுமதிக்கப்பட்ட வேகம் மணிக்கு 40 கி.மீ.',
      hi: 'इस मार्ग पर अधिकतम अनुमत गति 40 किमी/घंटा है।',
      ml: 'ഈ ഭാഗത്ത് അനുവദനീയമായ പരമാവധി വേഗത 40 km/h ആണ്.',
      kn: 'ಈ ರಸ್ತೆಯಲ್ಲಿ ಗರಿಷ್ಠ ವೇಗ ಮಿತಿ ಗಂಟೆಗೆ 40 ಕಿ.ಮೀ.',
      te: 'ఈ రోడ్డుపై గరిష్ట వేగ పరిమితి గంటకు 40 కి.మీ.',
    },
  },
  {
    id: 'no-horn',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'no-horn',
    title: { en: 'Horn Prohibited', ta: 'ஹாரன் தடை', hi: 'हॉर्न बजाना मना है', ml: 'ഹോൺ നിരോധിച്ചിരിക്കുന്നു', kn: 'ಹಾರ್ನ್ ನಿಷೇಧ', te: 'హారన్ నిషేధం' },
    meaning: {
      en: 'Silent zone near hospitals, schools, and courts — keep horns off.',
      ta: 'மருத்துவமனை, பள்ளி மற்றும் நீதிமன்றம் அருகே ஹாரன் அடிக்கக் கூடாது.',
      hi: 'अस्पताल, स्कूल और न्यायालय के पास साइलेंट ज़ोन — हॉर्न न बजाएँ।',
      ml: 'ആശുപത്രി, സ്കൂൾ മേഖലകളിൽ ഹോൺ മുഴക്കരുത്.',
      kn: 'ಆಸ್ಪತ್ರೆ, ಶಾಲೆ ಮತ್ತು ನ್ಯಾಯಾಲಯಗಳ ಬಳಿ ಹಾರ್ನ್ ಮಾಡಬೇಡಿ.',
      te: 'ఆసుపత్రి, పాఠశాల మరియు కోర్టుల వద్ద హారన్ కొట్టకండి.',
    },
  },
  {
    id: 'no-parking',
    category: 'mandatory',
    shape: 'circle-red',
    symbol: 'no-parking',
    title: { en: 'No Parking', ta: 'பார்க்கிங் தடை', hi: 'पार्किंग निषेध', ml: 'നോ പാർക്കിംഗ്', kn: 'ನೋ ಪಾರ್ಕಿಂಗ್', te: 'నో పార్కింగ్' },
    meaning: {
      en: 'Do not leave your vehicle parked on this stretch; towing and fines apply.',
      ta: 'இந்தப் பகுதியில் வாகனத்தை நிறுத்திச் செல்லக் கூடாது.',
      hi: 'यहाँ वाहन पार्क न करें; क्रेन द्वारा उठाने और जुर्माने का प्रावधान है।',
      ml: 'ഇവിടെ വാഹനം പാർക്ക് ചെയ്യരുത്; പിഴ ഈടാക്കും.',
      kn: 'ಇಲ್ಲಿ ವಾಹನ ನಿಲ್ಲಿಸಬೇಡಿ; ದಂಡ ಮತ್ತು ಟೋಯಿಂಗ್ ಅನ್ವಯಿಸುತ್ತದೆ.',
      te: 'ఇక్కడ వాహనాన్ని పార్క్ చేయకండి; జరిమానా విధిస్తారు.',
    },
  },
  {
    id: 'keep-left',
    category: 'mandatory',
    shape: 'circle-blue',
    symbol: 'keep-left',
    title: { en: 'Compulsory Keep Left', ta: 'கட்டாயம் இடதுபுறம் செல்க', hi: 'अनिवार्य बाएँ चलें', ml: 'നിർബന്ധമായും ഇടത് വശം ചേരുക', kn: 'ಕಡ್ಡಾಯವಾಗಿ ಎಡಭಾಗದಲ್ಲಿ ಚಲಿಸಿ', te: 'తప్పనిసరిగా ఎడమవైపు వెళ్ళండి' },
    meaning: {
      en: 'Keep left of traffic islands, dividers, or road obstructions.',
      ta: 'சாலைத் தடுப்புகள் மற்றும் தீவுகளின் இடதுபுறமாக மட்டுமே செல்ல வேண்டும்.',
      hi: 'डिवाइडर, ट्रैफ़िक द्वीप या बाधा के बाईं ओर से ही चलें।',
      ml: 'ഡിവൈഡറുകൾക്കും തടസ്സങ്ങൾക്കും ഇടതുവശത്തുകൂടി മാത്രം പോകുക.',
      kn: 'ವಿಭಜಕ ಅಥವಾ ಅಡೆತಡೆಗಳ ಎಡಭಾಗದಿಂದಲೇ ಚಲಿಸಿ.',
      te: 'డివైడర్లు లేదా అడ్డంకుల ఎడమవైపు నుండే వెళ్ళండి.',
    },
  },
  {
    id: 'school',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'school',
    title: { en: 'School Ahead', ta: 'முன்னால் பள்ளி உள்ளது', hi: 'आगे स्कूल है', ml: 'മുന്നിൽ സ്കൂൾ', kn: 'ಮುಂದೆ ಶಾಲೆ ಇದೆ', te: 'ముందు పాఠశాల ఉంది' },
    meaning: {
      en: 'Slow down to 20–25 km/h and watch for children crossing.',
      ta: '20-25 கி.மீ வேகத்திற்குக் குறைத்து குழந்தைகளைக் கவனியுங்கள்.',
      hi: 'गति 20–25 किमी/घंटा करें और बच्चों पर नज़र रखें।',
      ml: 'വേഗത 20–25 km/h ആയി കുറച്ച് കുട്ടികളെ ശ്രദ്ധിക്കുക.',
      kn: 'ವೇಗವನ್ನು 20-25 ಕಿ.ಮೀಗೆ ತಗ್ಗಿಸಿ ಮಕ್ಕಳನ್ನು ಗಮನಿಸಿ.',
      te: 'వేగాన్ని 20-25 కి.మీకు తగ్గించి పిల్లలను గమనించండి.',
    },
  },
  {
    id: 'zebra',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'zebra',
    title: { en: 'Pedestrian Crossing Ahead', ta: 'பாதசாரி கடப்பு', hi: 'आगे पैदल क्रॉसिंग', ml: 'കാൽനട ക്രോസിംഗ്', kn: 'ಪಾದಚಾರಿ ಕ್ರಾಸಿಂಗ್', te: 'పాదచారుల క్రాసింగ్' },
    meaning: {
      en: 'Prepare to stop before the zebra stripes when people are waiting to cross.',
      ta: 'பாதசாரிகள் கடக்கும்போது ஜீப்ரா கோட்டிற்கு முன் நிறுத்தத் தயாராகுங்கள்.',
      hi: 'पैदल यात्रियों के पार करते समय ज़ेबरा क्रॉसिंग से पहले रुकने के लिए तैयार रहें।',
      ml: 'ആളുകൾ കടക്കുമ്പോൾ സീബ്രാ വരയ്ക്ക് മുമ്പ് നിർത്താൻ തയ്യാറാകുക.',
      kn: 'ಜನರು ದಾಟುವಾಗ ಜೀಬ್ರಾ ಗೆರೆಗಳ ಹಿಂದೆ ನಿಲ್ಲಲು ಸಿದ್ಧರಾಗಿ.',
      te: 'ప్రజలు దాటేటప్పుడు జీబ్రా గీతల ముందు ఆగడానికి సిద్ధంగా ఉండండి.',
    },
  },
  {
    id: 'bump',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'bump',
    title: { en: 'Speed Breaker / Rough Road', ta: 'வேகத்தடை உள்ளது', hi: 'आगे स्पीड ब्रेकर', ml: 'സ്പീഡ് ബ്രേക്കർ', kn: 'ಸ್ಪೀಡ್ ಬ್ರೇಕರ್', te: 'స్పీడ్ బ్రేకర్' },
    meaning: {
      en: 'Slow down smoothly before reaching the hump; never swerve around it.',
      ta: 'வேகத்தடைக்கு முன்பே மெதுவாக்குங்கள்; ஓரமாக வெட்டாதீர்கள்.',
      hi: 'स्पीड ब्रेकर से पहले ही धीमे हों; किनारे से कट न मारें।',
      ml: 'സ്പീഡ് ബ്രേക്കറിന് മുമ്പ് വേഗത കുറയ്ക്കുക.',
      kn: 'ಸ್ಪೀಡ್ ಬ್ರೇಕರ್‌ಗೆ ಮೊದಲೇ ವೇಗ ತಗ್ಗಿಸಿ.',
      te: 'స్పీడ్ బ్రేకర్‌కు ముందే వేగం తగ్గించండి.',
    },
  },
  {
    id: 'curve',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'curve',
    title: { en: 'Sharp Curve / Hairpin Bend', ta: 'கூர்மையான வளைவு', hi: 'तीखा मोड़', ml: 'കൊടും വളവ്', kn: 'ತೀಕ್ಷ್ಣ ತಿರುವು', te: 'పదునైన మలుపు' },
    meaning: {
      en: 'Reduce speed before entering the curve, stay left, and never overtake.',
      ta: 'வளைவில் நுழையும் முன் வேகம் குறைத்து இடதுபுறம் செல்லுங்கள்.',
      hi: 'मोड़ से पहले धीमे हों, बाएँ रहें और ओवरटेक न करें।',
      ml: 'വളവിന് മുമ്പ് വേഗത കുറച്ച് ഇടത് ലെയ്നിൽ തുടരുക.',
      kn: 'ತಿರುವಿನ ಮೊದಲು ನಿಧಾನಗೊಳಿಸಿ, ಎಡಭಾಗದಲ್ಲೇ ಇರಿ.',
      te: 'మలుపుకు ముందు వేగం తగ్గించి ఎడమవైపే ఉండండి.',
    },
  },
  {
    id: 'men-at-work',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'men-at-work',
    title: { en: 'Men at Work (Construction)', ta: 'சாலைப் பணி நடக்கிறது', hi: 'आगे सड़क निर्माण कार्य', ml: 'റോഡ് പണി നടക്കുന്നു', kn: 'ರಸ್ತೆ ಕಾಮಗಾರಿ ನಡೆಯುತ್ತಿದೆ', te: 'రోడ్డు నిర్మాణ పనులు' },
    meaning: {
      en: 'Expect lane closures, slow queues, cones, and workers ahead.',
      ta: 'வழித்தட மாற்றம், மெதுவான வாகனங்கள் மற்றும் தொழிலாளர்கள் இருக்கலாம்.',
      hi: 'आगे लेन बंद, धीमा ट्रैफ़िक और निर्माण कर्मी हो सकते हैं।',
      ml: 'ലെയ്ൻ മാറ്റവും പതുക്കെ പോകുന്ന വാഹനങ്ങളും ശ്രദ്ധിക്കുക.',
      kn: 'ಲೇನ್ ಬದಲಾವಣೆ ಮತ್ತು ನಿಧಾನ ವಾಹನಗಳನ್ನು ಗಮನಿಸಿ.',
      te: 'లేన్ మూసివేత, నెమ్మది ట్రాఫిక్ మరియు కార్మికులను గమనించండి.',
    },
  },
  {
    id: 'railway',
    category: 'cautionary',
    shape: 'triangle',
    symbol: 'railway',
    title: { en: 'Railway Crossing Ahead', ta: 'ரயில்வே கேட் உள்ளது', hi: 'आगे रेलवे क्रॉसिंग', ml: 'റെയിൽവേ ക്രോസിംഗ്', kn: 'ರೈಲ್ವೆ ಕ್ರಾಸಿಂಗ್', te: 'రైల్వే క్రాసింగ్' },
    meaning: {
      en: 'Slow down, keep in the left lane, and stop if gates are closing or a train approaches.',
      ta: 'வேகம் குறைத்து இடது வழியில் நின்று ரயில் வருகையைக் கவனியுங்கள்.',
      hi: 'धीमे हों, बाईं लेन में रहें और ट्रेन आने पर रुकें।',
      ml: 'വേഗത കുറച്ച് ഇടത് ലെയ്നിൽ നിന്ന് ട്രെയിൻ ശ്രദ്ധിക്കുക.',
      kn: 'ನಿಧಾನಗೊಳಿಸಿ ಎಡ ಲೇನ್‌ನಲ್ಲೇ ನಿಂತು ರೈಲು ಗಮನಿಸಿ.',
      te: 'నెమ్మదించి ఎడమ లేన్‌లోనే ఆగి రైలు వస్తుందో లేదో చూడండి.',
    },
  },
  {
    id: 'hospital',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'hospital',
    title: { en: 'Hospital (Informatory)', ta: 'மருத்துவமனை', hi: 'अस्पताल (सूचना)', ml: 'ആശുപത്രി', kn: 'ಆಸ್ಪತ್ರೆ', te: 'ఆసుపత్రి' },
    meaning: {
      en: 'Indicates a nearby hospital — avoid honking and watch for ambulances.',
      ta: 'அருகில் மருத்துவமனை உள்ளது — ஹாரன் தவிர்த்து ஆம்புலன்ஸுக்கு வழிவிடுங்கள்.',
      hi: 'पास में अस्पताल है — हॉर्न न बजाएँ और एम्बुलेंस को रास्ता दें।',
      ml: 'സമീപത്ത് ആശുപത്രിയുണ്ട് — ഹോൺ ഒഴിവാക്കുക.',
      kn: 'ಹತ್ತಿರದಲ್ಲಿ ಆಸ್ಪತ್ರೆ ಇದೆ — ಹಾರ್ನ್ ಮಾಡಬೇಡಿ.',
      te: 'దగ్గరలో ఆసుపత్రి ఉంది — హారన్ కొట్టకండి.',
    },
  },
  {
    id: 'fuel',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'fuel',
    title: { en: 'Petrol / EV Charging Pump', ta: 'பெட்ரோல் / சார்ஜிங் நிலையம்', hi: 'पेट्रोल / चार्जिंग पंप', ml: 'പെട്രോൾ / ചാർജിംഗ് പമ്പ്', kn: 'ಪೆಟ್ರೋಲ್ / ಚಾರ್ಜಿಂಗ್ ಪಂಪ್', te: 'పెట్రోల్ / ఛార్జింగ్ పంప్' },
    meaning: {
      en: 'Fuel station ahead on the left; signal left early before pulling off the road.',
      ta: 'முன்னால் எரிபொருள் நிலையம்; உள்ளே திரும்பும் முன் இடது இண்டிகேட்டர் போடுங்கள்.',
      hi: 'आगे पेट्रोल पंप है; मुड़ने से पहले बायाँ इंडिकेटर दें।',
      ml: 'മുന്നിൽ പെട്രോൾ പമ്പ്; തിരിയുന്നതിന് മുമ്പ് ഇടത് ഇൻഡിക്കേറ്റർ ഇടുക.',
      kn: 'ಮುಂದೆ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಇದೆ; ತಿರುಗುವ ಮೊದಲು ಎಡ ಇಂಡಿಕೇಟರ್ ಹಾಕಿ.',
      te: 'ముందు పెట్రోల్ పంప్ ఉంది; మళ్ళే ముందు ఎడమ ఇండికేటర్ వేయండి.',
    },
  },
  {
    id: 'eating-place',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'food',
    title: {
      en: 'Eating Place / Highway Food',
      ta: 'உணவகம் (Eating Place)',
      hi: 'भोजनालय / ढाबा (Eating Place)',
      ml: 'ഭക്ഷണശാല (Eating Place)',
      kn: 'ಭೋಜನಾಲಯ (Eating Place)',
      te: 'భోజనశాల (Eating Place)',
    },
    meaning: {
      en: 'Indicates a restaurant or highway dhaba ahead; signal left early before turning into parking.',
      ta: 'முன்னால் உணவகம் உள்ளது; நிறுத்தத்திற்குத் திரும்பும் முன் இடது இண்டிகேட்டர் போடுங்கள்.',
      hi: 'आगे भोजनालय या ढाबा है; पार्किंग में मुड़ने से पहले बायाँ इंडिकेटर दें।',
      ml: 'മുന്നിൽ ഭക്ഷണശാലയുണ്ട്; പാർക്കിംഗിലേക്ക് തിരിയുന്നതിന് മുമ്പ് ഇടത് ഇൻഡിക്കേറ്റർ ഇടുക.',
      kn: 'ಮುಂದೆ ಹೋಟೆಲ್ ಇದೆ; ಪಾರ್ಕಿಂಗ್‌ಗೆ ತಿರುಗುವ ಮೊದಲು ಎಡ ಇಂಡಿಕೇಟರ್ ಹಾಕಿ.',
      te: 'ముందు భోజనశాల ఉంది; పార్కింగ్‌లోకి తిరిగే ముందు ఎడమ ఇండికేటర్ వేయండి.',
    },
  },
  {
    id: 'light-refreshment',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'tea',
    title: {
      en: 'Light Refreshment / Tea & Coffee',
      ta: 'தேநீர் / சிற்றுண்டி நிலையம்',
      hi: 'चाय-नाश्ता / रिफ्रेशमेंट',
      ml: 'ചായ / ലഘുഭക്ഷണം',
      kn: 'ಚಹಾ / ಲಘು ಉಪಹಾರ',
      te: 'టీ / స్నాక్స్ విశ్రాంతి',
    },
    meaning: {
      en: 'Indicates tea, coffee, or snacks ahead — ideal for a safe 15-minute fatigue break on long rides.',
      ta: 'முன்னால் தேநீர் / சிற்றுண்டி கடை உள்ளது — நீண்ட பயணத்தில் பாதுகாப்பான ஓய்வு எடுக்கலாம்.',
      hi: 'आगे चाय-कॉफ़ी और नाश्ता उपलब्ध है — लंबी यात्रा में थकान मिटाने के लिए सुरक्षित रुकें।',
      ml: 'മുന്നിൽ ചായയും ലഘുഭക്ഷണവും ലഭ്യമാണ് — ദീർഘയാത്രയിൽ വിശ്രമിക്കാൻ നല്ലതാണ്.',
      kn: 'ಮುಂದೆ ಚಹಾ/ಉಪಹಾರ ಲಭ್ಯವಿದೆ — ದೀರ್ಘ ಪ್ರಯಾಣದಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
      te: 'ముందు టీ/టిఫిన్ అందుబాటులో ఉంది — సుదూర ప్రయాణంలో విశ్రాంతి తీసుకోండి.',
    },
  },
  {
    id: 'resting-place',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'rest-area',
    title: {
      en: 'Resting Place / Highway Rest Area',
      ta: 'ஓய்வெடுக்கும் இடம் (Rest Area)',
      hi: 'विश्राम स्थल (Rest Area)',
      ml: 'വിശ്രമ കേന്ദ്രം (Rest Area)',
      kn: 'ವಿಶ್ರಾಂತಿ ಸ್ಥಳ (Rest Area)',
      te: 'విశ్రాంతి స్థలం (Rest Area)',
    },
    meaning: {
      en: 'Designated highway rest stop or motel ahead — never sleep or park on the live highway shoulder.',
      ta: 'நெடுஞ்சாலை ஓய்விடம் உள்ளது — ஒருபோதும் நெடுஞ்சாலை ஓரத்தில் நிறுத்தித் தூங்காதீர்கள்.',
      hi: 'आगे निर्धारित विश्राम स्थल है — कभी भी हाईवे किनारे वाहन खड़ा कर न सोएँ।',
      ml: 'മുന്നിൽ വിശ്രമ കേന്ദ്രമുണ്ട് — ഹൈവേ വശത്ത് വാഹനം നിർത്തി ഉറങ്ങരുത്.',
      kn: 'ಮುಂದೆ ವಿಶ್ರಾಂತಿ ಸ್ಥಳವಿದೆ — ಹೆದ್ದಾರಿ ಬದಿಯಲ್ಲಿ ನಿಲ್ಲಿಸಿ ಮಲಗಬೇಡಿ.',
      te: 'ముందు విశ్రాంతి కేంద్రం ఉంది — హైవే పక్కన ఆగి నిద్రపోవద్దు.',
    },
  },
  {
    id: 'first-aid',
    category: 'informatory',
    shape: 'rect-blue',
    symbol: 'first-aid',
    title: {
      en: 'First-Aid Post',
      ta: 'முதலுதவி மையம் (First Aid)',
      hi: 'प्राथमिक चिकित्सा केंद्र (First Aid)',
      ml: 'പ്രഥമശുശ്രൂഷാ കേന്ദ്രം (First Aid)',
      kn: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕೇಂದ್ರ (First Aid)',
      te: 'ప్రథమ చికిత్స కేంద్రం (First Aid)',
    },
    meaning: {
      en: 'Indicates emergency first-aid facility nearby for road injuries; also dial 108 or 1033 on highways.',
      ta: 'அருகில் முதலுதவி மையம் உள்ளது; நெடுஞ்சாலை அவசரத்திற்கு 108 அல்லது 1033 அழைக்கவும்.',
      hi: 'सड़क चोटों के लिए पास में प्राथमिक उपचार केंद्र है; हाईवे पर 108 या 1033 पर भी कॉल करें।',
      ml: 'സമീപത്ത് പ്രഥമശുശ്രൂഷാ കേന്ദ്രമുണ്ട്; ഹൈവേയിൽ 108 അല്ലെങ്കിൽ 1033 വിളിക്കുക.',
      kn: 'ಹತ್ತಿರದಲ್ಲಿ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕೇಂದ್ರವಿದೆ; ಹೆದ್ದಾರಿಯಲ್ಲಿ 108 ಅಥವಾ 1033 ಗೆ ಕರೆ ಮಾಡಿ.',
      te: 'దగ్గరలో ప్రథమ చికిత్స కేంద్రం ఉంది; హైవేపై 108 లేదా 1033 కు కాల్ చేయండి.',
    },
  },
];
