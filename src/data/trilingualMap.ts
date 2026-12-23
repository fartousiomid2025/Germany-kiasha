import { DICTIONARY_ENTRIES } from './dictionaryCore';
import { GALLERY_CLIPS } from './galleryClips';
import { ALL_LESSONS } from './lessons';
import { VocabItem } from '../types';

// Offline English translations mapped by lowercase German word (supports DE <-> FA <-> EN across the whole app!)
const DE_TO_EN: Record<string, string> = {
  ich: 'I', du: 'you', er: 'he', sie: 'she / they', es: 'it', wir: 'we', ihr: 'you (plural)',
  sein: 'to be', haben: 'to have', werden: 'to become', gehen: 'to go', kommen: 'to come',
  machen: 'to do / make', lernen: 'to learn', lesen: 'to read', schreiben: 'to write',
  hören: 'to hear / listen', sehen: 'to see', essen: 'to eat', trinken: 'to drink',
  kaufen: 'to buy', verkaufen: 'to sell', arbeiten: 'to work', studieren: 'to study',
  lieben: 'to love', mögen: 'to like', wissen: 'to know', kennen: 'to know (person/place)',
  finden: 'to find', suchen: 'to search', brauchen: 'to need', geben: 'to give',
  nehmen: 'to take', fragen: 'to ask', antworten: 'to answer', öffnen: 'to open',
  schließen: 'to close', warten: 'to wait', bezahlen: 'to pay', denken: 'to think',
  glauben: 'to believe', hoffen: 'to hope', bleiben: 'to stay', fliegen: 'to fly',
  laufen: 'to run / walk', spielen: 'to play', kochen: 'to cook', putzen: 'to clean',
  treffen: 'to meet', reisen: 'to travel', feiern: 'to celebrate', wünschen: 'to wish',
  versuchen: 'to try', beginnen: 'to begin', enden: 'to end', schicken: 'to send',
  bekommen: 'to receive / get', verlieren: 'to lose', gewinnen: 'to win', zeigen: 'to show',
  bringen: 'to bring', lassen: 'to let / allow', entwickeln: 'to develop', entscheiden: 'to decide',
  untersuchen: 'to examine', verbessern: 'to improve', erreichen: 'to reach / achieve',
  alphabet: 'alphabet', buchstabe: 'letter', straße: 'street', schule: 'school', wort: 'word',
  buchstabieren: 'to spell', schön: 'beautiful', langsam: 'slow',
  'guten morgen': 'good morning', 'auf wiedersehen': 'goodbye (formal)', tschüss: 'bye',
  name: 'name', wohnen: 'to live', sprechen: 'to speak', freund: 'friend', danke: 'thank you',
  uhr: 'clock / o’clock', montag: 'Monday', rot: 'red', blau: 'blue', grün: 'green',
  schwarz: 'black', weiß: 'white', woche: 'week', nicht: 'not', kein: 'no / none',
  verstehen: 'to understand', frage: 'question', geld: 'money', zeit: 'time', heute: 'today',
  aber: 'but', familie: 'family', vater: 'father', mutter: 'mother', bruder: 'brother',
  schwester: 'sister', kind: 'child', eltern: 'parents', geschwister: 'siblings',
  brot: 'bread', wasser: 'water', kaffee: 'coffee', rechnung: 'bill', apfel: 'apple',
  kosten: 'to cost', lecker: 'delicious', aufstehen: 'to wake up', einkaufen: 'to shop',
  anrufen: 'to call', frühstück: 'breakfast', arbeit: 'work', schlafen: 'to sleep',
  müde: 'tired', fernsehen: 'to watch TV', wohnung: 'apartment', zimmer: 'room',
  tisch: 'table', stuhl: 'chair', küche: 'kitchen', balkon: 'balcony', miete: 'rent',
  hell: 'bright', gestern: 'yesterday', wochenende: 'weekend', besuchen: 'to visit',
  fahren: 'to drive / go', passieren: 'to happen', vergessen: 'to forget',
  bahnhof: 'train station', gleis: 'platform', verspätung: 'delay', umsteigen: 'to transfer',
  geradeaus: 'straight ahead', fahrkarte: 'ticket', arzt: 'doctor', termin: 'appointment',
  kopfschmerzen: 'headache', fieber: 'fever', medikament: 'medicine', gesund: 'healthy',
  helfen: 'to help', gefallen: 'to please / like', gehören: 'to belong to', freizeit: 'free time',
  lieber: 'rather / prefer', besser: 'better', meinung: 'opinion', obwohl: 'although',
  vorteil: 'advantage', nachteil: 'disadvantage', überzeugen: 'to convince', erfahrung: 'experience',
  umwelt: 'environment', nachhaltigkeit: 'sustainability', energie: 'energy',
  'müll trennen': 'to sort waste', sparen: 'to save', vermeiden: 'to avoid',
  herunterladen: 'to download', passwort: 'password', nachricht: 'message / news',
  empfehlen: 'to recommend', offline: 'offline', praktisch: 'practical',
  übersetzen: 'to translate', reparieren: 'to repair', erklären: 'to explain',
  lösung: 'solution', prüfung: 'exam', vorbereitung: 'preparation',
  bewerbung: 'application', herausforderung: 'challenge', verantwortung: 'responsibility',
  zuverlässig: 'reliable', gehalt: 'salary', kenntnisse: 'knowledge / skills',
  betonen: 'to emphasize', zusammenhang: 'context / connection', auswirkung: 'impact / effect',
  behaupten: 'to claim', entwicklung: 'development', maßnahme: 'measure',
  trotz: 'despite', aufgrund: 'due to', gesellschaft: 'society', recht: 'right / law',
  beachten: 'to observe / follow', lösen: 'to solve',
  'die daumen drücken': 'to keep fingers crossed', 'entscheidung treffen': 'to make a decision',
  'zur verfügung stehen': 'to be available', 'auf dem laufenden halten': 'to keep updated',
  'rücksicht nehmen': 'to be considerate', 'in frage kommen': 'to be an option',
  haus: 'house', auto: 'car', buch: 'book', stadt: 'city', land: 'country',
  mann: 'man', frau: 'woman', mensch: 'human / person', tag: 'day', nacht: 'night',
  jahr: 'year', monat: 'month', minute: 'minute', wetter: 'weather', sonne: 'sun',
  regen: 'rain', schnee: 'snow', berg: 'mountain', meer: 'sea', park: 'park',
  zug: 'train', bus: 'bus', flughafen: 'airport', fahrrad: 'bicycle', handy: 'mobile phone',
  computer: 'computer', sprache: 'language', wörterbuch: 'dictionary', lehrer: 'teacher',
  student: 'student', bibliothek: 'library', supermarkt: 'supermarket', apotheke: 'pharmacy',
  krankenhaus: 'hospital', restaurant: 'restaurant', bäckerei: 'bakery',
  milch: 'milk', tee: 'tea', käse: 'cheese', obst: 'fruit', gemüse: 'vegetables',
  zucker: 'sugar', salz: 'salt', reis: 'rice', fleisch: 'meat', hund: 'dog', katze: 'cat',
  herz: 'heart', kopf: 'head', hand: 'hand', auge: 'eye', glück: 'luck / happiness',
  angst: 'fear', liebe: 'love', traum: 'dream', ziel: 'goal', erfolg: 'success',
  fehler: 'mistake', regel: 'rule', vertrag: 'contract', zukunft: 'future',
  vergangenheit: 'past', gut: 'good', schlecht: 'bad', groß: 'big / tall', klein: 'small',
  neu: 'new', alt: 'old', schnell: 'fast', einfach: 'simple / easy', schwer: 'hard / heavy',
  teuer: 'expensive', billig: 'cheap', wichtig: 'important', interessant: 'interesting',
  freundlich: 'friendly', pünktlich: 'punctual', ruhig: 'calm / quiet', laut: 'loud',
  warm: 'warm', kalt: 'cold', immer: 'always', oft: 'often', manchmal: 'sometimes',
  selten: 'rarely', nie: 'never', jetzt: 'now', morgen: 'tomorrow', hier: 'here',
  dort: 'there', sehr: 'very', viel: 'much / many', wenig: 'little / few',
  und: 'and', oder: 'or', weil: 'because', dass: 'that', wenn: 'if / when',
  deshalb: 'therefore', außerdem: 'besides / also', mit: 'with', ohne: 'without',
  für: 'for', aus: 'from / out of', nach: 'after / to', vor: 'before / in front of',
  zwischen: 'between', wegen: 'because of', während: 'during / while',
  natürlich: 'of course / naturally', vielleicht: 'maybe', leider: 'unfortunately',
  gern: 'gladly / like to', bitte: 'please / you’re welcome', entschuldigung: 'excuse me / sorry',
  hallo: 'hello', pferd: 'horse', fröhlich: 'cheerful', lustig: 'funny', süß: 'sweet / cute',
  sauer: 'sour', stark: 'strong', schwach: 'weak', sauber: 'clean', schmutzig: 'dirty',
  voll: 'full', leer: 'empty', hoch: 'high', tief: 'deep', lang: 'long', kurz: 'short',
  dick: 'thick / fat', dünn: 'thin', leicht: 'light / easy', dunkel: 'dark', nass: 'wet',
  trocken: 'dry', heiß: 'hot', kühl: 'cool', müd: 'tired', wach: 'awake',
  hungrig: 'hungry', durstig: 'thirsty', glücklich: 'happy', traurig: 'sad', wütend: 'angry',
  stolz: 'proud', mutig: 'brave', klug: 'smart', fleißig: 'hardworking',
  danke_schön: 'thank you very much', dienstags: 'on Tuesdays', montags: 'on Mondays',
  dienstag: 'Tuesday', mittwoch: 'Wednesday', donnerstag: 'Thursday', freitag: 'Friday',
  samstag: 'Saturday', sonntag: 'Sunday', januar: 'January', februar: 'February',
  märz: 'March', april: 'April', mai: 'May', juni: 'June', juli: 'July',
  august: 'August', september: 'September', oktober: 'October', november: 'November', dezember: 'December',
  frühling: 'spring', sommer: 'summer', herbst: 'autumn / fall', winter: 'winter',
  heißt: 'is named', komme: 'come', wohne: 'live', lerne: 'learn', spiele: 'play',
  liebe_verb: 'love', möchte: 'would like', kann: 'can', muss: 'must', soll: 'should',
  darf: 'may / allowed to', will: 'want', bin: 'am', bist: 'are', ist: 'is',
  sind: 'are (we/they)', seid: 'are (you pl.)', habe: 'have', hast: 'have (you)', hat: 'has',
  wird: 'becomes', geht: 'goes', macht: 'does / makes', steht: 'stands', liegt: 'lies',
  sitzt: 'sits', fährt: 'drives / rides', läuft: 'runs / walks', liest: 'reads', spricht: 'speaks',
  isst: 'eats', trinkt: 'drinks', schläft: 'sleeps', gibt: 'gives', nimmt: 'takes',
  sieht: 'sees', weiß_verb: 'knows', alle: 'all / everyone', alles: 'everything',
  nichts: 'nothing', etwas: 'something', jeder: 'every / each', jemand: 'someone',
  niemand: 'nobody', mein: 'my', dein: 'your', sein_pos: 'his', ihr_pos: 'her / their',
  unser: 'our', euer: 'your (pl.)', dieser: 'this', der: 'the (masc.)', die: 'the (fem./pl.)',
  das: 'the (neut.)', ein: 'a / an', eine: 'a / an (fem.)', kein_neg: 'no / not a',
  wie: 'how', was: 'what', wer: 'who', wo: 'where', wohin: 'where to', woher: 'where from',
  wann: 'when', warum: 'why', welcher: 'which', in: 'in', an: 'at / on', auf: 'on top of',
  über: 'over / about', unter: 'under', hinter: 'behind', neben: 'next to', bei: 'at / near',
  zu: 'to / too', von: 'from / of', bis: 'until', durch: 'through', gegen: 'against',
  um: 'around / at (time)', schon: 'already', noch: 'still / yet', auch: 'also / too',
  nur: 'only', immer_noch: 'still', dann: 'then', danach: 'after that', zuerst: 'first',
  endlich: 'finally', zusammen: 'together', allein: 'alone', wirklich: 'really',
  ganz: 'quite / whole', ziemlich: 'pretty / fairly', genau: 'exact / exactly',
  richtig: 'right / correct', falsch: 'wrong / false', fertig: 'ready / finished',
  möglich: 'possible', sicher: 'sure / safe', frei: 'free', offen: 'open',
  geschlossen: 'closed', früh: 'early', spät: 'late', links: 'left', rechts: 'right',
  oben: 'up / upstairs', unten: 'down / downstairs', innen: 'inside', außen: 'outside',
  nah: 'near', weit: 'far', nebenan: 'next door', überall: 'everywhere', nirgendwo: 'nowhere',
  sofort: 'immediately', bald: 'soon', gleich: 'right away', wieder: 'again',
  zurück: 'back', weg: 'away', los: 'let’s go / off', genau_so: 'just like that',
  berlin: 'Berlin', münchen: 'Munich', hamburg: 'Hamburg', köln: 'Cologne',
  frankfurt: 'Frankfurt', deutschland: 'Germany', österreich: 'Austria', schweiz: 'Switzerland',
  iran: 'Iran', teheran: 'Tehran', wien: 'Vienna', zürich: 'Zurich',
};

