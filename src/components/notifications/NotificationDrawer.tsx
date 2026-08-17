import React, { useState } from 'react';
import { 
  Bell, 
  X, 
  Check, 
  Clock, 
  Award, 
  Video, 
  FileText, 
  Plus, 
  Sparkles,
  Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NotificationItem } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const { 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead, 
    addCustomReminder, 
    language,
    setActiveTab,
    startLiveSession,
    sessions 
  } = useApp();

  const isAr = language === 'ar';

  const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);
  const [reminderTitle, setReminderTitle] = useState('تذكير بورد التسميع اليومي');
  const [reminderMessage, setReminderMessage] = useState('لا تنسَ مراجعة سورة الملك قبل موعد حلقة المساء مع الشيخ.');

  if (!isOpen) return null;

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reminderTitle) return;
    addCustomReminder(reminderTitle, reminderTitle, reminderMessage, reminderMessage);
    setIsAddReminderOpen(false);
  };

  const handleNotificationClick = (notif: NotificationItem) => {
    markNotificationAsRead(notif.id);
    if (notif.actionUrl === 'live_session') {
      if (sessions.length > 0) {
        startLiveSession(sessions[0].id);
      }
      setActiveTab('live_session');
      onClose();
    } else if (notif.actionUrl === 'reports') {
      setActiveTab('reports');
      onClose();
    } else if (notif.actionUrl === 'rewards') {
      setActiveTab('rewards');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/50 backdrop-blur-xs">
      <div className="absolute inset-y-0 right-0 rtl:right-auto rtl:left-0 max-w-md w-full bg-white dark:bg-slate-900 shadow-2xl border-s rtl:border-s-0 rtl:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-in slide-in-from-right rtl:slide-in-from-left duration-200">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
                {isAr ? 'التنبيهات والإشعارات الذكية' : 'Smart Notifications'}
              </h2>
              <span className="text-[11px] text-slate-500">
                {notifications.filter(n => !n.isRead).length} {isAr ? 'إشعارات غير مقروءة' : 'unread'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={markAllNotificationsAsRead}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950"
            >
              {isAr ? 'تعيين الكل كمقروء' : 'Mark all read'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map(n => (
            <div
              key={n.id}
              onClick={() => handleNotificationClick(n)}
              className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                !n.isRead
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  n.type === 'session' ? 'bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400' :
                  n.type === 'reward' ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400' :
                  n.type === 'report' ? 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400' :
                  'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400'
                }`}>
                  {n.type === 'session' ? <Video className="w-4 h-4" /> :
                   n.type === 'reward' ? <Award className="w-4 h-4" /> :
                   n.type === 'report' ? <FileText className="w-4 h-4" /> :
                   <Clock className="w-4 h-4" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <h3 className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate">
                      {isAr ? n.titleAr : n.titleEn}
                    </h3>
                    <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isAr ? n.messageAr : n.messageEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Drawer Actions: Add Custom Reminder */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
          {!isAddReminderOpen ? (
            <button
              onClick={() => setIsAddReminderOpen(true)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'ضبط تذكير مخصص بموعد الحلقة أو الورد' : 'Set Custom Halqa Alarm'}</span>
            </button>
          ) : (
            <form onSubmit={handleAddReminder} className="space-y-2.5 animate-in fade-in">
              <input
                type="text"
                value={reminderTitle}
                onChange={(e) => setReminderTitle(e.target.value)}
                placeholder="عنوان التذكير..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
                placeholder="نص التذكير..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddReminderOpen(false)}
                  className="flex-1 py-1.5 rounded-lg border text-xs"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                >
                  حفظ التذكير
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
