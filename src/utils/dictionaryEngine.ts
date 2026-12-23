import { TRILINGUAL_DICTIONARY } from '../data/trilingualMap';
import { VocabItem } from '../types';

export function normalizeGerman(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/^(der|die|das|ein|eine|einen|einem|einer|den|dem|des)\s+/i, '')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[.,!?;:"„“()[\]]/g, '');
}

export function normalizePersian(input: string): string {
  return input
    .trim()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .replace(/‌/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[.,!؟؛:«»()]/g, '')
    .toLowerCase();
}

export type DictDirection = 'all' | 'de-fa' | 'fa-de' | 'fa-en' | 'en-fa';

export function searchDictionary(
  query: string,
  direction: DictDirection = 'all',
  levelFilter: string = 'all'
): VocabItem[] {
  const pool =
    levelFilter === 'all'
      ? TRILINGUAL_DICTIONARY
      : TRILINGUAL_DICTIONARY.filter((item) => item.level === levelFilter);

  const trimmed = query.trim();
  if (!trimmed) return pool;

  const qDeRaw = trimmed.toLowerCase().replace(/^(der|die|das)\s+/i, '');
  const qDeNorm = normalizeGerman(trimmed);
  const qFaNorm = normalizePersian(trimmed);
  const qEnRaw = trimmed.toLowerCase();

  const scored: { item: VocabItem; score: number }[] = [];

  for (const item of pool) {
    let score = 0;
    const itemDeRaw = item.de.toLowerCase();
    const itemDeNorm = normalizeGerman(item.de);
    const itemFullDe = `${item.article ? item.article + ' ' : ''}${item.de}`.toLowerCase();
    const itemFaNorm = normalizePersian(item.fa);
    const itemEnRaw = (item.en ?? '').toLowerCase();
    const itemPhoneticNorm = normalizePersian(item.phonetic);

    if (direction === 'all' || direction === 'de-fa') {
      if (itemDeRaw === qDeRaw || itemFullDe === trimmed.toLowerCase()) score = Math.max(score, 100);
      else if (itemDeNorm === qDeNorm) score = Math.max(score, 95);
      else if (itemDeRaw.startsWith(qDeRaw) || itemDeNorm.startsWith(qDeNorm)) score = Math.max(score, 80);
      else if (itemDeRaw.includes(qDeRaw) || itemDeNorm.includes(qDeNorm)) score = Math.max(score, 60);
      else if (item.examples.some((ex) => ex.de.toLowerCase().includes(qDeRaw))) score = Math.max(score, 30);
    }

    if (direction === 'all' || direction === 'fa-de' || direction === 'fa-en') {
      if (itemFaNorm === qFaNorm) score = Math.max(score, 100);
      else if (itemFaNorm.startsWith(qFaNorm)) score = Math.max(score, 84);
      else if (itemFaNorm.includes(qFaNorm)) score = Math.max(score, 68);
      else if (itemPhoneticNorm.includes(qFaNorm)) score = Math.max(score, 40);
      else if (item.examples.some((ex) => normalizePersian(ex.fa).includes(qFaNorm))) score = Math.max(score, 28);
    }

    if (direction === 'all' || direction === 'en-fa' || direction === 'fa-en') {
      if (itemEnRaw && itemEnRaw === qEnRaw) score = Math.max(score, 98);
      else if (itemEnRaw && itemEnRaw.split(/[\/,\s]+/).includes(qEnRaw)) score = Math.max(score, 90);
      else if (itemEnRaw && itemEnRaw.startsWith(qEnRaw)) score = Math.max(score, 76);
      else if (itemEnRaw && itemEnRaw.includes(qEnRaw)) score = Math.max(score, 58);
    }

    if (score > 0) scored.push({ item, score });
  }

  return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
}

