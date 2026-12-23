import React, { useEffect, useMemo, useState } from 'react';
import { Download, Eye, FileText, Loader2, Upload } from 'lucide-react';
import { Lesson, LibraryItemMeta } from '../types';
import { findLinkedAudiosForPdf } from '../utils/courseTracks';
import { downloadLessonPdf, generateLessonPdfBlob } from '../utils/pdfGenerator';
import { formatBytes, getLibraryItem } from '../utils/storage';
import { StandalonePdfReader } from './StandalonePdfReader';

interface LessonPdfViewerProps {
  lesson: Lesson;
  customPdfs: LibraryItemMeta[];
  customAudios?: LibraryItemMeta[];
  onGoToLibrary: () => void;
}

export const LessonPdfViewer: React.FC<LessonPdfViewerProps> = ({
  lesson,
  customPdfs,
  customAudios = [],
  onGoToLibrary,
}) => {
  const [generating, setGenerating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');
  const [previewSize, setPreviewSize] = useState<number | undefined>(undefined);
  const [activeCustomPdf, setActiveCustomPdf] = useState<LibraryItemMeta | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setPreviewBlob(null);
    setPreviewTitle('');
    setPreviewSize(undefined);
    setActiveCustomPdf(null);
    setErrorMsg(null);
  }, [lesson.id]);

  // Match attached audio files automatically to whichever custom PDF is open
  const linkedAudios = useMemo(() => {
    if (!activeCustomPdf) return [];
    const pool = [...customPdfs, ...customAudios];
    const matched = findLinkedAudiosForPdf(activeCustomPdf, pool);
    return matched.length > 0 ? matched : customAudios;
  }, [activeCustomPdf, customPdfs, customAudios]);

  const handlePreviewBuiltIn = async () => {
    setGenerating(true);
    setErrorMsg(null);
    try {
      const blob = await generateLessonPdfBlob(lesson);
      setActiveCustomPdf(null);
      setPreviewBlob(blob);
      setPreviewSize(blob.size);
      setPreviewTitle(`جزوه درس ${lesson.order}: ${lesson.titleFa}`);
    } catch {
      setErrorMsg('امکان ساخت پیش‌نمایش PDF وجود نداشت. لطفاً از دکمه دانلود استفاده کنید.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadBuiltIn = async () => {
    setDownloading(true);
    setErrorMsg(null);
    try {
      await downloadLessonPdf(lesson);
    } catch {
      setErrorMsg('خطا در تولید فایل PDF. لطفاً مجدد تلاش کنید.');
    } finally {
      setDownloading(false);
    }
  };

  const handleOpenCustomPdf = async (meta: LibraryItemMeta) => {
    setGenerating(true);
    setErrorMsg(null);
    try {
      const item = await getLibraryItem(meta.id);
      if (item && item.blob) {
        setActiveCustomPdf(meta);
        setPreviewBlob(item.blob);
        setPreviewSize(meta.sizeBytes);
        setPreviewTitle(meta.title);
      }
    } catch {
      setErrorMsg('خطا در باز کردن فایل PDF کتابخانه.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Built-in Generated Offline PDF Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                جزوه رسمی PDF — درس {lesson.order}: {lesson.titleFa}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                شامل تمام واژگان با آرتیکل و تلفظ فارسی، جداول گرامر، مکالمه، متن خواندن و تمرین نوشتن با پاسخ نمونه. داخل PDF‌خوان مستقل برنامه باز می‌شود.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePreviewBuiltIn}
              disabled={generating}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
              <span>باز کردن در PDF‌خوان</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadBuiltIn}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              <span>دانلود جزوه PDF</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="text-sm text-red-700 dark:text-red-400">{errorMsg}</p>
        )}
      </div>

      {/* Custom Library PDFs attached to this lesson/level */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              فایل‌های PDF بارگذاری‌شده شما ({customPdfs.length})
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              اگر برای هر PDF فایل صوتی هم ضمیمه کرده باشید، هنگام باز شدن PDF به‌صورت خودکار پخش می‌شود.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToLibrary}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>بارگذاری گروهی در کتابخانه</span>
          </button>
        </div>

        {customPdfs.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            هنوز فایل PDF شخصی به این درس یا سطح متصل نشده است.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {customPdfs.map((pdf) => {
              const matchedCount = findLinkedAudiosForPdf(pdf, [...customPdfs, ...customAudios]).length;
              return (
                <div key={pdf.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{pdf.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {pdf.fileName} <span aria-hidden="true">·</span> {formatBytes(pdf.sizeBytes)}
                      {matchedCount > 0 && (
                        <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                          {' '}· متصل به {matchedCount} صوت خودکار
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenCustomPdf(pdf)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>باز کردن در PDF‌خوان</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Standalone Built-in PDF Reader */}
      {previewBlob && (
        <StandalonePdfReader
          title={previewTitle}
          storageKey={activeCustomPdf ? `lib:${activeCustomPdf.id}` : `builtin:${lesson.id}`}
          blob={previewBlob}
          fileSizeBytes={previewSize}
          linkedAudios={linkedAudios}
          autoPlayAudio={Boolean(activeCustomPdf)}
          onClose={() => {
            setPreviewBlob(null);
            setActiveCustomPdf(null);
          }}
        />
      )}
    </div>
  );
};
