import React, { useMemo, useState } from 'react';
import {
  AlignRight,
  BookOpen,
  Check,
  Heart,
  Layers,
  RotateCw,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { TRILINGUAL_DICTIONARY } from '../data/trilingualMap';
import { LEVELS } from '../data/levels';
import { VocabItem } from '../types';
import { DictDirection, analyzeText, searchDictionary } from '../utils/dictionaryEngine';
import {
  getPreferredPersianVoiceURI,
  listPersianVoices,
  setPreferredPersianVoiceURI,
  speakPersianReliable,
  speakText,
} from '../utils/speech';

interface DictionaryViewProps {
  favoriteWordIds: string[];
  masteredWordIds: string[];
  onToggleFavorite: (id: string) => void;
  onToggleMastered: (id: string) => void;
}

type DictMode = 'word' | 'text' | 'favorites';

const SAMPLE_TEXTS = [
  'Das Pferd läuft schnell über die Wiese. Hallo! Ich liebe Tiere und bunte Farben.',
  'Guten Tag! Ich komme aus dem Iran und lerne jeden Tag Deutsch, weil ich in Berlin arbeiten möchte.',
  'Der rote Apfel schmeckt sehr süß. Ich trinke Milch und esse Brot.',
];

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  favoriteWordIds,
  masteredWordIds,
  onToggleFavorite,
  onToggleMastered,
}) => {
  const [mode, setMode] = useState<DictMode>('word');
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<DictDirection>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [selectedWord, setSelectedWord] = useState<VocabItem | null>(TRILINGUAL_DICTIONARY[0]);

  // Text analysis state
  const [paragraph, setParagraph] = useState(SAMPLE_TEXTS[0]);
  const [clickedTokenWord, setClickedTokenWord] = useState<VocabItem | null>(null);
  const [faVoiceNotice, setFaVoiceNotice] = useState(false);
  const [faVoices, setFaVoices] = useState<SpeechSynthesisVoice[]>(() => listPersianVoices());
  const [selectedFaUri, setSelectedFaUri] = useState<string>(() => getPreferredPersianVoiceURI() ?? '');

  React.useEffect(() => {
    const syncVoices = () => setFaVoices(listPersianVoices());
    syncVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', syncVoices);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', syncVoices);
    }
  }, []);

  const playPersian = async (text: string) => {
    const clean = text.split('/')[0].split('(')[0].trim();
    const res = await speakPersianReliable(clean);
    setFaVoices(listPersianVoices());
    setFaVoiceNotice(res === 'no-voice' || res === 'unsupported');
  };

  // Flashcard state
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const results = useMemo(
    () => searchDictionary(query, direction, levelFilter),
    [query, direction, levelFilter]
  );

  const favoriteItems = useMemo(
    () => TRILINGUAL_DICTIONARY.filter((d) => favoriteWordIds.includes(d.id)),
    [favoriteWordIds]
  );

  const textAnalysis = useMemo(() => analyzeText(paragraph), [paragraph]);

  const genderLabel = (article?: string) => {
    if (article === 'der') return { label: 'مذکر', cls: 'text-blue-700 dark:text-blue-400' };
    if (article === 'die') return { label: 'مؤنث', cls: 'text-red-700 dark:text-red-400' };
    if (article === 'das') return { label: 'خنثی', cls: 'text-emerald-700 dark:text-emerald-400' };
    return null;
  };

  const renderWordDetail = (word: VocabItem) => {
    const isFav = favoriteWordIds.includes(word.id);
    const fullDe = `${word.article ? word.article + ' ' : ''}${word.de}`;
    const g = genderLabel(word.article);
    const lvLabel = LEVELS.find((l) => l.id === word.level)?.labelFa ?? word.level;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 sticky top-20">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{word.pos}</span>
              {g && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className={`font-semibold ${g.cls}`}>{g.label}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{lvLabel}</span>
            </div>
            <h2 className={`font-de text-3xl font-bold ${g ? g.cls : 'text-slate-900 dark:text-white'}`}>
              {fullDe}
            </h2>
            {word.plural && (
              <p className="font-de text-sm text-slate-500 dark:text-slate-400">
                Plural: {word.plural}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(fullDe, { lang: 'de-DE', rate: 0.8 })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
              title="تلفظ صوتی آلمانی"
            >
              <Volume2 className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(word.id)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border cursor-pointer ${
                isFav
                  ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              title={isFav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            >
              <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xl font-bold text-slate-900 dark:text-white">{word.fa}</p>
            <button
              type="button"
              onClick={() => playPersian(word.fa)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              title="تلفظ صوتی فارسی"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>تلفظ فارسی</span>
            </button>
          </div>
          {faVoices.length > 1 && (
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span>گوینده فارسی:</span>
              <select
                value={selectedFaUri}
                onChange={(e) => {
                  setSelectedFaUri(e.target.value);
                  setPreferredPersianVoiceURI(e.target.value);
                }}
                className="rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs"
              >
                <option value="">انتخاب خودکار</option>
                {faVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}
          {faVoiceNotice && (
            <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-lg px-3 py-2.5 space-y-1 leading-relaxed">
              <p className="font-semibold">
                صدای فارسی (fa-IR) روی مرورگر یا سیستم‌عامل این دستگاه نصب نیست.
              </p>
              <p>
                راه‌حل: برنامه را در <strong>Microsoft Edge</strong> باز کنید (صدای طبیعی فارسی Dilara/Farid را دارد)، یا در تنظیمات زبان ویندوز/اندروید بسته گفتاری <strong>Persian (Iran)</strong> را اضافه کنید. تلفظ نوشتاری فارسی در ادامه نمایش داده شده است.
              </p>
            </div>
          )}
          {word.en && (
            <div className="flex items-center gap-2">
              <span className="font-de text-sm font-semibold text-blue-700 dark:text-blue-400">
                English: {word.en}
              </span>
              <button
                type="button"
                onClick={() => speakText(word.en!, { lang: 'en-US', rate: 0.9 })}
                className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="تلفظ انگلیسی"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <p className="text-sm text-slate-500 dark:text-slate-400">
            راهنمای خواندن: <span className="font-medium text-slate-700 dark:text-slate-200">{word.phonetic}</span>
          </p>
          {word.conjugation && (
            <p className="font-de text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-lg px-3 py-2">
              {word.conjugation}
            </p>
          )}
        </div>

        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            مثال‌های کاربردی
          </h3>
          {word.examples.map((ex, i) => (
            <div
              key={i}
              className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3.5 flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="font-de text-sm font-semibold text-slate-900 dark:text-white">
                  {ex.de}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{ex.fa}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(ex.de, { lang: 'de-DE' })}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                title="شنیدن مثال"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => speakText(fullDe, { lang: 'de-DE', rate: 0.65 })}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          تلفظ آهسته (0.65x) برای بچه‌ها
        </button>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            دیکشنری سه‌زبانه آفلاین (آلمانی · فارسی · انگلیسی)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {TRILINGUAL_DICTIONARY.length} کلمه و عبارت با تلفظ صوتی، معنی انگلیسی، مثال و قابلیت کلیک روی هر کلمه در کل برنامه.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => {
              setMode('word');
              setShowFlashcards(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer ${
              mode === 'word'
                ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>حالت کلمه‌ای</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('text');
              setShowFlashcards(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer ${
              mode === 'text'
                ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <AlignRight className="h-4 w-4" />
            <span>حالت متنی و تحلیل</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('favorites')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer ${
              mode === 'favorites'
                ? 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>علاقه‌مندی‌ها ({favoriteWordIds.length})</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Word Lookup */}
      {mode === 'word' && (
        <div className="space-y-5">
          {/* Search Controls */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  direction === 'fa-de'
                    ? 'کلمه فارسی را بنویسید (مثلاً: اسب، خانه، سلام)...'
                    : direction === 'fa-en'
                    ? 'کلمه فارسی یا انگلیسی را بنویسید...'
                    : direction === 'en-fa'
                    ? 'کلمه انگلیسی را بنویسید (مثلاً: horse, apple)...'
                    : 'جستجوی کلمه آلمانی (Pferd)، فارسی (اسب) یا انگلیسی (horse)...'
                }
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pr-10 pl-9 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="پاک کردن"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as DictDirection)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
            >
              <option value="all">هر سه زبان (DE · FA · EN)</option>
              <option value="de-fa">آلمانی به فارسی</option>
              <option value="fa-de">فارسی به آلمانی</option>
              <option value="fa-en">فارسی به انگلیسی</option>
              <option value="en-fa">انگلیسی به فارسی</option>
            </select>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
            >
              <option value="all">همه سطوح</option>
              {LEVELS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.labelFa}
                </option>
              ))}
            </select>
          </div>

          {/* Results Grid + Detail Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 max-h-[680px] overflow-y-auto">
              <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 flex justify-between">
                <span className="tabular-nums">
                  {results.length > 200 ? `نمایش ۲۰۰ از ${results.length} نتیجه (برای محدودکردن جستجو کنید)` : `${results.length} نتیجه`}
                </span>
                <span>آبی: مذکر (der) · قرمز: مؤنث (die) · سبز: خنثی (das)</span>
              </div>
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  نتیجه‌ای برای «{query}» پیدا نشد. می‌توانید با حروف ساده‌تر (مثل ae/oe/ue) جستجو کنید یا از حالت متنی استفاده نمایید.
                </div>
              ) : (
                results.slice(0, 200).map((item) => {
                  const active = selectedWord?.id === item.id;
                  const g = genderLabel(item.article);
                  const isFav = favoriteWordIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedWord(item)}
                      className={`px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-50/80 dark:bg-blue-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          {direction === 'fa-de' || direction === 'fa-en' ? (
                            <>
                              <span className="text-base font-bold text-slate-900 dark:text-white">
                                {item.fa}
                              </span>
                              <span className={`font-de text-sm font-semibold ${g ? g.cls : 'text-blue-700 dark:text-blue-400'}`}>
                                {direction === 'fa-en' && item.en
                                  ? item.en
                                  : `${item.article ? item.article + ' ' : ''}${item.de}`}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className={`font-de text-base font-bold ${g ? g.cls : 'text-slate-900 dark:text-white'}`}>
                                {item.article ? `${item.article} ` : ''}
                                {item.de}
                              </span>
                              <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                                {item.fa}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {item.en ? `${item.en} · ` : ''}{item.phonetic} · {item.pos}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(`${item.article ? item.article + ' ' : ''}${item.de}`, {
                              lang: 'de-DE',
                            })
                          }
                          className="inline-flex h-8 px-2 items-center justify-center rounded-md text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 cursor-pointer"
                          title="تلفظ آلمانی"
                        >
                          DE
                        </button>
                        <button
                          type="button"
                          onClick={() => playPersian(item.fa)}
                          className="inline-flex h-8 px-2 items-center justify-center rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                          title="تلفظ فارسی"
                        >
                          FA
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(item.id)}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-md cursor-pointer ${
                            isFav
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-slate-400 hover:text-red-500'
                          }`}
                          title="ذخیره"
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="lg:col-span-5">
              {selectedWord ? (
                renderWordDetail(selectedWord)
              ) : (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
                  یک کلمه را از فهرست انتخاب کنید تا جزئیات، تلفظ و مثال‌های آن نمایش داده شود.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Full Text / Paragraph Analyzer */}
      {mode === 'text' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  متن آلمانی یا فارسی را وارد کنید
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (textAnalysis.language === 'fa') {
                        playPersian(paragraph);
                      } else {
                        speakText(paragraph, { lang: 'de-DE', rate: 0.88 });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>خواندن کل متن</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setParagraph('')}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    پاک کردن
                  </button>
                </div>
              </div>

              <textarea
                value={paragraph}
                onChange={(e) => setParagraph(e.target.value)}
                rows={4}
                dir="auto"
                placeholder="یک جمله یا پاراگراف آلمانی (یا فارسی) اینجا بنویسید یا جای‌گذاری کنید..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-base leading-relaxed text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />

              <div className="flex flex-wrap gap-2 items-center text-xs text-slate-500">
                <span>نمونه‌های آماده:</span>
                {SAMPLE_TEXTS.map((st, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setParagraph(st)}
                    className="rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    متن نمونه {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Tokenized interactive output */}
            {paragraph.trim() && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    تحلیل کلمه‌به‌کلمه (روی هر کلمه هایلایت‌شده کلیک کنید)
                  </h3>
                  <div
                    dir={textAnalysis.language === 'de' ? 'ltr' : 'rtl'}
                    className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-4 text-lg leading-10"
                  >
                    {textAnalysis.tokens.map((tk, idx) => {
                      if (!tk.match) {
                        return <span key={idx}>{tk.raw}</span>;
                      }
                      const g = tk.match.article;
                      const color =
                        g === 'der'
                          ? 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200'
                          : g === 'die'
                          ? 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200'
                          : g === 'das'
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-amber-100/80 text-slate-900 dark:bg-amber-950/60 dark:text-amber-100';
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setClickedTokenWord(tk.match);
                            speakText(tk.clean, { lang: 'de-DE' });
                          }}
                          className={`rounded px-1.5 py-0.5 transition-transform hover:scale-[1.03] cursor-pointer ${color}`}
                          title={tk.match.fa}
                        >
                          {tk.raw}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    ترجمه تقریبی آفلاین
                  </h4>
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    {textAnalysis.estimatedGlossFa}
                  </p>
                </div>

                <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    تحلیل هوشمند گرامری متن
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {textAnalysis.grammarNotesFa.map((note, i) => (
                      <li key={i}>• {note}</li>
                    ))}
                  </ul>
                </div>

                {textAnalysis.matchedEntries.length > 0 && (
                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      کلمات شناسایی‌شده در متن ({textAnalysis.matchedEntries.length})
                    </h4>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {textAnalysis.matchedEntries.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setClickedTokenWord(m)}
                          className="w-full py-2 text-right flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded px-2 cursor-pointer"
                        >
                          <span className="font-de text-sm font-semibold text-blue-700 dark:text-blue-400">
                            {m.article ? `${m.article} ` : ''}
                            {m.de}
                          </span>
                          <span className="text-sm text-slate-700 dark:text-slate-200">
                            {m.fa}
                            {m.en ? <span className="font-de text-xs text-slate-400 mr-2">({m.en})</span> : null}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            {clickedTokenWord ? (
              renderWordDetail(clickedTokenWord)
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                روی هر کلمه رنگی داخل متن کلیک کنید تا تلفظ، آرتیکل، معنی دقیق و مثال‌های کاربردی‌اش اینجا نمایش داده شود.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 3: Favorites & Interactive Flashcards */}
      {mode === 'favorites' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                کلمات ذخیره‌شده ({favoriteItems.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                تعداد مسلط‌شده: {favoriteItems.filter((i) => masteredWordIds.includes(i.id)).length} از {favoriteItems.length}
              </p>
            </div>
            {favoriteItems.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setShowFlashcards((s) => !s);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white cursor-pointer"
              >
                <Layers className="h-4 w-4" />
                <span>{showFlashcards ? 'نمایش فهرست' : 'مرور با فلش‌کارت'}</span>
              </button>
            )}
          </div>

          {favoriteItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
              <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
                هنوز کلمه‌ای در علاقه‌مندی‌ها ذخیره نکرده‌اید
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                در دیکشنری یا داخل دروس روی آیکون قلب کنار هر کلمه بزنید تا اینجا ذخیره شود و با فلش‌کارت تمرین کنید.
              </p>
            </div>
          ) : showFlashcards ? (
            (() => {
              const card = favoriteItems[cardIndex % favoriteItems.length];
              const fullDe = `${card.article ? card.article + ' ' : ''}${card.de}`;
              const isMastered = masteredWordIds.includes(card.id);
              return (
                <div className="max-w-xl mx-auto space-y-5">
                  <div className="text-center text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    کارت {(cardIndex % favoriteItems.length) + 1} از {favoriteItems.length}
                  </div>
                  <div
                    onClick={() => setFlipped((f) => !f)}
                    className="min-h-[260px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer select-none shadow-sm hover:border-blue-400 transition-colors"
                  >
                    {!flipped ? (
                      <>
                        <p className="text-xs text-slate-400">روی کارت بزنید تا معنی نمایش داده شود</p>
                        <p className="font-de text-4xl font-bold text-slate-900 dark:text-white">
                          {fullDe}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(fullDe, { lang: 'de-DE' });
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4" />
                          <span>شنیدن تلفظ</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
                            {card.fa}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playPersian(card.fa);
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                            title="تلفظ فارسی"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        {card.en && (
                          <p className="font-de text-sm font-semibold text-slate-600 dark:text-slate-300">
                            {card.en}
                          </p>
                        )}
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          تلفظ: {card.phonetic}
                        </p>
                        {card.examples[0] && (
                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
                            <p className="font-de text-sm font-medium text-slate-900 dark:text-white">
                              {card.examples[0].de}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              {card.examples[0].fa}
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCardIndex((i) => (i - 1 + favoriteItems.length) % favoriteItems.length);
                        setFlipped(false);
                      }}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      کارت قبل
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipped((f) => !f)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCw className="h-4 w-4" />
                      <span>برگرداندن</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMastered(card.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer ${
                        isMastered
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                      <span>{isMastered ? 'مسلط شدم' : 'بلد هستم'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCardIndex((i) => (i + 1) % favoriteItems.length);
                        setFlipped(false);
                      }}
                      className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white cursor-pointer"
                    >
                      کارت بعد
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favoriteItems.map((item) => {
                const fullDe = `${item.article ? item.article + ' ' : ''}${item.de}`;
                const mastered = masteredWordIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-de text-lg font-bold text-slate-900 dark:text-white">
                        {fullDe}
                      </p>
                      <p className="text-base font-medium text-slate-800 dark:text-slate-200">
                        {item.fa}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.en ? `${item.en} · ` : ''}{item.phonetic} {mastered ? '· مسلط‌شده' : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(fullDe, { lang: 'de-DE' })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400 cursor-pointer"
                        title="حذف از علاقه‌مندی‌ها"
                      >
                        <Heart className="h-4 w-4 fill-current" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
