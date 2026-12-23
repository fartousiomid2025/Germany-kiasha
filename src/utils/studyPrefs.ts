const PDF_STATE_KEY = 'kiasha_pdf_study_state_v1';
const UNIT_NOTES_KEY = 'kiasha_unit_notes_v1';
const MATCH_BEST_KEY = 'kiasha_gallery_match_best_v1';

export interface PdfStudyState {
  lastPage?: number;
  bookmarks: number[];
  notes: string;
  updatedAt: number;
}

type PdfStateMap = Record<string, PdfStudyState>;
type UnitNotesMap = Record<string, string>;
type MatchBestMap = Record<string, number>;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function getPdfStudyState(pdfKey: string): PdfStudyState {
  const all = readJson<PdfStateMap>(PDF_STATE_KEY, {});
  const entry = all[pdfKey];
  return {
    lastPage: entry?.lastPage,
    bookmarks: Array.isArray(entry?.bookmarks) ? entry.bookmarks : [],
    notes: typeof entry?.notes === 'string' ? entry.notes : '',
    updatedAt: entry?.updatedAt ?? 0,
  };
}

export function savePdfLastPage(pdfKey: string, page: number): void {
  if (!pdfKey || page < 1) return;
  const all = readJson<PdfStateMap>(PDF_STATE_KEY, {});
  const prev = all[pdfKey] ?? { bookmarks: [], notes: '', updatedAt: 0 };
  all[pdfKey] = {
    ...prev,
    lastPage: page,
    updatedAt: Date.now(),
  };
  writeJson(PDF_STATE_KEY, all);
}

export function togglePdfBookmark(pdfKey: string, page: number): number[] {
  const all = readJson<PdfStateMap>(PDF_STATE_KEY, {});
  const prev = all[pdfKey] ?? { bookmarks: [], notes: '', updatedAt: 0 };
  const exists = prev.bookmarks.includes(page);
  const nextBookmarks = exists
    ? prev.bookmarks.filter((p) => p !== page)
    : [...prev.bookmarks, page].sort((a, b) => a - b);
  all[pdfKey] = {
    ...prev,
    bookmarks: nextBookmarks,
    updatedAt: Date.now(),
  };
  writeJson(PDF_STATE_KEY, all);
  return nextBookmarks;
}

export function savePdfNotes(pdfKey: string, notes: string): void {
  const all = readJson<PdfStateMap>(PDF_STATE_KEY, {});
  const prev = all[pdfKey] ?? { bookmarks: [], notes: '', updatedAt: 0 };
  all[pdfKey] = {
    ...prev,
    notes,
    updatedAt: Date.now(),
  };
  writeJson(PDF_STATE_KEY, all);
}

export function getUnitNote(unitKey: string): string {
  const all = readJson<UnitNotesMap>(UNIT_NOTES_KEY, {});
  return typeof all[unitKey] === 'string' ? all[unitKey] : '';
}

export function saveUnitNote(unitKey: string, note: string): void {
  const all = readJson<UnitNotesMap>(UNIT_NOTES_KEY, {});
  all[unitKey] = note;
  writeJson(UNIT_NOTES_KEY, all);
}

export function getMatchBestScore(modeKey: string): number {
  const all = readJson<MatchBestMap>(MATCH_BEST_KEY, {});
  return typeof all[modeKey] === 'number' ? all[modeKey] : 0;
}

export function saveMatchBestScore(modeKey: string, score: number): number {
  const all = readJson<MatchBestMap>(MATCH_BEST_KEY, {});
  const current = typeof all[modeKey] === 'number' ? all[modeKey] : 0;
  const best = Math.max(current, score);
  all[modeKey] = best;
  writeJson(MATCH_BEST_KEY, all);
  return best;
}
