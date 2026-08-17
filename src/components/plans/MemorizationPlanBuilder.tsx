import React, { useState } from 'react';
import { 
  Calendar, 
  Sparkles, 
  Target, 
  Clock, 
  Check, 
  Plus, 
  BookOpen, 
  ChevronLeft, 
  Sliders, 
  TrendingUp, 
  Award,
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MemorizationPlan } from '../../types';

export const MemorizationPlanBuilder: React.FC = () => {
  const { plans, createPlan, toggleWeeklyDayTask, currentUser, language } = useApp();
  const isAr = language === 'ar';

  const [selectedGoal, setSelectedGoal] = useState<'juz_amma' | 'juz_tabarak' | 'surah_baqarah' | 'five_juz' | 'full_quran' | 'custom'>('juz_tabarak');
  const [planTitle, setPlanTitle] = useState('خطة حفظ جزء تبارك المكثفة');
  const [durationDays, setDurationDays] = useState<number>(30);
  const [dailyAyahs, setDailyAyahs] = useState<number>(10);
  const [dailyRevision, setDailyRevision] = useState<number>(2);

  const goalPresets = [
    { id: 'juz_amma', titleAr: 'جزء عمّ (الجزء 30)', titleEn: 'Juz Amma (30th)', days: 30, ayahs: 564, daily: 15, rev: 1 },
    { id: 'juz_tabarak', titleAr: 'جزء تبارك (الجزء 29)', titleEn: 'Juz Tabarak (29th)', days: 30, ayahs: 564, daily: 10, rev: 2 },
    { id: 'surah_baqarah', titleAr: 'سورة البقرة كاملة', titleEn: 'Surah Al-Baqarah', days: 60, ayahs: 286, daily: 5, rev: 2 },
    { id: 'five_juz', titleAr: 'خمسة أجزاء متتالية', titleEn: '5 Consecutive Juz', days: 180, ayahs: 2500, daily: 8, rev: 4 },
    { id: 'full_quran', titleAr: 'ختمة حفظ القرآن كاملاً', titleEn: 'Full Quran Memorization', days: 730, ayahs: 6236, daily: 8, rev: 5 },
  ];

  const handleSelectPreset = (preset: typeof goalPresets[0]) => {
    setSelectedGoal(preset.id as any);
    setPlanTitle(isAr ? `خطة حفظ ${preset.titleAr}` : `Plan: ${preset.titleEn}`);
    setDurationDays(preset.days);
    setDailyAyahs(preset.daily);
    setDailyRevision(preset.rev);
  };

  const handleCreateNewPlan = (e: React.FormEvent) => {
    e.preventDefault();
    createPlan({
      studentId: currentUser.id,
      studentName: currentUser.name,
      title: planTitle,
      titleEn: planTitle,
      goalType: selectedGoal,
      targetSurahs: [67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77],
      dailyNewAyahs: dailyAyahs,
      dailyRevisionPages: dailyRevision,
      startDate: new Date().toISOString().split('T')[0],
      targetEndDate: new Date(Date.now() + durationDays * 86400000).toISOString().split('T')[0],
      totalAyahs: 564,
      weeklySchedule: [
        { day: 'السبت', dayAr: 'السبت', taskType: 'hifz', targetSurah: 'المقرر الجديد', targetAyahs: `حفظ ${dailyAyahs} آيات`, completed: false },
        { day: 'الأحد', dayAr: 'الأحد', taskType: 'hifz', targetSurah: 'المقرر الجديد', targetAyahs: `حفظ ${dailyAyahs} آيات`, completed: false },
        { day: 'الإثنين', dayAr: 'الإثنين', taskType: 'revision', targetSurah: 'مراجعة قريبة', targetAyahs: `مراجعة ${dailyRevision} صفحات`, completed: false },
        { day: 'الثلاثاء', dayAr: 'الثلاثاء', taskType: 'hifz', targetSurah: 'المقرر الجديد', targetAyahs: `حفظ ${dailyAyahs} آيات`, completed: false },
        { day: 'الأربعاء', dayAr: 'الأربعاء', taskType: 'hifz', targetSurah: 'المقرر الجديد', targetAyahs: `حفظ ${dailyAyahs} آيات`, completed: false },
        { day: 'الخميس', dayAr: 'الخميس', taskType: 'consolidation', targetSurah: 'تثبيت ومراجعة تراكمية', targetAyahs: 'مراجعة الأسبوع', completed: false },
        { day: 'الجمعة', dayAr: 'الجمعة', taskType: 'rest', targetSurah: 'سورة الكهف وسماع المتقنين', targetAyahs: 'تلاوة واستماع', completed: false }
      ]
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-teal-900 via-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                {isAr ? 'نظام الخطط المخصصة الذكي' : 'Smart Custom Study Plans'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {isAr ? 'بناء وتخصيص خطة الحفظ والمراجعة' : 'Custom Quran Memorization Plans'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1">
              {isAr ? 'حدد هدفك القرآني وسيقوم النظام باحتساب الورد اليومي ومواعيد التثبيت بدقة' : 'Set your goal, timeframe, and daily pace.'}
            </p>
          </div>
        </div>
      </div>

      {/* Active Plans List */}
      <div className="space-y-4">
        <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
          {isAr ? 'الخطط الدراسية النشطة حالياً:' : 'Active Memorization Plans:'}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {plans.map(p => (
            <div 
              key={p.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {p.title}
                  </h3>
                  <span className="text-xs text-slate-500">
                    من {p.startDate} إلى {p.targetEndDate}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold">
                  {p.status === 'active' ? 'نشطة' : 'مكتملة'}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span>{isAr ? 'نسبة إنجاز الخطة' : 'Plan Progress'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                    {Math.round((p.completedAyahs / p.totalAyahs) * 100)}% ({p.completedAyahs}/{p.totalAyahs} آية)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${Math.round((p.completedAyahs / p.totalAyahs) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Weekly Task Checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 block">
                  {isAr ? 'جدول مهام الأسبوع (اضغط لإنجاز المهمة):' : 'Weekly Checklist:'}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {p.weeklySchedule.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => toggleWeeklyDayTask(p.id, idx)}
                      className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                        item.completed
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center ${
                          item.completed ? 'bg-emerald-600 text-white' : 'border border-slate-400'
                        }`}>
                          {item.completed && <Check className="w-3 h-3" />}
                        </div>
                        <span>{item.dayAr}: {item.targetSurah}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{item.targetAyahs}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan Builder Form */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {isAr ? 'إنشاء خطة حفظ جديدة مخصصة' : 'Build a New Customized Plan'}
            </h2>
            <span className="text-xs text-slate-500">
              {isAr ? 'اختر الهدف القرآني أو قم بتخصيص عدد الآيات والمدة الزمنية' : 'Configure your daily pace and milestones'}
            </span>
          </div>
        </div>

        {/* Goal Preset Buttons */}
        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
            {isAr ? '1. اختر الهدف القرآني الرئيسي:' : '1. Select Quran Target Goal:'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {goalPresets.map(preset => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-3 rounded-2xl border text-right rtl:text-right transition-all ${
                  selectedGoal === preset.id
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="font-bold text-xs">{isAr ? preset.titleAr : preset.titleEn}</div>
                <div className={`text-[10px] mt-1 ${selectedGoal === preset.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {preset.days} {isAr ? 'يوماً' : 'days'} • {preset.daily} {isAr ? 'آيات/يوم' : 'v/day'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleCreateNewPlan} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isAr ? 'عنوان الخطة:' : 'Plan Title:'}
              </label>
              <input
                type="text"
                value={planTitle}
                onChange={(e) => setPlanTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isAr ? 'المدة المستهدفة (بالأيام):' : 'Target Duration (Days):'}
              </label>
              <input
                type="number"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isAr ? 'الحفظ اليومي (آيات/يوم):' : 'Daily New Ayahs:'}
              </label>
              <input
                type="number"
                value={dailyAyahs}
                onChange={(e) => setDailyAyahs(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-900/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'اعتماد وبدء الخطة الدراسية' : 'Create & Activate Plan'}</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};
