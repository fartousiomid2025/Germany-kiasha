import { CompactClipTuple } from './galleryAnimals';

// Complete set of 36 colors & shades with exact hex swatches
export const COLORS_TUPLES: CompactClipTuple[] = [
  ['rot', '', 'قرمز', 'red', 'روت', '🔴', '#DC2626'],
  ['blau', '', 'آبی', 'blue', 'بلاو', '🔵', '#2563EB'],
  ['gelb', '', 'زرد', 'yellow', 'گِلب', '🟡', '#EAB308'],
  ['grün', '', 'سبز', 'green', 'گرون', '🟢', '#16A34A'],
  ['orange', '', 'نارنجی', 'orange', 'اورانژه', '🟠', '#EA580C'],
  ['lila', '', 'بنفش', 'purple', 'لیلا', '🟣', '#9333EA'],
  ['rosa', '', 'صورتی', 'pink', 'روزا', '🌸', '#EC4899'],
  ['schwarz', '', 'مشکی', 'black', 'شوارتس', '⚫', '#111827'],
  ['weiß', '', 'سفید', 'white', 'وایس', '⚪', '#F8FAFC'],
  ['braun', '', 'قهوه‌ای', 'brown', 'براون', '🟤', '#78350F'],
  ['grau', '', 'خاکستری', 'gray', 'گراو', '🔘', '#6B7280'],
  ['türkis', '', 'فیروزه‌ای', 'turquoise', 'تورکیس', '💎', '#14B8A6'],
  ['hellblau', '', 'آبی روشن', 'light blue', 'هِل‌بلاو', '🩵', '#38BDF8'],
  ['dunkelblau', '', 'آبی تیره / سرمه‌ای', 'dark blue', 'دونکِل‌بلاو', '🫐', '#1E3A8A'],
  ['hellgrün', '', 'سبز روشن', 'light green', 'هِل‌گرون', '🍏', '#4ADE80'],
  ['dunkelgrün', '', 'سبز تیره', 'dark green', 'دونکِل‌گرون', '🌲', '#14532D'],
  ['hellrot', '', 'قرمز روشن', 'light red', 'هِل‌روت', '🍓', '#F87171'],
  ['dunkelrot', '', 'قرمز تیره / زرشکی', 'dark red', 'دونکِل‌روت', '🍒', '#991B1B'],
  ['gold', '', 'طلایی', 'gold', 'گُلت', '✨', '#D97706'],
  ['silber', '', 'نقره‌ای', 'silver', 'زیلبِر', '🪙', '#94A3B8'],
  ['beige', '', 'کرم / بژ', 'beige', 'بِژ', '🧸', '#D6C7B2'],
  ['violett', '', 'بنفش تیره / یاسی', 'violet', 'ویولِت', '🪻', '#7C3AED'],
  ['magenta', '', 'سرخابی', 'magenta', 'ماگِنتا', '🌺', '#DB2777'],
  ['cyan', '', 'آبی فیروزه‌ای روشن', 'cyan', 'تسیان', '💧', '#06B6D4'],
  ['limette', '', 'سبز لیمویی', 'lime green', 'لیمِته', '🍈', '#84CC16'],
  ['olive', '', 'سبز زیتونی', 'olive', 'اولیوه', '🫒', '#65A30D'],
  ['koralle', '', 'مرجانی', 'coral', 'کوراله', '🪸', '#FB7185'],
  ['lavendel', '', 'اسطوخودوسی', 'lavender', 'لاوِندِل', '💐', '#A78BFA'],
  ['pfirsich', '', 'هلویی', 'peach', 'پْفیرزیش', '🍑', '#FDBA74'],
  ['kastanie', '', 'شاه‌بلوطی', 'chestnut', 'کاشتانیه', '🌰', '#92400E'],
  ['bunt', '', 'رنگارنگ', 'colorful', 'بونت', '🌈', '#6366F1'],
  ['hell', '', 'روشن (رنگ)', 'bright / light', 'هِل', '☀️', '#FEF08A'],
  ['dunkel', '', 'تیره', 'dark', 'دونکِل', '🌑', '#334155'],
  ['transparent', '', 'شفاف', 'transparent', 'ترانسپارِنت', '🫧', '#E2E8F0'],
  ['khaki', '', 'خاکی', 'khaki', 'کاکی', '🧥', '#A3A16B'],
  ['indigoblau', '', 'نیلی', 'indigo', 'ایندیگوبلاو', '🌌', '#4338CA'],
];

// Programmatically generate ALL exact German, English, and Persian numbers from 1 to 100!
const DE_ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const DE_ONES_PREFIX = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const DE_TEENS = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DE_TENS = ['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

const FA_ONES = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];
const FA_TEENS = ['ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
const FA_TENS = ['', 'ده', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];

const EN_ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const EN_TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_TENS = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

const PH_ONES = ['', 'آینس', 'تسوای', 'درای', 'فیر', 'فونف', 'زِکس', 'زیبِن', 'آخت', 'نُین'];
const PH_ONES_PRE = ['', 'آین', 'تسوای', 'درای', 'فیر', 'فونف', 'زِکس', 'زیبِن', 'آخت', 'نُین'];
const PH_TEENS = ['تسِن', 'اِلف', 'تسوُلف', 'درای‌تسِن', 'فیرتسِن', 'فونف‌تسِن', 'زِش‌تسِن', 'زیپ‌تسِن', 'آخت‌تسِن', 'نُین‌تسِن'];
const PH_TENS = ['', 'تسِن', 'تسوانتسیش', 'درای‌سیش', 'فیرتسیش', 'فونف‌تسیش', 'زِش‌تسیش', 'زیپ‌تسیش', 'آخت‌تسیش', 'نُین‌تسیش'];

function toPersianDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

function getNumberDe(n: number): string {
  if (n === 100) return 'hundert';
  if (n < 10) return DE_ONES[n];
  if (n < 20) return DE_TEENS[n - 10];
  const t = Math.floor(n / 10);
  const o = n % 10;
  if (o === 0) return DE_TENS[t];
  return `${DE_ONES_PREFIX[o]}und${DE_TENS[t]}`;
}

function getNumberEn(n: number): string {
  if (n === 100) return 'one hundred';
  if (n < 10) return EN_ONES[n];
  if (n < 20) return EN_TEENS[n - 10];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? EN_TENS[t] : `${EN_TENS[t]}-${EN_ONES[o]}`;
}

function getNumberFa(n: number): string {
  if (n === 100) return `صد (${toPersianDigits(n)})`;
  if (n < 10) return `${FA_ONES[n]} (${toPersianDigits(n)})`;
  if (n < 20) return `${FA_TEENS[n - 10]} (${toPersianDigits(n)})`;
  const t = Math.floor(n / 10);
  const o = n % 10;
  const word = o === 0 ? FA_TENS[t] : `${FA_TENS[t]} و ${FA_ONES[o]}`;
  return `${word} (${toPersianDigits(n)})`;
}

function getNumberPhonetic(n: number): string {
  if (n === 100) return 'هوندِرت';
  if (n < 10) return PH_ONES[n];
  if (n < 20) return PH_TEENS[n - 10];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? PH_TENS[t] : `${PH_ONES_PRE[o]}‌اوند‌${PH_TENS[t]}`;
}

const KEYCAP_EMOJIS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

export const NUMBERS_TUPLES: CompactClipTuple[] = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  const emoji = n <= 10 ? KEYCAP_EMOJIS[n - 1] : n === 100 ? '💯' : '🔢';
  return [getNumberDe(n), '', getNumberFa(n), getNumberEn(n), getNumberPhonetic(n), emoji, undefined, n];
});
