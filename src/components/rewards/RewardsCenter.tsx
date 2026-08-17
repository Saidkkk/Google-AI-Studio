import React, { useState } from 'react';
import { 
  Award, 
  Sparkles, 
  Flame, 
  Crown, 
  CheckCircle2, 
  Lock, 
  Gift, 
  TrendingUp, 
  Star,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../types';

export const RewardsCenter: React.FC = () => {
  const { badges, currentUser, unlockBadge, language, triggerConfetti, addPointsToUser } = useApp();
  const isAr = language === 'ar';

  const [activeSubTab, setActiveSubTab] = useState<'badges' | 'shop' | 'leaderboard'>('badges');

  const leaderboardUsers = [
    { rank: 1, name: 'عبد الرحمن أحمد المنصوري', points: 1450, pages: 62, streak: 19, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80' },
    { rank: 2, name: 'سارة خالد البلوشي', points: 980, pages: 22, streak: 8, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
    { rank: 3, name: 'عمر بن يوسف القاسمي', points: 890, pages: 18, streak: 12, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { rank: 4, name: 'مريم عبد العزيز آل ثاني', points: 840, pages: 15, streak: 6, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  ];

  const shopItems = [
    { id: 'sh1', titleAr: 'شهادة تفوق وإتقان مذهّبة', titleEn: 'Golden Excellence Certificate', cost: 500, icon: '📜', descAr: 'شهادة إلكترونية رسمية معتمدة من إدارة المركز وموقعة من فضيلة المقرئ.' },
    { id: 'sh2', titleAr: 'شارة فخرية: نجم الحلقة التفاعلية', titleEn: 'Honorary Star Badge', cost: 300, icon: '⭐', descAr: 'إبراز اسمك وصورتك في صدارة لوحة شرف الحلقات لهذا الأسبوع.' },
    { id: 'sh3', titleAr: 'غلاف مصحف تفاعلي مخصص (النمط الملكي)', titleEn: 'Royal Mushaf Theme', cost: 400, icon: '🎨', descAr: 'تفعيل خطوط كوفية وتنسيق ملكي مذهب داخل واجهة المصحف التفاعلي.' },
    { id: 'sh4', titleAr: 'جلسة توجيه وتسميع فردية إضافية مع الشيخ', titleEn: '1-on-1 VIP Session', cost: 1000, icon: '🎙️', descAr: 'جلسة خاصة لمراجعة مخارج الحروف وأحكام الإجازة مع المقرئ.' }
  ];

  const handleRedeem = (item: typeof shopItems[0]) => {
    if ((currentUser.points || 0) >= item.cost) {
      addPointsToUser(currentUser.id, -item.cost, `استبدال مكافأة: ${item.titleAr}`);
      triggerConfetti();
    } else {
      alert(isAr ? 'رصيدك من نقاط الإتقان لا يكفي لهذه المكافأة' : 'Insufficient mastery points.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Gamification Header */}
      <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-400/20 border-2 border-amber-300/40 flex items-center justify-center text-amber-200 shadow-lg">
              <Award className="w-9 h-9" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/30 text-amber-100 text-xs font-bold">
                  {isAr ? 'نظام الحوافز والأوسمة التكريمية' : 'Rewards & Badges System'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {isAr ? 'مركز مكافآت وأوسمة الإتقان' : 'Mastery Badges & Rewards'}
              </h1>
              <p className="text-xs sm:text-sm text-amber-100 mt-1">
                {isAr ? 'اجمع نقاط الإتقان وحافظ على شعلة المواظبة لفتح أوسمة الشرف والشهادات المعتمدة' : 'Earn mastery points and climb the ranks.'}
              </p>
            </div>
          </div>

          {/* Current Balance Box */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-amber-400/30 text-center shrink-0">
            <span className="text-[11px] text-amber-200 block mb-0.5">{isAr ? 'رصيد نقاطك الحالي' : 'Points Balance'}</span>
            <div className="text-3xl font-extrabold text-amber-400 font-mono flex items-center justify-center gap-1.5">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <span>{currentUser.points}</span>
            </div>
            <span className="text-[10px] text-emerald-300 font-bold">حافظ المستوى الثالث 🏆</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveSubTab('badges')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeSubTab === 'badges'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
          }`}
        >
          {isAr ? 'معرض الأوسمة والإنجازات' : 'Badges Gallery'}
        </button>

        <button
          onClick={() => setActiveSubTab('leaderboard')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeSubTab === 'leaderboard'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
          }`}
        >
          {isAr ? 'لوحة شرف الأوائل (المتصدرون)' : 'Leaderboard'}
        </button>

        <button
          onClick={() => setActiveSubTab('shop')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            activeSubTab === 'shop'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
          }`}
        >
          {isAr ? 'متجر استبدال المكافآت والشهادات' : 'Rewards Store'}
        </button>
      </div>

      {/* Tab: Badges */}
      {activeSubTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all ${
                badge.isUnlocked
                  ? 'bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-slate-900 border-amber-300 dark:border-amber-800 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-xs ${
                  badge.isUnlocked ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                }`}>
                  {badge.isUnlocked ? <Sparkles className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  badge.isUnlocked ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                }`}>
                  {badge.isUnlocked ? (isAr ? 'مكتمل ✓' : 'Unlocked') : (isAr ? 'قيد الإنجاز' : 'Locked')}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-1">
                {isAr ? badge.titleAr : badge.titleEn}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {isAr ? badge.descriptionAr : badge.descriptionEn}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs">
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  +{badge.pointsReward} {isAr ? 'نقطة إتقان' : 'pts'}
                </span>

                {!badge.isUnlocked && (
                  <button
                    onClick={() => unlockBadge(badge.id)}
                    className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
                  >
                    {isAr ? 'تأكيد الإنجاز' : 'Claim'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Leaderboard */}
      {activeSubTab === 'leaderboard' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-slate-100">
                {isAr ? 'أوائل الحفظ والإتقان لهذا الشهر' : 'Monthly Quran Memorizers Leaderboard'}
              </h2>
              <span className="text-xs text-slate-500">
                {isAr ? 'ترتيب الطلاب وفقاً لنقاط الإتقان وعدد الصفحات المحفوظة' : 'Top students by points & pages'}
              </span>
            </div>
            <Crown className="w-6 h-6 text-amber-500" />
          </div>

          <div className="space-y-3">
            {leaderboardUsers.map(user => (
              <div 
                key={user.rank}
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  user.rank === 1 
                    ? 'bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-950/40 dark:to-slate-900 border-amber-300 dark:border-amber-800' 
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    user.rank === 1 ? 'bg-amber-500 text-slate-950 font-extrabold' :
                    user.rank === 2 ? 'bg-slate-300 text-slate-900 font-bold' :
                    user.rank === 3 ? 'bg-amber-700 text-white font-bold' :
                    'bg-slate-200 dark:bg-slate-700 text-slate-600'
                  }`}>
                    {user.rank}
                  </span>

                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl object-cover" />

                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      {user.name}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {user.pages} صفحة محفوظة • {user.streak} يوماً متتالياً 🔥
                    </span>
                  </div>
                </div>

                <div className="text-right rtl:text-right">
                  <div className="font-mono text-base font-extrabold text-amber-600 dark:text-amber-400">
                    {user.points} نقطة
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold">متقن متميز</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Shop */}
      {activeSubTab === 'shop' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {shopItems.map(item => (
            <div 
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-mono text-xs font-bold">
                    {item.cost} نقطة
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 mb-1">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isAr ? item.descAr : item.titleEn}
                </p>
              </div>

              <button
                onClick={() => handleRedeem(item)}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'استبدال الآن' : 'Redeem'}</span>
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
