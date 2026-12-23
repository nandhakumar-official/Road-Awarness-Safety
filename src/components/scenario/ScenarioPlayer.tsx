import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Car,
  CheckCircle2,
  Columns2,
  Eye,
  OctagonAlert,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  CalloutTone,
  IndicatorState,
  Language,
  LocalizedText,
  ScenarioData,
} from '../../types/scenario';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';
import { getActiveStep, interpolateVehicle } from '../../utils/interpolation';
import { RoadCanvas } from './RoadCanvas';
import { VehicleSvg } from './VehicleSvg';
import { DriverFrontView } from './DriverFrontView';

interface ScenarioPlayerProps {
  scenario: ScenarioData;
}

type ViewMode = 'split' | 'top' | 'driver';

const CALLOUT_STYLES: Record<
  CalloutTone,
  { bg: string; border: string; text: string }
> = {
  info: { bg: '#0F172A', border: '#38BDF8', text: '#F8FAFC' },
  good: { bg: '#064E3B', border: '#34D399', text: '#ECFDF5' },
  warn: { bg: '#78350F', border: '#FBBF24', text: '#FFFBEB' },
  danger: { bg: '#7F1D1D', border: '#F87171', text: '#FEF2F2' },
};

const INDICATOR_TEXT: Record<
  IndicatorState,
  {
    heroAction: LocalizedText;
    otherMeaning: LocalizedText;
  }
