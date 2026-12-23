import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  LocateFixed,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import {
  ESCALATION_STEPS,
  GEOLOCATION_CAMERA_APPS,
  PROOF_CHECKLIST_ITEMS,
  ROAD_ISSUE_TYPES,
  ROAD_JURISDICTIONS,
  RoadIssueId,
  RoadJurisdictionId,
  STATE_REPORT_PORTALS,
} from '../data/roadReports';
import { SelectMenu } from '../components/ui/SelectMenu';
import { HelplinesSection } from '../components/layout/HelplinesSection';

export const RoadReportPage: React.FC = () => {
  const { language } = useApp();

  const [selectedIssue, setSelectedIssue] = useState<RoadIssueId>('need-divider');
  const [selectedJurisdiction, setSelectedJurisdiction] =
    useState<RoadJurisdictionId>('city-town');
  const [selectedStateId, setSelectedStateId] = useState<string>('all-india');

  // Proof checklist state
  const [checkedProofs, setCheckedProofs] = useState<Record<string, boolean>>({
    'wide-photo': true,
    'landmark-photo': false,
    'gps-pin': false,
    'video-history': false,
  });

  // Complaint draft builder inputs
  const [landmark, setLandmark] = useState('');
  const [cityDistrict, setCityDistrict] = useState('');
  const [gpsLink, setGpsLink] = useState('');
  const [gpsStatus, setGpsStatus] = useState<string>('');
  const [incidentNotes, setIncidentNotes] = useState('');
  const [citizenName, setCitizenName] = useState('');
  const [copied, setCopied] = useState(false);

  const issueObj =
    ROAD_ISSUE_TYPES.find((i) => i.id === selectedIssue) || ROAD_ISSUE_TYPES[0];
  const jurisdictionObj =
    ROAD_JURISDICTIONS.find((j) => j.id === selectedJurisdiction) ||
    ROAD_JURISDICTIONS[0];

  const nationalPortals =
    STATE_REPORT_PORTALS.find((s) => s.stateId === 'all-india')?.portals || [];
  const stateGroup = STATE_REPORT_PORTALS.find(
    (s) => s.stateId === selectedStateId
  );
  const displayedPortals =
    selectedStateId === 'all-india'
      ? nationalPortals
      : [...(stateGroup?.portals || []), ...nationalPortals];

  const stateOptions = STATE_REPORT_PORTALS.map((st) => ({
    value: st.stateId,
    label: t(st.stateName, language),
    sublabel:
      st.stateId === 'all-india'
        ? 'Central / NHAI'
        : `${st.portals.length} state portal(s)`,
  }));

  const readyProofCount = PROOF_CHECKLIST_ITEMS.filter(
    (p) => checkedProofs[p.id]
  ).length;

  const toggleProof = (id: string) => {
    setCheckedProofs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAttachGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS is not supported in this browser. Paste a Google Maps pin manually.');
      return;
    }
    setGpsStatus('Fetching GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setGpsLink(mapUrl);
        setCheckedProofs((prev) => ({ ...prev, 'gps-pin': true }));
        setGpsStatus(`Attached GPS: ${lat}, ${lng}`);
      },
      () => {
        setGpsStatus(
          'Location permission denied or unavailable. Open Google Maps, long-press the spot, and paste the link.'
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const draftText = useMemo(() => {
    const locationText =
      landmark.trim() || '[Exact Junction / Street / Landmark / Nearest KM Stone]';
    const cityText =
      cityDistrict.trim() || '[City / Town, District, State & PIN Code]';
    const gpsText = gpsLink.trim() || '[Paste Google Maps Pin / GPS Coordinates]';
    const notesText =
      incidentNotes.trim() ||
      '[Mention peak-hour traffic conflict, blind corner, school/hospital nearby, or recent accidents/near-misses]';
    const nameText = citizenName.trim() || '[Your Name / Concerned Road Taxpayer]';
    const stateLabel = stateGroup?.stateName.en || 'India';

    const attachedProofLines = PROOF_CHECKLIST_ITEMS.filter(
      (p) => checkedProofs[p.id]
    ).map((p) => `- ${p.title.en}`);
    const proofSection =
      attachedProofLines.length > 0
        ? attachedProofLines.join('\n')
        : '- Wide-angle photo from safe footpath\n- Close-up landmark / pole / KM stone photo\n- Google Maps GPS pin';

    return `Subject: ${issueObj.draftSubject} — ${locationText}

To,
${jurisdictionObj.authorityRecipientLine}
${cityText} (${stateLabel})

Respected Sir / Madam,

As a responsible citizen and road taxpayer (paying Motor Vehicle Road Tax, Fuel Cess, and Tolls), I wish to bring an urgent public road-safety hazard to your notice so preventive engineering action is taken before another serious accident happens.

1. Issue Reported: ${issueObj.title.en}
2. Road Type: ${jurisdictionObj.title.en}
3. Exact Location & Landmark: ${locationText}
4. City / District: ${cityText}
5. GPS / Google Maps Link: ${gpsText}
6. Risk & Incident Context: ${notesText}

Request for Action:
Kindly conduct a joint site inspection with Traffic Police and Road Engineering officials and ${issueObj.draftRequest}.

Attached Proof / Evidence:
${proofSection}

Please share the official Grievance / Complaint Reference ID and expected timeline for inspection and rectification.

Sincerely,
${nameText}
Date: ${new Date().toISOString().slice(0, 10)}`;
  }, [
    issueObj,
    jurisdictionObj,
    landmark,
    cityDistrict,
    gpsLink,
    incidentNotes,
    citizenName,
    stateGroup,
    checkedProofs,
  ]);

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoDraftHref = `mailto:?subject=${encodeURIComponent(
    `${issueObj.draftSubject}${landmark.trim() ? ` — ${landmark.trim()}` : ''}`
  )}&body=${encodeURIComponent(draftText)}`;

  return (
    <div className="space-y-9">
      {/* Hero Section */}
      <section className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t(
                {
                  en: 'You Pay Road Tax • Demand Safer Roads With Proof',
                  ta: 'நீங்கள் சாலை வரி செலுத்துகிறீர்கள் • ஆதாரத்துடன் பாதுகாப்பான சாலை கேளுங்கள்',
                  hi: 'आप रोड टैक्स देते हैं • सबूत के साथ सुरक्षित सड़क माँगें',
                  ml: 'നിങ്ങൾ റോഡ് നികുതി അടയ്ക്കുന്നു • തെളിവോടെ സുരക്ഷിത റോഡ് ആവശ്യപ്പെടൂ',
                  kn: 'ನೀವು ರಸ್ತೆ ತೆರಿಗೆ ಕಟ್ಟುತ್ತೀರಿ • ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ಸುರಕ್ಷಿತ ರಸ್ತೆ ಕೇಳಿ',
                  te: 'మీరు రోడ్డు పన్ను చెల్లిస్తున్నారు • ఆధారాలతో సురಕ್ಷిత రోడ్లు కోరండి',
                },
                language
              )}
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 dark:text-white tracking-tight leading-tight">
              {t(
                {
                  en: 'Road Safety & Infrastructure Complaint Guide',
                  ta: 'சாலைப் பாதுகாப்பு & அடிப்படை வசதி புகார் வழிகாட்டி',
                  hi: 'सड़क सुरक्षा और बुनियादी ढाँचा शिकायत गाइड',
                  ml: 'റോഡ് സുരക്ഷാ & അടിസ്ഥാന സൗകര്യ പരാതി ഗൈഡ്',
                  kn: 'ರಸ್ತೆ ಸುರಕ್ಷತೆ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ದೂರು ಮಾರ್ಗದರ್ಶಿ',
                  te: 'రోడ్డు భద్రత & మౌలిక వసతుల ఫిర్యాదు మార్గదర్శి',
                },
                language
              )}
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {t(
                {
                  en: 'When a busy road needs a median divider to stop head-on crashes, a crossroad needs a traffic signal, or potholes/dark stretches risk lives, knowing WHO is responsible and attaching clear proof gets real action.',
                  ta: 'விபத்துகளைத் தடுக்க சாலைத் தடுப்பான் தேவைப்படும் போதும், நாற்சந்தியில் சிக்னல் இல்லாத போதும், குழிகள்/இருள் உள்ள போதும் — சரியான துறைக்கு ஆதாரத்துடன் புகார் அளித்தால் தீர்வு கிடைக்கும்.',
                  hi: 'जब किसी सड़क पर टक्कर रोकने के लिए डिवाइडर, चौराहे पर ट्रैफ़िक सिग्नल, या गड्ढों/अंधेरे को ठीक करने की जरूरत हो — सही विभाग को स्पष्ट सबूत के साथ शिकायत करने से कार्रवाई होती है।',
                  ml: 'അപകടങ്ങൾ തടയാൻ ഡിവൈഡർ, കവലയിൽ സിഗ്നൽ, കുഴികൾ അടയ്ക്കൽ എന്നിവയ്ക്ക് ശരിയായ വകുപ്പിലേക്ക് തെളിവ് സഹിതം പരാതി നൽകുന്നത് വേഗത്തിലുള്ള നടപടിക്ക് സഹായിക്കും.',
                  kn: 'ಅಪಘಾತ ತಡೆಯಲು ರಸ್ತೆ ಡಿವೈಡರ್, ಜಂಕ್ಷನ್‌ನಲ್ಲಿ ಸಿಗ್ನಲ್, ಗುಂಡಿ ಮುಚ್ಚುವಿಕೆಗೆ ಸರಿಯಾದ ಇಲಾಖೆಗೆ ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ದೂರು ನೀಡಿದರೆ ಖಂಡಿತ ಕ್ರಮವಾಗುತ್ತದೆ.',
                  te: 'ప్రమాదాలను ఆపడానికి డివైడర్, కూడలిలో ట్రాఫిక్ సిగ్ನల్, లేదా గుంతలు/చీకటి సమస్యలకు సరైన శాఖకు ఆధారాలతో ఫిర్యాదు చేస్తే చర్యలు తీసుకుంటారు.',
                },
                language
              )}
            </p>
          </div>

          <div className="lg:w-80 shrink-0 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                {t(
                  {
                    en: 'Safety First While Collecting Proof',
                    ta: 'ஆதாரம் எடுக்கும்போது பாதுகாப்பு முக்கியம்',
                    hi: 'सबूत जुटाते समय सुरक्षा पहले',
                    ml: 'തെളിവ് ശേഖരിക്കുമ്പോൾ സുരക്ഷ ശ്രദ്ധിക്കുക',
                    kn: 'ಸಾಕ್ಷ್ಯ ಸಂಗ್ರಹಿಸುವಾಗ ಸುರಕ್ಷತೆ ಮೊದಲು',
                    te: 'ఆధారాలు సేకరించేటప్పుడు భద్రత ముఖ్యం',
                  },
                  language
                )}
              </span>
            </div>
            <p className="text-xs text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
              {t(
                {
                  en: 'NEVER step onto moving traffic lanes to photograph a pothole or divider gap. Always shoot from the footpath, shoulder, or a safely parked vehicle.',
                  ta: 'புகைப்படம் அல்லது வீடியோ எடுக்க ஒருபோதும் ஓடும் வாகனங்களுக்கு நடுவே சாலையில் நிற்காதீர்கள். நடைபாதையிலிருந்தே எடுங்கள்.',
                  hi: 'फ़ोटो या वीडियो लेने के लिए कभी भी चलते ट्रैफ़िक के बीच सड़क पर न उतरें। हमेशा फुटपाथ या सुरक्षित किनारे से ही शूट करें।',
                  ml: 'ഫോട്ടോ എടുക്കാൻ ഒരിക്കലും ഓടുന്ന വാഹനങ്ങൾക്കിടയിൽ റോഡിലിറങ്ങരുത്. എപ്പോഴും ഫുട്പാത്തിൽ നിന്ന് മാത്രം പകർത്തുക.',
                  kn: 'ಫೋಟೋ ತೆಗೆಯಲು ಎಂದಿಗೂ ಚಲಿಸುವ ವಾಹನಗಳ ನಡುವೆ ರಸ್ತೆಗೆ ಇಳಿಯಬೇಡಿ. ಯಾವಾಗಲೂ ಫುಟ್‌ಪಾತ್‌ನಿಂದಲೇ ತೆಗೆಯಿರಿ.',
                  te: 'ఫొటోలు తీయడానికి ఎప్పుడూ కదిలే ట్రాఫಿక్ మధ్య రోడ్డుపై నిలబడవద్దు. ఎల్లప్పుడూ ఫుట్‌పాత్ నుండి మాత్రమే తీయండి.',
                },
                language
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Step 1: Interactive Authority Finder */}
      <section
        aria-labelledby="authority-finder-heading"
        className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-5 sm:p-7 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
              Step 1
            </span>
            <h2
              id="authority-finder-heading"
              className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
            >
              {t(
                {
                  en: 'Find the Exact Authority for Your Road Issue',
                  ta: 'உங்கள் சாலைப் பிரச்சனைக்கான சரியான அதிகாரியைக் கண்டறியுங்கள்',
                  hi: 'अपनी सड़क समस्या के लिए सही विभाग खोजें',
                  ml: 'നിങ്ങളുടെ റോഡ് പ്രശ്നത്തിന് കൃത്യമായ അധികാരിയെ കണ്ടെത്തുക',
                  kn: 'ನಿಮ್ಮ ರಸ್ತೆ ಸಮಸ್ಯೆಗೆ ಸರಿಯಾದ ಅಧಿಕಾರಿಯನ್ನು ಹುಡುಕಿ',
                  te: 'మీ రోడ్డు సమస్యకు సరైన అధికారిని తెలుసుకోండి',
                },
                language
              )}
            </h2>
          </div>

          <SelectMenu
            value={selectedStateId}
            options={stateOptions}
            onChange={setSelectedStateId}
            ariaLabel="Select State or Region for Grievance Portals"
            headerTitle="State Grievance Portal"
            mobileAlign="left"
            fullWidthOnMobile
            menuWidthClass="w-64"
            icon={
              <MapPin className="w-3.5 h-3.5 text-[#0D6E46] dark:text-emerald-400 shrink-0" />
            }
          />
        </div>

        {/* Issue Type Selector */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {t(
              {
                en: 'A. What is the problem?',
                ta: 'அ. என்ன பிரச்சனை?',
                hi: 'क. समस्या क्या है?',
                ml: 'എ. എന്താണ് പ്രശ്നം?',
                kn: 'ಎ. ಸಮಸ್ಯೆ ಏನು?',
                te: 'ఎ. సమస్య ఏమిటి?',
              },
              language
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {ROAD_ISSUE_TYPES.map((issue) => {
              const active = issue.id === selectedIssue;
              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setSelectedIssue(issue.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border text-left ${
                    active
                      ? 'bg-[#0D6E46] text-white border-[#0D6E46] shadow-sm'
                      : 'bg-stone-50 dark:bg-[#111317] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-600'
                  }`}
                >
                  {t(issue.shortLabel, language)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Road Jurisdiction Selector */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {t(
              {
                en: 'B. Which type of road is it?',
                ta: 'ஆ. இது எந்த வகை சாலை?',
                hi: 'ख. यह किस प्रकार की सड़क है?',
                ml: 'ബി. ഇത് ഏത് തരം റോഡാണ്?',
                kn: 'ಬಿ. ಇದು ಯಾವ ರೀತಿಯ ರಸ್ತೆ?',
                te: 'బి. ఇది ఏ రకమైన రోడ్డు?',
              },
              language
            )}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {ROAD_JURISDICTIONS.map((jur) => {
              const active = jur.id === selectedJurisdiction;
              return (
                <button
                  key={jur.id}
                  type="button"
                  onClick={() => setSelectedJurisdiction(jur.id)}
                  className={`rounded-xl p-4 text-left border transition-all space-y-1 ${
                    active
                      ? 'bg-emerald-50/80 dark:bg-emerald-500/15 border-[#0D6E46] dark:border-emerald-500/60 ring-1 ring-[#0D6E46]/30'
                      : 'bg-stone-50 dark:bg-[#111317] border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-white">
                      {t(jur.title, language)}
                    </span>
                    {active && (
                      <CheckCircle2 className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {t(jur.roadExamples, language)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Box: Exact Authority + Tailored Proof Tips */}
        <div className="grid gap-5 lg:grid-cols-12 pt-1">
          <div className="lg:col-span-6 rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
              <Building2 className="w-4 h-4" />
              <span>
                {t(
                  {
                    en: 'Responsible Department(s)',
                    ta: 'பொறுப்பான துறை(கள்)',
                    hi: 'जिम्मेदार विभाग',
                    ml: 'ബന്ധപ്പെട്ട വകുപ്പ്',
                    kn: 'ಸಂಬಂಧಪಟ್ಟ ಇಲಾಖೆ(ಗಳು)',
                    te: 'బాధ్యత వహించే శాఖ(లు)',
                  },
                  language
                )}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white leading-snug">
              {t(jurisdictionObj.primaryAuthorityByIssue[selectedIssue], language)}
            </h3>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {t(jurisdictionObj.submissionChannels, language)}
            </p>

            <div className="pt-2 border-t border-stone-200 dark:border-stone-800">
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                <strong className="text-stone-800 dark:text-stone-200">
                  {t(issueObj.title, language)}:
                </strong>{' '}
                {t(issueObj.whyItMatters, language)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <Camera className="w-4 h-4" />
              <span>
                {t(
                  {
                    en: 'Proof to Attach for This Issue',
                    ta: 'இந்தப் புகாருக்கு இணைக்க வேண்டிய ஆதாரம்',
                    hi: 'इस शिकायत के लिए ज़रूरी सबूत',
                    ml: 'ഈ പരാതിക്ക് നൽകേണ്ട തെളിവുകൾ',
                    kn: 'ಈ ದೂರಿಗೆ ಲಗತ್ತಿಸಬೇಕಾದ ಸಾಕ್ಷ್ಯ',
                    te: 'ఈ ఫిర్యాదుకు జతచేయాల్సిన ఆధారాలు',
                  },
                  language
                )}
              </span>
            </div>
            <ul className="space-y-2.5">
              {issueObj.proofTips.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{t(tip, language)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official Portals & Helplines for Selected State */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
            {t(
              {
                en: 'Where to Submit Your Complaint Online / By Phone',
                ta: 'ஆன்லைன் / தொலைபேசி மூலம் எங்கே புகார் அளிப்பது',
                hi: 'ऑनलाइन / फ़ोन द्वारा शिकायत कहाँ दर्ज करें',
                ml: 'ഓൺലൈനായും ഫോണിലൂടെയും പരാതി നൽകേണ്ട ഇടങ്ങൾ',
                kn: 'ಆನ್‌ಲೈನ್ / ಫೋನ್ ಮೂಲಕ ದೂರು ಎಲ್ಲಿ ಸಲ್ಲಿಸುವುದು',
                te: 'ఆన్‌లైన్ / ఫోన్ ద్వారా ఫిర్యాదు ఎక్కడ చేయాలి',
              },
              language
            )}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {displayedPortals.map((portal, idx) => (
              <div
                key={`${selectedStateId}-${idx}`}
                className="rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                    {t(portal.name, language)}
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {t(portal.detail, language)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {portal.phone && (
                    <a
                      href={`tel:${portal.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-500/25 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{portal.phone}</span>
                    </a>
                  )}
                  {portal.url && (
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold hover:border-stone-400 dark:hover:border-stone-500 transition-colors max-w-full min-w-0"
                    >
                      <span className="truncate">{portal.url.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 2: Proof Checklist & Complaint Draft Builder */}
      <section
        aria-labelledby="draft-builder-heading"
        className="rounded-2xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-5 sm:p-7 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
              Step 2
            </span>
            <h2
              id="draft-builder-heading"
              className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
            >
              {t(
                {
                  en: 'Proof Checklist & Ready-to-Send Complaint Draft',
                  ta: 'ஆதாரப் பட்டியல் & அனுப்பத் தயாரான புகார் கடிதம்',
                  hi: 'सबूत चेकलिस्ट और तैयार शिकायत पत्र',
                  ml: 'തെളിവ് ചെക്ക്‌ലിസ്റ്റും പരാതി ഡ്രാഫ്റ്റും',
                  kn: 'ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿ ಮತ್ತು ಸಿದ್ಧ ದೂರು ಪತ್ರ',
                  te: 'ఆధారాల జాబితా & పంపడానికి సిద్ధంగా ఉన్న ఫిర్యాదు',
                },
                language
              )}
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-mono font-bold text-stone-700 dark:text-stone-200">
            {readyProofCount}/{PROOF_CHECKLIST_ITEMS.length} proof items checked
          </span>
        </div>

        {/* Interactive Proof Checklist */}
        <div className="grid gap-3 sm:grid-cols-2">
          {PROOF_CHECKLIST_ITEMS.map((item) => {
            const checked = Boolean(checkedProofs[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleProof(item.id)}
                className={`rounded-xl p-4 text-left border transition-all flex items-start gap-3 ${
                  checked
                    ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-400/70 dark:border-emerald-500/40'
                    : 'bg-stone-50 dark:bg-[#111317] border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    checked
                      ? 'bg-[#0D6E46] border-[#0D6E46] text-white'
                      : 'border-stone-400 dark:border-stone-600 bg-white dark:bg-stone-900'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" />}
                </span>
                <div className="space-y-1 min-w-0">
                  <span className="block text-sm font-bold text-stone-900 dark:text-white">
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

        {/* Geolocation Camera Apps for Stamping GPS + Time on Photos */}
        <div className="rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <Camera className="w-4 h-4 shrink-0" />
              <span>
                {t(
                  {
                    en: 'Recommended Geolocation Camera Apps (Stamp GPS + Time on Photos)',
                    ta: 'பரிந்துரைக்கப்படும் GPS கேமரா செயலிகள் (புகைப்படத்தில் இடம் & நேரம் பதிக்க)',
                    hi: 'सुझाए गए जियोलोकेशन कैमरा ऐप्स (फ़ोटो पर GPS और समय स्टैम्प हेतु)',
                    ml: 'ശുപാർശ ചെയ്യുന്ന GPS ക്യാമറ ആപ്പുകൾ (ഫോട്ടോയിൽ സ്ഥലവും സമയവും പതിപ്പിക്കാൻ)',
                    kn: 'ಶಿಫಾರಸು ಮಾಡಲಾದ GPS ಕ್ಯಾಮೆರಾ ಆ್ಯಪ್‌ಗಳು (ಫೋಟೋ ಮೇಲೆ ಸ್ಥಳ ಮತ್ತು ಸಮಯ ಮುದ್ರಿಸಲು)',
                    te: 'సూచించబడిన జియోలొకేషన్ కెమెరా యాప్‌లు (ఫొటోపై GPS & సమయం స్టాంప్ కోసం)',
                  },
                  language
                )}
              </span>
            </div>
            <span className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">
              {t(
                {
                  en: 'Makes your photo proof hard to reject',
                  ta: 'அதிகாரிகள் புகாரை நிராகரிக்க முடியாத ஆதாரம்',
                  hi: 'अधिकारी आपकी फ़ोटो को आसानी से खारिज नहीं कर पाएंगे',
                  ml: 'അധികാരികൾക്ക് നിങ്ങളുടെ തെളിവ് തള്ളിക്കളയാനാവില്ല',
                  kn: 'ಅಧಿಕಾರಿಗಳು ನಿಮ್ಮ ಫೋಟೋ ಸಾಕ್ಷ್ಯವನ್ನು ತಿರಸ್ಕರಿಸಲು ಸಾಧ್ಯವಾಗದು',
                  te: 'అధికారులు మీ ఫొటో ఆధారాన్ని సులభంగా తిరస్కరించలేరు',
                },
                language
              )}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GEOLOCATION_CAMERA_APPS.map((app) => (
              <div
                key={app.id}
                className="rounded-lg bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-white leading-snug">
                      {app.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-[10px] font-semibold text-stone-600 dark:text-stone-300 shrink-0">
                      {app.platforms}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#0D6E46] dark:text-emerald-400">
                    {t(app.bestFor, language)}
                  </p>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {t(app.detail, language)}
                  </p>
                </div>

                {(app.playStoreQuery || app.appStoreQuery) && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {app.playStoreQuery && (
                      <a
                        href={app.playStoreQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800/80 hover:bg-stone-200 dark:hover:bg-stone-700 text-[11px] font-semibold text-stone-800 dark:text-stone-200 transition-colors"
                      >
                        <span>Play Store</span>
                        <ExternalLink className="w-3 h-3 opacity-75" />
                      </a>
                    )}
                    {app.appStoreQuery && (
                      <a
                        href={app.appStoreQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800/80 hover:bg-stone-200 dark:hover:bg-stone-700 text-[11px] font-semibold text-stone-800 dark:text-stone-200 transition-colors"
                      >
                        <span>App Store</span>
                        <ExternalLink className="w-3 h-3 opacity-75" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Optional Location & Draft Form + Preview */}
        <div className="grid gap-6 lg:grid-cols-12 pt-2">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="report-landmark"
                className="block text-xs font-bold text-stone-700 dark:text-stone-300"
              >
                {t(
                  {
                    en: 'Exact Junction / Landmark / KM Stone',
                    ta: 'சரியான சந்திப்பு / அடையாளம் / மைல்கல்',
                    hi: 'सटीक चौराहा / लैंडमार्क / किमी पत्थर',
                    ml: 'കൃത്യമായ കവല / ലാൻഡ്‌മാർക്ക്',
                    kn: 'ನಿಖರ ಜಂಕ್ಷನ್ / ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್',
                    te: 'ఖచ్చితమైన కూడలి / ల్యాండ్‌మార్క్',
                  },
                  language
                )}
              </label>
              <input
                id="report-landmark"
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g., 4-road junction near Govt High School, NH-44 KM 142"
                className="w-full rounded-lg bg-stone-50 dark:bg-[#111317] border border-stone-300 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="report-city"
                className="block text-xs font-bold text-stone-700 dark:text-stone-300"
              >
                {t(
                  {
                    en: 'City / Town, District & PIN Code',
                    ta: 'நகரம், மாவட்டம் & அஞ்சல் குறியீடு',
                    hi: 'शहर / कस्बा, जिला व पिन कोड',
                    ml: 'നഗരം, ജില്ല & പിൻ കോഡ്',
                    kn: 'ನಗರ, ಜಿಲ್ಲೆ ಮತ್ತು ಪಿನ್ ಕೋಡ್',
                    te: 'నగరం, జిల్లా & పిన్ కోడ్',
                  },
                  language
                )}
              </label>
              <input
                id="report-city"
                type="text"
                value={cityDistrict}
                onChange={(e) => setCityDistrict(e.target.value)}
                placeholder="e.g., Coimbatore, Tamil Nadu - 641001"
                className="w-full rounded-lg bg-stone-50 dark:bg-[#111317] border border-stone-300 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="report-gps"
                  className="block text-xs font-bold text-stone-700 dark:text-stone-300"
                >
                  {t(
                    {
                      en: 'Google Maps Pin / GPS Coordinates',
                      ta: 'கூகுள் மேப்ஸ் இணைப்பு / GPS',
                      hi: 'गूगल मैप्स पिन / GPS लोकेशन',
                      ml: 'ഗൂഗിൾ മാപ്സ് പിൻ / GPS',
                      kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಪಿನ್ / GPS',
                      te: 'గూగుల్ మ్యాప్స్ పిన్ / GPS',
                    },
                    language
                  )}
                </label>
                <button
                  type="button"
                  onClick={handleAttachGps}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D6E46] dark:text-emerald-400 hover:underline"
                >
                  <LocateFixed className="w-3.5 h-3.5" />
                  <span>Attach My GPS Pin</span>
                </button>
              </div>
              <input
                id="report-gps"
                type="text"
                value={gpsLink}
                onChange={(e) => setGpsLink(e.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className="w-full rounded-lg bg-stone-50 dark:bg-[#111317] border border-stone-300 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
              {gpsStatus && (
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  {gpsStatus}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="report-notes"
                className="block text-xs font-bold text-stone-700 dark:text-stone-300"
              >
                {t(
                  {
                    en: 'Accidents / Near-Miss Details (Optional)',
                    ta: 'விபத்து / ஆபத்து விவரம் (விருப்பம்)',
                    hi: 'दुर्घटना / खतरे का विवरण (वैकल्पिक)',
                    ml: 'അപകട വിവരങ്ങൾ (ഓപ്ഷണൽ)',
                    kn: 'ಅಪಘಾತ / ಅಪಾಯದ ವಿವರ (ಐಚ್ಛಿಕ)',
                    te: 'ప్రమాదాల వివరాలు (ఐచ్ఛికం)',
                  },
                  language
                )}
              </label>
              <textarea
                id="report-notes"
                rows={2}
                value={incidentNotes}
                onChange={(e) => setIncidentNotes(e.target.value)}
                placeholder="e.g., 3 crashes in the last 2 months during evening peak hours; vehicles cross from wrong side."
                className="w-full rounded-lg bg-stone-50 dark:bg-[#111317] border border-stone-300 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="report-name"
                className="block text-xs font-bold text-stone-700 dark:text-stone-300"
              >
                {t(
                  {
                    en: 'Your Name / Phone (Optional — stays on your device)',
                    ta: 'உங்கள் பெயர் / எண் (விருப்பம்)',
                    hi: 'आपका नाम / मोबाइल (वैकल्पिक)',
                    ml: 'നിങ്ങളുടെ പേര് / ഫോൺ (ഓപ്ഷണൽ)',
                    kn: 'ನಿಮ್ಮ ಹೆಸರು / ಫೋನ್ (ಐಚ್ಛಿಕ)',
                    te: 'మీ పేరు / ఫోన్ (ఐచ్ఛికం)',
                  },
                  language
                )}
              </label>
              <input
                id="report-name"
                type="text"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                placeholder="e.g., Karthik R. (+91 98XXXXXXXX)"
                className="w-full rounded-lg bg-stone-50 dark:bg-[#111317] border border-stone-300 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-stone-50 dark:bg-[#111317] border border-stone-200 dark:border-stone-800 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                <FileText className="w-4 h-4 text-[#0D6E46] dark:text-emerald-400" />
                <span>Formal Complaint Draft (English for Official Records)</span>
              </div>
            </div>

            <pre className="flex-1 whitespace-pre-wrap font-sans text-xs sm:text-sm text-stone-800 dark:text-stone-200 bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 rounded-lg p-4 leading-relaxed max-h-96 overflow-y-auto">
              {draftText}
            </pre>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? 'Copied Complaint Text!' : 'Copy Complaint Text'}</span>
              </button>

              <a
                href={mailtoDraftHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-200/80 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Open in Email App</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Escalation Ladder */}
      <section aria-labelledby="escalation-heading" className="space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400">
            Step 3
          </span>
          <h2
            id="escalation-heading"
            className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight"
          >
            {t(
              {
                en: 'No Action After Filing? Follow This 3-Step Escalation',
                ta: 'புகார் அளித்தும் நடவடிக்கை இல்லையா? இந்த 3 படிகளைப் பின்பற்றுங்கள்',
                hi: 'शिकायत के बाद भी कार्रवाई न हो? यह 3-चरणीय प्रक्रिया अपनाएँ',
                ml: 'പരാതി നൽകിയിട്ടും നടപടിയില്ലേ? ഈ 3 ഘട്ടങ്ങൾ പാലിക്കുക',
                kn: 'ದೂರು ನೀಡಿದ ಮೇಲೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ಈ 3 ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ',
                te: 'ఫిర్యాదు చేసినా చర్య లేకపోతే ఈ 3 దశలను అనుసరించండి',
              },
              language
            )}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ESCALATION_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="rounded-xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-800 p-5 space-y-2 shadow-sm"
            >
              <span className="inline-block font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-[#0D6E46] dark:text-emerald-400">
                {step.stepNumber}
              </span>
              <h3 className="text-base font-bold text-stone-900 dark:text-white leading-snug">
                {t(step.title, language)}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                {t(step.detail, language)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <HelplinesSection />
    </div>
  );
};
