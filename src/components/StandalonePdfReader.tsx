import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlertCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Headphones,
  Loader2,
  Maximize2,
  Minimize2,
  NotebookPen,
  Play,
  RotateCw,
  ScrollText,
  Square,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { LibraryItemMeta } from '../types';
import { formatBytes, getLibraryItem } from '../utils/storage';
import {
  getPdfStudyState,
  savePdfLastPage,
  savePdfNotes,
  togglePdfBookmark,
} from '../utils/studyPrefs';

// Bundle the worker locally via Vite ?url so PDF reading works 100% offline with zero CDN dependency
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface StandalonePdfReaderProps {
  title: string;
  storageKey?: string;
  blob?: Blob | null;
  url?: string | null;
  fileSizeBytes?: number;
  linkedAudios?: LibraryItemMeta[];
  autoPlayAudio?: boolean;
  onClose?: () => void;
  defaultExpanded?: boolean;
  heightClass?: string;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

type ViewMode = 'single' | 'scroll';

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNum: number;
  scale: number;
  rotation: number;
  containerWidth: number;
  fitWidth: boolean;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({
  pdfDoc,
  pageNum,
  scale,
  rotation,
  containerWidth,
  fitWidth,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
  const [isVisible, setIsVisible] = useState(pageNum <= 2);
  const [rendering, setRendering] = useState(true);
  const [estHeight, setEstHeight] = useState(Math.round(Math.max(360, containerWidth * 1.25)));

  // Only render canvas pixels when the page is near the viewport
  useEffect(() => {
    if (isVisible) return;
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;

    const renderPage = async () => {
      if (!canvasRef.current) return;
      setRendering(true);
      try {
        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {
            // ignore cancellation error
          }
          renderTaskRef.current = null;
        }

        const page = await pdfDoc.getPage(pageNum);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1, rotation });
        const usableWidth = Math.max(260, containerWidth - 32);
        const computedScale = fitWidth
          ? Math.max(0.4, Math.min(2.6, usableWidth / baseViewport.width)) * scale
          : scale;

        const viewport = page.getViewport({ scale: computedScale, rotation });
        setEstHeight(Math.max(220, Math.floor(viewport.height)));

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, viewport.width, viewport.height);

        const task = page.render({
          canvasContext: ctx,
          viewport,
        } as unknown as Parameters<typeof page.render>[0]);
        renderTaskRef.current = task;
        await task.promise;
        if (!cancelled) {
          renderTaskRef.current = null;
          setRendering(false);
        }
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (name === 'RenderingCancelledException') return;
        if (!cancelled) setRendering(false);
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
        renderTaskRef.current = null;
      }
    };
  }, [pdfDoc, pageNum, scale, rotation, containerWidth, fitWidth, isVisible]);

  return (
    <div ref={wrapperRef} className="relative mx-auto flex flex-col items-center">
      <div
        className="relative rounded-md shadow-md bg-white overflow-hidden border border-slate-200 dark:border-slate-700"
        style={!isVisible ? { width: Math.min(containerWidth - 32, 820), height: estHeight } : undefined}
      >
        {isVisible ? (
          <>
            <canvas ref={canvasRef} className="block max-w-none" />
            {rendering && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                <Loader2 className="h-5 w-5 animate-spin text-blue-700" />
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
            صفحه {pageNum}
          </div>
        )}
      </div>
      <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
        صفحه {pageNum}
      </span>
    </div>
  );
};

