export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export type Language = 'ar' | 'en';

export interface User {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone?: string;
  // Student specific
  level?: string;
  proficiencyLevel?: 'beginner' | 'intermediate' | 'advanced' | 'hafiz';
  currentSurah?: number;
  currentAyah?: number;
  juzCompleted?: number;
  memorizedPages?: number;
  versesMemorizedCount?: number;
  pagesReviewedThisMonth?: number;
  pagesReviewedThisWeek?: number;
  retentionScore?: number; // 0-100%
  tajweedMasteryScore?: number; // 0-100%
  targetGoal?: string;
  points?: number;
  streakDays?: number;
  parentOf?: string[]; // IDs of children (for parents)
  studentOf?: string[]; // IDs of teachers (for students)
  assignedTeacherId?: string;
  assignedHalqaId?: string;
  attendanceRate?: number;
  joinedDate?: string;
}

export interface SurahProgressItem {
  surahNumber: number;
  surahName: string;
  surahNameEn: string;
  totalAyahs: number;
  memorizedAyahs: number;
  status: 'completed' | 'in_progress' | 'review_needed' | 'not_started';
  retentionRate: number; // 0-100
  lastReviewedDaysAgo: number;
  grade: string;
}

export interface RevisionLogEntry {
  id: string;
  studentId: string;
  date: string;
  surahNumber: number;
  surahName: string;
  pagesCount: number;
  ayahsCount: number;
  score: number;
  type: 'self_revision' | 'teacher_halqa' | 'exam';
  notes?: string;
}

export interface MistakeLog {
  id: string;
  ayah: number;
  surah: number;
  word: string;
  type: 'hifz' | 'tajweed' | 'waqf' | 'tashkeel';
  note: string;
  timestamp?: string;
}

export interface HalqaSession {
  id: string;
  halqaTitle: string;
  halqaTitleEn: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  surahNumber: number;
  surahName: string;
  startAyah: number;
  endAyah: number;
  scheduledTime: string;
  durationMinutes: number;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  sessionType: 'new_hifz' | 'revision' | 'tajweed_drill' | 'exam';
  // Evaluation fields
  hifzScore?: number; // 0-100
  tajweedScore?: number; // 0-100
  waqfScore?: number; // 0-100
  voiceScore?: number; // 0-100
  totalScore?: number; // 0-100
  grade?: 'ممتاز' | 'جيد جداً' | 'جيد' | 'مقبول' | 'يحتاج إعادة';
  teacherNotes?: string;
  parentNotes?: string;
  mistakes?: MistakeLog[];
  audioRecordingUrl?: string;
  attendedAt?: string;
}

export interface QuranSurah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
  revelationTypeAr: 'مكية' | 'مدنية';
  juzStart: number;
  pageStart: number;
}

export interface QuranAyah {
  numberInSurah: number;
  surahNumber: number;
  text: string;
  textUthmani?: string;
  translationEn: string;
  tafsirMuyassar: string;
  tafsirSaadi?: string;
  juz: number;
  page: number;
  rub?: number;
  audio?: string;
}

export interface MemorizationPlan {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  titleEn: string;
  goalType: 'juz_amma' | 'surah_baqarah' | 'five_juz' | 'ten_juz' | 'full_quran' | 'custom';
  targetSurahs: number[];
  dailyNewAyahs: number;
  dailyRevisionPages: number;
  startDate: string;
  targetEndDate: string;
  totalAyahs: number;
  completedAyahs: number;
  status: 'active' | 'completed' | 'paused';
  weeklySchedule: {
    day: string;
    dayAr: string;
    taskType: 'hifz' | 'revision' | 'consolidation' | 'rest';
    targetSurah: string;
    targetAyahs: string;
    completed: boolean;
  }[];
}

export interface PeriodicReport {
  id: string;
  studentId: string;
  studentName: string;
  period: 'weekly' | 'monthly' | 'term';
  periodLabel: string;
  startDate: string;
  endDate: string;
  teacherId: string;
  teacherName: string;
  memorizedPagesThisPeriod: number;
  revisedPagesThisPeriod: number;
  sessionsAttended: number;
  sessionsTotal: number;
  attendancePercentage: number;
  averageHifzScore: number;
  averageTajweedScore: number;
  overallGrade: string;
  strengths: string[];
  areasForImprovement: string[];
  teacherRemarks: string;
  parentAcknowledged: boolean;
  parentNote?: string;
  parentSignedAt?: string;
  certificateEligible?: boolean;
}

export interface Badge {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: string;
  category: 'hifz' | 'streak' | 'tajweed' | 'sessions' | 'dedication';
  unlockedAt?: string;
  isUnlocked: boolean;
  pointsReward: number;
}

export interface NotificationItem {
  id: string;
  userId: string;
  titleAr: string;
  titleEn: string;
  messageAr: string;
  messageEn: string;
  type: 'session' | 'grade' | 'reward' | 'report' | 'reminder' | 'system';
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

export interface TajweedRule {
  id: string;
  category: string;
  categoryAr: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  letters: string[];
  examples: {
    ayahText: string;
    surahName: string;
    surahNumber: number;
    ayahNumber: number;
    explanationAr: string;
  }[];
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
  replies: {
    senderName: string;
    isSupport: boolean;
    message: string;
    timestamp: string;
  }[];
}