// Smart lookup for a clicked word anywhere in the app (German, Persian, or English!)
export function lookupToken(token: string): VocabItem | null {
  const clean = token.replace(/[.,!?;:"„“'()[\]{}–—…«»؟،]/g, '').trim();
  if (!clean || clean.length < 2) return null;

  const lower = clean.toLowerCase();
  const norm = normalizeGerman(clean);
  const pNorm = normalizePersian(clean);

  // 1. Direct German / English exact match
  const exact = TRILINGUAL_DICTIONARY.find(
    (e) =>
      e.de.toLowerCase() === lower ||
      normalizeGerman(e.de) === norm ||
      (e.plural && e.plural.replace(/^die\s+/i, '').toLowerCase() === lower) ||
      (e.en && e.en.toLowerCase() === lower) ||
      (e.en && e.en.toLowerCase().split(/[/,]\s*/).includes(lower))
  );
  if (exact) return exact;

  // 2. Persian exact or token match
  if (/[\u0600-\u06FF]/.test(clean)) {
    const faExact = TRILINGUAL_DICTIONARY.find((e) => normalizePersian(e.fa) === pNorm);
    if (faExact) return faExact;

    const faToken = TRILINGUAL_DICTIONARY.find((e) =>
      normalizePersian(e.fa)
        .split(/[/،,\s()]+/)
        .filter(Boolean)
        .includes(pNorm)
    );
    if (faToken) return faToken;

    const faPartial = TRILINGUAL_DICTIONARY.find(
      (e) => pNorm.length >= 3 && normalizePersian(e.fa).includes(pNorm)
    );
    if (faPartial) return faPartial;
  }

  // 3. Simple German inflection stemmer
  const suffixes = ['sten', 'ster', 'ern', 'est', 'end', 'ung', 'ten', 'te', 'st', 'en', 'er', 'es', 'em', 'e', 'n', 't', 's'];
  for (const s of suffixes) {
    if (lower.length > s.length + 2 && lower.endsWith(s)) {
      const stem = lower.slice(0, -s.length);
      const match = TRILINGUAL_DICTIONARY.find((e) => {
        const d = e.de.toLowerCase();
        return d === stem || d === stem + 'en' || d === stem + 'e' || d === stem + 'n';
      });
      if (match) return match;
    }
  }

  return null;
}

export interface TextTokenAnalysis {
  raw: string;
  clean: string;
  match: VocabItem | null;
  isPunctuation: boolean;
}

export interface TextAnalysisResult {
  original: string;
  language: 'de' | 'fa';
  tokens: TextTokenAnalysis[];
  matchedEntries: VocabItem[];
  grammarNotesFa: string[];
  estimatedGlossFa: string;
}

const PHRASE_MAP: [RegExp, string][] = [
  [/guten morgen/gi, 'صبح بخیر'],
  [/guten tag/gi, 'روز بخیر'],
  [/guten abend/gi, 'عصر بخیر'],
  [/gute nacht/gi, 'شب بخیر'],
  [/auf wiedersehen/gi, 'خداحافظ'],
  [/wie geht es ihnen/gi, 'حال شما چطور است'],
  [/wie geht es dir/gi, 'حالت چطور است'],
  [/ich komme aus dem iran/gi, 'من اهل ایران هستم'],
  [/ich wohne in/gi, 'من زندگی می‌کنم در'],
  [/ich heiße/gi, 'نام من است'],
  [/ich möchte/gi, 'من می‌خواهم / میل دارم'],
  [/ich habe keine zeit/gi, 'من وقت ندارم'],
  [/kein problem/gi, 'مشکلی نیست'],
  [/vielen dank/gi, 'بسیار سپاسگزارم'],
  [/entschuldigung/gi, 'ببخشید'],
  [/meiner meinung nach/gi, 'به نظر من'],
  [/es gibt/gi, 'وجود دارد'],
  [/wie spät ist es/gi, 'ساعت چند است'],
];

export function analyzeText(input: string): TextAnalysisResult {
  const original = input.trim();
  const hasPersian = /[\u0600-\u06FF]/.test(original);
  const language: 'de' | 'fa' = hasPersian ? 'fa' : 'de';

  const parts = original.split(/(\s+)/);
  const tokens: TextTokenAnalysis[] = [];
  const uniqueMap = new Map<string, VocabItem>();

  for (const part of parts) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      tokens.push({ raw: part, clean: '', match: null, isPunctuation: true });
      continue;
    }
    const clean = part.replace(/[.,!?;:"„“'()[\]{}–—…«»؟،]/g, '');
    const match = clean ? lookupToken(clean) : null;
    if (match && !uniqueMap.has(match.id)) {
      uniqueMap.set(match.id, match);
    }
    tokens.push({ raw: part, clean, match, isPunctuation: !clean });
  }

  let estimatedGlossFa = '';
  if (language === 'de') {
    let working = original;
    for (const [pattern, faReplacement] of PHRASE_MAP) {
      working = working.replace(pattern, faReplacement);
    }
    const glossParts = tokens
      .filter((t) => !t.isPunctuation)
      .map((t) => (t.match ? t.match.fa.split('/')[0].split('(')[0].trim() : t.clean));

    estimatedGlossFa =
      working !== original ? `${working}  —  (واژه‌به‌واژه: ${glossParts.join(' · ')})` : glossParts.join(' · ');
  } else {
    const matchedBoth = tokens
      .filter((t) => !t.isPunctuation && t.match)
      .map((t) => `${t.match!.article ? t.match!.article + ' ' : ''}${t.match!.de}${t.match!.en ? ` (${t.match!.en})` : ''}`);
    estimatedGlossFa = matchedBoth.length > 0 ? matchedBoth.join(' · ') : 'برای ترجمه دقیق‌تر، کلمه کلیدی را در جستجو وارد کنید.';
  }

  const grammarNotesFa: string[] = [];
  if (language === 'de') {
    const lower = original.toLowerCase();
    if (/\b(weil|dass|obwohl|wenn)\b/.test(lower)) {
      grammarNotesFa.push('جمله پیرو (Nebensatz): بعد از weil / dass / obwohl / wenn فعل به آخر جمله می‌رود.');
    }
    if (/\b(habe|hast|hat|haben|bin|bist|ist|sind)\b/.test(lower) && /\bge\w+(t|en)\b/.test(lower)) {
      grammarNotesFa.push('زمان گذشته (Perfekt) در متن دیده می‌شود.');
    }
    if (/\b(möchte|kann|muss|soll|darf|will|könnte|würde|hätte|wäre)\b/.test(lower)) {
      grammarNotesFa.push('فعل کمکی مودال (مثل می‌توانم، باید، می‌خواهم) در متن وجود دارد.');
    }
    if (grammarNotesFa.length === 0 && tokens.length > 0) {
      grammarNotesFa.push('روی هر کلمه رنگی بزنید تا معنی فارسی، انگلیسی و تلفظ آن باز شود.');
    }
  } else {
    grammarNotesFa.push('متن فارسی شناسایی شد — معادل آلمانی و انگلیسی کلمات در زیر نمایش داده شده‌اند.');
  }

  return {
    original,
    language,
    tokens,
    matchedEntries: Array.from(uniqueMap.values()),
    grammarNotesFa,
    estimatedGlossFa,
  };
}
