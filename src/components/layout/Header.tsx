import React, { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  Award, 
  Calendar, 
  FileText, 
  Library, 
  Bell, 
  Moon, 
  Sun, 
  Globe, 
  ShieldCheck, 
  HelpCircle, 
  UserCheck, 
  Wifi, 
  WifiOff, 
  Menu, 
  X,
  Sparkles,
  ChevronDown,
  TrendingUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface HeaderProps {
  onOpenNotifications: () => void;
  onOpenSupport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNotifications, onOpenSupport }) => {
  const { 
    currentUser, 
    switchRole, 
    language, 
    setLanguage, 
    isDarkMode, 
    toggleDarkMode, 
    activeTab, 
    setActiveTab, 
    unreadNotificationsCount,
    isOfflineMode,
    setIsOfflineMode
  } = useApp();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAr = language === 'ar';

  const roles: { role: UserRole; titleAr: string; titleEn: string; icon: string }[] = [
    { role: 'student', titleAr: 'بوابة الطالب', titleEn: 'Student Portal', icon: '🎓' },
    { role: 'teacher', titleAr: 'بوابة المعلم', titleEn: 'Teacher Portal', icon: '📖' },
    { role: 'parent', titleAr: 'بوابة ولي الأمر', titleEn: 'Parent Portal', icon: '👨‍👩‍👧' },
    { role: 'admin', titleAr: 'إدارة المركز', titleEn: 'Admin Portal', icon: '🏛️' },
  ];

  const currentRoleInfo = roles.find(r => r.role === currentUser.role) || roles[0];

  const navLinks = [
    { id: 'dashboard', titleAr: 'الرئيسية', titleEn: 'Dashboard', icon: Calendar },
    { id: 'progress', titleAr: 'تتبع الإتقان', titleEn: 'Progress', icon: TrendingUp },
    { id: 'mushaf', titleAr: 'المصحف التفاعلي', titleEn: 'Interactive Mushaf', icon: BookOpen },
    { id: 'live_session', titleAr: 'الحلقات المباشرة', titleEn: 'Live Halqa', icon: Video, badge: 'مباشر' },
    { id: 'plans', titleAr: 'خطط الحفظ', titleEn: 'Study Plans', icon: Calendar },
    { id: 'reports', titleAr: 'التقارير الأكاديمية', titleEn: 'Reports', icon: FileText },
    { id: 'library', titleAr: 'المكتبة والتجويد', titleEn: 'Library & Tajweed', icon: Library },
    { id: 'rewards', titleAr: 'المكافآت والأوسمة', titleEn: 'Rewards', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0D3B2E]/95 backdrop-blur border-b border-gray-200/80 dark:border-emerald-900/50 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* Zone 1: Brand Title with Bento signature gold mark */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-3 text-left rtl:text-right group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] rounded-xl p-1"
            >
              <div className="w-10 h-10 bg-[#E9C46A] rounded-xl flex items-center justify-center text-[#0D3B2E] font-bold text-xl shadow-sm group-hover:scale-105 transition-transform border border-[#D4A373]/40">
                <span>ق</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg leading-tight text-[#0D3B2E] dark:text-white tracking-tight">
                  {isAr ? 'مركز التحفيظ' : 'Quran Center'}
                </span>
                <span className="text-[10px] font-bold text-[#2A9D8F] dark:text-[#E9C46A]">
                  {isAr ? 'مجمع الفرقان الإلكتروني' : 'Al-Furqan Academy'}
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: Navigation Links (Single-line Bento Pills) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.slice(0, 6).map(link => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] ${
                    isActive 
                      ? 'bg-[#2A9D8F] text-white shadow-xs' 
                      : 'text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-300'}`} />
                  <span>{isAr ? link.titleAr : link.titleEn}</span>
                  {link.badge && (
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#E9C46A] text-[#0D3B2E] animate-pulse">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Overflow Link */}
            {navLinks.length > 6 && (
              <button
                onClick={() => setActiveTab(navLinks[6].id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === navLinks[6].id
                    ? 'bg-[#2A9D8F] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/10'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-[#E9C46A]" />
                <span>{isAr ? navLinks[6].titleAr : navLinks[6].titleEn}</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Actions (Role Switcher, Notifications, Language, Dark Mode, Avatar) */}
          <div className="flex items-center gap-2">
            
            {/* Quick Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-emerald-800 bg-gray-50 dark:bg-white/10 hover:bg-gray-100 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors shadow-2xs"
                title={isAr ? 'تبديل الدور لتجربة النظام' : 'Switch Role'}
              >
                <span>{currentRoleInfo.icon}</span>
                <span className="hidden sm:inline whitespace-nowrap">{isAr ? currentRoleInfo.titleAr : currentRoleInfo.titleEn}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isRoleDropdownOpen && (
                <div 
                  className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-56 bg-white dark:bg-[#0D3B2E] rounded-2xl shadow-xl border border-gray-100 dark:border-emerald-800 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseLeave={() => setIsRoleDropdownOpen(false)}
                >
                  <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-emerald-300/60 border-b border-gray-100 dark:border-emerald-800/60">
                    {isAr ? 'اختر الدور لمعاينة الواجهة' : 'Switch Perspective'}
                  </div>
                  {roles.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        switchRole(r.role);
                        setIsRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs text-right rtl:text-right font-medium transition-colors ${
                        currentUser.role === r.role 
                          ? 'bg-[#2A9D8F]/15 text-[#2A9D8F] dark:text-[#E9C46A] font-bold' 
                          : 'text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{r.icon}</span>
                        <span>{isAr ? r.titleAr : r.titleEn}</span>
                      </div>
                      {currentUser.role === r.role && (
                        <UserCheck className="w-4 h-4 text-[#2A9D8F] dark:text-[#E9C46A]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Offline Status Toggle */}
            <button
              onClick={() => setIsOfflineMode(!isOfflineMode)}
              className={`p-2 rounded-xl text-xs transition-colors ${
                isOfflineMode 
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300' 
                  : 'text-slate-500 hover:bg-gray-100 dark:hover:bg-white/10'
              }`}
              title={isOfflineMode ? (isAr ? 'وضع عدم الاتصال مفعل' : 'Offline Mode Active') : (isAr ? 'متصل بالإنترنت' : 'Online Mode')}
            >
              {isOfflineMode ? <WifiOff className="w-4 h-4 text-amber-600" /> : <Wifi className="w-4 h-4 text-[#2A9D8F]" />}
            </button>

            {/* Notification Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F]"
              title={isAr ? 'التنبيهات والإشعارات' : 'Notifications'}
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 rtl:right-auto rtl:left-1.5 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0D3B2E]">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F]"
              title={isDarkMode ? (isAr ? 'تفعيل الوضع النهاري' : 'Light Mode') : (isAr ? 'تفعيل الوضع المظلم' : 'Dark Mode')}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#E9C46A]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-emerald-800 hover:bg-gray-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
              title={isAr ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* User Profile Avatar & Bento Points Badge */}
            <div className="flex items-center gap-2 ps-1">
              {currentUser.points !== undefined && (
                <div 
                  onClick={() => setActiveTab('rewards')}
                  className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#E9C46A]/20 dark:bg-[#E9C46A]/10 border border-[#E9C46A]/40 text-[#B8860B] dark:text-[#E9C46A] text-xs font-black cursor-pointer hover:scale-105 transition-transform"
                  title={isAr ? 'رصيد نقاط الإتقان' : 'Mastery Points'}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E9C46A] fill-current" />
                  <span>{currentUser.points}</span>
                </div>
              )}
              
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-9 h-9 rounded-full object-cover border-2 border-[#E9C46A]"
              />
            </div>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-gray-200 dark:border-emerald-800 grid grid-cols-2 gap-2 animate-in slide-from-top duration-200">
            {navLinks.map(link => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl transition-colors ${
                    isActive 
                      ? 'bg-[#2A9D8F] text-white shadow-xs' 
                      : 'bg-gray-100 dark:bg-white/10 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{isAr ? link.titleAr : link.titleEn}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
