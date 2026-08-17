import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Repeat, 
  Volume2, 
  X, 
  ChevronUp, 
  ChevronDown, 
  BookOpen, 
  User,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECITERS_LIST, SURAHS_LIST } from '../../data/quranData';

export const AudioPlayerBar: React.FC = () => {
  const { 
    audioState, 
    pauseAyahAudio, 
    resumeAyahAudio, 
    stopAyahAudio, 
    playAyahAudio,
    setReciter, 
    setRepeatMode, 
    language 
  } = useApp();

  const [isExpanded, setIsExpanded] = useState(false);
  const isAr = language === 'ar';

  if (!audioState.isPlaying && audioState.currentTime === 0 && !audioState.isLoading) {
    return null;
  }

  const currentSurahObj = SURAHS_LIST.find(s => s.number === audioState.currentSurah) || SURAHS_LIST[0];

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = audioState.duration > 0 
    ? (audioState.currentTime / audioState.duration) * 100 
    : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 text-white border-t border-emerald-800 shadow-2xl transition-all duration-200">
      
      {/* Mini Progress bar at top edge */}
      <div className="w-full h-1 bg-slate-800 cursor-pointer relative overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-150"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          
          {/* Surah & Ayah Info */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-emerald-700/50 flex items-center justify-center text-emerald-300 shrink-0 border border-emerald-600/40">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-emerald-300 truncate font-scheherazade text-base">
                  سورة {currentSurahObj.name}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                  {isAr ? `الآية ${audioState.currentAyah}` : `Ayah ${audioState.currentAyah}`}
                </span>
              </div>
              <span className="text-xs text-slate-400 truncate">
                {isAr ? audioState.reciter.nameAr : audioState.reciter.nameEn}
              </span>
            </div>
          </div>

          {/* Core Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Repeat Mode Cycle */}
            <button
              onClick={() => {
                const nextMode = 
                  audioState.repeatMode === 'none' ? 'ayah_3' :
                  audioState.repeatMode === 'ayah_3' ? 'ayah_5' :
                  audioState.repeatMode === 'ayah_5' ? 'continuous' : 'none';
                setRepeatMode(nextMode);
              }}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                audioState.repeatMode !== 'none' 
                  ? 'bg-emerald-600 text-white shadow-xs' 
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
              title={
                audioState.repeatMode === 'ayah_3' ? 'تكرار الآية 3 مرات' :
                audioState.repeatMode === 'ayah_5' ? 'تكرار الآية 5 مرات' :
                audioState.repeatMode === 'continuous' ? 'تكرار مستمر' : 'بدون تكرار'
              }
            >
              <Repeat className="w-3.5 h-3.5" />
              <span className="text-[10px]">
                {audioState.repeatMode === 'ayah_3' ? '3x' : 
                 audioState.repeatMode === 'ayah_5' ? '5x' : 
                 audioState.repeatMode === 'continuous' ? '∞' : '1x'}
              </span>
            </button>

            {/* Replay current Ayah */}
            <button
              onClick={() => playAyahAudio(audioState.currentSurah, audioState.currentAyah, audioState.reciter)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title={isAr ? 'إعادة تشغيل الآية' : 'Replay Ayah'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Play/Pause Main button */}
            <button
              onClick={() => {
                if (audioState.isPlaying) {
                  pauseAyahAudio();
                } else {
                  resumeAyahAudio();
                }
              }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center shadow-lg shadow-emerald-500/20 transition-transform active:scale-95"
            >
              {audioState.isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
              ) : audioState.isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ms-0.5" />
              )}
            </button>

            {/* Time Indicator */}
            <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <span>{formatTime(audioState.currentTime)}</span>
              <span>/</span>
              <span>{formatTime(audioState.duration)}</span>
            </div>
          </div>

          {/* Right Reciter Selector & Dismiss */}
          <div className="flex items-center gap-2">
            
            {/* Reciter Selector dropdown */}
            <select
              value={audioState.reciter.id}
              onChange={(e) => {
                const found = RECITERS_LIST.find(r => r.id === e.target.value);
                if (found) {
                  setReciter(found);
                  if (audioState.isPlaying) {
                    playAyahAudio(audioState.currentSurah, audioState.currentAyah, found);
                  }
                }
              }}
              className="hidden lg:block bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              {RECITERS_LIST.map(r => (
                <option key={r.id} value={r.id}>
                  {isAr ? r.nameAr : r.nameEn}
                </option>
              ))}
            </select>

            {/* Stop / Close Player */}
            <button
              onClick={stopAyahAudio}
              className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title={isAr ? 'إيقاف التلاوة' : 'Close Player'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
