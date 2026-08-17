import { QuranSurah, QuranAyah, TajweedRule } from '../types';

export interface Reciter {
  id: string;
  nameAr: string;
  nameEn: string;
  subNameAr: string;
  serverUrl: string; // EveryAyah base URL or similar
}

export const RECITERS_LIST: Reciter[] = [
  {
    id: 'minshawi_mujawwad',
    nameAr: 'الشيخ محمد صديق المنشاوي (المجود)',
    nameEn: 'Mohamed Siddiq El-Minshawi (Mujawwad)',
    subNameAr: 'تجويد وترتيل متقن',
    serverUrl: 'https://everyayah.com/data/Minshawy_Mujawwad_192kbps'
  },
  {
    id: 'minshawi_murattal',
    nameAr: 'الشيخ محمد صديق المنشاوي (المعلم مع الترديد)',
    nameEn: 'Mohamed Siddiq El-Minshawi (Teacher)',
    subNameAr: 'مناسب جداً للتحفيظ',
    serverUrl: 'https://everyayah.com/data/Minshawy_Teacher_128kbps'
  },
  {
    id: 'husary_murattal',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameEn: 'Mahmoud Khalil Al-Husary',
    subNameAr: 'أدق أحكام التجويد ومخارج الحروف',
    serverUrl: 'https://everyayah.com/data/Husary_128kbps'
  },
  {
    id: 'afasy',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Mishary Rashid Alafasy',
    subNameAr: 'صوت شجي ومريح',
    serverUrl: 'https://everyayah.com/data/Alafasy_128kbps'
  },
  {
    id: 'abdulbasit_murattal',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Abdulbasit Abdulsamad',
    subNameAr: 'مرتل بخشوع وإتقان',
    serverUrl: 'https://everyayah.com/data/Abdul_Basit_Murattal_192kbps'
  },
  {
    id: 'muaiqly',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Maher Al-Muaiqly',
    subNameAr: 'إمام المسجد الحرام',
    serverUrl: 'https://everyayah.com/data/MaherAlMuaiqly128kbps'
  }
];

