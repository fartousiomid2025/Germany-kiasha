// Offline Web Speech API helper for German (de-DE), English (en-US), and Persian (fa-IR) narration

export interface SpeakOptions {
  lang?: 'de-DE' | 'fa-IR' | 'en-US';
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getAllVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    return window.speechSynthesis.getVoices();
  } catch {
    return [];
  }
}

const PREFERRED_FA_VOICE_KEY = 'kiasha_preferred_fa_voice_uri';

function isPersianVoiceObj(v: SpeechSynthesisVoice): boolean {
  const l = v.lang.toLowerCase();
  const n = v.name.toLowerCase();
  return (
    l.startsWith('fa') ||
    l.includes('fa-ir') ||
    l.includes('fa_ir') ||
    l.includes('prs') ||
    n.includes('persian') ||
    n.includes('farsi') ||
    n.includes('iran') ||
    n.includes('dilara') ||
    n.includes('farid') ||
    n.includes('فارسی')
  );
}

export function listPersianVoices(): SpeechSynthesisVoice[] {
  return getAllVoices().filter(isPersianVoiceObj);
}

export function getPreferredPersianVoiceURI(): string | null {
  try {
    return localStorage.getItem(PREFERRED_FA_VOICE_KEY);
  } catch {
    return null;
  }
}

export function setPreferredPersianVoiceURI(uri: string): void {
  try {
    localStorage.setItem(PREFERRED_FA_VOICE_KEY, uri);
  } catch {
    // ignore
  }
}

function getBestVoice(langPrefix: 'de' | 'fa' | 'en'): SpeechSynthesisVoice | null {
  const voices = getAllVoices();
  if (!voices.length) return null;

  if (langPrefix === 'fa') {
    const preferredUri = getPreferredPersianVoiceURI();
    if (preferredUri) {
      const pref = voices.find((v) => v.voiceURI === preferredUri && isPersianVoiceObj(v));
      if (pref) return pref;
    }
    const faVoices = voices.filter(isPersianVoiceObj);
    const localFa = faVoices.find((v) => v.localService);
    return localFa ?? faVoices[0] ?? null;
  }

  const matchesPrefix = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith(langPrefix);
  const localExact = voices.find((v) => matchesPrefix(v) && v.localService);
  if (localExact) return localExact;
  return voices.find(matchesPrefix) ?? null;
}

export function hasLocalVoice(langPrefix: 'de' | 'fa' | 'en'): boolean {
  return getBestVoice(langPrefix) !== null;
}

export function hasPersianVoice(): boolean {
  return listPersianVoices().length > 0;
}

export function getAvailableVoiceSummary(): { de: number; en: number; fa: number; total: number } {
  const voices = getAllVoices();
  return {
    de: voices.filter((v) => v.lang.toLowerCase().startsWith('de')).length,
    en: voices.filter((v) => v.lang.toLowerCase().startsWith('en')).length,
    fa: voices.filter(isPersianVoiceObj).length,
    total: voices.length,
  };
}

export function waitForVoices(timeoutMs = 1200): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!isSpeechSupported()) {
      resolve([]);
      return;
    }
    const now = getAllVoices();
    if (now.length > 0) {
      resolve(now);
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve(getAllVoices());
    };
    const timer = window.setTimeout(finish, timeoutMs);
    const handler = () => {
      window.clearTimeout(timer);
      finish();
    };
    try {
      window.speechSynthesis.addEventListener('voiceschanged', handler, { once: true });
    } catch {
      window.clearTimeout(timer);
      finish();
    }
  });
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

let speakTimer: number | null = null;

export function speakText(text: string, options: SpeakOptions = {}): 'spoken' | 'no-voice' | 'unsupported' {
  if (!isSpeechSupported() || !text.trim()) {
    options.onEnd?.();
    return 'unsupported';
  }

  const lang = options.lang ?? 'de-DE';
  const prefix: 'de' | 'fa' | 'en' = lang === 'de-DE' ? 'de' : lang === 'en-US' ? 'en' : 'fa';
  const voice = getBestVoice(prefix);

  // Stop previous utterance cleanly, then wait briefly so Chrome/Edge do not drop the next speak() call
  stopSpeaking();
  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice?.lang ?? lang;
  utterance.rate = options.rate ?? (lang === 'de-DE' ? 0.82 : lang === 'en-US' ? 0.9 : 0.94);
  utterance.pitch = options.pitch ?? 1.0;

  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onError?.();

  speakTimer = window.setTimeout(() => {
    speakTimer = null;
    try {
      window.speechSynthesis.resume?.();
      window.speechSynthesis.speak(utterance);
    } catch {
      options.onError?.();
    }
  }, 50);

  if (prefix === 'fa' && !voice) {
    return 'no-voice';
  }
  return 'spoken';
}

export async function speakPersianReliable(text: string): Promise<'spoken' | 'no-voice' | 'unsupported'> {
  if (!isSpeechSupported() || !text.trim()) return 'unsupported';
  await waitForVoices(900);
  const voice = getBestVoice('fa');
  const res = speakText(text, { lang: 'fa-IR', rate: 0.92 });
  if (!voice) return 'no-voice';
  return res;
}

export function speakAsync(
  text: string,
  lang: 'de-DE' | 'fa-IR' | 'en-US' = 'de-DE',
  rate = 0.85,
  pitch = 1.0
): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSupported() || !text.trim()) {
      resolve();
      return;
    }

    const prefix: 'de' | 'fa' | 'en' = lang === 'de-DE' ? 'de' : lang === 'en-US' ? 'en' : 'fa';
    const voice = getBestVoice(prefix);

    // If Persian voice is missing, resolve quickly without hanging
    if (prefix === 'fa' && !voice) {
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice?.lang ?? lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    if (voice) utterance.voice = voice;

    let settled = false;
    const done = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };

    const approxMs = Math.max(1800, (text.length * 115) / Math.max(rate, 0.5));
    const timer = window.setTimeout(done, approxMs + 2800);

    utterance.onend = () => {
      window.clearTimeout(timer);
      done();
    };
    utterance.onerror = () => {
      window.clearTimeout(timer);
      done();
    };

    try {
      window.speechSynthesis.resume?.();
      window.speechSynthesis.speak(utterance);
    } catch {
      window.clearTimeout(timer);
      done();
    }
  });
}

// Preload voices on browser boot
if (isSpeechSupported()) {
  try {
    window.speechSynthesis.getVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  } catch {
    // ignore
  }
}
