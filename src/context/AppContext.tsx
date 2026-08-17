import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { 
  User, 
  UserRole, 
  Language, 
  HalqaSession, 
  MemorizationPlan, 
  PeriodicReport, 
  Badge, 
  NotificationItem, 
  SupportTicket, 
  MistakeLog,
  RevisionLogEntry
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_SESSIONS, 
  INITIAL_PLANS, 
  INITIAL_REPORTS, 
  INITIAL_BADGES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_TICKETS,
  INITIAL_REVISION_LOGS
} from '../data/initialState';
import { RECITERS_LIST, Reciter, getAyahAudioUrl } from '../data/quranData';

interface AudioState {
  isPlaying: boolean;
  currentSurah: number;
  currentAyah: number;
  reciter: Reciter;
  repeatMode: 'none' | 'ayah_3' | 'ayah_5' | 'continuous';
  repeatCounter: number;
  duration: number;
  currentTime: number;
  isLoading: boolean;
}

interface AppContextType {
  // User & Role
  currentUser: User;
  users: User[];
  setCurrentUserById: (userId: string) => void;
  switchRole: (role: UserRole) => void;
  
  // App Config
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  toggleDarkMode: () => void;
  
  // Navigation View
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedStudentIdForParent: string;
  setSelectedStudentIdForParent: (id: string) => void;
  selectedTrackerStudentId: string;
  setSelectedTrackerStudentId: (id: string) => void;

  // Intelligent Progress Tracking
  revisionLogs: RevisionLogEntry[];
  updateStudentProgress: (studentId: string, updates: Partial<User>) => void;
  logStudentRevision: (entry: Omit<RevisionLogEntry, 'id'>) => void;
  
  // Halqa & Sessions
  sessions: HalqaSession[];
  activeLiveSession: HalqaSession | null;
  startLiveSession: (sessionId: string) => void;
  endLiveSession: (sessionId: string, evaluation: Partial<HalqaSession>) => void;
  addMistakeToActiveSession: (mistake: Omit<MistakeLog, 'id'>) => void;
  removeMistakeFromActiveSession: (mistakeId: string) => void;
  
  // Memorization Plans
  plans: MemorizationPlan[];
  createPlan: (newPlan: Omit<MemorizationPlan, 'id' | 'completedAyahs' | 'status'>) => void;
  toggleWeeklyDayTask: (planId: string, dayIndex: number) => void;
  
  // Reports
  reports: PeriodicReport[];
  selectedReportForPrint: PeriodicReport | null;
  setSelectedReportForPrint: (report: PeriodicReport | null) => void;
  signParentReport: (reportId: string, note: string) => void;
  
  // Rewards & Gamification
  badges: Badge[];
  unlockBadge: (badgeId: string) => void;
  addPointsToUser: (userId: string, points: number, reasonAr: string) => void;
  triggerConfetti: () => void;
  
  // Notifications
  notifications: NotificationItem[];
  unreadNotificationsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addCustomReminder: (titleAr: string, titleEn: string, messageAr: string, messageEn: string) => void;
  
  // Audio Player
  audioState: AudioState;
  playAyahAudio: (surahNum: number, ayahNum: number, reciter?: Reciter) => void;
  pauseAyahAudio: () => void;
  resumeAyahAudio: () => void;
  stopAyahAudio: () => void;
  setReciter: (reciter: Reciter) => void;
  setRepeatMode: (mode: AudioState['repeatMode']) => void;
  
  // Support & Backup
  tickets: SupportTicket[];
  createSupportTicket: (subject: string, message: string) => void;
  exportDatabaseBackup: () => void;
  importDatabaseBackup: (jsonString: string) => boolean;
  resetToDefaultData: () => void;
  isOfflineMode: boolean;
  setIsOfflineMode: (offline: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'alfurqan_quran_center_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load or fallback
  const loadSavedData = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return null;
  };

  const savedData = loadSavedData();

  const [language, setLanguageState] = useState<Language>(savedData?.language || 'ar');
  const [isDarkMode, setIsDarkModeState] = useState<boolean>(savedData?.isDarkMode || false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);