> = {
  left: {
    heroAction: {
      en: 'Left Indicator ON → Shifting Left / Exiting / Pulling Over',
      ta: 'இடது இண்டிகேட்டர் → இடதுபுறம் நகர்கிறீர்கள் / வெளியேறுகிறீர்கள்',
      hi: 'बायाँ इंडिकेटर चालू → बाईं ओर जा रहे हैं / निकल रहे हैं',
      ml: 'ഇടത് ഇൻഡിക്കേറ്റർ → ഇടത്തേക്ക് മാറുന്നു / പുറത്തുകടക്കുന്നു',
      kn: 'ಎಡ ಇಂಡಿಕೇಟರ್ ಆನ್ → ಎಡಕ್ಕೆ ಸಾಗುತ್ತಿದ್ದೀರಿ / ಹೊರಬರುತ್ತಿದ್ದೀರಿ',
      te: 'ఎడమ ఇండికేటర్ ఆన్ → ఎడమవైపు మారుతున్నారు / బయటకు వెళ్తున్నారు',
    },
    otherMeaning: {
      en: 'Left Indicator ON → Vehicle moving/turning toward its LEFT',
      ta: 'இடது இண்டிகேட்டர் → அந்த வாகனம் அதன் இடதுபுறம் திரும்புகிறது',
      hi: 'बायाँ इंडिकेटर → वाहन अपनी बाईं ओर मुड़ रहा है',
      ml: 'ഇടത് ഇൻഡിക്കേറ്റർ → വാഹനം ഇടത്തോട്ട് തിരിയുന്നു',
      kn: 'ಎಡ ಇಂಡಿಕೇಟರ್ → ವಾಹನ ತನ್ನ ಎಡಕ್ಕೆ ತಿರುಗುತ್ತಿದೆ',
      te: 'ఎడమ ఇండికేటర్ → వాహనం తన ఎడమవైపుకు తిరుగుతోంది',
    },
  },
  right: {
    heroAction: {
      en: 'Right Indicator ON → Turning Right / Overtaking / Merging Right',
      ta: 'வலது இண்டிகேட்டர் → வலதுபுறம் திரும்புகிறீர்கள் / முந்துகிறீர்கள்',
      hi: 'दायाँ इंडिकेटर चालू → दाएँ मुड़ रहे हैं / ओवरटेक कर रहे हैं',
      ml: 'വലത് ഇൻഡിക്കേറ്റർ → വലത്തോട്ട് തിരിയുന്നു / ഓവർടേക്ക് ചെയ്യുന്നു',
      kn: 'ಬಲ ಇಂಡಿಕೇಟರ್ ಆನ್ → ಬಲಕ್ಕೆ ತಿರುಗುತ್ತಿದ್ದೀರಿ / ಓವರ್‌ಟೇಕ್ ಮಾಡುತ್ತಿದ್ದೀರಿ',
      te: 'కుడి ఇండికేటర్ ఆన్ → కుడివైపు తిరుగుతున్నారు / ఓవర్‌టేక్ చేస్తున్నారు',
    },
    otherMeaning: {
      en: 'Right Indicator ON → Watch out! Vehicle plans to cross or turn RIGHT',
      ta: 'வலது இண்டிகேட்டர் → கவனம்! வாகனம் வலதுபுறம் கடக்க / திரும்ப உள்ளது',
      hi: 'दायाँ इंडिकेटर → सावधान! वाहन दाईं ओर क्रॉस या मुड़ने वाला है',
      ml: 'വലത് ഇൻഡിക്കേറ്റർ → ശ്രദ്ധിക്കുക! വാഹനം വലത്തോട്ട് കടക്കുന്നു',
      kn: 'ಬಲ ಇಂಡಿಕೇಟರ್ → ಎಚ್ಚರ! ವಾಹನ ಬಲಕ್ಕೆ ದಾಟಲು/ತಿರುಗಲು ಸಿದ್ಧವಾಗಿದೆ',
      te: 'కుడి ఇండికేటర్ → జాగ్రత్త! వాహనం కుడివైపు దాటడానికి/తిరగడానికి సిద్ధంగా ఉంది',
    },
  },
  hazard: {
    heroAction: {
      en: '4-Way Hazard ON → Use ONLY for car fault / stationary emergency (never to go straight!)',
      ta: '4-வழி ஹசார்ட் → கார் பழுது / நிற்கும்போது மட்டும் (நேராகக் கடக்க அல்ல!)',
      hi: '4-वे हैज़र्ड चालू → केवल कार खराबी / रुकने पर (सीधे जाने के लिए नहीं!)',
      ml: '4-വേ ഹസാർഡ് → വാഹന തകരാറിന് മാത്രം (നേരെ പോകാൻ അല്ല!)',
      kn: '4-ವೇ ಹಜಾರ್ಡ್ → ವಾಹನ ದೋಷ / ನಿಂತಾಗ ಮಾತ್ರ (ನೇರವಾಗಿ ಹೋಗಲು ಅಲ್ಲ!)',
      te: '4-వే హజార్డ్ → వాహన లోపం / ఆగినప్పుడు మాత్రమే (నేరుగా వెళ్ళడానికి కాదు!)',
    },
    otherMeaning: {
      en: '4-Way Hazard ON → Car fault / broken down / stopped hazard ahead!',
      ta: '4-வழி ஹசார்ட் → முன்னால் வாகனம் பழுதாகி / அவசரமாக நிற்கிறது!',
      hi: '4-वे हैज़र्ड → आगे वाहन खराब है / रुका हुआ है!',
      ml: '4-വേ ഹസാർഡ് → മുന്നിൽ വാഹനം തകരാറിലായി നിർത്തിയിരിക്കുന്നു!',
      kn: '4-ವೇ ಹಜಾರ್ಡ್ → ಮುಂದೆ ವಾಹನ ಕೆಟ್ಟು ನಿಂತಿದೆ!',
      te: '4-వే హజార్డ్ → ముందు వాహనం చెడిపోయి ఆగింది!',
    },
  },
  none: {
    heroAction: {
      en: 'Indicators OFF → Continuing straight in lane',
      ta: 'இண்டிகேட்டர் அணைப்பு → நேராகச் செல்கிறீர்கள்',
      hi: 'इंडिकेटर बंद → अपनी लेन में सीधे चल रहे हैं',
      ml: 'ഇൻഡിക്കേറ്റർ ഓഫ് → നേരെ മുന്നോട്ട് പോകുന്നു',
      kn: 'ಇಂಡಿಕೇಟರ್ ಆಫ್ → ನೇರವಾಗಿ ಚಲಿಸುತ್ತಿದ್ದೀರಿ',
      te: 'ఇండికేటర్ ఆఫ్ → నేరుగా వెళ్తున్నారు',
    },
    otherMeaning: {
      en: 'No signal',
      ta: 'சைகை இல்லை',
      hi: 'कोई संकेत नहीं',
      ml: 'സിഗ്നൽ ഇല്ല',
      kn: 'ಸಂಜ್ಞೆ ಇಲ್ಲ',
      te: 'సిగ్నల్ లేదు',
    },
  },
};

function renderChipIcon(indicator: IndicatorState, braking: boolean) {
  if (indicator === 'hazard') return <OctagonAlert className="w-3.5 h-3.5 shrink-0" />;
  if (indicator === 'left') return <ArrowLeft className="w-3.5 h-3.5 shrink-0" />;
  if (indicator === 'right') return <ArrowRight className="w-3.5 h-3.5 shrink-0" />;
  if (braking) return <AlertTriangle className="w-3.5 h-3.5 shrink-0" />;
  return <ArrowUp className="w-3.5 h-3.5 shrink-0" />;
}