export const SURAHS_LIST: QuranSurah[] = [
  { number: 1, name: 'الفاتحة', englishName: 'Al-Fatihah', englishNameTranslation: 'The Opening', numberOfAyahs: 7, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 1, pageStart: 1 },
  { number: 2, name: 'البقرة', englishName: 'Al-Baqarah', englishNameTranslation: 'The Cow', numberOfAyahs: 286, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 1, pageStart: 2 },
  { number: 3, name: 'آل عمران', englishName: 'Ali \'Imran', englishNameTranslation: 'Family of Imran', numberOfAyahs: 200, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 3, pageStart: 50 },
  { number: 4, name: 'النساء', englishName: 'An-Nisa', englishNameTranslation: 'The Women', numberOfAyahs: 176, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 4, pageStart: 77 },
  { number: 5, name: 'المائدة', englishName: 'Al-Ma\'idah', englishNameTranslation: 'The Table Spread', numberOfAyahs: 120, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 6, pageStart: 106 },
  { number: 6, name: 'الأنعام', englishName: 'Al-An\'am', englishNameTranslation: 'The Cattle', numberOfAyahs: 165, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 7, pageStart: 128 },
  { number: 7, name: 'الأعراف', englishName: 'Al-A\'raf', englishNameTranslation: 'The Heights', numberOfAyahs: 206, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 8, pageStart: 151 },
  { number: 8, name: 'الأنفال', englishName: 'Al-Anfal', englishNameTranslation: 'The Spoils of War', numberOfAyahs: 75, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 9, pageStart: 177 },
  { number: 9, name: 'التوبة', englishName: 'At-Tawbah', englishNameTranslation: 'The Repentance', numberOfAyahs: 129, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 10, pageStart: 187 },
  { number: 10, name: 'يونس', englishName: 'Yunus', englishNameTranslation: 'Jonah', numberOfAyahs: 109, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 11, pageStart: 208 },
  { number: 11, name: 'هود', englishName: 'Hud', englishNameTranslation: 'Hud', numberOfAyahs: 123, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 11, pageStart: 221 },
  { number: 12, name: 'يوسف', englishName: 'Yusuf', englishNameTranslation: 'Joseph', numberOfAyahs: 111, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 12, pageStart: 235 },
  { number: 13, name: 'الرعد', englishName: 'Ar-Ra\'d', englishNameTranslation: 'The Thunder', numberOfAyahs: 43, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 13, pageStart: 249 },
  { number: 14, name: 'إبراهيم', englishName: 'Ibrahim', englishNameTranslation: 'Abraham', numberOfAyahs: 52, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 13, pageStart: 255 },
  { number: 15, name: 'الحجر', englishName: 'Al-Hijr', englishNameTranslation: 'The Rocky Tract', numberOfAyahs: 99, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 14, pageStart: 262 },
  { number: 16, name: 'النحل', englishName: 'An-Nahl', englishNameTranslation: 'The Bee', numberOfAyahs: 128, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 14, pageStart: 267 },
  { number: 17, name: 'الإسراء', englishName: 'Al-Isra', englishNameTranslation: 'The Night Journey', numberOfAyahs: 111, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 15, pageStart: 282 },
  { number: 18, name: 'الكهف', englishName: 'Al-Kahf', englishNameTranslation: 'The Cave', numberOfAyahs: 110, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 15, pageStart: 293 },
  { number: 19, name: 'مريم', englishName: 'Maryam', englishNameTranslation: 'Mary', numberOfAyahs: 98, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 16, pageStart: 305 },
  { number: 20, name: 'طه', englishName: 'Taha', englishNameTranslation: 'Ta-Ha', numberOfAyahs: 135, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 16, pageStart: 312 },
  { number: 21, name: 'الأنبياء', englishName: 'Al-Anbiya', englishNameTranslation: 'The Prophets', numberOfAyahs: 112, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 17, pageStart: 322 },
  { number: 22, name: 'الحج', englishName: 'Al-Hajj', englishNameTranslation: 'The Pilgrimage', numberOfAyahs: 78, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 17, pageStart: 332 },
  { number: 23, name: 'المؤمنون', englishName: 'Al-Mu\'minun', englishNameTranslation: 'The Believers', numberOfAyahs: 118, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 18, pageStart: 342 },
  { number: 24, name: 'النور', englishName: 'An-Nur', englishNameTranslation: 'The Light', numberOfAyahs: 64, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 18, pageStart: 350 },
  { number: 25, name: 'الفرقان', englishName: 'Al-Furqan', englishNameTranslation: 'The Criterion', numberOfAyahs: 77, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 18, pageStart: 359 },
  { number: 26, name: 'الشعراء', englishName: 'Ash-Shu\'ara', englishNameTranslation: 'The Poets', numberOfAyahs: 227, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 19, pageStart: 367 },
  { number: 27, name: 'النمل', englishName: 'An-Naml', englishNameTranslation: 'The Ant', numberOfAyahs: 93, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 19, pageStart: 377 },
  { number: 28, name: 'القصص', englishName: 'Al-Qasas', englishNameTranslation: 'The Stories', numberOfAyahs: 88, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 20, pageStart: 385 },
  { number: 29, name: 'العنكبوت', englishName: 'Al-\'Ankabut', englishNameTranslation: 'The Spider', numberOfAyahs: 69, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 20, pageStart: 396 },
  { number: 30, name: 'الروم', englishName: 'Ar-Rum', englishNameTranslation: 'The Romans', numberOfAyahs: 60, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 21, pageStart: 404 },
  { number: 31, name: 'لقمان', englishName: 'Luqman', englishNameTranslation: 'Luqman', numberOfAyahs: 34, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 21, pageStart: 411 },
  { number: 32, name: 'السجدة', englishName: 'As-Sajdah', englishNameTranslation: 'The Prostration', numberOfAyahs: 30, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 21, pageStart: 415 },
  { number: 33, name: 'الأحزاب', englishName: 'Al-Ahzab', englishNameTranslation: 'The Combined Forces', numberOfAyahs: 73, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 21, pageStart: 418 },
  { number: 34, name: 'سبأ', englishName: 'Saba', englishNameTranslation: 'Sheba', numberOfAyahs: 54, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 22, pageStart: 428 },
  { number: 35, name: 'فاطر', englishName: 'Fatir', englishNameTranslation: 'Originator', numberOfAyahs: 45, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 22, pageStart: 434 },
  { number: 36, name: 'يس', englishName: 'Ya-Sin', englishNameTranslation: 'Ya-Seen', numberOfAyahs: 83, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 22, pageStart: 440 },
  { number: 37, name: 'الصافات', englishName: 'As-Saffat', englishNameTranslation: 'Those who set the Ranks', numberOfAyahs: 182, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 23, pageStart: 446 },
  { number: 38, name: 'ص', englishName: 'Sad', englishNameTranslation: 'The Letter "Saad"', numberOfAyahs: 88, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 23, pageStart: 453 },
  { number: 39, name: 'الزمر', englishName: 'Az-Zumar', englishNameTranslation: 'The Troops', numberOfAyahs: 75, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 23, pageStart: 458 },
  { number: 40, name: 'غافر', englishName: 'Ghafir', englishNameTranslation: 'The Forgiver', numberOfAyahs: 85, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 24, pageStart: 467 },
  { number: 41, name: 'فصلت', englishName: 'Fussilat', englishNameTranslation: 'Explained in Detail', numberOfAyahs: 54, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 24, pageStart: 477 },
  { number: 42, name: 'الشورى', englishName: 'Ash-Shura', englishNameTranslation: 'The Consultation', numberOfAyahs: 53, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 25, pageStart: 483 },
  { number: 43, name: 'الزخرف', englishName: 'Az-Zukhruf', englishNameTranslation: 'The Ornaments of Gold', numberOfAyahs: 89, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 25, pageStart: 489 },
  { number: 44, name: 'الدخان', englishName: 'Ad-Dukhan', englishNameTranslation: 'The Smoke', numberOfAyahs: 59, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 25, pageStart: 496 },
  { number: 45, name: 'الجاثية', englishName: 'Al-Jathiyah', englishNameTranslation: 'The Crouching', numberOfAyahs: 37, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 25, pageStart: 499 },
  { number: 46, name: 'الأحقاف', englishName: 'Al-Ahqaf', englishNameTranslation: 'The Wind-Curved Sandhills', numberOfAyahs: 35, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 26, pageStart: 502 },
  { number: 47, name: 'محمد', englishName: 'Muhammad', englishNameTranslation: 'Muhammad', numberOfAyahs: 38, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 26, pageStart: 507 },
  { number: 48, name: 'الفتح', englishName: 'Al-Fath', englishNameTranslation: 'The Victory', numberOfAyahs: 29, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 26, pageStart: 511 },
  { number: 49, name: 'الحجرات', englishName: 'Al-Hujurat', englishNameTranslation: 'The Rooms', numberOfAyahs: 18, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 26, pageStart: 515 },
  { number: 50, name: 'ق', englishName: 'Qaf', englishNameTranslation: 'The Letter "Qaf"', numberOfAyahs: 45, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 26, pageStart: 518 },
  { number: 51, name: 'الذاريات', englishName: 'Adh-Dhariyat', englishNameTranslation: 'The Winnowing Winds', numberOfAyahs: 60, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 26, pageStart: 520 },
  { number: 52, name: 'الطور', englishName: 'At-Tur', englishNameTranslation: 'The Mount', numberOfAyahs: 49, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 27, pageStart: 523 },
  { number: 53, name: 'النجم', englishName: 'An-Najm', englishNameTranslation: 'The Star', numberOfAyahs: 62, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 27, pageStart: 526 },
  { number: 54, name: 'القمر', englishName: 'Al-Qamar', englishNameTranslation: 'The Moon', numberOfAyahs: 55, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 27, pageStart: 528 },
  { number: 55, name: 'الرحمن', englishName: 'Ar-Rahman', englishNameTranslation: 'The Beneficent', numberOfAyahs: 78, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 27, pageStart: 531 },
  { number: 56, name: 'الواقعة', englishName: 'Al-Waqi\'ah', englishNameTranslation: 'The Inevitable', numberOfAyahs: 96, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 27, pageStart: 534 },
  { number: 57, name: 'الحديد', englishName: 'Al-Hadid', englishNameTranslation: 'The Iron', numberOfAyahs: 29, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 27, pageStart: 537 },
  { number: 58, name: 'المجادلة', englishName: 'Al-Mujadila', englishNameTranslation: 'The Pleading Woman', numberOfAyahs: 22, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 542 },
  { number: 59, name: 'الحشر', englishName: 'Al-Hashr', englishNameTranslation: 'The Exile', numberOfAyahs: 24, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 545 },
  { number: 60, name: 'الممتحنة', englishName: 'Al-Mumtahanah', englishNameTranslation: 'She that is to be examined', numberOfAyahs: 13, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 549 },
  { number: 61, name: 'الصف', englishName: 'As-Saf', englishNameTranslation: 'The Ranks', numberOfAyahs: 14, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 551 },
  { number: 62, name: 'الجمعة', englishName: 'Al-Jumu\'ah', englishNameTranslation: 'The Congregation', numberOfAyahs: 11, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 553 },
  { number: 63, name: 'المنافقون', englishName: 'Al-Munafiqun', englishNameTranslation: 'The Hypocrites', numberOfAyahs: 11, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 554 },
  { number: 64, name: 'التغابن', englishName: 'At-Taghabun', englishNameTranslation: 'The Mutual Disillusion', numberOfAyahs: 18, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 556 },
  { number: 65, name: 'الطلاق', englishName: 'At-Talaq', englishNameTranslation: 'The Divorce', numberOfAyahs: 12, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 558 },
  { number: 66, name: 'التحريم', englishName: 'At-Tahrim', englishNameTranslation: 'The Prohibition', numberOfAyahs: 12, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 28, pageStart: 560 },
  { number: 67, name: 'الملك', englishName: 'Al-Mulk', englishNameTranslation: 'The Sovereignty', numberOfAyahs: 30, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 562 },
  { number: 68, name: 'القلم', englishName: 'Al-Qalam', englishNameTranslation: 'The Pen', numberOfAyahs: 52, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 564 },
  { number: 69, name: 'الحاقة', englishName: 'Al-Haqqah', englishNameTranslation: 'The Reality', numberOfAyahs: 52, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 566 },
  { number: 70, name: 'المعارج', englishName: 'Al-Ma\'arij', englishNameTranslation: 'The Ascending Stairways', numberOfAyahs: 44, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 568 },
  { number: 71, name: 'نوح', englishName: 'Nuh', englishNameTranslation: 'Noah', numberOfAyahs: 28, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 570 },
  { number: 72, name: 'الجن', englishName: 'Al-Jinn', englishNameTranslation: 'The Jinn', numberOfAyahs: 28, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 572 },
  { number: 73, name: 'المزمل', englishName: 'Al-Muzzammil', englishNameTranslation: 'The Enshrouded One', numberOfAyahs: 20, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 574 },
  { number: 74, name: 'المدثر', englishName: 'Al-Muddaththir', englishNameTranslation: 'The Cloaked One', numberOfAyahs: 56, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 575 },
  { number: 75, name: 'القيامة', englishName: 'Al-Qiyamah', englishNameTranslation: 'The Resurrection', numberOfAyahs: 40, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 577 },
  { number: 76, name: 'الإنسان', englishName: 'Al-Insan', englishNameTranslation: 'The Man', numberOfAyahs: 31, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 29, pageStart: 578 },
  { number: 77, name: 'المرسلات', englishName: 'Al-Mursalat', englishNameTranslation: 'The Emissaries', numberOfAyahs: 50, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 29, pageStart: 580 },
  { number: 78, name: 'النبأ', englishName: 'An-Naba', englishNameTranslation: 'The Tidings', numberOfAyahs: 40, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 582 },
  { number: 79, name: 'النازعات', englishName: 'An-Nazi\'at', englishNameTranslation: 'Those who drag forth', numberOfAyahs: 46, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 583 },
  { number: 80, name: 'عبس', englishName: '\'Abasa', englishNameTranslation: 'He Frowned', numberOfAyahs: 42, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 585 },
  { number: 81, name: 'التكوير', englishName: 'At-Takwir', englishNameTranslation: 'The Overthrowing', numberOfAyahs: 29, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 586 },
  { number: 82, name: 'الانفطار', englishName: 'Al-Infitar', englishNameTranslation: 'The Cleaving', numberOfAyahs: 19, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 587 },
  { number: 83, name: 'المطففين', englishName: 'Al-Mutaffifin', englishNameTranslation: 'The Defrauding', numberOfAyahs: 36, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 587 },
  { number: 84, name: 'الانشقاق', englishName: 'Al-Inshiqaq', englishNameTranslation: 'The Splitting Asunder', numberOfAyahs: 25, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 589 },
  { number: 85, name: 'البروج', englishName: 'Al-Buruj', englishNameTranslation: 'The Mansions of the Stars', numberOfAyahs: 22, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 590 },
  { number: 86, name: 'الطارق', englishName: 'At-Tariq', englishNameTranslation: 'The Nightcommer', numberOfAyahs: 17, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 591 },
  { number: 87, name: 'الأعلى', englishName: 'Al-A\'la', englishNameTranslation: 'The Most High', numberOfAyahs: 19, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 591 },
  { number: 88, name: 'الغاشية', englishName: 'Al-Ghashiyah', englishNameTranslation: 'The Overwhelming', numberOfAyahs: 26, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 592 },
  { number: 89, name: 'الفجر', englishName: 'Al-Fajr', englishNameTranslation: 'The Dawn', numberOfAyahs: 30, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 593 },
  { number: 90, name: 'البلد', englishName: 'Al-Balad', englishNameTranslation: 'The City', numberOfAyahs: 20, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 594 },
  { number: 91, name: 'الشمس', englishName: 'Ash-Shams', englishNameTranslation: 'The Sun', numberOfAyahs: 15, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 595 },
  { number: 92, name: 'الليل', englishName: 'Al-Layl', englishNameTranslation: 'The Night', numberOfAyahs: 21, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 595 },
  { number: 93, name: 'الضحى', englishName: 'Ad-Duha', englishNameTranslation: 'The Morning Hours', numberOfAyahs: 11, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 596 },
  { number: 94, name: 'الشرح', englishName: 'Ash-Sharh', englishNameTranslation: 'The Relief', numberOfAyahs: 8, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 596 },
  { number: 95, name: 'التين', englishName: 'At-Tin', englishNameTranslation: 'The Fig', numberOfAyahs: 8, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 597 },
  { number: 96, name: 'العلق', englishName: 'Al-\'Alaq', englishNameTranslation: 'The Clot', numberOfAyahs: 19, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 597 },
  { number: 97, name: 'القدر', englishName: 'Al-Qadr', englishNameTranslation: 'The Power', numberOfAyahs: 5, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 598 },
  { number: 98, name: 'البينة', englishName: 'Al-Bayyinah', englishNameTranslation: 'The Clear Proof', numberOfAyahs: 8, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 30, pageStart: 598 },
  { number: 99, name: 'الزلزلة', englishName: 'Az-Zalzalah', englishNameTranslation: 'The Earthquake', numberOfAyahs: 8, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 30, pageStart: 599 },
  { number: 100, name: 'العاديات', englishName: 'Al-\'Adiyat', englishNameTranslation: 'The Courser', numberOfAyahs: 11, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 599 },
  { number: 101, name: 'القارعة', englishName: 'Al-Qari\'ah', englishNameTranslation: 'The Calamity', numberOfAyahs: 11, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 600 },
  { number: 102, name: 'التكاثر', englishName: 'At-Takathur', englishNameTranslation: 'The Rivalry in world increase', numberOfAyahs: 8, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 600 },
  { number: 103, name: 'العصر', englishName: 'Al-\'Asr', englishNameTranslation: 'The Declining Day', numberOfAyahs: 3, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 601 },
  { number: 104, name: 'الهمزة', englishName: 'Al-Humazah', englishNameTranslation: 'The Traducer', numberOfAyahs: 9, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 601 },
  { number: 105, name: 'الفيل', englishName: 'Al-Fil', englishNameTranslation: 'The Elephant', numberOfAyahs: 5, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 601 },
  { number: 106, name: 'قريش', englishName: 'Quraysh', englishNameTranslation: 'Quraysh', numberOfAyahs: 4, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 602 },
  { number: 107, name: 'الماعون', englishName: 'Al-Ma\'un', englishNameTranslation: 'The Small Kindness', numberOfAyahs: 7, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 602 },
  { number: 108, name: 'الكوثر', englishName: 'Al-Kawthar', englishNameTranslation: 'The Abundance', numberOfAyahs: 3, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 602 },
  { number: 109, name: 'الكافرون', englishName: 'Al-Kafirun', englishNameTranslation: 'The Disbelievers', numberOfAyahs: 6, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 603 },
  { number: 110, name: 'النصر', englishName: 'An-Nasr', englishNameTranslation: 'The Divine Support', numberOfAyahs: 3, revelationType: 'Medinan', revelationTypeAr: 'مدنية', juzStart: 30, pageStart: 603 },
  { number: 111, name: 'المسد', englishName: 'Al-Masad', englishNameTranslation: 'The Palm Fiber', numberOfAyahs: 5, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 603 },
  { number: 112, name: 'الإخلاص', englishName: 'Al-Ikhlas', englishNameTranslation: 'The Sincerity', numberOfAyahs: 4, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 604 },
  { number: 113, name: 'الفلق', englishName: 'Al-Falaq', englishNameTranslation: 'The Daybreak', numberOfAyahs: 5, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 604 },
  { number: 114, name: 'الناس', englishName: 'An-Nas', englishNameTranslation: 'Mankind', numberOfAyahs: 6, revelationType: 'Meccan', revelationTypeAr: 'مكية', juzStart: 30, pageStart: 604 }
];