  const [users, setUsers] = useState<User[]>(savedData?.users || INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>(savedData?.currentUserId || 'student_1');
  const [selectedStudentIdForParent, setSelectedStudentIdForParent] = useState<string>('student_1');

  const [sessions, setSessions] = useState<HalqaSession[]>(savedData?.sessions || INITIAL_SESSIONS);
  const [activeLiveSession, setActiveLiveSession] = useState<HalqaSession | null>(null);

  const [plans, setPlans] = useState<MemorizationPlan[]>(savedData?.plans || INITIAL_PLANS);
  const [reports, setReports] = useState<PeriodicReport[]>(savedData?.reports || INITIAL_REPORTS);
  const [selectedReportForPrint, setSelectedReportForPrint] = useState<PeriodicReport | null>(null);

  const [revisionLogs, setRevisionLogs] = useState<RevisionLogEntry[]>(savedData?.revisionLogs || INITIAL_REVISION_LOGS);
  const [selectedTrackerStudentId, setSelectedTrackerStudentId] = useState<string>('student_1');

  const [badges, setBadges] = useState<Badge[]>(savedData?.badges || INITIAL_BADGES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(savedData?.notifications || INITIAL_NOTIFICATIONS);
  const [tickets, setTickets] = useState<SupportTicket[]>(savedData?.tickets || INITIAL_TICKETS);

  // Audio Player instance
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    currentSurah: 1,
    currentAyah: 1,
    reciter: RECITERS_LIST[0],
    repeatMode: 'none',
    repeatCounter: 0,
    duration: 0,
    currentTime: 0,
    isLoading: false,
  });

  const currentUser = users.find(u => u.id === currentUserId) || users[0];

  // Sync Language and Direction with DOM
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const setIsDarkMode = (dark: boolean) => {
    setIsDarkModeState(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [language, isDarkMode]);

  // Persist state to local storage
  useEffect(() => {
    const dataToSave = {
      language,
      isDarkMode,
      currentUserId,
      users,
      sessions,
      plans,
      reports,
      badges,
      notifications,
      tickets
    };
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
    } catch {
      // localStorage full or restricted
    }
  }, [language, isDarkMode, currentUserId, users, sessions, plans, reports, badges, notifications, tickets]);

