import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { AudioPlayerBar } from './components/layout/AudioPlayerBar';
import { InteractiveMushaf } from './components/mushaf/InteractiveMushaf';
import { LiveHalqaSession } from './components/live/LiveHalqaSession';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { TeacherDashboard } from './components/dashboard/TeacherDashboard';
import { ParentDashboard } from './components/dashboard/ParentDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { MemorizationPlanBuilder } from './components/plans/MemorizationPlanBuilder';
import { DigitalLibrary } from './components/library/DigitalLibrary';
import { RewardsCenter } from './components/rewards/RewardsCenter';
import { SupportCenter } from './components/support/SupportCenter';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';
import { ProgressReportModal } from './components/reports/ProgressReportModal';
import { ProgressTracker } from './components/progress/ProgressTracker';
import { 
  LayoutDashboard, 
  BookOpen, 
  Video, 
  FileText, 
  Award, 
  Library, 
  Calendar, 
  HelpCircle,
  Sparkles,
  Printer,
  TrendingUp
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    currentUser, 
    isNotificationDrawerOpen, 
    setIsNotificationDrawerOpen,
    reports,
    setSelectedReportForPrint,
    language 
  } = useApp();

  const isAr = language === 'ar';

  // Render role-specific or selected dashboard
  const renderDashboard = () => {
    switch (currentUser.role) {
      case 'student':
        return <StudentDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'parent':
        return <ParentDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <StudentDashboard />;
    }
  };

  // Render main tab view
  const renderMainView = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'progress':
        return <ProgressTracker />;
      case 'mushaf':
        return <InteractiveMushaf />;
      case 'live_session':
        return <LiveHalqaSession />;
      case 'plans':
        return <MemorizationPlanBuilder />;
      case 'reports':
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Reports List View */}
            <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold block w-fit mb-2">
                    {isAr ? 'التقارير الأكاديمية والشهادات الرسمية' : 'Academic Reports & Certificates'}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white">
                    {isAr ? 'سجل التقارير الدورية والإنجاز القرآني' : 'Quran Performance Reports'}
                  </h1>
                  <p className="text-xs sm:text-sm text-teal-200 mt-1">
                    {isAr ? 'تقارير شاملة عن الحفظ، التجويد، ونسب الحضور مع إمكانية التصدير والطباعة كـ PDF' : 'Download and print verified academic reports.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map((rep) => (
                <div 
                  key={rep.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                        {rep.periodLabel}
                      </h3>
                      <span className="text-xs text-slate-500">
                        {rep.startDate} - {rep.endDate}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-mono text-xs font-bold">
                      التقدير: {rep.overallGrade}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <span className="text-slate-500 block text-[10px]">{isAr ? 'الطالب' : 'Student'}</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{rep.studentName}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <span className="text-slate-500 block text-[10px]">{isAr ? 'المشرف' : 'Sheikh'}</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{rep.teacherName}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs">
                    <span className="font-bold text-emerald-800 dark:text-emerald-300 block mb-1">
                      {isAr ? 'خلاصة التقييم:' : 'Summary:'}
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 italic">
                      "{rep.teacherRemarks}"
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedReportForPrint(rep)}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{isAr ? 'معاينة الشهادة والطباعة (PDF)' : 'View & Print Report (PDF)'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'rewards':
        return <RewardsCenter />;
      case 'library':
        return <DigitalLibrary />;
      case 'support':
        return <SupportCenter />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#0b1412] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-32">
        {renderMainView()}
      </main>

      {/* Persistent Audio Player Bar */}
      <AudioPlayerBar />

      {/* Notification Drawer */}
      <NotificationDrawer 
        isOpen={isNotificationDrawerOpen} 
        onClose={() => setIsNotificationDrawerOpen(false)} 
      />

      {/* Official Certificate & Progress Report PDF Preview Modal */}
      <ProgressReportModal />

      {/* Mobile Sticky Quick Navigation */}
      <div className="no-print sm:hidden fixed bottom-0 inset-x-0 bg-white/95 dark:bg-[#0D3B2E]/95 backdrop-blur border-t border-gray-200 dark:border-emerald-900/60 py-2 px-3 z-30 flex items-center justify-around shadow-lg">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'dashboard' ? 'text-[#2A9D8F] dark:text-[#E9C46A]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>{isAr ? 'الرئيسية' : 'Home'}</span>
        </button>

        <button
          onClick={() => setActiveTab('mushaf')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'mushaf' ? 'text-[#2A9D8F] dark:text-[#E9C46A]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{isAr ? 'المصحف' : 'Mushaf'}</span>
        </button>

        <button
          onClick={() => setActiveTab('live_session')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'live_session' ? 'text-[#2A9D8F] dark:text-[#E9C46A]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Video className="w-4 h-4" />
          <span>{isAr ? 'الحلقة' : 'Halqa'}</span>
        </button>

        <button
          onClick={() => setActiveTab('rewards')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'rewards' ? 'text-[#2A9D8F] dark:text-[#E9C46A]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>{isAr ? 'المكافآت' : 'Rewards'}</span>
        </button>

        <button
          onClick={() => setActiveTab('library')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'library' ? 'text-[#2A9D8F] dark:text-[#E9C46A]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Library className="w-4 h-4" />
          <span>{isAr ? 'المكتبة' : 'Library'}</span>
        </button>
      </div>

    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
