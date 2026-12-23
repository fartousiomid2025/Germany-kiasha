import { Lesson } from '../../types';

export const A2_LESSONS: Lesson[] = [
  {
    id: 'a2-1',
    level: 'a2',
    order: 1,
    titleFa: 'زمان گذشته گفتاری (Perfekt) و افعال کمکی haben/sein',
    titleDe: 'Das Perfekt: Über die Vergangenheit sprechen',
    durationMin: 26,
    summaryFa: 'ساخت حرفه‌ای زمان گذشته محاوره‌ای در آلمانی با ساختار haben/sein + Partizip II و شناخت افعال حرکتی و تغییر حالت.',
    objectivesFa: [
      'ساخت صحیح Partizip II برای افعال باقاعده (ge-...-t) و بی‌قاعده (ge-...-en)',
      'تشخیص دقیق زمان استفاده از sein به جای haben',
      'بازگویی خاطرات دیروز و آخر هفته به شکل روان',
    ],
    skills: ['grammar', 'speaking', 'writing', 'listening'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'a21-v1',
        titleFa: 'فرمول طلایی Perfekt',
        subtitleDe: 'haben / sein (Position 2) + ... + Partizip II (Ende)',
        narrationFa: 'در مکالمه روزمره آلمانی برای بیان اتفاقات گذشته تقریباً همیشه از Perfekt استفاده می‌کنیم. فعل کمکی haben یا sein در جایگاه دوم و شکل سوم فعل در انتهای جمله قرار می‌گیرد.',
        narrationDe: 'Gestern habe ich Deutsch gelernt. Letztes Wochenende bin ich nach Berlin gefahren.',
        durationSec: 16,
        visualType: 'concept',
        keyPoints: [
          { de: 'haben + Partizip II', fa: 'اکثر افعال (خرید کردن، خواندن، خوردن، کار کردن)' },
          { de: 'sein + Partizip II', fa: 'افعال حرکت به مقصد (gehen, fahren, fliegen) و تغییر حالت (aufstehen)' },
          { de: 'lernen → gelernt', fa: 'باقاعده: ge + ریشه + t' },
          { de: 'sprechen → gesprochen', fa: 'بی‌قاعده: ge + ... + en' },
        ],
      },
      {
        id: 'a21-v2',
        titleFa: 'استثناهای بدون ge-',
        subtitleDe: 'Verben auf -ieren und untrennbare Verben',
        narrationFa: 'افعالی که به -ieren ختم می‌شوند (مثل telefonieren) و افعال جدا نشدنی (مثل besuchen, verstehen, bezahlen) در گذشته ge نمی‌گیرند!',
        narrationDe: 'Ich habe studiert. Wir haben unsere Freunde besucht.',
        durationSec: 14,
        visualType: 'table',
        keyPoints: [
          { de: 'telefonieren → telefoniert', fa: 'بدون ge!' },
          { de: 'studieren → studiert', fa: 'بدون ge!' },
          { de: 'besuchen → besucht', fa: 'بدون ge!' },
          { de: 'verstehen → verstanden', fa: 'بدون ge!' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-a21-1', de: 'gestern', fa: 'دیروز', phonetic: 'گِستِرن', pos: 'قید', level: 'a2', category: 'زمان', examples: [{ de: 'Gestern habe ich lange gearbeitet.', fa: 'دیروز مدت زیادی کار کردم.' }, { de: 'Was hast du gestern gemacht?', fa: 'دیروز چه کار کردی؟' }] },
      { id: 'v-a21-2', de: 'Wochenende', article: 'das', plural: 'die Wochenenden', fa: 'آخر هفته', phonetic: 'داس وُخن‌اِنده', pos: 'اسم', level: 'a2', category: 'زمان', examples: [{ de: 'Am Wochenende bin ich nach Hamburg gefahren.', fa: 'آخر هفته به هامبورگ رفتم.' }, { de: 'Schönes Wochenende!', fa: 'آخر هفته خوبی داشته باشی!' }] },
      { id: 'v-a21-3', de: 'besuchen', fa: 'ملاقات کردن / دیدن کردن', phonetic: 'بِزوخِن', pos: 'فعل', level: 'a2', category: 'اجتماعی', conjugation: 'Perfekt: hat besucht', examples: [{ de: 'Ich habe meine Tante besucht.', fa: 'به دیدن خاله‌ام رفتم.' }, { de: 'Wir haben das Museum besucht.', fa: 'از موزه بازدید کردیم.' }] },
      { id: 'v-a21-4', de: 'fahren', fa: 'رانندگی کردن / رفتن با وسیله', phonetic: 'فارِن', pos: 'فعل', level: 'a2', category: 'سفر', conjugation: 'Perfekt: ist gefahren', examples: [{ de: 'Wir sind mit dem Zug gefahren.', fa: 'ما با قطار رفتیم.' }, { de: 'Er fährt sehr vorsichtig.', fa: 'او خیلی با احتیاط رانندگی می‌کند.' }] },
      { id: 'v-a21-5', de: 'passieren', fa: 'اتفاق افتادن', phonetic: 'پاسیرِن', pos: 'فعل', level: 'a2', category: 'رویدادها', conjugation: 'Perfekt: ist passiert', examples: [{ de: 'Was ist gestern passiert?', fa: 'دیروز چه اتفاقی افتاد؟' }, { de: 'Zum Glück ist nichts passiert.', fa: 'خوشبختانه اتفاقی نیفتاد.' }] },
      { id: 'v-a21-6', de: 'vergessen', fa: 'فراموش کردن', phonetic: 'فِرگِسِن', pos: 'فعل', level: 'a2', category: 'تفکر', conjugation: 'Perfekt: hat vergessen', examples: [{ de: 'Ich habe meinen Schlüssel vergessen.', fa: 'کلیدم را فراموش کردم.' }, { de: 'Vergiss nicht anzurufen!', fa: 'یادت نره زنگ بزنی!' }] },
    ],
    grammarPoints: [
      {
        title: 'مقایسه افعال کمکی haben و sein در Perfekt',
        summaryFa: 'دو فعل bleiben (ماندن) و passieren (اتفاق افتادن) نیز با sein صرف می‌شوند.',
        tier: 'متوسط',
        table: {
          headers: ['مصدر', 'Partizip II', 'فعل کمکی', 'مثال'],
          rows: [
            ['machen', 'gemacht', 'haben', 'Ich habe das gemacht.'],
            ['essen', 'gegessen', 'haben', 'Wir haben Pizza gegessen.'],
            ['trinken', 'getrunken', 'haben', 'Er hat Kaffee getrunken.'],
            ['gehen', 'gegangen', 'sein', 'Sie ist nach Hause gegangen.'],
            ['fliegen', 'geflogen', 'sein', 'Ich bin nach Berlin geflogen.'],
            ['bleiben', 'geblieben', 'sein', 'Wir sind zu Hause geblieben.'],
          ],
        },
        examples: [
          { de: 'Am Samstag habe ich eingekauft.', fa: 'شنبه خرید کردم. (پیشوند قبل از ge می‌آید: ein-ge-kauft)' },
        ],
        commonMistake: {
          wrong: 'Ich habe nach Berlin gefahren.',
          right: 'Ich bin nach Berlin gefahren.',
          reasonFa: 'fahren فعل حرکت به مقصد است پس فعل کمکی آن همیشه sein است.',
        },
      },
    ],
    dialogue: [
      { speaker: 'Katja', roleFa: 'همکار', de: 'Na, wie war dein Wochenende?', fa: 'خب، آخر هفته‌ات چطور بود؟', phonetic: 'نا، وی وار داین وُخن‌اِنده؟' },
      { speaker: 'Omid', roleFa: 'زبان‌آموز', de: 'Super! Am Samstag bin ich mit Freunden an den See gefahren.', fa: 'عالی! شنبه با دوستان رفتیم کنار دریاچه.', phonetic: 'زوپر! آم زامستاگ بین ایش...' },
      { speaker: 'Katja', roleFa: 'همکار', de: 'Cool! Habt ihr dort geschwommen?', fa: 'باحاله! آنجا شنا کردید؟', phonetic: 'کول! هاپت ایر دُرت گِش‌وُمِن؟' },
      { speaker: 'Omid', roleFa: 'زبان‌آموز', de: 'Ja, und danach haben wir gegrillt und viel gelacht.', fa: 'بله و بعدش کباب درست کردیم و کلی خندیدیم.', phonetic: 'یا، اوند داناخ هابن ویر گِگریلت...' },
    ],
    listening: {
      titleFa: 'شنیدار: خاطره سفر کوتاه',
      scenarioFa: 'شنیدن توضیح دیروز و دیشب.',
      lines: [
        { speaker: 'Lina', de: 'Gestern habe ich meinen Schlüssel im Büro vergessen.', fa: 'دیروز کلیدم را در دفتر جا گذاشتم.' },
        { speaker: 'Lina', de: 'Deshalb bin ich abends zu meiner Schwester gegangen und habe dort geschlafen.', fa: 'به همین دلیل شب رفتم خانه خواهرم و آنجا خوابیدم.' },
      ],
      comprehension: [
        { questionFa: 'لینا چرا به خانه خواهرش رفت؟', options: ['مهمانی بود', 'کلیدش را جا گذاشته بود', 'مریض بود', 'تولد بود'], answerIndex: 1, explanationFa: 'Schlüssel im Büro vergessen.' },
      ],
    },
    reading: {
      titleDe: 'Ein unvergesslicher Sonntag',
      titleFa: 'یک یکشنبه فراموش‌نشدنی',
      textDe: 'Letzten Sonntag bin ich früh aufgestanden und habe ein großes Frühstück gemacht. Danach sind meine Familie und ich in die Berge gefahren. Wir haben drei Stunden gewandert und wunderschöne Fotos gemacht. Abends waren wir müde, aber sehr glücklich.',
      textFa: 'یکشنبه گذشته زود بیدار شدم و صبحانه مفصلی درست کردم. بعد از آن من و خانواده‌ام به کوهستان رفتیم. سه ساعت پیاده‌روی کوهستانی کردیم و عکس‌های خیلی زیبایی گرفتیم. شب خسته اما بسیار خوشحال بودیم.',
      questions: [
        { questionFa: 'آن‌ها چند ساعت کوه‌پیمایی کردند؟', options: ['یک ساعت', 'دو ساعت', 'سه ساعت', 'چهار ساعت'], answerIndex: 2, explanationFa: 'Wir haben drei Stunden gewandert.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: آخر هفته گذشته من',
      promptFa: 'در ۵ جمله با زمان Perfekt بنویسید آخر هفته گذشته چه کارهایی کردید.',
      hintsFa: ['bin ... gefahren / gegangen', 'habe ... gemacht / gegessen / besucht'],
      sampleAnswerDe: 'Am Freitagabend habe ich einen Film gesehen. Am Samstag habe ich eingekauft und meine Freunde besucht. Am Sonntag bin ich spazieren gegangen und habe lange geschlafen.',
      sampleAnswerFa: 'جمعه شب فیلم دیدم. شنبه خرید کردم و به دیدن دوستانم رفتم. یکشنبه پیاده‌روی کردم و زیاد خوابیدم.',
    },
    speakingPrompts: [
      { promptFa: 'سه کاری را که دیروز انجام دادید با Perfekt بیان کنید.', starterDe: 'Gestern habe ich...', modelDe: 'Gestern habe ich früh gefrühstückt, Deutsch gelernt und meine Mutter angerufen.', modelFa: 'دیروز زود صبحانه خوردم، آلمانی خواندم و به مادرم زنگ زدم.' },
    ],
    audioSummaryText: 'Gestern habe ich Deutsch gelernt. Ich bin nach Berlin gefahren. Ich habe meine Freunde besucht. Wir sind zu Hause geblieben.',
  },
  {
    id: 'a2-2',
    level: 'a2',
    order: 2,
    titleFa: 'سفر، ایستگاه قطار و آدرس‌پرسی',
    titleDe: 'Unterwegs, Bahnhof und Wegbeschreibung',
    durationMin: 24,
    summaryFa: 'مکالمه کامل برای خرید بلیط قطار، پرسیدن سکو و تاخیر قطار، و دادن آدرس دقیق در شهر با حروف اضافه مکانی.',
    objectivesFa: [
      'پرسیدن آدرس و فهمیدن جهت‌ها (rechts, links, geradeaus)',
      'درک اعلامیه‌های ایستگاه قطار (Gleis, Verspätung, umsteigen)',
      'رزرو بلیط یک‌طرفه و رفت‌وبرگشت',
    ],
    skills: ['listening', 'speaking', 'vocabulary', 'reading'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'a22-v1',
        titleFa: 'واژگان کلیدی ایستگاه قطار آلمان',
        subtitleDe: 'Am Bahnhof in Deutschland',
        narrationFa: 'در سفر با قطار در آلمان چهار کلمه کلیدی همیشه به گوش می‌رسد: Gleis یعنی سکو، Verspätung یعنی تاخیر، umsteigen یعنی تعویض خط و Anschluss یعنی قطار بعدی.',
        narrationDe: 'Achtung auf Gleis vier! Der Zug hat zehn Minuten Verspätung.',
        durationSec: 15,
        visualType: 'concept',
        keyPoints: [
          { de: 'das Gleis', fa: 'سکوی حرکت قطار' },
          { de: 'die Verspätung', fa: 'تاخیر قطار یا پرواز' },
          { de: 'umsteigen', fa: 'قطار یا اتوبوس عوض کردن' },
          { de: 'einfach / hin und zurück', fa: 'یک‌طرفه / رفت و برگشت' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-a22-1', de: 'Bahnhof', article: 'der', plural: 'die Bahnhöfe', fa: 'ایستگاه قطار', phonetic: 'در بان‌هوف', pos: 'اسم', level: 'a2', category: 'سفر', examples: [{ de: 'Der Bahnhof ist zehn Minuten entfernt.', fa: 'ایستگاه قطار ده دقیقه فاصله دارد.' }, { de: 'Wir treffen uns am Hauptbahnhof.', fa: 'در ایستگاه مرکزی قطار هم را می‌بینیم.' }] },
      { id: 'v-a22-2', de: 'Gleis', article: 'das', plural: 'die Gleise', fa: 'سکو (قطار)', phonetic: 'داس گلایس', pos: 'اسم', level: 'a2', category: 'سفر', examples: [{ de: 'Der Zug fährt von Gleis 7 ab.', fa: 'قطار از سکوی ۷ حرکت می‌کند.' }, { de: 'Welches Gleis ist nach München?', fa: 'کدام سکو به سمت مونیخ است؟' }] },
      { id: 'v-a22-3', de: 'Verspätung', article: 'die', plural: 'die Verspätungen', fa: 'تأخیر', phonetic: 'دی فِرشپِتونگ', pos: 'اسم', level: 'a2', category: 'سفر', examples: [{ de: 'Der ICE hat zwanzig Minuten Verspätung.', fa: 'قطار سریع‌السیر ۲۰ دقیقه تاخیر دارد.' }, { de: 'Entschuldigung für die Verspätung.', fa: 'بابت تاخیر عذرخواهی می‌کنم.' }] },
      { id: 'v-a22-4', de: 'umsteigen', fa: 'تعویض وسیله نقلیه / خط', phonetic: 'اوم‌شتایگِن', pos: 'فعل', level: 'a2', category: 'سفر', conjugation: 'Perfekt: ist umgestiegen', examples: [{ de: 'Sie müssen in Frankfurt umsteigen.', fa: 'شما باید در فرانکفورت قطار عوض کنید.' }, { de: 'Gibt es einen Zug ohne Umsteigen?', fa: 'قطار مستقیم بدون تعویض هست؟' }] },
      { id: 'v-a22-5', de: 'geradeaus', fa: 'مستقیم / صاف به جلو', phonetic: 'گِراده‌آوس', pos: 'قید', level: 'a2', category: 'آدرس', examples: [{ de: 'Gehen Sie immer geradeaus.', fa: 'همیشه مستقیم بروید.' }, { de: 'Die Bank ist geradeaus links.', fa: 'بانک مستقیم سمت چپ است.' }] },
      { id: 'v-a22-6', de: 'Fahrkarte', article: 'die', plural: 'die Fahrkarten', fa: 'بلیط (قطار/اتوبوس)', phonetic: 'دی فارکارته', pos: 'اسم', level: 'a2', category: 'سفر', examples: [{ de: 'Ich kaufe eine Fahrkarte am Automaten.', fa: 'یک بلیط از دستگاه خودکار می‌خرم.' }, { de: 'Ihre Fahrkarte, bitte!', fa: 'بلیط شما لطفاً!' }] },
    ],
    grammarPoints: [
      {
        title: 'حروف اضافه حرکتی: nach, zu, in, an',
        summaryFa: 'به تفاوت کشور/شهر (nach)، شخص/مکان خاص (zu) و داخل مکان (in) دقت کنید.',
        tier: 'متوسط',
        table: {
          headers: ['حرف اضافه', 'کاربرد', 'مثال'],
          rows: [
            ['nach', 'شهرها و کشورهای بدون آرتیکل / خانه', 'Ich fahre nach Berlin / nach Hause.'],
            ['in + Akk', 'کشورهای آرتیکل‌دار / داخل ساختمان', 'Ich fliege in die Schweiz / gehe ins Kino.'],
            ['zu + Dat', 'افراد / مشاغل / ایستگاه', 'Ich gehe zum Arzt / zum Bahnhof.'],
            ['mit + Dat', 'وسایل نقلیه', 'Ich fahre mit dem Bus / mit der U-Bahn.'],
          ],
        },
        examples: [
          { de: 'Wie komme ich zum Bahnhof?', fa: 'چطور به ایستگاه قطار بروم؟' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Reisender', roleFa: 'مسافر', de: 'Entschuldigung, wie komme ich zur U-Bahn-Station?', fa: 'ببخشید، چطور به ایستگاه مترو بروم؟', phonetic: 'انتشولدیگونگ، وی کُمه ایش تسور او-بان‌اشتاتسیون؟' },
      { speaker: 'Einwohner', roleFa: 'شهروند', de: 'Gehen Sie zuerst geradeaus und an der Kreuzung links.', fa: 'ابتدا مستقیم بروید و سر چهارراه به چپ بپیچید.', phonetic: 'گِهِن زی تسوئرست گراده‌آوس...' },
      { speaker: 'Reisender', roleFa: 'مسافر', de: 'Ist es weit?', fa: 'دور است؟', phonetic: 'ایست اس وایت؟' },
      { speaker: 'Einwohner', roleFa: 'شهروند', de: 'Nein, nur fünf Minuten zu Fuß.', fa: 'نه، فقط پنج دقیقه پیاده.', phonetic: 'ناین، نور فونف مینوتِن تسو فوس.' },
    ],
    listening: {
      titleFa: 'شنیدار: اعلامیه بلندگوی ایستگاه',
      scenarioFa: 'اعلام تغییر سکو و تاخیر قطار.',
      lines: [
        { speaker: 'Ansage', de: 'Achtung an Gleis fünf! Der Regionalexpress nach Stuttgart hat heute fünfzehn Minuten Verspätung.', fa: 'توجه در سکوی پنج! قطار منطقه‌ای به مقصد اشتوتگارت امروز ۱۵ دقیقه تاخیر دارد.' },
        { speaker: 'Ansage', de: 'Der Zug fährt heute ausnahmsweise von Gleis acht ab.', fa: 'این قطار امروز به طور استثنا از سکوی هشت حرکت می‌کند.' },
      ],
      comprehension: [
        { questionFa: 'قطار امروز از کدام سکو حرکت می‌کند؟', options: ['سکوی ۵', 'سکوی ۷', 'سکوی ۸', 'سکوی ۱۵'], answerIndex: 2, explanationFa: 'von Gleis acht ab.' },
      ],
    },
    reading: {
      titleDe: 'Mit dem Zug durch Deutschland',
      titleFa: 'سفر با قطار در سراسر آلمان',
      textDe: 'Eine Zugreise durch Deutschland ist sehr bequem. Man kauft die Fahrkarte oft online. Wichtig ist, dass man rechtzeitig am Bahnhof ist und auf die Anzeigetafel schaut. Wenn ein Zug Verspätung hat, verpasst man manchmal den Anschluss.',
      textFa: 'سفر با قطار در آلمان بسیار راحت است. آدم معمولاً بلیط را آنلاین می‌خرد. مهم این است که به موقع در ایستگاه باشید و به تابلو اعلانات نگاه کنید. وقتی قطار تاخیر دارد، گاهی قطار بعدی را از دست می‌دهید.',
      questions: [
        { questionFa: 'به چه چیزی باید در ایستگاه دقت کرد؟', options: ['مغازه', 'تابلو اعلانات (Anzeigetafel)', 'پارک', 'بلیت کاغذی'], answerIndex: 1, explanationFa: 'auf die Anzeigetafel schaut.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: پرسیدن مسیر به هتل',
      promptFa: 'در ۴ جمله از یک کارمند اطلاعات بخواهید مسیر تا هتل مرکزی و ایستگاه اتوبوس را توضیح دهد.',
      hintsFa: ['Wie komme ich ...?', 'Muss ich umsteigen?'],
      sampleAnswerDe: 'Entschuldigung, können Sie mir helfen? Wie komme ich zum Hotel Zentrum? Muss ich mit der U-Bahn fahren oder kann ich zu Fuß gehen? Vielen Dank!',
      sampleAnswerFa: 'ببخشید می‌توانید کمکم کنید؟ چطور به هتل سنتروم بروم؟ باید با مترو بروم یا پیاده می‌شود؟ خیلی ممنون!',
    },
    speakingPrompts: [
      { promptFa: 'یک بلیط رفت‌وبرگشت به برلین بخرید و درباره تعویض خط بپرسید.', starterDe: 'Einmal hin und zurück...', modelDe: 'Ich möchte eine Fahrkarte nach Berlin, hin und zurück. Muss ich umsteigen?', modelFa: 'یک بلیط رفت‌وبرگشت به برلین می‌خواهم. باید خط عوض کنم؟' },
    ],
    audioSummaryText: 'Entschuldigung, wie komme ich zum Bahnhof? Gehen Sie geradeaus und dann links. Der Zug fährt von Gleis acht ab und hat zehn Minuten Verspätung.',
  },
  {
    id: 'a2-3',
    level: 'a2',
    order: 3,
    titleFa: 'پزشک، سلامت و افعال معین (Modalverben)',
    titleDe: 'Beim Arzt, Gesundheit und Modalverben',
    durationMin: 23,
    summaryFa: 'نام اعضای بدن، گرفتن وقت پزشک، توضیح علائم بیماری و صرف دقیق ۶ فعل معین (können, müssen, dürfen, sollen, wollen, möchten).',
    objectivesFa: [
      'گرفتن وقت پزشک و توصیف دقیق درد و علائم',
      'کاربرد صحیح Modalverben با مصدر در انتهای جمله',
      'درک توصیه‌های پزشک با فعل sollen',
    ],
    skills: ['speaking', 'grammar', 'vocabulary', 'listening'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'a23-v1',
        titleFa: 'ساختار افعال معین (Modalverben)',
        subtitleDe: 'Modalverb (Pos 2) + ... + Infinitiv (Ende)',
        narrationFa: 'در آلمانی فعل معین (مثل باید یا می‌توانم) صرف می‌شود و جایگاه دوم می‌گیرد و فعل اصلی به شکل ساده (مصدر) به انتهای جمله می‌رود.',
        narrationDe: 'Du musst viel Tee trinken. Sie sollen im Bett bleiben.',
        durationSec: 15,
        visualType: 'table',
        keyPoints: [
          { de: 'müssen', fa: 'اجبار (باید)' },
          { de: 'sollen', fa: 'توصیه پزشک / پیشنهاد (بهتر است که...)' },
          { de: 'dürfen', fa: 'اجازه / ممنوعیت (مجاز بودن)' },
          { de: 'können', fa: 'توانایی / امکان (توانستن)' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-a23-1', de: 'Arzt', article: 'der', plural: 'die Ärzte', fa: 'پزشک / دکتر', phonetic: 'در آرتست', pos: 'اسم', level: 'a2', category: 'سلامت', examples: [{ de: 'Ich muss morgen zum Arzt gehen.', fa: 'فردا باید بروم دکتر.' }, { de: 'Der Arzt hat mich untersucht.', fa: 'پزشک مرا معاینه کرد.' }] },
      { id: 'v-a23-2', de: 'Termin', article: 'der', plural: 'die Termine', fa: 'وقت ملاقات / نوبت', phonetic: 'در تِرمین', pos: 'اسم', level: 'a2', category: 'سلامت', examples: [{ de: 'Ich möchte einen Termin vereinbaren.', fa: 'می‌خواهم یک وقت ملاقات بگیرم.' }, { de: 'Ich habe um 10 Uhr einen Termin.', fa: 'ساعت ۱۰ وقت دارم.' }] },
      { id: 'v-a23-3', de: 'Kopfschmerzen', article: 'die', fa: 'سردرد (همیشه جمع)', phonetic: 'دی کُپف‌شمِرتسِن', pos: 'اسم', level: 'a2', category: 'سلامت', examples: [{ de: 'Ich habe starke Kopfschmerzen.', fa: 'سردرد شدیدی دارم.' }, { de: 'Bei Kopfschmerzen solltest du dich ausruhen.', fa: 'در صورت سردرد باید استراحت کنی.' }] },
      { id: 'v-a23-4', de: 'Fieber', article: 'das', fa: 'تب', phonetic: 'داس فیبِر', pos: 'اسم', level: 'a2', category: 'سلامت', examples: [{ de: 'Mein Kind hat hohes Fieber.', fa: 'بچه‌ام تب بالایی دارد.' }, { de: 'Hast du Fieber gemessen?', fa: 'تبت را گرفتی؟' }] },
      { id: 'v-a23-5', de: 'Medikament', article: 'das', plural: 'die Medikamente', fa: 'دارو', phonetic: 'داس مدیکامِنت', pos: 'اسم', level: 'a2', category: 'سلامت', examples: [{ de: 'Nehmen Sie das Medikament dreimal täglich.', fa: 'این دارو را روزی سه بار مصرف کنید.' }, { de: 'In der Apotheke bekomme ich das Medikament.', fa: 'دارو را از داروخانه می‌گیرم.' }] },
      { id: 'v-a23-6', de: 'gesund', fa: 'سالم / تندرست', phonetic: 'گِزونت', pos: 'صفت', level: 'a2', category: 'سلامت', examples: [{ de: 'Obst und Gemüse sind sehr gesund.', fa: 'میوه و سبزیجات خیلی سالم هستند.' }, { de: 'Werd bald gesund! (Gute Besserung!)', fa: 'زود خوب شو!' }] },
    ],
    grammarPoints: [
      {
        title: 'تفاوت müssen و nicht dürfen',
        summaryFa: 'دقت کنید منفی müssen یعنی «اجبار نیست» (nicht müssen)، اما منفی dürfen یعنی «ممنوع است» (nicht dürfen).',
        tier: 'متوسط',
        examples: [
          { de: 'Hier darf man nicht rauchen.', fa: 'اینجا سیگار کشیدن ممنوع است.' },
          { de: 'Du musst heute nicht kochen.', fa: 'امروز مجبور نیستی آشپزی کنی.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Arzt', roleFa: 'پزشک', de: 'Guten Tag! Was fehlt Ihnen?', fa: 'روز بخیر! چه مشکلی دارید؟', phonetic: 'گوتن تاگ! واس فلت اینن؟' },
      { speaker: 'Patient', roleFa: 'بیمار', de: 'Ich habe seit gestern Fieber und starke Halsschmerzen.', fa: 'از دیروز تب و گلودرد شدید دارم.', phonetic: 'ایش هابه زایت گسترن فیبر...' },
      { speaker: 'Arzt', roleFa: 'پزشک', de: 'Sie haben eine Erkältung. Sie sollen drei Tage im Bett bleiben.', fa: 'سرماخوردگی دارید. باید سه روز در رختخواب بمانید.', phonetic: 'زی هابن آینه ارکلتونگ.' },
    ],
    listening: {
      titleFa: 'شنیدار: توصیه‌های داروخانه',
      scenarioFa: 'داروساز نحوه مصرف قرص را توضیح می‌دهد.',
      lines: [
        { speaker: 'Apothekerin', de: 'Nehmen Sie morgens und abends eine Tablette nach dem Essen.', fa: 'صبح و شب یک قرص بعد از غذا مصرف کنید.' },
        { speaker: 'Apothekerin', de: 'Trinken Sie dazu viel Wasser und ruhen Sie sich gut aus.', fa: 'همراه آن آب زیاد بنوشید و خوب استراحت کنید.' },
      ],
      comprehension: [
        { questionFa: 'قرص را چه زمانی باید مصرف کرد؟', options: ['قبل از خواب فقط', 'قبل از غذا', 'صبح و شب بعد از غذا', 'ظهر'], answerIndex: 2, explanationFa: 'morgens und abends nach dem Essen.' },
      ],
    },
    reading: {
      titleDe: 'Gute Besserung!',
      titleFa: 'بهبودی سریع!',
      textDe: 'In Deutschland braucht man bei einem Arztbesuch die Krankenkassenkarte. Wenn man krank ist und nicht arbeiten kann, gibt der Arzt eine Krankschreibung für den Arbeitgeber. Ein wichtiger Rat: Bei Fieber sollte man immer viel trinken.',
      textFa: 'در آلمان هنگام مراجعه به پزشک به کارت بیمه سلامت نیاز دارید. وقتی بیمار هستید و نمی‌توانید کار کنید، پزشک گواهی استعلاجی برای کارفرما می‌دهد. یک توصیه مهم: در هنگام تب همیشه باید مایعات زیاد بنوشید.',
      questions: [
        { questionFa: 'کدام مدرک در مطب پزشک لازم است؟', options: ['پاسپورت', 'کارت بیمه سلامت', 'گواهی رانندگی', 'بلیت قطار'], answerIndex: 1, explanationFa: 'die Krankenkassenkarte.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: ایمیل غیبت از کلاس یا کار به دلیل بیماری',
      promptFa: 'به استاد یا مدیرتان ایمیل کوتاه بنویسید و بگویید به دلیل سرماخوردگی امروز نمی‌توانید بیایید.',
      hintsFa: ['Leider bin ich krank.', 'Ich muss zum Arzt gehen.'],
      sampleAnswerDe: 'Sehr geehrte Frau Müller, leider bin ich heute krank und habe Fieber. Ich kann nicht zum Unterricht kommen und gehe zum Arzt. Viele Grüße, Reza',
      sampleAnswerFa: 'خانم مولر گرامی، متاسفانه امروز بیمار هستم و تب دارم. نمی‌توانم در کلاس حاضر شوم و به پزشک می‌روم. با احترام، رضا',
    },
    speakingPrompts: [
      { promptFa: 'با مطب پزشک تماس بگیرید و برای فردا وقت بگیرید.', starterDe: 'Ich möchte einen Termin...', modelDe: 'Guten Tag! Ich habe Kopfschmerzen und möchte bitte für morgen einen Termin vereinbaren.', modelFa: 'روز بخیر! سردرد دارم و می‌خواهم برای فردا وقت بگیرم.' },
    ],
    audioSummaryText: 'Ich habe Kopfschmerzen und Fieber. Ich muss zum Arzt gehen. Sie sollen viel Wasser trinken. Gute Besserung!',
  },
  {
    id: 'a2-4',
    level: 'a2',
    order: 4,
    titleFa: 'حالت Dativ، مقایسه صفات و اوقات فراغت',
    titleDe: 'Dativ, Komparativ und Hobbys',
    durationMin: 25,
    summaryFa: 'تسلط کامل بر حالت مفعولی باواسطه (Dativ)، افعال محبوب Dativ (helfen, danken, gefallen) و روش مقایسه صفات (gut → besser → am besten).',
    objectivesFa: [
      'تبدیل دقیق آرتیکل‌ها در حالت Dativ (der→dem, die→der, das→dem, جمع→den + -n)',
      'کاربرد صحیح افعال پرکاربرد Dativ در مکالمه',
      'ساخت صفت تفضیلی (Komparativ) و عالی (Superlativ)',
    ],
    skills: ['grammar', 'vocabulary', 'speaking', 'reading'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'a24-v1',
        titleFa: 'تغییرات آرتیکل در Dativ',
        subtitleDe: 'dem · der · dem · den (+n)',
        narrationFa: 'در Dativ هر چهار آرتیکل تغییر می‌کنند: مذکر و خنثی dem می‌شوند، مؤنث der می‌شود و جمع den می‌شود و در صورت امکان یک n هم به آخر اسم اضافه می‌گردد.',
        narrationDe: 'Ich helfe dem Mann. Ich danke der Frau. Das gefällt den Kindern.',
        durationSec: 16,
        visualType: 'table',
        keyPoints: [
          { de: 'der/das → dem (einem)', fa: 'مذکر و خنثی' },
          { de: 'die → der (einer)', fa: 'مؤنث' },
          { de: 'die (جمع) → den + n', fa: 'جمع (به جز اسامی ختم به -s یا -n)' },
        ],
        tablePreview: {
          headers: ['جنسیت', 'Nominativ', 'Akkusativ', 'Dativ'],
          rows: [
            ['مذکر', 'der', 'den', 'dem'],
            ['مؤنث', 'die', 'die', 'der'],
            ['خنثی', 'das', 'das', 'dem'],
            ['جمع', 'die', 'die', 'den (+n)'],
          ],
        },
      },
    ],
    vocabulary: [
      { id: 'v-a24-1', de: 'helfen', fa: 'کمک کردن (+ Dativ)', phonetic: 'هِلفِن', pos: 'فعل', level: 'a2', category: 'افعال Dativ', conjugation: 'ich helfe · du hilfst · er hilft', examples: [{ de: 'Kann ich Ihnen helfen?', fa: 'می‌توانم به شما کمک کنم؟' }, { de: 'Ich helfe meinem Bruder.', fa: 'به برادرم کمک می‌کنم.' }] },
      { id: 'v-a24-2', de: 'gefallen', fa: 'خوش آمدن / پسندیده شدن (+ Dativ)', phonetic: 'گِفالِن', pos: 'فعل', level: 'a2', category: 'افعال Dativ', examples: [{ de: 'Die Stadt gefällt mir sehr gut.', fa: 'این شهر خیلی به دلم می‌نشیند.' }, { de: 'Gefällt dir meine neue Jacke?', fa: 'از کت جدیدم خوشت می‌آید؟' }] },
      { id: 'v-a24-3', de: 'gehören', fa: 'تعلق داشتن (+ Dativ)', phonetic: 'گِهُیرِن', pos: 'فعل', level: 'a2', category: 'افعال Dativ', examples: [{ de: 'Wem gehört diese Tasche?', fa: 'این کیف مال کیست؟' }, { de: 'Das Handy gehört mir.', fa: 'گوشی مال من است.' }] },
      { id: 'v-a24-4', de: 'Freizeit', article: 'die', fa: 'اوقات فراغت', phonetic: 'دی فرایتسایت', pos: 'اسم', level: 'a2', category: 'سرگرمی', examples: [{ de: 'In meiner Freizeit lese ich gern.', fa: 'در اوقات فراغت دوست دارم کتاب بخوانم.' }, { de: 'Ich habe leider wenig Freizeit.', fa: 'متاسفانه وقت آزاد کمی دارم.' }] },
      { id: 'v-a24-5', de: 'lieber', fa: 'ترجیحاً / بیشتر (تفضیلی gern)', phonetic: 'لیبِر', pos: 'قید', level: 'a2', category: 'مقایسه', examples: [{ de: 'Ich trinke lieber Tee als Kaffee.', fa: 'چای را به قهوه ترجیح می‌دهم.' }, { de: 'Fährst du lieber Zug?', fa: 'ترجیح می‌دهی با قطار بروی؟' }] },
      { id: 'v-a24-6', de: 'besser', fa: 'بهتر (تفضیلی gut)', phonetic: 'بِسِر', pos: 'صفت', level: 'a2', category: 'مقایسه', examples: [{ de: 'Heute geht es mir schon besser.', fa: 'امروز حالم بهتر است.' }, { de: 'Mein Deutsch wird jeden Tag besser.', fa: 'آلمانی من هر روز بهتر می‌شود.' }] },
    ],
    grammarPoints: [
      {
        title: 'مقایسه صفات بی‌قاعده مهم',
        summaryFa: 'این چهار مقایسه پرکاربردترین الگوهای مکالمه روزانه هستند.',
        tier: 'متوسط',
        table: {
          headers: ['ساده', 'تفضیلی (-er)', 'عالی (am ...-sten)'],
          rows: [
            ['gut (خوب)', 'besser', 'am besten'],
            ['gern (با علاقه)', 'lieber', 'am liebsten'],
            ['viel (زیاد)', 'mehr', 'am meisten'],
            ['groß (بزرگ)', 'größer', 'am größten'],
          ],
        },
        examples: [
          { de: 'Berlin ist größer als Köln.', fa: 'برلین بزرگ‌تر از کلن است.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Tobias', roleFa: 'دوست', de: 'Wie gefällt dir dein neuer Job?', fa: 'از شغل جدیدت خوشت می‌آید؟', phonetic: 'وی گِفلت دیر داین نویر جُب؟' },
      { speaker: 'Nazanin', roleFa: 'زبان‌آموز', de: 'Er gefällt mir viel besser als mein alter Job!', fa: 'خیلی بیشتر از کار قبلی‌ام دوستش دارم!', phonetic: 'اِر گفلت میر فیل بِسِر...' },
      { speaker: 'Tobias', roleFa: 'دوست', de: 'Das freut mich! Ich helfe dir gern beim Umzug.', fa: 'خوشحالم! با کمال میل در اسباب‌کشی کمکت می‌کنم.', phonetic: 'ایش هِلفه دیر گرن.' },
    ],
    listening: {
      titleFa: 'شنیدار: سرگرمی و ترجیحات',
      scenarioFa: 'شنیدن ترجیحات ورزشی دو دوست.',
      lines: [
        { speaker: 'Ben', de: 'Ich spiele gern Fußball, aber ich schwimme noch lieber.', fa: 'دوست دارم فوتبال بازی کنم، ولی شنا را بیشتر دوست دارم.' },
        { speaker: 'Ben', de: 'Am liebsten wandere ich am Sonntag in der Natur.', fa: 'بیشتر از همه دوست دارم یکشنبه‌ها در طبیعت پیاده‌روی کنم.' },
      ],
      comprehension: [
        { questionFa: 'بن بیشتر از همه کدام فعالیت را دوست دارد؟', options: ['فوتبال', 'شنا', 'پیاده‌روی در طبیعت', 'سینما'], answerIndex: 2, explanationFa: 'Am liebsten wandere ich.' },
      ],
    },
    reading: {
      titleDe: 'Hilfe unter Nachbarn',
      titleFa: 'کمک میان همسایه‌ها',
      textDe: 'In meinem Haus wohnen sehr nette Nachbarn. Gestern habe ich der älteren Dame im Erdgeschoss geholfen. Ich habe ihre Einkaufstaschen getragen. Sie hat mir herzlich gedankt und mir ein Stück selbstgebackenen Kuchen geschenkt. Das hat mir sehr gefallen!',
      textFa: 'در ساختمان من همسایه‌های بسیار مهربانی زندگی می‌کنند. دیروز به خانم مسن طبقه همکف کمک کردم. ساک‌های خریدش را حمل کردم. او از من صمیمانه تشکر کرد و یک تکه کیک خانگی به من هدیه داد. این اتفاق خیلی به دلم نشست!',
      questions: [
        { questionFa: 'خانم همسایه در کدام طبقه زندگی می‌کند؟', options: ['همکف', 'طبقه دوم', 'طبقه سوم', 'زیرزمین'], answerIndex: 0, explanationFa: 'im Erdgeschoss (طبقه همکف).' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: مقایسه دو شهر یا دو سرگرمی',
      promptFa: 'با استفاده از besser, lieber, größer دو شهر یا دو سرگرمی را با هم مقایسه کنید.',
      hintsFa: ['... ist größer als ...', 'Ich mag ... lieber als ...'],
      sampleAnswerDe: 'Ich lese gern Bücher, aber ich reise noch lieber. Am liebsten fahre ich ans Meer. Der Sommer gefällt mir besser als der Winter.',
      sampleAnswerFa: 'کتاب خواندن را دوست دارم، ولی سفر را بیشتر دوست دارم. از همه بیشتر دوست دارم به دریا بروم. تابستان را بیشتر از زمستان دوست دارم.',
    },
    speakingPrompts: [
      { promptFa: 'با فعل gefallen بگویید کدام شهر آلمان را دوست دارید.', starterDe: 'Mir gefällt...', modelDe: 'München gefällt mir sehr gut, weil es dort viele Parks gibt.', modelFa: 'مونیخ خیلی به دلم می‌نشیند چون پارک‌های زیادی دارد.' },
    ],
    audioSummaryText: 'Ich helfe meinem Freund. Die Stadt gefällt mir besser. Ich trinke lieber Tee als Kaffee. Am liebsten lerne ich Deutsch.',
  },
];
