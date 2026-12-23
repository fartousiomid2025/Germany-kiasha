import { CourseTrackId } from '../types';

export interface CourseTrackInfo {
  id: CourseTrackId;
  label: string;
  descriptionFa: string;
  defaultUnits: number;
}

export const COURSE_TRACKS: CourseTrackInfo[] = [
  {
    id: 'intro',
    label: 'intro',
    descriptionFa: 'مجموعه ۱۶ درس مقدماتی (PDF و صوت خودکار متصل به هر درس)',
    defaultUnits: 16,
  },
  {
    id: 'interchange-1',
    label: 'interchange 1',
    descriptionFa: 'سطح اول مجموعه Interchange (فایل‌های PDF و صوت مرتبط)',
    defaultUnits: 16,
  },
  {
    id: 'interchange-2',
    label: 'interchange 2',
    descriptionFa: 'سطح دوم مجموعه Interchange (فایل‌های PDF و صوت مرتبط)',
    defaultUnits: 16,
  },
  {
    id: 'interchange-3',
    label: 'interchange 3',
    descriptionFa: 'سطح سوم مجموعه Interchange (فایل‌های PDF و صوت مرتبط)',
    defaultUnits: 16,
  },
];

export function isCourseTrackId(value: string): value is CourseTrackId {
  return (
    value === 'intro' ||
    value === 'interchange-1' ||
    value === 'interchange-2' ||
    value === 'interchange-3'
  );
}

export function getCourseTrackLabel(id: CourseTrackId): string {
  return COURSE_TRACKS.find((t) => t.id === id)?.label ?? id;
}

function toAsciiDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export interface ParsedFilenameInfo {
  detectedTrack?: CourseTrackId;
  unitNumber?: number;
  trackOrder: number;
}

// Smartly parses unit/lesson number and track order from PDF & MP3 filenames
// Examples handled:
//   "Unit 01.pdf", "Intro_Lesson_2.pdf", "درس 3.pdf", "01.pdf"
//   "CD1_Unit05_Track03.mp3", "01-02_Hello.mp3", "U12_04.mp3", "track_15.mp3"
export function parseUnitAndTrackFromFilename(fileName: string): ParsedFilenameInfo {
  const base = toAsciiDigits(fileName.replace(/\.[^/.]+$/, '')).toLowerCase();

  let detectedTrack: CourseTrackId | undefined;
  if (/interchange[\s_-]*3|\bic[\s_-]*3\b|\binter[\s_-]*3\b/.test(base)) {
    detectedTrack = 'interchange-3';
  } else if (/interchange[\s_-]*2|\bic[\s_-]*2\b|\binter[\s_-]*2\b/.test(base)) {
    detectedTrack = 'interchange-2';
  } else if (/interchange[\s_-]*1|\bic[\s_-]*1\b|\binter[\s_-]*1\b/.test(base)) {
    detectedTrack = 'interchange-1';
  } else if (/\bintro\b/.test(base)) {
    detectedTrack = 'intro';
  }

  let unitNumber: number | undefined;
  let trackOrder = 1;

  // 1. Explicit Unit / Lesson / Dars pattern
  const unitMatch = base.match(/(?:unit|lesson|درس|dars|ch|chapter|u|l)[\s_.-]*0*(\d{1,2})\b/i);
  if (unitMatch) {
    const n = Number(unitMatch[1]);
    if (n >= 1 && n <= 99) unitNumber = n;
  }

  // 2. Pair pattern like "01-03" or "02_05" (first = unit, second = track)
  if (unitNumber === undefined) {
    const pairMatch = base.match(/(?:^|[\s_-])0*(\d{1,2})[\s_.-]+0*(\d{1,3})\b/);
    if (pairMatch) {
      const a = Number(pairMatch[1]);
      const b = Number(pairMatch[2]);
      if (a >= 1 && a <= 30) {
        unitNumber = a;
        trackOrder = b;
      }
    }
  }

  // 3. Explicit Track / CD track number
  const trackMatch = base.match(/(?:track|trk|audio|صوت|t)[\s_.-]*0*(\d{1,3})\b/i);
  if (trackMatch) {
    trackOrder = Number(trackMatch[1]);
  }

  // 4. Leading number fallback e.g. "04.pdf", "12 hello.mp3"
  if (unitNumber === undefined) {
    const leadMatch = base.match(/^[\s_.-]*0*(\d{1,2})(?:\b|[_.\s-])/);
    if (leadMatch) {
      const n = Number(leadMatch[1]);
      if (n >= 1 && n <= 30) unitNumber = n;
    }
  }

  // 5. Any standalone number 1..16 if still unmatched
  if (unitNumber === undefined) {
    const anyNum = base.match(/(?:^|[^\d])0*(\d{1,2})(?:[^\d]|$)/);
    if (anyNum) {
      const n = Number(anyNum[1]);
      if (n >= 1 && n <= 16) unitNumber = n;
    }
  }

  // Fallback track order from last number in filename so sorting stays natural
  if (trackOrder === 1) {
    const allNums = base.match(/\d+/g);
    if (allNums && allNums.length > 0) {
      trackOrder = Number(allNums[allNums.length - 1]);
    }
  }

  return { detectedTrack, unitNumber, trackOrder };
}

export function normalizeBaseName(fileName: string): string {
  const onlyName = fileName.split('/').pop() ?? fileName;
  return toAsciiDigits(onlyName.replace(/\.[^/.]+$/, ''))
    .toLowerCase()
    .replace(/[\s_.-]+/g, ' ')
    .trim();
}

export function findLinkedAudiosForPdf<
  T extends {
    kind: 'pdf' | 'audio';
    level: string;
    lessonId?: string;
    unitNumber?: number;
    trackOrder?: number;
    linkedBatchId?: string;
    linkedBaseName?: string;
    fileName: string;
  }
>(pdf: T, allItems: T[]): T[] {
  const pdfBase = pdf.linkedBaseName || normalizeBaseName(pdf.fileName);
  const candidates = allItems.filter((item) => item.kind === 'audio');

  const sortAudios = (list: T[]) =>
    [...list].sort((a, b) => {
      const oa = a.trackOrder ?? 1;
      const ob = b.trackOrder ?? 1;
      if (oa !== ob) return oa - ob;
      return a.fileName.localeCompare(b.fileName);
    });

  // 1. Exact stem/base name match within same level/track
  const exactStem = candidates.filter((a) => {
    if (a.level !== pdf.level) return false;
    const ab = a.linkedBaseName || normalizeBaseName(a.fileName);
    return Boolean(pdfBase) && ab === pdfBase;
  });
  if (exactStem.length > 0) return sortAudios(exactStem);

  // 2. Course track unit match
  if (isCourseTrackId(pdf.level) && pdf.unitNumber !== undefined) {
    const unitMatches = candidates.filter(
      (a) => a.level === pdf.level && (a.unitNumber ?? 1) === (pdf.unitNumber ?? 1)
    );
    if (unitMatches.length > 0) return sortAudios(unitMatches);
  }

  // 3. Regular lesson link match
  if (pdf.lessonId) {
    const lessonMatches = candidates.filter((a) => a.lessonId === pdf.lessonId);
    if (lessonMatches.length > 0) return sortAudios(lessonMatches);
  }

  // 4. Same batch upload match
  if (pdf.linkedBatchId) {
    const batchMatches = candidates.filter(
      (a) => a.linkedBatchId === pdf.linkedBatchId && a.level === pdf.level
    );
    if (batchMatches.length > 0) return sortAudios(batchMatches);
  }

  return [];
}

