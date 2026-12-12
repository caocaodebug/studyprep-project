import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CozyTheme, FontSizePreference } from '../types';
import {
  X,
  Check,
  Palette,
  Save,
  ShieldCheck,
  Type as TypeIcon,
  Sun,
  Moon,
} from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const {
    language,
    t,
    user,
    updateProfile,
    logout,
    isSettingsOpen,
    setIsSettingsOpen,
    setIsAuthModalOpen,
  } = useApp();

  const [name, setName] = useState(user.name);
  const [school, setSchool] = useState(user.school);
  const [stream, setStream] = useState(user.stream);
  const [targetGrade, setTargetGrade] = useState(user.targetGrade);
  const [goalMinutes, setGoalMinutes] = useState(user.studyGoalMinutes);
  const [theme, setThemeState] = useState<CozyTheme>(user.theme);
  const [fontSize, setFontSizeState] = useState<FontSizePreference>(user.fontSize);
  const [avatar, setAvatar] = useState(user.avatar);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setName(user.name);
    setSchool(user.school);
    setStream(user.stream);
    setTargetGrade(user.targetGrade);
    setGoalMinutes(user.studyGoalMinutes);
    setThemeState(user.theme);
    setFontSizeState(user.fontSize);
    setAvatar(user.avatar);
  }, [user, isSettingsOpen]);

  if (!isSettingsOpen) return null;

  const avatarsList = [
    'https://api.dicebear.com/7.x/bottts/svg?seed=bacii12&backgroundColor=ffdfbf',
    'https://api.dicebear.com/7.x/bottts/svg?seed=sophorn&backgroundColor=c0aede',
    'https://api.dicebear.com/7.x/bottts/svg?seed=bopha&backgroundColor=b6e3f4',
    'https://api.dicebear.com/7.x/bottts/svg?seed=piseth&backgroundColor=d1d4f9',
    'https://api.dicebear.com/7.x/bottts/svg?seed=kalyan&backgroundColor=ffd5dc',
  ];

  // Exactly 2 medium-bright atmospheric themes + 2 dark atmospheric themes
  const themeOptions: {
    id: CozyTheme;
    mode: 'bright' | 'dark';
    nameKm: string;
    nameEn: string;
    effectKm: string;
    effectEn: string;
    previewBg: string;
    previewAccent: string;
  }[] = [
    {
      id: 'warm-latte',
      mode: 'bright',
      nameKm: 'Golden Autumn Leaves',
      nameEn: 'Golden Autumn Courtyard',
      effectKm: 'ស្លឹកឈើមាសធ្លាក់ស្រទន់ (Bright)',
      effectEn: 'Falling autumn leaves · Bright',
      previewBg: '#F1DFC4',
      previewAccent: '#BF5B17',
    },
    {
      id: 'matcha-linen',
      mode: 'bright',
      nameKm: 'Blossom Mint Terrace',
      nameEn: 'Blossom Mint Terrace',
      effectKm: 'ផ្កាសាគូរ៉ា និងខ្យល់បៃតង (Bright)',
      effectEn: 'Drifting sakura petals · Bright',
      previewBg: '#DDECE4',
      previewAccent: '#257D58',
    },
    {
      id: 'midnight-mocha',
      mode: 'dark',
      nameKm: 'Starlit Lantern Loft',
      nameEn: 'Starlit Lantern Loft',
      effectKm: 'ផ្កាយរាត្រី និងគោមភ្លើង (Dark)',
      effectEn: 'Twinkling stars & lantern sparks · Dark',
      previewBg: '#13101B',
      previewAccent: '#EAA34B',
    },
    {
      id: 'deep-forest',
      mode: 'dark',
      nameKm: 'Moonlit Firefly Forest',
      nameEn: 'Moonlit Firefly Forest',
      effectKm: 'អំពិលអំពែកពន្លឺច័ន្ទ (Dark)',
      effectEn: 'Glowing forest fireflies · Dark',
      previewBg: '#0C1614',
      previewAccent: '#4CC890',
    },
  ];

  const fontSizeOptions: { id: FontSizePreference; labelKm: string; labelEn: string; samplePx: string }[] = [
    { id: 'small', labelKm: 'តូច (Small)', labelEn: 'Small (14px)', samplePx: '14px' },
    { id: 'normal', labelKm: 'ល្មម (Normal)', labelEn: 'Normal (15.5px)', samplePx: '15.5px' },
    { id: 'large', labelKm: 'ធំ (Large)', labelEn: 'Large (17.5px)', samplePx: '17.5px' },
    { id: 'xlarge', labelKm: 'ធំបំផុត (XL)', labelEn: 'Extra Large (19.5px)', samplePx: '19.5px' },
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      name,
      school,
      stream,
      targetGrade,
      studyGoalMinutes: goalMinutes,
      theme,
      fontSize,
      avatar,
    });
    setToastMessage(t.savedToast);
    setTimeout(() => {
      setToastMessage(null);
      setIsSettingsOpen(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl theme-surface border rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[var(--border-cozy)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl theme-accent-soft flex items-center justify-center theme-accent-text">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-khmer-heading font-bold">{t.settingsTitle}</h2>
              <p className="text-xs theme-text-muted">
                {language === 'km'
                  ? 'កែប្រែស្បែកទាំង ៤ ទំហំអក្សរ និងព័ត៌មានគណនី Google'
                  : 'Customize lofty themes, reading font size, and synced student profile'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 theme-text-muted rounded-xl theme-muted transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6">
          {/* Font Size Customization */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-xs font-semibold">
              <TypeIcon className="w-4 h-4 theme-accent-text" />
              <span>{language === 'km' ? 'ទំហំអក្សរអាន (Font Size)' : 'Reading Font Size'}</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {fontSizeOptions.map((opt) => {
                const active = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setFontSizeState(opt.id);
                      void updateProfile({ fontSize: opt.id });
                    }}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      active
                        ? 'border-[var(--accent-primary)] theme-accent-soft font-bold shadow-xs'
                        : 'border-[var(--border-cozy)] theme-muted opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="block font-khmer-heading" style={{ fontSize: opt.samplePx }}>
                      កខ / Aa
                    </span>
                    <span className="text-[11px] theme-text-muted block mt-1">
                      {language === 'km' ? opt.labelKm : opt.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Lofty Cozy Themes (2 Medium Bright + 2 Dark) */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold">
              {language === 'km'
                ? 'ស្បែកគេហទំព័រកក់ក្ដៅ (២ ពន្លឺល្មម · ២ ងងឹត)'
                : 'Lofty Cozy Themes (2 Medium Bright · 2 Dark)'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themeOptions.map((th) => {
                const isSelected = theme === th.id;
                return (
                  <button
                    type="button"
                    key={th.id}
                    onClick={() => {
                      setThemeState(th.id);
                      void updateProfile({ theme: th.id });
                    }}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)] shadow-sm'
                        : 'border-[var(--border-cozy)] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: th.previewBg }}
                      >
                        <div
                          className="w-3.5 h-3.5 rounded-full"
                          style={{ backgroundColor: th.previewAccent }}
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          {th.mode === 'bright' ? (
                            <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          ) : (
                            <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          )}
                          <span>{language === 'km' ? th.nameKm : th.nameEn}</span>
                        </div>
                        <span className="text-[11px] theme-text-muted block mt-0.5">
                          {language === 'km' ? th.effectKm : th.effectEn}
                        </span>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 theme-accent-text shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Avatar picker */}
          <div className="p-4 theme-muted rounded-2xl border space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold theme-text-muted">
                {language === 'km' ? 'រូបតំណាងសិស្ស (Avatar)' : 'Student Avatar'}
              </span>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{user.isLoggedIn ? 'Firestore Cloud Synced' : 'Local Preview Mode'}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {avatarsList.map((av, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setAvatar(av)}
                  className={`w-12 h-12 rounded-2xl p-0.5 border-2 transition-all shrink-0 ${
                    avatar === av ? 'border-[var(--accent-primary)] scale-105' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="Avatar option" className="w-full h-full rounded-xl object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Student Profile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">{t.studentName}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm theme-muted border rounded-xl focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">{t.schoolName}</label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm theme-muted border rounded-xl focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">{t.streamLabel}</label>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value as 'science' | 'social')}
                className="w-full px-3 py-2.5 text-xs theme-muted border rounded-xl focus:outline-none"
              >
                <option value="science">{t.scienceStream}</option>
                <option value="social">{t.socialStream}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">{t.targetGrade}</label>
              <select
                value={targetGrade}
                onChange={(e) => setTargetGrade(e.target.value as 'A' | 'B' | 'C')}
                className="w-full px-3 py-2.5 text-xs theme-muted border rounded-xl focus:outline-none"
              >
                <option value="A">និទ្ទេស A (Grade A)</option>
                <option value="B">និទ្ទេស B (Grade B)</option>
                <option value="C">និទ្ទេស C (Grade C)</option>
              </select>
            </div>
          </div>

          {/* Study Goal Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold">{t.dailyGoalSetting}</label>
              <span className="text-xs font-mono font-bold theme-accent-text tabular-nums">
                {goalMinutes} {t.minutes}
              </span>
            </div>
            <input
              type="range"
              min="15"
              max="240"
              step="15"
              value={goalMinutes}
              onChange={(e) => setGoalMinutes(parseInt(e.target.value, 10))}
              className="w-full accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          {/* Google Account Connection */}
          <div className="p-4 theme-muted rounded-2xl border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                alt="Google"
                className="w-5 h-5 shrink-0"
              />
              <div className="min-w-0">
                <span className="text-xs font-semibold block truncate">
                  {user.isLoggedIn ? user.email : 'Google Account Sync'}
                </span>
                <span className="text-[11px] theme-text-muted block">
                  {user.isLoggedIn
                    ? 'Permanent Firestore & Storage active'
                    : 'Sign in with Google to save across devices'}
                </span>
              </div>
            </div>
            {user.isLoggedIn ? (
              <button
                type="button"
                onClick={() => {
                  void logout();
                  setIsSettingsOpen(false);
                }}
                className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-semibold shrink-0"
              >
                {t.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsSettingsOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="text-xs theme-accent-text hover:underline font-semibold shrink-0"
              >
                {t.signInWithGoogle}
              </button>
            )}
          </div>

          {toastMessage && (
            <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded-xl text-xs text-center font-medium">
              {toastMessage}
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              className="px-4 py-2.5 text-xs theme-text-muted rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 theme-accent-bg text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{t.saveSettings}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