// Extra core everyday German/Persian/English words commonly appearing in sentences across the app
const EXTRA_TRILINGUAL_ITEMS: VocabItem[] = [
  { id: 'tri-w1', de: 'Freundschaft', article: 'die', fa: 'دوستی', en: 'friendship', phonetic: 'دی فرُیندشافت', pos: 'اسم', level: 'starter', category: 'دوستی', examples: [{ de: 'Freundschaft macht das Leben schön.', fa: 'دوستی زندگی را قشنگ می‌کند.' }] },
  { id: 'tri-w2', de: 'Spielzeug', article: 'das', fa: 'اسباب‌بازی', en: 'toy', phonetic: 'داس اشپیل‌تسُیگ', pos: 'اسم', level: 'starter', category: 'کودکانه', examples: [{ de: 'Mein Lieblingsspielzeug ist ein rotes Auto.', fa: 'اسباب‌بازی محبوب من یک ماشین قرمز است.' }] },
  { id: 'tri-w3', de: 'Lächeln', article: 'das', fa: 'لبخند', en: 'smile', phonetic: 'داس لِشِلن', pos: 'اسم', level: 'starter', category: 'احساسات', examples: [{ de: 'Ein Lächeln macht alle froh.', fa: 'یک لبخند همه را شاد می‌کند.' }] },
  { id: 'tri-w4', de: 'Märchen', article: 'das', fa: 'قصه / افسانه کودکانه', en: 'fairy tale', phonetic: 'داس مِرشن', pos: 'اسم', level: 'a1', category: 'کودکانه', examples: [{ de: 'Vor dem Schlafen höre ich ein Märchen.', fa: 'قبل از خواب یک قصه گوش می‌دهم.' }] },
  { id: 'tri-w5', de: 'Geburtstag', article: 'der', fa: 'تولد', en: 'birthday', phonetic: 'دِر گِبورتستاگ', pos: 'اسم', level: 'starter', category: 'کودکانه', examples: [{ de: 'Alles Gute zum Geburtstag!', fa: 'تولدت مبارک!' }] },
  { id: 'tri-w6', de: 'Montag', article: 'der', fa: 'دوشنبه', en: 'Monday', phonetic: 'دِر مونتاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w7', de: 'Dienstag', article: 'der', fa: 'سه‌شنبه', en: 'Tuesday', phonetic: 'دِر دینستاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w8', de: 'Mittwoch', article: 'der', fa: 'چهارشنبه', en: 'Wednesday', phonetic: 'دِر میت‌وُخ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w9', de: 'Donnerstag', article: 'der', fa: 'پنج‌شنبه', en: 'Thursday', phonetic: 'دِر دونِرستاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w10', de: 'Freitag', article: 'der', fa: 'جمعه', en: 'Friday', phonetic: 'دِر فرایتاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w11', de: 'Samstag', article: 'der', fa: 'شنبه', en: 'Saturday', phonetic: 'دِر زامستاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w12', de: 'Sonntag', article: 'der', fa: 'یکشنبه', en: 'Sunday', phonetic: 'دِر زونتاگ', pos: 'اسم', level: 'starter', category: 'روزهای هفته', examples: [] },
  { id: 'tri-w13', de: 'Frühling', article: 'der', fa: 'بهار', en: 'spring', phonetic: 'دِر فرولینگ', pos: 'اسم', level: 'starter', category: 'فصل‌ها', examples: [] },
  { id: 'tri-w14', de: 'Sommer', article: 'der', fa: 'تابستان', en: 'summer', phonetic: 'دِر زُمِر', pos: 'اسم', level: 'starter', category: 'فصل‌ها', examples: [] },
  { id: 'tri-w15', de: 'Herbst', article: 'der', fa: 'پاییز', en: 'autumn / fall', phonetic: 'دِر هِربست', pos: 'اسم', level: 'starter', category: 'فصل‌ها', examples: [] },
  { id: 'tri-w16', de: 'Winter', article: 'der', fa: 'زمستان', en: 'winter', phonetic: 'دِر وینتِر', pos: 'اسم', level: 'starter', category: 'فصل‌ها', examples: [] },
  { id: 'tri-w17', de: 'glücklich', fa: 'خوشحال', en: 'happy', phonetic: 'گلوکلیش', pos: 'صفت', level: 'starter', category: 'احساسات', examples: [] },
  { id: 'tri-w18', de: 'traurig', fa: 'ناراحت / غمگین', en: 'sad', phonetic: 'تراوریش', pos: 'صفت', level: 'starter', category: 'احساسات', examples: [] },
  { id: 'tri-w19', de: 'wütend', fa: 'عصبانی', en: 'angry', phonetic: 'ووتِنت', pos: 'صفت', level: 'a1', category: 'احساسات', examples: [] },
  { id: 'tri-w20', de: 'hungrig', fa: 'گرسنه', en: 'hungry', phonetic: 'هونگریش', pos: 'صفت', level: 'starter', category: 'احساسات', examples: [] },
  { id: 'tri-w21', de: 'durstig', fa: 'تشنه', en: 'thirsty', phonetic: 'دورستیش', pos: 'صفت', level: 'starter', category: 'احساسات', examples: [] },
  { id: 'tri-w22', de: 'stark', fa: 'قوی', en: 'strong', phonetic: 'اشتارک', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w23', de: 'schwach', fa: 'ضعیف', en: 'weak', phonetic: 'شواخ', pos: 'صفت', level: 'a1', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w24', de: 'sauber', fa: 'تمیز', en: 'clean', phonetic: 'زاوبِر', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w25', de: 'schmutzig', fa: 'کثیف', en: 'dirty', phonetic: 'شموتسیش', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w26', de: 'süß', fa: 'شیرین / بامزه', en: 'sweet / cute', phonetic: 'زوس', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w27', de: 'sauer', fa: 'ترش', en: 'sour', phonetic: 'زاوِر', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w28', de: 'heiß', fa: 'داغ', en: 'hot', phonetic: 'هایس', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w29', de: 'kühl', fa: 'خنک', en: 'cool', phonetic: 'کول', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w30', de: 'nass', fa: 'خیس', en: 'wet', phonetic: 'ناس', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w31', de: 'trocken', fa: 'خشک', en: 'dry', phonetic: 'تُرکِن', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w32', de: 'voll', fa: 'پر', en: 'full', phonetic: 'فُل', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w33', de: 'leer', fa: 'خالی', en: 'empty', phonetic: 'لِر', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w34', de: 'hoch', fa: 'بلند / بالا', en: 'high / tall', phonetic: 'هوخ', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w35', de: 'tief', fa: 'عمیق', en: 'deep', phonetic: 'تیف', pos: 'صفت', level: 'a1', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w36', de: 'lang', fa: 'دراز / طولانی', en: 'long', phonetic: 'لانگ', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w37', de: 'kurz', fa: 'کوتاه', en: 'short', phonetic: 'کورتس', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w38', de: 'leicht', fa: 'سبک / آسان', en: 'light / easy', phonetic: 'لایشت', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w39', de: 'klug', fa: 'باهوش', en: 'smart / clever', phonetic: 'کلوگ', pos: 'صفت', level: 'a1', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w40', de: 'mutig', fa: 'شجاع', en: 'brave', phonetic: 'موتیش', pos: 'صفت', level: 'a1', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w41', de: 'stolz', fa: 'مغرور / مفتخر', en: 'proud', phonetic: 'اشتُلتس', pos: 'صفت', level: 'a1', category: 'احساسات', examples: [] },
  { id: 'tri-w42', de: 'fröhlich', fa: 'شاد / سرزنده', en: 'cheerful', phonetic: 'فرُلیش', pos: 'صفت', level: 'starter', category: 'احساسات', examples: [] },
  { id: 'tri-w43', de: 'lustig', fa: 'خنده‌دار / بامزه', en: 'funny', phonetic: 'لوستیش', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w44', de: 'Deutschland', article: 'das', fa: 'آلمان', en: 'Germany', phonetic: 'دُیچ‌لانت', pos: 'اسم', level: 'starter', category: 'کشورها', examples: [] },
  { id: 'tri-w45', de: 'Iran', article: 'der', fa: 'ایران', en: 'Iran', phonetic: 'ایران', pos: 'اسم', level: 'starter', category: 'کشورها', examples: [] },
  { id: 'tri-w46', de: 'Österreich', article: 'das', fa: 'اتریش', en: 'Austria', phonetic: 'اُستِرایش', pos: 'اسم', level: 'a1', category: 'کشورها', examples: [] },
  { id: 'tri-w47', de: 'Schweiz', article: 'die', fa: 'سوئیس', en: 'Switzerland', phonetic: 'شوایتس', pos: 'اسم', level: 'a1', category: 'کشورها', examples: [] },
  { id: 'tri-w48', de: 'Berlin', fa: 'برلین', en: 'Berlin', phonetic: 'بِرلین', pos: 'اسم', level: 'starter', category: 'شهرها', examples: [] },
  { id: 'tri-w49', de: 'München', fa: 'مونیخ', en: 'Munich', phonetic: 'مونشِن', pos: 'اسم', level: 'starter', category: 'شهرها', examples: [] },
  { id: 'tri-w50', de: 'Hamburg', fa: 'هامبورگ', en: 'Hamburg', phonetic: 'هامبورگ', pos: 'اسم', level: 'starter', category: 'شهرها', examples: [] },
  { id: 'tri-w51', de: 'Teheran', fa: 'تهران', en: 'Tehran', phonetic: 'تِهِران', pos: 'اسم', level: 'starter', category: 'شهرها', examples: [] },
  { id: 'tri-w52', de: 'richtig', fa: 'درست / صحیح', en: 'correct / right', phonetic: 'ریشتیش', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w53', de: 'falsch', fa: 'غلط / نادرست', en: 'wrong / false', phonetic: 'فالش', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w54', de: 'fertig', fa: 'آماده / تمام', en: 'ready / finished', phonetic: 'فِرتیش', pos: 'صفت', level: 'starter', category: 'صفت‌ها', examples: [] },
  { id: 'tri-w55', de: 'links', fa: 'چپ', en: 'left', phonetic: 'لینکس', pos: 'قید', level: 'starter', category: 'جهت‌ها', examples: [] },
  { id: 'tri-w56', de: 'rechts', fa: 'راست', en: 'right', phonetic: 'رِشتس', pos: 'قید', level: 'starter', category: 'جهت‌ها', examples: [] },
  { id: 'tri-w57', de: 'oben', fa: 'بالا', en: 'up / above', phonetic: 'اوبِن', pos: 'قید', level: 'starter', category: 'جهت‌ها', examples: [] },
  { id: 'tri-w58', de: 'unten', fa: 'پایین', en: 'down / below', phonetic: 'اونتِن', pos: 'قید', level: 'starter', category: 'جهت‌ها', examples: [] },
  { id: 'tri-w59', de: 'zusammen', fa: 'با هم', en: 'together', phonetic: 'تسوزامِن', pos: 'قید', level: 'starter', category: 'قیدها', examples: [] },
  { id: 'tri-w60', de: 'allein', fa: 'تنها', en: 'alone', phonetic: 'آلاین', pos: 'قید', level: 'starter', category: 'قیدها', examples: [] },
  { id: 'tri-w61', de: 'wie', fa: 'چطور / چگونه', en: 'how', phonetic: 'وی', pos: 'قید', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w62', de: 'was', fa: 'چی / چه', en: 'what', phonetic: 'واس', pos: 'ضمیر', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w63', de: 'wer', fa: 'چه کسی / کی', en: 'who', phonetic: 'وِر', pos: 'ضمیر', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w64', de: 'wo', fa: 'کجا', en: 'where', phonetic: 'وُ', pos: 'قید', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w65', de: 'wohin', fa: 'به کجا', en: 'where to', phonetic: 'وُهین', pos: 'قید', level: 'a1', category: 'پرسشی', examples: [] },
  { id: 'tri-w66', de: 'woher', fa: 'از کجا', en: 'where from', phonetic: 'وُهِر', pos: 'قید', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w67', de: 'wann', fa: 'کی / چه زمانی', en: 'when', phonetic: 'وان', pos: 'قید', level: 'starter', category: 'پرسشی', examples: [] },
  { id: 'tri-w68', de: 'warum', fa: 'چرا', en: 'why', phonetic: 'واروم', pos: 'قید', level: 'starter', category: 'پرسشی', examples: [] },
];

// Merge ALL words across the entire app:
// 1. All 741+ Gallery items (animals, colors, numbers 1–100, food, school/family, nature/vehicles, greetings, daily)
// 2. All vocabulary from ALL 20 lessons (ALL_LESSONS)
// 3. All core DICTIONARY_ENTRIES enriched with English
// 4. Extra everyday German/Persian/English words
function buildTrilingualDictionary(): VocabItem[] {
  const map = new Map<string, VocabItem>();

  const register = (item: VocabItem) => {
    const cleanDe = item.de.replace(/!$/, '').trim();
    const key = cleanDe.toLowerCase();
    if (!key) return;

    const existing = map.get(key);
    if (!existing) {
      map.set(key, {
        ...item,
        de: cleanDe,
        en: item.en ?? DE_TO_EN[key] ?? undefined,
      });
    } else {
      // Enrich existing entry with any missing fields (e.g. English, examples, plural, conjugation)
      if (!existing.en && (item.en || DE_TO_EN[key])) {
        existing.en = item.en ?? DE_TO_EN[key];
      }
      if (!existing.plural && item.plural) {
        existing.plural = item.plural;
      }
      if (!existing.conjugation && item.conjugation) {
        existing.conjugation = item.conjugation;
      }
      if (existing.examples.length === 0 && item.examples.length > 0) {
        existing.examples = item.examples;
      }
    }
  };

  // 1. Core dictionary first (richer examples & conjugation)
  for (const item of DICTIONARY_ENTRIES) {
    register(item);
  }

  // 2. Every vocabulary item from all 20 lessons
  for (const lesson of ALL_LESSONS) {
    for (const v of lesson.vocabulary) {
      register(v);
    }
  }

  // 3. Extra trilingual everyday words
  for (const item of EXTRA_TRILINGUAL_ITEMS) {
    register(item);
  }

  // 4. All 741+ Gallery items (guaranteed German + Persian + English!)
  for (const clip of GALLERY_CLIPS) {
    register({
      id: `dict-clip-${clip.id}`,
      de: clip.wordDe,
      article: clip.article,
      fa: clip.wordFa,
      en: clip.wordEn,
      phonetic: clip.phoneticFa,
      pos:
        clip.category === 'colors'
          ? 'صفت'
          : clip.category === 'numbers'
          ? 'عدد'
          : clip.category === 'greetings'
          ? 'عبارت'
          : clip.wordDe.endsWith('en') && !clip.article
          ? 'فعل'
          : 'اسم',
      level: 'starter',
      category: clip.categoryFa,
      examples: [],
    });
  }

  return Array.from(map.values());
}

export const TRILINGUAL_DICTIONARY: VocabItem[] = buildTrilingualDictionary();
