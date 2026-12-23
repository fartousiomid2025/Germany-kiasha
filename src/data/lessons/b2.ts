import { Lesson } from '../../types';

export const B2_LESSONS: Lesson[] = [
  {
    id: 'b2-1',
    level: 'b2',
    order: 1,
    titleFa: 'مصاحبه شغلی، ایمیل رسمی و اتصالات دوگانه',
    titleDe: 'Bewerbungsgespräch und zweiteilige Konnektoren',
    durationMin: 28,
    summaryFa: 'آلمانی حرفه‌ای برای محیط کار: پاسخ دقیق به سوالات مصاحبه شغلی، نگارش ایمیل رسمی و تسلط بر اتصالات دوگانه (sowohl...als auch، entweder...oder، weder...noch).',
    objectivesFa: [
      'بیان نقاط قوت و سوابق کاری به لحن حرفه‌ای',
      'استفاده دقیق از اتصالات دوگانه در سخنرانی و نوشتار',
      'نگارش ایمیل درخواست شغل (Anschreiben) با ساختار استاندارد آلمانی',
    ],
    skills: ['speaking', 'writing', 'grammar', 'vocabulary'],
    grammarTier: 'پیشرفته',
    videoSlides: [
      {
        id: 'b21-v1',
        titleFa: 'اتصالات دوگانه (Zweiteilige Konnektoren)',
        subtitleDe: 'sowohl ... als auch · weder ... noch · nicht nur ... sondern auch',
        narrationFa: 'در سطح B2 استفاده از اتصالات دوگانه لحن کلام و نوشتار شما را فوق‌العاده حرفه‌ای، دقیق و دانشگاهی می‌کند.',
        narrationDe: 'Ich spreche sowohl Deutsch als auch Persisch. Er arbeitet nicht nur schnell, sondern auch sehr gründlich.',
        durationSec: 17,
        visualType: 'table',
        keyPoints: [
          { de: 'sowohl A als auch B', fa: 'هم A و هم B (فعل معمولاً جمع)' },
          { de: 'weder A noch B', fa: 'نه A و نه B (جمله بدون nicht منفی است!)' },
          { de: 'entweder A oder B', fa: 'یا A یا B' },
          { de: 'nicht nur A, sondern auch B', fa: 'نه تنها A، بلکه B نیز' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b21-1', de: 'Bewerbung', article: 'die', plural: 'die Bewerbungen', fa: 'درخواست شغل / اپلیکیشن', phonetic: 'دی بِوِربونگ', pos: 'اسم', level: 'b2', category: 'کار حرفه‌ای', examples: [{ de: 'Vielen Dank für Ihre aussagekräftige Bewerbung.', fa: 'سپاس از درخواست شغلی کامل و گویای شما.' }, { de: 'Ich bereite gerade meine Bewerbungsunterlagen vor.', fa: 'در حال آماده‌سازی مدارک درخواست شغلم هستم.' }] },
      { id: 'v-b21-2', de: 'Herausforderung', article: 'die', plural: 'die Herausforderungen', fa: 'چالش', phonetic: 'دی هِراوس‌فُردِرونگ', pos: 'اسم', level: 'b2', category: 'کار حرفه‌ای', examples: [{ de: 'Ich suche nach einer neuen beruflichen Herausforderung.', fa: 'دنبال یک چالش شغلی جدید هستم.' }, { de: 'Diese Aufgabe ist eine spannende Herausforderung.', fa: 'این کار یک چالش جذاب است.' }] },
      { id: 'v-b21-3', de: 'Verantwortung', article: 'die', fa: 'مسئولیت', phonetic: 'دی فِرآنت‌وُرتونگ', pos: 'اسم', level: 'b2', category: 'کار حرفه‌ای', examples: [{ de: 'Er übernimmt gern Verantwortung im Team.', fa: 'او با کمال میل در تیم مسئولیت می‌پذیرد.' }, { de: 'Mit dieser Position ist viel Verantwortung verbunden.', fa: 'این جایگاه مسئولیت زیادی دارد.' }] },
      { id: 'v-b21-4', de: 'zuverlässig', fa: 'قابل اعتماد / متعهد', phonetic: 'تسوفِرلِسیش', pos: 'صفت', level: 'b2', category: 'شخصیت', examples: [{ de: 'Unsere Mitarbeiterin ist äußerst zuverlässig.', fa: 'همکار ما بسیار قابل اعتماد است.' }, { de: 'Pünktlichkeit zeigt, dass man zuverlässig ist.', fa: 'وقت‌شناسی نشان می‌دهد فرد قابل اعتمادی هستید.' }] },
      { id: 'v-b21-5', de: 'Gehalt', article: 'das', plural: 'die Gehälter', fa: 'حقوق / دستمزد', phonetic: 'داس گِهالت', pos: 'اسم', level: 'b2', category: 'کار حرفه‌ای', examples: [{ de: 'Welche Gehaltsvorstellung haben Sie?', fa: 'انتظار حقوقی شما چقدر است؟' }, { de: 'Das Gehalt wird monatlich überwiesen.', fa: 'حقوق به صورت ماهانه واریز می‌شود.' }] },
      { id: 'v-b21-6', de: 'Kenntnisse', article: 'die', fa: 'دانش و مهارت‌ها (جمع)', phonetic: 'دی کِنتنیسه', pos: 'اسم', level: 'b2', category: 'آموزش و کار', examples: [{ de: 'Fundierte Deutschkenntnisse sind erforderlich.', fa: 'دانش عمیق زبان آلمانی الزامی است.' }, { de: 'Er vertieft seine fachlichen Kenntnisse.', fa: 'او دانش تخصصی‌اش را عمیق‌تر می‌کند.' }] },
    ],
    grammarPoints: [
      {
        title: 'نکته حساس درباره weder ... noch',
        summaryFa: 'ساختار weder ... noch خودش جمله را منفی می‌کند؛ پس هرگز هم‌زمان از nicht یا kein استفاده نکنید.',
        tier: 'پیشرفته',
        examples: [
          { de: 'Sie hat weder Zeit noch Geld.', fa: 'او نه وقت دارد و نه پول.' },
          { de: 'Je mehr ich übe, desto sicherer spreche ich.', fa: 'هرچه بیشتر تمرین کنم، با اطمینان‌تر صحبت می‌کنم. (je...desto)' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Personalerin', roleFa: 'مدیر منابع انسانی', de: 'Warum möchten Sie genau in unserem Unternehmen arbeiten?', fa: 'چرا دقیقاً می‌خواهید در شرکت ما کار کنید؟', phonetic: 'واروم مُشتن زی گِناو این اونزِرِم اونتِرنِمِن آربایتِن؟' },
      { speaker: 'Bewerber', roleFa: 'متقاضی', de: 'Sowohl die innovativen Projekte als auch die offene Teamkultur sprechen mich sehr an.', fa: 'هم پروژه‌های نوآورانه و هم فرهنگ باز تیمی برایم بسیار جذاب است.', phonetic: 'زو‌وُل دی اینوواتیوِن پرویِکته آلس آوخ...' },
    ],
    listening: {
      titleFa: 'شنیدار: جمع‌بندی مصاحبه شغلی',
      scenarioFa: 'مدیر منابع انسانی مراحل بعدی را توضیح می‌دهد.',
      lines: [
        { speaker: 'Personaler', de: 'Je besser die Zusammenarbeit im Team funktioniert, desto erfolgreicher ist das Projekt.', fa: 'هرچه همکاری در تیم بهتر پیش برود، پروژه موفق‌تر است.' },
        { speaker: 'Personaler', de: 'Wir melden uns bis spätestens Freitag bei Ihnen.', fa: 'حداکثر تا جمعه به شما اطلاع می‌دهیم.' },
      ],
      comprehension: [
        { questionFa: 'شرکت حداکثر تا چه روزی پاسخ می‌دهد؟', options: ['سه‌شنبه', 'پنج‌شنبه', 'جمعه', 'دوشنبه'], answerIndex: 2, explanationFa: 'bis spätestens Freitag.' },
      ],
    },
    reading: {
      titleDe: 'Erfolgreich im Vorstellungsgespräch',
      titleFa: 'موفقیت در مصاحبه شغلی',
      textDe: 'Eine gute Vorbereitung entscheidet oft über den Erfolg eines Vorstellungsgesprächs. Informieren Sie sich nicht nur über die Produkte der Firma, sondern auch über deren Werte. Wer sowohl fachlich kompetent als auch zuverlässig auftritt, hinterlässt einen bleibenden Eindruck.',
      textFa: 'آمادگی خوب اغلب تعیین‌کننده موفقیت در یک مصاحبه شغلی است. نه تنها درباره محصولات شرکت، بلکه درباره ارزش‌های آن هم تحقیق کنید. کسی که هم از نظر تخصصی توانمند و هم قابل اعتماد ظاهر شود، تاثیری ماندگار بر جای می‌گذارد.',
      questions: [
        { questionFa: 'علاوه بر محصولات شرکت، چه چیزی را باید شناخت؟', options: ['ساختمان', 'ارزش‌های شرکت (Werte)', 'رستوران‌های اطراف'], answerIndex: 1, explanationFa: 'sondern auch über deren Werte.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: پاراگراف اول انگیزه‌نامه',
      promptFa: 'سه جمله رسمی با استفاده از sowohl...als auch و nicht nur...sondern auch بنویسید.',
      hintsFa: ['Ich bringe sowohl ... als auch ... mit.', 'Ich arbeite nicht nur ..., sondern auch ...'],
      sampleAnswerDe: 'Sehr geehrte Damen und Herren, mit großem Interesse bewerbe ich mich um die ausgeschriebene Stelle. Ich bringe sowohl fundierte Fachkenntnisse als auch Teamfähigkeit mit.',
      sampleAnswerFa: 'خانم‌ها و آقایان گرامی، با علاقه فراوان برای جایگاه شغلی آگهی‌شده درخواست می‌دهم. من هم دانش تخصصی عمیق و هم توانایی کار تیمی دارم.',
    },
    speakingPrompts: [
      { promptFa: 'با ساختار je ... desto درباره یادگیری زبان توضیح دهید.', starterDe: 'Je mehr ich...', modelDe: 'Je mehr ich auf Deutsch spreche, desto flüssiger wird meine Aussprache.', modelFa: 'هرچه بیشتر آلمانی صحبت کنم، تلفظم روان‌تر می‌شود.' },
    ],
    audioSummaryText: 'Je mehr man übt, desto sicherer spricht man. Er ist sowohl zuverlässig als auch kreativ. Ich suche eine neue berufliche Herausforderung.',
  },
  {
    id: 'b2-2',
    level: 'b2',
    order: 2,
    titleFa: 'نقل‌قول غیرمستقیم (Konjunktiv I) و سبک مطبوعاتی',
    titleDe: 'Indirekte Rede (Konjunktiv I) und Nachrichten',
    durationMin: 27,
    summaryFa: 'تسلط بر خواندن اخبار و مقالات رسمی آلمان با ساختار نقل‌قول غیرمستقیم (sei, habe, könne, werde) و افعال علمی و رسانه‌ای.',
    objectivesFa: [
      'تشخیص فرم‌های Konjunktiv I در اخبار و روزنامه‌های آلمانی',
      'گزارش حرف دیگران بدون جانبداری شخصی',
      'گسترش دایره واژگان خبری و دانشگاهی',
    ],
    skills: ['reading', 'grammar', 'listening', 'vocabulary'],
    grammarTier: 'پیشرفته',
    videoSlides: [
      {
        id: 'b22-v1',
        titleFa: 'چرا در اخبار از Konjunktiv I استفاده می‌کنند؟',
        subtitleDe: 'Der Experte sagt, das Projekt sei erfolgreich.',
        narrationFa: 'خبرنگاران آلمانی برای اینکه نشان دهند یک ادعا نظر گوینده است نه نظر شخصی روزنامه، فعل جمله را به Konjunktiv I می‌برند: ist می‌شود sei، hat می‌شود habe و kann می‌شود könne.',
        narrationDe: 'Die Ministerin erklärte, die Maßnahme sei notwendig und habe bereits Wirkung gezeigt.',
        durationSec: 17,
        visualType: 'table',
        keyPoints: [
          { de: 'ist → sei', fa: 'گفته می‌شود که هست' },
          { de: 'hat → habe', fa: 'گفته می‌شود که دارد' },
          { de: 'kann → könne', fa: 'گفته می‌شود که می‌تواند' },
          { de: 'wird → werde', fa: 'گفته می‌شود که خواهد شد' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b22-1', de: 'betonen', fa: 'تأکید کردن', phonetic: 'بِتونِن', pos: 'فعل', level: 'b2', category: 'آکادمیک', examples: [{ de: 'Die Professorin betonte die Bedeutung der Forschung.', fa: 'استاد بر اهمیت پژوهش تأکید کرد.' }, { de: 'Ich möchte noch einmal betonen, dass...', fa: 'می‌خواهم یک بار دیگر تأکید کنم که...' }] },
      { id: 'v-b22-2', de: 'Zusammenhang', article: 'der', plural: 'die Zusammenhänge', fa: 'ارتباط / پیوند / بستر', phonetic: 'در تسوزامِن‌هانگ', pos: 'اسم', level: 'b2', category: 'آکادمیک', examples: [{ de: 'In diesem Zusammenhang ist ein Punkt wichtig.', fa: 'در این راستا یک نکته مهم است.' }, { de: 'Es besteht ein klarer Zusammenhang.', fa: 'ارتباط روشنی وجود دارد.' }] },
      { id: 'v-b22-3', de: 'Auswirkung', article: 'die', plural: 'die Auswirkungen', fa: 'تأثیر / پیامد', phonetic: 'دی آوس‌ویرکونگ', pos: 'اسم', level: 'b2', category: 'آکادمیک', examples: [{ de: 'Das hat weitreichende Auswirkungen.', fa: 'این پیامدهای گسترده‌ای دارد.' }, { de: 'Welche Auswirkungen hat der Klimawandel?', fa: 'تغییر اقلیم چه تأثیراتی دارد؟' }] },
      { id: 'v-b22-4', de: 'behaupten', fa: 'ادعا کردن', phonetic: 'بِهاوپتِن', pos: 'فعل', level: 'b2', category: 'رسانه', examples: [{ de: 'Er behauptet, er habe nichts gewusst.', fa: 'او ادعا می‌کند که هیچ چیز نمی‌دانست.' }, { de: 'Das lässt sich nicht einfach behaupten.', fa: 'نمی‌توان به سادگی چنین ادعایی کرد.' }] },
      { id: 'v-b22-5', de: 'Entwicklung', article: 'die', plural: 'die Entwicklungen', fa: 'توسعه / تحول / پیشرفت', phonetic: 'دی اِنت‌ویکلونگ', pos: 'اسم', level: 'b2', category: 'آکادمیک', examples: [{ de: 'Wir beobachten eine rasante Entwicklung.', fa: 'شاهد تحول سریعی هستیم.' }, { de: 'Die Entwicklung der KI ist beeindruckend.', fa: 'پیشرفت هوش مصنوعی چشمگیر است.' }] },
      { id: 'v-b22-6', de: 'Maßnahme', article: 'die', plural: 'die Maßnahmen', fa: 'اقدام / تمهید', phonetic: 'دی ماس‌نامه', pos: 'اسم', level: 'b2', category: 'سیاست و جامعه', examples: [{ de: 'Neue Maßnahmen wurden angekündigt.', fa: 'اقدامات جدید اعلام شدند.' }, { de: 'Diese Maßnahme hat sofort gewirkt.', fa: 'این اقدام فوراً اثر گذاشت.' }] },
    ],
    grammarPoints: [
      {
        title: 'قاعده جایگزینی با Konjunktiv II',
        summaryFa: 'هرگاه شکل Konjunktiv I با فعل حال ساده (Indikativ) کاملاً یکسان شود (مثلاً برای ضمیر sie جمع)، از Konjunktiv II استفاده می‌کنیم تا ابهام رفع شود.',
        tier: 'پیشرفته',
        examples: [
          { de: 'Sie sagten, sie hätten (به جای haben) keine Zeit.', fa: 'آن‌ها گفتند که وقت ندارند.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Journalist', roleFa: 'خبرنگار', de: 'Was hat der Direktor zur neuen Studie gesagt?', fa: 'مدیر درباره پژوهش جدید چه گفت؟', phonetic: 'واس هات در دیرِکتور...' },
      { speaker: 'Redakteurin', roleFa: 'دبیر خبر', de: 'Er betonte, die Ergebnisse seien sehr vielversprechend.', fa: 'او تأکید کرد که نتایج بسیار امیدوارکننده هستند.', phonetic: 'اِر بِتونته، دی اِرگِبنیسه زاین زر فیل‌فِرشپرِشِند.' },
    ],
    listening: {
      titleFa: 'شنیدار: بخش خبری عصر',
      scenarioFa: 'گزارش رادیویی با نقل‌قول غیرمستقیم.',
      lines: [
        { speaker: 'Nachrichten', de: 'Der Sprecher teilte mit, der Verkehr werde sich im Laufe des Abends beruhigen.', fa: 'سخنگو اعلام کرد که ترافیک در طول عصر آرام خواهد شد.' },
      ],
      comprehension: [
        { questionFa: 'معنی جمله درباره ترافیک چیست؟', options: ['بدتر می‌شود', 'آرام خواهد شد', 'متوقف است'], answerIndex: 1, explanationFa: 'werde sich beruhigen.' },
      ],
    },
    reading: {
      titleDe: 'Forschung und Zukunft',
      titleFa: 'پژوهش و آینده',
      textDe: 'Laut einem aktuellen Bericht steigt das Interesse an erneuerbaren Technologien stetig. Die Autoren erklären, diese Entwicklung sei nicht mehr aufzuhalten. Gleichzeitig betonen sie, dass weitere Maßnahmen erforderlich seien, um die Kosten zu senken.',
      textFa: 'طبق یک گزارش جدید، علاقه به فناوری‌های تجدیدپذیر به طور پیوسته در حال افزایش است. نویسندگان توضیح می‌دهند که این روند دیگر متوقف‌نشدنی است. هم‌زمان تأکید می‌کنند که اقدامات بیشتری برای کاهش هزینه‌ها ضروری است.',
      questions: [
        { questionFa: 'نویسندگان گزارش درباره روند جدید چه می‌گویند؟', options: ['در حال کاهش است', 'متوقف‌نشدنی است', 'خیلی ارزان است'], answerIndex: 1, explanationFa: 'sei nicht mehr aufzuhalten.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: خلاصه خبری با Konjunktiv I',
      promptFa: 'جمله «استاد گفت: تمرین منظم بسیار مهم است» را به دو روش مستقیم و غیرمستقیم بنویسید.',
      hintsFa: ['Der Lehrer sagte, regelmäßiges Üben sei ...'],
      sampleAnswerDe: 'Der Lehrer sagte: „Regelmäßiges Üben ist sehr wichtig.“ Indirekt: Der Lehrer sagte, regelmäßiges Üben sei sehr wichtig.',
      sampleAnswerFa: 'استاد گفت تمرین منظم بسیار مهم است.',
    },
    speakingPrompts: [
      { promptFa: 'جمله «او ادعا کرد که همه چیز آماده است» را با Konjunktiv I بگویید.', starterDe: 'Er behauptete, alles...', modelDe: 'Er behauptete, alles sei bereits vorbereitet.', modelFa: 'او ادعا کرد که همه چیز از پیش آماده است.' },
    ],
    audioSummaryText: 'Der Experte betonte, die Entwicklung sei sehr positiv. Die Maßnahme habe große Auswirkungen. Er behauptete, er habe alles geprüft.',
  },
  {
    id: 'b2-3',
    level: 'b2',
    order: 3,
    titleFa: 'حالت اضافی (Genitiv) و مجهول پیشرفته با افعال معین',
    titleDe: 'Genitiv und Passiv mit Modalverben',
    durationMin: 27,
    summaryFa: 'حالت چهارم و رسمی زبان آلمانی (Genitiv) همراه با حروف اضافه مهم (wegen, trotz, während, aufgrund) و مجهول با افعال معین.',
    objectivesFa: [
      'کاربرد صحیح حروف اضافه Genitiv در متون رسمی و حقوقی',
      'ساخت جملات مجهول همراه با müssen, können, sollen',
      'تشخیص ساختار‌های جایگزین مجهول (lassen sich)',
    ],
    skills: ['grammar', 'reading', 'writing', 'vocabulary'],
    grammarTier: 'پیشرفته',
    videoSlides: [
      {
        id: 'b23-v1',
        titleFa: 'چهار حرف اضافه حیاتی Genitiv',
        subtitleDe: 'trotz · wegen · während · aufgrund',
        narrationFa: 'در آلمانی رسمی، اسم‌های مذکر و خنثی بعد از حروف اضافه Genitiv آرتیکل des و یک -s یا -es در آخر اسم می‌گیرند، و اسم‌های مؤنث و جمع آرتیکل der می‌گیرند.',
        narrationDe: 'Trotz des Regens gehen wir raus. Wegen der Arbeit hatte ich keine Zeit.',
        durationSec: 16,
        visualType: 'table',
        keyPoints: [
          { de: 'trotz (با وجودِ)', fa: 'trotz des schlechten Wetters' },
          { de: 'wegen (به دلیلِ)', fa: 'wegen der hohen Kosten' },
          { de: 'während (در طولِ)', fa: 'während des Studiums' },
          { de: 'aufgrund (بر اساسِ)', fa: 'aufgrund eines Fehlers' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b23-1', de: 'trotz', fa: 'با وجودِ / علی‌رغمِ (+ Genitiv)', phonetic: 'تروتْس', pos: 'حرف اضافه', level: 'b2', category: 'گرامر پیشرفته', examples: [{ de: 'Trotz des Staus kam sie pünktlich an.', fa: 'با وجود ترافیک به موقع رسید.' }, { de: 'Trotz der Schwierigkeiten machte er weiter.', fa: 'علی‌رغم سختی‌ها ادامه داد.' }] },
      { id: 'v-b23-2', de: 'aufgrund', fa: 'بر اساسِ / به دلیلِ (+ Genitiv)', phonetic: 'آوف‌گرونت', pos: 'حرف اضافه', level: 'b2', category: 'گرامر پیشرفته', examples: [{ de: 'Aufgrund des Wetters fällt der Flug aus.', fa: 'به دلیل شرایط آب‌وهوایی پرواز لغو می‌شود.' }, { de: 'Aufgrund Ihrer Erfahrung bekommen Sie die Stelle.', fa: 'به دلیل تجربه‌تان این شغل به شما تعلق می‌گیرد.' }] },
      { id: 'v-b23-3', de: 'Gesellschaft', article: 'die', plural: 'die Gesellschaften', fa: 'جامعه', phonetic: 'گِزِل‌شافت', pos: 'اسم', level: 'b2', category: 'جامعه', examples: [{ de: 'Bildung ist das Fundament jeder Gesellschaft.', fa: 'آموزش بنیاد هر جامعه‌ای است.' }, { de: 'Die Gesellschaft verändert sich schnell.', fa: 'جامعه به سرعت تغییر می‌کند.' }] },
      { id: 'v-b23-4', de: 'Recht', article: 'das', plural: 'die Rechte', fa: 'حق / قانون', phonetic: 'داس رِشت', pos: 'اسم', level: 'b2', category: 'حقوق و جامعه', examples: [{ de: 'Jeder Mensch hat das Recht auf Bildung.', fa: 'هر انسانی حق تحصیل دارد.' }, { de: 'Da haben Sie völlig Recht.', fa: 'کاملاً حق با شماست.' }] },
      { id: 'v-b23-5', de: 'beachten', fa: 'رعایت کردن / توجه داشتن به', phonetic: 'بِآختِن', pos: 'فعل', level: 'b2', category: 'قوانین', examples: [{ de: 'Diese Regeln müssen beachtet werden.', fa: 'این قوانین باید رعایت شوند.' }, { de: 'Bitte beachten Sie die Hinweise.', fa: 'لطفاً به نکات توجه کنید.' }] },
      { id: 'v-b23-6', de: 'lösen', fa: 'حل کردن', phonetic: 'لُزِن', pos: 'فعل', level: 'b2', category: 'تحلیل', examples: [{ de: 'Das Problem lässt sich schnell lösen.', fa: 'این مشکل به سرعت قابل حل است.' }, { de: 'Konflikte sollten friedlich gelöst werden.', fa: 'تضادها باید مسالمت‌آمیز حل شوند.' }] },
    ],
    grammarPoints: [
      {
        title: 'مجهول همراه با فعل معین (Passiv + Modalverb)',
        summaryFa: 'ساختار بسیار پرکاربرد در مقررات و گزارش‌ها: Modalverb در جایگاه دوم و (Partizip II + werden) در آخر جمله!',
        tier: 'پیشرفته',
        formula: 'فاعل + Modalverb + ... + Partizip II + werden',
        examples: [
          { de: 'Der Vertrag muss noch unterschrieben werden.', fa: 'قرارداد هنوز باید امضا شود.' },
          { de: 'Das Problem kann leicht gelöst werden.', fa: 'این مشکل می‌تواند به آسانی حل شود.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Berater', roleFa: 'مشاور حقوقی', de: 'Während der Probezeit kann der Vertrag einfacher gekündigt werden.', fa: 'در طول دوره آزمایشی، قرارداد ساده‌تر قابل فسخ است.', phonetic: 'وِرِند دِر پروبه‌تسایت...' },
      { speaker: 'Klient', roleFa: 'موکل', de: 'Verstehe. Und müssen alle Dokumente im Original eingereicht werden?', fa: 'متوجهم. و آیا همه مدارک باید به صورت اصل تحویل داده شوند؟', phonetic: 'فِرشتِهه. اوند موسِن آله دُکومِنته...' },
    ],
    listening: {
      titleFa: 'شنیدار: مقررات کتابخانه دانشگاه',
      scenarioFa: 'اطلاعیه درباره رعایت قوانین کتابخانه.',
      lines: [
        { speaker: 'Ansage', de: 'Aufgrund einer Veranstaltung muss der Lesesaal heute früher geschlossen werden.', fa: 'به دلیل یک رویداد، سالن مطالعه امروز باید زودتر بسته شود.' },
      ],
      comprehension: [
        { questionFa: 'سالن مطالعه چرا زودتر بسته می‌شود؟', options: ['تعطیلات', 'رویداد (Veranstaltung)', 'تعمیرات'], answerIndex: 1, explanationFa: 'Aufgrund einer Veranstaltung.' },
      ],
    },
    reading: {
      titleDe: 'Rechte und Pflichten im Alltag',
      titleFa: 'حقوق و وظایف در زندگی روزمره',
      textDe: 'In einer demokratischen Gesellschaft müssen sowohl Rechte als auch Pflichten beachtet werden. Trotz unterschiedlicher Meinungen lässt sich fast jeder Konflikt durch respektvollen Dialog lösen. Während einer Diskussion sollten alle Perspektiven berücksichtigt werden.',
      textFa: 'در یک جامعه دموکراتیک باید هم حقوق و هم وظایف رعایت شوند. با وجود اختلاف نظرها، تقریباً هر تضادی از طریق گفتگوی محترمانه قابل حل است. در طول یک بحث، باید تمام دیدگاه‌ها در نظر گرفته شوند.',
      questions: [
        { questionFa: 'تضادها طبق متن چطور قابل حل هستند؟', options: ['سکوت', 'گفتگوی محترمانه', 'مهاجرت'], answerIndex: 1, explanationFa: 'durch respektvollen Dialog lösen.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: جمله با Genitiv و مجهول',
      promptFa: 'دو جمله بسازید: یکی با trotz یا wegen و یکی با ساختار muss ... werden.',
      hintsFa: ['Trotz des ...', 'Das muss ... werden.'],
      sampleAnswerDe: 'Trotz des Regens fand das Konzert statt. Alle wichtigen Unterlagen müssen vor Montag eingereicht werden.',
      sampleAnswerFa: 'با وجود باران کنسرت برگزار شد. تمام مدارک مهم باید پیش از دوشنبه تحویل داده شوند.',
    },
    speakingPrompts: [
      { promptFa: 'جمله «این موضوع باید با دقت بررسی شود» را به آلمانی بگویید.', starterDe: 'Dieses Thema muss...', modelDe: 'Dieses Thema muss sorgfältig geprüft werden.', modelFa: 'این موضوع باید با دقت بررسی شود.' },
    ],
    audioSummaryText: 'Trotz des Regens gehen wir spazieren. Aufgrund der Qualität wird das Produkt empfohlen. Die Regeln müssen beachtet werden.',
  },
  {
    id: 'b2-4',
    level: 'b2',
    order: 4,
    titleFa: 'اصطلاحات اصیل آلمانی و هنر سخنوری حرفه‌ای',
    titleDe: 'Redewendungen, Idiome und gehobener Ausdruck',
    durationMin: 26,
    summaryFa: 'آشنایی با اصطلاحات واقعی آلمانی (Redewendungen)، ضرب‌المثل‌های محبوب روزمره و ساختارهای Nomen-Verb-Verbindungen برای رسیدن به روان بودن نزدیک به بومی‌ها.',
    objectivesFa: [
      'درک معنای واقعی اصطلاحات پرکاربرد مثل Daumen drücken و auf dem Laufenden halten',
      'استفاده از عبارات اسمی-فعلی حرفه‌ای (eine Entscheidung treffen)',
      'ارتقای لحن مکالمات روزمره و حرفه‌ای به سطح B2',
    ],
    skills: ['speaking', 'listening', 'vocabulary', 'reading'],
    grammarTier: 'پیشرفته',
    videoSlides: [
      {
        id: 'b24-v1',
        titleFa: 'اصطلاحاتی که آلمانی‌ها هر روز می‌گویند',
        subtitleDe: 'Klingt wie ein Muttersprachler!',
        narrationFa: 'وقتی به جای کلمات ساده از اصطلاحات واقعی استفاده می‌کنید، آلمانی‌تان بلافاصله طبیعی و اصیل به نظر می‌رسد.',
        narrationDe: 'Ich drücke dir die Daumen! Das ist mir egal. Ende gut, alles gut.',
        durationSec: 16,
        visualType: 'concept',
        keyPoints: [
          { de: 'die Daumen drücken', fa: 'آرزوی موفقیت کردن (انگشت شست فشردن)' },
          { de: 'auf dem Laufenden halten', fa: 'در جریان گذاشتن / به‌روز نگه داشتن' },
          { de: 'eine Entscheidung treffen', fa: 'تصمیم گرفتن (رسمی)' },
          { de: 'zur Verfügung stehen', fa: 'در دسترس بودن' },
        ],
      },
    ],
    vocabulary: [
      { id: 'v-b24-1', de: 'die Daumen drücken', fa: 'آرزوی موفقیت کردن (اصطلاح)', phonetic: 'دی داومِن دروکِن', pos: 'عبارت', level: 'b2', category: 'اصطلاحات', examples: [{ de: 'Für deine Prüfung drücke ich dir fest die Daumen!', fa: 'برای امتحانت از ته دل آرزوی موفقیت می‌کنم!' }, { de: 'Danke fürs Daumendrücken!', fa: 'ممنون بابت دعای خیر و انرژی خوب!' }] },
      { id: 'v-b24-2', de: 'Entscheidung treffen', fa: 'تصمیم گرفتن (عبارت اسمی-فعلی)', phonetic: 'اِنت‌شایدونگ ترِفِن', pos: 'عبارت', level: 'b2', category: 'عبارات حرفه‌ای', examples: [{ de: 'Wir müssen eine kluge Entscheidung treffen.', fa: 'باید تصمیم هوشمندانه‌ای بگیریم.' }, { de: 'Die Entscheidung wurde einstimmig getroffen.', fa: 'تصمیم به اتفاق آرا گرفته شد.' }] },
      { id: 'v-b24-3', de: 'zur Verfügung stehen', fa: 'در دسترس / در اختیار بودن', phonetic: 'تسور فِرفوگونگ اشتِهِن', pos: 'عبارت', level: 'b2', category: 'عبارات حرفه‌ای', examples: [{ de: 'Bei Fragen stehe ich Ihnen gern zur Verfügung.', fa: 'در صورت داشتن سوال با کمال میل در خدمتم.' }, { de: 'Alle Materialien stehen offline zur Verfügung.', fa: 'تمام منابع به صورت آفلاین در دسترس هستند.' }] },
      { id: 'v-b24-4', de: 'auf dem Laufenden halten', fa: 'در جریان گذاشتن', phonetic: 'آوف دِم لاوفِندِن هالتِن', pos: 'عبارت', level: 'b2', category: 'اصطلاحات', examples: [{ de: 'Bitte halten Sie mich auf dem Laufenden.', fa: 'لطفاً مرا در جریان بگذارید.' }, { de: 'Ich halte dich über die Ergebnisse auf dem Laufenden.', fa: 'تو را در جریان نتایج می‌گذارم.' }] },
      { id: 'v-b24-5', de: 'Rücksicht nehmen', fa: 'ملاحظه کردن / مراعات کردن', phonetic: 'روک‌زیشت نِمِن', pos: 'عبارت', level: 'b2', category: 'عبارات حرفه‌ای', examples: [{ de: 'Man sollte auf andere Rücksicht nehmen.', fa: 'باید ملاحظه دیگران را کرد.' }, { de: 'Er nimmt immer Rücksicht auf seine Kollegen.', fa: 'او همیشه مراعات همکارانش را می‌کند.' }] },
      { id: 'v-b24-6', de: 'in Frage kommen', fa: 'مدنظر بودن / امکان‌پذیر بودن', phonetic: 'این فراگه کُمِن', pos: 'عبارت', level: 'b2', category: 'اصطلاحات', examples: [{ de: 'Diese Option kommt für uns nicht in Frage.', fa: 'این گزینه اصلاً برای ما مطرح نیست.' }, { de: 'Welche Termine kommen in Frage?', fa: 'کدام تاریخ‌ها مدنظر هستند؟' }] },
    ],
    grammarPoints: [
      {
        title: 'ساختارهای اسمی-فعلی (Nomen-Verb-Verbindungen)',
        summaryFa: 'به جای یک فعل ساده، در زبان رسمی و اداری از ترکیب یک اسم + فعل ثابت استفاده می‌شود.',
        tier: 'پیشرفته',
        table: {
          headers: ['عبارت حرفه‌ای', 'فعل ساده معادل', 'معنی'],
          rows: [
            ['eine Entscheidung treffen', 'entscheiden', 'تصمیم گرفتن'],
            ['eine Frage stellen', 'fragen', 'سوال پرسیدن'],
            ['Hilfe leisten', 'helfen', 'کمک رساندن'],
            ['Kritik üben', 'kritisieren', 'انتقاد کردن'],
            ['Rücksicht nehmen', 'berücksichtigen', 'ملاحظه کردن'],
          ],
        },
        examples: [
          { de: 'Bei Rückfragen stehen wir Ihnen jederzeit zur Verfügung.', fa: 'در صورت هرگونه سوال، هر زمان در اختیار شما هستیم.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Lara', roleFa: 'دوست', de: 'Morgen habe ich mein großes Vorstellungsgespräch!', fa: 'فردا مصاحبه شغلی بزرگم را دارم!', phonetic: 'مورگِن هابه ایش ماین گروسِس فُرشْتِلونگس‌گِشپْرِش!' },
      { speaker: 'Darius', roleFa: 'دوست', de: 'Ich drücke dir die Daumen! Halt mich unbedingt auf dem Laufenden!', fa: 'برات آرزوی موفقیت می‌کنم! حتماً مرا در جریان بگذار!', phonetic: 'ایش دروکه دیر دی داومِن!' },
    ],
    listening: {
      titleFa: 'شنیدار: پایان حرفه‌ای ایمیل و تماس',
      scenarioFa: 'جمله پایانی یک مشاور آلمانی.',
      lines: [
        { speaker: 'Beraterin', de: 'Falls noch Unklarheiten bestehen, stehe ich Ihnen selbstverständlich jederzeit zur Verfügung.', fa: 'چنانچه هنوز ابهامی وجود دارد، طبیعتاً در هر زمان در اختیار شما هستم.' },
      ],
      comprehension: [
        { questionFa: 'معنی عبارت zur Verfügung stehen چیست؟', options: ['خداحافظی کردن', 'در اختیار و دسترس بودن', 'عذرخواهی کردن'], answerIndex: 1, explanationFa: 'به معنی آماده پاسخگویی و در دسترس بودن.' },
      ],
    },
    reading: {
      titleDe: 'Übung macht den Meister',
      titleFa: 'تمرین انسان را استاد می‌کند',
      textDe: 'Wer eine Sprache bis zum Niveau B2 beherrscht, hat bereits eine beeindruckende Entscheidung getroffen: dranzubleiben, auch wenn es schwierig wird. Behalten Sie im Kopf: Aller Anfang ist schwer, aber Ende gut, alles gut!',
      textFa: 'کسی که زبانی را تا سطح B2 مسلط می‌شود، پیشاپیش تصمیم تحسین‌برانگیزی گرفته است: ادامه دادن حتی وقتی که سخت می‌شود. به خاطر بسپارید: هر آغازی دشوار است، اما پایان خوش یعنی همه چیز خوش است!',
      questions: [
        { questionFa: 'معنی Aller Anfang ist schwer چیست؟', options: ['پایان همه چیز مهم است', 'هر آغازی دشوار است', 'تمرین بی‌فایده است'], answerIndex: 1, explanationFa: 'Anfang = آغاز، schwer = دشوار.' },
      ],
    },
    writing: {
      titleFa: 'تمرین نوشتن: ایمیل حرفه‌ای پایانی دوره',
      promptFa: 'سه جمله با استفاده از اصطلاحات eine Entscheidung treffen، zur Verfügung stehen و auf dem Laufenden halten بنویسید.',
      hintsFa: ['Ich habe die Entscheidung getroffen, ...', 'Ich halte Sie auf dem Laufenden.'],
      sampleAnswerDe: 'Ich habe die Entscheidung getroffen, täglich Deutsch zu lernen. Bitte halten Sie mich über den nächsten Schritt auf dem Laufenden. Bei Fragen stehe ich Ihnen gern zur Verfügung.',
      sampleAnswerFa: 'تصمیم گرفتم روزانه آلمانی یاد بگیرم. لطفاً مرا در جریان قدم بعدی بگذارید. در صورت سوال با کمال میل در خدمتم.',
    },
    speakingPrompts: [
      { promptFa: 'به یکی از دوستانتان قبل از امتحان مهم انرژی مثبت و آرزوی موفقیت دهید.', starterDe: 'Ich drücke dir...', modelDe: 'Ich drücke dir ganz fest die Daumen! Du schaffst das bestimmt.', modelFa: 'از ته دل برایت آرزوی موفقیت می‌کنم! مطمئنم از پسش برمی‌آیی.' },
    ],
    audioSummaryText: 'Ich drücke dir die Daumen. Wir müssen eine Entscheidung treffen. Ich stehe Ihnen gern zur Verfügung. Ende gut, alles gut!',
  },
];
