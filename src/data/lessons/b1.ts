import { Lesson } from '../../types';

export const B1_LESSONS: Lesson[] = [
  {
    id: 'b1-1',
    level: 'b1',
    order: 1,
    titleFa: 'جملات پیرو (Nebensätze): weil, dass, wenn, obwohl',
    titleDe: 'Nebensätze und Meinung äußern',
    durationMin: 26,
    summaryFa: 'تسلط کامل بر اتصال جملات با حروف ربط پیرو (فعل صرف‌شده همیشه به آخر جمله می‌رود) و بیان نظر شخصی و استدلال در سطح B1.',
    objectivesFa: [
      'چینش دقیق فعل در انتهای جمله پیرو با weil, dass, wenn, obwohl',
      'استفاده از عبارات حرفه‌ای بیان عقیده (Meiner Meinung nach...)',
      'تبدیل جملات ساده به متن‌های منسجم و منطقی',
    ],
    skills: ['grammar', 'speaking', 'writing', 'reading'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'b11-v1',
        titleFa: 'قانون آهنین جملات پیرو (Nebensätze)',
        subtitleDe: 'Konnektor + Subjekt + ... + konjugiertes Verb (Ende!)',
        narrationFa: 'در جملات پیرو که با weil (چون)، dass (که)، wenn (اگر/وقتی) و obwohl (اگرچه) شروع می‌شوند، یک ویرگول می‌گذاریم و فعل صرف‌شده دقیقاً به آخر جمله پرواز می‌کند!',
        narrationDe: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. Obwohl es regnet, gehen wir spazieren.',
        durationSec: 17,
        visualType: 'concept',
        keyPoints: [
          { de: 'weil (چون/زیرا)', fa: 'علت: ..., weil ich Zeit habe.' },
          { de: 'dass (که)', fa: 'گزاره: Ich denke, dass Deutsch logisch ist.' },
          { de: 'wenn (اگر/هرگاه)', fa: 'شرط یا زمان: ..., wenn du möchtest.' },
          { de: 'obwohl (اگرچه/با وجود اینکه)', fa: 'تضاد: ..., obwohl es teuer ist.' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b11-1', de: 'Meinung', article: 'die', plural: 'die Meinungen', fa: 'نظر / عقیده', phonetic: 'دی ماینونگ', pos: 'اسم', level: 'b1', category: 'بحث و نظر', examples: [{ de: 'Meiner Meinung nach ist diese Lösung sinnvoll.', fa: 'به نظر من این راه‌حل منطقی است.' }, { de: 'Ich respektiere deine Meinung.', fa: 'به نظرت احترام می‌گذارم.' }] },
      { id: 'v-b11-2', de: 'obwohl', fa: 'اگرچه / با وجود اینکه', phonetic: 'اُپ‌وُل', pos: 'حرف ربط', level: 'b1', category: 'ربط‌دهنده‌ها', examples: [{ de: 'Er arbeitet weiter, obwohl er müde ist.', fa: 'با اینکه خسته است به کارش ادامه می‌دهد.' }, { de: 'Obwohl es kalt war, sind wir geschwommen.', fa: 'با وجود اینکه سرد بود شنا کردیم.' }] },
      { id: 'v-b11-3', de: 'Vorteil', article: 'der', plural: 'die Vorteile', fa: 'مزیت / فایده', phonetic: 'در فُرتایل', pos: 'اسم', level: 'b1', category: 'استدلال', examples: [{ de: 'Homeoffice hat viele Vorteile.', fa: 'دورکاری مزایای زیادی دارد.' }, { de: 'Ein großer Vorteil ist die Flexibilität.', fa: 'یک مزیت بزرگ انعطاف‌پذیری است.' }] },
      { id: 'v-b11-4', de: 'Nachteil', article: 'der', plural: 'die Nachteile', fa: 'عیب / ضرر', phonetic: 'در ناخ‌تایل', pos: 'اسم', level: 'b1', category: 'استدلال', examples: [{ de: 'Jede Technik hat auch Nachteile.', fa: 'هر فناوری معایبی هم دارد.' }, { de: 'Der Nachteil ist der hohe Preis.', fa: 'عیب آن قیمت بالا است.' }] },
      { id: 'v-b11-5', de: 'überzeugen', fa: 'متقاعد کردن', phonetic: 'اوبِرتسُیگِن', pos: 'فعل', level: 'b1', category: 'استدلال', examples: [{ de: 'Sein Argument hat mich überzeugt.', fa: 'استدلالش مرا متقاعد کرد.' }, { de: 'Ich bin davon überzeugt.', fa: 'من از آن کاملاً مطمئن/متقاعد هستم.' }] },
      { id: 'v-b11-6', de: 'Erfahrung', article: 'die', plural: 'die Erfahrungen', fa: 'تجربه', phonetic: 'دی اِر فارونگ', pos: 'اسم', level: 'b1', category: 'کار و زندگی', examples: [{ de: 'Ich habe gute Erfahrungen gesammelt.', fa: 'تجربه‌های خوبی به دست آورده‌ام.' }, { de: 'Haben Sie Erfahrung in diesem Bereich?', fa: 'در این زمینه تجربه دارید؟' }] },
    ],
    grammarPoints: [
      {
        title: 'تفاوت ساختاری weil و denn',
        summaryFa: 'هر دو به معنای «زیرا/چون» هستند، اما جای فعل در آن‌ها کاملاً متفاوت است!',
        tier: 'متوسط',
        table: {
          headers: ['حرف ربط', 'نوع جمله', 'جایگاه فعل', 'مثال'],
          rows: [
            ['weil', 'Nebensatz (پیرو)', 'آخر جمله', 'Ich bleibe hier, weil ich müde bin.'],
            ['denn', 'Hauptsatz (هم‌پایه)', 'جایگاه دوم (معمولی)', 'Ich bleibe hier, denn ich bin müde.'],
            ['deshalb', 'قید ربطی', 'جایگاه دوم (فعل بعدش)', 'Ich bin müde, deshalb bleibe ich hier.'],
          ],
        },
        examples: [
          { de: 'Obwohl das Buch dick ist, habe ich es schnell gelesen.', fa: 'با اینکه کتاب ضخیم است، سریع خواندمش.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Felix', roleFa: 'همکار', de: 'Was hältst du von Homeoffice?', fa: 'نظرت درباره دورکاری چیست؟', phonetic: 'واس هِلتست دو فُن هوم‌آفیس؟' },
      { speaker: 'Mina', roleFa: 'زبان‌آموز', de: 'Ich finde es praktisch, weil man viel Zeit spart.', fa: 'به نظرم کاربردی است چون زمان زیادی صرفه‌جویی می‌شود.', phonetic: 'ایش فینده اس پراکتیش، وایل مان فیل تسایت اشپارت.' },
      { speaker: 'Felix', roleFa: 'همکار', de: 'Stimmt, aber ich vermisse den Kontakt zu Kollegen, obwohl ich gern zu Hause arbeite.', fa: 'درسته، ولی دلم برای ارتباط با همکاران تنگ می‌شود، هرچند کار در خانه را دوست دارم.', phonetic: 'اشتیمت، آبر ایش فِرمسه دِن کُنتاکت...' },
    ],
    listening: {
      titleFa: 'شنیدار: مزایا و معایب زندگی در کلان‌شهر',
      scenarioFa: 'یک بحث کوتاه درباره زندگی در برلین.',
      lines: [
        { speaker: 'Lukas', de: 'Ich wohne gern in der Großstadt, weil man hier viele Chancen hat.', fa: 'دوست دارم در شهر بزرگ زندگی کنم چون فرصت‌های زیادی هست.' },
        { speaker: 'Lukas', de: 'Allerdings sind die Mieten sehr hoch, sodass viele Menschen außerhalb wohnen.', fa: 'هرچند اجاره‌ها خیلی بالاست طوری که خیلی‌ها خارج شهر زندگی می‌کنند.' },
      ],
      comprehension: [
        { questionFa: 'دلیل اصلی علاقه لوکاس به شهر بزرگ چیست؟', options: ['هوای خوب', 'فرصت‌های زیاد', 'اجاره ارزان', 'سکوت'], answerIndex: 1, explanationFa: 'weil man hier viele Chancen hat.' },
      ],
    },
    reading: {
      titleDe: 'Warum Mehrsprachigkeit wichtig ist',
      titleFa: 'چرا چندزبانه بودن مهم است؟',
      textDe: 'Viele Studien zeigen, dass Menschen, die mehrere Sprachen sprechen, flexibler denken. Außerdem öffnen Sprachkenntnisse im Beruf neue Türen. Obwohl das Lernen am Anfang Geduld braucht, lohnt sich jeder Tag, den man investiert.',
      textFa: 'پژوهش‌های بسیاری نشان می‌دهند افرادی که چند زبان بلدند، انعطاف‌پذیرتر فکر می‌کنند. علاوه بر این، دانش زبانی در حرفه درهای جدیدی می‌گشاید. اگرچه یادگیری در ابتدا به صبر نیاز دارد، هر روزی که سرمایه‌گذاری کنید ارزشش را دارد.',
      questions: [
        { questionFa: 'نتیجه پژوهش‌ها درباره افراد چندزبانه چیست؟', options: ['خواب بیشتر', 'تفکر انعطاف‌پذیرتر', 'درآمد کمتر', 'سفر کمتر'], answerIndex: 1, explanationFa: 'flexibler denken.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: بیان عقیده با استدلال',
      promptFa: 'در ۴ تا ۵ جمله نظر خود را درباره یادگیری آنلاین زبان با استفاده از weil, dass, obwohl بنویسید.',
      hintsFa: ['Meiner Meinung nach ...', 'Ein Vorteil ist, dass ...', 'Obwohl ...'],
      sampleAnswerDe: 'Meiner Meinung nach ist Online-Lernen sehr effektiv, weil man flexibel lernen kann. Ein weiterer Vorteil ist, dass man Offline-Apps immer dabei hat. Obwohl der direkte Kontakt manchmal fehlt, überzeugt mich diese Methode.',
      sampleAnswerFa: 'به نظر من یادگیری آنلاین بسیار مؤثر است چون می‌توان انعطاف‌پذیر یاد گرفت. مزیت دیگر این است که اپلیکیشن آفلاین همیشه همراه ماست. با وجود اینکه گاهی ارتباط مستقیم کم است، این روش مرا متقاعد می‌کند.',
    },
    speakingPrompts: [
      { promptFa: 'با یک دلیل (weil) و یک تضاد (obwohl) درباره مزیت‌های آلمان صحبت کنید.', starterDe: 'Meiner Meinung nach...', modelDe: 'Ich lerne Deutsch, weil ich neue Chancen suche, obwohl die Grammatik manchmal schwer ist.', modelFa: 'آلمانی یاد می‌گیرم چون دنبال فرصت‌های جدید هستم، اگرچه گرامرش گاهی سخت است.' },
    ],
    audioSummaryText: 'Ich denke, dass Deutsch sehr logisch ist. Ich lerne jeden Tag, weil ich mein Ziel erreichen möchte. Obwohl es nicht immer einfach ist, gebe ich nicht auf.',
  },
  {
    id: 'b1-2',
    level: 'b1',
    order: 2,
    titleFa: 'محیط زیست، انرژی و فناوری در زندگی امروز',
    titleDe: 'Umwelt, Nachhaltigkeit und Zukunft',
    durationMin: 25,
    summaryFa: 'واژگان و مکالمات گسترده درباره حفاظت از محیط زیست، انرژی‌های تجدیدپذیر و جملات نسبی (Relativsätze) برای توصیف دقیق.',
    objectivesFa: [
      'درک و استفاده از واژگان مدرن محیط زیست و فناوری',
      'ساخت جملات نسبی (der/die/das/den/dem) برای توصیف اسم‌ها',
      'پیشنهاد راهکارهای عملی برای زندگی پایدار',
    ],
    skills: ['reading', 'vocabulary', 'grammar', 'writing'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'b12-v1',
        titleFa: 'جملات نسبی (Relativsätze) به زبان ساده',
        subtitleDe: 'Das Buch, das ich lese, ist spannend.',
        narrationFa: 'جمله نسبی مثل «که» در فارسی یک اسم را توضیح می‌دهد. ضمیر نسبی جنسیت و شمارش را از اسم قبلی می‌گیرد، ولی حالتش (Nom/Akk/Dat) از فعل داخل جمله نسبی می‌آید.',
        narrationDe: 'Der Mann, der dort steht, ist mein Lehrer. Die Energie, die wir sparen, schützt die Umwelt.',
        durationSec: 16,
        visualType: 'concept',
        keyPoints: [
          { de: 'der Mann, der dort steht', fa: 'مردی که آنجا ایستاده (فاعل → der)' },
          { de: 'der Film, den ich gesehen habe', fa: 'فیلمی که من دیدم (مفعول → den)' },
          { de: 'die Stadt, in der ich wohne', fa: 'شهری که در آن زندگی می‌کنم (in+Dat → der)' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b12-1', de: 'Umwelt', article: 'die', fa: 'محیط زیست', phonetic: 'دی اوم‌وِلت', pos: 'اسم', level: 'b1', category: 'محیط زیست', examples: [{ de: 'Wir müssen unsere Umwelt schützen.', fa: 'باید از محیط زیستمان محافظت کنیم.' }, { de: 'Radfahren ist gut für die Umwelt.', fa: 'دوچرخه‌سواری برای محیط زیست خوب است.' }] },
      { id: 'v-b12-2', de: 'Nachhaltigkeit', article: 'die', fa: 'پایداری (زیست‌محیطی)', phonetic: 'دی ناخ‌هالتیش‌کایت', pos: 'اسم', level: 'b1', category: 'محیط زیست', examples: [{ de: 'Nachhaltigkeit spielt heute eine große Rolle.', fa: 'پایداری امروز نقش بزرگی ایفا می‌کند.' }, { de: 'Die Firma setzt auf Nachhaltigkeit.', fa: 'شرکت بر پایداری تمرکز دارد.' }] },
      { id: 'v-b12-3', de: 'Energie', article: 'die', plural: 'die Energien', fa: 'انرژی', phonetic: 'دی انِرگی', pos: 'اسم', level: 'b1', category: 'فناوری', examples: [{ de: 'Erneuerbare Energie wird immer wichtiger.', fa: 'انرژی تجدیدپذیر روزبه‌روز مهم‌تر می‌شود.' }, { de: 'Wir können viel Energie sparen.', fa: 'می‌توانیم انرژی زیادی صرفه‌جویی کنیم.' }] },
      { id: 'v-b12-4', de: 'Müll trennen', fa: 'تفکیک زباله کردن', phonetic: 'مول ترِنِن', pos: 'عبارت', level: 'b1', category: 'محیط زیست', examples: [{ de: 'In Deutschland trennt man den Müll genau.', fa: 'در آلمان زباله‌ها را با دقت تفکیک می‌کنند.' }, { de: 'Papier und Glas werden getrennt gesammelt.', fa: 'کاغذ و شیشه جداگانه جمع‌آوری می‌شوند.' }] },
      { id: 'v-b12-5', de: 'sparen', fa: 'صرفه‌جویی کردن / پس‌انداز کردن', phonetic: 'اشپارِن', pos: 'فعل', level: 'b1', category: 'اقتصاد', examples: [{ de: 'Schalte das Licht aus, um Strom zu sparen.', fa: 'برای صرفه‌جویی در برق چراغ را خاموش کن.' }, { de: 'Ich spare Geld für eine Reise.', fa: 'برای سفر پول پس‌انداز می‌کنم.' }] },
      { id: 'v-b12-6', de: 'vermeiden', fa: 'اجتناب کردن / پرهیز کردن', phonetic: 'فِرمایدِن', pos: 'فعل', level: 'b1', category: 'محیط زیست', examples: [{ de: 'Wir sollten Plastik vermeiden.', fa: 'باید از پلاستیک پرهیز کنیم.' }, { de: 'Fehler lassen sich oft vermeiden.', fa: 'اغلب می‌توان از خطاها اجتناب کرد.' }] },
    ],
    grammarPoints: [
      {
        title: 'کاربرد ساختار um ... zu (برای اینکه / به منظورِ)',
        summaryFa: 'وقتی فاعل هر دو جمله یکی باشد، به جای damit از ساختار خلاصه و شیک um ... zu + مصدر استفاده می‌کنیم.',
        tier: 'متوسط',
        examples: [
          { de: 'Ich fahre Fahrrad, um die Umwelt zu schützen.', fa: 'دوچرخه سواری می‌کنم تا از محیط زیست محافظت کنم.' },
          { de: 'Wir lernen Deutsch, um in Berlin zu studieren.', fa: 'آلمانی یاد می‌گیریم تا در برلین تحصیل کنیم.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Sophie', roleFa: 'دوست', de: 'Wie achtest du im Alltag auf die Umwelt?', fa: 'در زندگی روزمره چطور به محیط زیست اهمیت می‌دهی؟', phonetic: 'وی آختِست دو ایم آلتاگ...' },
      { speaker: 'Kian', roleFa: 'زبان‌آموز', de: 'Ich trenne meinen Müll und fahre meistens mit der Bahn, um CO2 zu sparen.', fa: 'زباله‌ام را تفکیک می‌کنم و بیشتر با قطار می‌روم تا دی‌اکسیدکربن کمتری تولید شود.', phonetic: 'ایش ترِنِ ماینن مول...' },
    ],
    listening: {
      titleFa: 'شنیدار: فرهنگ تفکیک زباله در آلمان',
      scenarioFa: 'توضیح رنگ سطل‌های زباله در آلمان.',
      lines: [
        { speaker: 'Erklärer', de: 'Die blaue Tonne ist für Papier und Pappe.', fa: 'سطل آبی برای کاغذ و مقوا است.' },
        { speaker: 'Erklärer', de: 'In die gelbe Tonne gehören Verpackungen aus Plastik und Metall.', fa: 'بسته‌بندی‌های پلاستیکی و فلزی داخل سطل زرد ریخته می‌شوند.' },
      ],
      comprehension: [
        { questionFa: 'سطل آبی مخصوص چیست؟', options: ['پلاستیک', 'شیشه', 'کاغذ و مقوا', 'زباله تر'], answerIndex: 2, explanationFa: 'für Papier und Pappe.' },
      ],
    },
    reading: {
      titleDe: 'Grüne Städte der Zukunft',
      titleFa: 'شهرهای سبز آینده',
      textDe: 'Viele europäische Städte investieren in Radwege und öffentliche Verkehrsmittel. Solaranlagen auf Dächern erzeugen saubere Energie, die direkt genutzt wird. Jeder kleine Schritt im Alltag hilft, das Klima für kommende Generationen zu bewahren.',
      textFa: 'بسیاری از شهرهای اروپایی روی مسیرهای دوچرخه‌سواری و حمل‌ونقل عمومی سرمایه‌گذاری می‌کنند. پنل‌های خورشیدی روی بام‌ها انرژی پاک تولید می‌کنند که مستقیماً مصرف می‌شود. هر قدم کوچک در زندگی روزمره به حفظ اقلیم برای نسل‌های آینده کمک می‌کند.',
      questions: [
        { questionFa: 'پنل‌های خورشیدی روی بام‌ها چه کاری انجام می‌دهند؟', options: ['باران می‌بارند', 'انرژی پاک تولید می‌کنند', 'هوا را سرد می‌کنند'], answerIndex: 1, explanationFa: 'erzeugen saubere Energie.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: سه راهکار برای حفظ محیط زیست',
      promptFa: 'با استفاده از um ... zu سه کاری را که می‌توانیم برای کمک به محیط زیست انجام دهیم بنویسید.',
      hintsFa: ['Wir können ..., um ... zu ...'],
      sampleAnswerDe: 'Ich benutze eine Stofftasche, um Plastik zu vermeiden. Außerdem fahre ich oft Bus, um Energie zu sparen. Zu Hause trenne ich jeden Tag den Müll.',
      sampleAnswerFa: 'از کیف پارچه‌ای استفاده می‌کنم تا از پلاستیک پرهیز کنم. همچنین اغلب با اتوبوس می‌روم تا در انرژی صرفه‌جویی کنم. در خانه هر روز زباله را تفکیک می‌کنم.',
    },
    speakingPrompts: [
      { promptFa: 'با جمله نسبی بگویید یک شهر ایده‌آل چه ویژگی‌هایی دارد.', starterDe: 'Eine gute Stadt ist eine Stadt, die...', modelDe: 'Eine gute Stadt hat Parks, die sauber und grün sind.', modelFa: 'یک شهر خوب پارک‌هایی دارد که تمیز و سرسبز هستند.' },
    ],
    audioSummaryText: 'Wir müssen unsere Umwelt schützen. Ich fahre Fahrrad, um Energie zu sparen. Das Buch, das ich lese, handelt von Nachhaltigkeit.',
  },
  {
    id: 'b1-3',
    level: 'b1',
    order: 3,
    titleFa: 'رسانه‌ها، دنیای دیجیتال و جملات شرطی (Konjunktiv II)',
    titleDe: 'Medien, Digitalisierung und Konjunktiv II',
    durationMin: 26,
    summaryFa: 'یادگیری بیان آرزوها، پیشنهادهای مودبانه و شرایط غیرواقعی با Konjunktiv II (würde, hätte, wäre, könnte) همراه با واژگان فناوری.',
    objectivesFa: [
      'ساخت آرزوها و جملات شرطی خیالی (Wenn ich Zeit hätte, würde ich...)',
      'درخواست بسیار مودبانه در محیط کار و زندگی',
      'بحث درباره نقش اینترنت و اپلیکیشن‌ها در یادگیری',
    ],
    skills: ['grammar', 'speaking', 'listening', 'vocabulary'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'b13-v1',
        titleFa: 'جادوی Konjunktiv II',
        subtitleDe: 'würde · hätte · wäre · könnte',
        narrationFa: 'برای بیان آرزو، تخیل یا ادب بالا از Konjunktiv II استفاده می‌کنیم. مثلاً به جای «اگر پول دارم» می‌گوییم «اگر پول داشتم (ولی ندارم)» → Wenn ich Geld hätte, würde ich um die Welt reisen.',
        narrationDe: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Sport machen. Könnten Sie mir bitte helfen?',
        durationSec: 17,
        visualType: 'table',
        keyPoints: [
          { de: 'haben → hätte', fa: 'اگر داشتم...' },
          { de: 'sein → wäre', fa: 'اگر بودم...' },
          { de: 'können → könnte', fa: 'آیا امکان دارد / می‌توانم...' },
          { de: 'würde + مصدر', fa: 'برای اکثر افعال دیگر (würde reisen)' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b13-1', de: 'herunterladen', fa: 'دانلود کردن', phonetic: 'هِرونتِرلادِن', pos: 'فعل', level: 'b1', category: 'فناوری', examples: [{ de: 'Du kannst alle PDFs offline herunterladen.', fa: 'می‌توانی همه فایل‌های PDF را آفلاین دانلود کنی.' }, { de: 'Ich habe die App gestern heruntergeladen.', fa: 'دیروز اپلیکیشن را دانلود کردم.' }] },
      { id: 'v-b13-2', de: 'Passwort', article: 'das', plural: 'die Passwörter', fa: 'رمز عبور', phonetic: 'داس پاس‌وُرت', pos: 'اسم', level: 'b1', category: 'فناوری', examples: [{ de: 'Wähle immer ein sicheres Passwort.', fa: 'همیشه یک رمز عبور امن انتخاب کن.' }, { de: 'Ich habe mein Passwort vergessen.', fa: 'رمز عبورم را فراموش کردم.' }] },
      { id: 'v-b13-3', de: 'Nachricht', article: 'die', plural: 'die Nachrichten', fa: 'پیام / خبر', phonetic: 'دی ناخ‌ریشت', pos: 'اسم', level: 'b1', category: 'رسانه', examples: [{ de: 'Ich schicke dir später eine Nachricht.', fa: 'بعداً برایت پیام می‌فرستم.' }, { de: 'Hast du die Nachrichten gehört?', fa: 'اخبار را شنیدی؟' }] },
      { id: 'v-b13-4', de: 'empfehlen', fa: 'توصیه کردن / پیشنهاد دادن', phonetic: 'اِمپفِهْلِن', pos: 'فعل', level: 'b1', category: 'ارتباطات', examples: [{ de: 'Welches Buch kannst du mir empfehlen?', fa: 'کدام کتاب را می‌توانی به من توصیه کنی؟' }, { de: 'Ich empfehle dir diese Übung.', fa: 'این تمرین را به تو توصیه می‌کنم.' }] },
      { id: 'v-b13-5', de: 'offline', fa: 'آفلاین (بدون نیاز به اینترنت)', phonetic: 'آفلاین', pos: 'قید', level: 'b1', category: 'فناوری', examples: [{ de: 'Diese Anwendung funktioniert komplett offline.', fa: 'این برنامه کاملاً آفلاین کار می‌کند.' }, { de: 'Im Zug bin ich oft offline.', fa: 'در قطار اغلب آفلاین هستم.' }] },
      { id: 'v-b13-6', de: 'praktisch', fa: 'کاربردی / عملی', phonetic: 'پراکتیش', pos: 'صفت', level: 'b1', category: 'توصیف', examples: [{ de: 'Ein digitales Wörterbuch ist sehr praktisch.', fa: 'یک دیکشنری دیجیتال بسیار کاربردی است.' }, { de: 'Das ist eine praktische Idee.', fa: 'ایده کاربردی است.' }] },
    ],
    grammarPoints: [
      {
        title: 'کاربردهای سه‌گانه Konjunktiv II',
        summaryFa: '۱) درخواست بسیار مودبانه، ۲) توصیه ملایم (Du solltest...)، ۳) آرزو و شرط غیرواقعی.',
        tier: 'متوسط',
        examples: [
          { de: 'Könnten Sie das bitte wiederholen?', fa: 'لطفاً می‌توانید دوباره تکرار کنید؟' },
          { de: 'Ich wäre gern in München.', fa: 'دوست داشتم در مونیخ باشم.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Elena', roleFa: 'همکار', de: 'Könntest du mir bitte diese Datei schicken?', fa: 'لطفاً می‌توانی این فایل را برایم بفرستی؟', phonetic: 'کُنتِست دو میر بیته دیزه داتای شیکِن؟' },
      { speaker: 'Sina', roleFa: 'زبان‌آموز', de: 'Klar! Wenn ich WLAN hätte, würde ich es sofort hochladen.', fa: 'حتماً! اگر وای‌فای داشتم فوراً آپلودش می‌کردم.', phonetic: 'کلار! وِن ایش وِلان هِتِه...' },
    ],
    listening: {
      titleFa: 'شنیدار: آرزوهای دیجیتال',
      scenarioFa: 'صحبت درباره کاربرد اپلیکیشن‌های آفلاین.',
      lines: [
        { speaker: 'Max', de: 'Ohne Offline-Wörterbuch wäre mein Urlaub in Japan viel schwieriger gewesen.', fa: 'بدون دیکشنری آفلاین سفرم به ژاپن خیلی سخت‌تر می‌شد.' },
      ],
      comprehension: [
        { questionFa: 'چه چیزی سفر مکس را آسان‌تر کرد؟', options: ['دوربین', 'دیکشنری آفلاین', 'بلیط پرواز'], answerIndex: 1, explanationFa: 'Offline-Wörterbuch.' },
      ],
    },
    reading: {
      titleDe: 'Lernen ohne Internet',
      titleFa: 'یادگیری بدون اینترنت',
      textDe: 'Moderne Lernapps speichern Texte, Audios und Übungen direkt auf dem Gerät. So könnte man sogar im Flugzeug oder in der U-Bahn weiterlernen. Man sollte jedoch regelmäßig Pausen machen und das Gelernte aktiv sprechen.',
      textFa: 'اپلیکیشن‌های یادگیری مدرن، متن‌ها، صداها و تمرین‌ها را مستقیم روی دستگاه ذخیره می‌کنند. به این ترتیب می‌توان حتی در هواپیما یا مترو به یادگیری ادامه داد. با این حال بهتر است منظم استراحت کنید و آموخته‌ها را فعالانه به زبان بیاورید.',
      questions: [
        { questionFa: 'توصیه متن در کنار استفاده از اپلیکیشن چیست؟', options: ['توقف یادگیری', 'استراحت منظم و صحبت کردن فعال', 'خرید کتاب گران'], answerIndex: 1, explanationFa: 'regelmäßig Pausen machen und aktiv sprechen.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: سه آرزوی شما با Konjunktiv II',
      promptFa: 'بنویسید اگر وقت آزاد یا امکانات بیشتری داشتید چه سه کاری انجام می‌دادید.',
      hintsFa: ['Wenn ich mehr Zeit hätte, würde ich ...', 'Ich wäre gern ...'],
      sampleAnswerDe: 'Wenn ich mehr Freizeit hätte, würde ich nach Deutschland reisen. Ich würde gern alte Städte besuchen und jeden Tag mit Einheimischen sprechen.',
      sampleAnswerFa: 'اگر وقت آزاد بیشتری داشتم، به آلمان سفر می‌کردم. دوست داشتم از شهرهای قدیمی بازدید کنم و هر روز با مردم محلی صحبت کنم.',
    },
    speakingPrompts: [
      { promptFa: 'یک درخواست خیلی مودبانه با Könnten Sie بسازید.', starterDe: 'Könnten Sie bitte...', modelDe: 'Könnten Sie bitte etwas langsamer sprechen?', modelFa: 'آیا ممکن است کمی آهسته‌تر صحبت کنید؟' },
    ],
    audioSummaryText: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch üben. Könnten Sie mir bitte helfen? Ich wäre gern in Berlin.',
  },
  {
    id: 'b1-4',
    level: 'b1',
    order: 4,
    titleFa: 'مجهول پایه (Passiv) و گزارش اتفاقات روزمره',
    titleDe: 'Das Passiv im Alltag und Beruf',
    durationMin: 24,
    summaryFa: 'یادگیری تبدیل جملات معلوم به مجهول در زمان حال (werden + Partizip II) و گذشته (wurden + Partizip II) برای متون رسمی و خبری.',
    objectivesFa: [
      'ساخت صحیح مجهول زمان حال با werden + Partizip II',
      'ساخت مجهول زمان گذشته (Präteritum) با wurde + Partizip II',
      'شناخت تفاوت تاکید بر فاعل و تاکید بر خود عمل',
    ],
    skills: ['grammar', 'reading', 'writing', 'vocabulary'],
    grammarTier: 'متوسط',
    videoSlides: [
      {
        id: 'b14-v1',
        titleFa: 'فرمول ساخت مجهول (Vorgangspassiv)',
        subtitleDe: 'werden / wurde + Partizip II',
        narrationFa: 'هر وقت برایتان مهم نیست «چه کسی» کاری را انجام داده و فقط «خود کار» مهم است، از مجهول استفاده کنید: مفعول معلوم تبدیل به فاعل می‌شود و فعل werden در جایگاه دوم و Partizip II در آخر جمله می‌نشیند.',
        narrationDe: 'In Deutschland wird viel Kaffee getrunken. Das Haus wurde 1990 gebaut.',
        durationSec: 16,
        visualType: 'table',
        keyPoints: [
          { de: 'حال: wird/werden + Partizip II', fa: 'Der Brief wird geschrieben. (نامه نوشته می‌شود)' },
          { de: 'گذشته: wurde/wurden + Partizip II', fa: 'Der Brief wurde geschrieben. (نامه نوشته شد)' },
          { de: 'توسطِ = von + Dativ', fa: 'Der Text wurde von mir übersetzt.' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b14-1', de: 'übersetzen', fa: 'ترجمه کردن', phonetic: 'اوبِرزِتسِن', pos: 'فعل', level: 'b1', category: 'زبان', examples: [{ de: 'Der Satz wird ins Persische übersetzt.', fa: 'این جمله به فارسی ترجمه می‌شود.' }, { de: 'Kannst du diesen Brief übersetzen?', fa: 'می‌توانی این نامه را ترجمه کنی؟' }] },
      { id: 'v-b14-2', de: 'reparieren', fa: 'تعمیر کردن', phonetic: 'رِپاریرِن', pos: 'فعل', level: 'b1', category: 'کار', examples: [{ de: 'Mein Fahrrad wird morgen repariert.', fa: 'دوچرخه‌ام فردا تعمیر می‌شود.' }, { de: 'Der Techniker hat den Computer repariert.', fa: 'تکنسین کامپیوتر را تعمیر کرد.' }] },
      { id: 'v-b14-3', de: 'erklären', fa: 'توضیح دادن', phonetic: 'اِرکلِرِن', pos: 'فعل', level: 'b1', category: 'آموزش', examples: [{ de: 'Die Regel wird sehr einfach erklärt.', fa: 'این قاعده خیلی ساده توضیح داده می‌شود.' }, { de: 'Bitte erklären Sie das noch einmal.', fa: 'لطفاً یک بار دیگر توضیح دهید.' }] },
      { id: 'v-b14-4', de: 'Lösung', article: 'die', plural: 'die Lösungen', fa: 'راه‌حل / پاسخ', phonetic: 'دی لُزونگ', pos: 'اسم', level: 'b1', category: 'استدلال', examples: [{ de: 'Eine gute Lösung wurde gefunden.', fa: 'یک راه‌حل خوب پیدا شد.' }, { de: 'Wir suchen gemeinsam nach einer Lösung.', fa: 'با هم دنبال یک راه‌حل می‌گردیم.' }] },
      { id: 'v-b14-5', de: 'Prüfung', article: 'die', plural: 'die Prüfungen', fa: 'آزمون / امتحان', phonetic: 'دی پروفونگ', pos: 'اسم', level: 'b1', category: 'آموزش', examples: [{ de: 'Die Prüfung wird am Freitag geschrieben.', fa: 'آزمون روز جمعه برگزار می‌شود.' }, { de: 'Ich habe die B1-Prüfung bestanden.', fa: 'در آزمون B1 قبول شدم.' }] },
      { id: 'v-b14-6', de: 'Vorbereitung', article: 'die', fa: 'آماده‌سازی / آمادگی', phonetic: 'دی فُربِرایتونگ', pos: 'اسم', level: 'b1', category: 'آموزش', examples: [{ de: 'Gute Vorbereitung ist der Schlüssel zum Erfolg.', fa: 'آمادگی خوب کلید موفقیت است.' }, { de: 'Ich beginne mit der Vorbereitung.', fa: 'آماده‌سازی را شروع می‌کنم.' }] },
    ],
    grammarPoints: [
      {
        title: 'تبدیل جمله معلوم به مجهول گام‌به‌گام',
        summaryFa: 'مثال: Der Lehrer erklärt die Grammatik → Die Grammatik wird (vom Lehrer) erklärt.',
        tier: 'متوسط',
        examples: [
          { de: 'Hier wird Deutsch gesprochen.', fa: 'اینجا آلمانی صحبت می‌شود.' },
          { de: 'Die Brücke wurde im letzten Jahr gebaut.', fa: 'پل در سال گذشته ساخته شد.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Kunde', roleFa: 'مشتری', de: 'Wann wird mein Laptop repariert?', fa: 'لپ‌تاپم کی تعمیر می‌شود؟', phonetic: 'وان ویرت ماین لَپ‌تاپ رپاریرت؟' },
      { speaker: 'Techniker', roleFa: 'تکنسین', de: 'Er wird heute Nachmittag geprüft und morgen zurückgegeben.', fa: 'امروز بعدازظهر بررسی می‌شود و فردا تحویل داده می‌شود.', phonetic: 'اِر ویرت هُیته ناخ‌میتاگ گِپروفت...' },
    ],
    listening: {
      titleFa: 'شنیدار: خبر کوتاه درباره ساخت مترو',
      scenarioFa: 'گزارش خبری با افعال مجهول.',
      lines: [
        { speaker: 'Sprecher', de: 'Die neue U-Bahn-Linie wurde gestern eröffnet.', fa: 'خط جدید مترو دیروز افتتاح شد.' },
        { speaker: 'Sprecher', de: 'Sie wird jeden Tag von tausenden Menschen genutzt.', fa: 'روزانه توسط هزاران نفر مورد استفاده قرار می‌گیرد.' },
      ],
      comprehension: [
        { questionFa: 'خط جدید مترو چه زمانی افتتاح شد؟', options: ['امروز', 'دیروز', 'هفته پیش', 'ماه پیش'], answerIndex: 1, explanationFa: 'wurde gestern eröffnet.' },
      ],
    },
    reading: {
      titleDe: 'Wie ein Buch entsteht',
      titleFa: 'یک کتاب چگونه شکل می‌گیرد؟',
      textDe: 'Zuerst wird ein Thema gewählt und ein Text geschrieben. Danach wird das Manuskript von Experten geprüft und korrigiert. Schließlich wird das Buch gedruckt und in Buchhandlungen verkauft.',
      textFa: 'ابتدا یک موضوع انتخاب شده و متنی نوشته می‌شود. سپس دست‌نوشته توسط متخصصان بررسی و اصلاح می‌شود. در نهایت کتاب چاپ شده و در کتاب‌فروشی‌ها فروخته می‌شود.',
      questions: [
        { questionFa: 'مرحله بعد از نوشتن متن چیست؟', options: ['فروش', 'بررسی و اصلاح توسط متخصصان', 'انتخاب موضوع'], answerIndex: 1, explanationFa: 'von Experten geprüft und korrigiert.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: توصیف یک فرآیند با مجهول',
      promptFa: 'در ۳ جمله مجهول بنویسید در یک کلاس یا محل کار چه کارهایی انجام می‌شود.',
      hintsFa: ['wird ... gelernt / gesprochen / gemacht / erklärt'],
      sampleAnswerDe: 'Im Deutschkurs wird jeden Tag viel gesprochen. Neue Wörter werden zusammen wiederholt und schwierige Regeln werden einfach erklärt.',
      sampleAnswerFa: 'در کلاس آلمانی هر روز زیاد صحبت می‌شود. کلمات جدید با هم مرور می‌شوند و قواعد سخت ساده توضیح داده می‌شوند.',
    },
    speakingPrompts: [
      { promptFa: 'بگویید «در این شهر دوچرخه زیاد استفاده می‌شود».', starterDe: 'In dieser Stadt wird...', modelDe: 'In dieser Stadt wird das Fahrrad sehr oft genutzt.', modelFa: 'در این شهر خیلی زیاد از دوچرخه استفاده می‌شود.' },
    ],
    audioSummaryText: 'Hier wird Deutsch gesprochen. Die Regel wird einfach erklärt. Das Buch wurde gestern verkauft. Eine gute Lösung wurde gefunden.',
  },
];
