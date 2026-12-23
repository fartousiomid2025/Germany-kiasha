import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Film, Headphones, Mic, PenTool } from 'lucide-react';
import { HERO_IMAGE, LEVELS } from '../data/levels';
import { ALL_LESSONS, getLessonById } from '../data/lessons';
import { TRILINGUAL_DICTIONARY } from '../data/trilingualMap';
import { GALLERY_CLIPS } from '../data/galleryClips';
import { AppProgress, LevelId, LibraryItemMeta, TabId } from '../types';

interface HomeViewProps {
  progress: AppProgress;
  libraryItems: LibraryItemMeta[];
  onOpenLevel: (level: LevelId) => void;
  onOpenLesson: (lessonId: string) => void;
  onSelectTab: (tab: TabId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  libraryItems,
  onOpenLevel,
  onOpenLesson,
  onSelectTab,
}) => {
  const lastLesson = progress.lastLessonId ? getLessonById(progress.lastLessonId) : ALL_LESSONS[0];
  const completionPct = Math.round(
    (progress.completedLessonIds.length / Math.max(1, ALL_LESSONS.length)) * 100
  );

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section — Joyful Kids Storybook Split */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4 space-y-8">
            <div className="space-y-5">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                آموزش شاد و کاملاً آفلاین <span className="font-de font-semibold">Deutsch</span> و{' '}
                <span className="font-en font-semibold text-emerald-700 dark:text-emerald-400">English</span> به زبان فارسی · ویژه کودکان ۶ تا ۱۲ سال
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.24]">
                آلمانی و انگلیسی را هم‌زمان با کارتون، صوت و راهنمای فارسی یاد بگیرید
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {GALLERY_CLIPS.length} آیتم مصور با بازی تصویری زمان‌دار، تلفظ و تمرین میکروفون هر دو زبان، {ALL_LESSONS.length} درس دوزبانه، دیکشنری سه‌زبانه ({TRILINGUAL_DICTIONARY.length} کلمه) و PDF‌خوان آفلاین با پخش خودکار صوت.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('gallery')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Film className="h-4 w-4" />
                <span>تماشای گالری کارتون‌ها ({GALLERY_CLIPS.length})</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenLesson(lastLesson?.id ?? 'st-1')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>شروع دروس قدم‌به‌قدم</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-sky-100 to-amber-50 dark:from-slate-800 dark:to-slate-900">
              <img
                src={HERO_IMAGE}
                alt="شهر قصه‌های آلمان با بچه‌های شاد و اسب و گربه مهربان"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent flex items-end p-6">
                <div className="text-white space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm font-semibold">
                    <span className="font-de text-amber-200">🇩🇪 Das Pferd · die Katze</span>
                    <span className="text-white/50">|</span>
                    <span className="font-en text-emerald-200">🇬🇧 The horse · the cat</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium">
                    روی هر کلمه کلیک کنید تا ترجمه فارسی، آلمانی، انگلیسی و تلفظش باز شود!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-column Progress Summary Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-slate-200 dark:border-slate-800 py-6">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">گالری ویدیوی کارتون</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {GALLERY_CLIPS.length}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 mr-1.5">
                کلیپ + PDF
              </span>
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">پیشرفت دروس</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {progress.completedLessonIds.length} از {ALL_LESSONS.length}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 mr-2">
                ({completionPct}%)
              </span>
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">دیکشنری سه‌زبانه آفلاین</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {TRILINGUAL_DICTIONARY.length}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 mr-1.5">
                DE · FA · EN
              </span>
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">فایل‌های کتابخانه من</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {libraryItems.length}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 mr-1.5">
                PDF و صوت
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 5 Levels Editorial Grid */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              ۵ پله شاد برای یادگیری آلمانی و انگلیسی
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              در هر درس با یک دکمه بین حالت آلمانی (DE) و انگلیسی (EN) جابه‌جا شوید و هم‌زمان دو زبان را با توضیح فارسی بیاموزید.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('lessons')}
            className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
          >
            مشاهده فهرست کامل دروس
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEVELS.map((level) => {
            const levelLessons = ALL_LESSONS.filter((l) => l.level === level.id);
            const doneCount = levelLessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => onOpenLevel(level.id)}
                className="group text-right flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400 dark:hover:border-blue-600 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-amber-50 dark:bg-slate-800 relative">
                  <img
                    src={level.image}
                    alt={level.labelFa}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className={`font-semibold ${level.colorClass}`}>{level.labelFa}</span>
                      <span aria-hidden="true">·</span>
                      <span>گرامر {level.grammarTier}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{levelLessons.length} درس</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {level.titleFa}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {level.descriptionFa}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 tabular-nums">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      {doneCount} از {levelLessons.length} تکمیل‌شده
                    </span>
                    <span className="font-semibold text-blue-700 dark:text-blue-400 group-hover:translate-x-[-2px] transition-transform">
                      ورود به سطح
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* 6th slot: Quick Gallery & Quiz card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-sky-50/70 dark:bg-slate-900/60 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                ویژه بچه‌های کنجکاو
              </p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                گالری کارتون، آزمون بازی و کتابخانه من
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {GALLERY_CLIPS.length} آیتم تصویری با تلفظ آلمانی و انگلیسی و تمرین میکروفون، ۱۰۰ درس دوزبانه و بخش اختصاصی intro و interchange 1–3 آماده است.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onSelectTab('gallery')}
                className="w-full rounded-lg bg-blue-700 text-white px-4 py-2.5 text-sm font-medium hover:bg-blue-800 transition-colors cursor-pointer"
              >
                باز کردن گالری ({GALLERY_CLIPS.length} آیتم)
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('quiz')}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                آزمون و تمرین ۵ تا ۳۰ سوالی
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Four Skills Overview Band */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200 dark:border-slate-800 pt-12 space-y-8">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              تقویت همزمان ۴ مهارت با زبان ساده و کودکانه
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Mic className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">مکالمه و تلفظ</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                کلمات آلمانی و انگلیسی را بشنوید و با میکروفون تلفظ هر دو زبان را تمرین کنید.
              </p>
            </div>
            <div className="space-y-2">
              <Headphones className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">شنیدار و تکرار A–B</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                پخش با کنترل سرعت و تکرار بخش دلخواه (A–B) برای عادت کردن گوش به آلمانی و انگلیسی.
              </p>
            </div>
            <div className="space-y-2">
              <BookOpen className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">خواندن در PDF‌خوان مستقل</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                ذخیره خودکار آخرین صفحه، نشانک‌ها و یادداشت‌های فارسی در کنار پخش صوت ضمیمه.
              </p>
            </div>
            <div className="space-y-2">
              <PenTool className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">نوشتن و بازی تصویری</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                دکمه‌های آماده حروف آلمانی (ä, ö, ü, ß)، املای انگلیسی و بازی تطبیق تصویری زمان‌دار.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
