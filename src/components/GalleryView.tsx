import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Film,
  Gamepad2,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Search,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_CLIPS } from '../data/galleryClips';
import { GalleryClip } from '../types';
import { GalleryMatchGame } from './GalleryMatchGame';
import { StandalonePdfReader } from './StandalonePdfReader';
import {
  downloadGalleryCategoryPdf,
  downloadGalleryClipPdf,
  generateGalleryCategoryPdfBlob,
  generateGalleryClipPdfBlob,
} from '../utils/pdfGenerator';
import { speakAsync, speakText, stopSpeaking } from '../utils/speech';
import {
  checkEnglishPronunciation,
  checkGermanPronunciation,
  isSpeechRecognitionSupported,
  listenOnce,
  stopListening,
} from '../utils/speechRecognition';

interface GalleryViewProps {
  watchedClipIds: string[];
  onMarkWatched: (clipId: string) => void;
}

type GalleryMode = 'video' | 'file' | 'game';
type PlayPhase = 'idle' | 'de1' | 'de2' | 'en1' | 'mic-de' | 'mic-en' | 'done';
type PracticeLang = 'de' | 'en' | 'both';
type MicState =
  | 'idle'
  | 'listening'
  | 'correct'
  | 'retry-speaking'
  | 'no-speech'
  | 'denied'
  | 'unsupported'
  | 'error';

const PAGE_SIZE = 48;

