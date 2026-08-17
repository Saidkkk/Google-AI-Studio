import React, { useState } from 'react';
import { 
  HelpCircle, 
  ShieldCheck, 
  Database, 
  Download, 
  Upload, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Lock, 
  Server, 
  WifiOff, 
  Wifi,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SupportCenter: React.FC = () => {
  const { 
    tickets, 
    createSupportTicket, 
    exportDatabaseBackup, 
    importDatabaseBackup, 
    resetToDefaultData, 
    language,
    isOfflineMode,
    setIsOfflineMode,
    triggerConfetti 
  } = useApp();

  const isAr = language === 'ar';

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [importJsonText, setImportJsonText] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;
    createSupportTicket(ticketSubject, ticketMessage);
    setTicketSubject('');
    setTicketMessage('');
    triggerConfetti();
  };

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importJsonText) return;
    const ok = importDatabaseBackup(importJsonText);
    if (ok) {
      setImportSuccess(true);
      triggerConfetti();
      setTimeout(() => setImportSuccess(false), 3000);
    } else {
      alert(isAr ? 'حدث خطأ في قراءة ملف النسخة الاحتياطية' : 'Invalid JSON backup format.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-600/30 border border-teal-400/40 flex items-center justify-center text-teal-300 shadow-lg">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {isAr ? 'الدعم الفني، أمان البيانات، والمزامنة السحابية' : 'Support, Security & Cloud Sync'}
            </h1>
            <p className="text-xs sm:text-sm text-teal-200 mt-1">
              {isAr ? 'خصوصية تامة، استجابة سريعة، ونسخ احتياطي شامل للبيانات والمصاحف' : 'Full encryption, instant support, and offline backup.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Support Tickets Section (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              <h2 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {isAr ? 'نظام الاستجابة السريعة للدعم الفني' : 'Technical Support Tickets'}
              </h2>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'موضوع الاستفسار / الطلب:' : 'Subject:'}
                </label>
                <input
                  type="text"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder={isAr ? 'مثال: طلب تغيير موعد الحلقة، استفسار عن إجازة...' : 'Subject...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {isAr ? 'تفاصيل الرسالة:' : 'Message:'}
                </label>
                <textarea
                  rows={3}
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder={isAr ? 'اكتب رسالتك وسيتواصل معك المشرف المختص فوراً...' : 'Message details...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{isAr ? 'إرسال التذكرة' : 'Send Ticket'}</span>
              </button>
            </form>

            {/* List of Tickets */}
            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 block">
                {isAr ? 'سجل تذاكرك واستفساراتك السابقة:' : 'Your Previous Tickets:'}
              </span>

              {tickets.map(tkt => (
                <div 
                  key={tkt.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{tkt.subject}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold">
                      {tkt.status === 'resolved' ? 'تم الرد' : 'قيد المتابعة'}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300">{tkt.message}</p>

                  {tkt.replies.map((rep, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-[11px]">
                      <span className="font-bold block mb-0.5">{rep.senderName} ({rep.timestamp}):</span>
                      <span>{rep.message}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cloud Sync & Backups Section (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Security Box */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Lock className="w-5 h-5 text-emerald-600" />
              <h2 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {isAr ? 'ضمان أمان وخصوصية بيانات المستخدمين' : 'Privacy & End-to-End Security'}
              </h2>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isAr 
                ? 'يضمن مجمع الفرقان تشفيراً متقدماً لكافة التسجيلات الصوتية وجلسات التسميع والتقارير الأكاديمية بما يتوافق مع أعلى معايير الخصوصية الرقمية والأمان السحابي.'
                : 'All student recordings, evaluation sheets, and personal records are encrypted with AES-256 standards.'}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>تشفير تام AES-256</span>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 font-bold flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-600" />
                <span>مزامنة سحابية فورية</span>
              </div>
            </div>
          </div>

          {/* Backup Tools */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Database className="w-5 h-5 text-teal-600" />
              <h2 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {isAr ? 'النسخ الاحتياطي واستعادة البيانات' : 'Data Backup & Restore'}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={exportDatabaseBackup}
                className="w-full sm:w-1/2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تصدير نسخة JSON' : 'Export JSON Backup'}</span>
              </button>

              <button
                onClick={resetToDefaultData}
                className="w-full sm:w-1/2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? 'إعادة ضبط البيانات الأولية' : 'Reset Default Data'}</span>
              </button>
            </div>

            {/* Import form */}
            <form onSubmit={handleImport} className="space-y-2 pt-2">
              <textarea
                rows={2}
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder={isAr ? 'الصق محتوى ملف النسخة الاحتياطية JSON هنا لاستعادتها...' : 'Paste backup JSON here to restore...'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-xs font-mono"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة البيانات من النص' : 'Restore from JSON'}</span>
              </button>

              {importSuccess && (
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 text-xs text-center font-bold">
                  ✓ {isAr ? 'تمت استعادة البيانات بنجاح' : 'Data restored successfully'}
                </div>
              )}
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