function getHeroActionLabel(
  indicator: IndicatorState,
  braking: boolean,
  language: Language
): string {
  if (indicator !== 'none') {
    const base = t(INDICATOR_TEXT[indicator].heroAction, language);
    if (braking) {
      const brakeWord = t(
        { en: ' • Braking', ta: ' • பிரேக்', hi: ' • ब्रेक', ml: ' • ബ്രേക്ക്', kn: ' • ಬ್ರೇಕ್', te: ' • బ్రేక్' },
        language
      );
      return `${base}${brakeWord}`;
    }
    return base;
  }
  if (braking) {
    return t(
      {
        en: 'Braking / Slowing Down (Brake lights ON)',
        ta: 'வேகம் குறைப்பு / பிரேக் (பிரேக் விளக்கு எரிகிறது)',
        hi: 'ब्रेक / धीमे हो रहे हैं (ब्रेक लाइट चालू)',
        ml: 'വേഗത കുറയ്ക്കുന്നു / ബ്രേക്ക് (ബ്രേക്ക് ലൈറ്റ് ഓൺ)',
        kn: 'ಬ್ರೇಕ್ / ನಿಧಾನಗೊಳಿಸುತ್ತಿದ್ದೀರಿ (ಬ್ರೇಕ್ ಲೈಟ್ ಆನ್)',
        te: 'బ్రేక్ / నెమ్మదిస్తున్నారు (బ్రేక్ లైట్ ఆన్)',
      },
      language
    );
  }
  return t(INDICATOR_TEXT.none.heroAction, language);
}

