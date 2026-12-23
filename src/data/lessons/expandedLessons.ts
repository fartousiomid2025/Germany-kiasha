import { GalleryClip, Lesson, LevelId, VocabItem } from '../../types';
import { ANIMALS_TUPLES, CompactClipTuple } from '../gallery/galleryAnimals';
import { COLORS_TUPLES, NUMBERS_TUPLES } from '../gallery/galleryColorsNumbers';
import { FOOD_TUPLES } from '../gallery/galleryFood';
import { SCHOOL_TUPLES } from '../gallery/gallerySchool';
import { NATURE_TUPLES } from '../gallery/galleryNature';
import { GREETINGS_TUPLES } from '../gallery/galleryGreetings';
import { DAILY_TUPLES } from '../gallery/galleryDaily';

interface TopicBlueprint {
  level: LevelId;
  order: number;
  titleFa: string;
  titleDe: string;
  titleEn: string;
  grammarTier: 'پایه' | 'متوسط' | 'پیشرفته';
  grammarTitle: string;
  grammarSummaryFa: string;
  grammarFormula: string;
  pool: CompactClipTuple[];
  sliceStart: number;
  sliceCount: number;
}

const BLUEPRINTS: TopicBlueprint[] = [
  // === STARTER (16 extra -> total 20!) ===
  { level: 'starter', order: 5, titleFa: 'حیوانات مزرعه و خانگی', titleDe: 'Tiere auf dem Bauernhof', titleEn: 'Farm & Pet Animals', grammarTier: 'پایه', grammarTitle: 'شناخت آرتیکل در نام حیوانات (der / die / das)', grammarSummaryFa: 'هر اسم آلمانی یک آرتیکل دارد: آبی (der)، قرمز (die)، سبز (das). در انگلیسی همه اسم‌ها فقط the می‌گیرند.', grammarFormula: 'DE: der Hund / die Katze / das Pferd  |  EN: the dog / the cat / the horse', pool: ANIMALS_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 6, titleFa: 'حیوانات وحشی و جنگل', titleDe: 'Wilde Tiere im Wald', titleEn: 'Wild & Forest Animals', grammarTier: 'پایه', grammarTitle: 'ساخت جمله ساده با «این ... است»', grammarSummaryFa: 'برای معرفی یک حیوان در آلمانی از «Das ist ...» و در انگلیسی از «This is ...» استفاده می‌کنیم.', grammarFormula: 'DE: Das ist ein Löwe.  |  EN: This is a lion.', pool: ANIMALS_TUPLES, sliceStart: 10, sliceCount: 10 },
  { level: 'starter', order: 7, titleFa: 'پرندگان و دنیای آسمان', titleDe: 'Vögel am Himmel', titleEn: 'Birds & Sky Creatures', grammarTier: 'پایه', grammarTitle: 'سوال پرسیدن درباره اشیاء و حیوانات', grammarSummaryFa: 'با «Was ist das?» در آلمانی و «What is this?» در انگلیسی نام هر چیز را می‌پرسیم.', grammarFormula: 'DE: Was ist das? — Das ist ein Vogel.  |  EN: What is this? — It is a bird.', pool: ANIMALS_TUPLES, sliceStart: 22, sliceCount: 10 },
  { level: 'starter', order: 8, titleFa: 'رنگ‌های اصلی و شاد', titleDe: 'Grundfarben lernen', titleEn: 'Primary & Basic Colors', grammarTier: 'پایه', grammarTitle: 'استفاده از صفت رنگ بعد از فعل است', grammarSummaryFa: 'در آلمانی و انگلیسی وقتی رنگ بعد از فعل «است» می‌آید تغییری نمی‌کند.', grammarFormula: 'DE: Das ist rot.  |  EN: It is red.', pool: COLORS_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 9, titleFa: 'رنگ‌های روشن، تیره و خاص', titleDe: 'Helle und dunkle Farben', titleEn: 'Light, Dark & Extra Colors', grammarTier: 'پایه', grammarTitle: 'ترکیب hell / dunkel در آلمانی', grammarSummaryFa: 'با گذاشتن hell قبل از رنگ آن را روشن و با dunkel آن را تیره می‌کنیم (در انگلیسی light / dark).', grammarFormula: 'DE: hellblau / dunkelgrün  |  EN: light blue / dark green', pool: COLORS_TUPLES, sliceStart: 10, sliceCount: 12 },
  { level: 'starter', order: 10, titleFa: 'اعداد ۱ تا ۲۰', titleDe: 'Zahlen von 1 bis 20', titleEn: 'Numbers 1 to 20', grammarTier: 'پایه', grammarTitle: 'الگوی اعداد ۱۳ تا ۱۹', grammarSummaryFa: 'اعداد ۱۳ تا ۱۹ با گذاشتن zehn در انتهای عدد یکان ساخته می‌شوند (در انگلیسی teen).', grammarFormula: 'DE: drei + zehn = dreizehn  |  EN: thirteen', pool: NUMBERS_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 11, titleFa: 'اعداد ۱۱ تا ۲۰ و شمارش اشیا', titleDe: 'Zahlen 11 bis 20', titleEn: 'Numbers 11 to 20 & Counting', grammarTier: 'پایه', grammarTitle: 'سوال «چند تا؟»', grammarSummaryFa: 'با «Wie viele?» در آلمانی و «How many?» در انگلیسی تعداد اشیا را می‌پرسیم.', grammarFormula: 'DE: Wie viele Äpfel?  |  EN: How many apples?', pool: NUMBERS_TUPLES, sliceStart: 10, sliceCount: 10 },
  { level: 'starter', order: 12, titleFa: 'میوه‌های خوشمزه', titleDe: 'Leckeres Obst', titleEn: 'Delicious Fruits', grammarTier: 'پایه', grammarTitle: 'گفتن «دوست دارم / می‌خورم»', grammarSummaryFa: 'برای بیان علاقه به خوراکی‌ها در آلمانی «Ich mag ...» و در انگلیسی «I like ...» می‌گوییم.', grammarFormula: 'DE: Ich mag Apfel.  |  EN: I like apple.', pool: FOOD_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 13, titleFa: 'میوه‌های تابستانی و رنگارنگ', titleDe: 'Sommerfrüchte', titleEn: 'Summer Fruits', grammarTier: 'پایه', grammarTitle: 'خواستن مودبانه یک خوراکی', grammarSummaryFa: 'برای درخواست مودبانه در آلمانی «Ich möchte ..., bitte» و در انگلیسی «I would like ..., please» می‌گوییم.', grammarFormula: 'DE: Ich möchte Mango, bitte.  |  EN: I would like mango, please.', pool: FOOD_TUPLES, sliceStart: 10, sliceCount: 10 },
  { level: 'starter', order: 14, titleFa: 'خانواده مهربان من', titleDe: 'Meine liebe Familie', titleEn: 'My Lovely Family', grammarTier: 'پایه', grammarTitle: 'ضمیر ملکی «مال من» (mein / meine)', grammarSummaryFa: 'در آلمانی برای مذکر/خنثی mein و برای مؤنث meine می‌گوییم؛ در انگلیسی همیشه my است.', grammarFormula: 'DE: mein Vater / meine Mutter  |  EN: my father / my mother', pool: SCHOOL_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 15, titleFa: 'اعضای خانواده و دوستان', titleDe: 'Verwandte und Freunde', titleEn: 'Relatives & Friends', grammarTier: 'پایه', grammarTitle: 'معرفی دیگران با «این ... است»', grammarSummaryFa: 'با «Das ist mein ...» در آلمانی و «This is my ...» در انگلیسی افراد خانواده را معرفی می‌کنیم.', grammarFormula: 'DE: Das ist mein Bruder.  |  EN: This is my brother.', pool: SCHOOL_TUPLES, sliceStart: 10, sliceCount: 10 },
  { level: 'starter', order: 16, titleFa: 'سلام و خداحافظی‌های روزانه', titleDe: 'Grüßen und Verabschieden', titleEn: 'Daily Greetings & Goodbyes', grammarTier: 'پایه', grammarTitle: 'تفاوت سلام رسمی و دوستانه', grammarSummaryFa: 'در آلمانی Hallo و Tschüss دوستانه هستند؛ در انگلیسی Hello/Hi و Bye دوستانه‌اند.', grammarFormula: 'DE: Guten Morgen! / Tschüss!  |  EN: Good morning! / Bye!', pool: GREETINGS_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 17, titleFa: 'تشکر، خواهش و معذرت‌خواهی', titleDe: 'Danke, Bitte und Sorry', titleEn: 'Thanks, Please & Apologies', grammarTier: 'پایه', grammarTitle: 'جملات کلیدی ادب', grammarSummaryFa: 'سه کلمه طلایی ادب در آلمانی Bitte, Danke, Entschuldigung و در انگلیسی Please, Thank you, Sorry هستند.', grammarFormula: 'DE: Danke schön! — Bitte schön!  |  EN: Thank you! — You are welcome!', pool: GREETINGS_TUPLES, sliceStart: 20, sliceCount: 10 },
  { level: 'starter', order: 18, titleFa: 'آب‌وهوا و آسمان', titleDe: 'Wetter und Himmel', titleEn: 'Weather & Sky', grammarTier: 'پایه', grammarTitle: 'توضیح هوا با «هوا ... است»', grammarSummaryFa: 'در آلمانی «Es ist ...» و در انگلیسی «It is ...» برای توصیف هوا به کار می‌روند.', grammarFormula: 'DE: Die Sonne scheint.  |  EN: The sun is shining.', pool: NATURE_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 19, titleFa: 'وسایل اتاق و خانه', titleDe: 'Dinge zu Hause', titleEn: 'Things at Home', grammarTier: 'پایه', grammarTitle: 'گفتن مکان یک وسیله', grammarSummaryFa: 'با «Wo ist ...?» در آلمانی و «Where is ...?» در انگلیسی جای هر وسیله را می‌پرسیم.', grammarFormula: 'DE: Wo ist das Buch?  |  EN: Where is the book?', pool: DAILY_TUPLES, sliceStart: 0, sliceCount: 10 },
  { level: 'starter', order: 20, titleFa: 'اعضای بدن و سلامتی', titleDe: 'Mein Körper', titleEn: 'My Body', grammarTier: 'پایه', grammarTitle: 'فعل داشتن (haben / have)', grammarSummaryFa: 'برای بیان اعضای بدن و داشته‌ها از «Ich habe ...» و «I have ...» استفاده می‌کنیم.', grammarFormula: 'DE: Ich habe zwei Hände.  |  EN: I have two hands.', pool: DAILY_TUPLES, sliceStart: 58, sliceCount: 10 },

  // === A1 (16 extra -> total 20!) ===
  { level: 'a1', order: 5, titleFa: 'سبزیجات و خرید از بازار', titleDe: 'Gemüse auf dem Markt', titleEn: 'Vegetables & Market Shopping', grammarTier: 'پایه', grammarTitle: 'جمع اسم‌های کاربردی و خرید', grammarSummaryFa: 'در بازار از «Ich brauche ...» (نیاز دارم) و در انگلیسی از «I need ...» استفاده کنید.', grammarFormula: 'DE: Ich brauche Tomaten.  |  EN: I need tomatoes.', pool: FOOD_TUPLES, sliceStart: 20, sliceCount: 10 },
  { level: 'a1', order: 6, titleFa: 'نانوایی، شیرینی و صبحانه', titleDe: 'Bäckerei und Frühstück', titleEn: 'Bakery & Breakfast', grammarTier: 'پایه', grammarTitle: 'سفارش صبحانه در نانوایی', grammarSummaryFa: 'در آلمانی با «Haben Sie ...?» و در انگلیسی با «Do you have ...?» موجودی را بپرسید.', grammarFormula: 'DE: Haben Sie Brot?  |  EN: Do you have bread?', pool: FOOD_TUPLES, sliceStart: 40, sliceCount: 10 },
  { level: 'a1', order: 7, titleFa: 'نوشیدنی‌ها و سفارش در کافه', titleDe: 'Getränke im Café', titleEn: 'Drinks & Café Orders', grammarTier: 'پایه', grammarTitle: 'فعل نوشیدن (trinken / drink)', grammarSummaryFa: 'در آلمانی صرف فعل trinken با ضمیر تغییر می‌کند؛ در انگلیسی فقط برای he/she حرف s اضافه می‌شود.', grammarFormula: 'DE: Ich trinke Tee.  |  EN: I drink tea.', pool: FOOD_TUPLES, sliceStart: 82, sliceCount: 10 },
  { level: 'a1', order: 8, titleFa: 'لوازم مدرسه و کیف من', titleDe: 'Schulsachen und Tasche', titleEn: 'School Supplies & My Bag', grammarTier: 'پایه', grammarTitle: 'مفعول مستقیم ساده (Akkusativ)', grammarSummaryFa: 'در آلمانی آرتیکل der در جایگاه مفعول به den تبدیل می‌شود (مثل einen Stift).', grammarFormula: 'DE: Ich habe einen Stift.  |  EN: I have a pen.', pool: SCHOOL_TUPLES, sliceStart: 39, sliceCount: 10 },
  { level: 'a1', order: 9, titleFa: 'کلاس درس و معلم', titleDe: 'Im Klassenzimmer', titleEn: 'In the Classroom', grammarTier: 'پایه', grammarTitle: 'جملات کاربردی در کلاس', grammarSummaryFa: 'برای درخواست کمک در کلاس بگویید «Können Sie helfen?» یا «Can you help me?».', grammarFormula: 'DE: Darf ich fragen?  |  EN: May I ask?', pool: SCHOOL_TUPLES, sliceStart: 30, sliceCount: 10 },
  { level: 'a1', order: 10, titleFa: 'اعداد ۲۱ تا ۶۰ و ساعت', titleDe: 'Zahlen 21 bis 60', titleEn: 'Numbers 21 to 60', grammarTier: 'پایه', grammarTitle: 'خواندن اعداد دو رقمی به آلمانی', grammarSummaryFa: 'در آلمانی ابتدا یکان و سپس دهگان خوانده می‌شود (مثل einundzwanzig = یک و بیست). در انگلیسی برعکس است (twenty-one).', grammarFormula: 'DE: ein-und-zwanzig (21)  |  EN: twenty-one (21)', pool: NUMBERS_TUPLES, sliceStart: 20, sliceCount: 10 },
  { level: 'a1', order: 11, titleFa: 'اعداد ۶۱ تا ۱۰۰ و قیمت‌ها', titleDe: 'Zahlen 61 bis 100', titleEn: 'Numbers 61 to 100 & Prices', grammarTier: 'پایه', grammarTitle: 'پرسیدن قیمت (Wie viel kostet...?)', grammarSummaryFa: 'با «Wie viel kostet das?» در آلمانی و «How much is this?» در انگلیسی قیمت را می‌پرسیم.', grammarFormula: 'DE: Das kostet fünfzig Euro.  |  EN: It costs fifty euros.', pool: NUMBERS_TUPLES, sliceStart: 60, sliceCount: 10 },
  { level: 'a1', order: 12, titleFa: 'ماشین‌ها و حمل‌ونقل شهری', titleDe: 'Autos und Verkehr', titleEn: 'Cars & City Transport', grammarTier: 'پایه', grammarTitle: 'حرف اضافه mit / by برای وسایل نقلیه', grammarSummaryFa: 'در آلمانی «mit dem Bus» و در انگلیسی «by bus» به معنی «با اتوبوس» است.', grammarFormula: 'DE: Ich fahre mit dem Bus.  |  EN: I go by bus.', pool: NATURE_TUPLES, sliceStart: 60, sliceCount: 10 },
  { level: 'a1', order: 13, titleFa: 'لباس‌ها و پوشیدن', titleDe: 'Kleidung und Mode', titleEn: 'Clothes & Getting Dressed', grammarTier: 'پایه', grammarTitle: 'فعل پوشیدن (tragen / wear)', grammarSummaryFa: 'در آلمانی فعل tragen برای لباس به کار می‌رود و در انگلیسی wear.', grammarFormula: 'DE: Ich trage eine Jacke.  |  EN: I am wearing a jacket.', pool: DAILY_TUPLES, sliceStart: 37, sliceCount: 10 },
  { level: 'a1', order: 14, titleFa: 'وسایل آشپزخانه و غذاخوردن', titleDe: 'In der Küche', titleEn: 'In the Kitchen', grammarTier: 'پایه', grammarTitle: 'درخواست وسایل روی میز', grammarSummaryFa: 'برای خواستن بشقاب یا قاشق با «Gib mir bitte...» یا «Please pass me...» جمله می‌سازیم.', grammarFormula: 'DE: Ein Glas, bitte!  |  EN: A glass, please!', pool: DAILY_TUPLES, sliceStart: 21, sliceCount: 10 },
  { level: 'a1', order: 15, titleFa: 'کارهای روزانه از صبح تا شب', titleDe: 'Tägliche Aktivitäten', titleEn: 'Daily Activities', grammarTier: 'پایه', grammarTitle: 'فعل‌های روزمره پرکاربرد', grammarSummaryFa: 'بیشتر فعل‌های آلمانی در حالت مصدر به -en ختم می‌شوند و در انگلیسی با to شروع می‌شوند.', grammarFormula: 'DE: schlafen / essen / lernen  |  EN: to sleep / to eat / to learn', pool: DAILY_TUPLES, sliceStart: 72, sliceCount: 10 },
  { level: 'a1', order: 16, titleFa: 'ورزش، بازی و سرگرمی', titleDe: 'Sport und Spielen', titleEn: 'Sports, Play & Hobbies', grammarTier: 'پایه', grammarTitle: 'ساخت جمله با فعل بازی کردن (spielen / play)', grammarSummaryFa: 'با قید gern در آلمانی علاقه را نشان می‌دهیم: «Ich spiele gern Fußball».', grammarFormula: 'DE: Ich spiele gern.  |  EN: I like to play.', pool: DAILY_TUPLES, sliceStart: 80, sliceCount: 10 },
  { level: 'a1', order: 17, titleFa: 'حیوانات دریایی و اقیانوس', titleDe: 'Tiere im Meer', titleEn: 'Sea & Ocean Animals', grammarTier: 'پایه', grammarTitle: 'حرف اضافه مکان در آب (im / in the)', grammarSummaryFa: 'ترکیب in + dem به صورت im درمی‌آید (در آب = im Wasser).', grammarFormula: 'DE: Der Fisch schwimmt im Meer.  |  EN: The fish swims in the sea.', pool: ANIMALS_TUPLES, sliceStart: 42, sliceCount: 10 },
  { level: 'a1', order: 18, titleFa: 'خوراکی‌های خوشمزه و دسرها', titleDe: 'Süßigkeiten und Snacks', titleEn: 'Snacks & Desserts', grammarTier: 'پایه', grammarTitle: 'صفت‌های مزه (süß / lecker)', grammarSummaryFa: 'برای تعریف از غذا در آلمانی «Das ist lecker!» و در انگلیسی «This is delicious!» می‌گوییم.', grammarFormula: 'DE: Der Kuchen ist lecker.  |  EN: The cake is delicious.', pool: FOOD_TUPLES, sliceStart: 46, sliceCount: 10 },
  { level: 'a1', order: 19, titleFa: 'احوال‌پرسی و معرفی کامل', titleDe: 'Sich vorstellen', titleEn: 'Introducing Yourself', grammarTier: 'پایه', grammarTitle: 'سه سوال طلایی آشنایی', grammarSummaryFa: 'اسم، سن و کشور خود را به آلمانی و انگلیسی با اعتمادبه‌نفس بپرسید و جواب دهید.', grammarFormula: 'DE: Wie heißt du? / Woher kommst du?  |  EN: What is your name? / Where are you from?', pool: GREETINGS_TUPLES, sliceStart: 34, sliceCount: 10 },
  { level: 'a1', order: 20, titleFa: 'گیاهان، گل‌ها و باغچه', titleDe: 'Blumen und Garten', titleEn: 'Flowers & Garden', grammarTier: 'پایه', grammarTitle: 'توصیف رنگ و اندازه گل‌ها', grammarSummaryFa: 'صفت قبل از اسم در انگلیسی ثابت است و در آلمانی پسوند ساده می‌گیرد.', grammarFormula: 'DE: eine schöne Blume  |  EN: a beautiful flower', pool: NATURE_TUPLES, sliceStart: 22, sliceCount: 10 },

  // === A2 (16 extra -> total 20!) ===
  { level: 'a2', order: 5, titleFa: 'حشرات و دنیای کوچک طبیعت', titleDe: 'Insekten und kleine Tiere', titleEn: 'Insects & Tiny Creatures', grammarTier: 'متوسط', grammarTitle: 'مقایسه صفت‌ها (Komparativ)', grammarSummaryFa: 'برای مقایسه در آلمانی -er + als و در انگلیسی -er + than به کار می‌رود.', grammarFormula: 'DE: kleiner als  |  EN: smaller than', pool: ANIMALS_TUPLES, sliceStart: 83, sliceCount: 10 },
  { level: 'a2', order: 6, titleFa: 'غذاهای اصلی و وعده‌های غذایی', titleDe: 'Mahlzeiten des Tages', titleEn: 'Main Meals & Cooking', grammarTier: 'متوسط', grammarTitle: 'زمان گذشته ساده با Perfekt', grammarSummaryFa: 'برای صحبت از غذایی که دیروز خوردید از «Ich habe ... gegessen» و «I ate ...» استفاده کنید.', grammarFormula: 'DE: Ich habe Pizza gegessen.  |  EN: I ate pizza.', pool: FOOD_TUPLES, sliceStart: 61, sliceCount: 10 },
  { level: 'a2', order: 7, titleFa: 'کوهستان، دریا و مناظر طبیعی', titleDe: 'Berge, Flüsse und Meer', titleEn: 'Mountains, Rivers & Landscapes', grammarTier: 'متوسط', grammarTitle: 'حرف اضافه جهت (in die / ans)', grammarSummaryFa: 'برای رفتن به کوه یا ساحل در آلمانی از Akkusativ و در انگلیسی از to استفاده می‌کنیم.', grammarFormula: 'DE: Wir fahren ans Meer.  |  EN: We are going to the beach.', pool: NATURE_TUPLES, sliceStart: 38, sliceCount: 10 },
  { level: 'a2', order: 8, titleFa: 'قطار، هواپیما و سفرهای دور', titleDe: 'Zug, Flugzeug und Reisen', titleEn: 'Trains, Planes & Travel', grammarTier: 'متوسط', grammarTitle: 'فعل‌های حرکتی با sein در گذشته', grammarSummaryFa: 'در آلمانی فعل‌هایی مثل fahren و fliegen در گذشته با bin/bist/ist ساخته می‌شوند.', grammarFormula: 'DE: Ich bin nach Berlin geflogen.  |  EN: I flew to Berlin.', pool: NATURE_TUPLES, sliceStart: 77, sliceCount: 10 },
  { level: 'a2', order: 9, titleFa: 'درس‌ها و موضوعات مدرسه', titleDe: 'Schulfächer und Lernen', titleEn: 'School Subjects & Study', grammarTier: 'متوسط', grammarTitle: 'ترجیح دادن با lieber / prefer', grammarSummaryFa: 'برای گفتن درس مورد علاقه از «Ich mag ... lieber» و «I prefer ...» استفاده کنید.', grammarFormula: 'DE: Ich mag Musik lieber.  |  EN: I prefer music.', pool: SCHOOL_TUPLES, sliceStart: 89, sliceCount: 10 },
  { level: 'a2', order: 10, titleFa: 'امتحان، تکالیف و موفقیت', titleDe: 'Prüfung und Erfolg', titleEn: 'Exams, Homework & Success', grammarTier: 'متوسط', grammarTitle: 'فعل کمکی باید (müssen / must)', grammarSummaryFa: 'فعل müssen/must اجبار و ضرورت را نشان می‌دهد و در آلمانی فعل اصلی را به آخر می‌فرستد.', grammarFormula: 'DE: Ich muss heute lernen.  |  EN: I must study today.', pool: SCHOOL_TUPLES, sliceStart: 80, sliceCount: 10 },
  { level: 'a2', order: 11, titleFa: 'آرزوها، تبریک‌ها و مناسبت‌ها', titleDe: 'Wünsche und Feste', titleEn: 'Wishes & Celebrations', grammarTier: 'متوسط', grammarTitle: 'ساختار آرزوهای مودبانه', grammarSummaryFa: 'برای تبریک گفتن در مناسبت‌ها از حالت Akkusativ در عباراتی مانند Alles Gute و Viel Glück استفاده می‌کنیم.', grammarFormula: 'DE: Herzlichen Glückwunsch!  |  EN: Congratulations!', pool: GREETINGS_TUPLES, sliceStart: 56, sliceCount: 10 },
  { level: 'a2', order: 12, titleFa: 'درخواست کمک و رفع سوءتفاهم', titleDe: 'Um Hilfe bitten', titleEn: 'Asking for Help Politely', grammarTier: 'متوسط', grammarTitle: 'سوالات مودبانه با können / could', grammarSummaryFa: 'برای درخواست مؤدبانه بگویید «Kannst du mir helfen?» یا «Could you help me?».', grammarFormula: 'DE: Noch einmal, bitte!  |  EN: One more time, please!', pool: GREETINGS_TUPLES, sliceStart: 80, sliceCount: 10 },
  { level: 'a2', order: 13, titleFa: 'تکنولوژی، دوربین و ابزار روزمره', titleDe: 'Technik im Alltag', titleEn: 'Everyday Tech & Gadgets', grammarTier: 'متوسط', grammarTitle: 'جمله پیرو با weil / because', grammarSummaryFa: 'بعد از weil فعل در آلمانی به آخر جمله می‌رود، اما در انگلیسی بعد از because ترتیب عادی است.', grammarFormula: 'DE: weil ich ein Handy habe  |  EN: because I have a phone', pool: DAILY_TUPLES, sliceStart: 16, sliceCount: 10 },
  { level: 'a2', order: 14, titleFa: 'بهداشت، حمام و مراقبت روزانه', titleDe: 'Pflege und Gesundheit', titleEn: 'Hygiene & Daily Care', grammarTier: 'متوسط', grammarTitle: 'فعل‌های انعکاسی ساده', grammarSummaryFa: 'برای شستن دست و صورت در آلمانی از sich waschen و در انگلیسی از wash up استفاده می‌کنیم.', grammarFormula: 'DE: Ich wasche meine Hände.  |  EN: I wash my hands.', pool: DAILY_TUPLES, sliceStart: 30, sliceCount: 8 },
  { level: 'a2', order: 15, titleFa: 'حیوانات قطبی و استرالیا', titleDe: 'Besondere Tiere der Welt', titleEn: 'Unique Animals Around the World', grammarTier: 'متوسط', grammarTitle: 'توصیف توانایی با können / can', grammarSummaryFa: 'با können/can می‌توانید بگویید هر حیوان چه کاری می‌تواند انجام دهد.', grammarFormula: 'DE: Der Pinguin kann gut schwimmen.  |  EN: The penguin can swim well.', pool: ANIMALS_TUPLES, sliceStart: 66, sliceCount: 10 },
  { level: 'a2', order: 16, titleFa: 'چاشنی‌ها، آشپزی و دستور غذا', titleDe: 'Kochen und Gewürze', titleEn: 'Cooking & Ingredients', grammarTier: 'متوسط', grammarTitle: 'جمله امری دوستانه (Imperativ)', grammarSummaryFa: 'در دستور آشپزی فعل در ابتدای جمله می‌آید: «Nimm Salz!» / «Add salt!».', grammarFormula: 'DE: Öffne das Glas!  |  EN: Open the jar!', pool: FOOD_TUPLES, sliceStart: 75, sliceCount: 10 },
  { level: 'a2', order: 17, titleFa: 'ابزار نقاشی، هنر و کاردستی', titleDe: 'Kunst und Basteln', titleEn: 'Art, Painting & Crafts', grammarTier: 'متوسط', grammarTitle: 'فعل‌های مرکب و کاربردی', grammarSummaryFa: 'برای توضیح فعالیت هنری از «Ich zeichne mit ...» و «I draw with ...» استفاده می‌کنیم.', grammarFormula: 'DE: Ich male mit dem Pinsel.  |  EN: I paint with a brush.', pool: SCHOOL_TUPLES, sliceStart: 52, sliceCount: 10 },
  { level: 'a2', order: 18, titleFa: 'فصول و تغییرات آب‌وهوا', titleDe: 'Wetterphänomene', titleEn: 'Weather Phenomena', grammarTier: 'متوسط', grammarTitle: 'جمله شرطی ساده با wenn / if', grammarSummaryFa: 'وقتی می‌خواهید شرط بگذارید: «Wenn es regnet, nehme ich einen Schirm».', grammarFormula: 'DE: Wenn es schneit...  |  EN: If it snows...', pool: NATURE_TUPLES, sliceStart: 8, sliceCount: 10 },
  { level: 'a2', order: 19, titleFa: 'عبارات تشویق و انرژی مثبت', titleDe: 'Loben und Ermutigen', titleEn: 'Praise & Encouragement', grammarTier: 'متوسط', grammarTitle: 'صفت‌های مثبت در گفتگو', grammarSummaryFa: 'این عبارات کوتاه برای تشویق بچه‌ها و دوستان در گفتگوهای روزمره عالی هستند.', grammarFormula: 'DE: Gut gemacht! / Du schaffst das!  |  EN: Well done! / You can do it!', pool: GREETINGS_TUPLES, sliceStart: 68, sliceCount: 10 },
  { level: 'a2', order: 20, titleFa: 'اعداد بزرگ و شمارش تا ۱۰۰', titleDe: 'Zahlen bis 100 sicher nutzen', titleEn: 'Mastering Numbers up to 100', grammarTier: 'متوسط', grammarTitle: 'تفاوت dreißig با بقیه دهگان‌ها', grammarSummaryFa: 'همه دهگان‌ها به -zig ختم می‌شوند به‌جز عدد ۳۰ که در آلمانی با ß نوشته می‌شود: dreißig.', grammarFormula: 'DE: dreißig (30) vs. vierzig (40)  |  EN: thirty (30) vs. forty (40)', pool: NUMBERS_TUPLES, sliceStart: 89, sliceCount: 11 },

  // === B1 (16 extra -> total 20!) ===
  { level: 'b1', order: 5, titleFa: 'مقایسه حیوانات و زیستگاه‌ها', titleDe: 'Lebensräume der Tiere', titleEn: 'Animal Habitats & Ecology', grammarTier: 'متوسط', grammarTitle: 'جملات موصولی ساده (der/die/das)', grammarSummaryFa: 'برای توصیف دقیق‌تر یک اسم از جمله موصولی استفاده می‌کنیم: «Ein Tier, das schnell läuft».', grammarFormula: 'DE: Ein Tier, das im Wald lebt  |  EN: An animal that lives in the forest', pool: ANIMALS_TUPLES, sliceStart: 56, sliceCount: 10 },
  { level: 'b1', order: 6, titleFa: 'تغذیه سالم و سبک زندگی', titleDe: 'Gesund essen und leben', titleEn: 'Healthy Eating & Lifestyle', grammarTier: 'متوسط', grammarTitle: 'ساختار هدف با um ... zu / in order to', grammarSummaryFa: 'برای بیان هدف از «um gesund zu bleiben» در آلمانی و «to stay healthy» در انگلیسی استفاده می‌کنیم.', grammarFormula: 'DE: um gesund zu bleiben  |  EN: in order to stay healthy', pool: FOOD_TUPLES, sliceStart: 30, sliceCount: 10 },
  { level: 'b1', order: 7, titleFa: 'محیط زیست و تغییرات آب‌وهوایی', titleDe: 'Natur und Umweltschutz', titleEn: 'Environment & Nature Care', grammarTier: 'متوسط', grammarTitle: 'توصیه کردن با sollte / should', grammarSummaryFa: 'برای دادن پیشنهاد یا توصیه اخلاقی از «Man sollte ...» و «We should ...» استفاده می‌کنیم.', grammarFormula: 'DE: Wir sollten die Natur schützen.  |  EN: We should protect nature.', pool: NATURE_TUPLES, sliceStart: 48, sliceCount: 10 },
  { level: 'b1', order: 8, titleFa: 'حمل‌ونقل آینده و انرژی پاک', titleDe: 'Verkehr der Zukunft', titleEn: 'Future Transport & Travel', grammarTier: 'متوسط', grammarTitle: 'آینده ساده با werden / will', grammarSummaryFa: 'برای پیش‌بینی آینده در آلمانی از «werden + Infinitiv» و در انگلیسی از «will + verb» استفاده می‌کنیم.', grammarFormula: 'DE: Es wird schneller sein.  |  EN: It will be faster.', pool: NATURE_TUPLES, sliceStart: 82, sliceCount: 10 },
  { level: 'b1', order: 9, titleFa: 'آداب معاشرت در کشورهای آلمانی‌زبان', titleDe: 'Höflichkeit im Alltag', titleEn: 'Etiquette & Politeness', grammarTier: 'متوسط', grammarTitle: 'استفاده از Konjunktiv II برای ادب بیشتر', grammarSummaryFa: 'عباراتی مثل Könnten / Würden در آلمانی و Could / Would در انگلیسی درخواست را بسیار محترمانه می‌کنند.', grammarFormula: 'DE: Könnten Sie das wiederholen?  |  EN: Could you repeat that?', pool: GREETINGS_TUPLES, sliceStart: 46, sliceCount: 10 },
  { level: 'b1', order: 10, titleFa: 'گفتگوهای روزمره و برنامه‌ریزی', titleDe: 'Alltag planen und ordnen', titleEn: 'Planning & Organizing Daily Life', grammarTier: 'متوسط', grammarTitle: 'حروف ربط دو‌قسمتی ساده', grammarSummaryFa: 'برای منظم‌کردن داستان روزانه از zuerst (ابتدا)، dann (سپس)، danach (بعدش) استفاده کنید.', grammarFormula: 'DE: Zuerst ..., dann ..., endlich ...  |  EN: First ..., then ..., finally ...', pool: DAILY_TUPLES, sliceStart: 88, sliceCount: 12 },
  { level: 'b1', order: 11, titleFa: 'ساختمان مدرسه و کار گروهی', titleDe: 'Teamarbeit in der Schule', titleEn: 'School Life & Teamwork', grammarTier: 'متوسط', grammarTitle: 'ابراز نظر شخصی با Meiner Meinung nach', grammarSummaryFa: 'برای بیان نظر خود در بحث‌های کلاسی از «Meiner Meinung nach...» یا «In my opinion...» استفاده می‌کنیم.', grammarFormula: 'DE: Meiner Meinung nach...  |  EN: In my opinion...', pool: SCHOOL_TUPLES, sliceStart: 68, sliceCount: 10 },
  { level: 'b1', order: 12, titleFa: 'رنگ‌ها در طراحی و هنر', titleDe: 'Farben und Gestaltung', titleEn: 'Colors in Art & Design', grammarTier: 'متوسط', grammarTitle: 'تفاوت رنگ در نقش صفت و اسم', grammarSummaryFa: 'وقتی اسم رنگ به کار می‌رود در آلمانی با حرف بزرگ نوشته می‌شود (das Blau = رنگ آبی).', grammarFormula: 'DE: Ich mag das helle Blau.  |  EN: I like the light blue.', pool: COLORS_TUPLES, sliceStart: 22, sliceCount: 14 },
  { level: 'b1', order: 13, titleFa: 'خوراکی‌های بین‌المللی', titleDe: 'Internationale Küche', titleEn: 'International Cuisine', grammarTier: 'متوسط', grammarTitle: 'مجهول ساده در حال (wird gemacht)', grammarSummaryFa: 'برای گفتن نحوه تهیه یک غذا از ساختار مجهول «wird gekocht / is cooked» استفاده کنید.', grammarFormula: 'DE: Reis wird gekocht.  |  EN: Rice is cooked.', pool: FOOD_TUPLES, sliceStart: 68, sliceCount: 10 },
  { level: 'b1', order: 14, titleFa: 'خاطرات کودکی و اسباب‌بازی‌ها', titleDe: 'Kindheit und Spiele', titleEn: 'Childhood & Favorite Toys', grammarTier: 'متوسط', grammarTitle: 'گذشته روایی (Präteritum) برای بود و داشت', grammarSummaryFa: 'در روایت خاطرات معمولاً به جای Perfekt از war/hatte و was/had استفاده می‌شود.', grammarFormula: 'DE: Früher hatte ich ein Pferd.  |  EN: I used to have a horse.', pool: DAILY_TUPLES, sliceStart: 50, sliceCount: 10 },
  { level: 'b1', order: 15, titleFa: 'سفر با کشتی و ماجراجویی دریایی', titleDe: 'Abenteuer auf dem Wasser', titleEn: 'Ocean Adventures & Boats', grammarTier: 'متوسط', grammarTitle: 'قیدهای زمان و توالی', grammarSummaryFa: 'استفاده از während (در حین) و bevor (قبل از) داستان‌گویی را روان‌تر می‌کند.', grammarFormula: 'DE: Während wir segeln...  |  EN: While we are sailing...', pool: NATURE_TUPLES, sliceStart: 87, sliceCount: 10 },
  { level: 'b1', order: 16, titleFa: 'دوستی، احساسات و همدلی', titleDe: 'Freundschaft und Gefühle', titleEn: 'Friendship & Empathy', grammarTier: 'متوسط', grammarTitle: 'جمله پیرو با dass / that', grammarSummaryFa: 'بعد از verbs of feeling/thinking می‌توانیم با dass (در آلمانی) و that (در انگلیسی) توضیح بدهیم.', grammarFormula: 'DE: Ich bin froh, dass du da bist.  |  EN: I am glad that you are here.', pool: GREETINGS_TUPLES, sliceStart: 90, sliceCount: 10 },
  { level: 'b1', order: 17, titleFa: 'حیوانات نادر و حفاظت از آن‌ها', titleDe: 'Seltene Tiere schützen', titleEn: 'Protecting Rare Species', grammarTier: 'متوسط', grammarTitle: 'جمله سببی با deshalb / therefore', grammarSummaryFa: 'بعد از deshalb فعل در جایگاه دوم می‌آید و فاعل بعد از آن قرار می‌گیرد.', grammarFormula: 'DE: ..., deshalb schützen wir sie.  |  EN: ..., therefore we protect them.', pool: ANIMALS_TUPLES, sliceStart: 75, sliceCount: 10 },
  { level: 'b1', order: 18, titleFa: 'مقایسه فرهنگ سلام در مناطق مختلف', titleDe: 'Grüße aus aller Welt', titleEn: 'Regional Greetings', grammarTier: 'متوسط', grammarTitle: 'تفاوت Servus، Moin و Grüß Gott', grammarSummaryFa: 'در شمال آلمان Moin و در جنوب Servus رایج است؛ شناخت تفاوت‌های منطقه‌ای مکالمه را طبیعی می‌کند.', grammarFormula: 'DE: Moin! / Servus!  |  EN: Hi! (regional)', pool: GREETINGS_TUPLES, sliceStart: 90, sliceCount: 10 },
  { level: 'b1', order: 19, titleFa: 'آمار، درصد و اعداد دقیق', titleDe: 'Zahlen und Vergleiche', titleEn: 'Data & Accurate Numbers', grammarTier: 'متوسط', grammarTitle: 'استفاده از درصد و مقایسه در متن', grammarSummaryFa: 'در متن‌های خبری و درسی با Prozent / percent مقایسه انجام می‌دهیم.', grammarFormula: 'DE: 50 Prozent  |  EN: 50 percent', pool: NUMBERS_TUPLES, sliceStart: 40, sliceCount: 10 },
  { level: 'b1', order: 20, titleFa: 'مدیریت زمان و عادت‌های موفق', titleDe: 'Zeitmanagement', titleEn: 'Time Management & Habits', grammarTier: 'متوسط', grammarTitle: 'جملات تضاد با obwohl / although', grammarSummaryFa: 'در آلمانی بعد از obwohl فعل به آخر جمله می‌رود، ولی در انگلیسی ترتیب عادی باقی می‌ماند.', grammarFormula: 'DE: Obwohl es spät ist...  |  EN: Although it is late...', pool: SCHOOL_TUPLES, sliceStart: 20, sliceCount: 10 },

  // === B2 (16 extra -> total 20!) ===
  { level: 'b2', order: 5, titleFa: 'بوم‌شناسی پیشرفته و تنوع زیستی', titleDe: 'Artenvielfalt und Ökologie', titleEn: 'Biodiversity & Ecosystems', grammarTier: 'پیشرفته', grammarTitle: 'ساختارهای اسمی‌سازی در متون علمی', grammarSummaryFa: 'در سطح B2 فعل‌ها را به اسم تبدیل می‌کنیم تا متن رسمی‌تر و علمی‌تر شود (schützen → der Schutz).', grammarFormula: 'DE: der Schutz der Tiere  |  EN: the protection of animals', pool: ANIMALS_TUPLES, sliceStart: 92, sliceCount: 12 },
  { level: 'b2', order: 6, titleFa: 'فرهنگ غذایی و سلامت عمومی', titleDe: 'Ernährungskultur und Gesundheit', titleEn: 'Food Culture & Public Health', grammarTier: 'پیشرفته', grammarTitle: 'جملات مجهول با فعل کمکی', grammarSummaryFa: 'ترکیب فعل کمکی با مجهول برای بیان قوانین تغذیه‌ای و علمی به کار می‌رود.', grammarFormula: 'DE: Obst muss gewaschen werden.  |  EN: Fruit must be washed.', pool: FOOD_TUPLES, sliceStart: 88, sliceCount: 12 },
  { level: 'b2', order: 7, titleFa: 'شهرسازی، ترافیک و محیط شهری', titleDe: 'Moderne Städte und Mobilität', titleEn: 'Urban Mobility & Cities', grammarTier: 'پیشرفته', grammarTitle: 'تبدیل جمله پیرو به عبارت اسمی (wegen / despite)', grammarSummaryFa: 'استفاده از trotz (علی‌رغم) و wegen (به دلیل) با Genitiv نوشتار را حرفه‌ای می‌کند.', grammarFormula: 'DE: trotz des Verkehrs  |  EN: despite the traffic', pool: NATURE_TUPLES, sliceStart: 90, sliceCount: 10 },
  { level: 'b2', order: 8, titleFa: 'روابط بین‌نسلی و خانواده مدرن', titleDe: 'Familie im Wandel', titleEn: 'Modern Family Dynamics', grammarTier: 'پیشرفته', grammarTitle: 'حروف ربط دو‌قسمتی (sowohl ... als auch)', grammarSummaryFa: 'برای بیان «هم ... و هم ...» در آلمانی از sowohl ... als auch و در انگلیسی از both ... and استفاده می‌کنیم.', grammarFormula: 'DE: sowohl Eltern als auch Kinder  |  EN: both parents and children', pool: SCHOOL_TUPLES, sliceStart: 12, sliceCount: 10 },
  { level: 'b2', order: 9, titleFa: 'سواد دیجیتال و آینده آموزش', titleDe: 'Digitale Bildung', titleEn: 'Digital Education & Future', grammarTier: 'پیشرفته', grammarTitle: 'صفت‌های فاعلی و مفعولی (Partizip I/II)', grammarSummaryFa: 'در متون آکادمیک از Partizip به‌عنوان صفت استفاده می‌کنیم تا جمله فشرده‌تر شود.', grammarFormula: 'DE: die wachsende Schule  |  EN: the growing school', pool: SCHOOL_TUPLES, sliceStart: 70, sliceCount: 10 },
  { level: 'b2', order: 10, titleFa: 'ارتباطات حرفه‌ای و دیپلماسی', titleDe: 'Professionelle Kommunikation', titleEn: 'Professional Communication', grammarTier: 'پیشرفته', grammarTitle: 'بیان احتمال و فرض در گفتگو', grammarSummaryFa: 'در آلمانی با dürfte/müsste و در انگلیسی با might/must میزان اطمینان را بیان می‌کنیم.', grammarFormula: 'DE: Das dürfte hilfreich sein.  |  EN: That might be helpful.', pool: GREETINGS_TUPLES, sliceStart: 14, sliceCount: 10 },
  { level: 'b2', order: 11, titleFa: 'معماری، فضا و زندگی مدرن', titleDe: 'Wohnen und Architektur', titleEn: 'Architecture & Living Spaces', grammarTier: 'پیشرفته', grammarTitle: 'جملات شرطی غیرواقعی (Konjunktiv II)', grammarSummaryFa: 'برای بیان فرضیات و آرزوها از «Wenn ich ..., würde ich ...» استفاده کنید.', grammarFormula: 'DE: Wenn ich ein Haus hätte...  |  EN: If I had a house...', pool: DAILY_TUPLES, sliceStart: 6, sliceCount: 10 },
  { level: 'b2', order: 12, titleFa: 'روان‌شناسی رنگ‌ها در زندگی', titleDe: 'Wirkung der Farben', titleEn: 'Psychology of Colors', grammarTier: 'پیشرفته', grammarTitle: 'کاربرد مجازی صفت‌های رنگ', grammarSummaryFa: 'رنگ‌ها در اصطلاحات و تحلیل‌های هنری معانی مجازی جالبی دارند.', grammarFormula: 'DE: grün vor Neid / rot sehen  |  EN: green with envy', pool: COLORS_TUPLES, sliceStart: 15, sliceCount: 10 },
  { level: 'b2', order: 13, titleFa: 'تحلیل داده‌ها و رشد اقتصادی', titleDe: 'Zahlen, Trends und Analyse', titleEn: 'Trends, Numbers & Analysis', grammarTier: 'پیشرفته', grammarTitle: 'عبارات تحلیلی برای گزارش‌نویسی', grammarSummaryFa: 'گزارش‌های دقیق از عباراتی مانند «um ... steigen» و «increase by ...» استفاده می‌کنند.', grammarFormula: 'DE: von 50 auf 80 steigen  |  EN: rise from 50 to 80', pool: NUMBERS_TUPLES, sliceStart: 70, sliceCount: 10 },
  { level: 'b2', order: 14, titleFa: 'آب‌وهوای جهانی و پایداری', titleDe: 'Klimawandel und Nachhaltigkeit', titleEn: 'Climate & Sustainability', grammarTier: 'پیشرفته', grammarTitle: 'جملات پیرو نتیجه‌گیر (sodass / so that)', grammarSummaryFa: 'با sodass در آلمانی و so that در انگلیسی نتیجه منطقی یک عمل را بیان می‌کنیم.', grammarFormula: 'DE: ..., sodass es sauber bleibt.  |  EN: ..., so that it stays clean.', pool: NATURE_TUPLES, sliceStart: 14, sliceCount: 10 },
  { level: 'b2', order: 15, titleFa: 'زندگی اجتماعی و قانون‌مداری', titleDe: 'Gesellschaft und Verantwortung', titleEn: 'Society & Responsibility', grammarTier: 'پیشرفته', grammarTitle: 'افعال با حرف اضافه ثابت', grammarSummaryFa: 'یادگیری فعل همراه حرف اضافه‌اش (achten auf / pay attention to) در B2 ضروری است.', grammarFormula: 'DE: achten auf + Akk.  |  EN: pay attention to', pool: GREETINGS_TUPLES, sliceStart: 85, sliceCount: 10 },
  { level: 'b2', order: 16, titleFa: 'ورزش، ذهن و سلامت جسم', titleDe: 'Körper und Geist', titleEn: 'Mind, Body & Wellness', grammarTier: 'پیشرفته', grammarTitle: 'استفاده از je ... desto / the ... the', grammarSummaryFa: 'برای بیان تناسب دو چیز: «Je mehr du übst, desto besser wirst du».', grammarFormula: 'DE: je mehr ..., desto besser  |  EN: the more ..., the better', pool: DAILY_TUPLES, sliceStart: 62, sliceCount: 10 },
  { level: 'b2', order: 17, titleFa: 'فناوری رسانه و زندگی دیجیتال', titleDe: 'Medien im Alltag', titleEn: 'Media & Digital Life', grammarTier: 'پیشرفته', grammarTitle: 'ساختار «به جای اینکه» (anstatt ... zu)', grammarSummaryFa: 'این ساختار برای بیان جایگزین‌ها و مقایسه رفتارهای هوشمندانه به کار می‌رود.', grammarFormula: 'DE: anstatt nur zu warten...  |  EN: instead of just waiting...', pool: DAILY_TUPLES, sliceStart: 14, sliceCount: 10 },
  { level: 'b2', order: 18, titleFa: 'علوم طبیعی و پژوهش مدرسه‌ای', titleDe: 'Wissenschaft verstehen', titleEn: 'Understanding Science', grammarTier: 'پیشرفته', grammarTitle: 'حذف فاعل و استفاده از man / one', grammarSummaryFa: 'در متون علمی از ساختارهای غیرشخصی برای بیان حقایق عمومی استفاده می‌شود.', grammarFormula: 'DE: Man kann beobachten, dass...  |  EN: One can observe that...', pool: SCHOOL_TUPLES, sliceStart: 90, sliceCount: 10 },
  { level: 'b2', order: 19, titleFa: 'استدلال و مناظره محترمانه', titleDe: 'Argumentieren und Diskutieren', titleEn: 'Debating & Reasoning', grammarTier: 'پیشرفته', grammarTitle: 'جمع‌بندی با zusammenfassend / in conclusion', grammarSummaryFa: 'برای جمع‌بندی استدلال‌ها در آلمانی از zusammenfassend و در انگلیسی از in conclusion استفاده کنید.', grammarFormula: 'DE: Zusammenfassend lässt sich sagen...  |  EN: In conclusion...', pool: GREETINGS_TUPLES, sliceStart: 50, sliceCount: 10 },
  { level: 'b2', order: 20, titleFa: 'مرور جامع و آمادگی مکالمه دوزبانه', titleDe: 'Zweisprachige Meisterschaft', titleEn: 'Bilingual Mastery Review', grammarTier: 'پیشرفته', grammarTitle: 'مقایسه ساختاری آلمانی و انگلیسی', grammarSummaryFa: 'در این درس پایانی تفاوت‌های کلیدی ترتیب فعل، آرتیکل و حرف اضافه در دو زبان جمع‌بندی می‌شود.', grammarFormula: 'DE: Verb an Position 2  |  EN: Subject-Verb-Object', pool: DAILY_TUPLES, sliceStart: 78, sliceCount: 10 },
];

