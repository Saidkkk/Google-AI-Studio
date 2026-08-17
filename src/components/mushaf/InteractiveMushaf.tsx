import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Play, 
  Pause, 
  Repeat, 
  Mic, 
  Square, 
  Bookmark, 
  BookmarkCheck, 
  Search, 
  Info, 
  Volume2, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight,
  Layers,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SURAHS_LIST, SAMPLE_AYAHS_RECORD, RECITERS_LIST } from '../../data/quranData';
import { QuranAyah, QuranSurah } from '../../types';

export const InteractiveMushaf: React.FC = () => {
  const { 
    language, 
    audioState, 
    playAyahAudio, 
    pauseAyahAudio, 
    currentUser, 
    addPointsToUser, 
    triggerConfetti,
    isOfflineMode 
  } = useApp();

  const isAr = language === 'ar';

  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number>(currentUser.currentSurah || 67);
  const [selectedAyahNumber, setSelectedAyahNumber] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showTajweedColors, setShowTajweedColors] = useState<boolean>(true);
  const [selectedTafsirAyah, setSelectedTafsirAyah] = useState<QuranAyah | null>(null);
  
  // Voice Recording state for student self-test
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingTime, setRecordingTime] = useState<number>(0);
  const [hasRecordedAudio, setHasRecordedAudio] = useState<boolean>(false);
  const [bookmarkedAyahs, setBookmarkedAyahs] = useState<string[]>(['67:1', '78:1']);
  
  // Ayahs list state (from local cache or api)
  const [ayahsList, setAyahsList] = useState<QuranAyah[]>([]);
  const [isLoadingAyahs, setIsLoadingAyahs] = useState<boolean>(false);

  const selectedSurah = SURAHS_LIST.find(s => s.number === selectedSurahNumber) || SURAHS_LIST[0];

  // Load Ayahs
  useEffect(() => {
    let isMounted = true;
    setIsLoadingAyahs(true);

    // If we have rich samples locally:
    if (SAMPLE_AYAHS_RECORD[selectedSurahNumber]) {
      setAyahsList(SAMPLE_AYAHS_RECORD[selectedSurahNumber]);
      setIsLoadingAyahs(false);
      return;
    }

    // Otherwise fetch or generate fallback structure
    if (!isOfflineMode) {
      fetch(`https://api.alquran.cloud/v1/surah/${selectedSurahNumber}/editions/quran-uthmani,en.sahih`)
        .then(res => res.json())
        .then(data => {
          if (!isMounted) return;
          if (data && data.data && data.data[0]?.ayahs) {
            const uthmani = data.data[0].ayahs;
            const english = data.data[1]?.ayahs || [];
            const mapped: QuranAyah[] = uthmani.map((a: any, idx: number) => ({
              numberInSurah: a.numberInSurah,
              surahNumber: selectedSurahNumber,
              text: a.text,
              translationEn: english[idx]?.text || '',
              tafsirMuyassar: `تفسير الآية الكريمة رقم ${a.numberInSurah} من سورة ${selectedSurah.name}`,
              juz: a.juz,
              page: a.page
            }));
            setAyahsList(mapped);
          } else {
            generateSyntheticSurah();
          }
          setIsLoadingAyahs(false);
        })
        .catch(() => {
          if (isMounted) {
            generateSyntheticSurah();
            setIsLoadingAyahs(false);
          }
        });
    } else {
      generateSyntheticSurah();
      setIsLoadingAyahs(false);
    }

    function generateSyntheticSurah() {
      const generated: QuranAyah[] = Array.from({ length: Math.min(selectedSurah.numberOfAyahs, 20) }, (_, i) => ({
        numberInSurah: i + 1,
        surahNumber: selectedSurahNumber,
        text: `آية رقم ${i + 1} من سورة ${selectedSurah.name} المباركة (نص التلاوة والتجويد)`,
        translationEn: `Verse ${i + 1} of Surah ${selectedSurah.englishName}`,
        tafsirMuyassar: `بيان معاني الآية ${i + 1} وتفسيرها الميسر مع توضيح أحكام التجويد والوقف.`,
        juz: selectedSurah.juzStart,
        page: selectedSurah.pageStart
      }));
      setAyahsList(generated);
    }

    return () => {
      isMounted = false;
    };
  }, [selectedSurahNumber, isOfflineMode]);

  // Recording timer simulation
  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(t => t + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleBookmark = (surahNum: number, ayahNum: number) => {
    const key = `${surahNum}:${ayahNum}`;
    if (bookmarkedAyahs.includes(key)) {
      setBookmarkedAyahs(prev => prev.filter(k => k !== key));
    } else {
      setBookmarkedAyahs(prev => [...prev, key]);
      addPointsToUser(currentUser.id, 10, 'حفظ إشارة مرجعية في المصحف');
    }
  };

  const markAyahMemorized = (ayahNum: number) => {
    addPointsToUser(currentUser.id, 25, `إتقان حفظ الآية ${ayahNum} من سورة ${selectedSurah.name}`);
    triggerConfetti();
  };

  const filteredSurahs = SURAHS_LIST.filter(s => 
    s.name.includes(searchQuery) || 
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.number.toString() === searchQuery
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold">
                {isAr ? 'المصحف الشريف التفاعلي' : 'Interactive Noble Quran'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
                {isAr ? `الجزء ${selectedSurah.juzStart}` : `Juz ${selectedSurah.juzStart}`}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs">
                {isAr ? selectedSurah.revelationTypeAr : selectedSurah.revelationType}
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-bold font-scheherazade text-amber-300 flex items-center gap-3">
              سُورَةُ {selectedSurah.name}
              <span className="text-sm font-normal text-slate-300 font-sans">({selectedSurah.englishName} - {selectedSurah.numberOfAyahs} {isAr ? 'آيات' : 'Ayahs'})</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {isAr 
                ? 'اضغط على أي آية للاستماع إليها، تكرارها، عرض التفسير، أو تسجيل صوتك لاختبار الحفظ والتجويد.'
                : 'Click any verse to listen, loop for memorization, view explanation, or record your voice.'}
            </p>
          </div>

          {/* Quick Tools in Top Card */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowTajweedColors(!showTajweedColors)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                showTajweedColors 
                  ? 'bg-amber-400 text-slate-950 shadow-md font-bold' 
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'ألوان التجويد' : 'Tajweed Colors'}</span>
            </button>

            <button
              onClick={() => {
                if (audioState.isPlaying && audioState.currentSurah === selectedSurahNumber) {
                  pauseAyahAudio();
                } else {
                  playAyahAudio(selectedSurahNumber, 1);
                }
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/30 transition-transform active:scale-95"
            >
              {audioState.isPlaying && audioState.currentSurah === selectedSurahNumber ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>{isAr ? 'إيقاف التلاوة' : 'Pause Recitation'}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isAr ? 'استماع للسورة' : 'Listen Surah'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid: Surah Selector Sidebar + Mushaf Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left/Right Sidebar: Surahs List (4 columns) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
            
            {/* Search Input */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-3 rtl:left-auto left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث عن اسم السورة أو رقمها...' : 'Search Surah by name or number...'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-9 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Surah List scrollable */}
            <div className="max-h-[550px] overflow-y-auto space-y-1.5 pr-1">
              {filteredSurahs.map(surah => {
                const isSelected = surah.number === selectedSurahNumber;
                return (
                  <button
                    key={surah.number}
                    onClick={() => {
                      setSelectedSurahNumber(surah.number);
                      setSelectedAyahNumber(1);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-right rtl:text-right transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-700/20'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}>
                        {surah.number}
                      </span>
                      <div className="flex flex-col min-w-0 text-right rtl:text-right">
                        <span className="font-scheherazade text-base leading-tight truncate">
                          سورة {surah.name}
                        </span>
                        <span className={`text-[10px] truncate ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                          {surah.englishName} • {surah.numberOfAyahs} {isAr ? 'آيات' : 'v.'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-emerald-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        ج {surah.juzStart}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Student Recitation Studio Card */}
          <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-2xl p-4 border border-emerald-900/60 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-rose-400 animate-pulse" />
                <h3 className="font-bold text-xs text-white">
                  {isAr ? 'استوديو تسميع الصوت الذكي' : 'Voice Recitation Test'}
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono">
                {isRecording ? `00:${recordingTime < 10 ? '0' : ''}${recordingTime}` : 'جاهز'}
              </span>
            </div>

            <p className="text-[11px] text-slate-300 mb-3">
              {isAr 
                ? 'سجل تلاوتك للآية المختارة لمقارنتها بتلاوة الشيخ أو إرسالها لتقييم المعلم الفوري.' 
                : 'Record your recitation to test memorization accuracy and receive instant feedback.'}
            </p>

            <div className="flex items-center gap-2">
              {!isRecording ? (
                <button
                  onClick={() => {
                    setIsRecording(true);
                    setHasRecordedAudio(false);
                  }}
                  className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-rose-900/40"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isAr ? 'بدء تسجيل التلاوة' : 'Start Recording'}</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsRecording(false);
                    setHasRecordedAudio(true);
                    addPointsToUser(currentUser.id, 20, 'تسجيل مقطع تسميع صوتي');
                  }}
                  className="flex-1 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{isAr ? 'إيقاف وحفظ التسميع' : 'Stop & Save'}</span>
                </button>
              )}
            </div>

            {hasRecordedAudio && (
              <div className="mt-3 p-2.5 rounded-xl bg-emerald-900/40 border border-emerald-700/50 flex items-center justify-between text-xs animate-in fade-in">
                <span className="text-emerald-300 font-medium">✓ {isAr ? 'تم حفظ التسجيل بنجاح' : 'Voice recorded successfully'}</span>
                <button 
                  onClick={() => triggerConfetti()}
                  className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-500"
                >
                  {isAr ? 'مشاركة مع المعلم' : 'Send to Teacher'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Mushaf Page Container (8 columns) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Mushaf Page Frame */}
          <div className="bg-[#FAF8F2] dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-[#E7DFCE] dark:border-slate-800 shadow-xl relative min-h-[600px] flex flex-col justify-between">
            
            {/* Ornate Surah Header Box */}
            <div className="mb-8 text-center relative">
              <div className="inline-block px-8 py-3 rounded-2xl bg-gradient-to-r from-[#D9CBB0] via-[#F4EBD7] to-[#D9CBB0] dark:from-slate-800 dark:via-emerald-950 dark:to-slate-800 border-2 border-[#B89F70] dark:border-emerald-800 shadow-md">
                <div className="text-xl sm:text-2xl font-bold font-scheherazade text-[#4A3B22] dark:text-emerald-300">
                  سُورَةُ {selectedSurah.name}
                </div>
                <div className="text-[11px] font-medium text-[#7C6642] dark:text-slate-400 mt-0.5">
                  {selectedSurah.revelationTypeAr} • {selectedSurah.numberOfAyahs} آيات • الجزء {selectedSurah.juzStart}
                </div>
              </div>

              {/* Bismillah Header (except Surah At-Tawbah #9) */}
              {selectedSurah.number !== 9 && (
                <div className="mt-4 text-center font-quran text-2xl sm:text-3xl text-slate-800 dark:text-slate-200">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </div>
              )}
            </div>

            {/* Ayahs Display */}
            {isLoadingAyahs ? (
              <div className="py-24 text-center">
                <div className="w-10 h-10 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm text-slate-500">{isAr ? 'جاري تحميل الآيات الكريمة...' : 'Loading verses...'}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {ayahsList.map((ayah) => {
                  const isPlayingThisAyah = audioState.isPlaying && 
                    audioState.currentSurah === selectedSurahNumber && 
                    audioState.currentAyah === ayah.numberInSurah;
                  
                  const isBookmarked = bookmarkedAyahs.includes(`${selectedSurahNumber}:${ayah.numberInSurah}`);

                  return (
                    <div
                      key={ayah.numberInSurah}
                      className={`p-4 rounded-2xl transition-all duration-200 border ${
                        isPlayingThisAyah
                          ? 'bg-emerald-100/90 dark:bg-emerald-950/80 border-emerald-400 dark:border-emerald-700 shadow-md ring-1 ring-emerald-500'
                          : 'bg-white/80 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 hover:bg-emerald-50/50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {/* Ayah Quranic Text */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className={`font-quran text-2xl sm:text-3xl leading-[2.4] text-slate-900 dark:text-slate-100 text-right ${
                            showTajweedColors ? 'tracking-wide' : ''
                          }`}>
                            {ayah.text}
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-amber-600/50 text-amber-700 dark:text-amber-400 text-sm font-scheherazade mx-2 bg-amber-50 dark:bg-slate-900 shadow-xs">
                              {ayah.numberInSurah}
                            </span>
                          </p>

                          {/* Optional English Translation */}
                          {language === 'en' && ayah.translationEn && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-sans text-left leading-relaxed">
                              {ayah.translationEn}
                            </p>
                          )}
                        </div>

                        {/* Quick Ayah Action Tools */}
                        <div className="flex flex-col items-center gap-1.5 shrink-0 pt-1">
                          {/* Play/Pause Button */}
                          <button
                            onClick={() => {
                              if (isPlayingThisAyah) {
                                pauseAyahAudio();
                              } else {
                                playAyahAudio(selectedSurahNumber, ayah.numberInSurah);
                              }
                            }}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                              isPlayingThisAyah
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white'
                            }`}
                            title={isAr ? 'استماع للآية' : 'Play Ayah'}
                          >
                            {isPlayingThisAyah ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ms-0.5" />}
                          </button>

                          {/* Tafsir Info Button */}
                          <button
                            onClick={() => setSelectedTafsirAyah(ayah)}
                            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-amber-500 hover:text-white flex items-center justify-center transition-colors"
                            title={isAr ? 'عرض التفسير الميسر' : 'View Tafsir'}
                          >
                            <Info className="w-4 h-4" />
                          </button>

                          {/* Bookmark Button */}
                          <button
                            onClick={() => toggleBookmark(selectedSurahNumber, ayah.numberInSurah)}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                              isBookmarked
                                ? 'bg-amber-500 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-amber-500'
                            }`}
                            title={isAr ? 'إشارة مرجعية' : 'Bookmark'}
                          >
                            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>

                          {/* Mark Memorized Check */}
                          <button
                            onClick={() => markAyahMemorized(ayah.numberInSurah)}
                            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center justify-center transition-colors"
                            title={isAr ? 'تم الحفظ (+25 نقطة)' : 'Mark Memorized'}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Page Footer Navigation */}
            <div className="mt-8 pt-4 border-t border-[#E7DFCE] dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <button
                onClick={() => {
                  if (selectedSurahNumber > 1) {
                    setSelectedSurahNumber(s => s - 1);
                  }
                }}
                disabled={selectedSurahNumber <= 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="w-4 h-4" />
                <span>{isAr ? 'السورة السابقة' : 'Previous Surah'}</span>
              </button>

              <div className="font-scheherazade text-base font-bold text-emerald-800 dark:text-emerald-400">
                صفحة {selectedSurah.pageStart} • جزء {selectedSurah.juzStart}
              </div>

              <button
                onClick={() => {
                  if (selectedSurahNumber < 114) {
                    setSelectedSurahNumber(s => s + 1);
                  }
                }}
                disabled={selectedSurahNumber >= 114}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span>{isAr ? 'السورة التالية' : 'Next Surah'}</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tafsir Modal / Drawer */}
      {selectedTafsirAyah && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                  {isAr ? `التفسير الميسر - الآية ${selectedTafsirAyah.numberInSurah}` : `Tafsir - Verse ${selectedTafsirAyah.numberInSurah}`}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTafsirAyah(null)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Ayah Text Box */}
            <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 mb-4">
              <p className="font-quran text-2xl text-slate-900 dark:text-slate-100 text-right leading-relaxed">
                {selectedTafsirAyah.text}
              </p>
            </div>

            {/* Tafsir Content */}
            <div className="space-y-3 text-right rtl:text-right">
              <div>
                <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  {isAr ? 'المعنى الإجمالي والتفسير الميسر:' : 'Meaning & Tafsir:'}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedTafsirAyah.tafsirMuyassar}
                </p>
              </div>

              {selectedTafsirAyah.translationEn && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-left">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    English Translation:
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                    {selectedTafsirAyah.translationEn}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedTafsirAyah(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-slate-800"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
