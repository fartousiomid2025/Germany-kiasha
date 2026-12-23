import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileAudio,
  FileText,
  Headphones,
  Heart,
  Mic,
  NotebookPen,
  PenTool,
  PlayCircle,
  Upload,
  Volume2,
} from 'lucide-react';
import { ALL_LESSONS, getLessonsByLevel } from '../data/lessons';
import { getLessonEnglishLabel } from '../data/lessons/expandedLessons';
import { LEVELS, getLevelById } from '../data/levels';
import {
  AppProgress,
  CourseTrackId,
  LevelId,
  LibraryItemMeta,
  StudyLang,
} from '../types';
import {
  COURSE_TRACKS,
  findLinkedAudiosForPdf,
  getCourseTrackLabel,
  isCourseTrackId,
} from '../utils/courseTracks';
import { speakText } from '../utils/speech';
import { getLibraryItem } from '../utils/storage';
import { getUnitNote, saveUnitNote } from '../utils/studyPrefs';
import { LessonVideoPlayer } from './LessonVideoPlayer';
import { LessonAudioPlayer } from './LessonAudioPlayer';
import { LessonPdfViewer } from './LessonPdfViewer';
import { StandalonePdfReader } from './StandalonePdfReader';

interface LessonsViewProps {
  selectedLevel: LevelId | CourseTrackId;
  selectedLessonId: string;
  progress: AppProgress;
  libraryItems: LibraryItemMeta[];
  onSelectLevel: (level: LevelId | CourseTrackId) => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleFavoriteWord: (wordId: string) => void;
  onStartLessonQuiz: (lessonId: string) => void;
  onGoToLibrary: (defaultTarget?: LevelId | CourseTrackId) => void;
}

type LessonInnerTab = 'video' | 'text' | 'audio' | 'pdf' | 'skills';

const GERMAN_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

function parseUnitFromLessonId(lessonId: string, fallback = 1): number {
  const m = lessonId.match(/-u(\d+)$/);
  if (!m) return fallback;
  const n = Number(m[1]);
  return Number.isFinite(n) && n >= 1 ? n : fallback;
}

