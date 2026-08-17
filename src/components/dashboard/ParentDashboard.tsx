import React, { useState } from 'react';
import { 
  Users, 
  Award, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  Printer, 
  MessageSquare, 
  Send, 
  Sparkles, 
  Clock, 
  BookOpen, 
  AlertCircle,
  Download,
  Flame
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PeriodicReport } from '../../types';

export const ParentDashboard: React.FC = () => {
  const { 
    currentUser, 
    users, 
    reports, 
    signParentReport, 
    setSelectedReportForPrint, 
    setActiveTab, 
    language,
    addPointsToUser,
    triggerConfetti 
  } = useApp();

  const isAr = language === 'ar';

  const children = users.filter(u => currentUser.parentOf?.includes(u.id));
  const [selectedChildId, setSelectedChildId] = useState<string>(children[0]?.id || 'student_1');
  const selectedChild = users.find(u => u.id === selectedChildId) || children[0] || users[0];

  const childReports = reports.filter(r => r.studentId === selectedChild.id);
  const latestReport = childReports[0];

  const [parentFeedbackNote, setParentFeedbackNote] = useState<string>('');
  const [customRewardAmount, setCustomRewardAmount] = useState<number>(50);
  const [customRewardTitle, setCustomRewardTitle] = useState<string>('مكافأة تشجيعية من الوالد للالتزام بالورد');

  const handleGrantReward = (e: React.FormEvent) => {
    e.preventDefault();
    addPointsToUser(selectedChild.id, customRewardAmount, customRewardTitle);
    triggerConfetti();
  };

  const handleSignReport = () => {
    if (latestReport) {
      signParentReport(latestReport.id, parentFeedbackNote || 'تم الاطلاع والحمد لله على توفيقه لابننا.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Parent Welcome Banner in Bento Style */}
      <div className="bg-[#0D3B2E] rounded-[2rem] p-6 sm:p-8 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#E9C46A] shadow-md"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E9C46A]/20 text-[#E9C46A] text-xs font-black">
                {isAr ? 'بوابة متابعة ولي الأمر' : 'Parent Portal'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? currentUser.name : currentUser.nameEn}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/80 mt-1">
              {isAr ? 'متابعة مباشرة ومستمرة للأبناء بحلقات القرآن الكريم' : 'Live real-time progress monitor for your children'}
            </p>
          </div>
        </div>

        {/* Children Selector Pills */}
        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/10">
          {children.map(ch => (
            <button
              key={ch.id}
              onClick={() => setSelectedChildId(ch.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                selectedChildId === ch.id
                  ? 'bg-[#2A9D8F] text-white shadow-xs'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <img src={ch.avatar} alt={ch.name} className="w-5 h-5 rounded-full object-cover border border-[#E9C46A]" />
              <span>{isAr ? ch.name.split(' ')[0] : ch.nameEn.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Child Overview Cards Row in Bento Style */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'نسبة الحضور والالتزام' : 'Attendance'}</span>
          <span className="text-3xl font-black text-[#2A9D8F] font-mono">100%</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'الصفحات المنجزة' : 'Pages Memorized'}</span>
          <span className="text-3xl font-black text-slate-800 dark:text-slate-100 font-mono">{selectedChild.memorizedPages} {isAr ? 'ص' : 'p'}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'أيام المواظبة المتتالية' : 'Streak Days'}</span>
          <span className="text-3xl font-black text-[#E9C46A] font-mono flex items-center gap-1">
            <Flame className="w-6 h-6 fill-current text-[#E9C46A]" />
            {selectedChild.streakDays}
          </span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-[#E9C46A]/10 dark:bg-amber-950/20 border border-[#E9C46A]/20 dark:border-amber-800/30 shadow-xs">
          <span className="text-xs text-[#B8860B] dark:text-[#E9C46A] font-bold block mb-1">{isAr ? 'متوسط درجة الإتقان' : 'Mastery Average'}</span>
          <span className="text-3xl font-black text-[#B8860B] dark:text-[#E9C46A] font-mono">96%</span>
        </div>
      </div>

      {/* Latest Academic Report Card */}
      {latestReport && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {latestReport.periodLabel}
                </h2>
                <span className="text-xs text-slate-500">
                  {isAr ? 'المقرئ المشرف: ' + latestReport.teacherName : latestReport.teacherName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedReportForPrint(latestReport);
                  setActiveTab('reports');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-900/20"
              >
                <Printer className="w-4 h-4" />
                <span>{isAr ? 'معاينة وطباعة التقرير (PDF)' : 'Export PDF'}</span>
              </button>
            </div>
          </div>

          {/* Academic Report Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Strengths */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 space-y-2">
              <h3 className="font-bold text-xs text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'نقاط القوة والتميز الأكاديمي:' : 'Strengths:'}</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {latestReport.strengths.map((st, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Development */}
            <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 space-y-2">
              <h3 className="font-bold text-xs text-amber-800 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>{isAr ? 'التوصيات ومجالات التحسين:' : 'Recommendations:'}</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {latestReport.areasForImprovement.map((ar, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{ar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Teacher Statement */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
            <span className="font-bold text-slate-900 dark:text-slate-100 block mb-1">
              {isAr ? 'توجيه وشهادة المقرئ المشرف:' : 'Teacher Statement:'}
            </span>
            <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
              "{latestReport.teacherRemarks}"
            </p>
          </div>

          {/* Parent Signature & Direct Note Section */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                {latestReport.parentAcknowledged ? (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    {isAr ? 'تم توقيع واطلاع ولي الأمر إلكترونياً بنجاح' : 'Parent Signed & Acknowledged'}
                  </span>
                ) : (
                  <span className="text-amber-600">{isAr ? 'بانتظار توقيع واطلاع ولي الأمر' : 'Pending signature'}</span>
                )}
              </span>
              {latestReport.parentNote && (
                <p className="text-xs text-slate-500 mt-1 italic">
                  "{latestReport.parentNote}"
                </p>
              )}
            </div>

            {!latestReport.parentAcknowledged && (
              <button
                onClick={handleSignReport}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                {isAr ? 'التوقيع والاعتماد الإلكتروني' : 'Sign & Acknowledge'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Grant Child Motivational Rewards Card */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white text-amber-600 flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-slate-950">
              {isAr ? 'منح مكافأة تشجيعية للابن/الابنة' : 'Grant Motivational Child Reward'}
            </h3>
            <p className="text-xs text-amber-950 font-medium">
              {isAr ? 'حفز ابنك بإهدائه نقاط إتقان إضافية عند التزامه بورده اليومي' : 'Reward points to motivate your child'}
            </p>
          </div>
        </div>

        <form onSubmit={handleGrantReward} className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
          <div className="sm:col-span-4">
            <input
              type="number"
              value={customRewardAmount}
              onChange={(e) => setCustomRewardAmount(Number(e.target.value))}
              className="w-full bg-white text-slate-950 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none"
              placeholder="عدد النقاط..."
            />
          </div>
          <div className="sm:col-span-5">
            <input
              type="text"
              value={customRewardTitle}
              onChange={(e) => setCustomRewardTitle(e.target.value)}
              className="w-full bg-white text-slate-950 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none"
              placeholder="سبب المكافأة..."
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="w-full py-2 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{isAr ? 'إهداء المكافأة' : 'Grant Points'}</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};