export const StandalonePdfReader: React.FC<StandalonePdfReaderProps> = ({
  title,
  storageKey,
  blob,
  url,
  fileSizeBytes,
  linkedAudios = [],
  autoPlayAudio = true,
  onClose,
  defaultExpanded = false,
  heightClass = 'h-[720px]',
}) => {
  const resolvedKey = storageKey || `pdf:${title.trim().toLowerCase()}`;

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState('1');
  const [zoom, setZoom] = useState(1);
  const [fitWidth, setFitWidth] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('scroll');
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadHref, setDownloadHref] = useState<string | null>(null);
  const [resumedNoticePage, setResumedNoticePage] = useState<number | null>(null);

  // Collapsible Bookmarks & Persian Notes state (keeps reading view minimal!)
  const [notesOpen, setNotesOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>(() => getPdfStudyState(resolvedKey).bookmarks);
  const [notesText, setNotesText] = useState<string>(() => getPdfStudyState(resolvedKey).notes);

  // Container width observer for responsive crisp rendering
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(820);

  // Built-in Linked Audio Player state + speed & A-B repeat
  const [activeAudioIdx, setActiveAudioIdx] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load saved bookmarks & notes when switching PDF
  useEffect(() => {
    const saved = getPdfStudyState(resolvedKey);
    setBookmarks(saved.bookmarks);
    setNotesText(saved.notes);
    setResumedNoticePage(null);
  }, [resolvedKey]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (viewportRef.current) {
        setContainerWidth(Math.max(280, viewportRef.current.clientWidth));
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded, loading]);

  // Create download object URL if only blob is provided
  useEffect(() => {
    let created: string | null = null;
    if (blob) {
      created = URL.createObjectURL(blob);
      setDownloadHref(created);
    } else if (url) {
      setDownloadHref(url);
    } else {
      setDownloadHref(null);
    }
    return () => {
      if (created) URL.revokeObjectURL(created);
    };
  }, [blob, url]);

  // Load PDF bytes into pdf.js
  useEffect(() => {
    let cancelled = false;
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    const loadDocument = async () => {
      if (!blob && !url) {
        setPdfDoc(null);
        setNumPages(0);
        setLoading(false);
        return;
      }

      setLoading(true);
      setErrorMsg(null);
      setCurrentPage(1);
      setPageInput('1');
      setRotation(0);

      try {
        let data: Uint8Array;
        if (blob) {
          const buffer = await blob.arrayBuffer();
          data = new Uint8Array(buffer);
        } else {
          const res = await fetch(url!);
          if (!res.ok) throw new Error('fetch-failed');
          const buffer = await res.arrayBuffer();
          data = new Uint8Array(buffer);
        }

        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({
          data,
          useSystemFonts: true,
        });
        activeTask = loadingTask;
        const doc = await loadingTask.promise;
        if (cancelled) {
          loadingTask.destroy().catch(() => {});
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);

        // Silently restore last opened page for this PDF
        const saved = getPdfStudyState(resolvedKey);
        const startPage =
          saved.lastPage && saved.lastPage > 1 && saved.lastPage <= doc.numPages
            ? saved.lastPage
            : 1;
        setCurrentPage(startPage);
        setPageInput(String(startPage));
        if (startPage > 1) {
          setResumedNoticePage(startPage);
          window.setTimeout(() => {
            const el = viewportRef.current?.querySelector(`[data-pdf-page="${startPage}"]`);
            if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }, 120);
        }
      } catch {
        if (!cancelled) {
          setPdfDoc(null);
          setNumPages(0);
          setErrorMsg('امکان نمایش این فایل PDF وجود ندارد. ممکن است فایل رمزگذاری‌شده یا آسیب‌دیده باشد.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadDocument();

    return () => {
      cancelled = true;
      if (activeTask) {
        activeTask.destroy().catch(() => {});
      }
    };
  }, [blob, url]);

  // Reset audio index when linked list changes
  useEffect(() => {
    setActiveAudioIdx(0);
  }, [linkedAudios.map((a) => a.id).join('|')]);

  const activeAudio = linkedAudios[activeAudioIdx] ?? linkedAudios[0] ?? null;

  // Load linked audio blob URL from IndexedDB
  useEffect(() => {
    let cancelled = false;
    let objUrl: string | null = null;
    setAutoplayBlocked(false);

    if (!activeAudio) {
      setAudioUrl(null);
      return;
    }

    getLibraryItem(activeAudio.id).then((full) => {
      if (cancelled) return;
      if (full?.blob) {
        objUrl = URL.createObjectURL(full.blob);
        setAudioUrl(objUrl);
      } else {
        setAudioUrl(null);
      }
    });

    return () => {
      cancelled = true;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, [activeAudio?.id]);

  // Sync playback rate & clear A-B markers on track switch
  useEffect(() => {
    setLoopA(null);
    setLoopB(null);
  }, [activeAudio?.id]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, audioUrl]);

  // Trigger autoplay reliably when audioUrl loads
  useEffect(() => {
    if (!audioUrl || !autoPlayAudio || !audioRef.current) return;
    const el = audioRef.current;
    el.playbackRate = playbackRate;
    const tryPlay = el.play();
    if (tryPlay && typeof tryPlay.catch === 'function') {
      tryPlay
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    }
  }, [audioUrl, autoPlayAudio]);

  // Close fullscreen on Escape
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const goToPage = useCallback(
    (target: number) => {
      if (numPages <= 0) return;
      const clamped = Math.max(1, Math.min(numPages, target));
      setCurrentPage(clamped);
      setPageInput(String(clamped));
      setResumedNoticePage(null);
      savePdfLastPage(resolvedKey, clamped);
      if (viewMode === 'scroll' && viewportRef.current) {
        const el = viewportRef.current.querySelector(`[data-pdf-page="${clamped}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [numPages, viewMode, resolvedKey]
  );

  const handleToggleBookmark = () => {
    const next = togglePdfBookmark(resolvedKey, currentPage);
    setBookmarks(next);
  };

  const handleNotesChange = (val: string) => {
    setNotesText(val);
    savePdfNotes(resolvedKey, val);
  };

  const handleSetLoopA = () => {
    const t = audioRef.current?.currentTime ?? 0;
    setLoopA(t);
    if (loopB !== null && loopB <= t) setLoopB(null);
  };

  const handleSetLoopB = () => {
    const t = audioRef.current?.currentTime ?? 0;
    if (loopA === null) {
      setLoopA(0);
      setLoopB(Math.max(0.5, t));
    } else if (t > loopA + 0.3) {
      setLoopB(t);
    }
  };

  const handleAudioTimeUpdate = () => {
    if (loopA !== null && loopB !== null && audioRef.current) {
      if (audioRef.current.currentTime >= loopB) {
        audioRef.current.currentTime = loopA;
        audioRef.current.play().catch(() => {});
      }
    }
  };

  const isCurrentBookmarked = bookmarks.includes(currentPage);

  // Limit scroll-rendered pages cleanly when doc is very large (keep snappy)
  const pagesToRender =
    viewMode === 'single'
      ? [currentPage]
      : Array.from({ length: numPages }, (_, i) => i + 1);

  const wrapperClasses = expanded
    ? 'fixed inset-0 z-50 flex flex-col bg-slate-900/80 backdrop-blur-sm p-2 sm:p-4'
    : 'rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col';

  const innerClasses = expanded
    ? 'flex flex-col flex-1 w-full max-w-[1400px] mx-auto rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-2xl'
    : 'flex flex-col flex-1 overflow-hidden';

  return (
    <div className={wrapperClasses}>
      <div className={innerClasses}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <FileText className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />
            <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {title}
            </span>
            {numPages > 0 && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                ({numPages} صفحه{fileSizeBytes ? ` · ${formatBytes(fileSizeBytes)}` : ''})
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {resumedNoticePage && (
              <span className="hidden md:inline text-[11px] text-blue-700 dark:text-blue-400 font-medium tabular-nums ml-1">
                ادامه از صفحه {resumedNoticePage}
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleBookmark}
              disabled={numPages === 0}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-40 ${
                isCurrentBookmarked
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={isCurrentBookmarked ? 'برداشتن نشان این صفحه' : 'نشان‌گذاری این صفحه'}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isCurrentBookmarked ? 'fill-current' : ''}`} />
              {bookmarks.length > 0 && (
                <span className="tabular-nums text-[11px]">{bookmarks.length}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                notesOpen || notesText.trim()
                  ? 'border-blue-400 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="نشانک‌ها و یادداشت فارسی"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">یادداشت</span>
            </button>
            {downloadHref && (
              <a
                href={downloadHref}
                download={title.toLowerCase().endsWith('.pdf') ? title : `${title}.pdf`}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="دانلود فایل PDF"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">دانلود</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title={expanded ? 'خروج از حالت تمام‌صفحه' : 'باز کردن تمام‌صفحه'}
            >
              {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{expanded ? 'کوچک کردن' : 'تمام‌صفحه'}</span>
            </button>
            {onClose && (
              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  onClose();
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                title="بستن PDF‌خوان"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Bookmarks & Quick Persian Notes Drawer (hidden by default for minimal reading view) */}
        {notesOpen && (
          <div className="px-4 py-3 border-b border-amber-200/80 dark:border-slate-700 bg-amber-50/50 dark:bg-slate-800/60 space-y-2.5">
            {bookmarks.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  صفحات نشان‌شده:
                </span>
                {bookmarks.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => goToPage(p)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums cursor-pointer ${
                      p === currentPage
                        ? 'bg-amber-500 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    ص {p}
                  </button>
                ))}
              </div>
            )}
            <textarea
              value={notesText}
              onChange={(e) => handleNotesChange(e.target.value)}
              rows={2}
              placeholder="یادداشت سریع فارسی برای این فایل PDF یا درس (ذخیره خودکار و آفلاین)..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        )}

        {/* Linked Auto-Playing Audio Bar (shown automatically whenever this PDF has attached audio) */}
        {linkedAudios.length > 0 && activeAudio && (
          <div className="px-4 py-2.5 border-b border-blue-200 dark:border-blue-900/60 bg-blue-50/80 dark:bg-blue-950/40 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Headphones className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  صوت ضمیمه: {activeAudio.title}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {autoplayBlocked && audioUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current?.play().then(() => setAutoplayBlocked(false)).catch(() => {});
                    }}
                    className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-2.5 py-1 text-[11px] font-medium text-white cursor-pointer"
                  >
                    <Play className="h-3 w-3" />
                    <span>شروع پخش</span>
                  </button>
                )}
                <span className="text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                  {activeAudioIdx + 1} از {linkedAudios.length}
                </span>
              </div>
            </div>

            {audioUrl && (
              <audio
                ref={audioRef}
                key={activeAudio.id}
                controls
                autoPlay={autoPlayAudio}
                src={audioUrl}
                onPlay={() => setAutoplayBlocked(false)}
                onTimeUpdate={handleAudioTimeUpdate}
                onEnded={() => {
                  if (loopA !== null && loopB !== null && audioRef.current) {
                    audioRef.current.currentTime = loopA;
                    audioRef.current.play().catch(() => {});
                    return;
                  }
                  if (activeAudioIdx + 1 < linkedAudios.length) {
                    setActiveAudioIdx((i) => i + 1);
                  }
                }}
                className="w-full h-9"
              />
            )}

            {/* Compact Speed & A-B Repeat Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1">
                <span className="text-slate-500 dark:text-slate-400 ml-1">سرعت:</span>
                {SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`rounded px-1.5 py-0.5 font-mono-num font-semibold cursor-pointer ${
                      playbackRate === rate
                        ? 'bg-blue-700 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {rate}×
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleSetLoopA}
                  className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                    loopA !== null
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                  title="تنظیم شروع تکرار (A)"
                >
                  A{loopA !== null ? ` ${formatClock(loopA)}` : ''}
                </button>
                <button
                  type="button"
                  onClick={handleSetLoopB}
                  className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                    loopB !== null
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                  title="تنظیم پایان تکرار (B)"
                >
                  B{loopB !== null ? ` ${formatClock(loopB)}` : ''}
                </button>
                {(loopA !== null || loopB !== null) && (
                  <button
                    type="button"
                    onClick={() => {
                      setLoopA(null);
                      setLoopB(null);
                    }}
                    className="rounded px-1.5 py-0.5 text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                    title="پاک کردن تکرار A-B"
                  >
                    لغو
                  </button>
                )}
              </div>
            </div>

            {linkedAudios.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {linkedAudios.map((aud, idx) => (
                  <button
                    key={aud.id}
                    type="button"
                    onClick={() => setActiveAudioIdx(idx)}
                    className={`rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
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

        {/* Controls Toolbar */}
        {numPages > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs">
            {/* Page Navigation */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => goToPage(currentPage - 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                title="صفحه قبل"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const parsed = parseInt(pageInput, 10);
                  if (!Number.isNaN(parsed)) goToPage(parsed);
                }}
                className="flex items-center gap-1"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  value={pageInput}
                  onChange={(e) => setPageInput(e.target.value.replace(/[^\d]/g, ''))}
                  onBlur={() => {
                    const parsed = parseInt(pageInput, 10);
                    if (!Number.isNaN(parsed)) goToPage(parsed);
                    else setPageInput(String(currentPage));
                  }}
                  className="w-11 h-8 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-center text-xs font-semibold text-slate-900 dark:text-white tabular-nums"
                  aria-label="شماره صفحه"
                />
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">/ {numPages}</span>
              </form>
              <button
                type="button"
                disabled={currentPage >= numPages}
                onClick={() => goToPage(currentPage + 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                title="صفحه بعد"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Zoom, Rotate & View Mode */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="کوچک‌نمایی"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFitWidth(true);
                  setZoom(1);
                }}
                className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium tabular-nums cursor-pointer"
                title="هم‌اندازه عرض صفحه"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="بزرگ‌نمایی"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="چرخش ۹۰ درجه"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
              <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode('scroll')}
                  className={`inline-flex items-center gap-1 px-2.5 h-8 cursor-pointer ${
                    viewMode === 'scroll'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                  title="نمایش پیوسته"
                >
                  <ScrollText className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">پیوسته</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  className={`inline-flex items-center gap-1 px-2.5 h-8 cursor-pointer ${
                    viewMode === 'single'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                  title="تک‌صفحه‌ای"
                >
                  <Square className="h-3 w-3" />
                  <span className="hidden sm:inline">تک‌صفحه</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Canvas Viewport */}
        <div
          ref={viewportRef}
          className={`flex-1 overflow-auto bg-slate-200/70 dark:bg-slate-950 p-3 sm:p-4 space-y-5 ${
            expanded ? '' : heightClass
          }`}
        >
          {loading ? (
            <div className="h-full min-h-[320px] flex flex-col items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Loader2 className="h-6 w-6 animate-spin text-blue-700 dark:text-blue-400" />
              <span>در حال باز کردن PDF در نمایشگر داخلی...</span>
            </div>
          ) : errorMsg ? (
            <div className="h-full min-h-[320px] flex flex-col items-center justify-center gap-3 text-center px-6">
              <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
              <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md">{errorMsg}</p>
              {downloadHref && (
                <a
                  href={downloadHref}
                  download={title.toLowerCase().endsWith('.pdf') ? title : `${title}.pdf`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>دانلود مستقیم فایل</span>
                </a>
              )}
            </div>
          ) : pdfDoc ? (
            pagesToRender.map((pageNum) => (
              <div key={`${pageNum}-${rotation}`} data-pdf-page={pageNum}>
                <PdfPageCanvas
                  pdfDoc={pdfDoc}
                  pageNum={pageNum}
                  scale={zoom}
                  rotation={rotation}
                  containerWidth={containerWidth}
                  fitWidth={fitWidth}
                />
              </div>
            ))
          ) : null}
        </div>
      </div>
    </div>
  );
};
