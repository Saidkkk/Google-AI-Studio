import { User, HalqaSession, MemorizationPlan, PeriodicReport, Badge, NotificationItem, SupportTicket, RevisionLogEntry } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'student_1',
    name: 'عبد الرحمن أحمد المنصوري',
    nameEn: 'Abdulrahman Al-Mansouri',
    email: 'abdulrahman@alfurqan.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    phone: '+966 50 123 4567',
    level: 'المستوى الثالث (جزء عمّ وتبارك والمجادلة)',
    proficiencyLevel: 'intermediate',
    currentSurah: 67,
    currentAyah: 15,
    juzCompleted: 3,
    memorizedPages: 62,
    versesMemorizedCount: 964,
    pagesReviewedThisMonth: 148,
    pagesReviewedThisWeek: 42,
    retentionScore: 94,
    tajweedMasteryScore: 96,
    targetGoal: 'حفظ القرآن كاملاً برواية حفص عن عاصم',
    points: 1450,
    streakDays: 19,
    assignedTeacherId: 'teacher_1',
    assignedHalqaId: 'halqa_1',
    attendanceRate: 96,
    joinedDate: '2025-09-01'
  },
  {
    id: 'student_2',
    name: 'سارة خالد البلوشي',
    nameEn: 'Sara Al-Balushi',
    email: 'sara@alfurqan.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    phone: '+966 50 987 6543',
    level: 'المستوى الثاني (جزء عمّ)',
    proficiencyLevel: 'beginner',
    currentSurah: 78,
    currentAyah: 20,
    juzCompleted: 1,
    memorizedPages: 22,
    versesMemorizedCount: 564,
    pagesReviewedThisMonth: 68,
    pagesReviewedThisWeek: 18,
    retentionScore: 89,
    tajweedMasteryScore: 91,
    targetGoal: 'إتقان جزء عم مع التجويد والأداء المرتل',
    points: 980,
    streakDays: 8,
    assignedTeacherId: 'teacher_1',
    assignedHalqaId: 'halqa_1',
    attendanceRate: 92,
    joinedDate: '2025-11-15'
  },
  {
    id: 'teacher_1',
    name: 'الشيخ عبد الله بن فهد القحطاني',
    nameEn: 'Sheikh Abdullah Al-Qahtani',
    email: 'sheikh.abdullah@alfurqan.edu',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    phone: '+966 55 432 1098',
    level: 'إجازة بالقراءات العشر الصغرى والكبرى',
    points: 4200,
    attendanceRate: 99,
    joinedDate: '2023-01-10'
  },
  {
    id: 'parent_1',
    name: 'أحمد بن عبد الرحمن المنصوري',
    nameEn: 'Ahmed Al-Mansouri (Parent)',
    email: 'ahmed.mansouri@gmail.com',
    role: 'parent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    phone: '+966 50 111 2233',
    parentOf: ['student_1', 'student_2'],
    joinedDate: '2025-09-01'
  },
  {
    id: 'admin_1',
    name: 'د. طارق الهاشمي (المشرف الأكاديمي)',
    nameEn: 'Dr. Tariq Al-Hashimi (Director)',
    email: 'director@alfurqan.edu',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    phone: '+966 50 999 8877',
    joinedDate: '2022-06-01'
  }
];

