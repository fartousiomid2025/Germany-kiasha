/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LessonsView } from './components/LessonsView';
import { GalleryView } from './components/GalleryView';
import { DictionaryView } from './components/DictionaryView';
import { QuizView } from './components/QuizView';
import { LibraryView } from './components/LibraryView';
import { OfflineModal } from './components/OfflineModal';
import { ClickTranslatePopover } from './components/ClickTranslatePopover';
import { getLessonById, getLessonsByLevel } from './data/lessons';
import { AppProgress, CourseTrackId, LevelId, LibraryItemMeta, QuizAttempt, TabId } from './types';
import {
  listLibraryMeta,
  loadProgress,
  loadTheme,
  saveProgress,
  saveTheme,
} from './utils/storage';
import { useOnlineStatus } from './utils/usePWAInstall';

const DICT_TOGGLE_KEY = 'kiasha_global_dict_enabled';
const WATCHED_CLIPS_KEY = 'kiasha_watched_gallery_clips';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | CourseTrackId>('starter');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('st-1');
  const [quizInitialLessonId, setQuizInitialLessonId] = useState<string | null>(null);
  const [libraryInitialTarget, setLibraryInitialTarget] = useState<LevelId | CourseTrackId | undefined>(undefined);
  const [offlineOpen, setOfflineOpen] = useState(false);

  const [dictEnabled, setDictEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(DICT_TOGGLE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [watchedClipIds, setWatchedClipIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WATCHED_CLIPS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [libraryItems, setLibraryItems] = useState<LibraryItemMeta[]>([]);
  const isOnline = useOnlineStatus();

  const refreshLibrary = useCallback(async () => {
    const meta = await listLibraryMeta();
    setLibraryItems(meta);
  }, []);

  useEffect(() => {
    refreshLibrary();
  }, [refreshLibrary]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(DICT_TOGGLE_KEY, String(dictEnabled));
    } catch {
      // ignore
    }
  }, [dictEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_CLIPS_KEY, JSON.stringify(watchedClipIds));
    } catch {
      // ignore
    }
  }, [watchedClipIds]);

  const handleOpenLevel = (level: LevelId) => {
    setSelectedLevel(level);
    const first = getLessonsByLevel(level)[0];
    if (first) {
      setSelectedLessonId(first.id);
      setProgress((p) => ({ ...p, lastLessonId: first.id }));
    }
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    const found = getLessonById(lessonId);
    if (found) {
      setSelectedLevel(found.level);
      setSelectedLessonId(found.id);
      setProgress((p) => ({ ...p, lastLessonId: found.id }));
    }
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompleteLesson = (lessonId: string) => {
    setProgress((p) => {
      const exists = p.completedLessonIds.includes(lessonId);
      return {
        ...p,
        completedLessonIds: exists
          ? p.completedLessonIds.filter((id) => id !== lessonId)
          : [...p.completedLessonIds, lessonId],
      };
    });
  };

  const handleToggleFavoriteWord = (wordId: string) => {
    setProgress((p) => {
      const exists = p.favoriteWordIds.includes(wordId);
      return {
        ...p,
        favoriteWordIds: exists
          ? p.favoriteWordIds.filter((id) => id !== wordId)
          : [...p.favoriteWordIds, wordId],
      };
    });
  };

  const handleToggleMasteredWord = (wordId: string) => {
    setProgress((p) => {
      const exists = p.masteredWordIds.includes(wordId);
      return {
        ...p,
        masteredWordIds: exists
          ? p.masteredWordIds.filter((id) => id !== wordId)
          : [...p.masteredWordIds, wordId],
      };
    });
  };

  const handleMarkClipWatched = (clipId: string) => {
    setWatchedClipIds((prev) => (prev.includes(clipId) ? prev : [...prev, clipId]));
  };

  const handleStartLessonQuiz = (lessonId: string) => {
    setQuizInitialLessonId(lessonId);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveQuizAttempt = (attempt: QuizAttempt) => {
    setProgress((p) => ({
      ...p,
      quizHistory: [attempt, ...p.quizHistory].slice(0, 40),
    }));
  };

  const handleSelectTab = (tab: TabId) => {
    if (tab !== 'quiz') setQuizInitialLessonId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#0D1117] text-[#111827] dark:text-[#F3F4F6]">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenOffline={() => setOfflineOpen(true)}
        dictEnabled={dictEnabled}
        onToggleDict={() => setDictEnabled((d) => !d)}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            progress={progress}
            libraryItems={libraryItems}
            onOpenLevel={handleOpenLevel}
            onOpenLesson={handleOpenLesson}
            onSelectTab={handleSelectTab}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            selectedLevel={selectedLevel}
            selectedLessonId={selectedLessonId}
            progress={progress}
            libraryItems={libraryItems}
            onSelectLevel={setSelectedLevel}
            onSelectLesson={(id) => {
              setSelectedLessonId(id);
              setProgress((p) => ({ ...p, lastLessonId: id }));
            }}
            onToggleComplete={handleToggleCompleteLesson}
            onToggleFavoriteWord={handleToggleFavoriteWord}
            onStartLessonQuiz={handleStartLessonQuiz}
            onGoToLibrary={(target) => {
              setLibraryInitialTarget(target);
              handleSelectTab('library');
            }}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryView
            watchedClipIds={watchedClipIds}
            onMarkWatched={handleMarkClipWatched}
          />
        )}

        {activeTab === 'dictionary' && (
          <DictionaryView
            favoriteWordIds={progress.favoriteWordIds}
            masteredWordIds={progress.masteredWordIds}
            onToggleFavorite={handleToggleFavoriteWord}
            onToggleMastered={handleToggleMasteredWord}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            initialLessonId={quizInitialLessonId}
            progress={progress}
            onSaveAttempt={handleSaveQuizAttempt}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            items={libraryItems}
            initialTarget={libraryInitialTarget}
            onRefresh={refreshLibrary}
            onJumpToLesson={(level, lessonId) => {
              setSelectedLevel(level);
              setSelectedLessonId(lessonId);
              setActiveTab('lessons');
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1117] py-6 mt-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            کیاشا <span className="font-de font-semibold text-blue-700 dark:text-blue-400">DE</span> /{' '}
            <span className="font-en font-semibold text-emerald-700 dark:text-emerald-400">EN</span> — آموزش شاد و آفلاین زبان آلمانی و انگلیسی به زبان فارسی
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setOfflineOpen(true)}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              تنظیمات آفلاین و دانلود HTML
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
            </button>
          </div>
        </div>
      </footer>

      <ClickTranslatePopover
        enabled={dictEnabled}
        favoriteWordIds={progress.favoriteWordIds}
        onToggleFavorite={handleToggleFavoriteWord}
      />

      <OfflineModal
        open={offlineOpen}
        onClose={() => setOfflineOpen(false)}
        progress={progress}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onMarkOfflineReady={() =>
          setProgress((p) => ({ ...p, offlineCachedAt: Date.now() }))
        }
        onImportProgress={(imported) => setProgress(imported)}
      />

      {!isOnline && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg">
          <WifiOff className="h-3.5 w-3.5" />
          <span>حالت آفلاین فعال است</span>
        </div>
      )}
    </div>
  );
}
