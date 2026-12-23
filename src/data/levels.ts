import { LevelInfo } from '../types';

export const HERO_IMAGE = '/src/assets/images/kids_hero_germany_1797989252722.jpg';

export const KIDS_PACK_IMAGES = {
  animals: '/src/assets/images/kids_animals_pack_1797989252025.jpg',
  greetings: '/src/assets/images/kids_greetings_pack_1797989254874.jpg',
  food: '/src/assets/images/kids_food_pack_1797989253424.jpg',
  school: '/src/assets/images/kids_school_pack_1797989253846.jpg',
  nature: '/src/assets/images/kids_nature_pack_1797989253574.jpg',
  hero: '/src/assets/images/kids_hero_germany_1797989252722.jpg',
};

export const LEVELS: LevelInfo[] = [
  {
    id: 'starter',
    code: 'A0',
    labelFa: 'مبتدی',
    titleFa: 'شروع شاد و ساده از صفر (ویژه ۶ تا ۱۲ سال)',
    cefr: 'Kids Starter / A0',
    grammarTier: 'پایه',
    descriptionFa: 'قصه الفبا، سلام کردن با لبخند، رنگ‌ها، اعداد ۱ تا ۲۰ و اسم حیوانات مهربان با تلفظ آرام و کودکانه.',
    goalsFa: [
      'آشنایی بازی‌محور با حروف و صداهای بانمک آلمانی ä, ö, ü, ß',
      'سلام و احوال‌پرسی دوستانه و معرفی اسم و سن',
      'شمردن اعداد، شناخت رنگ‌ها و حیوانات مزرعه',
      'ساخت اولین جمله‌های کوتاه و شاد کودکانه',
    ],
    image: KIDS_PACK_IMAGES.greetings,
    colorClass: 'text-sky-700 dark:text-sky-400',
  },
  {
    id: 'a1',
    code: 'A1',
    labelFa: 'سطح ۱ (A1)',
    titleFa: 'خانواده، خوراکی‌های خوشمزه و بازی‌های روزمره',
    cefr: 'Kids A1',
    grammarTier: 'پایه',
    descriptionFa: 'آرتیکل‌های آبی و قرمز و سبز (der/die/das)، اعضای خانواده، میوه‌ها، مدرسه، اتاق من و کارهای روزانه.',
    goalsFa: [
      'یادگیری آرتیکل‌ها با رنگ: آبی (der)، قرمز (die)، سبز (das)',
      'گفتن نام غذاها و سفارش مودبانه آبمیوه و بستنی',
      'توصیف خانواده، دوستان، حیوان خانگی و اسباب‌بازی‌ها',
      'نوشتن جمله‌های ساده با شکل درست فعل',
    ],
    image: KIDS_PACK_IMAGES.food,
    colorClass: 'text-blue-700 dark:text-blue-400',
  },
  {
    id: 'a2',
    code: 'A2',
    labelFa: 'سطح ۲ (A2)',
    titleFa: 'ماجراجویی، سفر با قطار و خاطره‌گویی',
    cefr: 'Kids A2',
    grammarTier: 'متوسط',
    descriptionFa: 'تعریف کردن اتفاقات دیروز و آخر هفته، سفر و قطار، هوا و فصل‌ها، دکتر مهربان و سرگرمی‌ها.',
    goalsFa: [
      'تعریف کردن ماجراهای دیروز با زمان گذشته (Perfekt)',
      'آدرس پرسیدن و سفر با قطار و دوچرخه در شهر',
      'صحبت درباره ورزش، کتاب‌ها و کارهای مورد علاقه',
      'مقایسه چیزهای بزرگ‌تر، سریع‌تر و بهتر',
    ],
    image: KIDS_PACK_IMAGES.nature,
    colorClass: 'text-emerald-700 dark:text-emerald-400',
  },
  {
    id: 'b1',
    code: 'B1',
    labelFa: 'سطح ۳ (B1)',
    titleFa: 'داستان‌خوانی، زمین پاک و گفتگوی روان',
    cefr: 'Kids B1',
    grammarTier: 'متوسط',
    descriptionFa: 'بیان نظر با «چون» و «اگر»، حفاظت از حیوانات و طبیعت، دنیای کتاب و فناوری و نوشتن داستانک.',
    goalsFa: [
      'دلیل آوردن و توضیح دادن درباره علایق خود',
      'خواندن داستان‌های شیرین و فهمیدن نکته اصلی آن‌ها',
      'ساخت جمله‌های آرزویی و مودبانه (می‌توانید کمکم کنید؟)',
      'گسترش دایره واژگان مدرسه و کتابخانه',
    ],
    image: KIDS_PACK_IMAGES.school,
    colorClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    id: 'b2',
    code: 'B2',
    labelFa: 'سطح ۴ (B2)',
    titleFa: 'آلمانی شیرین پیشرفته، ضرب‌المثل‌ها و سخنوری',
    cefr: 'Kids B2',
    grammarTier: 'پیشرفته',
    descriptionFa: 'بیان روان ایده‌ها، فهم اخبار کودکانه و مقالات علمی ساده، اصطلاحات بانمک آلمانی و نگارش زیبا.',
    goalsFa: [
      'صحبت کردن روان و با اعتمادبه‌نفس درباره موضوعات علمی و هنری',
      'درک داستان‌های طولانی‌تر و گزارش‌های کودکانه آلمانی',
      'یادگیری ضرب‌المثل‌ها و اصطلاحات محبوب بچه‌های آلمان',
      'نوشتن انشاها و ایمیل‌های دقیق و زیبا',
    ],
    image: KIDS_PACK_IMAGES.animals,
    colorClass: 'text-indigo-700 dark:text-indigo-400',
  },
];

export const getLevelById = (id: string) => LEVELS.find((l) => l.id === id) ?? LEVELS[0];