export const INITIAL_SESSIONS: HalqaSession[] = [
  {
    id: 'sess_101',
    halqaTitle: 'حلقة الإتقان والترتيل (المتقدمة)',
    halqaTitleEn: 'Mastery & Recitation Halqa',
    teacherId: 'teacher_1',
    teacherName: 'الشيخ عبد الله القحطاني',
    teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    studentId: 'student_1',
    studentName: 'عبد الرحمن أحمد المنصوري',
    studentAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    surahNumber: 67,
    surahName: 'الملك',
    startAyah: 1,
    endAyah: 15,
    scheduledTime: 'اليوم، 05:30 مساءً (مباشر)',
    durationMinutes: 30,
    status: 'live',
    sessionType: 'new_hifz',
    hifzScore: 95,
    tajweedScore: 92,
    waqfScore: 94,
    voiceScore: 90,
    totalScore: 93,
    grade: 'ممتاز',
    teacherNotes: 'أداء متميز وتطبيق دقيق لأحكام الميم الساكنة. استمر في مراعاة إتمام الحركات عند الوقف.',
    mistakes: [
      { id: 'm1', ayah: 2, surah: 67, word: 'لِيَبْلُوَكُمْ', type: 'tajweed', note: 'قلقلة حرف الباء الساكنة قلقلة صغرى' },
      { id: 'm2', ayah: 5, surah: 67, word: 'بِمَصَابِيحَ', type: 'waqf', note: 'مراعاة زمن المد الطبيعي بالألف' }
    ]
  },
  {
    id: 'sess_102',
    halqaTitle: 'حلقة براعم القرآن (جزء عم)',
    halqaTitleEn: 'Young Sprouts Halqa (Juz Amma)',
    teacherId: 'teacher_1',
    teacherName: 'الشيخ عبد الله القحطاني',
    teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    studentId: 'student_2',
    studentName: 'سارة خالد البلوشي',
    studentAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    surahNumber: 78,
    surahName: 'النبأ',
    startAyah: 1,
    endAyah: 16,
    scheduledTime: 'غداً، 04:30 مساءً',
    durationMinutes: 25,
    status: 'upcoming',
    sessionType: 'new_hifz'
  },
  {
    id: 'sess_100',
    halqaTitle: 'جلسة المراجعة والتثبيت الأسبوعية',
    halqaTitleEn: 'Weekly Revision & Consolidation',
    teacherId: 'teacher_1',
    teacherName: 'الشيخ عبد الله القحطاني',
    teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    studentId: 'student_1',
    studentName: 'عبد الرحمن أحمد المنصوري',
    studentAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    surahNumber: 1,
    surahName: 'الفاتحة وسور القصار',
    startAyah: 1,
    endAyah: 7,
    scheduledTime: 'أمس، 05:30 مساءً',
    durationMinutes: 30,
    status: 'completed',
    sessionType: 'revision',
    hifzScore: 98,
    tajweedScore: 96,
    waqfScore: 95,
    voiceScore: 94,
    totalScore: 96,
    grade: 'ممتاز',
    teacherNotes: 'حفظ متقن كالسلسلة وثبات رائع في مخارج الحروف الشجرية.',
    parentNotes: 'شكراً لفضيلة الشيخ على المتابعة الدائمة.',
    attendedAt: '2026-08-16T17:30:00Z'
  }
];

export const INITIAL_PLANS: MemorizationPlan[] = [
  {
    id: 'plan_1',
    studentId: 'student_1',
    studentName: 'عبد الرحمن أحمد المنصوري',
    title: 'خطة حفظ جزء تبارك (30 يوماً)',
    titleEn: 'Juz Tabarak Memorization Plan (30 Days)',
    goalType: 'custom',
    targetSurahs: [67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77],
    dailyNewAyahs: 10,
    dailyRevisionPages: 2,
    startDate: '2026-08-01',
    targetEndDate: '2026-08-31',
    totalAyahs: 564,
    completedAyahs: 310,
    status: 'active',
    weeklySchedule: [
      { day: 'السبت', dayAr: 'السبت', taskType: 'hifz', targetSurah: 'الملك', targetAyahs: '1 - 15', completed: true },
      { day: 'الأحد', dayAr: 'الأحد', taskType: 'hifz', targetSurah: 'الملك', targetAyahs: '16 - 30', completed: true },
      { day: 'الإثنين', dayAr: 'الإثنين', taskType: 'revision', targetSurah: 'سورة الملك كاملة', targetAyahs: '1 - 30', completed: true },
      { day: 'الثلاثاء', dayAr: 'الثلاثاء', taskType: 'hifz', targetSurah: 'القلم', targetAyahs: '1 - 20', completed: true },
      { day: 'الأربعاء', dayAr: 'الأربعاء', taskType: 'hifz', targetSurah: 'القلم', targetAyahs: '21 - 52', completed: false },
      { day: 'الخميس', dayAr: 'الخميس', taskType: 'consolidation', targetSurah: 'الملك والقلم', targetAyahs: 'مراجعة تثبيت', completed: false },
      { day: 'الجمعة', dayAr: 'الجمعة', taskType: 'rest', targetSurah: 'سورة الكهف', targetAyahs: 'تلاوة وسماع', completed: false }
    ]
  }
];

