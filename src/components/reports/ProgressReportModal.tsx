import React from 'react';
import { 
  FileText, 
  Printer, 
  Award, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  BookOpen, 
  X,
  Share2,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PeriodicReport } from '../../types';

export const ProgressReportModal: React.FC = () => {
  const { 
    selectedReportForPrint, 
    setSelectedReportForPrint, 
    language,
    currentUser 
  } = useApp();

  const isAr = language === 'ar';

  if (!selectedReportForPrint) return null;

  const report = selectedReportForPrint;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200 space-y-6 my-auto print-shadow-none">
        
        {/* Modal Controls (Hidden in Print) */}
        <div className="no-print flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Printer className="w-4 h-4 text-emerald-600" />
            <span>{isAr ? 'معاينة التقرير الأكاديمي الرسمي وجاهزية الطباعة' : 'Official Academic Report Card Preview'}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-900/20"
            >
              <Printer className="w-4 h-4" />
              <span>{isAr ? 'طباعة / حفظ كملف PDF' : 'Print / Export PDF'}</span>
            </button>
            <button
              onClick={() => setSelectedReportForPrint(null)}
              className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Certificate / Report Card Frame */}
        <div className="bg-[#FAF8F2] dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border-4 border-double border-[#C2A676] text-slate-900 dark:text-slate-100 relative print-break-inside-avoid">
          
          {/* Ornate Header */}
          <div className="text-center space-y-2 pb-6 border-b-2 border-[#C2A676]/60">
            <div className="font-quran text-2xl text-emerald-800 dark:text-emerald-400 font-bold">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
            <div className="inline-block px-4 py-1 rounded-full bg-[#EFE6D5] dark:bg-slate-900 text-xs font-bold text-[#634E28] dark:text-amber-400 uppercase tracking-widest border border-[#C2A676]">
              مجمع الفرقان الإلكتروني لتحفيظ القرآن الكريم
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-scheherazade text-slate-900 dark:text-slate-100">
              {report.periodLabel}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              الفترة: من {report.startDate} إلى {report.endDate}
            </p>
          </div>

          {/* Student Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-[#C2A676]/40 text-xs">
            <div className="space-y-0.5">
              <span className="text-slate-500 block">{isAr ? 'اسم الطالب:' : 'Student Name:'}</span>
              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{report.studentName}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-slate-500 block">{isAr ? 'المقرئ المشرف:' : 'Supervising Sheikh:'}</span>
              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{report.teacherName}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-slate-500 block">{isAr ? 'نسبة الحضور:' : 'Attendance:'}</span>
              <span className="font-bold text-sm text-emerald-700 dark:text-emerald-400 font-mono">{report.attendancePercentage}% ({report.sessionsAttended}/{report.sessionsTotal})</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-slate-500 block">{isAr ? 'التقدير العام:' : 'Overall Grade:'}</span>
              <span className="font-bold text-sm text-amber-600 font-mono">{report.overallGrade}</span>
            </div>
          </div>

          {/* Core Performance Numbers Table */}
          <div className="py-6 border-b border-[#C2A676]/40">
            <h3 className="font-bold text-sm text-emerald-800 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>{isAr ? 'نتائج ومؤشرات الإتقان القرآني:' : 'Mastery & Performance Indicators:'}</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-500 block">{isAr ? 'صفحات الحفظ الجديد' : 'New Pages'}</span>
                <span className="text-xl font-extrabold text-emerald-600 font-mono">{report.memorizedPagesThisPeriod}</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-500 block">{isAr ? 'صفحات المراجعة' : 'Revised Pages'}</span>
                <span className="text-xl font-extrabold text-teal-600 font-mono">{report.revisedPagesThisPeriod}</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-500 block">{isAr ? 'معدل الحفظ (Hifz)' : 'Hifz Score'}</span>
                <span className="text-xl font-extrabold text-blue-600 font-mono">{report.averageHifzScore}%</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-500 block">{isAr ? 'معدل التجويد (Tajweed)' : 'Tajweed Score'}</span>
                <span className="text-xl font-extrabold text-purple-600 font-mono">{report.averageTajweedScore}%</span>
              </div>
            </div>
          </div>

          {/* Observations & Strengths */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 text-xs">
            <div className="space-y-1.5">
              <span className="font-bold text-emerald-800 dark:text-emerald-400 block">
                {isAr ? 'أبرز نقاط القوة والتميز:' : 'Key Strengths:'}
              </span>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                {report.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-amber-800 dark:text-amber-400 block">
                {isAr ? 'التوجيهات ومجالات التطوير:' : 'Development Areas:'}
              </span>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                {report.areasForImprovement.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Teacher Word */}
          <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-slate-900 border border-[#C2A676]/40 text-xs italic my-4">
            <span className="font-bold text-slate-900 dark:text-slate-100 not-italic block mb-1">
              {isAr ? 'كلمة فضيلة المقرئ:' : 'Sheikh Remarks:'}
            </span>
            "{report.teacherRemarks}"
          </div>

          {/* Signatures & Seal */}
          <div className="pt-6 border-t-2 border-[#C2A676]/60 flex items-center justify-between text-xs text-center">
            <div className="space-y-2">
              <span className="text-slate-500 block">{isAr ? 'توقيع المقرئ المشرف' : 'Teacher Signature'}</span>
              <div className="font-scheherazade text-base font-bold text-emerald-800 dark:text-emerald-400">
                الشيخ عبد الله القحطاني
              </div>
            </div>

            {/* Seal Graphic */}
            <div className="w-16 h-16 rounded-full border-2 border-[#C2A676] flex flex-col items-center justify-center text-[9px] font-bold text-[#8C6D37] rotate-[-12deg] bg-amber-50/50 dark:bg-slate-900">
              <span>مجمع الفرقان</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600 my-0.5" />
              <span>معتمد رسمي</span>
            </div>

            <div className="space-y-2">
              <span className="text-slate-500 block">{isAr ? 'توقيع واعتماد ولي الأمر' : 'Parent Signature'}</span>
              <div className="font-scheherazade text-base font-bold text-slate-800 dark:text-slate-200">
                {report.parentAcknowledged ? 'أحمد المنصوري (معتمد إلكترونياً)' : 'بانتظار الاعتماد'}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
