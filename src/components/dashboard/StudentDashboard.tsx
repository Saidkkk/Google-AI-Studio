import React from 'react';
import { 
  Flame, 
  Sparkles, 
  BookOpen, 
  Video, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  Mic, 
  FileText,
  Star,
  Check,
  Search,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SURAHS_LIST } from '../../data/quranData';

export const StudentDashboard: React.FC = () => {
  const { 
    currentUser, 
    sessions, 
    plans, 
    toggleWeeklyDayTask, 
    startLiveSession, 
    setActiveTab, 
    language,
    badges,
    setSelectedReportForPrint,
    reports
  } = useApp();

  const isAr = language === 'ar';

  const upcomingSession = sessions.find(s => s.status === 'live' || s.status === 'upcoming');
  const pastSessions = sessions.filter(s => s.status === 'completed');
  const activePlan = plans[0];
  const unlockedBadges = badges.filter(b => b.isUnlocked);
  const latestReport = reports[0];

  const currentSurahObj = SURAHS_LIST.find(s => s.number === currentUser.currentSurah) || SURAHS_LIST[1];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Quick Action Top Bento Row: Search Bar & Live Action Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-slate-800 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E9C46A] border-2 border-[#D4A373] flex items-center justify-center font-bold text-[#0D3B2E] text-sm shrink-0">
            {currentUser.name.charAt(0)}
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{currentUser.name}</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase">{currentUser.level} • {currentUser.targetGoal}</p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center">
          <button
            onClick={() => setActiveTab('mushaf')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 rounded-xl px-3.5 py-2 text-xs font-bold border border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>{isAr ? 'فتح المصحف للورد' : 'Open Mushaf'}</span>
          </button>

          {upcomingSession ? (
            <button 
              onClick={() => {
                startLiveSession(upcomingSession.id);
                setActiveTab('live_session');
              }}
              className="flex-1 sm:flex-none bg-[#2A9D8F] hover:bg-[#21867a] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{isAr ? 'دخول الحلقة المباشرة' : 'Join Live Halqa'}</span>
            </button>
          ) : (
            <button 
              onClick={() => setActiveTab('plans')}
              className="flex-1 sm:flex-none bg-[#264653] hover:bg-[#1f3741] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E9C46A]" />
              <span>{isAr ? 'بدء خطة جديدة' : 'New Plan'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Bento Grid: Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Bento Cell 1: Main Progress (Col 8) */}
        <div className="col-span-12 lg:col-span-8 bg-white dark:bg-slate-900 rounded-[2rem] p-6 sm:p-7 border border-gray-100 dark:border-slate-800 shadow-xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-36 h-36 bg-[#2A9D8F]/5 rounded-br-full pointer-events-none -z-0" />
          
          <div className="relative z-10 space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2A9D8F] block mb-1">
                  {isAr ? 'مسار الإتقان القرآني' : 'Quran Mastery Track'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                  {isAr ? 'متابعة الحفظ الحالي والتقدم' : 'Current Memorization Progress'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-[#E9C46A]/20 text-[#B8860B] dark:text-[#E9C46A] rounded-full text-xs font-black border border-[#E9C46A]/30">
                  {isAr ? `سورة ${currentSurahObj.name}` : `Surah ${currentSurahObj.englishName}`}
                </span>
                <button
                  onClick={() => setActiveTab('progress')}
                  className="px-3 py-1 bg-[#2A9D8F]/10 hover:bg-[#2A9D8F]/20 text-[#2A9D8F] rounded-full text-xs font-bold flex items-center gap-1 border border-[#2A9D8F]/20 transition-all"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{isAr ? 'التتبع الذكي' : 'Analytics'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span>{isAr ? 'التقدم في الجزء الحالي' : 'Current Juz Progress'}</span>
                  <span className="text-[#2A9D8F]">74%</span>
                </div>
                <div className="w-full h-3.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                  <div className="w-[74%] h-full bg-gradient-to-l from-[#2A9D8F] to-[#264653] rounded-full transition-all duration-500" />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-medium pt-1">
                  <span>{isAr ? 'بداية الحزب' : 'Start of Hizb'}</span>
                  <span>{isAr ? '74% من الحزب الثالث' : '74% completed'}</span>
                  <span>{isAr ? 'نهاية الحزب' : 'End of Hizb'}</span>
                </div>
              </div>

              <div className="text-left rtl:text-left shrink-0 pl-2">
                <p className="text-4xl sm:text-5xl font-black text-[#264653] dark:text-teal-300 leading-none">
                  {currentUser.memorizedPages * 15}
                </p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                  {isAr ? 'آية محفوظة ومتقنة' : 'Ayahs Memorized'}
                </p>
              </div>
            </div>

            {/* 3 Sub-Pills in Bento style */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-100 dark:border-slate-700/80">
                <p className="text-[10px] text-slate-400 font-bold mb-1">{isAr ? 'آخر مراجعة' : 'Last Revision'}</p>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">{isAr ? 'أمس - 04:30 م' : 'Yesterday 4:30 PM'}</p>
              </div>
              <div className="p-3.5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-100 dark:border-slate-700/80">
                <p className="text-[10px] text-slate-400 font-bold mb-1">{isAr ? 'المستوى الحالي' : 'Current Level'}</p>
                <p className="text-xs sm:text-sm font-bold text-[#2A9D8F]">{currentUser.level}</p>
              </div>
              <div className="p-3.5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-100 dark:border-slate-700/80">
                <p className="text-[10px] text-slate-400 font-bold mb-1">{isAr ? 'الموعد القادم' : 'Next Halqa'}</p>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                  {upcomingSession ? upcomingSession.scheduledTime : (isAr ? 'غداً - 06:00 م' : 'Tomorrow')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Cell 2: Badges & Rewards (Col 4 - Signature Dark Teal Bento) */}
        <div className="col-span-12 lg:col-span-4 bg-[#264653] rounded-[2rem] p-6 text-white flex flex-col justify-between shadow-md space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold text-[#E9C46A] uppercase tracking-wider block">
                {isAr ? 'نظام التحفيز' : 'Achievements'}
              </span>
              <h3 className="text-base sm:text-lg font-bold">
                {isAr ? 'الأوسمة والمكافآت' : 'Badges & Rewards'}
              </h3>
            </div>
            <span className="text-xl">✨</span>
          </div>

          {/* Badge icons row */}
          <div>
            <p className="text-[11px] text-white/70 mb-2.5">
              {isAr ? 'أحدث الأوسمة التي حصلت عليها:' : 'Recently earned badges:'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 text-lg hover:scale-105 transition-transform cursor-pointer" title={isAr ? 'شعلة المواظبة اليومية' : 'Daily Streak'}>
                🔥
              </div>
              <div className="w-12 h-12 bg-[#E9C46A] rounded-2xl flex items-center justify-center shadow-lg text-[#0D3B2E] font-bold text-lg hover:scale-105 transition-transform cursor-pointer" title={isAr ? 'وسام التميز والتفوق' : 'Excellence'}>
                ⭐
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 text-lg hover:scale-105 transition-transform cursor-pointer" title={isAr ? 'إتقان سورة الفاتحة' : 'Al-Fatiha Mastery'}>
                🤝
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 text-lg opacity-40" title={isAr ? 'وسام خاتم القرآن (مغلق)' : 'Locked'}>
                🔒
              </div>
            </div>
          </div>

          {/* Points accumulation container */}
          <div className="bg-white/10 p-4 rounded-2xl border border-white/5 space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-xs text-white/70">{isAr ? 'النقاط المجمعة' : 'Accumulated Points'}</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E9C46A]/20 text-[#E9C46A] font-bold">
                {currentUser.streakDays} {isAr ? 'أيام متتالية' : 'Days'}
              </span>
            </div>
            <p className="text-2xl font-black">
              {currentUser.points} <span className="text-xs font-bold text-[#E9C46A]">{isAr ? 'نقطة إتقان' : 'pts'}</span>
            </p>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-[#E9C46A] rounded-full" />
            </div>
          </div>
        </div>

      </div>

      {/* Main Bento Grid: Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Bento Cell 3: Parent Report & Performance Meter (Col 3) */}
        <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {isAr ? 'تقرير ولي الأمر' : 'Parent Report'}
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>

            <div className="flex flex-col items-center justify-center text-center py-2">
              <div className="w-24 h-24 border-[6px] border-gray-100 dark:border-slate-800 border-t-[#2A9D8F] border-r-[#2A9D8F] rounded-full flex flex-col items-center justify-center mb-3">
                <span className="text-xl font-black text-slate-800 dark:text-slate-100">96%</span>
                <span className="text-[9px] text-slate-400 font-bold">{isAr ? 'إتقان' : 'Mastery'}</span>
              </div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'تقييم الأداء العام' : 'Overall Performance'}
              </p>
              <p className="text-[10px] text-slate-400 mt-1">
                {isAr ? 'تحسن بنسبة 4% عن الشهر الماضي' : '+4% vs last month'}
              </p>
            </div>
          </div>

          <button 
            onClick={() => {
              if (latestReport) {
                setSelectedReportForPrint(latestReport);
              }
              setActiveTab('reports');
            }}
            className="w-full mt-4 py-2.5 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>{isAr ? 'معاينة الشهادة PDF' : 'Export PDF'}</span>
          </button>
        </div>

        {/* Bento Cell 4: Schedule of Halqas (Col 5 - Warm Gold Bento Cell) */}
        <div className="col-span-12 md:col-span-6 lg:col-span-5 bg-[#E9C46A]/10 dark:bg-amber-950/20 rounded-[2rem] p-6 border border-[#E9C46A]/20 dark:border-amber-800/30 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {isAr ? 'جدول الحلقات القادمة' : 'Upcoming Halqa Schedule'}
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[#E9C46A]/30 text-[#B8860B] dark:text-[#E9C46A] text-[10px] font-extrabold">
                {sessions.length} {isAr ? 'حلقات' : 'Sessions'}
              </span>
            </div>

            <div className="space-y-2.5">
              {sessions.slice(0, 2).map((sess, idx) => (
                <div 
                  key={sess.id}
                  onClick={() => {
                    startLiveSession(sess.id);
                    setActiveTab('live_session');
                  }}
                  className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-2xs border border-gray-100 dark:border-slate-800 cursor-pointer hover:scale-[1.01] transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      idx === 0 
                        ? 'bg-[#2A9D8F]/10 text-[#2A9D8F]' 
                        : 'bg-[#E9C46A]/20 text-[#B8860B] dark:text-[#E9C46A]'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {sess.halqaTitle}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {isAr ? 'الشيخ: ' : 'Sheikh: '} {sess.teacherName}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] font-bold bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg text-slate-700 dark:text-slate-300">
                    {sess.scheduledTime}
                  </p>
                </div>
              ))}

              <div className="flex items-center justify-between p-3 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-dashed border-gray-300 dark:border-slate-700">
                <p className="text-[11px] text-slate-500 dark:text-slate-400 w-full text-center italic">
                  {isAr ? 'لا توجد حلقات أخرى مجدولة لليوم' : 'No more sessions scheduled today'}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <button
              onClick={() => setActiveTab('live_session')}
              className="w-full py-2 bg-[#2A9D8F] hover:bg-[#21867a] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-2xs"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{isAr ? 'الانتقال إلى قاعة الحلقات' : 'Go to Live Hall'}</span>
            </button>
          </div>
        </div>

        {/* Bento Cell 5: Study Statistics Bar Chart (Col 4) */}
        <div className="col-span-12 lg:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {isAr ? 'إحصائيات المذاكرة الأسبوعية' : 'Weekly Study Activity'}
            </h3>
            <span className="text-[10px] text-slate-400 font-bold">{isAr ? 'آخر 7 أيام' : 'Last 7 days'}</span>
          </div>

          <div className="flex flex-1 items-end justify-between gap-2 h-32 pt-4 px-1">
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#264653] rounded-t-xl transition-all duration-300 hover:opacity-80" style={{ height: '40%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#264653] rounded-t-xl transition-all duration-300 hover:opacity-80" style={{ height: '60%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#2A9D8F] rounded-t-xl transition-all duration-300 hover:opacity-80 shadow-xs" style={{ height: '90%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#264653] rounded-t-xl transition-all duration-300 hover:opacity-80" style={{ height: '30%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#264653] rounded-t-xl transition-all duration-300 hover:opacity-80" style={{ height: '75%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#264653] rounded-t-xl transition-all duration-300 hover:opacity-80" style={{ height: '55%' }} />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-[#E9C46A] rounded-t-xl transition-all duration-300 hover:opacity-80 shadow-xs" style={{ height: '85%' }} />
            </div>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase pt-2 border-t border-gray-100 dark:border-slate-800">
            <span>{isAr ? 'سبت' : 'Sat'}</span>
            <span>{isAr ? 'أحد' : 'Sun'}</span>
            <span>{isAr ? 'اثنين' : 'Mon'}</span>
            <span>{isAr ? 'ثلث' : 'Tue'}</span>
            <span>{isAr ? 'ربع' : 'Wed'}</span>
            <span>{isAr ? 'خميس' : 'Thu'}</span>
            <span className="text-[#2A9D8F]">{isAr ? 'جمعة' : 'Fri'}</span>
          </div>
        </div>

      </div>

      {/* Main Bento Grid: Row 3 - Daily Wird & Assigned Tasks Full Width */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 sm:p-7 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
                {isAr ? 'مهام الورد الأسبوعي وجدول التحفيظ' : 'Weekly Memorization Tasks'}
              </h2>
              <span className="text-xs text-slate-400">
                {isAr ? 'إنجاز ورد اليوم يمنحك +30 نقطة ويحافظ على شعلة المواظبة 🔥' : 'Complete daily tasks for points.'}
              </span>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] text-xs font-extrabold w-fit">
            {activePlan ? activePlan.title : 'خطة جزء تبارك'}
          </span>
        </div>

        {/* Weekly Tasks Bento items */}
        {activePlan && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activePlan.weeklySchedule.map((task, idx) => (
              <div
                key={idx}
                onClick={() => toggleWeeklyDayTask(activePlan.id, idx)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                  task.completed
                    ? 'bg-[#2A9D8F]/10 border-[#2A9D8F]/40 text-[#0D3B2E] dark:text-[#2A9D8F]'
                    : 'bg-gray-50 dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 hover:border-[#2A9D8F]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-800 dark:text-slate-100">
                    {task.dayAr}
                  </span>
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-[#2A9D8F] text-white' : 'border-2 border-slate-300 dark:border-slate-600'
                  }`}>
                    {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {task.targetSurah}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {task.taskType === 'hifz' ? 'حفظ جديد' : task.taskType === 'revision' ? 'مراجعة قريبة' : 'تثبيت وتلاوة'} • {task.targetAyahs}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] font-bold">
                  <span className="text-[#B8860B] dark:text-[#E9C46A]">
                    {task.completed ? '✓ منجز' : '+30 نقطة'}
                  </span>
                  <span className="text-slate-400 font-mono">
                    {task.completed ? '100%' : '0%'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => setActiveTab('plans')}
            className="text-xs font-bold text-[#2A9D8F] hover:underline flex items-center gap-1"
          >
            <span>{isAr ? 'تعديل أو بناء خطة مخصصة جديدة' : 'Custom Plan Builder'}</span>
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
