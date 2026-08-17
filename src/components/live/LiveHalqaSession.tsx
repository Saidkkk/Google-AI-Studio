import React, { useState, useEffect } from 'react';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  PhoneOff, 
  Award, 
  CheckCircle, 
  AlertTriangle, 
  Bookmark, 
  Clock, 
  Sparkles, 
  MessageSquare, 
  User, 
  Volume2, 
  Sliders, 
  Share2, 
  FileCheck,
  Check,
  Plus,
  Trash2,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HalqaSession, MistakeLog } from '../../types';
import { SURAHS_LIST, SAMPLE_AYAHS_RECORD } from '../../data/quranData';

export const LiveHalqaSession: React.FC = () => {
  const { 
    sessions, 
    activeLiveSession, 
    startLiveSession, 
    endLiveSession, 
    addMistakeToActiveSession, 
    removeMistakeFromActiveSession, 
    currentUser, 
    language,
    triggerConfetti 
  } = useApp();

  const isAr = language === 'ar';

  // If no active session, pick the first live or upcoming one to demonstrate
  const currentSession = activeLiveSession || sessions.find(s => s.status === 'live') || sessions[0];

  // Classroom media controls
  const [isMicOn, setIsMicOn] = useState<boolean>(true);
  const [isCameraOn, setIsCameraOn] = useState<boolean>(true);
  const [sessionTimer, setSessionTimer] = useState<number>(342); // seconds elapsed

  // Scorecard evaluation state
  const [hifzScore, setHifzScore] = useState<number>(currentSession.hifzScore || 95);
  const [tajweedScore, setTajweedScore] = useState<number>(currentSession.tajweedScore || 92);
  const [waqfScore, setWaqfScore] = useState<number>(currentSession.waqfScore || 94);
  const [voiceScore, setVoiceScore] = useState<number>(currentSession.voiceScore || 90);
  const [teacherNotes, setTeacherNotes] = useState<string>(currentSession.teacherNotes || 'أداء متقن ومبارك، استمر في مراعاة إتمام حركات الضم والكسر عند الوصل.');

  // Quick mistake marker input
  const [newMistakeWord, setNewMistakeWord] = useState<string>('');
  const [newMistakeAyah, setNewMistakeAyah] = useState<number>(currentSession.startAyah || 1);
  const [newMistakeType, setNewMistakeType] = useState<'hifz' | 'tajweed' | 'waqf' | 'tashkeel'>('tajweed');
  const [newMistakeNote, setNewMistakeNote] = useState<string>('');

  const [isFinishModalOpen, setIsFinishModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTimer(t => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentSurah = SURAHS_LIST.find(s => s.number === currentSession.surahNumber) || SURAHS_LIST[66];
  const sampleAyahs = SAMPLE_AYAHS_RECORD[currentSession.surahNumber] || SAMPLE_AYAHS_RECORD[67] || [];

  const totalScore = Math.round((hifzScore * 0.4) + (tajweedScore * 0.3) + (waqfScore * 0.15) + (voiceScore * 0.15));

  const calculateGrade = (score: number): 'ممتاز' | 'جيد جداً' | 'جيد' | 'مقبول' | 'يحتاج إعادة' => {
    if (score >= 90) return 'ممتاز';
    if (score >= 80) return 'جيد جداً';
    if (score >= 70) return 'جيد';
    if (score >= 60) return 'مقبول';
    return 'يحتاج إعادة';
  };

  const handleAddMistake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMistakeWord.trim()) return;

    addMistakeToActiveSession({
      ayah: newMistakeAyah,
      surah: currentSession.surahNumber,
      word: newMistakeWord.trim(),
      type: newMistakeType,
      note: newMistakeNote.trim() || (isAr ? 'تنبيه على الحكم أثناء التسميع' : 'Correction note')
    });

    setNewMistakeWord('');
    setNewMistakeNote('');
  };

  const handleCompleteSession = () => {
    endLiveSession(currentSession.id, {
      hifzScore,
      tajweedScore,
      waqfScore,
      voiceScore,
      totalScore,
      grade: calculateGrade(totalScore),
      teacherNotes
    });
    setIsFinishModalOpen(false);
  };

  const quickPraiseComments = [
    'أحسنت وبارك الله فيك، قراءة متقنة وخشوع طيب.',
    'حفظ ثابت كالجبال، واصل التثبيت اليومي.',
    'انتبه لأزمنة الغنن في النون والميم المشددتين.',
    'تطبيق ممتاز لأحكام القلقلة ومخارج الحروف.',
    'مراعاة الوقف التام عند رؤوس الآي.'
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner: Session Status & Actions */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500 block animate-ping absolute inset-0" />
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500 block relative" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-white">
                {isAr ? currentSession.halqaTitle : currentSession.halqaTitleEn}
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                {isAr ? 'جلسة تفاعلية مباشرة' : 'Live Interactive'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {isAr ? 'المقرر:' : 'Assigned:'} سورة {currentSession.surahName} (الآيات {currentSession.startAyah} - {currentSession.endAyah})
            </p>
          </div>
        </div>

        {/* Live Timer & Finish Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 font-mono text-sm font-bold text-amber-400">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{formatTimer(sessionTimer)}</span>
          </div>

          <button
            onClick={() => setIsFinishModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-900/30 transition-transform active:scale-95"
          >
            <FileCheck className="w-4 h-4" />
            <span>{isAr ? 'إنهاء الجلسة واعتماد التقييم' : 'Finish & Grade'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Virtual Video Room + Sync Mushaf + Live Scorecard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Video Streams & Evaluation Rubric (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Virtual Video / Audio Call Stream Boxes */}
          <div className="bg-slate-950 rounded-2xl p-3 border border-slate-800 space-y-3 shadow-lg">
            
            {/* Teacher Stream */}
            <div className="relative rounded-xl bg-slate-900 aspect-video overflow-hidden border border-slate-800 flex items-center justify-center group">
              <img 
                src={currentSession.teacherAvatar} 
                alt={currentSession.teacherName}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute top-2 right-2 rtl:right-2 rtl:left-auto left-2 px-2 py-1 rounded bg-slate-900/80 backdrop-blur text-[10px] font-bold text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{isAr ? 'المعلم: ' + currentSession.teacherName : currentSession.teacherName}</span>
              </div>

              {/* Audio Wave Visualizer Simulation */}
              <div className="absolute bottom-2 left-2 rtl:left-auto rtl:right-2 flex items-center gap-0.5 px-2 py-1 rounded bg-slate-950/80 backdrop-blur text-[10px] text-slate-300">
                <div className="w-1 h-3 bg-emerald-400 rounded-full animate-bounce" />
                <div className="w-1 h-4 bg-emerald-400 rounded-full animate-bounce delay-75" />
                <div className="w-1 h-2 bg-emerald-400 rounded-full animate-bounce delay-150" />
                <span className="ms-1.5 font-mono text-[10px]">ميكروفون متصل</span>
              </div>
            </div>

            {/* Student Stream */}
            <div className="relative rounded-xl bg-slate-900 aspect-video overflow-hidden border border-slate-800 flex items-center justify-center">
              <img 
                src={currentSession.studentAvatar} 
                alt={currentSession.studentName}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute top-2 right-2 rtl:right-2 rtl:left-auto left-2 px-2 py-1 rounded bg-slate-900/80 backdrop-blur text-[10px] font-bold text-amber-300 border border-amber-500/30">
                {isAr ? 'الطالب: ' + currentSession.studentName : currentSession.studentName}
              </div>

              {/* Recitation in progress status */}
              <div className="absolute bottom-2 right-2 rtl:right-auto rtl:left-2 px-2 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold flex items-center gap-1">
                <Volume2 className="w-3 h-3 animate-pulse" />
                <span>{isAr ? 'يقرأ الآن سورة الملك' : 'Reciting now'}</span>
              </div>
            </div>

            {/* Call Controls Toolbar */}
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-2.5 rounded-xl transition-colors ${
                  isMicOn ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-rose-600 text-white'
                }`}
                title={isMicOn ? 'كتم الميكروفون' : 'تشغيل الميكروفون'}
              >
                {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsCameraOn(!isCameraOn)}
                className={`p-2.5 rounded-xl transition-colors ${
                  isCameraOn ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-rose-600 text-white'
                }`}
                title={isCameraOn ? 'إيقاف الكاميرا' : 'تشغيل الكاميرا'}
              >
                {isCameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsFinishModalOpen(true)}
                className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                title="مغادرة الجلسة"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real-time Assessment Rubric Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'معايير التقييم الفوري' : 'Live Grading Rubric'}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                <span>{totalScore}%</span>
                <span>({calculateGrade(totalScore)})</span>
              </div>
            </div>

            {/* Criteria 1: Hifz Accuracy */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{isAr ? 'دقة الحفظ وعدم التردد (40%)' : 'Hifz Accuracy (40%)'}</span>
                <span className="text-emerald-600 dark:text-emerald-400">{hifzScore}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={hifzScore}
                onChange={(e) => setHifzScore(Number(e.target.value))}
                className="w-full accent-emerald-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Criteria 2: Tajweed Rules */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{isAr ? 'أحكام التجويد ومخارج الحروف (30%)' : 'Tajweed & Articulation (30%)'}</span>
                <span className="text-blue-600 dark:text-blue-400">{tajweedScore}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={tajweedScore}
                onChange={(e) => setTajweedScore(Number(e.target.value))}
                className="w-full accent-blue-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Criteria 3: Waqf & Ibtida */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{isAr ? 'الوقف والابتداء والترتيل (15%)' : 'Waqf & Fluency (15%)'}</span>
                <span className="text-amber-600 dark:text-amber-400">{waqfScore}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={waqfScore}
                onChange={(e) => setWaqfScore(Number(e.target.value))}
                className="w-full accent-amber-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Criteria 4: Voice & Modulation */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{isAr ? 'حسن الصوت والخشوع (15%)' : 'Voice & Modulation (15%)'}</span>
                <span className="text-purple-600 dark:text-purple-400">{voiceScore}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={voiceScore}
                onChange={(e) => setVoiceScore(Number(e.target.value))}
                className="w-full accent-purple-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Synchronized Interactive Mushaf & Instant Mistake Logger (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Synchronized Quran Text Area */}
          <div className="bg-[#FAF8F2] dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-[#E7DFCE] dark:border-slate-800 shadow-xl">
            
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7DFCE] dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                  سورة {currentSurah.name} ({currentSession.startAyah} - {currentSession.endAyah})
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? 'انقر على أي كلمة لإضافتها لتقرير التصويب' : 'Click word to flag mistake'}
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {isAr ? 'المصحف متزامن مع الطالب' : 'Sync Active'}
              </span>
            </div>

            {/* Verses */}
            <div className="space-y-4">
              {sampleAyahs.slice(0, 5).map((a) => (
                <div 
                  key={a.numberInSurah}
                  className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-right leading-loose"
                >
                  <p className="font-quran text-2xl sm:text-3xl text-slate-900 dark:text-slate-100">
                    {a.text}
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-amber-600/40 text-amber-700 dark:text-amber-400 text-sm font-scheherazade mx-2 bg-amber-50 dark:bg-slate-900">
                      {a.numberInSurah}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Instant Mistake Marker & Teacher Log Form */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isAr ? 'سجل ملاحظات وأخطاء التسميع' : 'Mistakes & Corrections Log'}
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                {currentSession.mistakes?.length || 0} {isAr ? 'ملاحظات مسجلة' : 'notes logged'}
              </span>
            </div>

            {/* Quick Add Mistake Form */}
            <form onSubmit={handleAddMistake} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={newMistakeWord}
                  onChange={(e) => setNewMistakeWord(e.target.value)}
                  placeholder={isAr ? 'الكلمة / الموضع...' : 'Word / Position...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <input
                  type="number"
                  value={newMistakeAyah}
                  onChange={(e) => setNewMistakeAyah(Number(e.target.value))}
                  placeholder={isAr ? 'الآية' : 'Ayah'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  value={newMistakeType}
                  onChange={(e) => setNewMistakeType(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="tajweed">{isAr ? 'حكم تجويدي' : 'Tajweed Error'}</option>
                  <option value="hifz">{isAr ? 'خطأ حفظ / نسيان' : 'Hifz Memory Error'}</option>
                  <option value="tashkeel">{isAr ? 'لحن في التشكيل' : 'Tashkeel / Harakah'}</option>
                  <option value="waqf">{isAr ? 'وقف قبيح / ابتداء' : 'Waqf / Ibtida'}</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={newMistakeNote}
                  onChange={(e) => setNewMistakeNote(e.target.value)}
                  placeholder={isAr ? 'بيان التصويب الصحيح...' : 'Correction advice...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="sm:col-span-1 flex items-end">
                <button
                  type="submit"
                  className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold flex items-center justify-center shadow-xs"
                  title="إضافة ملاحظة"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* List of active logged mistakes */}
            {currentSession.mistakes && currentSession.mistakes.length > 0 ? (
              <div className="space-y-2 pt-2">
                {currentSession.mistakes.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.type === 'tajweed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                        m.type === 'hifz' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                        'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {m.type === 'tajweed' ? 'تجويد' : m.type === 'hifz' ? 'حفظ' : 'وقف وتشكيل'}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        {m.word} (آية {m.ayah})
                      </span>
                      <span className="text-slate-500 truncate">{m.note}</span>
                    </div>

                    <button
                      onClick={() => removeMistakeFromActiveSession(m.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-4 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                {isAr ? 'لم يتم تسجيل أي أخطاء حتى الآن، تلاوة الطالب ممتازة.' : 'No errors logged yet.'}
              </div>
            )}

            {/* Quick Praise Shortcuts */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 block mb-2">
                {isAr ? 'عبارات تشجيعية وتوجيهية سريعة:' : 'Quick Praise Phrases:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickPraiseComments.map((phrase, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTeacherNotes(prev => prev ? `${prev} ${phrase}` : phrase)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 text-slate-600 dark:text-slate-300 text-[11px] transition-colors"
                  >
                    + {phrase}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Finish & Grade Evaluation Modal */}
      {isFinishModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                  {isAr ? 'اعتماد نتيجة جلسة التسميع' : 'Submit Halqa Evaluation'}
                </h3>
              </div>
              <button
                onClick={() => setIsFinishModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Score Summary Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">
                {isAr ? 'الدرجة الكلية المستحقة' : 'Overall Score'}
              </span>
              <div className="text-4xl font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">
                {totalScore}%
              </div>
              <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
                التقدير: {calculateGrade(totalScore)}
              </span>
            </div>

            {/* Notes textarea */}
            <div className="space-y-1.5 text-right rtl:text-right">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isAr ? 'الملاحظات الموجهة للطالب وولي الأمر:' : 'Teacher Feedback for Student & Parent:'}
              </label>
              <textarea
                rows={3}
                value={teacherNotes}
                onChange={(e) => setTeacherNotes(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                onClick={() => setIsFinishModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isAr ? 'إلغاء والعودة للجلسة' : 'Back to Session'}
              </button>
              <button
                onClick={handleCompleteSession}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-900/30"
              >
                <Check className="w-4 h-4" />
                <span>{isAr ? 'إرسال التقرير ومنح النقاط' : 'Confirm & Award Points'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
