import React, { useEffect, useRef, useState } from 'react';
import { Heart, Volume2, X } from 'lucide-react';
import { VocabItem } from '../types';
import { lookupToken } from '../utils/dictionaryEngine';
import { speakPersianReliable, speakText } from '../utils/speech';

interface ClickTranslatePopoverProps {
  enabled: boolean;
  favoriteWordIds: string[];
  onToggleFavorite: (wordId: string) => void;
}

interface PopoverState {
  clickedText: string;
  entry: VocabItem | null;
  x: number;
  y: number;
}

function getWordAtPoint(x: number, y: number): string {
  // Prefer user's active selection if short
  const sel = window.getSelection();
  if (sel && sel.toString().trim().length >= 2 && sel.toString().trim().length <= 28) {
    return sel.toString().trim();
  }

  // Otherwise detect exact word under the click point
  let range: Range | null = null;
  const doc = document as Document & {
    caretRangeFromPoint?: (px: number, py: number) => Range | null;
    caretPositionFromPoint?: (px: number, py: number) => { offsetNode: Node; offset: number } | null;
  };

  if (doc.caretRangeFromPoint) {
    range = doc.caretRangeFromPoint(x, y);
  } else if (doc.caretPositionFromPoint) {
    const pos = doc.caretPositionFromPoint(x, y);
    if (pos) {
      range = document.createRange();
      range.setStart(pos.offsetNode, pos.offset);
      range.setEnd(pos.offsetNode, pos.offset);
    }
  }

  if (!range || range.startContainer.nodeType !== Node.TEXT_NODE) return '';

  const text = range.startContainer.textContent ?? '';
  const offset = range.startOffset;
  if (!text) return '';

  const isBoundary = (ch: string) => /[\s.,!?;:"„“'()[\]{}–—…«»؟،·/|]/.test(ch);
  let start = offset;
  let end = offset;
  while (start > 0 && !isBoundary(text[start - 1])) start--;
  while (end < text.length && !isBoundary(text[end])) end++;

  return text.slice(start, end).trim();
}

export const ClickTranslatePopover: React.FC<ClickTranslatePopoverProps> = ({
  enabled,
  favoriteWordIds,
  onToggleFavorite,
}) => {
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const [faNoVoice, setFaNoVoice] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) {
      setPopover(null);
      setFaNoVoice(false);
      return;
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Ignore clicks inside the popover itself or interactive controls
      if (cardRef.current?.contains(target)) return;
      if (target.closest('button, input, textarea, select, a, summary, iframe, audio')) return;

      const word = getWordAtPoint(e.clientX, e.clientY);
      if (!word || word.length < 2) {
        setPopover(null);
        return;
      }

      const entry = lookupToken(word);
      const safeX = Math.min(Math.max(16, e.clientX - 150), window.innerWidth - 320);
      const safeY = Math.min(Math.max(76, e.clientY + 14), window.innerHeight - 250);

      setPopover({ clickedText: word, entry, x: safeX, y: safeY });
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopover(null);
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [enabled]);

  if (!enabled || !popover) return null;

  const { clickedText, entry, x, y } = popover;
  const isFav = entry ? favoriteWordIds.includes(entry.id) : false;
  const fullDe = entry ? `${entry.article ? entry.article + ' ' : ''}${entry.de}` : clickedText;
  const hasPersian = /[\u0600-\u06FF]/.test(clickedText);

  return (
    <div
      ref={cardRef}
      style={{ left: `${x}px`, top: `${y}px` }}
      className="fixed z-50 w-[304px] rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 shadow-xl p-4 space-y-3 animate-stage-in"
      role="dialog"
      aria-label="ترجمه فوری کلمه"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] text-blue-700 dark:text-blue-400 font-semibold">
            دیکشنری فوری سه‌زبانه (آلمانی · فارسی · انگلیسی)
          </p>
          <p className={`text-lg font-bold text-slate-900 dark:text-white truncate mt-0.5 ${!hasPersian ? 'font-de' : ''}`}>
            {entry ? fullDe : clickedText}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPopover(null)}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          aria-label="بستن"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {entry ? (
        <div className="space-y-2.5 text-sm">
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">{entry.fa}</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {entry.phonetic}
              </span>
            </div>
            {entry.en && (
              <p className="font-de text-xs font-semibold text-blue-700 dark:text-blue-400">
                EN: {entry.en}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => speakText(fullDe, { lang: 'de-DE', rate: 0.8 })}
              className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>آلمانی</span>
            </button>
            {entry.en && (
              <button
                type="button"
                onClick={() => speakText(entry.en!, { lang: 'en-US', rate: 0.9 })}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>انگلیسی</span>
              </button>
            )}
            <button
              type="button"
              onClick={async () => {
                const cleanFa = entry.fa.split('/')[0].split('(')[0].trim();
                const res = await speakPersianReliable(cleanFa);
                setFaNoVoice(res === 'no-voice' || res === 'unsupported');
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>فارسی</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(entry.id)}
              className={`mr-auto inline-flex h-7 w-7 items-center justify-center rounded-md border cursor-pointer ${
                isFav
                  ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/60 dark:text-red-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-500'
              }`}
              title="ذخیره در علاقه‌مندی‌ها"
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>
          {faNoVoice && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded px-2 py-1">
              بسته صدای فارسی روی این دستگاه نصب نیست (مرورگر Edge یا نصب صدای فارسی در تنظیمات سیستم را بررسی کنید).
            </p>
          )}

          {entry.examples[0] && (
            <p className="text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-2 leading-relaxed">
              <span className="font-de font-semibold text-slate-800 dark:text-slate-200">
                {entry.examples[0].de}
              </span>
              <br />
              {entry.examples[0].fa}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            این کلمه دقیقاً در فرهنگ لغت آفلاین یافت نشد، اما می‌توانید تلفظش را بشنوید:
          </p>
          <button
            type="button"
            onClick={() => speakText(clickedText, { lang: hasPersian ? 'fa-IR' : 'de-DE', rate: 0.85 })}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>پخش تلفظ</span>
          </button>
        </div>
      )}
    </div>
  );
};
