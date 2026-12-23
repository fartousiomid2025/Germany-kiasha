// Web Speech Recognition helper for optional German (de-DE) AND English (en-US) pronunciation checking

export interface RecognitionResult {
  status: 'heard' | 'no-speech' | 'denied' | 'unsupported' | 'aborted' | 'error';
  transcript: string;
  alternatives: string[];
  errorCode?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

let activeRecognition: SpeechRecognitionLike | null = null;

export function stopListening(): void {
  if (activeRecognition) {
    try {
      activeRecognition.abort();
    } catch {
      // ignore
    }
    activeRecognition = null;
  }
}

export function listenOnce(lang: 'de-DE' | 'en-US' = 'de-DE', timeoutMs = 7000): Promise<RecognitionResult> {
  return new Promise((resolve) => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      resolve({ status: 'unsupported', transcript: '', alternatives: [] });
      return;
    }

    stopListening();

    let settled = false;
    const recognition = new Ctor();
    activeRecognition = recognition;
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 5;

    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        try {
          recognition.stop();
        } catch {
          // ignore
        }
        activeRecognition = null;
        resolve({ status: 'no-speech', transcript: '', alternatives: [] });
      }
    }, timeoutMs);

    const finish = (res: RecognitionResult) => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        if (activeRecognition === recognition) {
          activeRecognition = null;
        }
        resolve(res);
      }
    };

    recognition.onresult = (event) => {
      const first = event.results?.[0];
      if (!first || first.length === 0) {
        finish({ status: 'no-speech', transcript: '', alternatives: [] });
        return;
      }
      const alternatives: string[] = [];
      for (let i = 0; i < first.length; i++) {
        const text = first[i]?.transcript?.trim();
        if (text) alternatives.push(text);
      }
      finish({
        status: 'heard',
        transcript: alternatives[0] ?? '',
        alternatives,
      });
    };

    recognition.onerror = (event) => {
      const code = event?.error ?? 'unknown';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        finish({ status: 'denied', transcript: '', alternatives: [], errorCode: code });
      } else if (code === 'no-speech') {
        finish({ status: 'no-speech', transcript: '', alternatives: [], errorCode: code });
      } else if (code === 'aborted') {
        finish({ status: 'aborted', transcript: '', alternatives: [], errorCode: code });
      } else {
        finish({ status: 'error', transcript: '', alternatives: [], errorCode: code });
      }
    };

    recognition.onend = () => {
      if (!settled) {
        finish({ status: 'no-speech', transcript: '', alternatives: [] });
      }
    };

    try {
      recognition.start();
    } catch {
      finish({ status: 'error', transcript: '', alternatives: [], errorCode: 'start-failed' });
    }
  });
}

export function listenGermanOnce(timeoutMs = 7000): Promise<RecognitionResult> {
  return listenOnce('de-DE', timeoutMs);
}

export function listenEnglishOnce(timeoutMs = 7000): Promise<RecognitionResult> {
  return listenOnce('en-US', timeoutMs);
}

function normalizeSpokenGerman(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[-–—.,!?;:"'„“()[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeSpokenEnglish(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[-–—.,!?;:"()[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingArticleDe(text: string): string {
  return text.replace(/^(der|die|das|ein|eine|einen|einem|einer)\s+/i, '').trim();
}

function stripLeadingArticleEn(text: string): string {
  return text.replace(/^(the|a|an|to)\s+/i, '').trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function similarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  return (maxLen - levenshtein(a, b)) / maxLen;
}

export interface PronunciationCheck {
  matched: boolean;
  score: number;
  spoken: string;
}

export function checkGermanPronunciation(
  targetWordDe: string,
  targetArticle: string | undefined,
  alternatives: string[],
  numberValue?: number
): PronunciationCheck {
  const fullTarget = normalizeSpokenGerman(targetArticle ? `${targetArticle} ${targetWordDe}` : targetWordDe);
  const bareTarget = normalizeSpokenGerman(targetWordDe);

  let bestScore = 0;
  const bestSpoken = alternatives[0] ?? '';

  for (const raw of alternatives) {
    const norm = normalizeSpokenGerman(raw);
    const normBare = stripLeadingArticleDe(norm);

    if (typeof numberValue === 'number') {
      const digitsOnly = raw.replace(/\D/g, '');
      if (digitsOnly && Number(digitsOnly) === numberValue) {
        return { matched: true, score: 1, spoken: raw };
      }
      if (numberValue === 1 && (norm === 'eins' || norm === 'ein' || norm === '1')) {
        return { matched: true, score: 1, spoken: raw };
      }
    }

    const candidates = [
      similarity(norm, fullTarget),
      similarity(norm, bareTarget),
      similarity(normBare, bareTarget),
    ];

    if (bareTarget.length >= 3 && norm.split(' ').includes(bareTarget)) {
      candidates.push(0.95);
    }

    const localMax = Math.max(...candidates);
    if (localMax > bestScore) bestScore = localMax;
  }

  const threshold = bareTarget.length <= 3 ? 0.8 : 0.72;
  return { matched: bestScore >= threshold, score: bestScore, spoken: bestSpoken };
}

export function checkEnglishPronunciation(
  targetWordEn: string,
  alternatives: string[],
  numberValue?: number
): PronunciationCheck {
  // Support entries with "/" like "please / you're welcome" or "(male)" annotations
  const cleanOptions = targetWordEn
    .replace(/\([^)]*\)/g, '')
    .split('/')
    .map((p) => normalizeSpokenEnglish(p))
    .filter(Boolean);

  let bestScore = 0;
  const bestSpoken = alternatives[0] ?? '';

  for (const raw of alternatives) {
    const norm = normalizeSpokenEnglish(raw);
    const normBare = stripLeadingArticleEn(norm);

    if (typeof numberValue === 'number') {
      const digitsOnly = raw.replace(/\D/g, '');
      if (digitsOnly && Number(digitsOnly) === numberValue) {
        return { matched: true, score: 1, spoken: raw };
      }
    }

    for (const target of cleanOptions) {
      const targetBare = stripLeadingArticleEn(target);
      const candidates = [
        similarity(norm, target),
        similarity(norm, targetBare),
        similarity(normBare, targetBare),
      ];
      if (targetBare.length >= 3 && norm.split(' ').includes(targetBare)) {
        candidates.push(0.95);
      }
      const localMax = Math.max(...candidates);
      if (localMax > bestScore) bestScore = localMax;
    }
  }

  const firstLen = cleanOptions[0]?.length ?? 4;
  const threshold = firstLen <= 3 ? 0.8 : 0.72;
  return { matched: bestScore >= threshold, score: bestScore, spoken: bestSpoken };
}
