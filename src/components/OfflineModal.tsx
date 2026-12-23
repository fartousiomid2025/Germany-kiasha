import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileCode,
  Moon,
  Save,
  Sun,
  Upload,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { HERO_IMAGE, LEVELS } from '../data/levels';
import { AppProgress } from '../types';
import { estimateStorageUsage, formatBytes } from '../utils/storage';
import { downloadStandaloneHtml, exportProgressJson } from '../utils/standaloneExporter';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

interface OfflineModalProps {
  open: boolean;
  onClose: () => void;
  progress: AppProgress;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onMarkOfflineReady: () => void;
  onImportProgress: (progress: AppProgress) => void;
}

export const OfflineModal: React.FC<OfflineModalProps> = ({
  open,
  onClose,
  progress,
  theme,
  onToggleTheme,
  onMarkOfflineReady,
  onImportProgress,
}) => {
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [caching, setCaching] = useState(false);
  const [cachePct, setCachePct] = useState(0);
  const [storageInfo, setStorageInfo] = useState<{ usedBytes: number; quotaBytes: number } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      estimateStorageUsage().then(setStorageInfo);
      setNotice(null);
    }
  }, [open]);

  if (!open) return null;

  const handleDownloadOfflinePack = async () => {
    setCaching(true);
    setCachePct(10);
    setNotice(null);
    try {
      const urls = [
        '/',
        '/icon.svg',
        '/pwa-192x192.png',
        '/pwa-512x512.png',
        HERO_IMAGE,
        ...LEVELS.map((l) => l.image),
      ];
      const cache = 'caches' in window ? await caches.open('kiasha-offline-pack-v1') : null;
      for (let i = 0; i < urls.length; i++) {
        try {
          const res = await fetch(urls[i]);
          if (cache && res.ok) {
            await cache.put(urls[i], res.clone());
          }
        } catch {
          // ignore individual offline fetch errors
        }
        setCachePct(Math.round(((i + 1) / urls.length) * 100));
      }
      onMarkOfflineReady();
      setNotice('تمامی دروس، دیکشنری، فونت‌ها و تصاویر در حافظه دستگاه ذخیره شدند. از این پس بدون اینترنت قابل استفاده است.');
      estimateStorageUsage().then(setStorageInfo);
    } finally {
      setCaching(false);
    }
  };

  const handleImportJson = async (file: File | null) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const next = parsed.progress ?? parsed;
      if (Array.isArray(next.completedLessonIds) && Array.isArray(next.favoriteWordIds)) {
        onImportProgress(next);
        setNotice('پشتیبان پیشرفت و علاقه‌مندی‌ها با موفقیت بازیابی شد.');
      } else {
        setNotice('ساختار فایل پشتیبان معتبر نیست.');
      }
    } catch {
      setNotice('خطا در خواندن فایل پشتیبان.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              مرکز آفلاین، نصب و پشتیبان‌گیری
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              مدیریت دانلود اولیه، نصب اپلیکیشن روی دستگاه و خروجی تک‌فایل HTML
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Connection & Theme Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
          <div className="flex items-center gap-2.5 text-sm">
            {isOnline ? (
              <Wifi className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <WifiOff className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            )}
            <span className="font-medium text-slate-800 dark:text-slate-100">
              {isOnline ? 'متصل به اینترنت — آماده دانلود بسته آفلاین' : 'حالت آفلاین — تمام اطلاعات از حافظه محلی اجرا می‌شوند'}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span>{theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}</span>
          </button>
        </div>

        {/* Step 1: Offline Resource Cache */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              ذخیره‌سازی کامل منابع برای استفاده بدون اینترنت
            </h3>
            {progress.offlineCachedAt && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                آماده آفلاین
              </span>
            )}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            فونت‌های فارسی و آلمانی، تمام ۲۰ درس، دیکشنری کامل و تصاویر در دستگاه شما ذخیره می‌شوند تا پس از اولین بار هیچ نیازی به اینترنت نداشته باشید.
          </p>
          {caching && (
            <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-blue-700 transition-all" style={{ width: `${cachePct}%` }} />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={caching}
              onClick={handleDownloadOfflinePack}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{caching ? `در حال دانلود (${cachePct}%)...` : 'دانلود و ذخیره بسته آفلاین'}</span>
            </button>
            {storageInfo && storageInfo.usedBytes > 0 && (
              <span className="text-xs text-slate-500 tabular-nums">
                فضای استفاده‌شده: {formatBytes(storageInfo.usedBytes)}
              </span>
            )}
          </div>
        </div>

        {/* Step 2: PWA Install */}
        {!isInstalled && (isInstallable || isIOS) && (
          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              نصب مستقیم «کیاشا Germany» روی گوشی یا دسکتاپ
            </h3>
            {isInstallable ? (
              <button
                type="button"
                onClick={install}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-sm font-medium cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>نصب برنامه روی دستگاه</span>
              </button>
            ) : (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                در آیفون/آیپد (Safari): دکمه <strong>Share</strong> را بزنید و گزینه <strong>Add to Home Screen</strong> را انتخاب کنید.
              </p>
            )}
          </div>
        )}

        {/* Step 3: Standalone Single-File Offline HTML Export */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            دانلود فایل مستقل HTML آفلاین
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            یک فایل تکی HTML شامل تمام ۲۰ درس، مکالمات، دیکشنری کامل و تلفظ صوتی که می‌توانید روی کامپیوتر، فلش یا موبایل بدون اینترنت اجرا کنید.
          </p>
          <button
            type="button"
            onClick={() => {
              downloadStandaloneHtml();
              setNotice('فایل مستقل Kiasha-Germany-Offline.html دانلود شد.');
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <FileCode className="h-4 w-4" />
            <span>دانلود نسخه تک‌فایل HTML</span>
          </button>
        </div>

        {/* Step 4: Backup / Restore Progress */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            پشتیبان‌گیری از پیشرفت و علاقه‌مندی‌ها
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => exportProgressJson(progress)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>دانلود پشتیبان (JSON)</span>
            </button>
            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>بازیابی از فایل</span>
              <input
                type="file"
                accept=".json,application/json"
                className="sr-only"
                onChange={(e) => handleImportJson(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        </div>

        {notice && (
          <div className="rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 p-3 text-xs sm:text-sm text-blue-900 dark:text-blue-200">
            {notice}
          </div>
        )}
      </div>
    </div>
  );
};