  // Switch role helper
  const switchRole = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role);
    if (targetUser) {
      setCurrentUserId(targetUser.id);
      setActiveTab('dashboard');
    }
  };

  const setCurrentUserById = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUserId(user.id);
    }
  };

  // Audio setup
  useEffect(() => {
    const audio = new Audio();
    setAudioElement(audio);

    const onPlay = () => setAudioState(s => ({ ...s, isPlaying: true, isLoading: false }));
    const onPause = () => setAudioState(s => ({ ...s, isPlaying: false }));
    const onWaiting = () => setAudioState(s => ({ ...s, isLoading: true }));
    const onTimeUpdate = () => {
      setAudioState(s => ({
        ...s,
        currentTime: audio.currentTime,
        duration: audio.duration || 0
      }));
    };
    const onEnded = () => {
      setAudioState(s => {
        if (s.repeatMode === 'ayah_3' && s.repeatCounter < 2) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
          return { ...s, repeatCounter: s.repeatCounter + 1, isPlaying: true };
        }
        if (s.repeatMode === 'ayah_5' && s.repeatCounter < 4) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
          return { ...s, repeatCounter: s.repeatCounter + 1, isPlaying: true };
        }
        return { ...s, isPlaying: false, repeatCounter: 0 };
      });
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const playAyahAudio = (surahNum: number, ayahNum: number, reciter?: Reciter) => {
    const chosenReciter = reciter || audioState.reciter;
    const url = getAyahAudioUrl(chosenReciter.serverUrl, surahNum, ayahNum);
    if (audioElement) {
      audioElement.src = url;
      audioElement.load();
      audioElement.play().catch(e => {
        console.warn('Audio playback error:', e);
      });
      setAudioState(s => ({
        ...s,
        isPlaying: true,
        isLoading: true,
        currentSurah: surahNum,
        currentAyah: ayahNum,
        reciter: chosenReciter,
        repeatCounter: 0
      }));
    }
  };

  const pauseAyahAudio = () => {
    if (audioElement) {
      audioElement.pause();
      setAudioState(s => ({ ...s, isPlaying: false }));
    }
  };

  const resumeAyahAudio = () => {
    if (audioElement) {
      audioElement.play().catch(() => {});
      setAudioState(s => ({ ...s, isPlaying: true }));
    }
  };

  const stopAyahAudio = () => {
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
      setAudioState(s => ({ ...s, isPlaying: false, currentTime: 0 }));
    }
  };

  const setReciter = (reciter: Reciter) => {
    setAudioState(s => ({ ...s, reciter }));
  };

  const setRepeatMode = (mode: AudioState['repeatMode']) => {
    setAudioState(s => ({ ...s, repeatMode: mode, repeatCounter: 0 }));
  };

  // Live Halqa Session Management
  const startLiveSession = (sessionId: string) => {
    const sess = sessions.find(s => s.id === sessionId);
    if (sess) {
      const updated = { ...sess, status: 'live' as const };
      setSessions(prev => prev.map(s => s.id === sessionId ? updated : s));
      setActiveLiveSession(updated);
      setActiveTab('live_session');
    }
  };

  const endLiveSession = (sessionId: string, evaluation: Partial<HalqaSession>) => {
    setSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return {
          ...s,
          ...evaluation,
          status: 'completed' as const,
          attendedAt: new Date().toISOString()
        };
      }
      return s;
    }));

    if (activeLiveSession?.id === sessionId) {
      setActiveLiveSession(null);
    }

    // Award student points for completing session
    const sess = sessions.find(s => s.id === sessionId);
    if (sess) {
      addPointsToUser(sess.studentId, 100, 'إتمام جلسة تسميع مباشرة بنجاح');
      triggerConfetti();
    }
  };

  const addMistakeToActiveSession = (mistake: Omit<MistakeLog, 'id'>) => {
    const newMistake: MistakeLog = {
      ...mistake,
      id: 'mstk_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toLocaleTimeString('ar-SA')
    };

    if (activeLiveSession) {
      const updated = {
        ...activeLiveSession,
        mistakes: [...(activeLiveSession.mistakes || []), newMistake]
      };
      setActiveLiveSession(updated);
      setSessions(prev => prev.map(s => s.id === updated.id ? updated : s));
    }
  };

  const removeMistakeFromActiveSession = (mistakeId: string) => {
    if (activeLiveSession) {
      const updated = {
        ...activeLiveSession,
        mistakes: (activeLiveSession.mistakes || []).filter(m => m.id !== mistakeId)
      };
      setActiveLiveSession(updated);
      setSessions(prev => prev.map(s => s.id === updated.id ? updated : s));
    }
  };

  // Plan actions
  const createPlan = (newPlan: Omit<MemorizationPlan, 'id' | 'completedAyahs' | 'status'>) => {
    const plan: MemorizationPlan = {
      ...newPlan,
      id: 'plan_' + Date.now(),
      completedAyahs: 0,
      status: 'active'
    };
    setPlans(prev => [plan, ...prev]);
    addPointsToUser(newPlan.studentId, 50, 'إنشاء خطة حفظ جديدة مخصصة');
    triggerConfetti();
  };

  const toggleWeeklyDayTask = (planId: string, dayIndex: number) => {
    setPlans(prev => prev.map(p => {
      if (p.id === planId) {
        const schedule = [...p.weeklySchedule];
        if (schedule[dayIndex]) {
          const wasCompleted = schedule[dayIndex].completed;
          schedule[dayIndex] = { ...schedule[dayIndex], completed: !wasCompleted };
          if (!wasCompleted) {
            addPointsToUser(p.studentId, 30, `إنجاز ورد يوم ${schedule[dayIndex].dayAr}`);
          }
        }
        return { ...p, weeklySchedule: schedule };
      }
      return p;
    }));
  };

  // Parent signing
  const signParentReport = (reportId: string, note: string) => {
    setReports(prev => prev.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          parentAcknowledged: true,
          parentNote: note,
          parentSignedAt: new Date().toISOString()
        };
      }
      return r;
    }));
    triggerConfetti();
  };

  // Student Progress & Revision Logging
  const updateStudentProgress = (studentId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => {
      if (u.id === studentId) {
        return {
          ...u,
          ...updates
        };
      }
      return u;
    }));
    triggerConfetti();
  };

  const logStudentRevision = (entry: Omit<RevisionLogEntry, 'id'>) => {
    const newLog: RevisionLogEntry = {
      ...entry,
      id: `rev_${Date.now()}`
    };
    setRevisionLogs(prev => [newLog, ...prev]);

    // Automatically update student's pages reviewed & points
    setUsers(prev => prev.map(u => {
      if (u.id === entry.studentId) {
        const currentMonthPages = (u.pagesReviewedThisMonth || 0) + entry.pagesCount;
        const currentWeekPages = (u.pagesReviewedThisWeek || 0) + entry.pagesCount;
        const currentPoints = (u.points || 0) + Math.round(entry.pagesCount * 15);
        return {
          ...u,
          pagesReviewedThisMonth: currentMonthPages,
          pagesReviewedThisWeek: currentWeekPages,
          points: currentPoints
        };
      }
      return u;
    }));

    triggerConfetti();
  };

  // Gamification & Badges
  const unlockBadge = (badgeId: string) => {
    setBadges(prev => prev.map(b => {
      if (b.id === badgeId && !b.isUnlocked) {
        addPointsToUser(currentUser.id, b.pointsReward, `الحصول على وسام: ${b.titleAr}`);
        triggerConfetti();
        return {
          ...b,
          isUnlocked: true,
          unlockedAt: new Date().toISOString().split('T')[0]
        };
      }
      return b;
    }));
  };

  const addPointsToUser = (userId: string, points: number, reasonAr: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const currentPoints = u.points || 0;
        return {
          ...u,
          points: currentPoints + points
        };
      }
      return u;
    }));

    // create notification
    const newNotif: NotificationItem = {
      id: 'notif_' + Date.now(),
      userId,
      titleAr: `+${points} نقطة إتقان جديدة! 🎉`,
      titleEn: `+${points} New Mastery Points!`,
      messageAr: reasonAr,
      messageEn: 'Reward points awarded to your account.',
      type: 'reward',
      timestamp: 'الآن',
      isRead: false,
      actionUrl: 'rewards'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }
  };

  // Notifications
  const unreadNotificationsCount = notifications.filter(n => !n.isRead && (n.userId === currentUser.id || n.userId === 'all')).length;

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const addCustomReminder = (titleAr: string, titleEn: string, messageAr: string, messageEn: string) => {
    const newNotif: NotificationItem = {
      id: 'notif_' + Date.now(),
      userId: currentUser.id,
      titleAr,
      titleEn,
      messageAr,
      messageEn,
      type: 'reminder',
      timestamp: 'الآن',
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Tickets
  const createSupportTicket = (subject: string, message: string) => {
    const ticket: SupportTicket = {
      id: 'tkt_' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      subject,
      message,
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
      replies: [
        {
          senderName: 'فريق الدعم الفني الذكي',
          isSupport: true,
          message: 'تم استلام طلبكم بنجاح وسيقوم المشرف المختص بالرد ومتابعة الأمر فوراً بإذن الله.',
          timestamp: 'الآن'
        }
      ]
    };
    setTickets(prev => [ticket, ...prev]);
  };

  // Backup & Restore
  const exportDatabaseBackup = () => {
    const data = {
      users,
      sessions,
      plans,
      reports,
      badges,
      notifications,
      tickets,
      exportedAt: new Date().toISOString()
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `alfurqan_quran_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDatabaseBackup = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.users && parsed.sessions) {
        setUsers(parsed.users);
        setSessions(parsed.sessions);
        if (parsed.plans) setPlans(parsed.plans);
        if (parsed.reports) setReports(parsed.reports);
        if (parsed.badges) setBadges(parsed.badges);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.tickets) setTickets(parsed.tickets);
        return true;
      }
    } catch (e) {
      console.error('Import parse error:', e);
    }
    return false;
  };

  const resetToDefaultData = () => {
    setUsers(INITIAL_USERS);
    setSessions(INITIAL_SESSIONS);
    setPlans(INITIAL_PLANS);
    setReports(INITIAL_REPORTS);
    setBadges(INITIAL_BADGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTickets(INITIAL_TICKETS);
    setCurrentUserId('student_1');
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        setCurrentUserById,
        switchRole,
        language,
        setLanguage,
        isDarkMode,
        setIsDarkMode,
        toggleDarkMode,
        activeTab,
        setActiveTab,
        selectedStudentIdForParent,
        setSelectedStudentIdForParent,
        selectedTrackerStudentId,
        setSelectedTrackerStudentId,
        revisionLogs,
        updateStudentProgress,
        logStudentRevision,
        sessions,
        activeLiveSession,
        startLiveSession,
        endLiveSession,
        addMistakeToActiveSession,
        removeMistakeFromActiveSession,
        plans,
        createPlan,
        toggleWeeklyDayTask,
        reports,
        selectedReportForPrint,
        setSelectedReportForPrint,
        signParentReport,
        badges,
        unlockBadge,
        addPointsToUser,
        triggerConfetti,
        notifications,
        unreadNotificationsCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        addCustomReminder,
        audioState,
        playAyahAudio,
        pauseAyahAudio,
        resumeAyahAudio,
        stopAyahAudio,
        setReciter,
        setRepeatMode,
        tickets,
        createSupportTicket,
        exportDatabaseBackup,
        importDatabaseBackup,
        resetToDefaultData,
        isOfflineMode,
        setIsOfflineMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