export const INITIAL_REPORTS: PeriodicReport[] = [
  {
    id: 'rep_2026_08',
    studentId: 'student_1',
    studentName: 'عبد الرحمن أحمد المنصوري',
    period: 'monthly',
    periodLabel: 'التقرير الأكاديمي الشهري - أغسطس 2026',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    teacherId: 'teacher_1',
    teacherName: 'الشيخ عبد الله بن فهد القحطاني',
    memorizedPagesThisPeriod: 14,
    revisedPagesThisPeriod: 48,
    sessionsAttended: 12,
    sessionsTotal: 12,
    attendancePercentage: 100,
    averageHifzScore: 96,
    averageTajweedScore: 94,
    overallGrade: 'ممتاز مرتفع (A+)',
    strengths: [
      'حضور والتزام بمواعيد الحلقات بنسبة 100%',
      'إتقان أحكام النون الساكنة والتنوين والميم الساكنة',
      'سرعة الاستجابة لتصويبات المعلم أثناء التسميع المباشر',
      'حسن الصوت والتزام الوقف التام والحسن'
    ],
    areasForImprovement: [
      'مراعاة أزمنة الغنن عند الوصل السريع',
      'زيادة ورد التثبيت القديم لسور جزء عم'
    ],
    teacherRemarks: 'الطالب عبد الرحمن من خيرة طلاب الحلقة حرصاً وأدباً وإتقاناً، نسأل الله أن يجعله من أهل القرآن وخاصته.',
    parentAcknowledged: true,
    parentNote: 'جزاكم الله كل خير، نلحظ تطوراً كبيراً في تلاوته بالبيت.',
    parentSignedAt: '2026-08-16T20:00:00Z',
    certificateEligible: true
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'b1',
    titleAr: 'ختم جزء عمّ المبارك',
    titleEn: 'Juz Amma Completer',
    descriptionAr: 'أتم حفظ وإتقان الجزء الثلاثين من القرآن الكريم بنجاح وتفوق.',
    descriptionEn: 'Successfully memorized and mastered the 30th Juz.',
    icon: 'Crown',
    category: 'hifz',
    isUnlocked: true,
    unlockedAt: '2025-12-20',
    pointsReward: 500
  },
  {
    id: 'b2',
    titleAr: 'فارس التجويد والترتيل',
    titleEn: 'Tajweed Knight',
    descriptionAr: 'حصل على درجة 95% فما فوق في 10 جلسات تجويد متتالية.',
    descriptionEn: 'Maintained 95%+ in 10 consecutive Tajweed sessions.',
    icon: 'Sparkles',
    category: 'tajweed',
    isUnlocked: true,
    unlockedAt: '2026-07-15',
    pointsReward: 300
  },
  {
    id: 'b3',
    titleAr: 'المواظب الذهبي (15 يوماً متواصلاً)',
    titleEn: '15-Day Golden Streak',
    descriptionAr: 'التزم بورد الحفظ والمراجعة اليومي دون انقطاع لمدة 15 يوماً.',
    descriptionEn: 'Kept a continuous memorization streak for 15 days.',
    icon: 'Flame',
    category: 'streak',
    isUnlocked: true,
    unlockedAt: '2026-08-12',
    pointsReward: 250
  },
  {
    id: 'b4',
    titleAr: 'حافظ سورة الكهف',
    titleEn: 'Surah Al-Kahf Master',
    descriptionAr: 'أتم حفظ سورة الكهف كاملة برواية حفص عن عاصم.',
    descriptionEn: 'Completely memorized Surah Al-Kahf with Tajweed.',
    icon: 'BookOpen',
    category: 'hifz',
    isUnlocked: false,
    pointsReward: 400
  },
  {
    id: 'b5',
    titleAr: 'نجم الحلقات التفاعلية (50 ساعة)',
    titleEn: 'Interactive Sessions Star',
    descriptionAr: 'أتم حضور 50 ساعة تفاعلية في الحلقات المباشرة مع المعلم.',
    descriptionEn: 'Completed 50 live interactive hours with teachers.',
    icon: 'Award',
    category: 'sessions',
    isUnlocked: false,
    pointsReward: 600
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    userId: 'student_1',
    titleAr: 'حان موعد حلقتك المباشرة الآن!',
    titleEn: 'Your Live Halqa Session is Starting Now!',
    messageAr: 'جلسة التسميع مع الشيخ عبد الله القحطاني (سورة الملك 1-15) بدأت الآن، انضم للغرفة.',
    messageEn: 'Recitation session with Sheikh Abdullah has started. Click to join.',
    type: 'session',
    timestamp: 'منذ 5 دقائق',
    isRead: false,
    actionUrl: 'live_session'
  },
  {
    id: 'n2',
    userId: 'parent_1',
    titleAr: 'صدر التقرير الأكاديمي الجديد لابنك عبد الرحمن',
    titleEn: 'New Academic Report Available for Abdulrahman',
    messageAr: 'حصل ابنكم على تقدير (ممتاز مرتفع) بنسبة حضور 100% وإنجاز 14 صفحة حفظ جديد.',
    messageEn: 'Your son achieved Grade A+ with 100% attendance and 14 new pages.',
    type: 'report',
    timestamp: 'أمس، 08:30 م',
    isRead: false,
    actionUrl: 'reports'
  },
  {
    id: 'n3',
    userId: 'student_1',
    titleAr: 'مبارك! حصلت على وسام المواظب الذهبي 🏆',
    titleEn: 'Congratulations! You unlocked Golden Streak Badge',
    messageAr: 'تمت إضافة 250 نقطة إتقان إلى رصيدك لمحافظتك على 15 يوماً متتالياً من الحفظ.',
    messageEn: '250 mastery points added to your balance for 15-day streak.',
    type: 'reward',
    timestamp: 'منذ 3 أيام',
    isRead: true,
    actionUrl: 'rewards'
  }
];