function tupleToVocab(tuple: CompactClipTuple, id: string, level: LevelId, category: string): VocabItem {
  const [wordDe, article, wordFa, wordEn, phoneticFa] = tuple;
  const fullDe = article ? `${article} ${wordDe}` : wordDe;
  return {
    id,
    de: wordDe,
    article: article || undefined,
    fa: wordFa,
    en: wordEn,
    phonetic: phoneticFa,
    pos: 'اسم',
    level,
    category,
    examples: [
      {
        de: `${fullDe} — ${wordEn}`,
        fa: `${wordFa} (${phoneticFa})`,
      },
    ],
  };
}

export function buildExpandedLessons(): Lesson[] {
  return BLUEPRINTS.map((bp) => {
    const rawSlice = bp.pool.slice(bp.sliceStart, bp.sliceStart + bp.sliceCount);
    const items = rawSlice.length >= 4 ? rawSlice : bp.pool.slice(0, 8);
    const vocab: VocabItem[] = items.map((t, idx) =>
      tupleToVocab(t, `exp-${bp.level}-${bp.order}-v${idx + 1}`, bp.level, bp.titleFa)
    );

    const v0 = vocab[0];
    const v1 = vocab[1] ?? v0;
    const v2 = vocab[2] ?? v0;
    const f0 = `${v0.article ? v0.article + ' ' : ''}${v0.de}`;
    const f1 = `${v1.article ? v1.article + ' ' : ''}${v1.de}`;
    const f2 = `${v2.article ? v2.article + ' ' : ''}${v2.de}`;

    return {
      id: `${bp.level}-${bp.order}`,
      level: bp.level,
      order: bp.order,
      titleFa: bp.titleFa,
      titleDe: bp.titleDe,
      durationMin: 12,
      summaryFa: `درس دوزبانه (آلمانی + انگلیسی): یادگیری «${bp.titleFa}» به همراه معادل انگلیسی «${bp.titleEn}»، تلفظ صوتی، گرامر کاربردی و تمرین چهار مهارت.`,
      objectivesFa: [
        `یادگیری ${vocab.length} واژه کلیدی به آلمانی، انگلیسی و فارسی`,
        `آشنایی با ${bp.grammarTitle}`,
        `تمرین شنیدار و مکالمه هم‌زمان به آلمانی و انگلیسی`,
      ],
      skills: ['vocabulary', 'speaking', 'listening', 'reading', 'writing', 'grammar'],
      grammarTier: bp.grammarTier,
      videoSlides: [
        {
          id: `${bp.level}-${bp.order}-s1`,
          titleFa: bp.titleFa,
          subtitleDe: `${bp.titleDe} · ${bp.titleEn}`,
          narrationFa: `در این درس با موضوع ${bp.titleFa} به زبان آلمانی و انگلیسی آشنا می‌شویم.`,
          narrationDe: `${bp.titleDe}. ${f0}, ${f1}, ${f2}.`,
          durationSec: 18,
          visualType: 'title',
          keyPoints: [
            { de: bp.titleDe, fa: bp.titleFa },
            { de: bp.titleEn, fa: 'عنوان انگلیسی درس' },
          ],
        },
        {
          id: `${bp.level}-${bp.order}-s2`,
          titleFa: 'واژگان کلیدی (DE · EN · FA)',
          subtitleDe: 'Wortschatz & Vocabulary',
          narrationFa: 'به تلفظ هر واژه دقت کنید و آن را با صدای بلند تکرار کنید.',
          narrationDe: vocab.slice(0, 6).map((v) => `${v.article ? v.article + ' ' : ''}${v.de}`).join(', '),
          durationSec: 22,
          visualType: 'vocab',
          keyPoints: vocab.slice(0, 6).map((v) => ({
            de: `${v.article ? v.article + ' ' : ''}${v.de}  /  ${v.en ?? ''}`,
            fa: `${v.fa} (${v.phonetic})`,
          })),
        },
        {
          id: `${bp.level}-${bp.order}-s3`,
          titleFa: bp.grammarTitle,
          subtitleDe: 'Grammatik · Grammar',
          narrationFa: bp.grammarSummaryFa,
          narrationDe: `${f0}. ${f1}.`,
          durationSec: 20,
          visualType: 'concept',
          keyPoints: [{ de: bp.grammarFormula, fa: bp.grammarSummaryFa }],
        },
      ],
      vocabulary: vocab,
      grammarPoints: [
        {
          title: bp.grammarTitle,
          summaryFa: bp.grammarSummaryFa,
          tier: bp.grammarTier,
          formula: bp.grammarFormula,
          examples: [
            { de: `${f0}  (EN: ${v0.en ?? ''})`, fa: v0.fa },
            { de: `${f1}  (EN: ${v1.en ?? ''})`, fa: v1.fa },
          ],
        },
      ],
      dialogue: [
        {
          speaker: 'A',
          roleFa: 'دوست اول',
          de: `Hallo! Wie sagt man «${v0.fa}» auf Deutsch und Englisch?`,
          fa: `سلام! «${v0.fa}» به آلمانی و انگلیسی چی میشه؟`,
          phonetic: v0.phonetic,
          tip: `EN: How do you say "${v0.en ?? ''}"?`,
        },
        {
          speaker: 'B',
          roleFa: 'دوست دوم',
          de: `Auf Deutsch sagt man «${f0}» und auf Englisch «${v0.en ?? ''}».`,
          fa: `به آلمانی «${f0}» و به انگلیسی «${v0.en ?? ''}» گفته می‌شود.`,
          phonetic: `${v0.phonetic} · ${v0.en ?? ''}`,
        },
        {
          speaker: 'A',
          roleFa: 'دوست اول',
          de: `Super! Und was ist «${f1}»?`,
          fa: `عالی! و «${f1}» چیست؟`,
          phonetic: v1.phonetic,
          tip: `EN: What is "${v1.en ?? ''}"?`,
        },
        {
          speaker: 'B',
          roleFa: 'دوست دوم',
          de: `Das heißt «${v1.en ?? ''}» auf Englisch!`,
          fa: `به انگلیسی یعنی «${v1.en ?? ''}» (${v1.fa})!`,
          phonetic: v1.phonetic,
        },
      ],
      listening: {
        titleFa: `تمرین شنیدار: ${bp.titleFa}`,
        scenarioFa: 'به کلمات کلیدی گوش بدهید و معنی درست را انتخاب کنید.',
        lines: vocab.slice(0, 4).map((v, idx) => ({
          speaker: idx % 2 === 0 ? 'A' : 'B',
          de: `${v.article ? v.article + ' ' : ''}${v.de}`,
          fa: `${v.fa} — EN: ${v.en ?? ''}`,
        })),
        comprehension: [
          {
            questionFa: `معنی فارسی «${f0}» (${v0.en ?? ''}) چیست؟`,
            options: [v0.fa, v1.fa, v2.fa, 'هیچ‌کدام'],
            answerIndex: 0,
            explanationFa: `«${f0}» به انگلیسی «${v0.en ?? ''}» و به فارسی «${v0.fa}» است.`,
          },
        ],
      },
      reading: {
        titleDe: `${bp.titleDe} (${bp.titleEn})`,
        titleFa: bp.titleFa,
        textDe: vocab.map((v) => `${v.article ? v.article + ' ' : ''}${v.de}`).join(' · '),
        textFa: vocab.map((v) => `${v.fa} (${v.en ?? ''})`).join(' · '),
        questions: [
          {
            questionFa: `معادل انگلیسی «${v1.fa}» کدام گزینه است؟`,
            options: [v1.en ?? '', v0.en ?? '', v2.en ?? '', 'hello'],
            answerIndex: 0,
            explanationFa: `«${v1.fa}» در آلمانی «${f1}» و در انگلیسی «${v1.en ?? ''}» است.`,
          },
        ],
      },
      writing: {
        titleFa: `نوشتن واژگان «${bp.titleFa}»`,
        promptFa: `نام‌های زیر را یک بار به آلمانی یا انگلیسی بنویسید: ${v0.fa}، ${v1.fa}، ${v2.fa}`,
        hintsFa: [`آلمانی: ${f0} / ${f1}`, `انگلیسی: ${v0.en ?? ''} / ${v1.en ?? ''}`],
        sampleAnswerDe: `${f0}, ${f1}, ${f2}`,
        sampleAnswerFa: `${v0.fa} (${v0.en ?? ''})، ${v1.fa} (${v1.en ?? ''})، ${v2.fa} (${v2.en ?? ''})`,
      },
      speakingPrompts: [
        {
          promptFa: `واژه «${v0.fa}» را یک بار به آلمانی و یک بار به انگلیسی بلند بخوانید.`,
          starterDe: f0,
          modelDe: `${f0} — ${v0.en ?? ''}`,
          modelFa: `${v0.fa} (${v0.phonetic})`,
        },
      ],
      audioSummaryText: `${bp.titleDe}. ${vocab.map((v) => `${v.article ? v.article + ' ' : ''}${v.de}`).join('. ')}`,
    };
  });
}

export const EXPANDED_LESSONS: Lesson[] = buildExpandedLessons();

export function getLessonEnglishLabel(lessonId: string): string | undefined {
  return BLUEPRINTS.find((b) => `${b.level}-${b.order}` === lessonId)?.titleEn;
}