// Inline viewer & auto-playing audio playlist for Intro / Interchange 1–3 tracks
const CourseTrackWorkspace: React.FC<{
  trackId: CourseTrackId;
  selectedUnit: number;
  libraryItems: LibraryItemMeta[];
  onSelectUnit: (unit: number) => void;
  onGoToLibrary: () => void;
}> = ({ trackId, selectedUnit, libraryItems, onSelectUnit, onGoToLibrary }) => {
  const trackInfo = COURSE_TRACKS.find((t) => t.id === trackId) ?? COURSE_TRACKS[0];

  const trackItems = useMemo(
    () => libraryItems.filter((i) => i.level === trackId),
    [libraryItems, trackId]
  );

  // Build unit list: always 1..16, plus any extra higher unit numbers uploaded
  const unitNumbers = useMemo(() => {
    let maxUnit = trackInfo.defaultUnits;
    for (const item of trackItems) {
      if (item.unitNumber && item.unitNumber > maxUnit) {
        maxUnit = item.unitNumber;
      }
    }
    return Array.from({ length: maxUnit }, (_, idx) => idx + 1);
  }, [trackItems, trackInfo.defaultUnits]);

  const unitPdfs = useMemo(
    () =>
      trackItems
        .filter((i) => i.kind === 'pdf' && (i.unitNumber ?? 1) === selectedUnit)
        .sort((a, b) => a.fileName.localeCompare(b.fileName)),
    [trackItems, selectedUnit]
  );

  const unitAudios = useMemo(
    () =>
      trackItems
        .filter((i) => i.kind === 'audio' && (i.unitNumber ?? 1) === selectedUnit)
        .sort((a, b) => {
          const oa = a.trackOrder ?? 1;
          const ob = b.trackOrder ?? 1;
          if (oa !== ob) return oa - ob;
          return a.fileName.localeCompare(b.fileName);
        }),
    [trackItems, selectedUnit]
  );

  const unitNoteKey = `${trackId}:u${selectedUnit}`;
  const [activePdfIdx, setActivePdfIdx] = useState(0);
  const [activeAudioIdx, setActiveAudioIdx] = useState(0);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [unitNoteOpen, setUnitNoteOpen] = useState(false);
  const [unitNoteText, setUnitNoteText] = useState(() => getUnitNote(unitNoteKey));
  const [audioRate, setAudioRate] = useState(1);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);
  const unitAudioRef = useRef<HTMLAudioElement | null>(null);

  // Reset active sub-indexes & reload unit note when switching unit or track
  useEffect(() => {
    setActivePdfIdx(0);
    setActiveAudioIdx(0);
    setLoopA(null);
    setLoopB(null);
    setUnitNoteText(getUnitNote(`${trackId}:u${selectedUnit}`));
  }, [trackId, selectedUnit]);

  useEffect(() => {
    if (unitAudioRef.current) {
      unitAudioRef.current.playbackRate = audioRate;
    }
  }, [audioRate, audioUrl]);

  const currentPdf = unitPdfs[activePdfIdx] ?? unitPdfs[0] ?? null;
  const currentAudio = unitAudios[activeAudioIdx] ?? unitAudios[0] ?? null;

  // Resolve audio files linked to the active PDF (falls back to all audio files in this unit)
  const currentPdfLinkedAudios = useMemo(() => {
    if (!currentPdf) return unitAudios;
    const matched = findLinkedAudiosForPdf(currentPdf, trackItems);
    return matched.length > 0 ? matched : unitAudios;
  }, [currentPdf, trackItems, unitAudios]);

  // Load PDF blob directly from IndexedDB for StandalonePdfReader
  useEffect(() => {
    let cancelled = false;

    if (!currentPdf) {
      setPdfBlob(null);
      setPdfLoading(false);
      return;
    }

    setPdfLoading(true);
    getLibraryItem(currentPdf.id).then((full) => {
      if (cancelled) return;
      setPdfBlob(full?.blob ?? null);
      setPdfLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [currentPdf?.id]);

  // Only load separate audio bar URL when there is NO PDF in this unit (otherwise StandalonePdfReader plays it directly!)
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    if (unitPdfs.length > 0 || !currentAudio) {
      setAudioUrl(null);
      return;
    }

    getLibraryItem(currentAudio.id).then((full) => {
      if (cancelled) return;
      if (full) {
        objectUrl = URL.createObjectURL(full.blob);
        setAudioUrl(objectUrl);
      } else {
        setAudioUrl(null);
      }
    });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [unitPdfs.length, currentAudio?.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar: Unit 1..16 */}
      <aside className="lg:col-span-3 space-y-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
            <p className="font-en text-sm font-bold text-slate-900 dark:text-white">
              {trackInfo.label}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {unitNumbers.length} درس · اتصال خودکار PDF و صوت
            </p>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 lg:max-h-[72vh] lg:overflow-y-auto">
            {unitNumbers.map((u) => {
              const active = u === selectedUnit;
              const pdfCount = trackItems.filter(
                (i) => i.kind === 'pdf' && (i.unitNumber ?? 1) === u
              ).length;
              const audioCount = trackItems.filter(
                (i) => i.kind === 'audio' && (i.unitNumber ?? 1) === u
              ).length;
              return (
                <button
                  key={u}
                  type="button"
                  onClick={() => onSelectUnit(u)}
                  className={`w-full text-right px-4 py-3 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-blue-50/90 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="text-sm font-semibold tabular-nums">درس {u}</span>
                  <div className="flex items-center gap-2 text-[11px] tabular-nums">
                    {pdfCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-400">
                        <FileText className="h-3.5 w-3.5" />
                        {pdfCount}
                      </span>
                    )}
                    {audioCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400">
                        <FileAudio className="h-3.5 w-3.5" />
                        {audioCount}
                      </span>
                    )}
                    {pdfCount === 0 && audioCount === 0 && (
                      <span className="text-slate-400">خالی</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToLibrary}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50/60 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Upload className="h-4 w-4" />
          <span>افزودن فایل یا ZIP به {trackInfo.label}</span>
        </button>
      </aside>

      {/* Main Viewer: Auto-playing Audio Bar + Inline PDF Viewer */}
      <div className="lg:col-span-9 space-y-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-en text-xs font-semibold text-blue-700 dark:text-blue-400">
                {trackInfo.label} · Unit {selectedUnit}
              </p>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                درس {selectedUnit}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={selectedUnit <= 1}
                onClick={() => onSelectUnit(selectedUnit - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
                <span>درس قبلی</span>
              </button>
              <button
                type="button"
                disabled={selectedUnit >= unitNumbers.length}
                onClick={() => onSelectUnit(selectedUnit + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                <span>درس بعدی</span>
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setUnitNoteOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  unitNoteOpen || unitNoteText.trim()
                    ? 'border-blue-400 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
                title="یادداشت فارسی این درس"
              >
                <NotebookPen className="h-3.5 w-3.5" />
                <span>یادداشت درس</span>
              </button>
            </div>
          </div>

          {unitNoteOpen && (
            <textarea
              value={unitNoteText}
              onChange={(e) => {
                setUnitNoteText(e.target.value);
                saveUnitNote(unitNoteKey, e.target.value);
              }}
              rows={2}
              placeholder={`یادداشت فارسی برای ${trackInfo.label} — درس ${selectedUnit} (ذخیره خودکار و آفلاین)...`}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          )}

          {/* Audio-only playlist when this unit has audio files without a PDF */}
          {unitPdfs.length === 0 && unitAudios.length > 0 && currentAudio && (
            <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/30 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Headphones className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {currentAudio.title}
                  </span>
                </div>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                  فایل صوتی {activeAudioIdx + 1} از {unitAudios.length}
                </span>
              </div>

              {audioUrl && (
                <audio
                  ref={unitAudioRef}
                  key={currentAudio.id}
                  controls
                  autoPlay
                  src={audioUrl}
                  onTimeUpdate={() => {
                    if (loopA !== null && loopB !== null && unitAudioRef.current) {
                      if (unitAudioRef.current.currentTime >= loopB) {
                        unitAudioRef.current.currentTime = loopA;
                        unitAudioRef.current.play().catch(() => {});
                      }
                    }
                  }}
                  onEnded={() => {
                    if (loopA !== null && loopB !== null && unitAudioRef.current) {
                      unitAudioRef.current.currentTime = loopA;
                      unitAudioRef.current.play().catch(() => {});
                      return;
                    }
                    if (activeAudioIdx + 1 < unitAudios.length) {
                      setActiveAudioIdx((i) => i + 1);
                    }
                  }}
                  className="w-full"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-1">
                  <span className="text-slate-500 dark:text-slate-400 ml-1">سرعت:</span>
                  {[0.75, 1, 1.25, 1.5].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAudioRate(r)}
                      className={`rounded px-1.5 py-0.5 font-mono-num font-semibold cursor-pointer ${
                        audioRate === r
                          ? 'bg-blue-700 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {r}×
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      const t = unitAudioRef.current?.currentTime ?? 0;
                      setLoopA(t);
                      if (loopB !== null && loopB <= t) setLoopB(null);
                    }}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      loopA !== null
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    A{loopA !== null ? ` ${Math.floor(loopA)}s` : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const t = unitAudioRef.current?.currentTime ?? 0;
                      if (loopA === null) {
                        setLoopA(0);
                        setLoopB(Math.max(0.5, t));
                      } else if (t > loopA + 0.3) {
                        setLoopB(t);
                      }
                    }}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      loopB !== null
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    B{loopB !== null ? ` ${Math.floor(loopB)}s` : ''}
                  </button>
                  {(loopA !== null || loopB !== null) && (
                    <button
                      type="button"
                      onClick={() => {
                        setLoopA(null);
                        setLoopB(null);
                      }}
                      className="rounded px-1.5 py-0.5 text-red-600 hover:underline cursor-pointer"
                    >
                      لغو
                    </button>
                  )}
                </div>
              </div>

              {unitAudios.length > 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {unitAudios.map((aud, idx) => (
                    <button
                      key={aud.id}
                      type="button"
                      onClick={() => setActiveAudioIdx(idx)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        idx === activeAudioIdx
                          ? 'bg-blue-700 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {idx + 1}. {aud.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Standalone Built-in PDF Reader with Auto-Playing Attached Audio */}
        {unitPdfs.length > 0 && currentPdf ? (
          <div className="space-y-3">
            {unitPdfs.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  فایل‌های PDF این درس:
                </span>
                {unitPdfs.map((pdf, idx) => (
                  <button
                    key={pdf.id}
                    type="button"
                    onClick={() => setActivePdfIdx(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      idx === activePdfIdx
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {idx + 1}. {pdf.title}
                  </button>
                ))}
              </div>
            )}

            {pdfLoading ? (
              <div className="h-[540px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-sm text-slate-500">
                در حال باز کردن PDF در نمایشگر داخلی...
              </div>
            ) : pdfBlob ? (
              <StandalonePdfReader
                title={currentPdf.title}
                storageKey={`lib:${currentPdf.id}`}
                blob={pdfBlob}
                fileSizeBytes={currentPdf.sizeBytes}
                linkedAudios={currentPdfLinkedAudios}
                autoPlayAudio
              />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
                فایل PDF قابل نمایش نیست.
              </div>
            )}
          </div>
        ) : unitAudios.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-4">
            <BookOpen className="h-9 w-9 mx-auto text-slate-400" />
            <div className="space-y-1.5">
              <p className="text-base font-bold text-slate-900 dark:text-white">
                هنوز فایلی برای {trackInfo.label} — درس {selectedUnit} بارگذاری نشده است
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                روی دکمه زیر بزنید تا تب کتابخانه با انتخاب آماده <strong className="font-en">{trackInfo.label}</strong> باز شود و فایل‌های PDF و صوتی خودتان را گروهی یا ZIP بارگذاری کنید.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToLibrary}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              <span>بارگذاری گروهی در {trackInfo.label}</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const LessonsView: React.FC<LessonsViewProps> = ({
  selectedLevel,
  selectedLessonId,
  progress,
  libraryItems,
  onSelectLevel,
  onSelectLesson,
  onToggleComplete,
  onToggleFavoriteWord,
  onStartLessonQuiz,
  onGoToLibrary,
}) => {
  const [innerTab, setInnerTab] = useState<LessonInnerTab>('video');
  const [studyLang, setStudyLang] = useState<StudyLang>('de');
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [showSampleWriting, setShowSampleWriting] = useState(false);

  const isTrackMode = isCourseTrackId(selectedLevel);
  const activeRegularLevel: LevelId = isTrackMode ? 'starter' : selectedLevel;
  const levelInfo = getLevelById(activeRegularLevel);
  const levelLessons = useMemo(
    () => getLessonsByLevel(activeRegularLevel),
    [activeRegularLevel]
  );
  const lesson = useMemo(
    () => ALL_LESSONS.find((l) => l.id === selectedLessonId) ?? levelLessons[0],
    [selectedLessonId, levelLessons]
  );
  const lessonTitleEn = getLessonEnglishLabel(lesson.id);

  // Filter Library files attached to this lesson OR level
  const linkedPdfs = useMemo(
    () =>
      libraryItems.filter(
        (i) =>
          i.kind === 'pdf' &&
          (i.lessonId === lesson.id || (!i.lessonId && i.level === lesson.level))
      ),
    [libraryItems, lesson.id, lesson.level]
  );

  const linkedAudios = useMemo(
    () =>
      libraryItems.filter(
        (i) =>
          i.kind === 'audio' &&
          (i.lessonId === lesson.id || (!i.lessonId && i.level === lesson.level))
      ),
    [libraryItems, lesson.id, lesson.level]
  );

  const isCompleted = progress.completedLessonIds.includes(lesson.id);

  const handleLessonPick = (id: string) => {
    onSelectLesson(id);
    setReadingAnswers({});
    setListeningAnswers({});
    setWritingDraft('');
    setShowSampleWriting(false);
  };

  const innerTabs: { id: LessonInnerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'video', label: 'آموزش ویدیویی', icon: <PlayCircle className="h-4 w-4" /> },
    { id: 'text', label: 'متن، گرامر و واژگان', icon: <BookOpen className="h-4 w-4" /> },
    {
      id: 'audio',
      label: `فایل صوتی${linkedAudios.length ? ` (+${linkedAudios.length})` : ''}`,
      icon: <Headphones className="h-4 w-4" />,
    },
    {
      id: 'pdf',
      label: `جزوه PDF${linkedPdfs.length ? ` (+${linkedPdfs.length})` : ''}`,
      icon: <FileText className="h-4 w-4" />,
    },
    { id: 'skills', label: 'مکالمه، خواندن و نوشتن', icon: <PenTool className="h-4 w-4" /> },
  ];

  const selectedTrackUnit = isTrackMode ? parseUnitFromLessonId(selectedLessonId, 1) : 1;

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Level + Course Tracks Segmented Switcher (intro & interchange 1-3 at the END) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80">
          {LEVELS.map((lv) => {
            const active = lv.id === selectedLevel;
            return (
              <button
                key={lv.id}
                type="button"
                onClick={() => {
                  onSelectLevel(lv.id);
                  const first = getLessonsByLevel(lv.id)[0];
                  if (first) handleLessonPick(first.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lv.labelFa}
              </button>
            );
          })}

          <span className="h-5 w-px bg-slate-300 dark:bg-slate-700 mx-1 hidden sm:inline-block" />

          {COURSE_TRACKS.map((tr) => {
            const active = tr.id === selectedLevel;
            const count = libraryItems.filter((i) => i.level === tr.id).length;
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  onSelectLevel(tr.id);
                  onSelectLesson(`track-${tr.id}-u1`);
                }}
                className={`font-en px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tr.label}
                {count > 0 && (
                  <span className="mr-1.5 text-[11px] opacity-80 tabular-nums">({count})</span>
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isTrackMode ? (
            <>
              مجموعه <span className="font-en font-semibold">{getCourseTrackLabel(selectedLevel)}</span>{' '}
              <span aria-hidden="true">·</span> نمایش PDF و پخش خودکار صوت
            </>
          ) : (
            <>
              گرامر {levelInfo.grammarTier} <span aria-hidden="true">·</span> {levelLessons.length} درس دوزبانه (آلمانی و انگلیسی)
            </>
          )}
        </p>
      </div>

      {/* Course Track Mode (intro / interchange 1-3) */}
      {isTrackMode ? (
        <CourseTrackWorkspace
          trackId={selectedLevel}
          selectedUnit={selectedTrackUnit}
          libraryItems={libraryItems}
          onSelectUnit={(unit) => onSelectLesson(`track-${selectedLevel}-u${unit}`)}
          onGoToLibrary={() => onGoToLibrary(selectedLevel)}
        />
      ) : (
        /* Regular Bilingual German + English Lessons Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar: Scrollable list of 20 lessons per level */}
          <aside className="lg:col-span-3 space-y-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  دروس {levelInfo.labelFa}
                </p>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {levelLessons.length} درس
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 lg:max-h-[76vh] lg:overflow-y-auto">
                {levelLessons.map((item) => {
                  const active = item.id === lesson.id;
                  const done = progress.completedLessonIds.includes(item.id);
                  const extraCount = libraryItems.filter((f) => f.lessonId === item.id).length;
                  const itemEn = getLessonEnglishLabel(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLessonPick(item.id)}
                      className={`w-full text-right px-4 py-3.5 transition-colors cursor-pointer space-y-1 ${
                        active
                          ? 'bg-blue-50/90 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="tabular-nums">درس {item.order}</span>
                        <div className="flex items-center gap-1.5">
                          {extraCount > 0 && (
                            <span className="tabular-nums text-blue-700 dark:text-blue-400">
                              {extraCount} فایل
                            </span>
                          )}
                          {done && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </div>
                      </div>
                      <p className="text-sm font-semibold leading-snug">{item.titleFa}</p>
                      <p className="font-de text-xs text-slate-500 dark:text-slate-400 truncate">
                        {studyLang === 'en' && itemEn ? itemEn : item.titleDe}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Library quick hint */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                منابع شخصی این سطح
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {linkedPdfs.length + linkedAudios.length > 0
                  ? `${linkedPdfs.length} فایل PDF و ${linkedAudios.length} فایل صوتی شما به این درس متصل است.`
                  : 'می‌توانید PDF یا فایل صوتی خودتان را در تب کتابخانه اضافه کنید تا اینجا نمایش داده شود.'}
              </p>
              <button
                type="button"
                onClick={() => onGoToLibrary(activeRegularLevel)}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
              >
                باز کردن کتابخانه من
              </button>
            </div>
          </aside>

          {/* Active Lesson Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Lesson Header Card */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{levelInfo.labelFa}</span>
                    <span aria-hidden="true">·</span>
                    <span>درس {lesson.order}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{lesson.durationMin} دقیقه</span>
                    <span aria-hidden="true">·</span>
                    <span>گرامر {lesson.grammarTier}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                    {lesson.titleFa}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base">
                    <span
                      className={`font-de font-semibold ${
                        studyLang === 'de'
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      🇩🇪 {lesson.titleDe}
                    </span>
                    {lessonTitleEn && (
                      <span
                        className={`font-en font-semibold ${
                          studyLang === 'en'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        🇬🇧 {lessonTitleEn}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {/* Study Language Toggle Button (DE / EN) */}
                  <div
                    className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5"
                    role="group"
                    aria-label="زبان مطالعه و تلفظ"
                  >
                    <button
                      type="button"
                      onClick={() => setStudyLang('de')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        studyLang === 'de'
                          ? 'bg-blue-700 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      🇩🇪 آلمانی
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyLang('en')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        studyLang === 'en'
                          ? 'bg-emerald-700 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      🇬🇧 انگلیسی
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleComplete(lesson.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                      isCompleted
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>{isCompleted ? 'مطالعه‌شده' : 'تکمیل درس'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartLessonQuiz(lesson.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 dark:hover:bg-blue-700 cursor-pointer"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    <span>آزمون این درس</span>
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lesson.summaryFa}
              </p>

              {/* Active reading/listening language indicator */}
              <div className="flex items-center gap-2 text-xs rounded-lg px-3 py-2 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
                <Volume2 className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                <span>
                  حالت فعال تلفظ و مطالعه:{' '}
                  <strong className={studyLang === 'de' ? 'text-blue-700 dark:text-blue-400' : 'text-emerald-700 dark:text-emerald-400'}>
                    {studyLang === 'de' ? 'آلمانی (de-DE)' : 'انگلیسی (en-US)'}
                  </strong>{' '}
                  — با دکمه بالا می‌توانید بین آلمانی و انگلیسی جابه‌جا شوید.
                </span>
              </div>

              {/* Inner Workspace Tabs */}
              <div className="flex flex-wrap gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4">
                {innerTabs.map((t) => {
                  const active = innerTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setInnerTab(t.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-700 text-white dark:bg-blue-600'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t.icon}
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Panel: Video */}
            {innerTab === 'video' && <LessonVideoPlayer lesson={lesson} />}

            {/* Tab Panel: Text, Grammar, Vocab, Dialogue */}
            {innerTab === 'text' && (
              <div className="space-y-6">
                {/* Objectives */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    اهداف آموزشی این درس
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {lesson.objectivesFa.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono-num text-xs text-blue-700 dark:text-blue-400 mt-1">
                          0{idx + 1}.
                        </span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Grammar Guide */}
                <div className="space-y-4">
                  {lesson.grammarPoints.map((gp, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {gp.title}
                        </h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          سطح گرامر: {gp.tier}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {gp.summaryFa}
                      </p>
                      {gp.formula && (
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 px-4 py-3 text-sm font-medium text-blue-800 dark:text-blue-300">
                          {gp.formula}
                        </div>
                      )}
                      {gp.table && (
                        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                          <table className="w-full text-sm text-right">
                            <thead className="bg-slate-50 dark:bg-slate-800">
                              <tr>
                                {gp.table.headers.map((h, hi) => (
                                  <th
                                    key={hi}
                                    className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {gp.table.rows.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className="px-4 py-2.5 text-slate-700 dark:text-slate-300"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      <div className="space-y-2.5">
                        {gp.examples.map((ex, ei) => (
                          <div
                            key={ei}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 px-4 py-3"
                          >
                            <div className="space-y-0.5">
                              <p className="font-de text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                                {ex.de}
                              </p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                {ex.fa}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakText(ex.de, { lang: 'de-DE' })}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                              title="تلفظ آلمانی مثال"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      {gp.commonMistake && (
                        <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30 p-4 space-y-1.5 text-sm">
                          <p className="font-semibold text-amber-900 dark:text-amber-300">
                            اشتباه رایج و شکل صحیح:
                          </p>
                          <p className="text-red-700 dark:text-red-400">
                            نادرست: <span className="font-de">{gp.commonMistake.wrong}</span>
                          </p>
                          <p className="text-emerald-800 dark:text-emerald-400">
                            صحیح: <span className="font-de">{gp.commonMistake.right}</span>
                          </p>
                          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                            {gp.commonMistake.reasonFa}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Bilingual Vocabulary Table (German + English + Persian) */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      واژگان کلیدی این درس ({lesson.vocabulary.length})
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      پخش پیش‌فرض: {studyLang === 'de' ? 'آلمانی' : 'انگلیسی'}
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {lesson.vocabulary.map((v) => {
                      const isFav = progress.favoriteWordIds.includes(v.id);
                      const fullDe = `${v.article ? v.article + ' ' : ''}${v.de}`;
                      const articleColor =
                        v.article === 'der'
                          ? 'text-blue-700 dark:text-blue-400'
                          : v.article === 'die'
                          ? 'text-red-700 dark:text-red-400'
                          : v.article === 'das'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-white';
                      return (
                        <div
                          key={v.id}
                          className="py-4 flex flex-wrap items-start justify-between gap-4"
                        >
                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              {studyLang === 'en' && v.en ? (
                                <>
                                  <span className="font-en font-bold text-lg text-emerald-700 dark:text-emerald-400">
                                    🇬🇧 {v.en}
                                  </span>
                                  <span className="font-de font-semibold text-sm text-slate-500 dark:text-slate-400">
                                    🇩🇪 {fullDe}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className={`font-de font-bold text-lg ${articleColor}`}>
                                    🇩🇪 {fullDe}
                                  </span>
                                  {v.en && (
                                    <span className="font-en font-semibold text-sm text-emerald-700/85 dark:text-emerald-400/85">
                                      🇬🇧 {v.en}
                                    </span>
                                  )}
                                </>
                              )}
                              {v.plural && (
                                <span className="font-de text-xs text-slate-500 dark:text-slate-400">
                                  Pl: {v.plural}
                                </span>
                              )}
                              <span className="text-base font-semibold text-slate-900 dark:text-white">
                                {v.fa}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                ({v.phonetic})
                              </span>
                            </div>
                            {v.examples[0] && (
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                <span className="font-de font-medium text-slate-800 dark:text-slate-200">
                                  {v.examples[0].de}
                                </span>{' '}
                                — {v.examples[0].fa}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakText(fullDe, { lang: 'de-DE' })}
                              className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
                                studyLang === 'de'
                                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                              title="تلفظ آلمانی"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>DE</span>
                            </button>
                            {v.en && (
                              <button
                                type="button"
                                onClick={() => speakText(v.en!, { lang: 'en-US' })}
                                className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
                                  studyLang === 'en'
                                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                                title="تلفظ انگلیسی"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                                <span>EN</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onToggleFavoriteWord(v.id)}
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border cursor-pointer ${
                                isFav
                                  ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                              title="ذخیره در علاقه‌مندی‌ها"
                            >
                              <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dialogue */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    مکالمه کامل درس (با راهنمای فارسی و تلفظ)
                  </h3>
                  <div className="space-y-3">
                    {lesson.dialogue.map((line, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-4 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {line.speaker} <span aria-hidden="true">·</span> {line.roleFa}
                          </p>
                          <p className="font-de text-base font-semibold text-slate-900 dark:text-white">
                            {line.de}
                          </p>
                          <p className="text-sm text-slate-700 dark:text-slate-300">{line.fa}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            تلفظ: {line.phonetic}
                          </p>
                          {line.tip && (
                            <p className="text-xs text-blue-700 dark:text-blue-400 pt-1">
                              نکته فارسی: {line.tip}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(line.de, { lang: 'de-DE', pitch: idx % 2 === 0 ? 1 : 0.88 })
                          }
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                          title="شنیدن این جمله"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab Panel: Audio */}
            {innerTab === 'audio' && (
              <LessonAudioPlayer
                lesson={lesson}
                customAudios={linkedAudios}
                studyLang={studyLang}
                onGoToLibrary={() => onGoToLibrary(activeRegularLevel)}
              />
            )}

            {/* Tab Panel: PDF */}
            {innerTab === 'pdf' && (
              <LessonPdfViewer
                lesson={lesson}
                customPdfs={linkedPdfs}
                customAudios={linkedAudios}
                onGoToLibrary={() => onGoToLibrary(activeRegularLevel)}
              />
            )}

            {/* Tab Panel: 4-Skill Practice */}
            {innerTab === 'skills' && (
              <div className="space-y-6">
                {/* Reading Practice */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        مهارت خواندن (Lesen / Reading)
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {lesson.reading.titleFa}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(lesson.reading.textDe, { lang: 'de-DE', rate: 0.86 })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>خواندن متن با صدا</span>
                    </button>
                  </div>
                  <p className="font-de text-base leading-8 text-slate-900 dark:text-slate-100 rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4">
                    {lesson.reading.textDe}
                  </p>
                  <details className="text-sm text-slate-600 dark:text-slate-300">
                    <summary className="cursor-pointer font-medium text-blue-700 dark:text-blue-400">
                      نمایش ترجمه فارسی و انگلیسی متن
                    </summary>
                    <p className="mt-2 leading-relaxed">{lesson.reading.textFa}</p>
                  </details>

                  {lesson.reading.questions.map((q, qi) => {
                    const chosen = readingAnswers[qi];
                    return (
                      <div
                        key={qi}
                        className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {qi + 1}. {q.questionFa}
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => {
                            const isSelected = chosen === oi;
                            const isRight = oi === q.answerIndex;
                            let cls =
                              'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800';
                            if (chosen !== undefined) {
                              if (isRight)
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300';
                              else if (isSelected)
                                cls =
                                  'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/50 dark:text-red-300';
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                onClick={() => setReadingAnswers((p) => ({ ...p, [qi]: oi }))}
                                className={`text-right rounded-lg border px-4 py-2.5 text-sm transition-colors cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {chosen !== undefined && (
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {chosen === q.answerIndex ? 'آفرین، پاسخ صحیح است.' : 'پاسخ نادرست.'}{' '}
                            {q.explanationFa}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Listening Practice */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        مهارت شنیدار (Hören / Listening)
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {lesson.listening.titleFa}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          lesson.listening.lines.map((l) => l.de).join(' '),
                          { lang: 'de-DE', rate: 0.85 }
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white cursor-pointer"
                    >
                      <Headphones className="h-4 w-4" />
                      <span>پخش صوت شنیدار</span>
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {lesson.listening.scenarioFa}
                  </p>
                  {lesson.listening.comprehension.map((q, qi) => {
                    const chosen = listeningAnswers[qi];
                    return (
                      <div
                        key={qi}
                        className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {q.questionFa}
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => {
                            const isSelected = chosen === oi;
                            const isRight = oi === q.answerIndex;
                            let cls =
                              'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800';
                            if (chosen !== undefined) {
                              if (isRight)
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300';
                              else if (isSelected)
                                cls =
                                  'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/50 dark:text-red-300';
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                onClick={() => setListeningAnswers((p) => ({ ...p, [qi]: oi }))}
                                className={`text-right rounded-lg border px-4 py-2.5 text-sm cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {chosen !== undefined && (
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {q.explanationFa}
                          </p>
                        )}
                      </div>
                    );
                  })}
                  <details className="text-sm">
                    <summary className="cursor-pointer font-medium text-blue-700 dark:text-blue-400">
                      مشاهده متن فایل صوتی
                    </summary>
                    <div className="mt-2 space-y-2">
                      {lesson.listening.lines.map((ln, idx) => (
                        <div key={idx} className="text-xs sm:text-sm">
                          <p className="font-de font-medium text-slate-900 dark:text-white">
                            {ln.de}
                          </p>
                          <p className="text-slate-600 dark:text-slate-400">{ln.fa}</p>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>

                {/* Writing Practice */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      مهارت نوشتن (Schreiben / Writing)
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {lesson.writing.titleFa}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {lesson.writing.promptFa}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {GERMAN_CHARS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setWritingDraft((d) => d + ch)}
                        className="font-de h-9 min-w-[36px] rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={writingDraft}
                    onChange={(e) => setWritingDraft(e.target.value)}
                    dir="ltr"
                    rows={4}
                    placeholder={
                      studyLang === 'en'
                        ? 'Write here in English...'
                        : 'Schreiben Sie hier auf Deutsch...'
                    }
                    className="font-de w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowSampleWriting((s) => !s)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {showSampleWriting ? 'مخفی کردن پاسخ نمونه' : 'مشاهده پاسخ نمونه'}
                    </button>
                    {writingDraft.trim() && (
                      <button
                        type="button"
                        onClick={() =>
                          speakText(writingDraft, {
                            lang: studyLang === 'en' ? 'en-US' : 'de-DE',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>شنیدن متن خودم</span>
                      </button>
                    )}
                  </div>
                  {showSampleWriting && (
                    <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-4 space-y-1">
                      <p className="font-de text-sm font-medium text-emerald-950 dark:text-emerald-200">
                        {lesson.writing.sampleAnswerDe}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {lesson.writing.sampleAnswerFa}
                      </p>
                    </div>
                  )}
                </div>

                {/* Speaking Prompts */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Mic className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      تمرین مکالمه (Sprechen / Speaking)
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {lesson.speakingPrompts.map((sp, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {sp.promptFa}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          شروع پیشنهادی: <span className="font-de font-medium">{sp.starterDe}</span>
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700">
                          <div>
                            <p className="font-de text-sm font-semibold text-blue-800 dark:text-blue-300">
                              {sp.modelDe}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              {sp.modelFa}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakText(sp.modelDe, { lang: 'de-DE' })}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