// Pre-packaged rich Ayah texts with translations & Tafsir
export const SAMPLE_AYAHS_RECORD: Record<number, QuranAyah[]> = {
  1: [
    { numberInSurah: 1, surahNumber: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', translationEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.', tafsirMuyassar: 'أبدأ قراءتي مستعينا باسم الله تعالى، الرحمن بجميع خلقه، الرحيم بالمؤمنين.', juz: 1, page: 1 },
    { numberInSurah: 2, surahNumber: 1, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', translationEn: '[All] praise is [due] to Allah, Lord of the worlds -', tafsirMuyassar: 'الثناء الكامل والمحبة التامة لله رب الخلائق أجمعين وخالقهم ومدبر أمورهم.', juz: 1, page: 1 },
    { numberInSurah: 3, surahNumber: 1, text: 'الرَّحْمَٰنِ الرَّحِيمِ', translationEn: 'The Entirely Merciful, the Especially Merciful,', tafsirMuyassar: 'ذو الرحمة الواسعة العظيمة التي وسعت كل شيء.', juz: 1, page: 1 },
    { numberInSurah: 4, surahNumber: 1, text: 'مَالِكِ يَوْمِ الدِّينِ', translationEn: 'Sovereign of the Day of Recompense.', tafsirMuyassar: 'مالك يوم الحساب والجزاء وهو يوم القيامة.', juz: 1, page: 1 },
    { numberInSurah: 5, surahNumber: 1, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translationEn: 'It is You we worship and You we ask for help.', tafsirMuyassar: 'نخصك وحدك بالعبادة، ونستعين بك وحدك في جميع أمورنا.', juz: 1, page: 1 },
    { numberInSurah: 6, surahNumber: 1, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', translationEn: 'Guide us to the straight path -', tafsirMuyassar: 'وفقنا وثبتنا على الطريق الواضح الموصل إليك وهو الإسلام.', juz: 1, page: 1 },
    { numberInSurah: 7, surahNumber: 1, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', translationEn: 'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.', tafsirMuyassar: 'طريق النبيين والصدّيقين والشهداء والصالحين، لا طريق المغضوب عليهم (اليهود) ولا الضالين (النصارى).', juz: 1, page: 1 }
  ],
  67: [
    { numberInSurah: 1, surahNumber: 67, text: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', translationEn: 'Blessed is He in whose hand is dominion, and He is over all things competent -', tafsirMuyassar: 'تكاثر خير الله وعظم سلطانه، بيده تصريف ملك السماوات والأرض، وهو على كل شيء قدير.', juz: 29, page: 562 },
    { numberInSurah: 2, surahNumber: 67, text: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ', translationEn: '[He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving -', tafsirMuyassar: 'خلق الموت والحياة ليختبركم: أيكم أخلص لله عملاً وأصوبه.', juz: 29, page: 562 },
    { numberInSurah: 3, surahNumber: 67, text: 'الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ', translationEn: '[And] who created seven heavens in layers. You see not in the creation of the Most Merciful any inconsistency.', tafsirMuyassar: 'خلق سبع سماوات بعضها فوق بعض في غاية الإحكام والجمال دون أي خلل أو عيب.', juz: 29, page: 562 },
    { numberInSurah: 4, surahNumber: 67, text: 'ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ', translationEn: 'Then return [your] vision twice again. [Your] vision will return to you humbled while it is fatigued.', tafsirMuyassar: 'أعد النظر مراراً وتكراراً سيرجع بصرك خاسئاً كليلاً لم يجد نقصاً.', juz: 29, page: 562 },
    { numberInSurah: 5, surahNumber: 67, text: 'وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ', translationEn: 'And We have certainly beautified the nearest heaven with stars and have made [from] them what is thrown at the devils.', tafsirMuyassar: 'زينا السماء القريبة بنجوم مضيئة زينة ورجوماً للشياطين المسترقين للسمع.', juz: 29, page: 562 }
  ],
  78: [
    { numberInSurah: 1, surahNumber: 78, text: 'عَمَّ يَتَسَاءَلُونَ', translationEn: 'About what are they asking one another?', tafsirMuyassar: 'عن أي أمر عظيم يسأل كفار قريش بعضهم بعضاً؟', juz: 30, page: 582 },
    { numberInSurah: 2, surahNumber: 78, text: 'عَنِ النَّبَإِ الْعَظِيمِ', translationEn: 'About the great news -', tafsirMuyassar: 'يسألون عن الخبر الهائل وهو القرآن والبعث بعد الموت.', juz: 30, page: 582 },
    { numberInSurah: 3, surahNumber: 78, text: 'الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ', translationEn: 'That over which they are in disagreement.', tafsirMuyassar: 'الذي اختلفوا فيه بين مصدق ومكذب.', juz: 30, page: 582 },
    { numberInSurah: 4, surahNumber: 78, text: 'كَلَّا سَيَعْلَمُونَ', translationEn: 'No! They are going to know.', tafsirMuyassar: 'سيعلم هؤلاء المكذبون حقيقة ما كذبوا به حين يرون العذاب.', juz: 30, page: 582 },
    { numberInSurah: 5, surahNumber: 78, text: 'ثُمَّ كَلَّا سَيَعْلَمُونَ', translationEn: 'Then, no! They are going to know.', tafsirMuyassar: 'تأكيد للوعيد الشديد والإنذار المؤكد.', juz: 30, page: 582 },
    { numberInSurah: 6, surahNumber: 78, text: 'أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا', translationEn: 'Have We not made the earth a resting place?', tafsirMuyassar: 'ألم نجعل الأرض ممهدة ميسرة لمعاشكم واستقراركم؟', juz: 30, page: 582 },
    { numberInSurah: 7, surahNumber: 78, text: 'وَالْجِبَالَ أَوْتَادًا', translationEn: 'And the mountains as stakes?', tafsirMuyassar: 'وجعلنا الجبال كالأوتاد تثبت الأرض لكيلا تميد بكم.', juz: 30, page: 582 },
    { numberInSurah: 8, surahNumber: 78, text: 'وَخَلَقْنَاكُمْ أَزْوَاجًا', translationEn: 'And We created you in pairs', tafsirMuyassar: 'وخلقناكم أصنافاً ذكوراً وإناثاً لتسكنوا وتتناسلوا.', juz: 30, page: 582 },
    { numberInSurah: 9, surahNumber: 78, text: 'وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا', translationEn: 'And made your sleep [a means for] rest', tafsirMuyassar: 'وجعلنا نومكم راحة لأبدانكم وقطعاً للنشاط المتعب.', juz: 30, page: 582 },
    { numberInSurah: 10, surahNumber: 78, text: 'وَجَعَلْنَا اللَّيْلَ لِبَاسًا', translationEn: 'And made the night a clothing', tafsirMuyassar: 'وجعلنا الليل ساتراً بظلامه كاللباس يغشاكم.', juz: 30, page: 582 }
  ],
  112: [
    { numberInSurah: 1, surahNumber: 112, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ', translationEn: 'Say, "He is Allah, [who is] One,', tafsirMuyassar: 'قل أيها الرسول: الله هو المنفرد بالألوهية والربوبية والأسماء والصفات، لا شريك له.', juz: 30, page: 604 },
    { numberInSurah: 2, surahNumber: 112, text: 'اللَّهُ الصَّمَدُ', translationEn: 'Allah, the Eternal Refuge.', tafsirMuyassar: 'السيد المقصود في قضاء الحوائج والرغائب والمستغني عن كل أحد.', juz: 30, page: 604 },
    { numberInSurah: 3, surahNumber: 112, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', translationEn: 'He neither begets nor is born,', tafsirMuyassar: 'ليس له ولد ولا والد ولا صاحبة، تنزه سبحانه عن ذلك.', juz: 30, page: 604 },
    { numberInSurah: 4, surahNumber: 112, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', translationEn: 'Nor is there to Him any equivalent."', tafsirMuyassar: 'وليس له مماثل ولا شبيه ولا نظير في ذاته أو أسمائه أو صفاته أو أفعاله.', juz: 30, page: 604 }
  ],
  113: [
    { numberInSurah: 1, surahNumber: 113, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', translationEn: 'Say, "I seek refuge in the Lord of daybreak', tafsirMuyassar: 'قل أعتصم وألتجئ برب الصبح وفالقه.', juz: 30, page: 604 },
    { numberInSurah: 2, surahNumber: 113, text: 'مِن شَرِّ مَا خَلَقَ', translationEn: 'From the evil of that which He created', tafsirMuyassar: 'من شر جميع المخلوقات المؤذية.', juz: 30, page: 604 },
    { numberInSurah: 3, surahNumber: 113, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', translationEn: 'And from the evil of darkness when it settles', tafsirMuyassar: 'ومن شر الليل إذا أقبل بظلامه.', juz: 30, page: 604 },
    { numberInSurah: 4, surahNumber: 113, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', translationEn: 'And from the evil of the blowers in knots', tafsirMuyassar: 'ومن شر الساحرات اللاتي ينفثن في العقد للإضرار بالناس.', juz: 30, page: 604 },
    { numberInSurah: 5, surahNumber: 113, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', translationEn: 'And from the evil of an envier when he envies."', tafsirMuyassar: 'ومن شر الحاقد الذي يتمنى زوال النعمة عن غيره.', juz: 30, page: 604 }
  ],
  114: [
    { numberInSurah: 1, surahNumber: 114, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', translationEn: 'Say, "I seek refuge in the Lord of mankind,', tafsirMuyassar: 'قل أعتصم وأستجير برب الناس وخالقهم ومدبرهم.', juz: 30, page: 604 },
    { numberInSurah: 2, surahNumber: 114, text: 'مَلِكِ النَّاسِ', translationEn: 'The Sovereign of mankind,', tafsirMuyassar: 'مالكهم والمتصرف فيهم بسلطانه.', juz: 30, page: 604 },
    { numberInSurah: 3, surahNumber: 114, text: 'إِلَٰهِ النَّاسِ', translationEn: 'The God of mankind,', tafsirMuyassar: 'معبودهم الحق الذي لا إله غيره.', juz: 30, page: 604 },
    { numberInSurah: 4, surahNumber: 114, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', translationEn: 'From the evil of the retreating whisperer -', tafsirMuyassar: 'من شر الشيطان الذي يوسوس عند الغفلة ويختفي عند ذكر الله.', juz: 30, page: 604 },
    { numberInSurah: 5, surahNumber: 114, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', translationEn: 'Who whispers into the breasts of mankind -', tafsirMuyassar: 'الذي يلقي الشبهات والشرور في قلوب الإنس.', juz: 30, page: 604 },
    { numberInSurah: 6, surahNumber: 114, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ', translationEn: 'From among the jinn and mankind."', tafsirMuyassar: 'شياطين الجن والإنس الذين يزينون الباطل.', juz: 30, page: 604 }
  ]
};

// Helper to generate dynamic audio URL
export function getAyahAudioUrl(reciterServerUrl: string, surahNum: number, ayahNum: number): string {
  const s = String(surahNum).padStart(3, '0');
  const a = String(ayahNum).padStart(3, '0');
  return `${reciterServerUrl}/${s}${a}.mp3`;
}

// Tajweed Rules Catalog
export const TAJWEED_RULES: TajweedRule[] = [
  {
    id: 'noon_izhar',
    category: 'noon_sakinah',
    categoryAr: 'أحكام النون الساكنة والتنوين',
    name: 'Izhar Halqi (Clear Pronunciation)',
    nameAr: 'الإظهار الحلقي',
    description: 'Pronouncing the Noon Sakinah or Tanween clearly without Ghunnah when followed by throat letters.',
    descriptionAr: 'هو إخراج النون الساكنة أو التنوين من مخرجها بغير غنة ظاهرة إذا جاء بعدها أحد حروف الحلق الستة.',
    letters: ['ء', 'هـ', 'ع', 'ح', 'غ', 'خ'],
    examples: [
      { ayahText: 'مِنْ خَوْفٍ', surahName: 'قريش', surahNumber: 106, ayahNumber: 4, explanationAr: 'نون ساكنة بعدها حرف الخاء وهو من حروف الحلق' },
      { ayahText: 'مَنْ آمَنَ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 62, explanationAr: 'نون ساكنة بعدها الهمزة' },
      { ayahText: 'عَلِيمٌ حَكِيمٌ', surahName: 'النساء', surahNumber: 4, ayahNumber: 17, explanationAr: 'تنوين ضم بعده حرف الحاء' }
    ]
  },
  {
    id: 'noon_idgham',
    category: 'noon_sakinah',
    categoryAr: 'أحكام النون الساكنة والتنوين',
    name: 'Idgham (Merging)',
    nameAr: 'الإدغام (بغنة وبغير غنة)',
    description: 'Merging Noon Sakinah or Tanween into the following letter from "يرملون".',
    descriptionAr: 'إدخال حرف ساكن في حرف متحرك بحيث يصيران حرفاً واحداً مشدداً، وحروفه مجموعة في كلمة (يرملون).',
    letters: ['ي', 'ر', 'م', 'ل', 'و', 'ن'],
    examples: [
      { ayahText: 'مَن يَقُولُ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 8, explanationAr: 'إدغام بغنة: نون ساكنة بعدها ياء' },
      { ayahText: 'مِّن رَّبِّهِمْ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 5, explanationAr: 'إدغام بغير غنة كامل: نون ساكنة بعدها راء' },
      { ayahText: 'هُدًى لِّلْمُتَّقِينَ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 2, explanationAr: 'إدغام بغير غنة: تنوين فتح بعده لام' }
    ]
  },
  {
    id: 'noon_iqlab',
    category: 'noon_sakinah',
    categoryAr: 'أحكام النون الساكنة والتنوين',
    name: 'Iqlab (Conversion)',
    nameAr: 'الإقلاب',
    description: 'Turning Noon Sakinah or Tanween into a Meem with Ghunnah when followed by Baa.',
    descriptionAr: 'قلب النون الساكنة أو التنوين ميماً مخفاة مع بقاء الغنة عند ملاقاة حرف الباء.',
    letters: ['ب'],
    examples: [
      { ayahText: 'مِن بَعْدِ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 27, explanationAr: 'قلب النون الساكنة ميماً مع الغنة لوقوع حرف الباء بعدها' },
      { ayahText: 'عَلِيمٌ بِذَاتِ الصُّدُورِ', surahName: 'آل عمران', surahNumber: 3, ayahNumber: 119, explanationAr: 'قلب التنوين ميماً لوقوع الباء' }
    ]
  },
  {
    id: 'noon_ikhfa',
    category: 'noon_sakinah',
    categoryAr: 'أحكام النون الساكنة والتنوين',
    name: 'Ikhfa Haqiqi (Concealment)',
    nameAr: 'الإخفاء الحقيقي',
    description: 'Concealing the Noon Sakinah or Tanween between Izhar and Idgham with Ghunnah when followed by 15 specific letters.',
    descriptionAr: 'نطق الحرف بحالة بين الإظهار والإدغام عارٍ عن التشديد مع بقاء الغنة بمقدار حركتين في 15 حرفاً (ص، ذ، ث، ك، ج، ش، ق، س، د، ط، ز، ف، ت، ض، ظ).',
    letters: ['ص', 'ذ', 'ث', 'ك', 'ج', 'ش', 'ق', 'س', 'د', 'ط', 'ز', 'ف', 'ت', 'ض', 'ظ'],
    examples: [
      { ayahText: 'مِن قَبْلُ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 25, explanationAr: 'إخفاء مفخم مع الغنة: نون ساكنة بعدها قاف' },
      { ayahText: 'أَنزَلْنَا', surahName: 'البقرة', surahNumber: 2, ayahNumber: 22, explanationAr: 'إخفاء مرقق: نون ساكنة بعدها زاي' },
      { ayahText: 'كُنتُمْ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 23, explanationAr: 'إخفاء مرقق: نون ساكنة بعدها تاء' }
    ]
  },
  {
    id: 'qalqalah',
    category: 'sifat',
    categoryAr: 'صفات الحروف والاهتزاز',
    name: 'Qalqalah (Echoing / Bouncing)',
    nameAr: 'القلقلة (صغرى وكبرى وأكبر)',
    description: 'Vibration of sound at the point of articulation when pronouncing silent Qutb Jadd letters (ق، ط، ب، ج، د).',
    descriptionAr: 'اضطراب الصوت عند النطق بالحرف الساكن حتى يسمع له نبرة قوية، وحروفها (قطب جد).',
    letters: ['ق', 'ط', 'ب', 'ج', 'د'],
    examples: [
      { ayahText: 'قُلْ هُوَ اللَّهُ أَحَدْ', surahName: 'الإخلاص', surahNumber: 112, ayahNumber: 1, explanationAr: 'قلقلة كبرى عند الوقف على الدال الساكنة' },
      { ayahText: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', surahName: 'المسد', surahNumber: 111, ayahNumber: 1, explanationAr: 'قلقلة أكبر عند الوقف على الباء المشددة' },
      { ayahText: 'يَجْعَلُونَ', surahName: 'البقرة', surahNumber: 2, ayahNumber: 19, explanationAr: 'قلقلة صغرى في وسط الكلمة على الجيم' }
    ]
  },
  {
    id: 'mudood',
    category: 'mudood',
    categoryAr: 'أحكام المدود',
    name: 'Madd (Elongation)',
    nameAr: 'أحكام المدود (طبيعي، متصل، منفصل، لازم)',
    description: 'Lengthening of voice with the letters of Madd (Alif, Waw, Yaa) from 2 to 6 Harakat depending on cause.',
    descriptionAr: 'إطالة الصوت بحرف من حروف المد الثلاثة (الألف الساكنة المفتوح ما قبلها، والواو الساكنة المضموم ما قبلها، والياء الساكنة المكسور ما قبلها).',
    letters: ['ا', 'و', 'ي'],
    examples: [
      { ayahText: 'جَاءَ', surahName: 'النصر', surahNumber: 110, ayahNumber: 1, explanationAr: 'مد متصل واجب 4 أو 5 حركات لاجتماع المد والهمزة في كلمة واحدة' },
      { ayahText: 'إِنَّا أَعْطَيْنَاكَ', surahName: 'الكوثر', surahNumber: 108, ayahNumber: 1, explanationAr: 'مد منفصل جائز 2 أو 4 أو 5 حركات لانفصال الهمزة' },
      { ayahText: 'وَلَا الضَّالِّينَ', surahName: 'الفاتحة', surahNumber: 1, ayahNumber: 7, explanationAr: 'مد لازم كلمي مثقل 6 حركات لمجيء حرف مشدد بعد حرف المد' }
    ]
  }
];

// Hadiths on Quran Memorization Virtues
export const QURAN_VIRTUES_HADITHS = [
  {
    textAr: '«خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ»',
    textEn: '"The best among you are those who learn the Quran and teach it."',
    narrator: 'عثمان بن عفان رضي الله عنه - رواه البخاري',
    themeAr: 'فضل تعلم القرآن وتعليمه'
  },
  {
    textAr: '«يُقَالُ لِصَاحِبِ الْقُرْآنِ: اقْرَأْ وَارْتَقِ وَرَتِّلْ كَمَا كُنْتَ تُرَتِّلُ فِي الدُّنْيَا، فَإِنَّ مَنْزِلَتَكَ عِنْدَ آخِرِ آيَةٍ تَقْرَؤُهَا»',
    textEn: '"It will be said to the companion of the Quran: Read, and ascend, and recite slowly as you used to recite in the worldly life, for your status is at the last verse you recite."',
    narrator: 'عبد الله بن عمرو رضي الله عنهما - رواه أبو داود والترمذي وصححه الألباني',
    themeAr: 'درجات أهل القرآن في الجنة'
  },
  {
    textAr: '«مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالحَسَنَةُ بِعَشْرِ أَمْثَالِهَا، لاَ أَقُولُ الم حَرْفٌ، وَلَكِنْ أَلِفٌ حَرْفٌ وَلاَمٌ حَرْفٌ وَمِيمٌ حَرْفٌ»',
    textEn: '"Whoever recites a letter from the Book of Allah will receive one good deed, and ten times its reward. I do not say Alif-Lam-Mim is a letter, but Alif is a letter, Lam is a letter, and Mim is a letter."',
    narrator: 'عبد الله بن مسعود رضي الله عنه - رواه الترمذي',
    themeAr: 'مضاعفة أجر التلاوة'
  },
  {
    textAr: '«الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ، وَهُوَ عَلَيْهِ شَاقٌّ، لَهُ أَجْرَانِ»',
    textEn: '"The one who is proficient with the Quran will be with the noble righteous scribes (angels), and the one who recites the Quran and stammers in it, and it is difficult for him, will have a double reward."',
    narrator: 'عائشة رضي الله عنها - متفق عليه',
    themeAr: 'فضل الماهر والمجتهد في القراءة'
  }
];
