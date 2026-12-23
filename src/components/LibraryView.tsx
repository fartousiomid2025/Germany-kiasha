import React, { useEffect, useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';
import {
  Archive,
  BookOpen,
  CheckCircle2,
  Eye,
  FileAudio,
  FileText,
  FolderPlus,
  Layers,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ALL_LESSONS } from '../data/lessons';
import { LEVELS } from '../data/levels';
import { CourseTrackId, LevelId, LibraryItem, LibraryItemMeta } from '../types';
import {
  COURSE_TRACKS,
  findLinkedAudiosForPdf,
  getCourseTrackLabel,
  isCourseTrackId,
  normalizeBaseName,
  parseUnitAndTrackFromFilename,
} from '../utils/courseTracks';
import {
  addLibraryItem,
  deleteLibraryItem,
  formatBytes,
  getLibraryItem,
} from '../utils/storage';
import { StandalonePdfReader } from './StandalonePdfReader';

interface LibraryViewProps {
  items: LibraryItemMeta[];
  initialTarget?: LevelId | CourseTrackId;
  onRefresh: () => Promise<void>;
  onJumpToLesson: (level: LevelId | CourseTrackId, lessonId: string) => void;
}

const PDF_REGEX = /\.pdf$/i;
const AUDIO_REGEX = /\.(mp3|wav|ogg|m4a|webm|aac)$/i;
const ZIP_REGEX = /\.zip$/i;

function guessMimeType(fileName: string, isPdf: boolean): string {
  if (isPdf) return 'application/pdf';
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.wav')) return 'audio/wav';
  if (lower.endsWith('.m4a')) return 'audio/mp4';
  if (lower.endsWith('.ogg')) return 'audio/ogg';
  if (lower.endsWith('.aac')) return 'audio/aac';
  if (lower.endsWith('.webm')) return 'audio/webm';
  return 'audio/mpeg';
}

function cleanDisplayTitle(fileName: string): string {
  const onlyName = fileName.split('/').pop() ?? fileName;
  return onlyName.replace(/\.[^/.]+$/, '').trim() || onlyName;
}

function isPdfFile(f: File): boolean {
  return f.type === 'application/pdf' || PDF_REGEX.test(f.name.toLowerCase());
}

function isZipFile(f: File): boolean {
  const name = f.name.toLowerCase();
  return (
    f.type === 'application/zip' ||
    f.type === 'application/x-zip-compressed' ||
    ZIP_REGEX.test(name)
  );
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  items,
  initialTarget,
  onRefresh,
  onJumpToLesson,
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<LevelId | CourseTrackId | 'general'>(
    initialTarget ?? 'intro'
  );
  const [lessonTarget, setLessonTarget] = useState<string>(
    initialTarget && !isCourseTrackId(initialTarget) ? '' : 'auto'
  );
  const [notes, setNotes] = useState('');
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progressText, setProgressText] = useState<string | null>(null);
  const [progressPct, setProgressPct] = useState<number>(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [lastSavedTarget, setLastSavedTarget] = useState<{
    level: LevelId | CourseTrackId;
    lessonId: string;
    label: string;
  } | null>(null);
  const [filterKind, setFilterKind] = useState<'all' | 'pdf' | 'audio'>('all');
  const [filterScope, setFilterScope] = useState<'all' | LevelId | CourseTrackId | 'general'>('all');

  // Preview state (uses StandalonePdfReader for PDFs!)
  const [previewMeta, setPreviewMeta] = useState<LibraryItemMeta | null>(null);
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewSectionRef = useRef<HTMLDivElement | null>(null);
  const formSectionRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (initialTarget) {
      setLevel(initialTarget);
      setLessonTarget(isCourseTrackId(initialTarget) ? 'auto' : '');
      setStatusMsg(null);
    }
  }, [initialTarget]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const isTrackSelected = isCourseTrackId(level);
  const activeTrackLabel = isTrackSelected ? getCourseTrackLabel(level) : null;
  const activeRegularLevel =
    !isTrackSelected && level !== 'general'
      ? LEVELS.find((l) => l.id === level)
      : undefined;

  const regularLessons = useMemo(
    () =>
      level === 'general' || isTrackSelected
        ? []
        : ALL_LESSONS.filter((l) => l.level === level),
    [level, isTrackSelected]
  );

  // Select one of the 4 tracks (intro, interchange 1, interchange 2, interchange 3)
  const selectTrack = (trackId: CourseTrackId, scrollToForm = false) => {
    setLevel(trackId);
    setLessonTarget('auto');
    setStatusMsg(null);
    if (scrollToForm && formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Append newly selected files (true group/batch picker — never wipes prior picks!)
  const pickFiles = (fileList: FileList | File[] | null) => {
    if (!fileList || fileList.length === 0) return;
    const arr = Array.from(fileList);
    const valid = arr.filter((f) => {
      const name = f.name.toLowerCase();
      return (
        f.type === 'application/pdf' ||
        PDF_REGEX.test(name) ||
        f.type.startsWith('audio/') ||
        AUDIO_REGEX.test(name) ||
        isZipFile(f)
      );
    });

    if (valid.length === 0) {
      setStatusMsg(
        'فقط فایل‌های PDF، صوتی (MP3, WAV, M4A, OGG, AAC) و فشرده (ZIP) پشتیبانی می‌شوند.'
      );
      return;
    }

    setPendingFiles((prev) => {
      const existingKeys = new Set(prev.map((f) => `${f.name}::${f.size}`));
      const additions = valid.filter((f) => !existingKeys.has(`${f.name}::${f.size}`));
      const next = [...prev, ...additions];
      if (next.length === 1 && !isZipFile(next[0])) {
        setTitle(cleanDisplayTitle(next[0].name));
      } else if (next.length > 1) {
        setTitle('');
      }
      return next;
    });
    setStatusMsg(null);
    setLastSavedTarget(null);
  };

  const removePendingFile = (idx: number) => {
    setPendingFiles((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (next.length === 1 && !isZipFile(next[0])) {
        setTitle(cleanDisplayTitle(next[0].name));
      } else {
        setTitle('');
      }
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingFiles.length === 0) {
      setStatusMsg('لطفاً ابتدا یک یا چند فایل PDF، صوتی یا ZIP انتخاب کنید.');
      return;
    }

    setUploading(true);
    setStatusMsg(null);
    setLastSavedTarget(null);
    setProgressPct(0);
    setProgressText('در حال آماده‌سازی فایل‌ها...');

    const batchId = `batch-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    let savedPdfs = 0;
    let savedAudios = 0;
    let skipped = 0;
    let firstTrackUnit = 1;
    let sawFirstUnit = false;
    const savedTracks = new Set<CourseTrackId>();

    const fixedUnitFromSelect = lessonTarget.startsWith('unit-')
      ? Number(lessonTarget.replace('unit-', ''))
      : undefined;
    const fixedLessonId =
      !isTrackSelected &&
      level !== 'general' &&
      lessonTarget &&
      lessonTarget !== 'auto' &&
      !lessonTarget.startsWith('unit-')
        ? lessonTarget
        : undefined;

    const saveSingleEntry = async (
      fileName: string,
      blob: Blob,
      isPdf: boolean,
      overrideTitle?: string
    ) => {
      const parsed = parseUnitAndTrackFromFilename(fileName);
      // If user explicitly picked intro / interchange 1-3 or a regular level, respect their choice!
      const effectiveLevel: LevelId | CourseTrackId | 'general' =
        level !== 'general' ? level : parsed.detectedTrack ?? 'general';
      const effectiveUnit = isCourseTrackId(effectiveLevel)
        ? fixedUnitFromSelect ?? parsed.unitNumber ?? 1
        : undefined;

      const cleanName = fileName.split('/').pop() ?? fileName;
      const item: LibraryItem = {
        id: `lib-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: overrideTitle || cleanDisplayTitle(cleanName),
        kind: isPdf ? 'pdf' : 'audio',
        level: effectiveLevel,
        lessonId: fixedLessonId,
        unitNumber: effectiveUnit,
        trackOrder: parsed.trackOrder,
        linkedBatchId: batchId,
        linkedBaseName: normalizeBaseName(cleanName),
        notes: notes.trim() || undefined,
        fileName: cleanName,
        mimeType: blob.type || guessMimeType(cleanName, isPdf),
        sizeBytes: blob.size,
        createdAt: Date.now(),
        blob,
      };
      await addLibraryItem(item);
      if (isPdf) savedPdfs += 1;
      else savedAudios += 1;
      if (isCourseTrackId(effectiveLevel)) {
        savedTracks.add(effectiveLevel);
        if (!sawFirstUnit && effectiveUnit) {
          firstTrackUnit = effectiveUnit;
          sawFirstUnit = true;
        }
      }
    };

    try {
      let totalTasks = 0;
      const zipEntriesMap: { file: File; entries: JSZip.JSZipObject[] }[] = [];

      for (const f of pendingFiles) {
        if (isZipFile(f)) {
          setProgressText(`در حال خواندن فهرست آرشیو ${f.name}...`);
          const zip = await JSZip.loadAsync(f);
          const entries: JSZip.JSZipObject[] = [];
          zip.forEach((relativePath, entry) => {
            if (entry.dir) return;
            if (
              relativePath.includes('__MACOSX/') ||
              relativePath.split('/').pop()?.startsWith('.')
            ) {
              return;
            }
            if (PDF_REGEX.test(relativePath) || AUDIO_REGEX.test(relativePath)) {
              entries.push(entry);
            } else {
              skipped += 1;
            }
          });
          zipEntriesMap.push({ file: f, entries });
          totalTasks += entries.length;
        } else {
          totalTasks += 1;
        }
      }

      if (totalTasks === 0) {
        setStatusMsg('داخل فایل ZIP هیچ فایل PDF یا صوتی معتبری پیدا نشد.');
        setUploading(false);
        setProgressText(null);
        return;
      }

      let done = 0;

      // Save direct PDF & audio files
      for (const f of pendingFiles) {
        if (isZipFile(f)) continue;
        const isPdf = isPdfFile(f);
        setProgressText(`در حال ذخیره ${done + 1} از ${totalTasks}: ${f.name}`);
        const customTitle =
          pendingFiles.length === 1 && title.trim() ? title.trim() : undefined;
        await saveSingleEntry(f.name, f, isPdf, customTitle);
        done += 1;
        setProgressPct(Math.round((done / totalTasks) * 100));
      }

      // Extract & persist ZIP entries one-by-one for low memory usage
      for (const zItem of zipEntriesMap) {
        for (const entry of zItem.entries) {
          const entryName = entry.name;
          const isPdf = PDF_REGEX.test(entryName);
          const displayName = entryName.split('/').pop() ?? entryName;
          setProgressText(
            `در حال استخراج و ذخیره ${done + 1} از ${totalTasks}: ${displayName}`
          );
          const rawBlob = await entry.async('blob');
          const typedBlob =
            rawBlob.type && rawBlob.type !== 'application/octet-stream'
              ? rawBlob
              : new Blob([rawBlob], { type: guessMimeType(displayName, isPdf) });
          await saveSingleEntry(entryName, typedBlob, isPdf);
          done += 1;
          setProgressPct(Math.round((done / totalTasks) * 100));
        }
      }

      await onRefresh();
      setPendingFiles([]);
      setTitle('');
      setNotes('');

      if (isTrackSelected) {
        setLastSavedTarget({
          level,
          lessonId: `track-${level}-u${firstTrackUnit}`,
          label: getCourseTrackLabel(level),
        });
      } else if (savedTracks.size > 0) {
        const firstTrack = Array.from(savedTracks)[0];
        setLastSavedTarget({
          level: firstTrack,
          lessonId: `track-${firstTrack}-u${firstTrackUnit}`,
          label: getCourseTrackLabel(firstTrack),
        });
      } else if (fixedLessonId && level !== 'general') {
        const lObj = ALL_LESSONS.find((l) => l.id === fixedLessonId);
        setLastSavedTarget({
          level,
          lessonId: fixedLessonId,
          label: lObj ? lObj.titleFa : 'درس انتخاب‌شده',
        });
      } else if (level !== 'general') {
        const firstRegular = ALL_LESSONS.find((l) => l.level === level);
        if (firstRegular) {
          setLastSavedTarget({
            level,
            lessonId: firstRegular.id,
            label: LEVELS.find((l) => l.id === level)?.labelFa ?? level,
          });
        }
      }

      const trackHint = isTrackSelected
        ? ` همگی در تب «دروس ← ${getCourseTrackLabel(level)}» ثبت شدند و صوت‌های مرتبط خودکار کنار PDF پخش می‌شوند.`
        : savedTracks.size > 0
        ? ' فایل‌ها بر اساس نامشان به تب‌های intro / interchange متصل شدند.'
        : ' در تب «دروس» مرتبط نیز نمایش داده می‌شوند.';

      setStatusMsg(
        `${savedPdfs} فایل PDF و ${savedAudios} فایل صوتی با موفقیت آفلاین ذخیره شدند${
          skipped > 0 ? ` (${skipped} فایل غیرپشتیبانی‌شده رد شد)` : ''
        }.${trackHint}`
      );
    } catch {
      setStatusMsg(
        'خطا در استخراج یا ذخیره‌سازی فایل. ممکن است فایل ZIP آسیب دیده باشد یا فضای حافظه مرورگر کافی نباشد.'
      );
    } finally {
      setUploading(false);
      setProgressText(null);
      setProgressPct(0);
    }
  };

  const handleOpenPreview = async (meta: LibraryItemMeta) => {
    const full = await getLibraryItem(meta.id);
    if (!full) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (meta.kind === 'pdf') {
      setPreviewBlob(full.blob);
      setPreviewUrl(null);
    } else {
      setPreviewBlob(null);
      setPreviewUrl(URL.createObjectURL(full.blob));
    }
    setPreviewMeta(meta);
    requestAnimationFrame(() => {
      previewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const closePreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setPreviewBlob(null);
    setPreviewMeta(null);
  };

  const handleDelete = async (id: string) => {
    await deleteLibraryItem(id);
    if (previewMeta?.id === id) {
      closePreview();
    }
    await onRefresh();
  };

  const handleDeleteFiltered = async () => {
    if (filterScope === 'all') return;
    const toRemove = items.filter((i) => i.level === filterScope);
    for (const item of toRemove) {
      await deleteLibraryItem(item.id);
    }
    await onRefresh();
    setStatusMsg(`${toRemove.length} فایل از این بخش حذف شد.`);
  };

  const filtered = useMemo(() => {
    return items
      .filter((i) => filterKind === 'all' || i.kind === filterKind)
      .filter((i) => filterScope === 'all' || i.level === filterScope)
      .sort((a, b) => {
        if (
          a.level === b.level &&
          a.unitNumber !== undefined &&
          b.unitNumber !== undefined
        ) {
          if (a.unitNumber !== b.unitNumber) return a.unitNumber - b.unitNumber;
          return (a.trackOrder ?? 1) - (b.trackOrder ?? 1);
        }
        return b.createdAt - a.createdAt;
      });
  }, [items, filterKind, filterScope]);

  const previewLinkedAudios = useMemo(() => {
    if (!previewMeta || previewMeta.kind !== 'pdf') return [];
    return findLinkedAudiosForPdf(previewMeta, items);
  }, [previewMeta, items]);

  const pendingCounts = useMemo(() => {
    let pdfs = 0;
    let audios = 0;
    let zips = 0;
    let totalBytes = 0;
    for (const f of pendingFiles) {
      totalBytes += f.size;
      if (isZipFile(f)) zips += 1;
      else if (isPdfFile(f)) pdfs += 1;
      else audios += 1;
    }
    return { pdfs, audios, zips, totalBytes };
  }, [pendingFiles]);

  const totalSavedBytes = items.reduce((acc, i) => acc + i.sizeBytes, 0);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          کتابخانه شخصی و دوره‌های intro / interchange
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          دوره مورد نظرتان را انتخاب کنید، چند فایل PDF و صوتی (یا آرشیو <strong>ZIP</strong>) را یکجا و گروهی اضافه کنید تا کاملاً آفلاین ذخیره شوند، داخل PDF‌خوان مستقل باز شوند و در تب <strong>دروس</strong> کنار مبتدی تا سطح ۴ قرار بگیرند.
        </p>
      </div>

      {/* Upload Form */}
      <form
        ref={formSectionRef}
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6"
      >
        {/* Step 1: Always-visible "اتصال به درس خاص" Track Picker (intro, interchange 1, 2, 3) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                ۱. اتصال به درس خاص (دوره را انتخاب کنید)
              </h2>
            </div>
            <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
              انتخاب فعلی:{' '}
              <strong className={isTrackSelected ? 'font-en' : ''}>
                {activeTrackLabel ??
                  activeRegularLevel?.labelFa ??
                  'عمومی (تشخیص از نام فایل)'}
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {COURSE_TRACKS.map((tr) => {
              const selected = level === tr.id;
              const trackItems = items.filter((i) => i.level === tr.id);
              const pdfs = trackItems.filter((i) => i.kind === 'pdf').length;
              const audios = trackItems.filter((i) => i.kind === 'audio').length;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => selectTrack(tr.id)}
                  className={`text-right rounded-xl border-2 p-4 transition-all cursor-pointer space-y-1.5 ${
                    selected
                      ? 'border-blue-700 bg-blue-50/90 dark:bg-blue-950/50 dark:border-blue-500 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/40 hover:border-blue-400 dark:hover:border-blue-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-en text-sm sm:text-base font-bold ${
                        selected
                          ? 'text-blue-900 dark:text-blue-200'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {tr.label}
                    </span>
                    {selected ? (
                      <CheckCircle2 className="h-5 w-5 text-blue-700 dark:text-blue-400 shrink-0" />
                    ) : (
                      <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                    {pdfs} PDF · {audios} فایل صوتی
                  </p>
                  <p
                    className={`text-[11px] font-semibold ${
                      selected
                        ? 'text-blue-800 dark:text-blue-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {selected ? 'آماده بارگذاری گروهی در این دوره' : 'برای ثبت فایل کلیک کنید'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Optional switch for regular lessons (starter..b2) or general */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                یا اتصال به سطوح اصلی برنامه / عمومی
              </label>
              <select
                value={level}
                onChange={(e) => {
                  const next = e.target.value as LevelId | CourseTrackId | 'general';
                  setLevel(next);
                  setLessonTarget(isCourseTrackId(next) ? 'auto' : '');
                  setStatusMsg(null);
                }}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              >
                <optgroup label="دوره‌های انتخاب‌شده">
                  {COURSE_TRACKS.map((tr) => (
                    <option key={tr.id} value={tr.id}>
                      {tr.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="سطوح اصلی برنامه">
                  {LEVELS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.labelFa}
                    </option>
                  ))}
                </optgroup>
                <option value="general">عمومی (تشخیص خودکار از نام فایل)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {isTrackSelected
                  ? `شماره درس داخل ${activeTrackLabel}`
                  : 'انتخاب درس مشخص (اختیاری)'}
              </label>
              <select
                value={lessonTarget}
                onChange={(e) => setLessonTarget(e.target.value)}
                disabled={level === 'general'}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white disabled:opacity-50"
              >
                {isTrackSelected ? (
                  <>
                    <option value="auto">
                      تشخیص خودکار شماره درس از نام فایل‌ها (پیشنهادی برای آپلود گروهی)
                    </option>
                    {Array.from({ length: 16 }, (_, idx) => idx + 1).map((u) => (
                      <option key={u} value={`unit-${u}`}>
                        ثبت همه فایل‌ها در {activeTrackLabel} — درس {u}
                      </option>
                    ))}
                  </>
                ) : level === 'general' ? (
                  <option value="">همه دروس / تشخیص از نام فایل</option>
                ) : (
                  <>
                    <option value="">همه دروس این سطح</option>
                    {regularLessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        درس {l.order}: {l.titleFa}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: True Group / Batch File Dropzone */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FolderPlus className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                ۲. انتخاب گروهی فایل‌ها برای{' '}
                <span className={isTrackSelected ? 'font-en text-blue-700 dark:text-blue-400' : 'text-blue-700 dark:text-blue-400'}>
                  {activeTrackLabel ?? activeRegularLevel?.labelFa ?? 'کتابخانه'}
                </span>
              </h2>
            </div>
            {pendingFiles.length > 0 && (
              <button
                type="button"
                onClick={() => setPendingFiles([])}
                className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer"
              >
                پاک کردن همه ({pendingFiles.length})
              </button>
            )}
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              pickFiles(e.dataTransfer.files);
            }}
            className={`rounded-xl border-2 border-dashed p-5 sm:p-6 text-center transition-colors ${
              dragOver
                ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/40'
            }`}
          >
            {pendingCounts.zips > 0 ? (
              <Archive className="h-8 w-8 mx-auto text-blue-700 dark:text-blue-400 mb-2" />
            ) : (
              <Upload className="h-7 w-7 mx-auto text-blue-700 dark:text-blue-400 mb-2" />
            )}

            <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mb-3">
              چندین فایل PDF و صوتی (MP3, WAV, M4A, OGG) یا فایل فشرده <strong>ZIP</strong> را به‌صورت گروهی انتخاب یا اینجا رها کنید
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <label className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer hover:opacity-90">
                <FolderPlus className="h-4 w-4" />
                <span>
                  {pendingFiles.length > 0
                    ? 'افزودن فایل‌های بیشتر (گروهی)'
                    : 'انتخاب گروهی فایل‌ها از دستگاه'}
                </span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,application/pdf,audio/*,.mp3,.wav,.m4a,.ogg,.aac,.webm,.zip,application/zip,application/x-zip-compressed"
                  className="sr-only"
                  onChange={(e) => {
                    pickFiles(e.target.files);
                    e.currentTarget.value = '';
                  }}
                />
              </label>
            </div>

            <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
              در پنجره انتخاب فایل می‌توانید چندین فایل PDF و صوت را هم‌زمان انتخاب کنید؛ حتی اگر چند بار انتخاب کنید، فایل‌ها به همین لیست اضافه می‌شوند و جایگزین قبلی‌ها نمی‌شوند.
            </p>

            {/* Pending Files Queue */}
            {pendingFiles.length > 0 && (
              <div className="mt-4 text-right rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-slate-100/80 dark:bg-slate-800/80 text-xs text-slate-700 dark:text-slate-200">
                  <span className="font-semibold tabular-nums">
                    آماده ذخیره: {pendingFiles.length} فایل ({pendingCounts.pdfs} PDF · {pendingCounts.audios} صوت
                    {pendingCounts.zips > 0 ? ` · ${pendingCounts.zips} ZIP` : ''})
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    حجم کل: {formatBytes(pendingCounts.totalBytes)}
                  </span>
                </div>
                <div className="max-h-44 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {pendingFiles.map((file, idx) => {
                    const isZip = isZipFile(file);
                    const isPdf = isPdfFile(file);
                    return (
                      <div
                        key={`${file.name}-${file.size}-${idx}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {isZip ? (
                            <Archive className="h-4 w-4 text-amber-600 shrink-0" />
                          ) : isPdf ? (
                            <FileText className="h-4 w-4 text-red-600 shrink-0" />
                          ) : (
                            <FileAudio className="h-4 w-4 text-blue-600 shrink-0" />
                          )}
                          <span className="truncate font-medium text-slate-800 dark:text-slate-100">
                            {file.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-slate-400 tabular-nums">
                            {formatBytes(file.size)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removePendingFile(idx)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 cursor-pointer"
                            title="حذف از صف"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Optional Title (for single file) & Note */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              عنوان نمایشی (فقط برای تک‌فایل)
            </label>
            <input
              type="text"
              value={title}
              disabled={pendingFiles.length > 1 || pendingCounts.zips > 0}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="در آپلود گروهی، نام هر فایل خودکار ثبت می‌شود"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white disabled:opacity-50"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              یادداشت کوتاه (اختیاری)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثلاً: Student's Book + Audio CD"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Progress Bar */}
        {uploading && progressText && (
          <div className="rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-blue-900 dark:text-blue-200">
              <span className="truncate">{progressText}</span>
              <span className="tabular-nums shrink-0 mr-3">{progressPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-blue-200/70 dark:bg-blue-900 overflow-hidden">
              <div
                className="h-full bg-blue-700 dark:bg-blue-400 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={uploading || pendingFiles.length === 0}
            className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
          >
            {uploading
              ? 'در حال استخراج و ذخیره...'
              : pendingFiles.length > 0
              ? `ذخیره ${pendingFiles.length} فایل در ${
                  activeTrackLabel ?? activeRegularLevel?.labelFa ?? 'کتابخانه'
                }`
              : 'ذخیره در کتابخانه آفلاین'}
          </button>

          {lastSavedTarget && (
            <button
              type="button"
              onClick={() => onJumpToLesson(lastSavedTarget.level, lastSavedTarget.lessonId)}
              className="rounded-lg border border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 cursor-pointer"
            >
              باز کردن در تب دروس ← <span className="font-en">{lastSavedTarget.label}</span>
            </button>
          )}
        </div>

        {statusMsg && (
          <p className="text-sm font-medium text-blue-800 dark:text-blue-300 leading-relaxed">
            {statusMsg}
          </p>
        )}
      </form>

      {/* Quick Open Course Tracks in Lessons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {COURSE_TRACKS.map((tr) => {
          const trackItems = items.filter((i) => i.level === tr.id);
          const pdfs = trackItems.filter((i) => i.kind === 'pdf').length;
          const audios = trackItems.filter((i) => i.kind === 'audio').length;
          return (
            <div
              key={`jump-${tr.id}`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-en text-sm font-bold text-slate-900 dark:text-white">
                    {tr.label}
                  </span>
                  <BookOpen className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {pdfs} PDF · {audios} فایل صوتی
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => selectTrack(tr.id, true)}
                  className="text-slate-600 dark:text-slate-300 hover:text-blue-700 cursor-pointer"
                >
                  افزودن فایل
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToLesson(tr.id, `track-${tr.id}-u1`)}
                  className="text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  مشاهده در دروس ←
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Standalone PDF / Audio Preview */}
      {previewMeta && (previewBlob || previewUrl) && (
        <div ref={previewSectionRef} className="scroll-mt-20">
          {previewMeta.kind === 'pdf' && previewBlob ? (
            <StandalonePdfReader
              title={previewMeta.title}
              storageKey={`lib:${previewMeta.id}`}
              blob={previewBlob}
              fileSizeBytes={previewMeta.sizeBytes}
              linkedAudios={previewLinkedAudios}
              autoPlayAudio
              onClose={closePreview}
            />
          ) : previewUrl ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                  <FileAudio className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {previewMeta.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closePreview}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <audio controls autoPlay src={previewUrl} className="w-full" />
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Saved Items List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              فایل‌های ذخیره‌شده من ({filtered.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              کل فضای استفاده‌شده: {formatBytes(totalSavedBytes)} (ذخیره‌شده آفلاین روی دستگاه)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterScope}
              onChange={(e) =>
                setFilterScope(e.target.value as 'all' | LevelId | CourseTrackId | 'general')
              }
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">همه سطوح و دوره‌ها</option>
              {COURSE_TRACKS.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {tr.label}
                </option>
              ))}
              {LEVELS.map((lv) => (
                <option key={lv.id} value={lv.id}>
                  {lv.labelFa}
                </option>
              ))}
              <option value="general">عمومی</option>
            </select>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
              {[
                { id: 'all', label: 'همه' },
                { id: 'pdf', label: 'PDF' },
                { id: 'audio', label: 'صوت' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterKind(f.id as 'all' | 'pdf' | 'audio')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    filterKind === f.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filterScope !== 'all' && filtered.length > 0 && (
              <button
                type="button"
                onClick={handleDeleteFiltered}
                className="rounded-lg border border-red-200 dark:border-red-900/60 px-3 py-1.5 text-xs text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
              >
                حذف همه این دسته
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            هنوز فایلی در این بخش بارگذاری نکرده‌اید.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => {
              const lvLabel =
                item.level === 'general'
                  ? 'عمومی'
                  : isCourseTrackId(item.level)
                  ? getCourseTrackLabel(item.level)
                  : LEVELS.find((l) => l.id === item.level)?.labelFa ?? item.level;

              const linkedLesson = item.lessonId
                ? ALL_LESSONS.find((l) => l.id === item.lessonId)
                : undefined;

              const matchedAudioCount =
                item.kind === 'pdf' ? findLinkedAudiosForPdf(item, items).length : 0;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        item.kind === 'pdf'
                          ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-400'
                          : 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400'
                      }`}
                    >
                      {item.kind === 'pdf' ? (
                        <FileText className="h-5 w-5" />
                      ) : (
                        <FileAudio className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.kind === 'pdf' ? 'PDF' : 'صوتی'}{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="font-en font-medium">{lvLabel}</span>
                        {item.unitNumber !== undefined && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span> درس {item.unitNumber}
                          </>
                        )}
                        {item.kind === 'audio' && item.trackOrder !== undefined && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span> ترک {item.trackOrder}
                          </>
                        )}{' '}
                        <span aria-hidden="true">·</span> {formatBytes(item.sizeBytes)}
                      </p>
                      {matchedAudioCount > 0 && (
                        <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          متصل به {matchedAudioCount} فایل صوتی خودکار
                        </p>
                      )}
                      {isCourseTrackId(item.level) && (
                        <button
                          type="button"
                          onClick={() =>
                            onJumpToLesson(
                              item.level as CourseTrackId,
                              `track-${item.level}-u${item.unitNumber ?? 1}`
                            )
                          }
                          className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          باز کردن در {lvLabel} ← درس {item.unitNumber ?? 1}
                        </button>
                      )}
                      {!isCourseTrackId(item.level) && linkedLesson && (
                        <button
                          type="button"
                          onClick={() => onJumpToLesson(linkedLesson.level, linkedLesson.id)}
                          className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          متصل به: {linkedLesson.titleFa}
                        </button>
                      )}
                      {item.notes && (
                        <p className="text-xs text-slate-600 dark:text-slate-300">{item.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleOpenPreview(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{item.kind === 'pdf' ? 'باز کردن در PDF‌خوان' : 'پخش صوت'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
