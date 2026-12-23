import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Gamepad2,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  Volume2,
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_CLIPS } from '../data/galleryClips';
import { GalleryClip } from '../types';
import { speakText } from '../utils/speech';
import { getMatchBestScore, saveMatchBestScore } from '../utils/studyPrefs';

type MatchLang = 'de' | 'en' | 'both';
type GameStage = 'setup' | 'playing' | 'finished';

interface RoundCardItem {
  clip: GalleryClip;
  lang: 'de' | 'en';
  label: string;
}

interface GalleryMatchGameProps {
  initialCategory?: 'all' | GalleryClip['category'];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getLabelForLang(clip: GalleryClip, lang: 'de' | 'en'): string {
  if (lang === 'en') return clip.wordEn;
  return clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe;
}

export const GalleryMatchGame: React.FC<GalleryMatchGameProps> = ({
  initialCategory = 'all',
}) => {
  const [stage, setStage] = useState<GameStage>('setup');
  const [category, setCategory] = useState<'all' | GalleryClip['category']>(initialCategory);
  const [matchLang, setMatchLang] = useState<MatchLang>('both');
  const [durationSec, setDurationSec] = useState<number>(60);
  const [pairCount, setPairCount] = useState<number>(4);

  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [matchedTotal, setMatchedTotal] = useState<number>(0);
  const [roundsCleared, setRoundsCleared] = useState<number>(0);
  const [newRecord, setNewRecord] = useState<boolean>(false);

  const [pictureCards, setPictureCards] = useState<RoundCardItem[]>([]);
  const [wordCards, setWordCards] = useState<RoundCardItem[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedPicId, setSelectedPicId] = useState<string | null>(null);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<{ picId: string; wordId: string } | null>(null);

  const recentIdsRef = useRef<Set<string>>(new Set());
  const roundTimerRef = useRef<number | null>(null);

  const pool = useMemo(
    () =>
      category === 'all'
        ? GALLERY_CLIPS
        : GALLERY_CLIPS.filter((c) => c.category === category),
    [category]
  );

  const recordKey = `${category}:${matchLang}:${durationSec}:${pairCount}`;
  const [bestScore, setBestScore] = useState<number>(() => getMatchBestScore(recordKey));

  useEffect(() => {
    setBestScore(getMatchBestScore(recordKey));
  }, [recordKey]);

  const dealRound = useCallback(() => {
    if (pool.length === 0) return;
    const count = Math.min(pairCount, pool.length);
    const freshPool = pool.filter((c) => !recentIdsRef.current.has(c.id));
    const source = freshPool.length >= count ? freshPool : pool;
    if (freshPool.length < count) {
      recentIdsRef.current.clear();
    }
    const chosen = shuffleArray(source).slice(0, count);
    const items: RoundCardItem[] = chosen.map((clip) => {
      recentIdsRef.current.add(clip.id);
      const lang: 'de' | 'en' =
        matchLang === 'both' ? (Math.random() < 0.5 ? 'de' : 'en') : matchLang;
      return {
        clip,
        lang,
        label: getLabelForLang(clip, lang),
      };
    });

    setPictureCards(shuffleArray(items));
    setWordCards(shuffleArray(items));
    setMatchedIds([]);
    setSelectedPicId(null);
    setSelectedWordId(null);
    setWrongPair(null);
  }, [pool, pairCount, matchLang]);

  const finishGame = useCallback(
    (finalScore: number) => {
      if (roundTimerRef.current) {
        window.clearTimeout(roundTimerRef.current);
        roundTimerRef.current = null;
      }
      const prevBest = getMatchBestScore(recordKey);
      const saved = saveMatchBestScore(recordKey, finalScore);
      setBestScore(saved);
      setNewRecord(finalScore > prevBest && finalScore > 0);
      setStage('finished');
    },
    [recordKey]
  );

  const startGame = () => {
    recentIdsRef.current.clear();
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setMatchedTotal(0);
    setRoundsCleared(0);
    setNewRecord(false);
    setTimeLeft(durationSec);
    setStage('playing');
    dealRound();
  };

  // Countdown timer
  useEffect(() => {
    if (stage !== 'playing') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stage]);

  useEffect(() => {
    if (stage === 'playing' && timeLeft === 0) {
      finishGame(score);
    }
  }, [stage, timeLeft, score, finishGame]);

  // Evaluate pair whenever both sides are picked
  const checkPair = useCallback(
    (picId: string, wordId: string) => {
      if (picId === wordId) {
        const matched = wordCards.find((w) => w.clip.id === wordId);
        if (matched) {
          speakText(matched.label, { lang: matched.lang === 'de' ? 'de-DE' : 'en-US' });
        }
        const nextStreak = streak + 1;
        const points = 10 + Math.min(10, (nextStreak - 1) * 2);
        const nextMatched = [...matchedIds, picId];

        setMatchedIds(nextMatched);
        setScore((s) => s + points);
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setMatchedTotal((m) => m + 1);
        setSelectedPicId(null);
        setSelectedWordId(null);
        setWrongPair(null);

        if (nextMatched.length >= pictureCards.length && pictureCards.length > 0) {
          setRoundsCleared((r) => r + 1);
          roundTimerRef.current = window.setTimeout(() => {
            dealRound();
          }, 480);
        }
      } else {
        setWrongPair({ picId, wordId });
        setStreak(0);
        window.setTimeout(() => {
          setWrongPair(null);
          setSelectedPicId(null);
          setSelectedWordId(null);
        }, 420);
      }
    },
    [wordCards, streak, matchedIds, pictureCards.length, dealRound]
  );

  const handlePickPicture = (clipId: string) => {
    if (stage !== 'playing' || matchedIds.includes(clipId) || wrongPair) return;
    setSelectedPicId(clipId);
    if (selectedWordId) {
      checkPair(clipId, selectedWordId);
    }
  };

  const handlePickWord = (item: RoundCardItem) => {
    if (stage !== 'playing' || matchedIds.includes(item.clip.id) || wrongPair) return;
    setSelectedWordId(item.clip.id);
    if (selectedPicId) {
      checkPair(selectedPicId, item.clip.id);
    } else {
      speakText(item.label, { lang: item.lang === 'de' ? 'de-DE' : 'en-US' });
    }
  };

  const renderVisual = (clip: GalleryClip) => {
    if (clip.category === 'colors' && clip.swatchHex) {
      return (
        <div
          className="h-14 w-14 rounded-full border-4 border-white shadow flex items-center justify-center"
          style={{ backgroundColor: clip.swatchHex }}
        >
          <span className="text-xl drop-shadow">{clip.emoji}</span>
        </div>
      );
    }
    if (clip.category === 'numbers' && clip.numberValue !== undefined) {
      return (
        <div
          className="h-14 w-14 rounded-full bg-white border-2 shadow flex items-center justify-center font-mono-num text-2xl font-extrabold"
          style={{ borderColor: clip.accentHex, color: clip.accentHex }}
        >
          {clip.numberValue}
        </div>
      );
    }
    return <span className="text-4xl sm:text-5xl leading-none select-none">{clip.emoji}</span>;
  };

  const timePct = Math.max(0, Math.min(100, (timeLeft / durationSec) * 100));

  if (stage === 'setup') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-blue-700 dark:text-blue-400 text-sm font-semibold">
              <Gamepad2 className="h-4 w-4" />
              <span>بازی تطبیق تصویری زمان‌دار</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              تصویر را به کلمه آلمانی یا انگلیسی وصل کنید!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              هر تطبیق درست تلفظ همان کلمه را پخش می‌کند و امتیاز زنجیره‌ای می‌دهد. رکوردها آفلاین ذخیره می‌شوند.
            </p>
          </div>
          {bestScore > 0 && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-[11px] text-amber-800 dark:text-amber-300">بهترین رکورد این حالت</p>
                <p className="text-lg font-bold text-amber-900 dark:text-amber-200 tabular-nums">
                  {bestScore} امتیاز
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              دسته‌بندی ({pool.length} آیتم)
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as 'all' | GalleryClip['category'])}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-sm text-slate-900 dark:text-white"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.labelFa} ({c.count})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              زبان بازی
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {[
                { id: 'de' as MatchLang, label: 'آلمانی' },
                { id: 'en' as MatchLang, label: 'انگلیسی' },
                { id: 'both' as MatchLang, label: 'ترکیبی' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMatchLang(opt.id)}
                  className={`py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                    matchLang === opt.id
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              زمان دور
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {[30, 60, 90].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setDurationSec(sec)}
                  className={`py-1.5 rounded-md text-xs font-semibold tabular-nums cursor-pointer ${
                    durationSec === sec
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {sec} ثانیه
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              تعداد جفت در هر صفحه
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {[4, 6].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setPairCount(cnt)}
                  className={`py-1.5 rounded-md text-xs font-semibold tabular-nums cursor-pointer ${
                    pairCount === cnt
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cnt} جفت
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 text-sm sm:text-base font-bold cursor-pointer transition-colors"
        >
          <Play className="h-5 w-5" />
          <span>شروع بازی تصویری</span>
        </button>
      </div>
    );
  }

  if (stage === 'finished') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
          <Trophy className="h-8 w-8" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {newRecord ? 'آفرین! رکورد جدید ثبت شد!' : 'زمان تمام شد — عالی بازی کردید!'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            نتیجه شما به‌صورت آفلاین ذخیره شد.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
            <p className="text-xs text-slate-500">امتیاز</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">{score}</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
            <p className="text-xs text-slate-500">رکورد</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">{bestScore}</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
            <p className="text-xs text-slate-500">تطبیق درست</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{matchedTotal}</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
            <p className="text-xs text-slate-500">بیشترین زنجیره</p>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">{bestStreak}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>بازی دوباره</span>
          </button>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            تغییر دسته یا زمان
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
      {/* Top HUD */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-sm font-bold">
            <span
              className={`inline-flex items-center gap-1.5 tabular-nums ${
                timeLeft <= 10
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              <Timer className="h-4 w-4" />
              {timeLeft} ثانیه
            </span>
            <span className="text-blue-700 dark:text-blue-400 tabular-nums">
              امتیاز: {score}
            </span>
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 tabular-nums">
                <Flame className="h-4 w-4" />
                ×{streak}
              </span>
            )}
            <span className="text-xs font-medium text-slate-500 tabular-nums hidden sm:inline">
              دور {roundsCleared + 1}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setStage('setup')}
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            پایان و تغییر تنظیمات
          </button>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              timeLeft <= 10
                ? 'bg-red-500'
                : timeLeft <= durationSec * 0.35
                ? 'bg-amber-500'
                : 'bg-blue-600'
            }`}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* Matching Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Column 1: Pictures */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            تصویر را انتخاب کنید
          </p>
          <div className="grid grid-cols-2 gap-3">
            {pictureCards.map((item) => {
              const isMatched = matchedIds.includes(item.clip.id);
              const isSelected = selectedPicId === item.clip.id;
              const isWrong = wrongPair?.picId === item.clip.id;
              return (
                <button
                  key={`pic-${item.clip.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handlePickPicture(item.clip.id)}
                  className={`min-h-[104px] rounded-xl border-2 p-3 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/30 opacity-80'
                      : isWrong
                      ? 'border-red-500 bg-red-50 dark:bg-red-950/40'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 scale-[1.02]'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-blue-400'
                  }`}
                >
                  {renderVisual(item.clip)}
                  {isMatched && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.clip.wordFa}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: German / English Words */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            معادل آلمانی یا انگلیسی را بزنید
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {wordCards.map((item) => {
              const isMatched = matchedIds.includes(item.clip.id);
              const isSelected = selectedWordId === item.clip.id;
              const isWrong = wrongPair?.wordId === item.clip.id;
              const isEn = item.lang === 'en';
              return (
                <button
                  key={`word-${item.clip.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handlePickWord(item)}
                  className={`min-h-[104px] rounded-xl border-2 px-3 py-3 flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/30 opacity-80'
                      : isWrong
                      ? 'border-red-500 bg-red-50 dark:bg-red-950/40'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 scale-[1.02]'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-blue-400'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isEn
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                    }`}
                  >
                    <Volume2 className="h-2.5 w-2.5" />
                    {isEn ? 'EN' : 'DE'}
                  </span>
                  <span
                    dir="ltr"
                    className={`${
                      isEn ? 'font-en' : 'font-de'
                    } text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug`}
                  >
                    {item.label}
                  </span>
                  {isMatched && (
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      {item.clip.wordFa}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
