import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
} from 'lucide-react';
import { Lesson } from '../types';
import { hasLocalVoice, speakAsync, stopSpeaking } from '../utils/speech';

interface LessonVideoPlayerProps {
  lesson: Lesson;
}

export const LessonVideoPlayer: React.FC<LessonVideoPlayerProps> = ({ lesson }) => {
  const slides = lesson.videoSlides;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [narratePersian, setNarratePersian] = useState(true);
  const runIdRef = useRef(0);

  const currentSlide = slides[slideIndex] ?? slides[0];
  const duration = Math.max(8, currentSlide.durationSec / speed);

  // Reset when lesson changes
  useEffect(() => {
    stopPlaying();
    setSlideIndex(0);
    setElapsed(0);
    return () => {
      stopPlaying();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  const stopPlaying = () => {
    runIdRef.current += 1;
    stopSpeaking();
    setIsPlaying(false);
  };

  const playFromSlide = async (startIdx: number) => {
    const myRunId = runIdRef.current + 1;
    runIdRef.current = myRunId;
    setIsPlaying(true);

    for (let i = startIdx; i < slides.length; i++) {
      if (runIdRef.current !== myRunId) return;
      setSlideIndex(i);
      setElapsed(0);

      const s = slides[i];
      // Start visual progress timer in parallel with speech narration
      let active = true;
      const startTime = Date.now();
      const targetMs = Math.max(6000, (s.durationSec * 1000) / speed);

      const tick = window.setInterval(() => {
        if (!active || runIdRef.current !== myRunId) {
          window.clearInterval(tick);
          return;
        }
        const pct = Math.min(s.durationSec, ((Date.now() - startTime) / targetMs) * s.durationSec);
        setElapsed(pct);
      }, 150);

      // Speak Persian explanation if voice available and enabled
      if (narratePersian && hasLocalVoice('fa')) {
        await speakAsync(s.narrationFa, 'fa-IR', Math.min(1.25, speed));
      }
      if (runIdRef.current !== myRunId) {
        active = false;
        window.clearInterval(tick);
        return;
      }

      // Always speak German examples cleanly
      await speakAsync(s.narrationDe, 'de-DE', Math.max(0.65, 0.88 * speed));
      if (runIdRef.current !== myRunId) {
        active = false;
        window.clearInterval(tick);
        return;
      }

      // Ensure minimum comfortable slide read time
      const remaining = Math.max(0, Math.min(5000, targetMs - (Date.now() - startTime)));
      if (remaining > 0) {
        await new Promise((res) => setTimeout(res, remaining));
      }

      active = false;
      window.clearInterval(tick);
      setElapsed(s.durationSec);
    }

    if (runIdRef.current === myRunId) {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlaying();
    } else {
      playFromSlide(slideIndex);
    }
  };

  const goSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    stopPlaying();
    setSlideIndex(clamped);
    setElapsed(0);
  };

  const speakGermanNow = () => {
    stopPlaying();
    speakAsync(currentSlide.narrationDe, 'de-DE', Math.max(0.65, 0.88 * speed));
  };

  const totalPct =
    slides.length > 0
      ? ((slideIndex + Math.min(1, elapsed / Math.max(1, currentSlide.durationSec))) / slides.length) * 100
      : 0;

  return (
    <div className="space-y-4">
      {/* 16:9 Interactive Animated Stage */}
      <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0F172A] text-white shadow-sm aspect-[16/10] sm:aspect-[16/9] flex flex-col">
        {/* Top stage info bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/10 text-xs text-slate-300">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-num text-blue-300">
              {slideIndex + 1}/{slides.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{lesson.titleFa}</span>
          </div>
          <div className="font-de text-slate-300 text-xs truncate hidden sm:block">
            {currentSlide.subtitleDe}
          </div>
        </div>

        {/* Main animated canvas content */}
        <div
          key={currentSlide.id}
          className="animate-stage-in flex-1 overflow-y-auto px-6 py-5 sm:px-10 sm:py-7 flex flex-col justify-center"
        >
          <div className="max-w-3xl mx-auto w-full space-y-5">
            <div>
              <h3 className="text-xl sm:text-3xl font-bold text-white leading-snug">
                {currentSlide.titleFa}
              </h3>
              <p className="font-de text-sm sm:text-lg text-blue-300 mt-1.5 font-medium">
                {currentSlide.subtitleDe}
              </p>
            </div>

            {currentSlide.tablePreview ? (
              <div className="overflow-x-auto rounded-lg border border-white/15 bg-white/5">
                <table className="w-full text-sm text-right">
                  <thead>
                    <tr className="border-b border-white/15 text-blue-200">
                      {currentSlide.tablePreview.headers.map((h, hi) => (
                        <th key={hi} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {currentSlide.tablePreview.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-white/5">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-2.5 ${ci === 1 || ci === 0 ? 'font-de text-left text-white font-medium' : 'text-slate-200'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {currentSlide.keyPoints.map((kp, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-white/12 bg-white/[0.06] px-4 py-3 space-y-1"
                  >
                    {kp.de && (
                      <div className="font-de text-base font-semibold text-amber-300">
                        {kp.de}
                      </div>
                    )}
                    <div className="text-sm text-slate-200 leading-relaxed">{kp.fa}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Synchronized Bilingual Subtitles */}
        {showSubtitles && (
          <div className="border-t border-white/10 bg-black/55 backdrop-blur-sm px-5 py-3 text-center space-y-1">
            <p className="text-xs sm:text-sm text-white leading-relaxed">
              {currentSlide.narrationFa}
            </p>
            <p className="font-de text-xs sm:text-sm text-blue-200 font-medium">
              {currentSlide.narrationDe}
            </p>
          </div>
        )}
      </div>

      {/* Player Controls Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        {/* Interactive Timeline / Chapter Bar */}
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-150"
              style={{ width: `${totalPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goSlide(idx)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  idx === slideIndex
                    ? 'bg-blue-50 text-blue-800 font-semibold dark:bg-blue-950/70 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {idx + 1}. {s.titleFa}
              </button>
            ))}
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'توقف' : 'پخش آموزش ویدیویی'}</span>
            </button>

            <button
              type="button"
              onClick={() => goSlide(slideIndex - 1)}
              disabled={slideIndex === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              title="اسلاید قبل"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => goSlide(slideIndex + 1)}
              disabled={slideIndex === slides.length - 1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              title="اسلاید بعد"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => goSlide(0)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              title="شروع مجدد"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={speakGermanNow}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>تلفظ آلمانی این اسلاید</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubtitles((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                showSubtitles
                  ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span>زیرنویس</span>
            </button>

            <button
              type="button"
              onClick={() => setNarratePersian((n) => !n)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                narratePersian
                  ? 'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500'
              }`}
              title="اگر مرورگر صدای فارسی آفلاین داشته باشد توضیح فارسی خوانده می‌شود"
            >
              {narratePersian ? 'گوینده فارسی: روشن' : 'گوینده فارسی: خاموش'}
            </button>

            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              aria-label="سرعت پخش"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-2 text-xs font-mono-num text-slate-700 dark:text-slate-200"
            >
              <option value={0.75}>0.75x</option>
              <option value={1}>1.0x</option>
              <option value={1.25}>1.25x</option>
            </select>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          ویدیوی آموزشی تعاملی کاملاً آفلاین است: توضیحات فارسی به شکل متنی و صوتی (در صورت پشتیبانی صدای فارسی سیستم) همراه با تلفظ آلمانی اجرا می‌شوند.
          <span className="font-mono-num mr-2">مدت اسلاید: {Math.round(duration)} ثانیه</span>
        </p>
      </div>
    </div>
  );
};
