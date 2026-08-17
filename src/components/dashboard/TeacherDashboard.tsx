import React, { useState } from 'react';
import { 
  Users, 
  Video, 
  Award, 
  Calendar, 
  Clock, 
  BookOpen, 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Search, 
  FileText,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HalqaSession } from '../../types';

export const TeacherDashboard: React.FC = () => {
  const { 
    currentUser, 
    users, 
    sessions, 
    startLiveSession, 
    setActiveTab, 
    setSelectedTrackerStudentId,
    language,
    addPointsToUser,
    triggerConfetti 
  } = useApp();

  const isAr = language === 'ar';
  const students = users.filter(u => u.role === 'student');

  const [searchStudent, setSearchStudent] = useState('');
  const [selectedStudentForHomework, setSelectedStudentForHomework] = useState<string | null>(null);
  const [homeworkSurah, setHomeworkSurah] = useState('سورة الملك');
  const [homeworkAyahs, setHomeworkAyahs] = useState('الآيات 1 - 15');

  const filteredStudents = students.filter(s => 
    s.name.includes(searchStudent) || s.nameEn.toLowerCase().includes(searchStudent.toLowerCase())
  );

  const teacherSessions = sessions.filter(s => s.teacherId === currentUser.id || s.teacherId === 'teacher_1');

  const handleAssignHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudentForHomework) {
      addPointsToUser(selectedStudentForHomework, 15, `تعيين ورد دراسي جديد: ${homeworkSurah}`);
      triggerConfetti();
      setSelectedStudentForHomework(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Teacher Banner in Bento Style */}
      <div className="bg-[#0D3B2E] rounded-[2rem] p-6 sm:p-8 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 left-0 w-48 h-48 bg-[#2A9D8F]/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center gap-4">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#E9C46A] shadow-md"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E9C46A]/20 text-[#E9C46A] text-xs font-black">
                {isAr ? 'لوحة تحكم المعلم والمقرئ' : 'Teacher Portal'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? currentUser.name : currentUser.nameEn}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/80 mt-1">
              {currentUser.level} • {students.length} {isAr ? 'طلاب مسجلين بالحلقة' : 'Students Enrolled'}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <button
            onClick={() => {
              if (sessions.length > 0) {
                startLiveSession(sessions[0].id);
                setActiveTab('live_session');
              }
            }}
            className="px-5 py-2.5 rounded-xl bg-[#2A9D8F] hover:bg-[#21867a] text-white text-xs font-extrabold flex items-center gap-2 shadow-sm transition-transform active:scale-95"
          >
            <Video className="w-4 h-4 fill-current" />
            <span>{isAr ? 'فتح الغرفة التفاعلية المباشرة' : 'Start Live Halqa'}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row - Bento Style */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'إجمالي الطلاب' : 'Total Students'}</span>
          <span className="text-3xl font-black text-slate-800 dark:text-slate-100 font-mono">{students.length}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'متوسط الحضور' : 'Attendance Rate'}</span>
          <span className="text-3xl font-black text-[#2A9D8F] font-mono">98%</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'جلسات اليوم' : 'Today\'s Sessions'}</span>
          <span className="text-3xl font-black text-[#264653] dark:text-teal-300 font-mono">{teacherSessions.length}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-[#E9C46A]/10 dark:bg-amber-950/20 border border-[#E9C46A]/20 dark:border-amber-800/30 shadow-xs">
          <span className="text-xs text-[#B8860B] dark:text-[#E9C46A] font-bold block mb-1">{isAr ? 'صفحات محفوظة هذا الشهر' : 'Pages Memorized'}</span>
          <span className="text-3xl font-black text-[#B8860B] dark:text-[#E9C46A] font-mono">148</span>
        </div>
      </div>

      {/* Student Roster & Live Halqas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Student Roster (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
                  {isAr ? 'قائمة طلاب الحلقة ومتابعة الحفظ' : 'Halqa Students Roster'}
                </h2>
                <span className="text-xs text-slate-400">
                  {isAr ? 'متابعة مباشرة لمستويات الطلاب ودرجات التسميع' : 'Live progress tracker'}
                </span>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-56">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-3 rtl:left-auto left-3 top-2.5" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder={isAr ? 'بحث عن طالب...' : 'Search student...'}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-9 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                />
              </div>
            </div>

            {/* Students Table / Bento Cards */}
            <div className="space-y-3">
              {filteredStudents.map(st => (
                <div
                  key={st.id}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#2A9D8F]/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={st.avatar} 
                      alt={st.name} 
                      className="w-12 h-12 rounded-xl object-cover border-2 border-[#E9C46A]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          {isAr ? st.name : st.nameEn}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] text-[10px] font-extrabold">
                          {st.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {st.targetGoal} • {st.memorizedPages} {isAr ? 'صفحة' : 'pages'} • {st.streakDays} {isAr ? 'يوم متتالي' : 'streak'}
                      </p>
                    </div>
                  </div>

                  {/* Actions for this student */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedTrackerStudentId(st.id);
                        setActiveTab('progress');
                      }}
                      className="px-3 py-1.5 rounded-xl border border-[#2A9D8F]/30 bg-[#2A9D8F]/10 hover:bg-[#2A9D8F]/20 text-[#2A9D8F] text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تتبع الإتقان' : 'Track'}</span>
                    </button>

                    <button
                      onClick={() => setSelectedStudentForHomework(st.id)}
                      className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                    >
                      {isAr ? 'تعيين ورد' : 'Assign'}
                    </button>

                    <button
                      onClick={() => {
                        const targetSess = sessions.find(s => s.studentId === st.id) || sessions[0];
                        startLiveSession(targetSess.id);
                        setActiveTab('live_session');
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#2A9D8F] hover:bg-[#21867a] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>{isAr ? 'بدء تسميع مباشر' : 'Start Recitation'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Halqas & Schedule (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-gray-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {isAr ? 'جدول جلسات التسميع اليوم' : 'Today\'s Halqa Sessions'}
              </h3>
              <span className="text-xs font-mono text-[#2A9D8F] font-bold">{teacherSessions.length} {isAr ? 'جلسات' : 'sessions'}</span>
            </div>

            <div className="space-y-3">
              {teacherSessions.map(sess => (
                <div 
                  key={sess.id}
                  className="p-3.5 rounded-2xl bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {sess.studentName}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sess.status === 'live' ? 'bg-rose-500 text-white animate-pulse' :
                      sess.status === 'completed' ? 'bg-[#2A9D8F]/10 text-[#2A9D8F]' :
                      'bg-gray-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      {sess.status === 'live' ? 'جارية الآن' : sess.status === 'completed' ? 'مكتملة' : 'قادمة'}
                    </span>
                  </div>

                  <div className="text-slate-500">
                    سورة {sess.surahName} ({sess.startAyah} - {sess.endAyah}) • {sess.scheduledTime}
                  </div>

                  <button
                    onClick={() => {
                      startLiveSession(sess.id);
                      setActiveTab('live_session');
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#2A9D8F] hover:bg-[#21867a] text-white font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{sess.status === 'completed' ? 'معاينة التقييم' : 'دخول الجلسة'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Assign Homework Modal */}
      {selectedStudentForHomework && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {isAr ? 'تعيين ورد وواجب دراسي جديد' : 'Assign Study Task'}
            </h3>

            <form onSubmit={handleAssignHomework} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'السورة المطلوبة:' : 'Surah:'}
                </label>
                <input
                  type="text"
                  value={homeworkSurah}
                  onChange={(e) => setHomeworkSurah(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'نطاق الآيات:' : 'Ayahs range:'}
                </label>
                <input
                  type="text"
                  value={homeworkAyahs}
                  onChange={(e) => setHomeworkAyahs(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedStudentForHomework(null)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  {isAr ? 'إرسال للطالب' : 'Assign'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
