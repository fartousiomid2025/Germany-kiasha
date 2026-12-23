import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, Repeat, Square, Upload, Volume2 } from 'lucide-react';
import { Lesson, LibraryItemMeta, StudyLang } from '../types';
import { getLibraryItem } from '../utils/storage';
import { speakAsync, stopSpeaking } from '../utils/speech';

interface LessonAudioPlayerProps {
  lesson: Lesson;
  customAudios: LibraryItemMeta[];
  studyLang?: StudyLang;
  onGoToLibrary: () => void;
}

type TrackKey = 'dialogue' | 'listening' | 'vocab' | 'vocab-en' | 'summary';

export const LessonAudioPlayer: React.FC<LessonAudioPlayerProps> = ({
  lesson,
  customAudios,
  studyLang = 'de',
  onGoToLibrary,
}) => {
  const hasEnglishVocab = lesson.vocabulary.some((v) => Boolean(v.en));
  const [activeTrack, setActiveTrack] = useState<TrackKey>(
    studyLang === 'en' && hasEnglishVocab ? 'vocab-en' : 'dialogue'
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [speed, setSpeed] = useState(0.9);
  const [shadowingPause, setShadowingPause] = useState(false);
  const [loop, setLoop] = useState(false);
  const runIdRef = useRef(0);

  // User-uploaded custom audio URL state
  const [selectedCustomId, setSelectedCustomId] = useState<string | null>(null);
  const [customUrl, setCustomUrl] = useState<string | null>(null);

  useEffect(() => {
    stopAll();
    setActiveLineIdx(-1);
    return () => {
      stopAll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  useEffect(() => {
    let revoked: string | null = null;
    if (!selectedCustomId) {
      setCustomUrl(null);
      return;
    }
    getLibraryItem(selectedCustomId).then((item) => {
      if (item && item.blob) {
        const url = URL.createObjectURL(item.blob);
        revoked = url;
        setCustomUrl(url);
      }
    });
    return () => {
      if (revoked) URL.revokeObjectURL(revoked);
    };
  }, [selectedCustomId]);

  const stopAll = () => {
    runIdRef.current += 1;
    stopSpeaking();
    setIsPlaying(false);
    setActiveLineIdx(-1);
  };

  const getLinesForTrack = (track: TrackKey): { speaker: string; text: string; fa: string; pitch: number; lang: 'de-DE' | 'en-US' }[] => {
    if (track === 'dialogue') {
      return lesson.dialogue.map((d, i) => ({
        speaker: d.speaker,
        text: d.de,
        fa: d.fa,
        pitch: i % 2 === 0 ? 1.0 : 0.88,
        lang: 'de-DE',
      }));
    }
    if (track === 'listening') {
      return lesson.listening.lines.map((ln, i) => ({
        speaker: ln.speaker,
        text: ln.de,
        fa: ln.fa,
        pitch: i % 2 === 0 ? 1.0 : 0.9,
        lang: 'de-DE',
      }));
    }
    if (track === 'vocab-en') {
      return lesson.vocabulary
        .filter((v) => Boolean(v.en))
        .map((v) => ({
          speaker: 'English',
          text: v.en!,
          fa: `${v.fa} · آلمانی: ${v.article ? v.article + ' ' : ''}${v.de}`,
          pitch: 1.0,
          lang: 'en-US',
        }));
    }
    if (track === 'vocab') {
      return lesson.vocabulary.map((v) => ({
        speaker: 'Deutsch',
        text: `${v.article ? v.article + ' ' : ''}${v.de}. ${v.examples[0]?.de ?? ''}`,
        fa: `${v.fa} (${v.phonetic})${v.en ? ` · EN: ${v.en}` : ''}`,
        pitch: 1.0,
        lang: 'de-DE',
      }));
    }
    return [
      {
        speaker: 'خلاصه صوتی',
        text: lesson.audioSummaryText,
        fa: lesson.summaryFa,
        pitch: 0.96,
        lang: 'de-DE',
      },
    ];
  };

  const lines = getLinesForTrack(activeTrack);

  const playTrack = async (startFrom = 0) => {
    const myRun = runIdRef.current + 1;
    runIdRef.current = myRun;
    setIsPlaying(true);

    do {
      for (let i = startFrom; i < lines.length; i++) {
        if (runIdRef.current !== myRun) return;
        setActiveLineIdx(i);
        await speakAsync(lines[i].text, lines[i].lang, speed, lines[i].pitch);
        if (runIdRef.current !== myRun) return;
        if (shadowingPause) {
          await new Promise((r) => setTimeout(r, 2200));
        } else {
          await new Promise((r) => setTimeout(r, 450));
        }
      }
      startFrom = 0;
    } while (loop && runIdRef.current === myRun);

    if (runIdRef.current === myRun) {
      setIsPlaying(false);
      setActiveLineIdx(-1);
    }
  };

  const speakSingle = async (idx: number) => {
    const myRun = runIdRef.current + 1;
    runIdRef.current = myRun;
    stopSpeaking();
    setIsPlaying(true);
    setActiveLineIdx(idx);
    await speakAsync(lines[idx].text, lines[idx].lang, speed, lines[idx].pitch);
    if (runIdRef.current === myRun) {
      setIsPlaying(false);
      setActiveLineIdx(-1);
    }
  };

  const trackTabs: { id: TrackKey; label: string }[] = [
    { id: 'dialogue', label: 'مکالمه (DE)' },
    { id: 'listening', label: 'شنیدار (DE)' },
    { id: 'vocab', label: 'واژگان آلمانی' },
    ...(hasEnglishVocab ? [{ id: 'vocab-en' as TrackKey, label: 'واژگان انگلیسی' }] : []),
    { id: 'summary', label: 'خلاصه صوتی' },
  ];

  return (
    <div className="space-y-6">
      {/* Track selector */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                پخش‌کننده صوتی آفلاین درس
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                تلفظ چندصدایی با امکان توقف بین جملات برای تمرین تکرار (Shadowing)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {trackTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  stopAll();
                  setActiveTrack(t.id);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeTrack === t.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Audio transport bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (isPlaying ? stopAll() : playTrack(activeLineIdx >= 0 ? activeLineIdx : 0))}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'توقف پخش' : 'پخش کامل'}</span>
            </button>

            <button
              type="button"
              onClick={stopAll}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              title="پایان پخش"
            >
              <Square className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShadowingPause((s) => !s)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                shadowingPause
                  ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {shadowingPause ? 'مکث تمرین تکرار: فعال' : 'مکث تمرین تکرار'}
            </button>

            <button
              type="button"
              onClick={() => setLoop((l) => !l)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                loop
                  ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Repeat className="h-3.5 w-3.5" />
              <span>تکرار</span>
            </button>

            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              aria-label="سرعت خواندن"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-mono-num text-slate-700 dark:text-slate-200"
            >
              <option value={0.65}>0.65x (بسیار آهسته)</option>
              <option value={0.8}>0.80x (آموزشی)</option>
              <option value={0.9}>0.90x (طبیعی)</option>
              <option value={1.1}>1.10x (سریع)</option>
            </select>
          </div>
        </div>

        {/* Synchronized Script List */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {lines.map((ln, idx) => {
            const active = idx === activeLineIdx;
            return (
              <div
                key={idx}
                className={`py-3.5 px-3 rounded-lg transition-colors flex items-start justify-between gap-4 ${
                  active ? 'bg-blue-50/80 dark:bg-blue-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-num">{idx + 1}.</span>
                    <span>{ln.speaker}</span>
                  </div>
                  <p className={`${ln.lang === 'en-US' ? 'font-en text-emerald-800 dark:text-emerald-300' : 'font-de text-slate-900 dark:text-white'} text-base font-medium leading-relaxed`}>
                    {ln.text}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{ln.fa}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakSingle(idx)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                  title="پخش این جمله"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Library Audios linked to this lesson */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              فایل‌های صوتی بارگذاری‌شده توسط شما ({customAudios.length})
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              فایل‌های صوتی که در کتابخانه به این درس یا سطح متصل کرده‌اید اینجا پخش می‌شوند.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToLibrary}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>افزودن فایل صوتی</span>
          </button>
        </div>

        {customAudios.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
            هنوز فایل صوتی شخصی برای این درس بارگذاری نشده است.
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {customAudios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCustomId(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                    selectedCustomId === item.id
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
            {customUrl && (
              <audio controls src={customUrl} className="w-full" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
