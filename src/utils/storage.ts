import { AppProgress, LibraryItem, LibraryItemMeta } from '../types';

const DB_NAME = 'kiasha_germany_offline_db';
const DB_VERSION = 1;
const STORE_LIBRARY = 'library_files';
const PROGRESS_KEY = 'kiasha_germany_progress_v1';
const THEME_KEY = 'kiasha_germany_theme_v1';

export const DEFAULT_PROGRESS: AppProgress = {
  completedLessonIds: [],
  favoriteWordIds: [],
  masteredWordIds: [],
  quizHistory: [],
};

// LocalStorage helpers for lightweight progress & preferences
export function loadProgress(): AppProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      favoriteWordIds: Array.isArray(parsed.favoriteWordIds) ? parsed.favoriteWordIds : [],
      masteredWordIds: Array.isArray(parsed.masteredWordIds) ? parsed.masteredWordIds : [],
      lastLessonId: parsed.lastLessonId,
      offlineCachedAt: parsed.offlineCachedAt,
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const val = localStorage.getItem(THEME_KEY);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

// IndexedDB for persistent offline PDF & Audio storage
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB در این مرورگر پشتیبانی نمی‌شود.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_LIBRARY)) {
        const store = db.createObjectStore(STORE_LIBRARY, { keyPath: 'id' });
        store.createIndex('level', 'level', { unique: false });
        store.createIndex('lessonId', 'lessonId', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('خطا در باز کردن حافظه آفلاین'));
  });
}

export async function addLibraryItem(item: LibraryItem): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_LIBRARY, 'readwrite');
    tx.objectStore(STORE_LIBRARY).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('خطا در ذخیره فایل'));
  });
}

export async function listLibraryMeta(): Promise<LibraryItemMeta[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_LIBRARY, 'readonly');
      const req = tx.objectStore(STORE_LIBRARY).getAll();
      req.onsuccess = () => {
        const rows = (req.result as LibraryItem[]) || [];
        const meta: LibraryItemMeta[] = rows
          .map(({ blob: _blob, ...rest }) => rest)
          .sort((a, b) => b.createdAt - a.createdAt);
        resolve(meta);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getLibraryItem(id: string): Promise<LibraryItem | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_LIBRARY, 'readonly');
      const req = tx.objectStore(STORE_LIBRARY).get(id);
      req.onsuccess = () => resolve((req.result as LibraryItem) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function updateLibraryMeta(
  id: string,
  patch: Partial<Pick<LibraryItem, 'title' | 'level' | 'lessonId' | 'unitNumber' | 'trackOrder' | 'notes'>>
): Promise<void> {
  const existing = await getLibraryItem(id);
  if (!existing) return;
  const updated: LibraryItem = { ...existing, ...patch };
  await addLibraryItem(updated);
}

export async function deleteLibraryItem(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_LIBRARY, 'readwrite');
    tx.objectStore(STORE_LIBRARY).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function estimateStorageUsage(): Promise<{ usedBytes: number; quotaBytes: number }> {
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      return {
        usedBytes: est.usage ?? 0,
        quotaBytes: est.quota ?? 0,
      };
    }
  } catch {
    // ignore
  }
  return { usedBytes: 0, quotaBytes: 0 };
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
