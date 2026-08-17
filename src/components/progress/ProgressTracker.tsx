import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Award, 
  Calendar, 
  RefreshCw, 
  BarChart3, 
  Sparkles, 
  BrainCircuit, 
  UserCheck, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft, 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  Target, 
  ArrowUpRight, 
  Gauge, 
  Check, 
  Star, 
  Printer, 
  Layers, 
  SlidersHorizontal,
  X,
  FileCheck,
  Zap,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SURAHS_LIST } from '../../data/quranData';
import { SurahProgressItem } from '../../types';

export const ProgressTracker: React.FC = () => {
  const { 
    currentUser, 
    users, 
    language, 
    revisionLogs, 
    logStudentRevision, 
    updateStudentProgress,
    selectedTrackerStudentId,
    setSelectedTrackerStudentId,
    setActiveTab,
    triggerConfetti
  } = useApp();

  const isAr = language === 'ar';
  const isEducator = currentUser.role === 'teacher' || currentUser.role === 'admin' || currentUser.role === 'parent';

  // Get list of all students for educator switching
  const studentList = useMemo(() => users.filter(u => u.role === 'student'), [users]);

  // Determine active student being tracked
  const activeStudentId = isEducator ? (selectedTrackerStudentId || studentList[0]?.id || 'student_1') : currentUser.id;
  const student = users.find(u => u.id === activeStudentId) || studentList[0] || currentUser;

  // Search and filter state for Surahs list
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'in_progress' | 'review_needed'>('all');
  const [selectedJuzModal, setSelectedJuzModal] = useState<number | null>(null);

  // Modals state
  const [isLogRevisionModalOpen, setIsLogRevisionModalOpen] = useState(false);
  const [isEditProficiencyModalOpen, setIsEditProficiencyModalOpen] = useState(false);

  // Form states for Logging Revision
  const [revSurahNum, setRevSurahNum] = useState<number>(student.currentSurah || 67);
  const [revPagesCount, setRevPagesCount] = useState<number>(2);
  const [revAyahsCount, setRevAyahsCount] = useState<number>(25);
  const [revScore, setRevScore] = useState<number>(95);
  const [revType, setRevType] = useState<'self_revision' | 'teacher_halqa' | 'exam'>('teacher_halqa');
  const [revNotes, setRevNotes] = useState<string>('');

  // Form states for Teacher/Admin Level & Progress Edit
  const [editLevel, setEditLevel] = useState<string>(student.level || 'المستوى الثالث (جزء عمّ وتبارك)');
  const [editProficiencyTier, setEditProficiencyTier] = useState<'beginner' | 'intermediate' | 'advanced' | 'hafiz'>(student.proficiencyLevel || 'intermediate');
  const [editVersesCount, setEditVersesCount] = useState<number>(student.versesMemorizedCount || 964);
  const [editMemorizedPages, setEditMemorizedPages] = useState<number>(student.memorizedPages || 62);
  const [editJuzCompleted, setEditJuzCompleted] = useState<number>(student.juzCompleted || 3);
  const [editRetentionScore, setEditRetentionScore] = useState<number>(student.retentionScore || 94);
  const [editTajweedScore, setEditTajweedScore] = useState<number>(student.tajweedMasteryScore || 96);

  // Computed Quran-wide metrics
  const totalQuranVerses = 6236;
  const totalQuranPages = 604;
  const totalQuranJuz = 30;

  const memorizedVerses = student.versesMemorizedCount || 964;
  const memorizedPages = student.memorizedPages || 62;
  const completedJuz = student.juzCompleted || 3;
  const retentionPercentage = student.retentionScore || 94;
  const tajweedPercentage = student.tajweedMasteryScore || 96;
  const reviewedThisMonth = student.pagesReviewedThisMonth || 148;
  const reviewedThisWeek = student.pagesReviewedThisWeek || 42;

  const percentVersesOfQuran = ((memorizedVerses / totalQuranVerses) * 100).toFixed(1);
  const percentPagesOfQuran = ((memorizedPages / totalQuranPages) * 100).toFixed(1);

  // Generate Surah Progress list for this student
  const surahProgressData: SurahProgressItem[] = useMemo(() => {
    return SURAHS_LIST.map(surah => {
      let status: 'completed' | 'in_progress' | 'review_needed' | 'not_started' = 'not_started';
      let memorized = 0;
      let retention = 95;
      let daysAgo = 3;
      let grade = 'ممتاز';

      // Mark Juz 29 & 30 (Surahs 67 to 114) as completed/in progress for student_1
      if (surah.number >= 67 && surah.number <= 114) {
        if (surah.number === student.currentSurah) {
          status = 'in_progress';
          memorized = student.currentAyah || Math.floor(surah.numberOfAyahs / 2);
          retention = 88;
          daysAgo = 1;
          grade = 'جيد جداً';
        } else if (surah.number > 67 && surah.number < 75) {
          status = 'completed';
          memorized = surah.numberOfAyahs;
          retention = 96;
          daysAgo = 4;
          grade = 'ممتاز مرتفع';
        } else if (surah.number >= 75 && surah.number <= 114) {
          status = 'completed';
          memorized = surah.numberOfAyahs;
          retention = 98;
          daysAgo = 7;
          grade = 'ممتاز';
        } else {
          status = 'review_needed';
          memorized = surah.numberOfAyahs;
          retention = 82;
          daysAgo = 14;
          grade = 'يحتاج تثبيت';
        }
      } else if (surah.number === 1) { // Al-Fatihah
        status = 'completed';
        memorized = 7;
        retention = 100;
        daysAgo = 1;
        grade = 'ممتاز';
      } else if (surah.number === 2) { // Al-Baqarah (Started)
        status = 'in_progress';
        memorized = 50;
        retention = 90;
        daysAgo = 2;
        grade = 'جيد جداً';
      }

      return {
        surahNumber: surah.number,
        surahName: surah.name,
        surahNameEn: surah.englishName,
        totalAyahs: surah.numberOfAyahs,
        memorizedAyahs: memorized,
        status,
        retentionRate: retention,
        lastReviewedDaysAgo: daysAgo,
        grade
      };
    });
  }, [student]);

  // Filtered Surahs based on search & filter
  const filteredSurahs = useMemo(() => {
    return surahProgressData.filter(item => {
      const matchesSearch = item.surahName.includes(searchQuery) || 
                            item.surahNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.surahNumber.toString().includes(searchQuery);
      const matchesFilter = statusFilter === 'all' ? true : item.status === statusFilter;
      return matchesSearch && matchesFilter;
    });
  }, [surahProgressData, searchQuery, statusFilter]);

  // Student specific revision logs
  const studentRevisionLogs = useMemo(() => {
    return revisionLogs.filter(log => log.studentId === student.id);
  }, [revisionLogs, student.id]);

  // Surahs at risk of decay (days since last review > 10 and completed)
  const decayRiskSurahs = useMemo(() => {
    return surahProgressData.filter(s => s.status === 'review_needed' || (s.status === 'completed' && s.lastReviewedDaysAgo >= 10)).slice(0, 3);
  }, [surahProgressData]);

  // Handle submitting revision log
  const handleSubmitRevisionLog = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedSurah = SURAHS_LIST.find(s => s.number === revSurahNum);
    logStudentRevision({
      studentId: student.id,
      date: new Date().toISOString().split('T')[0],
      surahNumber: revSurahNum,
      surahName: selectedSurah ? selectedSurah.name : 'الملك',
      pagesCount: Number(revPagesCount),
      ayahsCount: Number(revAyahsCount),
      score: Number(revScore),
      type: revType,
      notes: revNotes || (isAr ? 'تمت المراجعة والتثبيت بنجاح' : 'Revision logged successfully')
    });
    setIsLogRevisionModalOpen(false);
    setRevNotes('');
  };

  // Handle updating proficiency & progress (by Educator)
  const handleSaveProficiencyUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProgress(student.id, {
      level: editLevel,
      proficiencyLevel: editProficiencyTier,
      versesMemorizedCount: Number(editVersesCount),
      memorizedPages: Number(editMemorizedPages),
      juzCompleted: Number(editJuzCompleted),
      retentionScore: Number(editRetentionScore),
      tajweedMasteryScore: Number(editTajweedScore)
    });
    setIsEditProficiencyModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">

      {/* Top Header Bento Box with Role Awareness */}
      <div className="bg-[#0D3B2E] rounded-[2rem] p-6 sm:p-8 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#E9C46A] text-[#0D3B2E] flex items-center justify-center font-black text-2xl shadow-sm border-2 border-white/20 shrink-0">
            <BrainCircuit className="w-9 h-9" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-3 py-0.5 rounded-full bg-[#E9C46A]/20 text-[#E9C46A] text-xs font-black border border-[#E9C46A]/30">
                {isAr ? 'نظام التحليل الذكي للتقدم' : 'Intelligent Progress Analytics'}
              </span>
              {isEducator && (
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-teal-200 text-xs font-bold">
                  {isAr ? 'منظور المعلم والمشرف الأكاديمي' : 'Educator Dossier Mode'}
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? 'متابعة الإتقان القرآني ومعدل الحفظ والمراجعة' : 'Quran Memorization & Proficiency Matrix'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
              {isAr 
                ? `لوحة ذكية متكاملة ترصد الآيات المحفوظة، الصفحات المراجعة، ومؤشرات ثبات الحفظ لـ (${isAr ? student.name : student.nameEn})`
                : `Comprehensive tracking of verses memorized, pages reviewed, and retention mastery for ${student.nameEn}`}
            </p>
          </div>
        </div>

        {/* Action Controls & Student Selector for Educators */}
        <div className="flex flex-wrap items-center gap-3">
          {isEducator && (
            <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/15">
              <span className="text-xs text-white/80 font-bold px-2 hidden sm:inline">
                {isAr ? 'الطالب:' : 'Student:'}
              </span>
              {studentList.map(st => (
                <button
                  key={st.id}
                  onClick={() => setSelectedTrackerStudentId(st.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    student.id === st.id
                      ? 'bg-[#2A9D8F] text-white shadow-xs'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <img src={st.avatar} alt={st.name} className="w-5 h-5 rounded-full object-cover border border-[#E9C46A]" />
                  <span>{isAr ? st.name.split(' ')[0] : st.nameEn.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLogRevisionModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#E9C46A] hover:bg-[#d8b356] text-[#0D3B2E] text-xs font-black flex items-center gap-2 shadow-xs transition-transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'رصد جلسة مراجعة' : 'Log Revision'}</span>
            </button>

            {isEducator && (
              <button
                onClick={() => {
                  setEditLevel(student.level || '');
                  setEditProficiencyTier(student.proficiencyLevel || 'intermediate');
                  setEditVersesCount(student.versesMemorizedCount || 964);
                  setEditMemorizedPages(student.memorizedPages || 62);
                  setEditJuzCompleted(student.juzCompleted || 3);
                  setEditRetentionScore(student.retentionScore || 94);
                  setEditTajweedScore(student.tajweedMasteryScore || 96);
                  setIsEditProficiencyModalOpen(true);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 border border-white/20 transition-colors"
                title={isAr ? 'تعديل تقييم المستوى الأكاديمي' : 'Edit Level Assessment'}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">{isAr ? 'تقييم المعلم' : 'Evaluate'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4 Primary Bento KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Verses Memorized */}
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {isAr ? 'الآيات المحفوظة' : 'Verses Memorized'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-slate-100 font-mono">
                {memorizedVerses}
              </span>
              <span className="text-xs text-slate-400">/ {totalQuranVerses} {isAr ? 'آية' : 'ayahs'}</span>
            </div>
            <p className="text-[11px] text-[#2A9D8F] font-bold mt-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {isAr ? `${percentVersesOfQuran}% من القرآن الكريم (${memorizedPages} صفحة)` : `${percentVersesOfQuran}% of Quran (${memorizedPages} pages)`}
            </p>
          </div>
          
          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
            <div className="h-2 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-l from-[#2A9D8F] to-[#0D3B2E] rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (memorizedVerses / totalQuranVerses) * 100 * 3)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
              <span>{completedJuz} {isAr ? 'أجزاء مكتملة' : 'Juz'}</span>
              <span>{student.targetGoal?.split(' ')[0] || 'الهدف'}</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Pages Reviewed & Revision Pace */}
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {isAr ? 'الصفحات المراجعة' : 'Pages Reviewed'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#264653]/10 text-[#264653] dark:text-[#E9C46A] flex items-center justify-center">
                <RefreshCw className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#264653] dark:text-[#E9C46A] font-mono">
                {reviewedThisMonth}
              </span>
              <span className="text-xs text-slate-400">{isAr ? 'صفحة هذا الشهر' : 'pages/mo'}</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1">
              {isAr ? `${reviewedThisWeek} صفحة خلال هذا الأسبوع (معدل 4.9 ص/يوم)` : `${reviewedThisWeek} pages this week (4.9 p/d)`}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
            <span className="text-slate-500 flex items-center gap-1">
              <Flame className="w-4 h-4 text-[#E9C46A] fill-current" />
              {student.streakDays} {isAr ? 'يوم مواظبة' : 'day streak'}
            </span>
            <span className="text-[#2A9D8F] bg-[#2A9D8F]/10 px-2 py-0.5 rounded-lg text-[11px]">
              {isAr ? 'الورد منتظم ✓' : 'On Track ✓'}
            </span>
          </div>
        </div>

        {/* KPI 3: Current Proficiency Level */}
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {isAr ? 'مستوى الإتقان والتجويد' : 'Proficiency Tier'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#E9C46A]/20 text-[#B8860B] dark:text-[#E9C46A] flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-slate-900 dark:text-slate-100">
                {student.level || (isAr ? 'المستوى الثالث' : 'Level 3')}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-gray-50 dark:bg-slate-800/80 p-2 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'ثبات الحفظ' : 'Hifz'}</span>
                <span className="text-sm font-bold text-[#2A9D8F] font-mono">{retentionPercentage}%</span>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/80 p-2 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'أحكام التجويد' : 'Tajweed'}</span>
                <span className="text-sm font-bold text-[#264653] dark:text-[#E9C46A] font-mono">{tajweedPercentage}%</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">{isAr ? 'الترقية للمستوى التالي:' : 'Next Level:'}</span>
            <span className="font-bold text-[#2A9D8F]">{isAr ? 'جاهز للاختبار 78%' : '78% Ready'}</span>
          </div>
        </div>

        {/* KPI 4: Intelligent Retention & Spaced Repetition Risk */}
        <div className="p-5 rounded-[1.75rem] bg-[#E9C46A]/10 dark:bg-amber-950/20 border border-[#E9C46A]/20 dark:border-amber-800/30 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-[#B8860B] dark:text-[#E9C46A] uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                {isAr ? 'التثبيت الذكي ومخاطر النسيان' : 'Decay Risk Alert'}
              </span>
            </div>
            
            <div className="space-y-1.5 mt-1">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                {isAr ? 'سور بحاجة لتكرار متباعد عاجل:' : 'Surahs overdue for revision:'}
              </span>
              {decayRiskSurahs.map(s => (
                <div key={s.surahNumber} className="flex items-center justify-between text-xs bg-white/60 dark:bg-slate-900/60 p-1.5 rounded-lg">
                  <span className="font-bold text-slate-900 dark:text-slate-100">سورة {s.surahName}</span>
                  <span className="text-[10px] text-amber-700 dark:text-amber-300 font-medium">
                    {isAr ? `منذ ${s.lastReviewedDaysAgo} يوماً` : `${s.lastReviewedDaysAgo}d ago`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#E9C46A]/20 flex items-center justify-between">
            <button
              onClick={() => {
                setRevSurahNum(decayRiskSurahs[0]?.surahNumber || 67);
                setIsLogRevisionModalOpen(true);
              }}
              className="text-[11px] font-bold text-[#B8860B] dark:text-[#E9C46A] hover:underline flex items-center gap-1"
            >
              <span>{isAr ? 'تثبيت ومراجعة الآن' : 'Review Overdue'}</span>
              <ChevronLeft className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>

      {/* Interactive 30-Juz Quran Completion Visual Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0D3B2E]/10 dark:bg-[#0D3B2E]/30 text-[#0D3B2E] dark:text-[#E9C46A] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
                {isAr ? 'خريطة الأجزاء القرآنية الثلاثين (30 Juz Interactive Matrix)' : '30 Juz Interactive Matrix'}
              </h2>
              <span className="text-xs text-slate-400">
                {isAr ? 'انقر على أي جزء لمعاينة تفاصيل السور، الصفحات المنجزة، ونسبة الإتقان' : 'Click on any Juz to inspect memorization details'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-full bg-[#0D3B2E]" />
              {isAr ? 'محفوظ ومتقن' : 'Mastered'}
            </span>
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-full bg-[#E9C46A]" />
              {isAr ? 'قيد الحفظ' : 'In Progress'}
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded-full bg-gray-200 dark:bg-slate-700" />
              {isAr ? 'مجدول لاحقاً' : 'Queued'}
            </span>
          </div>
        </div>

        {/* 30 Juz Visual Cells Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 lg:grid-cols-15 gap-2 pt-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map(juzNum => {
            let status: 'completed' | 'in_progress' | 'queued' = 'queued';
            let percent = 0;

            if (juzNum >= 28) {
              status = 'completed';
              percent = 100;
            } else if (juzNum === 1) {
              status = 'in_progress';
              percent = 45;
            }

            return (
              <button
                key={juzNum}
                onClick={() => setSelectedJuzModal(juzNum)}
                className={`p-3 rounded-2xl border text-center transition-all group relative ${
                  status === 'completed'
                    ? 'bg-[#0D3B2E] text-white border-[#0D3B2E] hover:scale-105 shadow-xs'
                    : status === 'in_progress'
                    ? 'bg-[#E9C46A]/20 dark:bg-amber-950/30 border-[#E9C46A] text-slate-900 dark:text-slate-100 hover:scale-105'
                    : 'bg-gray-50 dark:bg-slate-800/50 border-gray-100 dark:border-slate-800 text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-[10px] block opacity-70 mb-0.5">
                  {isAr ? 'الجزء' : 'Juz'}
                </span>
                <span className="text-base font-black font-mono block leading-none">
                  {juzNum}
                </span>
                <span className="text-[9px] font-bold mt-1 block opacity-90">
                  {percent}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Surahs Mastery Roster (8 cols) & Competency Matrix + Recent Logs (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Surahs Mastery Table & Spaced Repetition (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
            
            {/* Header & Filter Search Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#2A9D8F]" />
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                  {isAr ? 'سجل إتقان السور ومتابعة الآيات' : 'Surah Mastery & Verse Logs'}
                </h3>
              </div>

              {/* Search Bar */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isAr ? 'ابحث باسم السورة...' : 'Search surah...'}
                    className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-1.5 px-9 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F] w-44 sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', labelAr: 'جميع السور', labelEn: 'All' },
                { key: 'completed', labelAr: 'متقنة ومحفوظة ✓', labelEn: 'Completed' },
                { key: 'in_progress', labelAr: 'قيد الحفظ والتسميع', labelEn: 'In Progress' },
                { key: 'review_needed', labelAr: 'تتطلب مراجعة وتثبيت', labelEn: 'Review Needed' }
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setStatusFilter(f.key as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    statusFilter === f.key
                      ? 'bg-[#264653] text-white shadow-xs'
                      : 'bg-gray-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-gray-100'
                  }`}
                >
                  {isAr ? f.labelAr : f.labelEn}
                </button>
              ))}
            </div>

            {/* Surahs List Table */}
            <div className="space-y-3 pt-2 max-h-[520px] overflow-y-auto pr-1">
              {filteredSurahs.map(item => (
                <div
                  key={item.surahNumber}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#2A9D8F]/50 transition-colors"
                >
                  {/* Surah Details */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 flex items-center justify-center font-bold text-sm font-mono text-[#0D3B2E] dark:text-[#E9C46A] shadow-xs">
                      {item.surahNumber}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          {isAr ? `سورة ${item.surahName}` : `Surah ${item.surahNameEn}`}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'completed'
                            ? 'bg-[#0D3B2E]/10 text-[#0D3B2E] dark:bg-emerald-950 dark:text-emerald-300'
                            : item.status === 'in_progress'
                            ? 'bg-[#E9C46A]/20 text-[#B8860B] dark:text-[#E9C46A]'
                            : item.status === 'review_needed'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-gray-100 text-slate-500'
                        }`}>
                          {item.status === 'completed' ? (isAr ? 'متقنة ✓' : 'Mastered') :
                           item.status === 'in_progress' ? (isAr ? 'قيد الحفظ' : 'In Progress') :
                           item.status === 'review_needed' ? (isAr ? 'يحتاج تثبيت' : 'Review Needed') :
                           (isAr ? 'غير مبدوءة' : 'Not Started')}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400">
                        {item.memorizedAyahs} / {item.totalAyahs} {isAr ? 'آية محفوظة' : 'ayahs'} • {isAr ? `آخر مراجعة: منذ ${item.lastReviewedDaysAgo} أيام` : `Reviewed ${item.lastReviewedDaysAgo}d ago`}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar & Actions */}
                  <div className="flex items-center gap-4">
                    <div className="w-28 space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-slate-400">{isAr ? 'الإتقان' : 'Score'}</span>
                        <span className="font-bold text-[#2A9D8F]">{item.retentionRate}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#2A9D8F] rounded-full" 
                          style={{ width: `${item.retentionRate}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setRevSurahNum(item.surahNumber);
                        setIsLogRevisionModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 text-xs font-bold text-[#0D3B2E] dark:text-slate-100 shrink-0"
                    >
                      {isAr ? 'رصد مراجعة' : 'Log'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right Column: Proficiency Competency Matrix & Recent Logs (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Competency Radar Breakdown Box */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#2A9D8F]" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'مصفوفة معايير الكفاءة' : 'Competency Matrix'}
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-[#2A9D8F]/10 text-[#2A9D8F] text-[10px] font-mono font-bold">
                Level 3 (Silver)
              </span>
            </div>

            <div className="space-y-3 text-xs">
              
              {/* Metric 1 */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{isAr ? '1. دقة الحفظ وسرعة الاستحضار' : 'Hifz Accuracy'}</span>
                  <span className="text-[#2A9D8F] font-mono">95%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2A9D8F] rounded-full w-[95%]" />
                </div>
              </div>

              {/* Metric 2 */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{isAr ? '2. مخارج الحروف وأحكام التجويد' : 'Tajweed Mastery'}</span>
                  <span className="text-[#264653] dark:text-[#E9C46A] font-mono">97%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#264653] dark:bg-[#E9C46A] rounded-full w-[97%]" />
                </div>
              </div>

              {/* Metric 3 */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{isAr ? '3. الوقف والابتداء والتدبر' : 'Waqf & Meaning'}</span>
                  <span className="text-[#B8860B] dark:text-[#E9C46A] font-mono">91%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#E9C46A] rounded-full w-[91%]" />
                </div>
              </div>

              {/* Metric 4 */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{isAr ? '4. حسن الترتيل والمواظبة' : 'Fluency & Streak'}</span>
                  <span className="text-[#0D3B2E] dark:text-emerald-400 font-mono">94%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0D3B2E] dark:bg-emerald-400 rounded-full w-[94%]" />
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/80 text-[11px] text-slate-500 space-y-1 border border-gray-100 dark:border-slate-700/80">
              <span className="font-bold text-slate-700 dark:text-slate-200 block">
                {isAr ? 'متطلبات الترقية للمستوى الذهبي:' : 'Next Level Requirements:'}
              </span>
              <p>• {isAr ? 'إتمام اختبار جزء قد سمع بنسبة ≥ 95%' : 'Complete Juz 28 oral exam ≥ 95%'}</p>
              <p>• {isAr ? 'مواظبة 25 يوماً متتالية على الورد' : 'Achieve 25 consecutive streak days'}</p>
            </div>
          </div>

          {/* Recent Revision Log Entries */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#264653] dark:text-[#E9C46A]" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'سجل المراجعات الأخيرة' : 'Recent Revision Logs'}
                </h3>
              </div>
              <button
                onClick={() => setIsLogRevisionModalOpen(true)}
                className="text-[11px] font-bold text-[#2A9D8F] hover:underline"
              >
                {isAr ? '+ رصد جديد' : '+ Add'}
              </button>
            </div>

            <div className="space-y-2.5">
              {studentRevisionLogs.slice(0, 4).map(log => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-700/80 flex items-center justify-between text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      سورة {log.surahName} ({log.pagesCount} {isAr ? 'صفحات' : 'p'})
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {log.date} • {log.type === 'teacher_halqa' ? (isAr ? 'حلقة مباشرة' : 'Halqa') : (isAr ? 'مراجعة ذاتية' : 'Self')}
                    </span>
                  </div>
                  <div className="text-right rtl:text-left font-mono font-bold text-[#2A9D8F]">
                    {log.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Modal: Log Revision Session */}
      {isLogRevisionModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] max-w-md w-full p-6 sm:p-8 border border-gray-200 dark:border-slate-800 shadow-2xl space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center font-bold">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                    {isAr ? 'رصد جلسة مراجعة وإتقان' : 'Log Revision Session'}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {student.name}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsLogRevisionModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRevisionLog} className="space-y-4 text-xs">
              
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'السورة القرآنية المراجعة:' : 'Reviewed Surah:'}
                </label>
                <select
                  value={revSurahNum}
                  onChange={(e) => setRevSurahNum(Number(e.target.value))}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                >
                  {SURAHS_LIST.map(s => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {s.name} ({s.numberOfAyahs} آية)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'عدد الصفحات:' : 'Pages Count:'}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="50"
                    value={revPagesCount}
                    onChange={(e) => setRevPagesCount(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'درجة الإتقان (0-100%):' : 'Score (0-100%):'}
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="100"
                    value={revScore}
                    onChange={(e) => setRevScore(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'نوع الجلسة:' : 'Session Type:'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'teacher_halqa', labelAr: 'حلقة المقرئ', labelEn: 'Halqa' },
                    { key: 'self_revision', labelAr: 'مراجعة ذاتية', labelEn: 'Self' },
                    { key: 'exam', labelAr: 'اختبار دوري', labelEn: 'Exam' }
                  ].map(t => (
                    <button
                      type="button"
                      key={t.key}
                      onClick={() => setRevType(t.key as any)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        revType === t.key
                          ? 'bg-[#2A9D8F] text-white border-[#2A9D8F]'
                          : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isAr ? t.labelAr : t.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'ملاحظات المعلم / التوجيه:' : 'Notes:'}
                </label>
                <textarea
                  rows={2}
                  value={revNotes}
                  onChange={(e) => setRevNotes(e.target.value)}
                  placeholder={isAr ? 'مثال: نطق سليم لمخارج الحروف مع ضبط الغنن...' : 'Enter feedback note...'}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#0D3B2E] hover:bg-[#092b22] text-white font-bold text-xs shadow-xs"
                >
                  {isAr ? 'حفظ وتحديث مؤشرات التقدم' : 'Save & Update Progress'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogRevisionModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Modal: Educator Level & Proficiency Adjustment */}
      {isEditProficiencyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] max-w-lg w-full p-6 sm:p-8 border border-gray-200 dark:border-slate-800 shadow-2xl space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E9C46A]/20 text-[#0D3B2E] dark:text-[#E9C46A] flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                    {isAr ? 'لوحة تقييم وترقية المستوى الأكاديمي' : 'Academic Evaluation & Promotion'}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {student.name}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsEditProficiencyModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProficiencyUpdate} className="space-y-4 text-xs">
              
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'المستوى الحالي للطالب:' : 'Current Level Label:'}
                </label>
                <input
                  type="text"
                  value={editLevel}
                  onChange={(e) => setEditLevel(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'الآيات المحفوظة:' : 'Memorized Verses:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={6236}
                    value={editVersesCount}
                    onChange={(e) => setEditVersesCount(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'الصفحات المحفوظة:' : 'Memorized Pages:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={604}
                    value={editMemorizedPages}
                    onChange={(e) => setEditMemorizedPages(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'درجة ثبات الحفظ (%):' : 'Retention Score (%):'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={100}
                    value={editRetentionScore}
                    onChange={(e) => setEditRetentionScore(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {isAr ? 'درجة إتقان التجويد (%):' : 'Tajweed Score (%):'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={100}
                    value={editTajweedScore}
                    onChange={(e) => setEditTajweedScore(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#0D3B2E] hover:bg-[#092b22] text-white font-bold text-xs shadow-xs"
                >
                  {isAr ? 'اعتماد التقييم وترقية الطالب' : 'Confirm Evaluation'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditProficiencyModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Modal: Juz Inspection Detail */}
      {selectedJuzModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] max-w-sm w-full p-6 border border-gray-200 dark:border-slate-800 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                {isAr ? `تفاصيل الجزء (${selectedJuzModal})` : `Juz ${selectedJuzModal} Details`}
              </h3>
              <button onClick={() => setSelectedJuzModal(null)} className="text-slate-400 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl">
                <span className="text-slate-500">{isAr ? 'حالة الحفظ:' : 'Status:'}</span>
                <span className="font-bold text-[#2A9D8F]">
                  {selectedJuzModal >= 28 ? (isAr ? 'محفوظ ومتقن 100%' : '100% Mastered') : (isAr ? 'مجدول ضمن الخطة' : 'Scheduled in Plan')}
                </span>
              </div>
              <div className="flex justify-between p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl">
                <span className="text-slate-500">{isAr ? 'عدد الصفحات:' : 'Pages:'}</span>
                <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">20 {isAr ? 'صفحة' : 'pages'}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl">
                <span className="text-slate-500">{isAr ? 'درجة التثبيت:' : 'Retention:'}</span>
                <span className="font-bold text-[#E9C46A] font-mono">
                  {selectedJuzModal >= 28 ? '96%' : '0%'}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedJuzModal(null);
                setActiveTab('mushaf');
              }}
              className="w-full py-2.5 rounded-xl bg-[#2A9D8F] text-white text-xs font-bold"
            >
              {isAr ? 'فتح الجزء في المصحف التفاعلي' : 'Open in Mushaf'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
