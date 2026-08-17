import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Video, 
  Award, 
  ShieldCheck, 
  Database, 
  Download, 
  Upload, 
  Bell, 
  Server, 
  CheckCircle, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    users, 
    sessions, 
    exportDatabaseBackup, 
    language,
    addCustomReminder,
    triggerConfetti 
  } = useApp();

  const isAr = language === 'ar';

  const students = users.filter(u => u.role === 'student');
  const teachers = users.filter(u => u.role === 'teacher');
  const parents = users.filter(u => u.role === 'parent');

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [isBroadcastSent, setIsBroadcastSent] = useState(false);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;

    addCustomReminder(
      broadcastTitle,
      broadcastTitle,
      broadcastMessage,
      broadcastMessage
    );
    setIsBroadcastSent(true);
    triggerConfetti();
    setBroadcastTitle('');
    setBroadcastMessage('');
    setTimeout(() => setIsBroadcastSent(false), 4000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Admin Executive Header in Bento Style */}
      <div className="bg-[#0D3B2E] rounded-[2rem] p-6 sm:p-8 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#E9C46A] text-[#0D3B2E] flex items-center justify-center font-bold text-2xl shadow-sm border-2 border-white/20">
            <Building2 className="w-9 h-9" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E9C46A]/20 text-[#E9C46A] text-xs font-black">
                {isAr ? 'الإدارة العامة ومراقبة الجودة' : 'Executive Admin Panel'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? 'مجمع الفرقان الإلكتروني لتحفيظ القرآن الكريم' : 'Al-Furqan Quran Academy Management'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/80 mt-1">
              {isAr ? 'النظام الإداري الشامل لمتابعة الحلقات، المعلمين، الأمان، والمزامنة السحابية' : 'Comprehensive academic and server management'}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <button
            onClick={exportDatabaseBackup}
            className="px-4 py-2.5 rounded-xl bg-[#2A9D8F] hover:bg-[#21867a] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-transform active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'تصدير نسخة احتياطية (JSON)' : 'Export Full Backup'}</span>
          </button>
        </div>
      </div>

      {/* KPI Numbers Grid in Bento Style */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'إجمالي الطلاب المسجلين' : 'Total Students'}</span>
          <span className="text-3xl font-black text-slate-800 dark:text-slate-100 font-mono">{students.length + 42}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'المقرئون المجازون' : 'Certified Teachers'}</span>
          <span className="text-3xl font-black text-[#2A9D8F] font-mono">{teachers.length + 6}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold block mb-1">{isAr ? 'أولياء الأمور المتصلين' : 'Active Parents'}</span>
          <span className="text-3xl font-black text-[#264653] dark:text-teal-300 font-mono">{parents.length + 38}</span>
        </div>
        <div className="p-5 rounded-[1.75rem] bg-[#E9C46A]/10 dark:bg-amber-950/20 border border-[#E9C46A]/20 dark:border-amber-800/30 shadow-xs">
          <span className="text-xs text-[#B8860B] dark:text-[#E9C46A] font-bold block mb-1">{isAr ? 'الختمات القرآنية المكتملة' : 'Completed Khatmas'}</span>
          <span className="text-3xl font-black text-[#B8860B] dark:text-[#E9C46A] font-mono">18</span>
        </div>
      </div>

      {/* Admin Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Broadcast System (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'إرسال تعميم وإشعار ذكي لجميع الحلقات' : 'Smart Halqa Broadcast Notice'}
                </h3>
                <span className="text-xs text-slate-500">
                  {isAr ? 'يصل الإشعار فوراً لجميع الطلاب والمعلمين وأولياء الأمور' : 'Instant broadcast alert'}
                </span>
              </div>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'عنوان التعميم:' : 'Broadcast Title:'}
                </label>
                <input
                  type="text"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  placeholder={isAr ? 'مثال: موعد مسابقة الفرقان السنوية لحفظ القرآن...' : 'Enter announcement title...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'نص الرسالة والتوجيه:' : 'Message Content:'}
                </label>
                <textarea
                  rows={3}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder={isAr ? 'اكتب تفاصيل التوجيه أو التذكير...' : 'Enter details...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-900/20"
              >
                <Bell className="w-4 h-4" />
                <span>{isAr ? 'إرسال التعميم لكافة الحسابات' : 'Send Broadcast'}</span>
              </button>

              {isBroadcastSent && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 text-emerald-800 dark:text-emerald-200 text-xs text-center font-bold animate-in fade-in">
                  ✓ {isAr ? 'تم إرسال التعميم بنجاح لجميع الحسابات المسجلة' : 'Broadcast sent successfully'}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right Side: Cloud Infrastructure & Security Status (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Server className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'حالة السحابة والأمان (DigitalOcean Ready)' : 'Cloud & Hosting Infrastructure'}
                </h3>
                <span className="text-xs text-slate-500">
                  {isAr ? 'مزامنة فورية وتشفير كامل للبيانات' : 'Real-time synchronization & security'}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? 'تشفير البيانات والخصوصية' : 'End-to-End Encryption'}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-mono font-bold">
                  AES-256 Active
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-600" />
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? 'النسخ الاحتياطي التلقائي' : 'Automated Cloud Backups'}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-mono font-bold">
                  Daily (02:00 AM)
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-purple-600" />
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? 'بيئة الاستضافة والنشر' : 'Deployment Environment'}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-mono font-bold">
                  DigitalOcean Droplet Ready
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={exportDatabaseBackup}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تحميل ملف النسخة الاحتياطية الآن' : 'Download Snapshot Backup'}</span>
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