export const ScenarioPlayer: React.FC<ScenarioPlayerProps> = ({ scenario }) => {
  const { language } = useApp();
  const [mode, setMode] = useState<'right' | 'wrong'>('right');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const outcome = mode === 'right' ? scenario.rightWay : scenario.wrongWay;
  const duration = outcome.duration;

  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(true);
    lastFrameRef.current = null;
  }, [scenario.id, mode]);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const deltaSeconds = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + deltaSeconds;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, duration]);

  const handlePlayPause = () => {
    if (!isPlaying && currentTime >= duration - 0.05) {
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setCurrentTime(0);
    lastFrameRef.current = null;
    setIsPlaying(true);
  };

  const handleScrub = (value: number) => {
    setIsPlaying(false);
    setCurrentTime(value);
  };

  const activeStep = getActiveStep(outcome.steps, currentTime);
  const activeStepIndex = activeStep
    ? outcome.steps.findIndex((s) => s.id === activeStep.id)
    : 0;

  const heroVehicle =
    outcome.vehicles.find((v) => v.isHero) || outcome.vehicles[0];
  const heroState = heroVehicle
    ? interpolateVehicle(heroVehicle.keyframes, currentTime)
    : { x: 0, y: 0, angle: 0, indicator: 'none' as const, braking: false, headlight: 'off' as const };

  const otherSignals = outcome.vehicles
    .filter((v) => !heroVehicle || v.id !== heroVehicle.id)
    .map((v) => {
      const st = interpolateVehicle(v.keyframes, currentTime);
      return {
        id: v.id,
        label: v.label ? t(v.label, language) : v.type.toUpperCase(),
        indicator: st.indicator,
        braking: st.braking,
      };
    })
    .filter((item) => item.indicator !== 'none' || item.braking);

  return (
    <section aria-label={t(scenario.title, language)} className="space-y-4">
      {/* Right way / Wrong way + View Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white dark:bg-[#181B22] p-3 rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm">
        <div
          role="tablist"
          aria-label="Compare Right Way and Wrong Way"
          className="grid grid-cols-2 gap-2 w-full sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'right'}
            onClick={() => setMode('right')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              mode === 'right'
                ? 'bg-[#0D6E46] text-white'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t(UI_STRINGS.rightWay, language)}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'wrong'}
            onClick={() => setMode('wrong')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              mode === 'wrong'
                ? 'bg-[#C81E1E] text-white'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{t(UI_STRINGS.wrongWay, language)}</span>
          </button>
        </div>

        {/* Camera View Switcher */}
        <div
          role="group"
          aria-label="Camera perspective"
          className="grid grid-cols-3 sm:inline-flex items-center rounded-lg bg-stone-100 dark:bg-[#111317] p-1 border border-stone-200 dark:border-stone-800 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-colors text-center leading-tight ${
              viewMode === 'split'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t(UI_STRINGS.viewSplit, language)}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('top')}
            className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-colors text-center leading-tight ${
              viewMode === 'top'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t(UI_STRINGS.viewTopDown, language)}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('driver')}
            className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-colors text-center leading-tight ${
              viewMode === 'driver'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Car className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t(UI_STRINGS.viewDriverFront, language)}</span>
          </button>
        </div>
      </div>

      {/* Outcome Summary */}
      <p
        className={`text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl border ${
          mode === 'right'
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-200'
            : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-500/30 text-rose-950 dark:text-rose-200'
        }`}
      >
        {t(outcome.summary, language)}
      </p>

      {/* Stage Container */}
      <div
        className={`relative rounded-xl overflow-hidden border-2 shadow-md bg-[#111317] transition-colors ${
          mode === 'right'
            ? 'border-[#0D6E46] dark:border-emerald-600/70'
            : 'border-[#C81E1E] dark:border-rose-600/70'
        }`}
      >
        <div
          className={`grid gap-0.5 bg-stone-950 ${
            viewMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {(viewMode === 'split' || viewMode === 'top') && (
            <div className="relative bg-slate-900">
              <div className="absolute top-2.5 right-2.5 z-10 pointer-events-none">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow ${
                    mode === 'right'
                      ? 'bg-[#0D6E46] text-white'
                      : 'bg-[#C81E1E] text-white'
                  }`}
                >
                  {mode === 'right' ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  {t(UI_STRINGS.viewTopDown, language)}
                </span>
              </div>

              <svg
                viewBox="0 0 800 420"
                className="w-full h-auto block"
                role="img"
                aria-label={`${t(scenario.title, language)} — ${
                  mode === 'right'
                    ? t(UI_STRINGS.rightWay, language)
                    : t(UI_STRINGS.wrongWay, language)
                }: ${activeStep ? t(activeStep.caption, language) : ''}`}
              >
                <RoadCanvas road={scenario.road} language={language} />

                {outcome.vehicles.map((vehicle) => {
                  const state = interpolateVehicle(vehicle.keyframes, currentTime);
                  return (
                    <VehicleSvg
                      key={vehicle.id}
                      type={vehicle.type}
                      x={state.x}
                      y={state.y}
                      angle={state.angle}
                      color={vehicle.color}
                      indicator={state.indicator}
                      braking={state.braking}
                      headlight={state.headlight}
                      isHero={vehicle.isHero}
                      label={vehicle.label ? t(vehicle.label, language) : undefined}
                    />
                  );
                })}

                <AnimatePresence>
                  {activeStep?.callout && (
                    <motion.g
                      key={`${mode}-${activeStep.id}`}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      transform={`translate(${activeStep.callout.x}, ${activeStep.callout.y})`}
                    >
                      {(() => {
                        const text = t(activeStep.callout.text, language);
                        const tone = activeStep.callout.tone || 'info';
                        const style = CALLOUT_STYLES[tone];
                        const boxW = Math.max(120, text.length * 6.8 + 26);
                        return (
                          <g>
                            <rect
                              x={-boxW / 2}
                              y={-15}
                              width={boxW}
                              height={30}
                              rx={15}
                              fill={style.bg}
                              stroke={style.border}
                              strokeWidth="2"
                            />
                            <text
                              x={0}
                              y={4}
                              textAnchor="middle"
                              fontSize="12"
                              fontWeight="700"
                              fill={style.text}
                            >
                              {text}
                            </text>
                          </g>
                        );
                      })()}
                    </motion.g>
                  )}
                </AnimatePresence>
              </svg>
            </div>
          )}

          {(viewMode === 'split' || viewMode === 'driver') && (
            <div className="relative bg-slate-900">
              <DriverFrontView
                scenario={scenario}
                mode={mode}
                currentTime={currentTime}
                language={language}
              />
            </div>
          )}
        </div>

        {/* Controls Bar */}
        <div className="bg-[#181B22] text-white px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3 border-t border-stone-800">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePlayPause}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0D6E46] hover:bg-[#0B5A39] text-white font-bold text-sm transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>{t(UI_STRINGS.pause, language)}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t(UI_STRINGS.play, language)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t(UI_STRINGS.replay, language)}</span>
            </button>
          </div>

          <div className="flex-1 min-w-0 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.05}
              value={currentTime}
              onChange={(e) => handleScrub(parseFloat(e.target.value))}
              aria-label="Animation timeline"
              className="w-full road-scrubber cursor-pointer"
            />
            <span className="text-xs font-mono text-stone-300 shrink-0 tabular-nums">
              {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
            </span>
          </div>
        </div>
      </div>

      {/* Live Indicator & Intent Chips */}
      <div className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 sm:p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          <Radio className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>
            {t(
              {
                en: 'Live Indicator & Intent Signals',
                ta: 'நேரடி இண்டிகேட்டர் & வாகன சைகை தகவல்கள்',
                hi: 'लाइव इंडिकेटर और वाहन संकेत जानकारी',
                ml: 'ലൈവ് ഇൻഡിക്കേറ്റർ & വാഹന സിഗ്നലുകൾ',
                kn: 'ಲೈವ್ ಇಂಡಿಕೇಟರ್ ಮತ್ತು ವಾಹನ ಸಂಜ್ಞೆ ಮಾಹಿತಿ',
                te: 'లైవ్ ఇండికేటర్ & వాహన సంజ్ఞల సమాచారం',
              },
              language
            )}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              heroState.indicator === 'hazard'
                ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'
                : heroState.indicator !== 'none'
                  ? 'bg-sky-50 dark:bg-sky-500/15 border-sky-300 dark:border-sky-500/40 text-sky-900 dark:text-sky-200'
                  : heroState.braking
                    ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/40 text-rose-900 dark:text-rose-200'
                    : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
            }`}
          >
            {renderChipIcon(heroState.indicator, heroState.braking)}
            <span>
              <strong className="mr-1">
                {heroVehicle?.label ? t(heroVehicle.label, language) : 'You'}:
              </strong>
              {getHeroActionLabel(heroState.indicator, heroState.braking, language)}
            </span>
          </span>

          {otherSignals.map((item) => (
            <span
              key={item.id}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                item.indicator === 'hazard' || item.indicator !== 'none'
                  ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'
                  : 'bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/40 text-rose-900 dark:text-rose-200'
              }`}
            >
              {renderChipIcon(item.indicator, item.braking)}
              <span>
                <strong className="mr-1">{item.label}:</strong>
                {item.indicator !== 'none'
                  ? t(INDICATOR_TEXT[item.indicator].otherMeaning, language)
                  : t(
                      {
                        en: 'Brake lights ON — slowing/stopping!',
                        ta: 'பிரேக் விளக்கு எரிகிறது — மெதுவாகிறது/நிற்கிறது!',
                        hi: 'ब्रेक लाइट चालू — धीमी हो रही / रुक रही है!',
                        ml: 'ബ്രേക്ക് ലൈറ്റ് ഓൺ — വേഗത കുറയ്ക്കുന്നു!',
                        kn: 'ಬ್ರೇಕ್ ಲೈಟ್ ಆನ್ — ನಿಧಾನ/ನಿಲ್ಲುತ್ತಿದೆ!',
                        te: 'బ్రేక్ లైట్ ఆన్ — నెమ్మదిస్తోంది/ఆగుతోంది!',
                      },
                      language
                    )}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Step-by-step caption under the animation */}
      <div
        aria-live="polite"
        className="bg-white dark:bg-[#181B22] rounded-xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5 shadow-sm space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {t(UI_STRINGS.stepCaptionLabel, language)}
          </span>
          <div className="flex items-center gap-1.5">
            {outcome.steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setCurrentTime(step.startTime + 0.05);
                    setIsPlaying(true);
                  }}
                  aria-label={`Jump to step ${idx + 1}`}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                    isActive
                      ? mode === 'right'
                        ? 'bg-[#0D6E46] text-white'
                        : 'bg-[#C81E1E] text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100 leading-relaxed">
          {activeStep ? t(activeStep.caption, language) : ''}
        </p>
      </div>

      {/* The Rule Box */}
      <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-500/35 p-4 sm:p-5 flex items-start gap-3.5">
        <div className="p-2 rounded-lg bg-[#0D6E46] text-white shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0D6E46] dark:text-emerald-400 mb-1">
            {t(UI_STRINGS.theRule, language)}
          </h2>
          <p className="text-base sm:text-lg font-bold text-emerald-950 dark:text-emerald-100 leading-snug">
            {t(scenario.rule, language)}
          </p>
        </div>
      </div>
    </section>
  );
};
