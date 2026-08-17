import React, { useState } from 'react';
import { 
  Library, 
  Search, 
  BookOpen, 
  Sparkles, 
  Volume2, 
  Play, 
  Pause, 
  Layers, 
  Bookmark, 
  ChevronRight,
  Info,
  CheckCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TAJWEED_RULES, QURAN_VIRTUES_HADITHS, SURAHS_LIST } from '../../data/quranData';

export const DigitalLibrary: React.FC = () => {
  const { language, playAyahAudio, pauseAyahAudio, audioState } = useApp();
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<'tajweed' | 'search' | 'hadith' | 'tafsir'>('tajweed');
  const [tajweedCategoryFilter, setTajweedCategoryFilter] = useState<string>('all');
  const [librarySearchQuery, setLibrarySearchQuery] = useState<string>('');

  const tajweedCategories = [
    { id: 'all', titleAr: 'جميع الأحكام', titleEn: 'All Rules' },
    { id: 'noon_sakinah', titleAr: 'أحكام النون والتنوين', titleEn: 'Noon Sakinah' },
    { id: 'mudood', titleAr: 'أحكام المدود', titleEn: 'Mudood' },
    { id: 'sifat', titleAr: 'الصفات والقلقلة', titleEn: 'Qalqalah & Sifat' },
  ];

  const filteredRules = TAJWEED_RULES.filter(r => {
    const matchesCat = tajweedCategoryFilter === 'all' || r.category === tajweedCategoryFilter;
    const matchesSearch = r.nameAr.includes(librarySearchQuery) || 
      r.name.toLowerCase().includes(librarySearchQuery.toLowerCase()) ||
      r.descriptionAr.includes(librarySearchQuery);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                {isAr ? 'المكتبة القرآنية الرقمية الشاملة' : 'Digital Quran Library'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {isAr ? 'موسوعة التجويد، التفسير، وعلوم القرآن' : 'Tajweed, Tafsir & Quranic Sciences'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1">
              {isAr ? 'مرجع علمي معتمد مع أمثلة صوتية وتطبيقات عملية لكل حكم تجويدي' : 'Approved authentic reference with audio examples.'}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('tajweed')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeTab === 'tajweed'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
          }`}
        >
          {isAr ? 'موسوعة أحكام التجويد الميسرة' : 'Tajweed Encyclopedia'}
        </button>

        <button
          onClick={() => setActiveTab('hadith')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeTab === 'hadith'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
          }`}
        >
          {isAr ? 'أحاديث فضل حفظ القرآن' : 'Virtues of Quran Hadith'}
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeTab === 'search'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
          }`}
        >
          {isAr ? 'البحث الموضوعي في القرآن' : 'Quran Thematic Search'}
        </button>
      </div>

      {/* Tab Content: Tajweed */}
      {activeTab === 'tajweed' && (
        <div className="space-y-6">
          
          {/* Filter and Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {tajweedCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setTajweedCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    tajweedCategoryFilter === cat.id
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {isAr ? cat.titleAr : cat.titleEn}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-3 rtl:left-auto left-3 top-2.5" />
              <input
                type="text"
                value={librarySearchQuery}
                onChange={(e) => setLibrarySearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في أحكام التجويد...' : 'Search Tajweed rules...'}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-9 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Rules Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRules.map(rule => (
              <div 
                key={rule.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 hover:border-emerald-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                      {rule.categoryAr}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                      {isAr ? rule.nameAr : rule.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr ? rule.descriptionAr : rule.description}
                </p>

                {/* Letters Pill */}
                {rule.letters.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-bold text-slate-400">
                      {isAr ? 'الحروف:' : 'Letters:'}
                    </span>
                    {rule.letters.map((ltr, i) => (
                      <span 
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-scheherazade text-sm font-bold border border-emerald-200 dark:border-emerald-800"
                      >
                        {ltr}
                      </span>
                    ))}
                  </div>
                )}

                {/* Quranic Examples with Audio triggers */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 block">
                    {isAr ? 'أمثلة تطبيقية من القرآن الكريم:' : 'Quranic Examples:'}
                  </span>

                  <div className="space-y-1.5">
                    {rule.examples.map((ex, idx) => (
                      <div 
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-quran text-lg font-bold text-slate-900 dark:text-slate-100">
                            {ex.ayahText}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            (سورة {ex.surahName}: {ex.ayahNumber})
                          </span>
                        </div>

                        <button
                          onClick={() => playAyahAudio(ex.surahNumber, ex.ayahNumber)}
                          className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs"
                          title="استماع للحكم"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Tab Content: Hadith */}
      {activeTab === 'hadith' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {QURAN_VIRTUES_HADITHS.map((h, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  {h.themeAr}
                </span>
              </div>

              <p className="font-scheherazade text-xl sm:text-2xl text-slate-900 dark:text-slate-100 leading-relaxed text-right">
                {h.textAr}
              </p>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>{h.narrator}</span>
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">حديث صحيح</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content: Thematic Search */}
      {activeTab === 'search' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="max-w-xl mx-auto text-center space-y-2">
            <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100">
              {isAr ? 'البحث الذكي في آيات وموضوعات القرآن الكريم' : 'Thematic Quran Search'}
            </h2>
            <p className="text-xs text-slate-500">
              {isAr ? 'ابحث بأي كلمة أو موضوع كالبر، الصلاة، قصص الرسل، أو الإحسان' : 'Search by theme or keyword'}
            </p>
            <div className="relative pt-2">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-3 rtl:left-auto left-3 top-5" />
              <input
                type="text"
                placeholder={isAr ? 'اكتب كلمة البحث مثلاً: الصابرين، الوالدين، النور...' : 'Type keyword...'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-10 py-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            {['الصبر والفرج', 'بر الوالدين', 'قصص الأنبياء', 'فضل قيام الليل', 'أحكام المعاملات', 'التقوى والعمل الصالح', 'الجنة ونعيمها', 'الأدعية القرآنية'].map((topic, i) => (
              <button
                key={i}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 text-center transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