export const GalleryView: React.FC<GalleryViewProps> = ({
  watchedClipIds,
  onMarkWatched,
}) => {
  const [mode, setMode] = useState<GalleryMode>('video');
  const [category, setCategory] = useState<'all' | GalleryClip['category']>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeClipId, setActiveClipId] = useState<string>(GALLERY_CLIPS[0].id);

  // Interactive Video Class state (German x2 -> English x1 -> Optional Mic Check in DE / EN / Both)
  const [phase, setPhase] = useState<PlayPhase>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [slowMode, setSlowMode] = useState(true);
  const [micEnabled, setMicEnabled] = useState(true);
  const [practiceLang, setPracticeLang] = useState<PracticeLang>('both');

  // Mic Pronunciation Check state
  const [micTargetLang, setMicTargetLang] = useState<'de' | 'en'>('de');
  const [micState, setMicState] = useState<MicState>('idle');
  const [spokenText, setSpokenText] = useState('');
  const [attempts, setAttempts] = useState(0);

  const runRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const micSupported = useMemo(() => isSpeechRecognitionSupported(), []);

  // File / PDF viewer state
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfBusyId, setPdfBusyId] = useState<string | null>(null);
  const [bulkPdfProgress, setBulkPdfProgress] = useState<number | null>(null);

  const scrollToStage = () => {
    window.requestAnimationFrame(() => {
      if (stageRef.current) {
        const top = stageRef.current.getBoundingClientRect().top + window.scrollY - 78;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const filteredClips = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GALLERY_CLIPS.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (!q) return true;
      return (
        c.wordFa.toLowerCase().includes(q) ||
        c.wordDe.toLowerCase().includes(q) ||
        c.wordEn.toLowerCase().includes(q) ||
        c.categoryFa.toLowerCase().includes(q) ||
        (c.numberValue !== undefined && String(c.numberValue) === q)
      );
    });
  }, [category, search]);

  const displayedClips = useMemo(
    () => filteredClips.slice(0, visibleCount),
    [filteredClips, visibleCount]
  );

  const activeClip = useMemo(
    () => GALLERY_CLIPS.find((c) => c.id === activeClipId) ?? filteredClips[0] ?? GALLERY_CLIPS[0],
    [activeClipId, filteredClips]
  );

  const fullDe = activeClip.article ? `${activeClip.article} ${activeClip.wordDe}` : activeClip.wordDe;

  const stopAll = () => {
    runRef.current += 1;
    stopSpeaking();
    stopListening();
    setIsPlaying(false);
    setPhase('idle');
    setMicState('idle');
  };

  useEffect(() => {
    return () => {
      stopAll();
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advanceToNextClip = (currentClip: GalleryClip) => {
    const pool = filteredClips.length > 0 ? filteredClips : GALLERY_CLIPS;
    const idx = pool.findIndex((c) => c.id === currentClip.id);
    if (idx >= 0 && idx + 1 < pool.length) {
      const next = pool[idx + 1];
      setActiveClipId(next.id);
      setSpokenText('');
      setAttempts(0);
      setMicState('idle');
      setTimeout(() => {
        playVideoClass(next);
      }, 450);
    } else {
      setIsPlaying(false);
      setPhase('done');
    }
  };

  const runMicAttempt = async (
    clip: GalleryClip,
    lang: 'de' | 'en',
    myRun: number,
    chainNextEnglish: boolean
  ) => {
    if (runRef.current !== myRun) return;
    setMicTargetLang(lang);
    setPhase(lang === 'de' ? 'mic-de' : 'mic-en');

    if (!micSupported) {
      setMicState('unsupported');
      return;
    }

    setMicState('listening');
    const res = await listenOnce(lang === 'de' ? 'de-DE' : 'en-US', 7000);
    if (runRef.current !== myRun) return;
    if (res.status === 'aborted') return;

    if (res.status === 'denied') {
      setMicState('denied');
      return;
    }
    if (res.status === 'unsupported') {
      setMicState('unsupported');
      return;
    }
    if (res.status === 'no-speech' || res.status === 'error') {
      setMicState('no-speech');
      return;
    }

    const list = res.alternatives.length ? res.alternatives : [res.transcript];
    const check =
      lang === 'de'
        ? checkGermanPronunciation(clip.wordDe, clip.article, list, clip.numberValue)
        : checkEnglishPronunciation(clip.wordEn, list, clip.numberValue);

    setSpokenText(check.spoken);

    if (check.matched) {
      setMicState('correct');
      await new Promise((r) => setTimeout(r, 1250));
      if (runRef.current !== myRun) return;

      if (lang === 'de' && chainNextEnglish) {
        setAttempts(0);
        setSpokenText('');
        await runMicAttempt(clip, 'en', myRun, false);
        return;
      }

      onMarkWatched(clip.id);
      if (autoNext) {
        advanceToNextClip(clip);
      } else {
        setIsPlaying(false);
        setPhase('done');
      }
      return;
    }

    // Wrong pronunciation: repeat target word ONCE more in that exact language, then listen again!
    setAttempts((a) => a + 1);
    setMicState('retry-speaking');
    const targetSpeech = lang === 'de' ? (clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe) : clip.wordEn;
    await new Promise((r) => setTimeout(r, 450));
    if (runRef.current !== myRun) return;
    await speakAsync(targetSpeech, lang === 'de' ? 'de-DE' : 'en-US', lang === 'de' ? (slowMode ? 0.68 : 0.82) : 0.86);
    if (runRef.current !== myRun) return;
    await new Promise((r) => setTimeout(r, 350));
    if (runRef.current !== myRun) return;
    await runMicAttempt(clip, lang, myRun, chainNextEnglish);
  };

  // Flow: German #1 -> German #2 -> English #1 -> Optional Mic Check (DE, EN, or Both)
  const playVideoClass = async (clip: GalleryClip) => {
    const myRun = runRef.current + 1;
    runRef.current = myRun;
    stopSpeaking();
    stopListening();

    setIsPlaying(true);
    setSpokenText('');
    setAttempts(0);
    setMicState('idle');

    const clipFullDe = clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe;
    const deRate = slowMode ? 0.68 : 0.85;

    setPhase('de1');
    await speakAsync(clipFullDe, 'de-DE', deRate);
    if (runRef.current !== myRun) return;
    await new Promise((r) => setTimeout(r, 600));
    if (runRef.current !== myRun) return;

    setPhase('de2');
    await speakAsync(clipFullDe, 'de-DE', Math.max(0.62, deRate - 0.04));
    if (runRef.current !== myRun) return;
    await new Promise((r) => setTimeout(r, 600));
    if (runRef.current !== myRun) return;

    setPhase('en1');
    await speakAsync(clip.wordEn, 'en-US', 0.88);
    if (runRef.current !== myRun) return;
    await new Promise((r) => setTimeout(r, 500));
    if (runRef.current !== myRun) return;

    if (micEnabled) {
      if (practiceLang === 'en') {
        await runMicAttempt(clip, 'en', myRun, false);
      } else if (practiceLang === 'both') {
        await runMicAttempt(clip, 'de', myRun, true);
      } else {
        await runMicAttempt(clip, 'de', myRun, false);
      }
    } else {
      onMarkWatched(clip.id);
      if (autoNext) {
        advanceToNextClip(clip);
      } else {
        setIsPlaying(false);
        setPhase('done');
      }
    }
  };

  const handleDirectSpeakAndMic = (lang: 'de' | 'en') => {
    const myRun = runRef.current + 1;
    runRef.current = myRun;
    stopSpeaking();
    stopListening();
    setIsPlaying(true);
    setSpokenText('');
    setAttempts(0);
    setMicState('idle');

    const text = lang === 'de' ? fullDe : activeClip.wordEn;
    setPhase(lang === 'de' ? 'de1' : 'en1');

    (async () => {
      await speakAsync(text, lang === 'de' ? 'de-DE' : 'en-US', lang === 'de' ? (slowMode ? 0.68 : 0.84) : 0.88);
      if (runRef.current !== myRun) return;
      await runMicAttempt(activeClip, lang, myRun, false);
    })();
  };

  const handleSkipPronunciation = () => {
    const current = activeClip;
    stopListening();
    stopSpeaking();
    // If skipping German during "both" mode, jump to English mic practice next
    if (phase === 'mic-de' && practiceLang === 'both') {
      const myRun = runRef.current + 1;
      runRef.current = myRun;
      setSpokenText('');
      setAttempts(0);
      runMicAttempt(current, 'en', myRun, false);
      return;
    }

    onMarkWatched(current.id);
    setMicState('idle');
    setSpokenText('');
    if (autoNext) {
      advanceToNextClip(current);
    } else {
      setIsPlaying(false);
      setPhase('done');
    }
  };

  const selectClipAndPlay = (clip: GalleryClip, playNow = false, scrollUp = false) => {
    stopAll();
    setActiveClipId(clip.id);
    setSpokenText('');
    setAttempts(0);
    if (scrollUp) {
      scrollToStage();
    }
    if (playNow) {
      setTimeout(() => playVideoClass(clip), 90);
    }
  };

  const goRelativeClip = (delta: number) => {
    const pool = filteredClips.length > 0 ? filteredClips : GALLERY_CLIPS;
    const idx = pool.findIndex((c) => c.id === activeClip.id);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    selectClipAndPlay(pool[nextIdx], isPlaying);
  };

  const handlePreviewPdf = async (clip: GalleryClip) => {
    setPdfBusyId(clip.id);
    scrollToStage();
    try {
      const blob = await generateGalleryClipPdfBlob(clip);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfTitle(`کارت مصور #${clip.order}: ${clip.wordFa} (${clip.article ? clip.article + ' ' : ''}${clip.wordDe})`);
      onMarkWatched(clip.id);
    } finally {
      setPdfBusyId(null);
    }
  };

  const handleDownloadPdf = async (clip: GalleryClip) => {
    setPdfBusyId(clip.id);
    try {
      await downloadGalleryClipPdf(clip);
      onMarkWatched(clip.id);
    } finally {
      setPdfBusyId(null);
    }
  };

  const activeCategoryMeta = GALLERY_CATEGORIES.find((c) => c.id === category) ?? GALLERY_CATEGORIES[0];

  const handleDownloadCategoryPdf = async () => {
    if (filteredClips.length === 0 || bulkPdfProgress !== null) return;
    setBulkPdfProgress(1);
    try {
      const label = search.trim() ? `${activeCategoryMeta.labelFa} - جستجو` : activeCategoryMeta.labelFa;
      await downloadGalleryCategoryPdf(filteredClips, category, label, (pct) => setBulkPdfProgress(pct));
    } finally {
      setBulkPdfProgress(null);
    }
  };

  const handlePreviewCategoryPdf = async () => {
    if (filteredClips.length === 0 || bulkPdfProgress !== null) return;
    scrollToStage();
    setBulkPdfProgress(1);
    try {
      const label = search.trim() ? `${activeCategoryMeta.labelFa} - جستجو` : activeCategoryMeta.labelFa;
      const blob = await generateGalleryCategoryPdfBlob(filteredClips, label, (pct) => setBulkPdfProgress(pct));
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfTitle(`کتابچه کامل «${label}» (${filteredClips.length} آیتم)`);
    } finally {
      setBulkPdfProgress(null);
    }
  };

  const renderVisualBadge = (clip: GalleryClip, size: 'lg' | 'sm') => {
    if (clip.category === 'colors' && clip.swatchHex) {
      return (
        <div
          className={`${
            size === 'lg' ? 'h-32 w-32 sm:h-44 sm:w-44 border-8' : 'h-20 w-20 border-4'
          } rounded-full shadow-lg border-white flex items-center justify-center`}
          style={{ backgroundColor: clip.swatchHex }}
          aria-label={clip.wordFa}
        >
          <span className={size === 'lg' ? 'text-4xl drop-shadow' : 'text-2xl drop-shadow'}>
            {clip.emoji}
          </span>
        </div>
      );
    }

    if (clip.category === 'numbers' && clip.numberValue !== undefined) {
      return (
        <div
          className={`${
            size === 'lg' ? 'h-32 w-32 sm:h-44 sm:w-44 text-5xl sm:text-7xl border-4' : 'h-20 w-20 text-3xl border-2'
          } rounded-full bg-white/95 shadow-lg flex items-center justify-center font-mono-num font-extrabold`}
          style={{ borderColor: clip.accentHex, color: clip.accentHex }}
        >
          {clip.numberValue}
        </div>
      );
    }

    return (
      <div
        className={`${
          size === 'lg'
            ? 'h-32 w-32 sm:h-44 sm:w-44 border-4 text-7xl sm:text-8xl'
            : 'h-20 w-20 border-2 text-5xl'
        } rounded-full bg-white/90 shadow-md flex items-center justify-center select-none leading-none`}
        style={{ borderColor: clip.accentHex }}
      >
        <span>{clip.emoji}</span>
      </div>
    );
  };

  const phaseLabel =
    phase === 'de1'
      ? 'آلمانی (بار اول)'
      : phase === 'de2'
      ? 'آلمانی (بار دوم)'
      : phase === 'en1'
      ? 'انگلیسی (یک بار)'
      : phase === 'mic-de'
      ? 'میکروفون: آلمانی'
      : phase === 'mic-en'
      ? 'میکروفون: انگلیسی'
      : phase === 'done'
      ? 'پایان کلیپ'
      : 'آماده پخش';

  const currentTargetText = micTargetLang === 'de' ? fullDe : activeClip.wordEn;
  const currentTargetName = micTargetLang === 'de' ? 'آلمانی' : 'انگلیسی';

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Mode Switch */}
      <div ref={stageRef} className="scroll-mt-20 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            گالری مصور آلمانی و انگلیسی ({GALLERY_CLIPS.length} آیتم)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            پخش ۲ بار آلمانی و ۱ بار انگلیسی، سپس تمرین اختیاری تلفظ با میکروفون (آلمانی یا انگلیسی، بدون مثال اضافه).
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              stopAll();
              setMode('video');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
              mode === 'video'
                ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>پخش ویدیو ({GALLERY_CLIPS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              stopAll();
              setMode('file');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
              mode === 'file'
                ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>فایل PDF ({GALLERY_CLIPS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              stopAll();
              setMode('game');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
              mode === 'game'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Gamepad2 className="h-4 w-4" />
            <span>بازی تصویری</span>
          </button>
        </div>
      </div>

      {/* Timed Picture-Matching Game Mode */}
      {mode === 'game' && <GalleryMatchGame initialCategory={category} />}

      {/* Video Class Stage */}
      {mode === 'video' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm bg-white dark:bg-slate-900">
          <div
            className={`relative min-h-[340px] sm:min-h-[390px] bg-gradient-to-br ${activeClip.bgGradient} flex flex-col justify-between p-5 sm:p-8 overflow-hidden`}
          >
            <img
              src={activeClip.coverImage}
              alt={activeClip.categoryFa}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-[0.10] pointer-events-none"
            />

            <div className="relative z-10 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-slate-700">
              <span>
                #{activeClip.order} · {activeClip.categoryFa}
              </span>
              <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-800">
                {phaseLabel}
              </span>
            </div>

            <div
              key={activeClip.id}
              className="relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 py-4 animate-kids-pop"
            >
              <div className={isPlaying && (phase === 'de1' || phase === 'de2' || phase === 'en1') ? 'animate-kids-bounce' : ''}>
                {renderVisualBadge(activeClip, 'lg')}
              </div>

              <div className="max-w-lg w-full text-center sm:text-right space-y-3 bg-white/92 backdrop-blur-xs rounded-2xl p-5 sm:p-6 shadow-md border border-white">
                <p className="text-xl sm:text-2xl font-bold text-slate-900">
                  {activeClip.wordFa}
                </p>

                <p
                  className={`font-de text-3xl sm:text-5xl font-extrabold tracking-tight transition-transform ${
                    phase === 'de1' || phase === 'de2' || phase === 'mic-de' ? 'scale-105' : ''
                  }`}
                  style={{ color: activeClip.accentHex }}
                >
                  {fullDe}
                </p>

                <p className="text-sm sm:text-base font-medium text-slate-600">
                  {activeClip.phoneticFa}
                </p>

                <p
                  className={`font-de text-lg sm:text-xl font-bold transition-transform border-t border-slate-200 pt-2 ${
                    phase === 'en1' || phase === 'mic-en' ? 'text-blue-700 scale-105' : 'text-slate-700'
                  }`}
                >
                  English: {activeClip.wordEn}
                </p>

                {/* Dedicated DE & EN speak + mic buttons */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => speakText(fullDe, { lang: 'de-DE', rate: slowMode ? 0.65 : 0.85 })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>تلفظ آلمانی</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(activeClip.wordEn, { lang: 'en-US', rate: 0.88 })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>تلفظ انگلیسی</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDirectSpeakAndMic('de')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                    title="پخش آلمانی و بررسی تلفظ آلمانی با میکروفون"
                  >
                    <Mic className="h-3.5 w-3.5" />
                    <span>تمرین آلمانی</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDirectSpeakAndMic('en')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                    title="پخش انگلیسی و بررسی تلفظ انگلیسی با میکروفون"
                  >
                    <Mic className="h-3.5 w-3.5" />
                    <span>تمرین انگلیسی</span>
                  </button>
                </div>

                {/* Live Microphone Feedback Panel */}
                {(phase === 'mic-de' || phase === 'mic-en') && (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-right">
                    {micState === 'listening' && (
                      <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold">
                        <Mic className="h-4 w-4 animate-pulse shrink-0" />
                        <span>
                          گوش می‌دهم... حالا به <strong>{currentTargetName}</strong> بگو:{' '}
                          <span className="font-de">{currentTargetText}</span>
                        </span>
                      </div>
                    )}

                    {micState === 'correct' && (
                      <div className="text-emerald-700 text-sm font-bold flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span>
                          آفرین! تلفظ {currentTargetName} درست بود
                          {spokenText ? ` («${spokenText}»)` : ''}
                        </span>
                      </div>
                    )}

                    {micState === 'retry-speaking' && (
                      <div className="text-amber-800 text-sm font-semibold space-y-1">
                        <p>
                          دقیق نبود{spokenText ? ` (شنیده شد: «${spokenText}»)` : ''}. دوباره به {currentTargetName} گوش بده و تکرار کن!
                        </p>
                        <p className="text-xs text-slate-600">
                          تلاش شماره {attempts} · در حال پخش مجدد {currentTargetName}...
                        </p>
                      </div>
                    )}

                    {micState === 'no-speech' && (
                      <p className="text-amber-800 text-xs sm:text-sm font-medium">
                        صدایی شنیده نشد. روی «تلاش دوباره» بزن یا «رد تلفظ» را انتخاب کن.
                      </p>
                    )}

                    {micState === 'denied' && (
                      <p className="text-red-700 text-xs sm:text-sm font-medium">
                        دسترسی به میکروفون داده نشد. اجازه میکروفون را در مرورگر فعال کنید یا «رد تلفظ» را بزنید.
                      </p>
                    )}

                    {micState === 'unsupported' && (
                      <p className="text-amber-800 text-xs sm:text-sm font-medium">
                        مرورگر شما تشخیص صوتی میکروفون را پشتیبانی نمی‌کند (پیشنهاد: Chrome یا Edge).
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {(micState === 'no-speech' || micState === 'denied' || micState === 'error') && (
                        <button
                          type="button"
                          onClick={() => handleDirectSpeakAndMic(micTargetLang)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          <Mic className="h-3.5 w-3.5" />
                          <span>تلاش دوباره ({currentTargetName})</span>
                        </button>
                      )}
                      {micState !== 'correct' && (
                        <button
                          type="button"
                          onClick={() =>
                            speakText(currentTargetText, {
                              lang: micTargetLang === 'de' ? 'de-DE' : 'en-US',
                              rate: micTargetLang === 'de' ? (slowMode ? 0.65 : 0.85) : 0.88,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>پخش مجدد {currentTargetName}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleSkipPronunciation}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-900 cursor-pointer"
                      >
                        <SkipForward className="h-3.5 w-3.5" />
                        <span>رد تلفظ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step sequence bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-slate-700">
              {(
                [
                  { id: 'de1', label: 'آلمانی ۱' },
                  { id: 'de2', label: 'آلمانی ۲' },
                  { id: 'en1', label: 'انگلیسی' },
                  ...(practiceLang !== 'en' ? [{ id: 'mic-de' as PlayPhase, label: 'میکروفون آلمانی' }] : []),
                  ...(practiceLang !== 'de' ? [{ id: 'mic-en' as PlayPhase, label: 'میکروفون انگلیسی' }] : []),
                ] as { id: PlayPhase; label: string }[]
              ).map((step) => (
                <span
                  key={step.id}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    phase === step.id ? 'bg-blue-700 text-white' : 'bg-white/75 text-slate-700'
                  }`}
                >
                  {step.label}
                </span>
              ))}
            </div>
          </div>

          {/* Player Controls */}
          <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => (isPlaying ? stopAll() : playVideoClass(activeClip))}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'توقف' : 'پخش کلاس ویدیویی'}</span>
              </button>

              <button
                type="button"
                onClick={() => goRelativeClip(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="قبلی"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goRelativeClip(1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="بعدی"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectClipAndPlay(activeClip, true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="پخش از ابتدا"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Practice language selector for mic */}
              <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
                {(
                  [
                    { id: 'de', label: 'فقط آلمانی' },
                    { id: 'en', label: 'فقط انگلیسی' },
                    { id: 'both', label: 'هر دو' },
                  ] as { id: PracticeLang; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPracticeLang(opt.id)}
                    className={`px-2.5 py-1.5 rounded-md cursor-pointer ${
                      practiceLang === opt.id
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMicEnabled((m) => !m)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  micEnabled
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {micEnabled ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                <span>{micEnabled ? 'میکروفون: روشن' : 'میکروفون: خاموش'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSlowMode((s) => !s)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  slowMode
                    ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {slowMode ? 'سرعت: آرام' : 'سرعت: معمولی'}
              </button>
              <button
                type="button"
                onClick={() => setAutoNext((a) => !a)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  autoNext
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                پخش خودکار بعدی
              </button>
              <button
                type="button"
                disabled={pdfBusyId === activeClip.id}
                onClick={() => handleDownloadPdf(activeClip)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3.5 py-2 text-xs font-medium cursor-pointer disabled:opacity-50"
              >
                {pdfBusyId === activeClip.id ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span>دانلود PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-1.5">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  category === cat.id
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.labelFa} ({cat.count})
              </button>
            ))}
          </div>
          <div className="relative min-w-[210px] flex-1 sm:flex-none">
            <Search className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="جستجو (اسب، Pferd، horse یا عدد)..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pr-9 pl-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            نمایش {displayedClips.length} از {filteredClips.length} آیتم
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'file' && (
              <button
                type="button"
                disabled={bulkPdfProgress !== null || filteredClips.length === 0}
                onClick={handlePreviewCategoryPdf}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 px-3.5 py-2 text-xs font-semibold text-blue-800 dark:text-blue-300 hover:bg-blue-100 disabled:opacity-50 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>نمایش PDF یکجا «{activeCategoryMeta.labelFa}»</span>
              </button>
            )}
            <button
              type="button"
              disabled={bulkPdfProgress !== null || filteredClips.length === 0}
              onClick={handleDownloadCategoryPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
            >
              {bulkPdfProgress !== null ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span className="tabular-nums">در حال ساخت PDF کلی ({bulkPdfProgress}%)</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>دانلود PDF کلی «{activeCategoryMeta.labelFa}» ({filteredClips.length})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Standalone PDF Reader */}
      {mode === 'file' && pdfUrl && (
        <StandalonePdfReader
          title={pdfTitle}
          storageKey={`gallery:${category}:${pdfTitle}`}
          url={pdfUrl}
          onClose={() => {
            if (pdfUrl) URL.revokeObjectURL(pdfUrl);
            setPdfUrl(null);
          }}
        />
      )}

      {/* Grid of Gallery Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {displayedClips.map((clip) => {
          const isCurrent = mode === 'video' && activeClip.id === clip.id;
          const watched = watchedClipIds.includes(clip.id);
          const labelDe = clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe;
          return (
            <div
              key={clip.id}
              className={`group rounded-xl border overflow-hidden bg-white dark:bg-slate-900 flex flex-col justify-between transition-all ${
                isCurrent
                  ? 'border-blue-600 ring-2 ring-blue-600/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  mode === 'video' ? selectClipAndPlay(clip, true, true) : handlePreviewPdf(clip)
                }
                className="text-right cursor-pointer flex-1 flex flex-col"
              >
                <div
                  className={`relative h-28 bg-gradient-to-br ${clip.bgGradient} flex items-center justify-center`}
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    {renderVisualBadge(clip, 'sm')}
                  </div>
                  <span className="absolute top-2 right-2 font-mono-num text-[11px] font-semibold bg-white/85 text-slate-700 rounded px-1.5 py-0.5">
                    #{clip.order}
                  </span>
                  {watched && (
                    <CheckCircle2 className="absolute top-2 left-2 h-4 w-4 text-emerald-600 bg-white rounded-full" />
                  )}
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {clip.wordFa}
                  </p>
                  <p className="font-de text-sm font-semibold truncate" style={{ color: clip.accentHex }}>
                    {labelDe}
                  </p>
                  <p className="font-de text-xs text-slate-500 dark:text-slate-400 truncate">
                    {clip.wordEn}
                  </p>
                </div>
              </button>

              {mode === 'file' ? (
                <div className="px-3 pb-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={pdfBusyId === clip.id}
                    onClick={() => handlePreviewPdf(clip)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>مشاهده</span>
                  </button>
                  <button
                    type="button"
                    disabled={pdfBusyId === clip.id}
                    onClick={() => handleDownloadPdf(clip)}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-2.5 py-1.5 text-xs font-medium text-white cursor-pointer"
                    title="دانلود PDF"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="px-3 pb-3 flex items-center justify-between gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => selectClipAndPlay(clip, true, true)}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>کلاس</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakText(labelDe, { lang: 'de-DE', rate: slowMode ? 0.68 : 0.85 })}
                      className="inline-flex items-center gap-0.5 rounded px-1.5 py-1 text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 cursor-pointer"
                      title="تلفظ آلمانی"
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>DE</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(clip.wordEn, { lang: 'en-US', rate: 0.88 })}
                      className="inline-flex items-center gap-0.5 rounded px-1.5 py-1 text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                      title="تلفظ انگلیسی"
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>EN</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Load More Pagination */}
      {displayedClips.length < filteredClips.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            نمایش موارد بیشتر ({filteredClips.length - displayedClips.length} باقی‌مانده)
          </button>
        </div>
      )}
    </div>
  );
};