export const INITIAL_REVISION_LOGS: RevisionLogEntry[] = [
  {
    id: 'rev_1',
    studentId: 'student_1',
    date: '2026-08-17',
    surahNumber: 67,
    surahName: 'الملك',
    pagesCount: 2.5,
    ayahsCount: 30,
    score: 98,
    type: 'teacher_halqa',
    notes: 'إتقان تام للآيات مع تطبيق ممتاز للمدود والغنة'
  },
  {
    id: 'rev_2',
    studentId: 'student_1',
    date: '2026-08-16',
    surahNumber: 68,
    surahName: 'القلم',
    pagesCount: 2,
    ayahsCount: 25,
    score: 95,
    type: 'self_revision',
    notes: 'تكرار ورد التثبيت 3 مرات'
  },
  {
    id: 'rev_3',
    studentId: 'student_1',
    date: '2026-08-15',
    surahNumber: 78,
    surahName: 'النبأ',
    pagesCount: 2,
    ayahsCount: 40,
    score: 100,
    type: 'teacher_halqa',
    notes: 'سرد متقن بدون أي تردد'
  },
  {
    id: 'rev_4',
    studentId: 'student_1',
    date: '2026-08-14',
    surahNumber: 79,
    surahName: 'النازعات',
    pagesCount: 2,
    ayahsCount: 46,
    score: 96,
    type: 'exam',
    notes: 'اجتياز اختبار الورد الدوري بتقدير ممتاز'
  },
  {
    id: 'rev_5',
    studentId: 'student_2',
    date: '2026-08-16',
    surahNumber: 78,
    surahName: 'النبأ',
    pagesCount: 1.5,
    ayahsCount: 20,
    score: 92,
    type: 'teacher_halqa',
    notes: 'تحسن ملحوظ في إظهار النون الساكنة'
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt_01',
    userId: 'parent_1',
    userName: 'أحمد المنصوري (ولي أمر)',
    userRole: 'parent',
    subject: 'طلب إضافة حصة تجويد فردية إضافية أسبوعياً',
    message: 'السلام عليكم ورحمة الله، نود الاستفسار عن إمكانية تنسيق جلسة إضافية أسبوعية مع الشيخ لمراجعة أحكام الوقف والابتداء.',
    status: 'resolved',
    createdAt: '2026-08-10',
    replies: [
      {
        senderName: 'إدارة شؤون الحلقات - د. طارق',
        isSupport: true,
        message: 'وعليكم السلام ورحمة الله وبركاته، تم التنسيق مع فضيلة الشيخ عبد الله وتحديد موعد يوم الثلاثاء الساعة 06:00 مساءً. جزاكم الله خيراً.',
        timestamp: '2026-08-11'
      }
    ]
  }
];

