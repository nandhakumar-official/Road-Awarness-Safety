import { LocalizedText } from '../types/scenario';

export type RoadIssueId =
  | 'need-divider'
  | 'need-signal'
  | 'potholes-damage'
  | 'missing-zebra-bump'
  | 'streetlights-blindspot'
  | 'illegal-median-cut';

export type RoadJurisdictionId =
  | 'city-town'
  | 'state-highway'
  | 'national-highway';

export interface RoadIssueType {
  id: RoadIssueId;
  title: LocalizedText;
  shortLabel: LocalizedText;
  whyItMatters: LocalizedText;
  proofTips: LocalizedText[];
  draftSubject: string;
  draftRequest: string;
}

export interface RoadJurisdiction {
  id: RoadJurisdictionId;
  title: LocalizedText;
  roadExamples: LocalizedText;
  primaryAuthorityByIssue: Record<RoadIssueId, LocalizedText>;
  submissionChannels: LocalizedText;
  authorityRecipientLine: string;
}

export interface ReportPortalLink {
  name: LocalizedText;
  detail: LocalizedText;
  phone?: string;
  url?: string;
}

export interface StateReportPortals {
  stateId: string;
  stateName: LocalizedText;
  portals: ReportPortalLink[];
}

export interface ProofChecklistItem {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface EscalationStep {
  stepNumber: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface GeoCameraApp {
  id: string;
  name: string;
  platforms: string;
  bestFor: LocalizedText;
  detail: LocalizedText;
  playStoreQuery?: string;
  appStoreQuery?: string;
}

export const ROAD_ISSUE_TYPES: RoadIssueType[] = [
  {
    id: 'need-divider',
    title: {
      en: 'Need Road Divider / Median (Prevent Head-On Crashes)',
      ta: 'சாலைத் தடுப்பான் / மீடியன் தேவை (நேருக்கு நேர் விபத்து தடுக்க)',
      hi: 'रोड डिवाइडर / मीडियन की जरूरत (आमने-सामने की टक्कर रोकने हेतु)',
      ml: 'റോഡ് ഡിവൈഡർ / മീഡിയൻ ആവശ്യമാണ് (നേർക്കുനേർ അപകടം തടയാൻ)',
      kn: 'ರಸ್ತೆ ಡಿವೈಡರ್ / ಮೀಡಿಯನ್ ಅಗತ್ಯವಿದೆ (ಮುಖಾಮುಖಿ ಅಪಘಾತ ತಡೆಯಲು)',
      te: 'రోడ్డు డివైడర్ / మీడియన్ అవసరం (ఎదురెదురు ప్రమాదాలు ఆపడానికి)',
    },
    shortLabel: {
      en: 'Need Divider',
      ta: 'தடுப்பான் தேவை',
      hi: 'डिवाइडर चाहिए',
      ml: 'ഡിവൈഡർ വേണം',
      kn: 'ಡಿವೈಡರ್ ಬೇಕು',
      te: 'డివైడర్ కావాలి',
    },
    whyItMatters: {
      en: 'Wide undivided roads invite wrong-side shortcuts and risky overtaking, causing severe head-on collisions. A proper median or spring-post divider forces disciplined left-hand lanes.',
      ta: 'நடுத் தடுப்பான் இல்லாத அகலமான சாலைகளில் எதிர்த்திசைப் பயணம் மற்றும் ஆபத்தான முந்துதலால் நேருக்கு நேர் விபத்துகள் நடக்கின்றன.',
      hi: 'बिना डिवाइडर वाली चौड़ी सड़कों पर रॉन्ग-साइड और जोखिम भरी ओवरटेकिंग से गंभीर आमने-सामने की टक्करें होती हैं।',
      ml: 'ഡിവൈഡർ ഇല്ലാത്ത വീതിയേറിയ റോഡുകളിൽ റോംഗ്-സൈഡ് യാത്രയും അപകടകരമായ ഓവർടേക്കിംഗും വലിയ അപകടങ്ങൾക്ക് കാരണമാകുന്നു.',
      kn: 'ಡಿವೈಡರ್ ಇಲ್ಲದ ಅಗಲ ರಸ್ತೆಗಳಲ್ಲಿ ರಾಂಗ್-ಸೈಡ್ ಮತ್ತು ಅಪಾಯಕಾರಿ ಓವರ್‌ಟೇಕಿಂಗ್‌ನಿಂದ ಮುಖಾಮುಖಿ ಅಪಘಾತಗಳು ಸಂಭವಿಸುತ್ತವೆ.',
      te: 'డివైడర్ లేని వెడల్పు రోడ్లపై రాంగ్-సైడ్ ప్రయాణం మరియు ప్రమాదకర ఓవర్‌టేకింగ్ వల్ల తీవ్ర ప్రమాదాలు జరుగుతాయి.',
    },
    proofTips: [
      {
        en: 'Capture a wide-angle photo from the footpath showing vehicles crossing the center line or driving wrong-side.',
        ta: 'நடைபாதையிலிருந்து நடுக்கோட்டைத் தாண்டி வரும் அல்லது எதிர்த்திசை வாகனங்களைக் காட்டும் அகலக் கோணப் புகைப்படம் எடுக்கவும்.',
        hi: 'फुटपाथ से वाइड-एंगल फोटो लें जिसमें वाहन सेंटर लाइन पार करते या रॉन्ग-साइड चलते दिखें।',
        ml: 'ഫുട്പാത്തിൽ നിന്ന് വാഹനങ്ങൾ സെന്റർ ലൈൻ മറികടക്കുന്നതോ റോംഗ്-സൈഡിൽ വരുന്നതോ കാണിക്കുന്ന ഫോട്ടോ എടുക്കുക.',
        kn: 'ಫುಟ್‌ಪಾತ್‌ನಿಂದ ವಾಹನಗಳು ಮಧ್ಯದ ರೇಖೆ ದಾಟುವುದನ್ನು ಅಥವಾ ರಾಂಗ್-ಸೈಡ್ ಬರುವುದನ್ನು ತೋರಿಸುವ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'ఫుట్‌పాత్ నుండి వాహనాలు సెంటర్ లైన్ దాటడం లేదా రాంగ్-సైడ్ రావడం చూపించే ఫొటో తీయండి.',
      },
      {
        en: 'Note the road width, speed of traffic, and nearest school, hospital, or sharp curve.',
        ta: 'சாலையின் அகலம், வாகன வேகம் மற்றும் அருகிலுள்ள பள்ளி/மருத்துவமனை/வளைவு விவரத்தைக் குறிப்பிடவும்.',
        hi: 'सड़क की चौड़ाई, ट्रैफ़िक की गति और नजदीकी स्कूल, अस्पताल या मोड़ का विवरण लिखें।',
        ml: 'റോഡിന്റെ വീതി, വാഹനങ്ങളുടെ വേഗത, അടുത്തുള്ള സ്കൂൾ/ആശുപത്രി എന്നിവ രേഖപ്പെടുത്തുക.',
        kn: 'ರಸ್ತೆಯ ಅಗಲ, ವಾಹನಗಳ ವೇಗ ಮತ್ತು ಹತ್ತಿರದ ಶಾಲೆ/ಆಸ್ಪತ್ರೆ ವಿವರವನ್ನು ನಮೂದಿಸಿ.',
        te: 'రోడ్డు వెడల్పు, వాహనాల వేగం మరియు సమీపంలోని పాఠశಾಲ/ఆసుపత్రి వివరాలను నమోదు చేయండి.',
      },
      {
        en: 'If accidents or near-misses happen regularly, mention the dates/months and ask for a physical median or flexible spring posts.',
        ta: 'அடிக்கடி விபத்து நடக்கும் இடமெனில் மாதங்கள்/விவரங்களுடன் நிரந்தர அல்லது பிளாஸ்டிக் தடுப்பான் கோரவும்.',
        hi: 'यदि यहाँ बार-बार दुर्घटनाएँ होती हैं तो तारीखों का उल्लेख कर स्थायी डिवाइडर या स्प्रिंग पोस्ट की माँग करें।',
        ml: 'അപകടങ്ങൾ പതിവാണെങ്കിൽ മാസവും വിവരങ്ങളും സഹിതം ഡിവൈഡർ സ്ഥാപിക്കാൻ ആവശ്യപ്പെടുക.',
        kn: 'ಇಲ್ಲಿ ಪದೇ ಪದೇ ಅಪಘಾತಗಳಾಗುತ್ತಿದ್ದರೆ ದಿನಾಂಕಗಳೊಂದಿಗೆ ಡಿವೈಡರ್ ಅಳವಡಿಸಲು ಕೋರಿ.',
        te: 'ఇక్కడ తరచుగా ప్రమాదాలు జరుగుతుంటే తేదీలతో సహా డివైడర్ ఏర్పాటు చేయాలని కోరండి.',
      },
    ],
    draftSubject: 'Urgent Request for Road Median / Divider to Prevent Accidents',
    draftRequest:
      'install a physical road divider / central median (or reflective spring-post dividers as an immediate measure) along this stretch to stop wrong-side driving and prevent head-on collisions',
  },
  {
    id: 'need-signal',
    title: {
      en: 'Need Traffic Signal / Blinker at Crossroad',
      ta: 'நாற்சந்தியில் போக்குவரத்து சிக்னல் / எச்சரிக்கை விளக்கு தேவை',
      hi: 'चौराहे पर ट्रैफ़िक सिग्नल / ब्लिंकर की जरूरत',
      ml: 'കവലയിൽ ട്രാഫിക് സിഗ്നൽ / ബ്ലിങ്കർ ആവശ്യമാണ്',
      kn: 'ಜಂಕ್ಷನ್‌ನಲ್ಲಿ ಟ್ರಾಫಿಕ್ ಸಿಗ್ನಲ್ / ಬ್ಲಿಂಕರ್ ಅಗತ್ಯವಿದೆ',
      te: 'కూడలిలో ట్రాఫిక్ సిಗ್ನల్ / బ్లింకర్ అవసరం',
    },
    shortLabel: {
      en: 'Need Signal',
      ta: 'சிக்னல் தேவை',
      hi: 'सिग्नल चाहिए',
      ml: 'സിഗ്നൽ വേണം',
      kn: 'ಸಿಗ್ನಲ್ ಬೇಕು',
      te: 'సిಗ್ನల్ కావాలి',
    },
    whyItMatters: {
      en: 'Unsignalized 4-way crossroads and highway junctions cause deadly T-bone crashes when cross-traffic guesses gaps at speed. Automatic signals or amber blinkers save lives.',
      ta: 'சிக்னல் இல்லாத நாற்சந்தி மற்றும் நெடுஞ்சாலை இணைப்புகளில் வேகமாக வரும் வாகனங்கள் மோதி உயிரிழப்பு ஏற்படுகிறது.',
      hi: 'बिना सिग्नल वाले चौराहों पर तेज़ रफ़्तार वाहन आपस में टकराते हैं। ट्रैफ़िक सिग्नल या एम्बर ब्लिंकर जान बचाता है।',
      ml: 'സിഗ്നലില്ലാത്ത കവലകളിൽ വേഗത്തിലെത്തുന്ന വാഹനങ്ങൾ കൂട്ടിയിടിക്കുന്നത് ഒഴിവാക്കാൻ സിഗ്നലുകളോ ബ്ലിങ്കറുകളോ അനിവാര്യമാണ്.',
      kn: 'ಸಿಗ್ನಲ್ ಇಲ್ಲದ ನಾಲ್ಕು ರಸ್ತೆ ಜಂಕ್ಷನ್‌ಗಳಲ್ಲಿ ವೇಗದ ವಾಹನಗಳು ಡಿಕ್ಕಿ ಹೊಡೆಯುವುದನ್ನು ತಡೆಯಲು ಸಿಗ್ನಲ್ ಅತ್ಯಗತ್ಯ.',
      te: 'సిగ్ನల్ లేని నాలుగు రోడ్ల కూడళ్లలో వేగంగా వచ్చే వాహనాలు ఢీకొనకుండా ట్రాఫిక్ సిగ్నల్ లేదా బ్లింకర్ ప్రాణాలు కాపాడుతుంది.',
    },
    proofTips: [
      {
        en: 'Record a 10–15 second video from a safe footpath corner during peak hours (8:30–10:30 AM or 5:30–8:00 PM) showing chaotic cross-movement.',
        ta: 'நெரிசல் நேரத்தில் (காலை 8:30–10:30 அல்லது மாலை 5:30–8:00) பாதுகாப்பான நடைபாதையிலிருந்து 10–15 வினாடி வீடியோ எடுக்கவும்.',
        hi: 'पीक आवर्स (सुबह 8:30–10:30 या शाम 5:30–8:00) में सुरक्षित फुटपाथ से 10–15 सेकंड का वीडियो रिकॉर्ड करें।',
        ml: 'തിരക്കുള്ള സമയത്ത് സുരക്ഷിതമായ ഫുട്പാത്തിൽ നിന്ന് 10–15 സെക്കൻഡ് വീഡിയോ പകർത്തുക.',
        kn: 'ಜನದಟ್ಟಣೆಯ ಸಮಯದಲ್ಲಿ ಸುರಕ್ಷಿತ ಫುಟ್‌ಪಾತ್‌ನಿಂದ 10–15 ಸೆಕೆಂಡ್ ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಿ.',
        te: 'రద్దీ సమయంలో సురಕ್ಷಿತ ఫుట్‌పాత్ నుండి 10–15 సెకన్ల వీడియో రికార్డ్ చేయండి.',
      },
      {
        en: 'Photo all 4 approaches of the intersection to show blind corners, missing stop lines, and absence of traffic police.',
        ta: 'சந்திப்பின் 4 திசைகளையும் புகைப்படம் எடுத்துப் பார்வைத் தடை மற்றும் ஸ்டாப் கோடு இல்லாததைக் காட்டவும்.',
        hi: 'चौराहे के चारों ओर की फ़ोटो लें ताकि ब्लाइंड कॉर्नर और स्टॉप लाइन न होने का प्रमाण दिखे।',
        ml: 'കവലയുടെ നാല് വശങ്ങളുടേയും ഫോട്ടോ എടുത്ത് സ്റ്റോപ്പ് ലൈൻ ഇല്ലാത്തത് കാണിക്കുക.',
        kn: 'ಜಂಕ್ಷನ್‌ನ ನಾಲ್ಕೂ ದಿಕ್ಕುಗಳ ಫೋಟೋ ತೆಗೆದು ಸ್ಟಾಪ್ ಲೈನ್ ಇಲ್ಲದಿರುವುದನ್ನು ತೋರಿಸಿ.',
        te: 'కూడలి యొక్క నాలుగు వైపులా ఫొటోలు తీసి స్టాప్ లైన్ లేని పరిస్థితిని చూపించండి.',
      },
      {
        en: 'Ask specifically for a Traffic Signal (or solar amber blinker + rumble strips on high-speed roads) and Traffic Police deployment during peak hours.',
        ta: 'நெரிசல் நேர போக்குவரத்து காவலர் நியமனம் மற்றும் தானியங்கி சிக்னல் / சூரிய ஒளி எச்சரிக்கை விளக்கு அமைக்கக் கோரவும்.',
        hi: 'पीक आवर्स में ट्रैफ़िक पुलिस तैनाती के साथ ट्रैफ़िक सिग्नल या सोलर एम्बर ब्लिंकर लगाने की माँग करें।',
        ml: 'ട്രാഫിക് സിഗ്നലോ സോളാർ ബ്ലിങ്കറോ സ്ഥാപിക്കാനും തിരക്കുള്ള സമയത്ത് പോലീസ് നിയന്ത്രണത്തിനും ആവശ്യപ്പെടുക.',
        kn: 'ಟ್ರಾಫಿಕ್ ಸಿಗ್ನಲ್ ಅಥವಾ ಸೋಲಾರ್ ಬ್ಲಿಂಕರ್ ಮತ್ತು ಪೀಕ್ ಅವರ್‌ನಲ್ಲಿ ಪೊಲೀಸ್ ನಿಯೋಜನೆಗೆ ವಿನಂತಿಸಿ.',
        te: 'ట్రాఫిక్ సిగ్నల్ లేదా సోలార్ ఆంబర్ బ్లింకర్ మరియు రద్దీ సమయంలో పోలీసుల పర్యవేక్షణ కోరండి.',
      },
    ],
    draftSubject: 'Request for Traffic Signal / Blinker Installation at Accident-Prone Crossroad',
    draftRequest:
      'conduct a junction safety inspection and install a working traffic signal (with zebra crossings, stop lines, and solar amber blinkers) plus peak-hour traffic regulation at this crossroad',
  },
  {
    id: 'potholes-damage',
    title: {
      en: 'Deep Potholes, Broken Road or Waterlogging',
      ta: 'ஆழமான குழிகள், சேதமடைந்த சாலை & தண்ணீர் தேக்கம்',
      hi: 'गहरे गड्ढे, टूटी सड़क या जलभराव',
      ml: 'ആഴമുള്ള കുഴികൾ, തകർന്ന റോഡ് & വെള്ളക്കെട്ട്',
      kn: 'ಆಳವಾದ ಗುಂಡಿಗಳು, ಹಾಳಾದ ರಸ್ತೆ ಮತ್ತು ನೀರು ನಿಲ್ಲುವುದು',
      te: 'లోతైన గుంతలు, పాడైన రోడ్డు & నీరు నిలవడం',
    },
    shortLabel: {
      en: 'Potholes / Damage',
      ta: 'குழி / சாலைப் பழுது',
      hi: 'गड्ढे / टूटी सड़क',
      ml: 'കുഴികൾ / തകർന്ന റോഡ്',
      kn: 'ಗುಂಡಿಗಳು / ಹಾಳಾದ ರಸ್ತೆ',
      te: 'గుంతలు / పాడైన రోడ్డు',
    },
    whyItMatters: {
      en: 'Two-wheeler riders skid and fall into oncoming traffic while swerving around sudden potholes, especially when rain hides their depth.',
      ta: 'திடீர் பள்ளங்களைத் தவிர்க்க முயலும் இருசக்கர வாகன ஓட்டிகள் சறுக்கி விழுந்து பெரிய விபத்துகளில் சிக்குகின்றனர்.',
      hi: 'अचानक आए गड्ढों से बचने की कोशिश में दोपहिया वाहन फिसलकर सामने या पीछे के वाहनों की चपेट में आ जाते हैं।',
      ml: 'കുഴികളിൽ നിന്ന് ഒഴിഞ്ഞുമാറാൻ ശ്രമിക്കുന്ന ഇരുചക്ര വാഹനങ്ങൾ തെന്നിവീണ് വലിയ അപകടങ്ങളുണ്ടാകുന്നു.',
      kn: 'ಗುಂಡಿಗಳನ್ನು ತಪ್ಪಿಸಲು ಹೋಗುವ ದ್ವಿಚಕ್ರ ವಾಹನಗಳು ಜಾರಿ ಬಿದ್ದು ಅಪಘಾತಕ್ಕೀಡಾಗುತ್ತವೆ.',
      te: 'గుంతలను తప్పించబోయే ద్విచక్ర వాహనదారులు జారిపడి ప్రమాదాలకు గురవుతున్నారు.',
    },
    proofTips: [
      {
        en: 'Place a bottle or show a parked tyre edge next to the pothole (from the safe side) in one close-up photo so its depth and size are unmistakable.',
        ta: 'பாதுகாப்பான ஓரத்திலிருந்து குழியின் ஆழமும் அளவும் தெளிவாகத் தெரியும்படி நெருக்கமான புகைப்படம் எடுக்கவும்.',
        hi: 'सुरक्षित किनारे से गड्ढे की गहराई और चौड़ाई साफ दिखने वाली क्लोज़-अप फ़ोटो लें।',
        ml: 'സുരക്ഷിതമായ വശത്തുനിന്ന് കുഴിയുടെ ആഴവും വലിപ്പവും വ്യക്തമാകുന്ന ഫോട്ടോ എടുക്കുക.',
        kn: 'ಸುರಕ್ಷಿತ ಬದಿಯಿಂದ ಗುಂಡಿಯ ಆಳ ಮತ್ತು ಗಾತ್ರ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'సురಕ್ಷಿತ పక్క నుండి గుంత లోతు మరియు వెడల్పు స్పష్టంగా కనిపించే ఫొటో తీయండి.',
      },
      {
        en: 'Take a second wider shot showing the street signboard, electric pole number, or nearby shop for exact contractor/ward identification.',
        ta: 'சரியான வார்டு/இடத்தைக் கண்டறிய மின் கம்ப எண் அல்லது அருகிலுள்ள கடையுடன் கூடிய இரண்டாவது புகைப்படம் எடுக்கவும்.',
        hi: 'सटीक स्थान और वार्ड की पहचान के लिए बिजली के खंभे के नंबर या दुकान के साथ दूसरी वाइड फ़ोटो लें।',
        ml: 'കൃത്യമായ സ്ഥലം തിരിച്ചറിയാൻ ഇലക്ട്രിക് പോസ്റ്റ് നമ്പറോ കടയോ ഉൾപ്പെടുന്ന ഫോട്ടോ കൂടി എടുക്കുക.',
        kn: 'ನಿಖರ ಸ್ಥಳ ಗುರುತಿಸಲು ವಿದ್ಯುತ್ ಕಂಬದ ಸಂಖ್ಯೆ ಅಥವಾ ಹತ್ತಿರದ ಅಂಗಡಿ ಕಾಣುವ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'ఖచ్చితమైన ప్రదేశాన్ని గుర్తించడానికి కరెంట్ స్తంభం నంబర్ లేదా సమీప దుకాణంతో మరో ఫొటో తీయండి.',
      },
      {
        en: 'Demand proper bituminous/concrete patchwork and drain clearing — not loose mud/brick filling that washes away in one rain.',
        ta: 'மழையில் அடித்துச் செல்லும் மண் நிரப்பலுக்குப் பதிலாக தரமான தார்/கான்கிரீட் சீரமைப்பைக் கோரவும்.',
        hi: 'बारिश में बह जाने वाली मिट्टी-ईंट की जगह पक्का डामर या कंक्रीट पैचवर्क करवाने की माँग करें।',
        ml: 'മഴയിൽ ഒലിച്ചുപോകുന്ന മണ്ണിന് പകരം ഉറപ്പുള്ള ടാർ/കോൺക്രീറ്റ് അറ്റകുറ്റപ്പണി ആവശ്യപ്പെടുക.',
        kn: 'ಮಳೆಯಲ್ಲಿ ಕೊಚ್ಚಿಹೋಗುವ ಮಣ್ಣಿನ ಬದಲಿಗೆ ಗುಣಮಟ್ಟದ ಡಾಂಬರು/ಕಾಂಕ್ರೀಟ್ ದುರಸ್ತಿಗೆ ಒತ್ತಾಯಿಸಿ.',
        te: 'వర్షానికి కొట్టుకుపోయే మట్టి కాకుండా నాణ్యమైన తారు/కాంక్రీట్ మరమ్మతు చేయాలని కోరండి.',
      },
    ],
    draftSubject: 'Urgent Repair Needed for Dangerous Road Potholes & Surface Damage',
    draftRequest:
      'carry out permanent bituminous/concrete road repair and fix water drainage along this damaged stretch immediately before a fatal two-wheeler skid occurs',
  },
  {
    id: 'missing-zebra-bump',
    title: {
      en: 'Missing Zebra Crossing / Speed Breaker (School, Hospital, Gate)',
      ta: 'பாதசாரி கடப்பு / வேகத்தடை இல்லை (பள்ளி, மருத்துவமனை, நுழைவாயில்)',
      hi: 'ज़ेबरा क्रॉसिंग / स्पीड ब्रेकर की कमी (स्कूल, अस्पताल, गेट)',
      ml: 'സീബ്രാ ക്രോസിംഗ് / സ്പീഡ് ബ്രേക്കർ ഇല്ല (സ്കൂൾ, ആശുപത്രി, ഗേറ്റ്)',
      kn: 'ಜೀಬ್ರಾ ಕ್ರಾಸಿಂಗ್ / ಸ್ಪೀಡ್ ಬ್ರೇಕರ್ ಇಲ್ಲ (ಶಾಲೆ, ಆಸ್ಪತ್ರೆ, ಗೇಟ್)',
      te: 'జీబ్రా క్రాసింగ్ / స్పీడ్ బ్రేకర్ లేదు (పాఠశాల, ఆసుపత్రి, గేట్)',
    },
    shortLabel: {
      en: 'Zebra / Speed Breaker',
      ta: 'வேகத்தடை / கடப்பு',
      hi: 'ज़ेबरा / स्पीड ब्रेकर',
      ml: 'സീബ്രാ / ഹമ്പ്',
      kn: 'ಜೀಬ್ರಾ / ಹಂಪ್',
      te: 'జీబ్రా / స్పీడ్ బ్రేకర్',
    },
    whyItMatters: {
      en: 'Outside schools, hospitals, bus stops, and busy theatre/apartment gates, fast vehicles refuse to slow down unless marked with IRC-standard rumble strips, painted speed tables, and zebra crossings.',
      ta: 'பள்ளி, மருத்துவமனை மற்றும் பேருந்து நிறுத்தங்களில் சரியான வேகத்தடை மற்றும் பாதசாரி கடப்பு இல்லாததால் குழந்தைகள், முதியோர் ஆபத்தில் உள்ளனர்.',
      hi: 'स्कूलों, अस्पतालों और बस स्टॉप के बाहर मानक स्पीड ब्रेकर व ज़ेबरा क्रॉसिंग न होने से पैदल यात्रियों की जान खतरे में रहती है।',
      ml: 'സ്കൂളുകൾക്കും ആശുപത്രികൾക്കും മുന്നിൽ സീബ്രാ ക്രോസിംഗും ഹമ്പും ഇല്ലാത്തത് കാൽനടയാത്രക്കാർക്ക് വലിയ ഭീഷണിയാണ്.',
      kn: 'ಶಾಲೆ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳ ಮುಂದೆ ಜೀಬ್ರಾ ಕ್ರಾಸಿಂಗ್ ಹಾಗೂ ವೈಜ್ಞಾನಿಕ ಸ್ಪೀಡ್ ಬ್ರೇಕರ್ ಇಲ್ಲದಿರುವುದು ಪಾದಚಾರಿಗಳಿಗೆ ಅಪಾಯಕಾರಿ.',
      te: 'పాఠశాలలు మరియు ఆసుపత్రుల వద్ద జీబ్రా క్రాసింగ్ మరియు స్పీడ్ బ్రేకర్లు లేకపోవడం వల్ల పాదచారుల ప్రాణాలకు ముప్పు ఉంది.',
    },
    proofTips: [
      {
        en: 'Photograph the school/hospital entrance board together with the unpainted/high-speed road stretch.',
        ta: 'பள்ளி/மருத்துவமனை பெயர்ப்பலகையுடன் வேகத்தடை இல்லாத சாலையையும் சேர்த்துப் புகைப்படம் எடுக்கவும்.',
        hi: 'स्कूल/अस्पताल के बोर्ड के साथ बिना ज़ेबरा क्रॉसिंग वाली सड़क की फ़ोटो लें।',
        ml: 'സ്കൂൾ/ആശുപത്രി ബോർഡിനൊപ്പം സീബ്രാ ക്രോസിംഗ് ഇല്ലാത്ത റോഡിന്റെ ഫോട്ടോ എടുക്കുക.',
        kn: 'ಶಾಲೆ/ಆಸ್ಪತ್ರೆ ಬೋರ್ಡ್ ಜೊತೆಗೆ ಜೀಬ್ರಾ ಕ್ರಾಸಿಂಗ್ ಇಲ್ಲದ ರಸ್ತೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'పాఠశాల/ఆసుపత్రి బోర్డుతో పాటు జీబ్రా క్రాసింగ్ లేని రోడ్డును ఫొటో తీయండి.',
      },
      {
        en: 'Specifically request IRC-standard painted rumble strips / speed table + reflective warning signboards (unpainted tall bumps cause bike crashes!).',
        ta: 'வண்ணம் தீட்டப்படாத உயரமான வேகத்தடைக்குப் பதிலாக IRC தர வண்ணக் கோடுகள் கொண்ட வேகத்தடை & எச்சரிக்கை பலகை கோரவும்.',
        hi: 'बिना पेंट वाले ऊँचे बंप के बजाय IRC मानक वाले पेंटेड स्पीड टेबल, रंबल स्ट्रिप और चेतावनी बोर्ड की माँग करें।',
        ml: 'പെയിന്റ് ചെയ്യാത്ത വലിയ ഹമ്പുകൾക്ക് പകരം IRC മാനദണ്ഡപ്രകാരമുള്ള സീബ്രാ ക്രോസിംഗും റംബിൾ സ്ട്രിപ്പുകളും ആവശ്യപ്പെടുക.',
        kn: 'IRC ಮಾನದಂಡದ ಬಣ್ಣ ಬಳಿದ ರಂಬಲ್ ಸ್ಟ್ರಿಪ್ಸ್, ಜೀಬ್ರಾ ಕ್ರಾಸಿಂಗ್ ಮತ್ತು ಸೂಚನಾ ಫಲಕಗಳನ್ನು ಕೋರಿ.',
        te: 'IRC ప్రమాణాల ప్రకారం పెయింట్ చేసిన రంబుల్ స్ట్రిప్స్, జీబ్రా క్రాసింగ్ మరియు హెచ్చరిక బోర్డులు కోరండి.',
      },
    ],
    draftSubject: 'Request for Zebra Crossing, IRC Speed Calming & School/Pedestrian Signage',
    draftRequest:
      'mark a high-visibility zebra crossing and install IRC-standard painted rumble strips / warning signboards to protect pedestrians, children, and elderly commuters',
  },
  {
    id: 'streetlights-blindspot',
    title: {
      en: 'Broken Streetlights, Blind Curve Mirror or Missing Sign',
      ta: 'தெருவிளக்கு பழுது, குருட்டு வளைவு கண்ணாடி / பலகை இல்லை',
      hi: 'खराब स्ट्रीटलाइट, ब्लाइंड कर्व मिरर या गायब साइनबोर्ड',
      ml: 'തെരുവുവിളക്ക് തകരാർ, ബ്ലൈൻഡ് കർവ് മിറർ / സൈൻ ബോർഡ് ഇല്ല',
      kn: 'ಬೀದಿ ದೀಪ ದೋಷ, ಬ್ಲೈಂಡ್ ಕರ್ವ್ ಕನ್ನಡಿ / ಸೂಚನಾ ಫಲಕ ಇಲ್ಲ',
      te: 'వీధి దీపాలు లేవు, బ్లైండ్ కర్వ్ అద్దం / సైన్ బోర్డు లేదు',
    },
    shortLabel: {
      en: 'Lights / Blind Curve',
      ta: 'விளக்கு / வளைவு',
      hi: 'लाइट / अंधा मोड़',
      ml: 'വിളക്ക് / വളവ്',
      kn: 'ದೀಪ / ತಿರುವು',
      te: 'లైట్లు / మలుపు',
    },
    whyItMatters: {
      en: 'Dark stretches hide pedestrians, cattle, parked trucks, and dividers at night. Blind corners without convex mirrors or curve signs trap drivers without reaction time.',
      ta: 'இருண்ட சாலைகளில் பாதசாரிகள், கால்நடைகள் மற்றும் நின்ற வாகனங்கள் தெரியாமல் இரவு விபத்துகள் ஏற்படுகின்றன.',
      hi: 'अंधेरी सड़कों पर रात में पैदल यात्री, मवेशी या खड़े ट्रक नहीं दिखते; ब्लाइंड मोड़ पर कॉन्वेक्स मिरर जरूरी है।',
      ml: 'വെളിച്ചമില്ലാത്ത റോഡുകളിൽ രാത്രിയിൽ കാൽനടയാത്രക്കാരെയും വളവുകളും കാണാൻ കഴിയാതെ അപകടങ്ങളുണ്ടാകുന്നു.',
      kn: 'ಕತ್ತಲೆಯ ರಸ್ತೆಗಳಲ್ಲಿ ರಾತ್ರಿ ಪಾದಚಾರಿಗಳು ಮತ್ತು ತಿರುವುಗಳು ಕಾಣದೆ ಭೀಕರ ಅಪಘಾತಗಳು ಸಂಭವಿಸುತ್ತವೆ.',
      te: 'చీకటి రోడ్లపై రాత్రివేళ పాదచారులు మరియు మలుపులు కనిపించక ప్రమాదాలు జరుగుతున్నాయి.',
    },
    proofTips: [
      {
        en: 'Take a clear night-time photo from the safe sidewalk showing the pitch-dark stretch and the pole number on the non-working streetlight.',
        ta: 'இரவு நேரத்தில் பாதுகாப்பான இடத்திலிருந்து இருண்ட சாலையையும் எரியாத மின் கம்ப எண்ணையும் புகைப்படம் எடுக்கவும்.',
        hi: 'रात में सुरक्षित फुटपाथ से अंधेरे हिस्से और बंद स्ट्रीटलाइट के खंभे के नंबर की फ़ोटो लें।',
        ml: 'രാത്രിയിൽ സുരക്ഷിതമായി നിന്ന് ഇരുണ്ട റോഡിന്റെയും കേടായ ലൈറ്റ് പോസ്റ്റിന്റെ നമ്പറിന്റേയും ഫോട്ടോ എടുക്കുക.',
        kn: 'ರಾತ್ರಿ ಸುರಕ್ಷಿತ ಬದಿಯಿಂದ ಕತ್ತಲೆ ರಸ್ತೆ ಮತ್ತು ಕೆಟ್ಟಿರುವ ಕಂಬದ ಸಂಖ್ಯೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'రాత్రిపూట సురಕ್ಷිත ప్రదేశం నుండి చీకటి రోడ్డు మరియు పనిచేయని స్తంభం నంబర్ ఫొటో తీయండి.',
      },
      {
        en: 'For blind bends/T-junctions, request a roadside convex safety mirror, reflective chevrons, and curve warning signs.',
        ta: 'குருட்டு வளைவுகளில் குவி ஆடி (Convex Mirror) மற்றும் ஒளிரும் எச்சரிக்கைப் பலகைகளைக் கோரவும்.',
        hi: 'ब्लाइंड मोड़ के लिए सड़क किनारे कॉन्वेक्स मिरर, रिफ्लेक्टर और कर्व चेतावनी बोर्ड लगाने की माँग करें।',
        ml: 'ബ്ലൈൻഡ് വളവുകളിൽ കോൺവെക്സ് മിററും റിഫ്ലെക്ടർ ബോർഡുകളും സ്ഥാപിക്കാൻ ആവശ്യപ്പെടുക.',
        kn: 'ಬ್ಲೈಂಡ್ ತಿರುವುಗಳಲ್ಲಿ ಕಾನ್ವೆಕ್ಸ್ ಕನ್ನಡಿ ಮತ್ತು ಪ್ರತಿಫಲಕ ಸೂಚನಾ ಫಲಕಗಳನ್ನು ಕೋರಿ.',
        te: 'బ్లైండ్ మలుపుల వద్ద కాన్వెక్స్ అద్దం మరియు రిఫ్లెక్టివ్ హెచ్చరిక బోర్డులు ఏర్పాటు చేయాలని కోరండి.',
      },
    ],
    draftSubject: 'Complaint: Non-Working Streetlights / Blind Curve Safety Hazard',
    draftRequest:
      'restore/install working LED streetlights, reflective road studs, and a convex mirror / warning signage at this dark blind spot to prevent night-time collisions',
  },
  {
    id: 'illegal-median-cut',
    title: {
      en: 'Dangerous Median Cut or Visibility Encroachment',
      ta: 'ஆபத்தான தடுப்பான் வெட்டு / பார்வை மறைக்கும் ஆக்கிரமிப்பு',
      hi: 'खतरनाक अवैध मीडियन कट या दृश्यता में अवरोध',
      ml: 'അപകടകരമായ മീഡിയൻ കട്ട് അല്ലെങ്കിൽ കാഴ്ച മറയ്ക്കുന്ന കൈയേറ്റം',
      kn: 'ಅಪಾಯಕಾರಿ ಮೀಡಿಯನ್ ಕಟ್ ಅಥವಾ ದೃಷ್ಟಿ ತಡೆಯುವ ಅತಿಕ್ರಮಣ',
      te: 'ప్రమాదకరమైన మీడియన్ కట్ లేదా దృష్టిని అడ్డుకునే ఆక్రమణ',
    },
    shortLabel: {
      en: 'Unsafe Median Cut',
      ta: 'தடுப்பான் இடைவெளி',
      hi: 'अवैध मीडियन कट',
      ml: 'മീഡിയൻ കട്ട്',
      kn: 'ಮೀಡಿಯನ್ ಕಟ್',
      te: 'మీడియన్ కట్',
    },
    whyItMatters: {
      en: 'Unofficial gaps broken into dividers or overgrown bushes/illegal hoardings at corners hide oncoming fast vehicles and trigger sudden multi-vehicle pileups.',
      ta: 'சட்டவிரோதமாக உடைக்கப்பட்ட தடுப்பான் இடைவெளிகள் மற்றும் வளைவில் பார்வையை மறைக்கும் விளம்பரப் பலகைகள் திடீர் மோதலை உருவாக்குகின்றன.',
      hi: 'डिवाइडर में अवैध कट और कोनों पर झाड़ियाँ/होर्डिंग सामने से आते तेज़ वाहनों को छिपा देते हैं जिससे टकराव होता है।',
      ml: 'ഡിവൈഡറുകളിലെ അനധികൃത വിടവുകളും കാഴ്ച മറയ്ക്കുന്ന ബോർഡുകളും പെട്ടെന്നുള്ള കൂട്ടിയിടികൾക്ക് കാരണമാകുന്നു.',
      kn: 'ಡಿವೈಡರ್‌ಗಳಲ್ಲಿನ ಅನಧಿಕೃತ ಕಟ್‌ಗಳು ಮತ್ತು ದೃಷ್ಟಿ ತಡೆಯುವ ಹೋರ್ಡಿಂಗ್‌ಗಳು ಹಠಾತ್ ಅಪಘಾತಗಳಿಗೆ ಕಾರಣವಾಗುತ್ತವೆ.',
      te: 'డివైడర్లలో అనధికార కట్‌లు మరియు మలుపుల్లో దృష్టిని అడ్డుకునే బోర్డులు ఆకస్మిక ప్రమాదాలకు కారణమవుతున్నాయి.',
    },
    proofTips: [
      {
        en: 'Photograph the broken/unmarked gap in the median or the object blocking sightlines at the corner.',
        ta: 'உடைக்கப்பட்ட தடுப்பான் இடைவெளி அல்லது பார்வையை மறைக்கும் தடையைப் புகைப்படம் எடுக்கவும்.',
        hi: 'टूटे हुए मीडियन कट या कोने पर दृश्यता रोकने वाले अवरोध की स्पष्ट फ़ोटो लें।',
        ml: 'ഡിവൈഡറിലെ പൊട്ടിയ വിടവിന്റെയോ കാഴ്ച മറയ്ക്കുന്ന വസ്തുവിന്റെയോ ഫോട്ടോ എടുക്കുക.',
        kn: 'ಮುರಿದ ಮೀಡಿಯನ್ ಗ್ಯಾಪ್ ಅಥವಾ ದೃಷ್ಟಿ ತಡೆಯುವ ಅತಿಕ್ರಮಣದ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
        te: 'పగిలిన మీడియన్ గ్యాప్ లేదా దృష్టిని అడ్డుకునే అక్రమ నిర్మాణం ఫొటో తీయండి.',
      },
      {
        en: 'Specify whether the gap should be closed permanently or converted into a proper signposted U-turn bay with deceleration lane.',
        ta: 'அந்த இடைவெளியை நிரந்தரமாக மூட வேண்டுமா அல்லது பாதுகாப்பான U-திருப்பமாக மாற்ற வேண்டுமா என்பதைக் குறிப்பிடவும்.',
        hi: 'बताएँ कि इस अवैध कट को बंद किया जाए या सही साइनबोर्ड व टर्निंग बे के साथ सुरक्षित यू-टर्न बनाया जाए।',
        ml: 'ഈ വിടവ് അടയ്ക്കണോ അതോ സുരക്ഷിതമായ യു-ടേൺ ആക്കി മാറ്റണോ എന്ന് വ്യക്തമാക്കുക.',
        kn: 'ಈ ಗ್ಯಾಪ್ ಮುಚ್ಚಬೇಕೇ ಅಥವಾ ಸುರಕ್ಷಿತ ಯು-ಟರ್ನ್ ಮಾಡಬೇಕೇ ಎಂಬುದನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಿ.',
        te: 'ఈ గ్యాప్‌ను మూసివేయాలా లేదా సురಕ್ಷಿತ యు-టర్న్ గా మార్చాలా అనేది స్పష్టంగా పేర్కొనండి.',
      },
    ],
    draftSubject: 'Complaint: Unsafe Median Gap / Sightline Obstruction Causing Accidents',
    draftRequest:
      'close this unsafe median cut (or redesign it with proper deceleration lanes and warning signage) and clear the sightline obstruction immediately',
  },
];

export const ROAD_JURISDICTIONS: RoadJurisdiction[] = [
  {
    id: 'city-town',
    title: {
      en: 'City / Town / Corporation Road',
      ta: 'நகர / மாநகராட்சி / பேரூராட்சி சாலை',
      hi: 'शहर / कस्बा / नगर निगम सड़क',
      ml: 'നഗര / മുനിസിപ്പൽ / കോർപ്പറേഷൻ റോഡ്',
      kn: 'ನಗರ / ಪಟ್ಟಣ / ಮಹಾನಗರ ಪಾಲಿಕೆ ರಸ್ತೆ',
      te: 'నగర / పట్టణ / మున్సిపల్ కార్పొరేషన్ రోడ్డు',
    },
    roadExamples: {
      en: 'Inner streets, main city avenues, local crossroads, school/market roads',
      ta: 'நகர உட்புற சாலைகள், நாற்சந்திகள், பள்ளி/சந்தை சாலைகள்',
      hi: 'शहर की मुख्य सड़कें, स्थानीय चौराहे, स्कूल/बाज़ार मार्ग',
      ml: 'നഗരത്തിലെ പ്രധാന റോഡുകൾ, കവലകൾ, സ്കൂൾ/മാർക്കറ്റ് റോഡുകൾ',
      kn: 'ನಗರದ ಒಳ ರಸ್ತೆಗಳು, ಸ್ಥಳೀಯ ಜಂಕ್ಷನ್‌ಗಳು, ಶಾಲೆ/ಮಾರುಕಟ್ಟೆ ರಸ್ತೆಗಳು',
      te: 'పట్టణ అంతర్గత రోడ్లు, స్థానిక కూడళ్లు, పాఠశాల/మార్కెట్ రోడ్లు',
    },
    primaryAuthorityByIssue: {
      'need-divider': {
        en: 'Municipal Corporation / Municipality Engineering Wing + City Traffic Police (Joint Approval)',
        ta: 'மாநகராட்சி / நகராட்சி பொறியியல் பிரிவு + நகர போக்குவரத்து காவல்',
        hi: 'नगर निगम / नगरपालिका इंजीनियरिंग विभाग + शहर ट्रैफ़िक पुलिस',
        ml: 'മുനിസിപ്പൽ കോർപ്പറേഷൻ എഞ്ചിനീയറിംഗ് വിഭാഗം + സിറ്റി ട്രാഫിക് പോലീസ്',
        kn: 'ಮಹಾನಗರ ಪಾಲಿಕೆ ಎಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ + ನಗರ ಸಂಚಾರ ಪೊಲೀಸ್',
        te: 'మున్సిపల్ కార్పొరేషన్ ఇంజనీరింగ్ విభాగం + సిటీ ట్రాఫిక్ పోలీస్',
      },
      'need-signal': {
        en: 'City Traffic Police (DCP / SP Traffic) + Smart City / Municipal Traffic Engineering Cell',
        ta: 'நகர போக்குவரத்து காவல் (DCP / SP) + மாநகராட்சி போக்குவரத்துப் பிரிவு',
        hi: 'शहर ट्रैफ़िक पुलिस (DCP / SP ट्रैफ़िक) + नगर निगम ट्रैफ़िक सेल',
        ml: 'സിറ്റി ട്രാഫിക് പോലീസ് (DCP / SP) + മുനിസിപ്പൽ ട്രാഫിക് വിഭാഗം',
        kn: 'ನಗರ ಸಂಚಾರ ಪೊಲೀಸ್ (DCP / SP) + ಪಾಲಿಕೆ ಟ್ರಾಫಿಕ್ ಸೆಲ್',
        te: 'సిటీ ట్రాఫిక్ పోలీస్ (DCP / SP) + మున్సిపల్ ట్రాఫిక్ ఇంజనీరింగ్ సెల్',
      },
      'potholes-damage': {
        en: 'Municipal Corporation / Municipality / Town Panchayat (Ward Road Engineer)',
        ta: 'மாநகராட்சி / நகராட்சி / பேரூராட்சி (வார்டு சாலைப் பொறியாளர்)',
        hi: 'नगर निगम / नगरपालिका / नगर पंचायत (वार्ड रोड इंजीनियर)',
        ml: 'കോർപ്പറേഷൻ / മുനിസിപ്പാലിറ്റി / പഞ്ചായത്ത് (വാർഡ് എഞ്ചിനീയർ)',
        kn: 'ಮಹಾನಗರ ಪಾಲಿಕೆ / ನಗರಸಭೆ / ಪುರಸಭೆ (ವಾರ್ಡ್ ಎಂಜಿನಿಯರ್)',
        te: 'మున్సిపల్ కార్పొరేషన్ / మున్సిపాలిటీ / పంచాయతీ (వార్డు రోడ్ ఇంజనీర్)',
      },
      'missing-zebra-bump': {
        en: 'City Traffic Police + Municipal Corporation Roads Wing',
        ta: 'நகர போக்குவரத்து காவல் + மாநகராட்சி சாலைப் பிரிவு',
        hi: 'शहर ट्रैफ़िक पुलिस + नगर निगम सड़क विभाग',
        ml: 'സിറ്റി ട്രാഫിക് പോലീസ് + മുനിസിപ്പൽ റോഡ് വിഭാഗം',
        kn: 'ನಗರ ಸಂಚಾರ ಪೊಲೀಸ್ + ಪಾಲಿಕೆ ರಸ್ತೆ ವಿಭಾಗ',
        te: 'సిటీ ట్రాఫిక్ పోలీస్ + మున్సిపల్ రోడ్ల విభాగం',
      },
      'streetlights-blindspot': {
        en: 'Municipal Electrical / Streetlight Wing (for lights) & City Traffic Police (for convex mirrors/signs)',
        ta: 'மாநகராட்சி மின்விளக்கு பிரிவு & போக்குவரத்து காவல் (வளைவுக் கண்ணாடி)',
        hi: 'नगर निगम स्ट्रीटलाइट विभाग व ट्रैफ़िक पुलिस (कॉन्वेक्स मिरर हेतु)',
        ml: 'മുനിസിപ്പൽ ഇലക്ട്രിക്കൽ വിഭാഗം & ട്രാഫിക് പോലീസ്',
        kn: 'ಪಾಲಿಕೆ ವಿದ್ಯುತ್ ವಿಭಾಗ ಮತ್ತು ಸಂಚಾರ ಪೊಲೀಸ್',
        te: 'మున్సిపల్ స్ట్రీట్‌లైట్ విభాగం & సిటీ ట్రాఫిక్ పోలీస్',
      },
      'illegal-median-cut': {
        en: 'City Traffic Police + Municipal Corporation Enforcement & Roads Wing',
        ta: 'நகர போக்குவரத்து காவல் + மாநகராட்சி சாலைப் பிரிவு',
        hi: 'शहर ट्रैफ़िक पुलिस + नगर निगम प्रवर्तन एवं सड़क विभाग',
        ml: 'സിറ്റി ട്രാഫിക് പോലീസ് + മുനിസിപ്പൽ റോഡ് എൻഫോഴ്സ്മെന്റ് വിഭാഗം',
        kn: 'ನಗರ ಸಂಚಾರ ಪೊಲೀಸ್ + ಪಾಲಿಕೆ ರಸ್ತೆ ವಿಭಾಗ',
        te: 'సిటీ ట్రాఫిక్ పోలీస్ + మున్సిపల్ ఎన్‌ఫోర్స్‌మెంట్ విభాగం',
      },
    },
    submissionChannels: {
      en: 'Use your city Municipal Helpline/App, City Traffic Police X/Portal, or State CM Grievance Portal.',
      ta: 'மாநகராட்சி செயலி/எண், நகர போக்குவரத்து காவல் தளம் அல்லது மாநில முதல்வர் புகார் பிரிவைப் பயன்படுத்தவும்.',
      hi: 'अपने शहर के नगर निगम हेल्पलाइन/ऐप, ट्रैफ़िक पुलिस पोर्टल या राज्य मुख्यमंत्री शिकायत पोर्टल का उपयोग करें।',
      ml: 'കോർപ്പറേഷൻ ഹെൽപ്പ്‌ലൈൻ/ആപ്പ്, ട്രാഫിക് പോലീസ് അല്ലെങ്കിൽ സംസ്ഥാന സി.എം. പോർട്ടൽ ഉപയോഗിക്കുക.',
      kn: 'ನಗರ ಪಾಲಿಕೆ ಸಹಾಯವಾಣಿ/ಆ್ಯಪ್, ಟ್ರಾಫಿಕ್ ಪೊಲೀಸ್ ಅಥವಾ ರಾಜ್ಯ ಸಿಎಂ ಪೋರ್ಟಲ್ ಬಳಸಿ.',
      te: 'మీ నగర మున్సిపల్ హెల్ప్‌లైన్/యాప్, ట్రాఫిక్ పోలీస్ లేదా రాష్ట్ర సీఎం పోర్టల్ ఉపయోగించండి.',
    },
    authorityRecipientLine:
      'The Municipal Commissioner / City Engineer & Deputy Commissioner of Police (Traffic)',
  },
  {
    id: 'state-highway',
    title: {
      en: 'State Highway (SH) / District Road',
      ta: 'மாநில நெடுஞ்சாலை (SH) / மாவட்ட சாலை',
      hi: 'राज्य राजमार्ग (SH) / जिला सड़क',
      ml: 'സംസ്ഥാന പാത (SH) / ജില്ലാ റോഡ്',
      kn: 'ರಾಜ್ಯ ಹೆದ್ದಾರಿ (SH) / ಜಿಲ್ಲಾ ರಸ್ತೆ',
      te: 'రాష్ట్ర రహదారి (SH) / జిల్లా రోడ్డు',
    },
    roadExamples: {
      en: 'Inter-town highways, rural connecting roads, town outskirts junctions',
      ta: 'நகரங்களை இணைக்கும் மாநில நெடுஞ்சாலைகள், புறநகர் சந்திப்புகள்',
      hi: 'कस्बों को जोड़ने वाले राज्य राजमार्ग, बाहरी चौराहे और जिला सड़कें',
      ml: 'പട്ടണങ്ങളെ ബന്ധിപ്പിക്കുന്ന സംസ്ഥാന പാതകൾ, ജില്ലാ റോഡുകൾ',
      kn: 'ಪಟ್ಟಣಗಳನ್ನು ಸಂಪರ್ಕಿಸುವ ರಾಜ್ಯ ಹೆದ್ದಾರಿಗಳು, ಜಿಲ್ಲಾ ರಸ್ತೆಗಳು',
      te: 'పట్టణాలను కలిపే రాష్ట్ర రహదారులు, జిల్లా రోడ్లు & జంక్షన్లు',
    },
    primaryAuthorityByIssue: {
      'need-divider': {
        en: 'State Highways / PWD Department (Division Engineer) + District Road Safety Committee (DRSC)',
        ta: 'மாநில நெடுஞ்சாலை / பொதுப்பணித் துறை + மாவட்ட சாலைப் பாதுகாப்புக் குழு (DRSC)',
        hi: 'राज्य लोक निर्माण / राजमार्ग विभाग (PWD) + जिला सड़क सुरक्षा समिति (DRSC)',
        ml: 'സംസ്ഥാന പൊതുമരാമത്ത് വകുപ്പ് (PWD) + ജില്ലാ റോഡ് സുരക്ഷാ സമിതി (DRSC)',
        kn: 'ರಾಜ್ಯ ಲೋಕೋಪಯೋಗಿ / ಹೆದ್ದಾರಿ ಇಲಾಖೆ (PWD) + ಜಿಲ್ಲಾ ರಸ್ತೆ ಸುರಕ್ಷತಾ ಸಮಿತಿ',
        te: 'రాష్ట్ర రోడ్లు & భవనాల శాఖ (R&B / PWD) + జిల్లా రోడ్డు భద్రతా కమిటీ (DRSC)',
      },
      'need-signal': {
        en: 'District SP (Traffic) + State Highways / PWD Division + District Collector (DRSC Chair)',
        ta: 'மாவட்ட காவல் கண்காணிப்பாளர் (SP) + நெடுஞ்சாலைத் துறை + மாவட்ட ஆட்சியர்',
        hi: 'जिला पुलिस अधीक्षक (SP) + राज्य राजमार्ग/PWD + जिला कलेक्टर (DRSC अध्यक्ष)',
        ml: 'ജില്ലാ പോലീസ് മേധാവി (SP) + PWD + ജില്ലാ കളക്ടർ (DRSC അധ്യക്ഷൻ)',
        kn: 'ಜಿಲ್ಲಾ ಪೊಲೀಸ್ ವರಿಷ್ಠಾಧಿಕಾರಿ (SP) + PWD + ಜಿಲ್ಲಾಧಿಕಾರಿ (DRSC ಅಧ್ಯಕ್ಷರು)',
        te: 'జిల్లా ఎస్పీ (SP) + R&B / PWD + జిల్లా కలెక్టర్ (DRSC చైర్మన్)',
      },
      'potholes-damage': {
        en: 'State PWD / Highways & Rural Works Department + State CM Grievance Portal',
        ta: 'மாநில நெடுஞ்சாலை & பொதுப்பணித் துறை (PWD) + முதல்வர் தனிப்பிரிவு',
        hi: 'राज्य लोक निर्माण विभाग (PWD / R&B) + राज्य मुख्यमंत्री शिकायत पोर्टल',
        ml: 'സംസ്ഥാന പൊതുമരാമത്ത് വകുപ്പ് (PWD) + സി.എം. പരാതി പോർട്ടൽ',
        kn: 'ರಾಜ್ಯ ಲೋಕೋಪಯೋಗಿ ಇಲಾಖೆ (PWD) + ರಾಜ್ಯ ಸಿಎಂ ಪೋರ್ಟಲ್',
        te: 'రాష్ట్ర R&B / పంచాయతీ రాజ్ ఇంజనీరింగ్ శాఖ + రాష్ట్ర సీఎం పోర్టల్',
      },
      'missing-zebra-bump': {
        en: 'State Highways / PWD Engineer + District Road Safety Committee (Collectorate)',
        ta: 'மாநில நெடுஞ்சாலை பொறியாளர் + மாவட்ட ஆட்சியர் சாலைப் பாதுகாப்புக் குழு',
        hi: 'राज्य राजमार्ग / PWD इंजीनियर + जिला सड़क सुरक्षा समिति',
        ml: 'PWD റോഡ് വിഭാഗം + ജില്ലാ റോഡ് സുരക്ഷാ സമിതി',
        kn: 'PWD ಎಂಜಿನಿಯರ್ + ಜಿಲ್ಲಾ ರಸ್ತೆ ಸುರಕ್ಷತಾ ಸಮಿತಿ',
        te: 'R&B / PWD ఇంజనీర్ + జిల్లా రోడ్డు భద్రతా కమిటీ',
      },
      'streetlights-blindspot': {
        en: 'Local Panchayat / Municipality (lights) + State PWD / Highways (curve mirrors & warning boards)',
        ta: 'உள்ளாட்சி (விளக்கு) + மாநில நெடுஞ்சாலைத் துறை (வளைவுக் கண்ணாடி & பலகை)',
        hi: 'स्थानीय निकाय (लाइट) + राज्य PWD (कर्व मिरर व साइनबोर्ड)',
        ml: 'തദ്ദേശ സ്ഥാപനം (ലൈറ്റ്) + PWD (മിറർ & സൈൻ ബോർഡുകൾ)',
        kn: 'ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ (ದೀಪ) + PWD (ಕನ್ನಡಿ ಮತ್ತು ಸೂಚನಾ ಫಲಕ)',
        te: 'స్థానిక సంస్థ (లైట్లు) + రాష్ట్ర R&B / PWD (అద్దాలు & బోర్డులు)',
      },
      'illegal-median-cut': {
        en: 'State Highways / PWD + District Police & Revenue Authorities',
        ta: 'மாநில நெடுஞ்சாலைத் துறை + மாவட்ட காவல் & வருவாய்த் துறை',
        hi: 'राज्य राजमार्ग / PWD + जिला पुलिस एवं प्रशासन',
        ml: 'സംസ്ഥാന PWD + ജില്ലാ പോലീസ്',
        kn: 'ರಾಜ್ಯ ಹೆದ್ದಾರಿ / PWD + ಜಿಲ್ಲಾ ಪೊಲೀಸ್',
        te: 'రాష్ట్ర R&B / PWD + జిల్లా పోలీసు శాఖ',
      },
    },
    submissionChannels: {
      en: 'Submit at the District Collectorate Grievance Day (DRSC) or online via your State CM Grievance Portal with GPS pin & photos.',
      ta: 'மாவட்ட ஆட்சியர் மக்கள் குறைதீர் நாள் (DRSC) அல்லது மாநில முதல்வர் இணையதளத்தில் GPS & புகைப்படத்துடன் புகார் அளிக்கவும்.',
      hi: 'जिला कलेक्टर जनसुनवाई (जिला सड़क सुरक्षा समिति) या राज्य मुख्यमंत्री शिकायत पोर्टल पर GPS और फ़ोटो के साथ शिकायत दर्ज करें।',
      ml: 'ജില്ലാ കളക്ടറേറ്റ് (DRSC) അല്ലെങ്കിൽ സംസ്ഥാന സി.എം. പരാതി പോർട്ടലിൽ GPS ലൊക്കേഷനും ഫോട്ടോയും സഹിതം നൽകുക.',
      kn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ ಕಚೇರಿಯ ಜನಸ್ಪಂದನ (DRSC) ಅಥವಾ ರಾಜ್ಯ ಸಿಎಂ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫೋಟೋ ಹಾಗೂ GPS ಪಿನ್ ಜೊತೆ ದೂರು ನೀಡಿ.',
      te: 'జిల్లా కలెక్టరేట్ ప్రజావాణి (DRSC) లేదా రాష్ట్ర సీఎం పోర్టల్‌లో GPS పిన్ మరియు ఫొటోలతో ఫిర్యాదు చేయండి.',
    },
    authorityRecipientLine:
      'The District Collector (Chairperson, District Road Safety Committee) & Executive Engineer, State Highways / PWD',
  },
  {
    id: 'national-highway',
    title: {
      en: 'National Highway (NH) / Expressway',
      ta: 'தேசிய நெடுஞ்சாலை (NH) / விரைவுச்சாலை',
      hi: 'राष्ट्रीय राजमार्ग (NH) / एक्सप्रेसवे',
      ml: 'ദേശീയപാത (NH) / എക്സ്പ്രസ്‌വേ',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ (NH) / ಎಕ್ಸ್‌ಪ್ರೆಸ್‌ವೇ',
      te: 'జాతీయ రహదారి (NH) / ఎక్స్‌ప్రెస్‌వే',
    },
    roadExamples: {
      en: 'NH-44, NH-48, toll corridors, bypasses, highway cross-junctions',
      ta: 'NH-44, NH-48, டோல் சாலைகள், புறவழிச்சாலை சந்திப்புகள்',
      hi: 'NH-44, NH-48, टोल कॉरिडोर, बाईपास, हाईवे क्रॉस-जंक्शन',
      ml: 'NH-66, NH-544, ടോൾ ഇടനാഴികൾ, ബൈപാസ് ജംഗ്ഷനുകൾ',
      kn: 'NH-44, NH-48, NH-75, ಟೋಲ್ ಕಾರಿಡಾರ್‌ಗಳು, ಬೈಪಾಸ್ ಜಂಕ್ಷನ್‌ಗಳು',
      te: 'NH-44, NH-65, NH-16, టోల్ కారిడార్లు, బైపాస్ కూడళ్లు',
    },
    primaryAuthorityByIssue: {
      'need-divider': {
        en: 'NHAI Regional Office / Project Director (1033 & Rajmargyatra) + MoRTH via CPGRAMS',
        ta: 'NHAI மண்டல அலுவலகம் / திட்ட இயக்குநர் (1033 & Rajmargyatra) + MoRTH (CPGRAMS)',
        hi: 'NHAI क्षेत्रीय कार्यालय / परियोजना निदेशक (1033 व राजमार्गयात्रा) + CPGRAMS',
        ml: 'NHAI പ്രോജക്ട് ഡയറക്ടർ (1033 & രാജ്‌മാർഗ്‌യാത്ര) + MoRTH (CPGRAMS)',
        kn: 'NHAI ಪ್ರಾದೇಶಿಕ ಕಚೇರಿ / ಯೋಜನಾ ನಿರ್ದೇಶಕರು (1033 ಮತ್ತು ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ) + CPGRAMS',
        te: 'NHAI ప్రాజెక్ట్ డైరెక్టర్ (1033 & రాజ్‌మార్గ్‌యాత్ర) + MoRTH (CPGRAMS)',
      },
      'need-signal': {
        en: 'NHAI Project Director (Blackspot / Blinker / Underpass cell) + District Collector (DRSC)',
        ta: 'NHAI திட்ட இயக்குநர் (பிளாக்ஸ்பாட் / எச்சரிக்கை விளக்கு பிரிவு) + மாவட்ட ஆட்சியர்',
        hi: 'NHAI परियोजना निदेशक (ब्लैकस्पॉट / सिग्नल सेल) + जिला सड़क सुरक्षा समिति',
        ml: 'NHAI പ്രോജക്ട് ഡയറക്ടർ (ബ്ലാക്ക്‌സ്പോട്ട് വിഭാഗം) + ജില്ലാ കളക്ടർ',
        kn: 'NHAI ಯೋಜನಾ ನಿರ್ದೇಶಕರು (ಬ್ಲ್ಯಾಕ್‌ಸ್ಪಾಟ್ ವಿಭಾಗ) + ಜಿಲ್ಲಾಧಿಕಾರಿ',
        te: 'NHAI ప్రాజెక్ట్ డైరెక్టర్ (బ్లాక్‌స్పాట్ సెల్) + జిల్లా కలెక్టర్ (DRSC)',
      },
      'potholes-damage': {
        en: 'NHAI 1033 Helpline & Rajmargyatra App (Geotagged Photo) — Concessionaire must repair under toll agreement',
        ta: 'NHAI 1033 & Rajmargyatra செயலி — டோல் ஒப்பந்தப்படி சரிசெய்யப்பட வேண்டும்',
        hi: 'NHAI 1033 हेल्पलाइन व राजमार्गयात्रा ऐप (जियोटैग फ़ोटो) — टोल अनुबंध के तहत मरम्मत अनिवार्य',
        ml: 'NHAI 1033 ഹെൽപ്പ്‌ലൈൻ & രാജ്‌മാർഗ്‌യാത്ര ആപ്പ് — ടോൾ കരാർ പ്രകാരം അറ്റകുറ്റപ്പണി നിർബന്ധം',
        kn: 'NHAI 1033 ಸಹಾಯವಾಣಿ ಮತ್ತು ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ ಆ್ಯಪ್ — ಟೋಲ್ ಒಪ್ಪಂದದಂತೆ ದುರಸ್ತಿ ಕಡ್ಡಾಯ',
        te: 'NHAI 1033 హెల్ప్‌లైన్ & రాజ్‌మార్గ్‌యాత్ర యాప్ — టోల్ ఒప్పందం ప్రకారం మరమ్మతు తప్పనిసరి',
      },
      'missing-zebra-bump': {
        en: 'NHAI (for service roads, rumble strips, foot-over-bridge & signboards) via Rajmargyatra / CPGRAMS',
        ta: 'NHAI (சர்வீஸ் சாலை, ரம்பிள் ஸ்ட்ரிப்ஸ், எச்சரிக்கைப் பலகை) — Rajmargyatra / CPGRAMS',
        hi: 'NHAI (सर्विस रोड, रंबल स्ट्रिप्स, फुट-ओवर-ब्रिज व साइनबोर्ड) — राजमार्गयात्रा / CPGRAMS',
        ml: 'NHAI (സർവീസ് റോഡ്, റംബിൾ സ്ട്രിപ്പ്, സൈൻ ബോർഡ്) — രാജ്‌മാർഗ്‌യാത്ര / CPGRAMS',
        kn: 'NHAI (ಸರ್ವಿಸ್ ರೋಡ್, ರಂಬಲ್ ಸ್ಟ್ರಿಪ್ಸ್, ಸೂಚನಾ ಫಲಕ) — ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ / CPGRAMS',
        te: 'NHAI (సర్వీస్ రోడ్, రంబుల్ స్ట్రిప్స్, సైన్ బోర్డులు) — రాజ్‌మార్గ్‌యాత్ర / CPGRAMS',
      },
      'streetlights-blindspot': {
        en: 'NHAI Toll Concessionaire / Project Implementation Unit (PIU) via 1033 & Rajmargyatra App',
        ta: 'NHAI டோல் நிர்வாகம் / PIU அலுவலகம் (1033 & Rajmargyatra செயலி)',
        hi: 'NHAI टोल प्रबंधन / PIU कार्यालय (1033 और राजमार्गयात्रा ऐप)',
        ml: 'NHAI ടോൾ കരാറുകാർ / PIU (1033 & രാജ്‌മാർഗ്‌യാത്ര)',
        kn: 'NHAI ಟೋಲ್ ನಿರ್ವಹಣೆ / PIU ಕಚೇರಿ (1033 ಮತ್ತು ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ)',
        te: 'NHAI టోల్ నిర్వహణ / PIU (1033 & రాజ్‌మార్గ్‌యాత్ర యాప్)',
      },
      'illegal-median-cut': {
        en: 'NHAI Project Implementation Unit (PIU) + Highway Patrol Police (1033 / 112)',
        ta: 'NHAI திட்டப் பிரிவு (PIU) + நெடுஞ்சாலை ரோந்து காவல் (1033 / 112)',
        hi: 'NHAI परियोजना इकाई (PIU) + हाईवे पेट्रोल पुलिस (1033 / 112)',
        ml: 'NHAI പ്രോജക്ട് യൂണിറ്റ് (PIU) + ഹൈവേ പട്രോൾ പോലീസ് (1033 / 112)',
        kn: 'NHAI ಯೋಜನಾ ಘಟಕ (PIU) + ಹೆದ್ದಾರಿ ಗಸ್ತು ಪೊಲೀಸ್ (1033 / 112)',
        te: 'NHAI ప్రాజెక్ట్ యూనిట్ (PIU) + హైవే పెట్రోల్ పోలీస్ (1033 / 112)',
      },
    },
    submissionChannels: {
      en: 'Call 1033 or upload geotagged photos in the Rajmargyatra app; for structural fixes (divider/signal/blackspot), also file on CPGRAMS (pgportal.gov.in) under MoRTH.',
      ta: '1033-க்கு அழைக்கவும் அல்லது Rajmargyatra செயலியில் புகைப்படம் பதிவேற்றவும்; நிரந்தரத் தீர்வுக்கு CPGRAMS (pgportal.gov.in)-இல் MoRTH கீழ் புகார் அளிக்கவும்.',
      hi: '1033 पर कॉल करें या राजमार्गयात्रा ऐप में जियोटैग फ़ोटो अपलोड करें; स्थायी समाधान के लिए CPGRAMS (pgportal.gov.in) पर MoRTH के अंतर्गत शिकायत दर्ज करें।',
      ml: '1033-ൽ വിളിക്കുകയോ രാജ്‌മാർഗ്‌യാത്ര ആപ്പിൽ ഫോട്ടോ നൽകുകയോ ചെയ്യുക; സ്ഥിരമായ മാറ്റത്തിനായി CPGRAMS (pgportal.gov.in)-ൽ MoRTH-ന് പരാതി നൽകുക.',
      kn: '1033 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ ಆ್ಯಪ್‌ನಲ್ಲಿ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ; ಶಾಶ್ವತ ಪರಿಹಾರಕ್ಕೆ CPGRAMS (pgportal.gov.in) ನಲ್ಲಿ MoRTH ಅಡಿಯಲ್ಲಿ ದೂರು ನೀಡಿ.',
      te: '1033 కు కాల్ చేయండి లేదా రాజ్‌మార్గ్‌యాత్ర యాప్‌లో ఫొటోలు అప్‌లోడ్ చేయండి; శాశ్వత పరిష్కారం కోసం CPGRAMS (pgportal.gov.in) లో MoRTH కింద ఫిర్యాదు చేయండి.',
    },
    authorityRecipientLine:
      'The Project Director, National Highways Authority of India (NHAI) & Ministry of Road Transport and Highways (MoRTH)',
  },
];

export const STATE_REPORT_PORTALS: StateReportPortals[] = [
  {
    stateId: 'all-india',
    stateName: {
      en: 'All India (National & Central Portals)',
      ta: 'இந்தியா முழுவதும் (தேசிய இணையதளங்கள்)',
      hi: 'संपूर्ण भारत (राष्ट्रीय पोर्टल)',
      ml: 'അഖിലേന്ത്യ (ദേശീയ പോർട്ടലുകൾ)',
      kn: 'ಅಖಿಲ ಭಾರತ (ರಾಷ್ಟ್ರೀಯ ಪೋರ್ಟಲ್‌ಗಳು)',
      te: 'అఖిల భారతదేశం (జాతీయ పోర్టల్స్)',
    },
    portals: [
      {
        name: {
          en: 'CPGRAMS (Central Govt Grievance Portal)',
          ta: 'CPGRAMS (மத்திய அரசு புகார் தளம்)',
          hi: 'CPGRAMS (केंद्र सरकार शिकायत पोर्टल)',
          ml: 'CPGRAMS (കേന്ദ്ര സർക്കാർ പരാതി പോർട്ടൽ)',
          kn: 'CPGRAMS (ಕೇಂದ್ರ ಸರ್ಕಾರದ ದೂರು ಪೋರ್ಟಲ್)',
          te: 'CPGRAMS (కేంద్ర ప్రభుత్వ ఫిర్యాదుల పోర్టల్)',
        },
        detail: {
          en: 'Official portal to lodge trackable complaints under Ministry of Road Transport & Highways (MoRTH) / NHAI.',
          ta: 'சாலைப் போக்குவரத்து & நெடுஞ்சாலை அமைச்சகம் (MoRTH) / NHAI மீது கண்காணிக்கக்கூடிய புகார் அளிக்க.',
          hi: 'सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH) / NHAI से जुड़ी ट्रैक करने योग्य शिकायत दर्ज करने का आधिकारिक पोर्टल।',
          ml: 'MoRTH / NHAI എന്നിവയ്ക്ക് കീഴിൽ ട്രാക്ക് ചെയ്യാവുന്ന പരാതികൾ നൽകാനുള്ള ഔദ്യോഗിക പോർട്ടൽ.',
          kn: 'MoRTH / NHAI ಅಡಿಯಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಬಹುದಾದ ದೂರುಗಳನ್ನು ಸಲ್ಲಿಸುವ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.',
          te: 'MoRTH / NHAI కింద ట్రాక్ చేయగల ఫిర్యాదులు నమోదు చేసే అధికారిక పోర్టల్.',
        },
        url: 'https://pgportal.gov.in',
      },
      {
        name: {
          en: 'NHAI Highway Helpline & Rajmargyatra App',
          ta: 'NHAI நெடுஞ்சாலை உதவி எண் & Rajmargyatra செயலி',
          hi: 'NHAI राजमार्ग हेल्पलाइन और राजमार्गयात्रा ऐप',
          ml: 'NHAI ഹൈവേ ഹെൽപ്പ്‌ലൈൻ & രാജ്‌മാർഗ്‌യാത്ര ആപ്പ്',
          kn: 'NHAI ಹೆದ್ದಾರಿ ಸಹಾಯವಾಣಿ ಮತ್ತು ರಾಜ್‌ಮಾರ್ಗ್‌ಯಾತ್ರಾ ಆ್ಯಪ್',
          te: 'NHAI హైవే హెల్ప్‌లైన్ & రాజ్‌మార్గ్‌యాత్ర యాప్',
        },
        detail: {
          en: '24×7 toll-free 1033 & official NHAI website/app for geotagged highway hazards, broken medians, and signals.',
          ta: '24×7 கட்டணமில்லா 1033 எண் & நெடுஞ்சாலை பழுது புகார்களுக்கு.',
          hi: '24×7 टोल-फ्री 1033 और राजमार्गयात्रा ऐप पर जियोटैग फ़ोटो सहित शिकायत के लिए।',
          ml: 'ഹൈവേ അപകടസാധ്യതകൾ റിപ്പോർട്ട് ചെയ്യാൻ 24×7 ടോൾ-ഫ്രീ 1033 & NHAI പോർട്ടൽ.',
          kn: 'ಹೆದ್ದಾರಿ ಅಪಾಯಗಳನ್ನು ವರದಿ ಮಾಡಲು 24×7 ಉಚಿತ 1033 ಮತ್ತು NHAI ಪೋರ್ಟಲ್.',
          te: 'హైవే సమస్యలను నివేదించడానికి 24×7 టోల్-ఫ్రీ 1033 & NHAI పోర్టల్.',
        },
        phone: '1033',
        url: 'https://nhai.gov.in',
      },
    ],
  },
  {
    stateId: 'tamil-nadu',
    stateName: {
      en: 'Tamil Nadu',
      ta: 'தமிழ்நாடு',
      hi: 'तमिलनाडु',
      ml: 'തമിഴ്നാട്',
      kn: 'ತಮಿಳುನಾಡು',
      te: 'తమిళనాడు',
    },
    portals: [
      {
        name: {
          en: 'Mudhalvarin Mugavari / TN CM Helpline',
          ta: 'முதல்வரின் முகவரி / தமிழ்நாடு முதல்வர் உதவி எண்',
          hi: 'तमिलनाडु मुख्यमंत्री हेल्पलाइन (1100)',
          ml: 'തമിഴ്നാട് സി.എം. ഹെൽപ്പ്‌ലൈൻ (1100)',
          kn: 'ತಮಿಳುನಾಡು ಸಿಎಂ ಸಹಾಯವಾಣಿ (1100)',
          te: 'తమిళనాడు సీఎం హెల్ప్‌లైన్ (1100)',
        },
        detail: {
          en: 'Toll-free 1100 & portal for State Highways, Municipal roads, District Road Safety & Traffic Police coordination.',
          ta: 'மாநில நெடுஞ்சாலை, நகராட்சி சாலைகள் & போக்குவரத்து காவல் புகார்களுக்கு 1100 மற்றும் இணையதளம்.',
          hi: 'राज्य राजमार्ग, नगर पालिका सड़कों और ट्रैफ़िक पुलिस समन्वय के लिए 1100 व पोर्टल।',
          ml: 'സംസ്ഥാന പാത, മുനിസിപ്പൽ റോഡ് പരാതികൾക്കായി 1100 ഹെൽപ്പ്‌ലൈനും പോർട്ടലും.',
          kn: 'ರಾಜ್ಯ ಹೆದ್ದಾರಿ ಮತ್ತು ನಗರ ರಸ್ತೆ ದೂರುಗಳಿಗಾಗಿ 1100 ಸಹಾಯವಾಣಿ ಮತ್ತು ಪೋರ್ಟಲ್.',
          te: 'రాష్ట్ర రహదారులు మరియు మున్సిపల్ రోడ్ల ఫిర్యాదుల కోసం 1100 హెల్ప్‌లైన్ & పోర్టల్.',
        },
        phone: '1100',
        url: 'https://cmhelpline.tnega.org',
      },
      {
        name: {
          en: 'Greater Chennai Corporation (Namma Chennai)',
          ta: 'சென்னை மாநகராட்சி (நம்ம சென்னை)',
          hi: 'ग्रेटर चेन्नई कॉर्पोरेशन (1913)',
          ml: 'ഗ്രേറ്റർ ചെന്നൈ കോർപ്പറേഷൻ (1913)',
          kn: 'ಗ್ರೇಟರ್ ಚೆನ್ನೈ ಕಾರ್ಪೊರೇಷನ್ (1913)',
          te: 'గ్రేటర్ చెన్నై కార్పొరేషన్ (1913)',
        },
        detail: {
          en: 'Call 1913 for Chennai potholes, dividers, streetlights, and pedestrian crossings (Traffic Police: 103).',
          ta: 'சென்னையில் சாலை குழி, தடுப்பான், தெருவிளக்கு புகார்களுக்கு 1913 (போக்குவரத்து காவல்: 103).',
          hi: 'चेन्नई में गड्ढों, डिवाइडर व स्ट्रीटलाइट के लिए 1913 पर कॉल करें (ट्रैफ़िक पुलिस: 103)।',
          ml: 'ചെന്നൈയിലെ റോഡ് കുഴികൾക്കും തെരുവുവിളക്കുകൾക്കും 1913-ൽ വിളിക്കുക.',
          kn: 'ಚೆನ್ನೈ ರಸ್ತೆ ಗುಂಡಿ ಮತ್ತು ಬೀದಿ ದೀಪ ದೂರುಗಳಿಗೆ 1913 ಗೆ ಕರೆ ಮಾಡಿ.',
          te: 'చెన్నైలో గుంతలు, డివైడర్లు, వీధి దీపాల కోసం 1913 కు కాల్ చేయండి.',
        },
        phone: '1913',
      },
    ],
  },
  {
    stateId: 'kerala',
    stateName: {
      en: 'Kerala',
      ta: 'கேரளா',
      hi: 'केरल',
      ml: 'കേരളം',
      kn: 'ಕೇರಳ',
      te: 'కేరళ',
    },
    portals: [
      {
        name: {
          en: 'Kerala CMO Public Grievance Redressal',
          ta: 'கேரளா முதல்வர் அலுவலக புகார் தளம்',
          hi: 'केरल मुख्यमंत्री जन शिकायत पोर्टल',
          ml: 'കേരള മുഖ്യമന്ത്രിയുടെ പരാതി പരിഹാര പോർട്ടൽ',
          kn: 'ಕೇರಳ ಸಿಎಂ ಸಾರ್ವಜನಿಕ ದೂರು ಪೋರ್ಟಲ್',
          te: 'కేరళ సీఎం ప్రజా ఫిర్యాదుల పోర్టల్',
        },
        detail: {
          en: 'Official portal for PWD Roads, District Road Safety Committee, and local civic road improvements.',
          ta: 'PWD சாலைகள் மற்றும் மாவட்ட சாலைப் பாதுகாப்புப் புகார்களுக்கான அதிகாரப்பூர்வ தளம்.',
          hi: 'PWD सड़कों और जिला सड़क सुरक्षा समिति से जुड़ी शिकायतों का आधिकारिक पोर्टल।',
          ml: 'PWD റോഡുകൾ, ജില്ലാ റോഡ് സുരക്ഷാ സമിതി എന്നിവയുമായി ബന്ധപ്പെട്ട പരാതികൾക്ക്.',
          kn: 'PWD ರಸ್ತೆಗಳು ಮತ್ತು ಜಿಲ್ಲಾ ರಸ್ತೆ ಸುರಕ್ಷತಾ ಸಮಿತಿ ದೂರುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.',
          te: 'PWD రోడ్లు మరియు జిల్లా రోడ్డు భద్రతా కమిటీ ఫిర్యాదుల కోసం అధికారిక పోర్టల్.',
        },
        url: 'https://cmo.kerala.gov.in',
      },
      {
        name: {
          en: 'Kerala Traffic Police Helpline',
          ta: 'கேரளா போக்குவரத்து காவல் உதவி',
          hi: 'केरल ट्रैफ़िक पुलिस हेल्पलाइन',
          ml: 'കേരള ട്രാഫിക് പോലീസ് ഹെൽപ്പ്‌ലൈൻ',
          kn: 'ಕೇರಳ ಸಂಚಾರ ಪೊಲೀಸ್ ಸಹಾಯವಾಣಿ',
          te: 'కేరళ ట్రాఫిక్ పోలీస్ హెల్ప్‌లైన్',
        },
        detail: {
          en: 'Call 1099 for hazardous junctions, missing signals, and highway blackspots.',
          ta: 'ஆபத்தான சந்திப்புகள் மற்றும் சிக்னல் தேவைக்கு 1099-ஐ அழைக்கவும்.',
          hi: 'खतरनाक चौराहों और सिग्नल की माँग के लिए 1099 पर कॉल करें।',
          ml: 'അപകടസാധ്യതയുള്ള കവലകളും സിഗ്നൽ ആവശ്യകതകളും അറിയിക്കാൻ 1099 വിളിക്കുക.',
          kn: 'ಅಪಾಯಕಾರಿ ಜಂಕ್ಷನ್‌ಗಳು ಮತ್ತು ಸಿಗ್ನಲ್ ಅಗತ್ಯಕ್ಕಾಗಿ 1099 ಗೆ ಕರೆ ಮಾಡಿ.',
          te: 'ప్రమాదకర కూడళ్లు మరియు సిగ్నల్ అవసరాల కోసం 1099 కు కాల్ చేయండి.',
        },
        phone: '1099',
      },
    ],
  },
  {
    stateId: 'karnataka',
    stateName: {
      en: 'Karnataka',
      ta: 'கர்நாடகா',
      hi: 'कर्नाटक',
      ml: 'കർണാടക',
      kn: 'ಕರ್ನಾಟಕ',
      te: 'కర్ణాటక',
    },
    portals: [
      {
        name: {
          en: 'Janaspandana (Karnataka iPGRS)',
          ta: 'ஜனஸ்பந்தனா (கர்நாடகா iPGRS)',
          hi: 'जनस्पंदन (कर्नाटक iPGRS)',
          ml: 'ജനസ്പന്ദന (കർണാടക iPGRS)',
          kn: 'ಜನಸ್ಪಂದನ (ಕರ್ನಾಟಕ iPGRS)',
          te: 'జనస్పందన (కర్ణాటక iPGRS)',
        },
        detail: {
          en: 'Statewide helpline 1902 & online portal covering PWD, State Highways, Municipal Councils, and Traffic Police.',
          ta: 'PWD, மாநில நெடுஞ்சாலை மற்றும் நகராட்சி புகார்களுக்கு 1902 & இணையதளம்.',
          hi: 'PWD, राज्य राजमार्ग, नगर परिषद और ट्रैफ़िक पुलिस शिकायतों हेतु 1902 व ऑनलाइन पोर्टल।',
          ml: 'PWD, സംസ്ഥാന പാത, മുനിസിപ്പൽ പരാതികൾക്ക് 1902 & ഓൺലൈൻ പോർട്ടൽ.',
          kn: 'PWD, ರಾಜ್ಯ ಹೆದ್ದಾರಿ, ಪಾಲಿಕೆ ಮತ್ತು ಸಂಚಾರ ಪೊಲೀಸ್ ದೂರುಗಳಿಗಾಗಿ 1902 ಮತ್ತು ಪೋರ್ಟಲ್.',
          te: 'PWD, రాష్ట్ర రహదారులు మరియు మున్సిపల్ ఫిర్యాదుల కోసం 1902 & ఆన్‌లైన్ పోర్టల్.',
        },
        phone: '1902',
        url: 'https://ipgrs.karnataka.gov.in',
      },
      {
        name: {
          en: 'BBMP Sahaaya (Bengaluru Civic)',
          ta: 'BBMP சஹாயா (பெங்களூரு)',
          hi: 'BBMP सहाया (बेंगलुरु)',
          ml: 'BBMP സഹായ (ബെംഗളൂരു)',
          kn: 'BBMP ಸಹಾಯ (ಬೆಂಗಳೂರು ನಾಗರಿಕ)',
          te: 'BBMP సహాయ (బెంగళూరు)',
        },
        detail: {
          en: 'Call 1533 for Bengaluru potholes, dividers, streetlights, and zebra markings (Traffic Police: 103).',
          ta: 'பெங்களூரு குழிகள், தடுப்பான், தெருவிளக்கு புகார்களுக்கு 1533.',
          hi: 'बेंगलुरु में गड्ढों, डिवाइडर व स्ट्रीटलाइट शिकायतों के लिए 1533।',
          ml: 'ബെംഗളൂരുവിലെ റോഡ് കുഴികൾക്കും തെരുവുവിളക്കുകൾക്കും 1533.',
          kn: 'ಬೆಂಗಳೂರು ರಸ್ತೆ ಗುಂಡಿ, ಡಿವೈಡರ್ ಮತ್ತು ಬೀದಿ ದೀಪ ದೂರುಗಳಿಗೆ 1533 ಗೆ ಕರೆ ಮಾಡಿ.',
          te: 'బెంగళూరులో గుంతలు, డివైడర్లు, వీధి దీపాల కోసం 1533 కు కాల్ చేయండి.',
        },
        phone: '1533',
      },
    ],
  },
  {
    stateId: 'telangana',
    stateName: {
      en: 'Telangana',
      ta: 'தெலுங்கானா',
      hi: 'तेलंगाना',
      ml: 'തെലങ്കാന',
      kn: 'ತೆಲಂಗಾಣ',
      te: 'తెలంగాణ',
    },
    portals: [
      {
        name: {
          en: 'Telangana Prajavani Grievance System',
          ta: 'தெலுங்கானா பிரஜாவாணி புகார் தளம்',
          hi: 'तेलंगाना प्रजावाणी शिकायत प्रणाली',
          ml: 'തെലങ്കാന പ്രജാവാണി പരാതി പോർട്ടൽ',
          kn: 'ತೆಲಂಗಾಣ ಪ್ರಜಾವಾಣಿ ದೂರು ವ್ಯವಸ್ಥೆ',
          te: 'తెలంగాణ ప్రజావాణి ఫిర్యాదుల వ్యవస్థ',
        },
        detail: {
          en: 'State & District Collectorate grievance portal for R&B highways, junctions, and road safety petitions.',
          ta: 'மாவட்ட ஆட்சியர் மற்றும் R&B நெடுஞ்சாலைப் புகார்களுக்கான அதிகாரப்பூர்வ தளம்.',
          hi: 'जिला कलेक्टर एवं R&B राजमार्ग सुरक्षा शिकायतों के लिए आधिकारिक पोर्टल।',
          ml: 'ജില്ലാ കളക്ടറേറ്റ് & R&B റോഡ് പരാതികൾക്കുള്ള ഔദ്യോഗിക പോർട്ടൽ.',
          kn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ ಮತ್ತು R&B ರಸ್ತೆ ದೂರುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.',
          te: 'జిల్లా కలెక్టరేట్ మరియు R&B రహదారుల భద్రతా ఫిర్యాదుల కోసం అధికారిక పోర్టల్.',
        },
        url: 'https://prajavani.telangana.gov.in',
      },
      {
        name: {
          en: 'GHMC Civic & Hyderabad Traffic Control',
          ta: 'GHMC & ஹைதராபாத் போக்குவரத்து கட்டுப்பாடு',
          hi: 'GHMC नागरिक व हैदराबाद ट्रैफ़िक कंट्रोल',
          ml: 'GHMC & ഹൈദരാബാദ് ട്രാഫിക് കൺട്രോൾ',
          kn: 'GHMC ಮತ್ತು ಹೈದರಾಬಾದ್ ಸಂಚಾರ ನಿಯಂತ್ರಣ',
          te: 'GHMC పౌర & హైదరాబాద్ ట్రాఫిక్ కంట్రోల్',
        },
        detail: {
          en: 'Call GHMC 040-21111111 for Hyderabad road dividers/potholes; 1039 for traffic signal issues.',
          ta: 'ஹைதராபாத் சாலைப் பழுதுக்கு 040-21111111; சிக்னல் புகார்களுக்கு 1039.',
          hi: 'हैदराबाद में सड़क सुधार हेतु 040-21111111; सिग्नल शिकायत के लिए 1039।',
          ml: 'ഹൈദരാബാദ് റോഡ് പരാതികൾക്ക് 040-21111111; സിഗ്നലുകൾക്ക് 1039.',
          kn: 'ಹೈದರಾಬಾದ್ ರಸ್ತೆ ದೂರುಗಳಿಗೆ 040-21111111; ಸಿಗ್ನಲ್‌ಗಳಿಗೆ 1039.',
          te: 'హైదరాబాద్ రోడ్ల మరమ్మతుకు 040-21111111; సిగ్నల్ సమస్యలకు 1039.',
        },
        phone: '040-21111111',
      },
    ],
  },
  {
    stateId: 'andhra-pradesh',
    stateName: {
      en: 'Andhra Pradesh',
      ta: 'ஆந்திரப் பிரதேசம்',
      hi: 'आंध्र प्रदेश',
      ml: 'ആന്ധ്രാപ്രദേശ്',
      kn: 'ಆಂಧ್ರಪ್ರದೇಶ',
      te: 'ఆంధ్రప్రదేశ్',
    },
    portals: [
      {
        name: {
          en: 'AP Public Grievance Redressal System (PGRS / 1902)',
          ta: 'ஆந்திரா மக்கள் புகார் தளம் (PGRS / 1902)',
          hi: 'आंध्र प्रदेश जन शिकायत प्रणाली (PGRS / 1902)',
          ml: 'ആന്ധ്രാപ്രദേശ് PGRS പോർട്ടൽ (1902)',
          kn: 'ಆಂಧ್ರಪ್ರದೇಶ PGRS ಪೋರ್ಟಲ್ (1902)',
          te: 'ఆంధ్రప్రదేశ్ ప్రజా ఫిర్యాదుల వ్యవస్థ (PGRS / 1902)',
        },
        detail: {
          en: 'Toll-free 1902 & meekosam.ap.gov.in for District Collectorate, R&B Roads, Municipal & Traffic complaints.',
          ta: 'மாவட்ட ஆட்சியர், R&B சாலைகள் & நகராட்சி புகார்களுக்கு 1902 மற்றும் இணையதளம்.',
          hi: 'जिला कलेक्टर, R&B सड़कों और नगर निगम शिकायतों हेतु 1902 व meekosam.ap.gov.in।',
          ml: 'ജില്ലാ കളക്ടറേറ്റ്, R&B റോഡുകൾ, മുനിസിപ്പൽ പരാതികൾക്കായി 1902.',
          kn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ, R&B ರಸ್ತೆ ಮತ್ತು ಪಾಲಿಕೆ ದೂರುಗಳಿಗಾಗಿ 1902.',
          te: 'జిల్లా కలెక్టరేట్, R&B రోడ్లు, మున్సిపల్ & ట్రాఫిక్ ఫిర్యాదుల కోసం 1902 మరియు పోర్టల్.',
        },
        phone: '1902',
        url: 'https://meekosam.ap.gov.in',
      },
    ],
  },
  {
    stateId: 'maharashtra',
    stateName: {
      en: 'Maharashtra',
      ta: 'மகாராஷ்டிரா',
      hi: 'महाराष्ट्र',
      ml: 'മഹാരാഷ്ട്ര',
      kn: 'ಮಹಾರಾಷ್ಟ್ರ',
      te: 'మహారాష్ట్ర',
    },
    portals: [
      {
        name: {
          en: 'Aaple Sarkar (Maharashtra Grievance Portal)',
          ta: 'ஆப்லே சர்கார் (மகாராஷ்டிரா புகார் தளம்)',
          hi: 'आपले सरकार (महाराष्ट्र शिकायत पोर्टल)',
          ml: 'ആപ്ലെ സർക്കാർ (മഹാരാഷ്ട്ര പോർട്ടൽ)',
          kn: 'ಆಪ್ಲೆ ಸರ್ಕಾರ್ (ಮಹಾರಾಷ್ಟ್ರ ದೂರು ಪೋರ್ಟಲ್)',
          te: 'ఆప్లే సర్కార్ (మహారాష్ట్ర ఫిర్యాదుల పోర్టల్)',
        },
        detail: {
          en: 'Official portal for PWD/MSRDC highways, Municipal Corporations, and District Road Safety Committees.',
          ta: 'PWD/MSRDC நெடுஞ்சாலை மற்றும் நகராட்சி சாலைப் புகார்களுக்கான அதிகாரப்பூர்வ தளம்.',
          hi: 'PWD/MSRDC राजमार्ग, नगर निगम और जिला सड़क सुरक्षा शिकायतों का आधिकारिक पोर्टल।',
          ml: 'PWD/MSRDC ഹൈവേകൾ, മുനിസിപ്പൽ റോഡ് പരാതികൾക്കുള്ള ഔദ്യോഗിക പോർട്ടൽ.',
          kn: 'PWD/MSRDC ಹೆದ್ದಾರಿ ಮತ್ತು ಪಾಲಿಕೆ ರಸ್ತೆ ದೂರುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.',
          te: 'PWD/MSRDC హైవేలు, మున్సిపల్ రోడ్ల ఫిర్యాదుల కోసం అధికారిక పోర్టల్.',
        },
        phone: '1800-120-8040',
        url: 'https://grievances.maharashtra.gov.in',
      },
      {
        name: {
          en: 'BMC Civic Helpline (Mumbai)',
          ta: 'BMC மாநகராட்சி உதவி (மும்பை)',
          hi: 'BMC नागरिक हेल्पलाइन (मुंबई - 1916)',
          ml: 'BMC സിവിക് ഹെൽപ്പ്‌ലൈൻ (മുംബൈ - 1916)',
          kn: 'BMC ನಾಗರಿಕ ಸಹಾಯವಾಣಿ (ಮುಂಬೈ - 1916)',
          te: 'BMC పౌర హెల్ప్‌లైన్ (ముంబై - 1916)',
        },
        detail: {
          en: '24×7 helpline 1916 for Mumbai potholes, streetlights, dividers, and waterlogging.',
          ta: 'மும்பையில் சாலை குழிகள், தெருவிளக்கு மற்றும் தடுப்பான் புகார்களுக்கு 1916.',
          hi: 'मुंबई में गड्ढों, स्ट्रीटलाइट, डिवाइडर व जलभराव शिकायतों हेतु 1916।',
          ml: 'മുംബൈയിലെ റോഡ് കുഴികൾക്കും തെരുവുവിളക്കുകൾക്കും 1916.',
          kn: 'ಮುಂಬೈ ರಸ್ತೆ ಗುಂಡಿ, ಬೀದಿ ದೀಪ ಮತ್ತು ಡಿವೈಡರ್ ದೂರುಗಳಿಗೆ 1916.',
          te: 'ముంబైలో గుంతలు, వీధి దీపాలు, డివైడర్ల కోసం 1916.',
        },
        phone: '1916',
        url: 'https://portal.mcgm.gov.in',
      },
    ],
  },
  {
    stateId: 'delhi-ncr',
    stateName: {
      en: 'Delhi NCR',
      ta: 'டெல்லி NCR',
      hi: 'दिल्ली NCR',
      ml: 'ഡൽഹി NCR',
      kn: 'ದೆಹಲಿ NCR',
      te: 'ఢిల్లీ NCR',
    },
    portals: [
      {
        name: {
          en: 'PGMS Delhi (Public Grievance Monitoring System)',
          ta: 'PGMS டெல்லி (பொது புகார் தளம்)',
          hi: 'PGMS दिल्ली (लोक शिकायत निगरानी प्रणाली)',
          ml: 'PGMS ഡൽഹി (പരാതി പരിഹാര പോർട്ടൽ)',
          kn: 'PGMS ದೆಹಲಿ (ಸಾರ್ವಜನಿಕ ದೂರು ಪೋರ್ಟಲ್)',
          te: 'PGMS ఢిల్లీ (ప్రజా ఫిర్యాదుల పోర్టల్)',
        },
        detail: {
          en: 'Official Delhi Govt portal for PWD roads, streetlights, dividers, and Delhi Traffic Police.',
          ta: 'PWD சாலைகள், தெருவிளக்குகள் & டெல்லி போக்குவரத்து காவல் புகார்களுக்கு.',
          hi: 'PWD सड़कों, स्ट्रीटलाइट, डिवाइडर और दिल्ली ट्रैफ़िक पुलिस से जुड़ी शिकायतों हेतु।',
          ml: 'PWD റോഡുകൾ, തെരുവുവിളക്കുകൾ, ഡൽഹി ട്രാഫിക് പോലീസ് പരാതികൾക്കായി.',
          kn: 'PWD ರಸ್ತೆಗಳು, ಬೀದಿ ದೀಪ ಮತ್ತು ದೆಹಲಿ ಸಂಚಾರ ಪೊಲೀಸ್ ದೂರುಗಳಿಗಾಗಿ.',
          te: 'PWD రోడ్లు, వీధి దీపాలు మరియు ఢిల్లీ ట్రాఫిక్ పోలీస్ ఫిర్యాదుల కోసం.',
        },
        url: 'https://pgms.delhi.gov.in',
      },
      {
        name: {
          en: 'MCD 311 & Delhi Traffic Police (1095)',
          ta: 'MCD 311 & டெல்லி போக்குவரத்து காவல் (1095)',
          hi: 'MCD 311 व दिल्ली ट्रैफ़िक पुलिस (1095)',
          ml: 'MCD 311 & ഡൽഹി ട്രാഫിക് പോലീസ് (1095)',
          kn: 'MCD 311 ಮತ್ತು ದೆಹಲಿ ಸಂಚಾರ ಪೊಲೀಸ್ (1095)',
          te: 'MCD 311 & ఢిల్లీ ట్రాఫిక్ పోలీస్ (1095)',
        },
        detail: {
          en: 'Use MCD 311 app for municipal roads/potholes; call 1095 for signal/junction safety.',
          ta: 'நகராட்சி சாலைப் பழுதுக்கு MCD 311 செயலி; சிக்னல் புகார்களுக்கு 1095.',
          hi: 'नगर निगम सड़कों व गड्ढों के लिए MCD 311 ऐप; सिग्नल/चौराहा सुरक्षा के लिए 1095।',
          ml: 'മുനിസിപ്പൽ റോഡുകൾക്ക് MCD 311 ആപ്പ്; സിഗ്നൽ പരാതികൾക്ക് 1095.',
          kn: 'ಪಾಲಿಕೆ ರಸ್ತೆ ಗುಂಡಿಗಳಿಗೆ MCD 311 ಆ್ಯಪ್; ಸಿಗ್ನಲ್ ಸುರಕ್ಷತೆಗೆ 1095.',
          te: 'మున్సిపల్ రోడ్లకు MCD 311 యాప్; సిగ్నల్ భద్రతకు 1095.',
        },
        phone: '1095',
      },
    ],
  },
];

export const PROOF_CHECKLIST_ITEMS: ProofChecklistItem[] = [
  {
    id: 'wide-photo',
    title: {
      en: '1. Wide Photo From Safe Footpath',
      ta: '1. நடைபாதையிலிருந்து அகலப் புகைப்படம்',
      hi: '1. सुरक्षित फुटपाथ से वाइड फ़ोटो',
      ml: '1. ഫുട്പാത്തിൽ നിന്നുള്ള വൈഡ് ഫോട്ടോ',
      kn: '1. ಸುರಕ್ಷಿತ ಫುಟ್‌ಪಾತ್‌ನಿಂದ ವೈಡ್ ಫೋಟೋ',
      te: '1. సురಕ್ಷಿತ ఫుట్‌పాత్ నుండి వైడ్ ఫొటో',
    },
    detail: {
      en: 'Shows the full road width, lack of divider/signal, and traffic flow — NEVER stand on the road.',
      ta: 'சாலையின் அகலம் & தடுப்பான்/சிக்னல் இல்லாததைக் காட்டவும் — சாலையில் நிற்காதீர்கள்.',
      hi: 'सड़क की चौड़ाई व बिना डिवाइडर/सिग्नल की स्थिति दिखाएँ — कभी सड़क के बीच खड़े न हों।',
      ml: 'റോഡിന്റെ വീതിയും ഡിവൈഡർ/സിഗ്നൽ ഇല്ലാത്തതും കാണിക്കുക — റോഡിൽ നിൽക്കരുത്.',
      kn: 'ರಸ್ತೆಯ ಅಗಲ ಮತ್ತು ಡಿವೈಡರ್/ಸಿಗ್ನಲ್ ಇಲ್ಲದಿರುವುದನ್ನು ತೋರಿಸಿ — ರಸ್ತೆ ಮಧ್ಯೆ ನಿಲ್ಲಬೇಡಿ.',
      te: 'రోడ్డు వెడల్పు మరియు డివైడర్/సిగ్నల్ లేకపోవడం చూపించండి — రోడ్డుపై నిలబడవద్దు.',
    },
  },
  {
    id: 'landmark-photo',
    title: {
      en: '2. Close-Up + Landmark / Pole / KM Stone',
      ta: '2. நெருக்கமான படம் + மைல்கல் / மின் கம்ப எண்',
      hi: '2. क्लोज़-अप + लैंडमार्क / खंभे / किमी पत्थर की फ़ोटो',
      ml: '2. ക്ലോസ്-അപ്പ് + ലാൻഡ്‌മാർക്ക് / പോസ്റ്റ് നമ്പർ',
      kn: '2. ಕ್ಲೋಸ್-ಅಪ್ + ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ / ಕಂಬದ ಸಂಖ್ಯೆ',
      te: '2. క్లోజ్-అప్ + ల్యాండ్‌మార్క్ / స్తంభం / కి.మీ రాయి',
    },
    detail: {
      en: 'Helps engineers locate the exact spot quickly without closing the ticket as "untraceable".',
      ta: 'பொறியாளர்கள் சரியான இடத்தை உடனே கண்டறிய உதவும்; புகார் தள்ளுபடி ஆகாது.',
      hi: 'इससे अधिकारी सटीक स्थान तुरंत ढूँढ पाते हैं और शिकायत "अज्ञात स्थान" कहकर बंद नहीं होती।',
      ml: 'കൃത്യമായ സ്ഥലം കണ്ടെത്താനും പരാതി തള്ളിക്കളയാതിരിക്കാനും ഇത് സഹായിക്കുന്നു.',
      kn: 'ಎಂಜಿನಿಯರ್‌ಗಳು ನಿಖರ ಸ್ಥಳವನ್ನು ತಕ್ಷಣ ಗುರುತಿಸಲು ಇದು ನೆರವಾಗುತ್ತದೆ.',
      te: 'ఇంజనీర్లు ఖచ్చితమైన ప్రదేశాన్ని త్వరగా గుర్తించడానికి ఇది సహాయపడుతుంది.',
    },
  },
  {
    id: 'gps-pin',
    title: {
      en: '3. Google Maps Link / GPS Coordinates',
      ta: '3. கூகுள் மேப்ஸ் இணைப்பு / GPS அளவுகள்',
      hi: '3. गूगल मैप्स लिंक / GPS लोकेशन',
      ml: '3. ഗൂഗിൾ മാപ്സ് ലിങ്ക് / GPS ലൊക്കേഷൻ',
      kn: '3. ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಲಿಂಕ್ / GPS ನಿರ್ದೇಶಾಂಕಗಳು',
      te: '3. గూగుల్ మ్యాప్స్ లింక్ / GPS కోఆర్డినేట్లు',
    },
    detail: {
      en: 'Tap "Attach My GPS Pin" below or drop a pin in Google Maps so the exact latitude/longitude goes into your complaint.',
      ta: 'கீழே உள்ள GPS பொத்தானைத் தட்டினால் உங்கள் இடத்தின் சரியான இணைப்பு புகாரில் சேரும்.',
      hi: 'नीचे दिए GPS बटन पर टैप करें ताकि सटीक लोकेशन लिंक आपकी शिकायत में जुड़ जाए।',
      ml: 'താഴെയുള്ള GPS ബട്ടൺ ഉപയോഗിച്ച് കൃത്യമായ ലൊക്കേഷൻ പരാതിയിൽ ചേർക്കാം.',
      kn: 'ಕೆಳಗಿನ GPS ಬಟನ್ ಒತ್ತಿ ನಿಖರವಾದ ಲೊಕೇಶನ್ ಲಿಂಕ್ ಸೇರಿಸಿ.',
      te: 'క్రింది GPS బటన్ నొక్కి ఖచ్చితమైన లొకేషన్ లింక్‌ను ఫిర్యాదులో చేర్చండి.',
    },
  },
  {
    id: 'video-history',
    title: {
      en: '4. Short Video + Accident / Peak-Hour Note',
      ta: '4. சிறிய வீடியோ + விபத்து / நெரிசல் நேரக் குறிப்பு',
      hi: '4. छोटा वीडियो + दुर्घटना / पीक-आवर का विवरण',
      ml: '4. ചെറിയ വീഡിയോ + അപകട / തിരക്ക് വിവരങ്ങൾ',
      kn: '4. ಚಿಕ್ಕ ವೀಡಿಯೊ + ಅಪಘಾತ / ಪೀಕ್-ಅವರ್ ಟಿಪ್ಪಣಿ',
      te: '4. చిన్న వీడియో + ప్రమాదాలు / రద్దీ సమయ వివరాలు',
    },
    detail: {
      en: 'A 10-second video of risky crossings plus dates of recent crashes proves urgent public danger.',
      ta: '10 வினாடி வீடியோ மற்றும் சமீபத்திய விபத்துத் தேதிகள் பிரச்சனையின் தீவிரத்தை நிரூபிக்கும்.',
      hi: '10 सेकंड का वीडियो और हाल की दुर्घटनाओं का ब्यौरा तुरंत कार्रवाई की आवश्यकता साबित करता है।',
      ml: '10 സെക്കൻഡ് വീഡിയോയും സമീപകാല അപകട വിവരങ്ങളും അടിയന്തര നടപടിക്ക് തെളിവാകും.',
      kn: '10 ಸೆಕೆಂಡ್ ವೀಡಿಯೊ ಮತ್ತು ಇತ್ತೀಚಿನ ಅಪಘಾತಗಳ ಮಾಹಿತಿಯು ತುರ್ತು ಕ್ರಮದ ಅಗತ್ಯವನ್ನು ಸಾಬೀತುಪಡಿಸುತ್ತದೆ.',
      te: '10 సెకన్ల వీడియో మరియు ఇటీవలి ప్రమాదాల తేదీలు తక్షణ చర్య అవసరాన్ని నిరూపిస్తాయి.',
    },
  },
];

export const ESCALATION_STEPS: EscalationStep[] = [
  {
    stepNumber: '01',
    title: {
      en: 'Save Your Complaint ID & Timestamp',
      ta: 'புகார் எண் & தேதியைச் சேமிக்கவும்',
      hi: 'शिकायत संख्या (ID) और तारीख सुरक्षित रखें',
      ml: 'പരാതി നമ്പറും തീയതിയും സൂക്ഷിക്കുക',
      kn: 'ದೂರು ಸಂಖ್ಯೆ (ID) ಮತ್ತು ದಿನಾಂಕವನ್ನು ಉಳಿಸಿ',
      te: 'ఫిర్యాదు సంఖ్య (ID) & తేదీని భద్రపరచండి',
    },
    detail: {
      en: 'Always screenshot the SMS, app ticket number, or email sent receipt. Never rely only on a verbal phone promise.',
      ta: 'வாய்மொழி உறுதியை நம்பாமல் SMS, செயலி புகார் எண் அல்லது மின்னஞ்சல் ரசீதை ஸ்கிரீன்ஷாட் எடுத்து வையுங்கள்.',
      hi: 'केवल फोन पर मिले आश्वासन पर निर्भर न रहें; SMS, ऐप टिकट नंबर या ईमेल का स्क्रीनशॉट हमेशा संभाल कर रखें।',
      ml: 'ഫോണിലൂടെയുള്ള മറുപടി മാത്രം ആശ്രയിക്കാതെ SMS അല്ലെങ്കിൽ ആപ്പ് ടിക്കറ്റ് നമ്പർ സ്ക്രീൻഷോട്ട് എടുക്കുക.',
      kn: 'ಮೌಖಿಕ ಭರವಸೆಯನ್ನು ನಂಬದೆ SMS, ಆ್ಯಪ್ ಟಿಕೆಟ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ ರಸೀದಿಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      te: 'కేవలం ఫోన్ మాటలపై ఆధారపడకుండా SMS, యాప్ టికెట్ నంబర్ లేదా ఈమెయిల్ రసీదు స్క್ರೀన్‌షాట్ తీసుకోండి.',
    },
  },
  {
    stepNumber: '02',
    title: {
      en: 'Escalate After 15 Days to Collector (DRSC) / CPGRAMS',
      ta: '15 நாட்களில் தீர்வு இல்லையெனில் ஆட்சியர் (DRSC) / CPGRAMS-க்கு உயர்த்தவும்',
      hi: '15 दिन में कार्रवाई न हो तो कलेक्टर (DRSC) / CPGRAMS पर भेजें',
      ml: '15 ദിവസത്തിനകം നടപടിയില്ലെങ്കിൽ കളക്ടർ (DRSC) / CPGRAMS-ൽ നൽകുക',
      kn: '15 ದಿನದಲ್ಲಿ ಕ್ರಮವಾಗದಿದ್ದರೆ ಜಿಲ್ಲಾಧಿಕಾರಿ (DRSC) / CPGRAMS ಗೆ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ',
      te: '15 రోజుల్లో చర్య లేకపోతే జిల్లా కలెక్టర్ (DRSC) / CPGRAMS కు నివేదించండి',
    },
    detail: {
      en: 'Every district has a District Road Safety Committee chaired by the District Collector. Escalate with your old ticket ID on State CM Portal or CPGRAMS.',
      ta: 'ஒவ்வொரு மாவட்டத்திலும் ஆட்சியர் தலைமையில் சாலைப் பாதுகாப்புக் குழு (DRSC) உள்ளது. பழைய புகார் எண்ணுடன் அங்கு முறையிடலாம்.',
      hi: 'हर जिले में जिला कलेक्टर की अध्यक्षता में जिला सड़क सुरक्षा समिति (DRSC) होती है। पुराने टिकट ID के साथ CM पोर्टल या CPGRAMS पर अपील करें।',
      ml: 'എല്ലാ ജില്ലയിലും കളക്ടറുടെ അധ്യക്ഷതയിൽ റോഡ് സുരക്ഷാ സമിതിയുണ്ട്. പഴയ ടിക്കറ്റ് നമ്പറുമായി അവിടെയോ CPGRAMS-ലോ നൽകുക.',
      kn: 'ಪ್ರತಿ ಜಿಲ್ಲೆಯಲ್ಲೂ ಜಿಲ್ಲಾಧಿಕಾರಿ ಅಧ್ಯಕ್ಷತೆಯಲ್ಲಿ ರಸ್ತೆ ಸುರಕ್ಷತಾ ಸಮಿತಿ ಇರುತ್ತದೆ. ಹಳೆಯ ದೂರು ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಅಲ್ಲಿ ಅಥವಾ CPGRAMS ನಲ್ಲಿ ಸಲ್ಲಿಸಿ.',
      te: 'ప్రతి జిల్లాలో కలెక్టర్ అధ్యక్షతన రోడ్డు భద్రతా కమిటీ ఉంటుంది. పాత ఫిర్యాదు సంఖ్యతో CM పోర్టల్ లేదా CPGRAMS లో అప్పీల్ చేయండి.',
    },
  },
  {
    stepNumber: '03',
    title: {
      en: 'File a Simple RTI for Action Taken & Safety Audit',
      ta: 'நடவடிக்கை விவரம் கேட்டு RTI (தகவல் அறியும் உரிமை) தாக்கல் செய்யவும்',
      hi: 'कार्रवाई और रोड सेफ्टी ऑडिट जानने हेतु सरल RTI दर्ज करें',
      ml: 'നടപടികൾ അറിയാൻ വിവരാവകാശ അപേക്ഷ (RTI) നൽകുക',
      kn: 'ಕೈಗೊಂಡ ಕ್ರಮ ಮತ್ತು ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ತಿಳಿಯಲು ಸರಳ RTI ಸಲ್ಲಿಸಿ',
      te: 'తీసుకున్న చర్యలు & సేఫ్టీ ఆడిట్ తెలుసుకోవడానికి సాధారణ RTI దాఖలు చేయండి',
    },
    detail: {
      en: 'Because you pay Road Tax, Fuel Cess & Toll, you can file a ₹10 RTI asking: "What inspection and safety action was taken on Complaint ID ___?"',
      ta: 'சாலை வரி செலுத்தும் குடிமகனாக, "புகார் எண் ___ மீது எடுக்கப்பட்ட ஆய்வு மற்றும் பாதுகாப்பு நடவடிக்கை என்ன?" என ₹10 RTI மூலம் கேட்கலாம்.',
      hi: 'रोड टैक्स व टोल चुकाने वाले नागरिक के रूप में ₹10 की RTI से पूछें: "शिकायत संख्या ___ पर क्या निरीक्षण व सुरक्षा कार्रवाई की गई?"',
      ml: 'റോഡ് നികുതി അടയ്ക്കുന്ന പൗരൻ എന്ന നിലയിൽ "പരാതി നമ്പർ ___ പ്രകാരം എന്ത് നടപടി സ്വീകരിച്ചു?" എന്ന് RTI വഴി ചോദിക്കാം.',
      kn: 'ರಸ್ತೆ ತೆರಿಗೆ ಪಾವತಿಸುವ ನಾಗರಿಕರಾಗಿ "ದೂರು ಸಂಖ್ಯೆ ___ ಮೇಲೆ ಕೈಗೊಂಡ ಸುರಕ್ಷತಾ ಕ್ರಮವೇನು?" ಎಂದು ₹10 RTI ಮೂಲಕ ಕೇಳಬಹುದು.',
      te: 'రోడ్డు పన్ను చెల్లించే పౌరుడిగా "ఫిర్యాదు సంఖ్య ___ పై తీసుకున్న తనిఖీ మరియు భద్రతా చర్యలు ఏమిటి?" అని ₹10 RTI ద్వారా అడగవచ్చు.',
    },
  },
];

export const GEOLOCATION_CAMERA_APPS: GeoCameraApp[] = [
  {
    id: 'gps-map-camera',
    name: 'GPS Map Camera',
    platforms: 'Android & iOS',
    bestFor: {
      en: 'Mini-Map + Address Stamp',
      ta: 'மினி-மேப் + முகவரி முத்திரை',
      hi: 'मिनी-मैप + पता स्टैम्प',
      ml: 'മിനി-മാപ്പ് + വിലാസം സ്റ്റാമ്പ്',
      kn: 'ಮಿನಿ-ಮ್ಯಾಪ್ + ವಿಳಾಸ ಸ್ಟ್ಯಾಂಪ್',
      te: 'మినీ-మ్యాప్ + చిరునామా స్టాంప్',
    },
    detail: {
      en: 'Automatically prints latitude, longitude, street address, date/time, and a live Google Maps thumbnail directly on your road photo.',
      ta: 'புகைப்படத்திலேயே அட்சரேகை/தீர்க்கரேகை, தெரு முகவரி, தேதி/நேரம் மற்றும் கூகுள் மேப்ஸ் படத்தை நேரடியாக அச்சிடும்.',
      hi: 'फ़ोटो पर ही अक्षांश-देशांतर, सड़क का पता, तारीख-समय और लाइव गूगल मैप थंबनेल प्रिंट करता है।',
      ml: 'ഫോട്ടോയിൽ തന്നെ ലൊക്കേഷൻ കോർഡിനേറ്റുകൾ, വിലാസം, തീയതി/സമയം, ചെറിയ മാപ്പ് എന്നിവ പതിപ്പിക്കുന്നു.',
      kn: 'ಫೋಟೋದ ಮೇಲೆಯೇ ಅಕ್ಷಾಂಶ/ರೇಖಾಂಶ, ವಿಳಾಸ, ದಿನಾಂಕ/ಸಮಯ ಮತ್ತು ಮಿನಿ-ಮ್ಯಾಪ್ ಮುದ್ರಿಸುತ್ತದೆ.',
      te: 'ఫొటోపైనే GPS కోఆర్డినేట్లు, చిరునామా, తేదీ/సమయం మరియు మినీ-మ్యాప్‌ను ఆటోమేటిక్‌గా ముద్రిస్తుంది.',
    },
    playStoreQuery: 'https://play.google.com/store/search?q=GPS+Map+Camera&c=apps',
    appStoreQuery: 'https://apps.apple.com/in/search?term=GPS+Map+Camera',
  },
  {
    id: 'timestamp-camera',
    name: 'Timestamp Camera',
    platforms: 'Android & iOS',
    bestFor: {
      en: 'Fast Photo & Video Proof',
      ta: 'விரைவு புகைப்படம் & வீடியோ ஆதாரம்',
      hi: 'तेज़ फ़ोटो व वीडियो सबूत',
      ml: 'വേഗത്തിലുള്ള ഫോട്ടോ & വീഡിയോ',
      kn: 'ವೇಗದ ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊ ಸಾಕ್ಷ್ಯ',
      te: 'వేగవంతమైన ఫొటో & వీడియో ఆధారం',
    },
    detail: {
      en: 'Lightweight app to stamp exact date, time, and GPS location onto both photos and 10-second crossroad traffic videos.',
      ta: 'புகைப்படம் மற்றும் 10-வினாடி சந்திப்பு போக்குவரத்து வீடியோக்களில் சரியான நேரம் & GPS முத்திரை இட உதவும்.',
      hi: 'फ़ोटो और 10-सेकंड के चौराहा ट्रैफ़िक वीडियो दोनों पर सटीक समय व GPS लोकेशन स्टैम्प करने के लिए हल्का ऐप।',
      ml: 'ഫോട്ടോകളിലും 10 സെക്കൻഡ് വീഡിയോകളിലും കൃത്യമായ സമയവും GPS ലൊക്കേഷനും പതിപ്പിക്കാൻ സഹായിക്കുന്നു.',
      kn: 'ಫೋಟೋ ಮತ್ತು 10-ಸೆಕೆಂಡ್ ಟ್ರಾಫಿಕ್ ವೀಡಿಯೊಗಳ ಮೇಲೆ ಸಮಯ ಹಾಗೂ GPS ಸ್ಥಳವನ್ನು ಮುದ್ರಿಸಲು ಉತ್ತಮ.',
      te: 'ఫొటోలు మరియు 10-సెకన్ల ట్రాఫిక్ వీడియోలపై ఖచ్చితమైన సమయం & GPS లొకేషన్ స్టాంప్ చేస్తుంది.',
    },
    playStoreQuery: 'https://play.google.com/store/search?q=Timestamp+Camera&c=apps',
    appStoreQuery: 'https://apps.apple.com/in/search?term=Timestamp+Camera',
  },
  {
    id: 'timemark-camera',
    name: 'Timemark Camera',
    platforms: 'Android & iOS',
    bestFor: {
      en: 'Tamper-Proof Official Proof',
      ta: 'மாற்ற முடியாத அதிகாரப்பூர்வ ஆதாரம்',
      hi: 'छेड़छाड़-रहित आधिकारिक प्रमाण',
      ml: 'തിരുത്താനാവാത്ത ഔദ്യോഗിക തെളിവ്',
      kn: 'ತಿದ್ದಲಾಗದ ಅಧಿಕೃತ ಸಾಕ್ಷ್ಯ',
      te: 'మార్చలేని అధికారిక ఆధారం',
    },
    detail: {
      en: 'Uses network-synced time and anti-fake-GPS verification so authorities accept the date and place as genuine.',
      ta: 'இணைய நேரத்துடன் இணைந்ததால் தேதி மற்றும் இடத்தை அதிகாரிகள் நம்பகமான ஆதாரமாக ஏற்பர்.',
      hi: 'नेटवर्क-सिंक्ड समय और एंटी-फ़ेक-GPS जांच के साथ आता है ताकि अधिकारी इसे प्रामाणिक मानें।',
      ml: 'നെറ്റ്‌വർക്ക് സമയം ഉപയോഗിക്കുന്നതിനാൽ തീയതിയും സ്ഥലവും ആധികാരികമായി പരിഗണിക്കപ്പെടുന്നു.',
      kn: 'ನೆಟ್‌ವರ್ಕ್ ಸಮಯ ಮತ್ತು ನಕಲಿ-GPS ತಡೆ ಇರುವುದರಿಂದ ಅಧಿಕಾರಿಗಳು ಇದನ್ನು ನಿಖರ ಸಾಕ್ಷ್ಯವಾಗಿ ಸ್ವೀಕರಿಸುತ್ತಾರೆ.',
      te: 'నెట్‌వర్క్ సమయం మరియు యాంటీ-ఫేక్-GPS ధృవీకరణ ఉండటం వల్ల అధికారులు దీనిని అసలైన ఆధారంగా పరిగణిస్తారు.',
    },
    playStoreQuery: 'https://play.google.com/store/search?q=Timemark+Camera&c=apps',
    appStoreQuery: 'https://apps.apple.com/in/search?term=Timemark+Camera',
  },
  {
    id: 'notecam',
    name: 'NoteCam',
    platforms: 'Android',
    bestFor: {
      en: 'Write Issue Notes on Photo',
      ta: 'புகைப்படத்திலேயே குறிப்பு எழுத',
      hi: 'फ़ोटो पर समस्या नोट लिखने हेतु',
      ml: 'ഫോട്ടോയിൽ കുറിപ്പുകൾ എഴുതാൻ',
      kn: 'ಫೋಟೋ ಮೇಲೆ ಟಿಪ್ಪಣಿ ಬರೆಯಲು',
      te: 'ఫొటోపైనే నోట్స్ రాయడానికి',
    },
    detail: {
      en: 'Lets you write text notes directly on the photo (like "Need Divider — 3 crashes") along with GPS coordinates and altitude.',
      ta: 'GPS அளவுகளுடன் "சாலைத் தடுப்பான் தேவை" போன்ற குறிப்புகளையும் புகைப்படத்திலேயே எழுதலாம்.',
      hi: 'GPS निर्देशांक के साथ फ़ोटो पर ही "डिवाइडर जरूरी — 3 हादसे" जैसा विवरण लिखने की सुविधा देता है।',
      ml: 'GPS ലൊക്കേഷനോടൊപ്പം "ഡിവൈഡർ ആവശ്യമാണ്" പോലുള്ള കുറിപ്പുകളും ഫോട്ടോയിൽ ചേർക്കാം.',
      kn: 'GPS ಜೊತೆಗೆ "ಡಿವೈಡರ್ ಬೇಕು — 3 ಅಪಘಾತಗಳು" ಎಂಬ ಟಿಪ್ಪಣಿಯನ್ನು ಫೋಟೋ ಮೇಲೆಯೇ ಬರೆಯಬಹುದು.',
      te: 'GPS వివరాలతో పాటు "డివైడర్ అవసరం — 3 ప్రమాదాలు" వంటి నోట్స్‌ను ఫొటోపైనే రాయవచ్చు.',
    },
    playStoreQuery: 'https://play.google.com/store/search?q=NoteCam&c=apps',
  },
  {
    id: 'builtin-camera-maps',
    name: 'Default Camera + Google Maps Pin',
    platforms: 'Built-in (No App Needed)',
    bestFor: {
      en: 'Zero Download Option',
      ta: 'செயலி இல்லாமல் எளிதாக',
      hi: 'बिना ऐप डाउनलोड के विकल्प',
      ml: 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാതെ തന്നെ',
      kn: 'ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಇಲ್ಲದೆ',
      te: 'యాప్ డౌన్‌లోడ్ లేకుండానే',
    },
    detail: {
      en: 'Enable "Location Tags" in your phone Camera settings, or drop a pin in Google Maps and attach a screenshot alongside your photo.',
      ta: 'உங்கள் போன் கேமராவில் "Location Tags" ஆன் செய்யவும், அல்லது கூகுள் மேப்ஸில் பின் வைத்து ஸ்கிரீன்ஷாட் இணைக்கவும்.',
      hi: 'फ़ोन कैमरा सेटिंग में "Location Tags" चालू करें, या गूगल मैप्स पर पिन लगाकर स्क्रीनशॉट जोड़ें।',
      ml: 'ഫോൺ ക്യാമറയിൽ "Location Tags" ഓൺ ആക്കുക, അല്ലെങ്കിൽ ഗൂഗിൾ മാപ്സ് പിൻ സ്ക്രീൻഷോട്ട് ചേർക്കുക.',
      kn: 'ಫೋನ್ ಕ್ಯಾಮೆರಾದಲ್ಲಿ "Location Tags" ಆನ್ ಮಾಡಿ, ಅಥವಾ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಪಿನ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಲಗತ್ತಿಸಿ.',
      te: 'మీ ఫోన్ కెమెరా సెట్టింగ్స్‌లో "Location Tags" ఆన్ చేయండి, లేదా గూగుల్ మ్యాప్స్ పిన్ స్క్రీన్‌షాట్ జతచేయండి.',
    },
  },
];
